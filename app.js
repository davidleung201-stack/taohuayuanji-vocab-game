// 《桃源破浪：桃花源記文言街機大挑戰》主程式
(function () {
  const VIEWS = ["login", "lobby", "game", "result", "codex", "leaderboard", "settings"];

  let currentView = "login";
  let activeCodexFilter = "all";
  let lastSessionConfig = null;
  let lastResultWrongIds = [];

  // 街機遊戲即時狀態
  let game = null;
  let timerInterval = null;
  let petalSpeedMultiplier = 1;

  // DOM 捷徑
  function $(id) {
    return document.getElementById(id);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function formatHighlightHTML(highlightSentence) {
    return highlightSentence.replace(/【([^】]+)】/g, '<mark class="target-word">$1</mark>');
  }

  function showView(name) {
    currentView = name;
    VIEWS.forEach(function (v) {
      const el = $("view-" + v);
      if (el) el.classList.toggle("hidden", v !== name);
    });

    const topBar = $("top-bar");
    topBar.classList.toggle("hidden", name === "login" || name === "game");

    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.view === name);
    });

    if (name === "lobby") renderLobby();
    if (name === "codex") renderCodex();
    if (name === "leaderboard") renderLeaderboard();
    if (name === "settings") renderSettings();
  }

  function updateHeader() {
    const rec = window.ProgressStore.getCurrentStudent();
    if (!rec) return;
    const p = rec.profile;
    $("header-student-info").textContent = p.className + "・" + p.studentNo + "號・" + p.name;
    const summary = window.ProgressStore.computeSummary(rec);
    $("nav-mastery-badge").textContent = summary.masteryPct + "%";
    $("btn-mute").textContent = window.SoundEngine.isMuted() ? "🔇" : "🔊";
  }

  // ===== 桃花瓣飄落 Canvas 背景動畫 =====
  function initPetalCanvas() {
    const canvas = $("petal-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const petals = [];
    for (let i = 0; i < 24; i++) {
      petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 5 + Math.random() * 6,
        vx: -0.4 - Math.random() * 0.7,
        vy: 0.55 + Math.random() * 0.85,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03,
        alpha: 0.22 + Math.random() * 0.35
      });
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.x += p.vx * petalSpeedMultiplier;
        p.y += p.vy * petalSpeedMultiplier;
        p.angle += p.spin * petalSpeedMultiplier;

        if (p.y > height + 20) {
          p.y = -15;
          p.x = Math.random() * (width + 120);
        }
        if (p.x < -20) {
          p.x = width + 15;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = "rgba(232, 111, 120, " + p.alpha + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ===== 大廳渲染 =====
  function renderLobby() {
    updateHeader();
    const rec = window.ProgressStore.getCurrentStudent();
    if (!rec) return showView("login");

    const summary = window.ProgressStore.computeSummary(rec);
    $("lobby-mastery-pct").textContent = summary.masteryPct + "%";
    $("lobby-mastery-fraction").textContent = "已掌握 " + summary.masteredCount + " / " + summary.total + " 詞";
    $("lobby-mastery-bar").style.width = summary.masteryPct + "%";

    $("cnt-expert").textContent = summary.counts.expert;
    $("cnt-mastered").textContent = summary.counts.mastered;
    $("cnt-weak").textContent = summary.counts.weak;
    $("cnt-unseen").textContent = summary.counts.unseen;

    $("best-endless-score").textContent = rec.bestEndless || 0;
    const weakCount = summary.weakWords.length;
    $("mistake-count-text").textContent = weakCount > 0 ? weakCount + " 詞待修煉" : "目前零錯題！";
    const btnMistake = $("btn-start-mistakes");
    btnMistake.disabled = weakCount === 0;
    btnMistake.textContent = weakCount > 0 ? "開始修煉（" + weakCount + " 詞）" : "目前零錯題，太棒了！";

    // 時間模式按鈕狀態
    const settings = window.ProgressStore.getSettings();
    $("btn-time-15").classList.toggle("active", settings.timeLimit === 15);
    $("btn-time-25").classList.toggle("active", settings.timeLimit === 25);

    // Google Sheets 狀態提示
    const sheetUrl = window.ProgressStore.getSheetUrl();
    const syncBadge = $("lobby-sync-badge");
    if (sheetUrl) {
      syncBadge.textContent = "☁️ 已連結 Google 試算表（每局結束自動回傳）";
      syncBadge.classList.add("ok");
    } else {
      syncBadge.textContent = "💾 本機自動存檔模式（可於「設定」填入試算表網址）";
      syncBadge.classList.remove("ok");
    }

    const pending = window.ProgressStore.getPendingSyncCount();
    const btnPending = $("btn-sync-pending");
    btnPending.classList.toggle("hidden", !sheetUrl || pending === 0);
    $("pending-count").textContent = pending;

    // 5 關卡片
    const grid = $("stages-grid");
    grid.innerHTML = "";
    window.GAME_STAGES.forEach(function (st) {
      const stageWords = window.VOCAB_DATA.filter(function (w) { return w.stage === st.id; });
      let stageMastered = 0;
      stageWords.forEach(function (w) {
        const status = window.ProgressStore.getWordStatus(rec.words[w.id]);
        if (status === "mastered" || status === "expert") stageMastered += 1;
      });

      const stageStat = rec.stages[String(st.id)] || { bestScore: 0, stars: 0 };
      const starsHTML = [1, 2, 3].map(function (n) {
        return n <= stageStat.stars ? "★" : '<span class="stars-dim">★</span>';
      }).join("");

      const card = document.createElement("article");
      card.className = "stage-card";
      card.innerHTML =
        '<div class="stage-top">' +
          '<div class="stage-seal" style="background:' + st.color + '">' + st.badge + '</div>' +
          '<div>' +
            '<div class="stage-code">' + st.code + '・' + st.rangeText + '（' + stageWords.length + ' 題）</div>' +
            '<div class="stage-title">' + st.title + '</div>' +
            '<div class="stage-sub">' + st.subtitle + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="stage-footer">' +
          '<span>掌握 ' + stageMastered + '/' + stageWords.length + ' 詞・最高 ' + stageStat.bestScore + ' 分</span>' +
          '<span class="stars-display" aria-label="星等">' + starsHTML + '</span>' +
        '</div>';

      card.addEventListener("click", function () {
        startSession({
          mode: "stage",
          stageId: st.id,
          modeLabel: st.code + "・" + st.title,
          questions: shuffle(stageWords)
        });
      });
      grid.appendChild(card);
    });
  }

  // ===== 開始一局街機挑戰 =====
  function startSession(cfg) {
    lastSessionConfig = cfg;
    const settings = window.ProgressStore.getSettings();
    const maxLives = (window.GAME_CONFIG && window.GAME_CONFIG.MAX_LIVES) || 3;

    game = {
      mode: cfg.mode,
      stageId: cfg.stageId || null,
      modeLabel: cfg.modeLabel,
      questions: cfg.questions.slice(),
      index: 0,
      score: 0,
      lives: maxLives,
      maxLives: maxLives,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      totalAnswered: 0,
      wrongItems: [],
      timeLimit: settings.timeLimit || 15,
      timeLeft: settings.timeLimit || 15,
      locked: false,
      paused: false,
      currentOptions: [],
      powerups: { fifty: false, freeze: false, hint: false }
    };

    petalSpeedMultiplier = 1;
    showView("game");
    $("hud-mode-label").textContent = game.modeLabel;
    updatePowerupButtons();
    renderQuestion();
  }

  function updateHUD() {
    if (!game) return;
    $("hud-progress").textContent = Math.min(game.index + 1, game.questions.length) + " / " + game.questions.length;
    $("hud-score").textContent = game.score;

    let hearts = "";
    for (let i = 0; i < game.maxLives; i++) {
      hearts += i < game.lives ? "❤️" : "🤍";
    }
    $("hud-lives").textContent = hearts;

    const comboBadge = $("combo-badge");
    if (game.combo >= 2) {
      const mult = getComboMultiplier(game.combo);
      comboBadge.textContent = "🔥 " + game.combo + " 連擊 ×" + mult;
      comboBadge.classList.remove("hidden");
      petalSpeedMultiplier = Math.min(3.5, 1 + game.combo * 0.35);
    } else {
      comboBadge.classList.add("hidden");
      petalSpeedMultiplier = 1;
    }
  }

  function getComboMultiplier(combo) {
    if (combo >= 6) return 3;
    if (combo >= 4) return 2;
    if (combo >= 2) return 1.5;
    return 1;
  }

  function updatePowerupButtons() {
    if (!game) return;
    $("pw-fifty").disabled = game.powerups.fifty || game.locked;
    $("pw-freeze").disabled = game.powerups.freeze || game.locked;
    $("pw-hint").disabled = game.powerups.hint || game.locked;
  }

  function renderQuestion() {
    if (!game) return;
    if (game.index >= game.questions.length || game.lives <= 0) {
      finishSession();
      return;
    }

    const q = game.questions[game.index];
    game.locked = false;
    game.paused = false;
    game.timeLeft = game.timeLimit;

    updateHUD();
    updatePowerupButtons();

    $("q-index-tag").textContent = "原表 #" + q.id + "・第 " + q.stage + " 關";
    $("q-sentence").innerHTML = formatHighlightHTML(q.highlightSentence);

    const hintBanner = $("q-hint-banner");
    hintBanner.classList.add("hidden");
    hintBanner.textContent = "";

    const opts = shuffle([q.answer].concat(q.distractors));
    game.currentOptions = opts;

    const grid = $("options-grid");
    grid.innerHTML = "";
    opts.forEach(function (optText, idx) {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.dataset.option = optText;
      btn.innerHTML = '<span class="opt-key">' + (idx + 1) + '</span><span>' + optText + '</span>';
      btn.addEventListener("click", function () {
        handleAnswer(optText, btn);
      });
      grid.appendChild(btn);
    });

    startQuestionTimer();
  }

  function startQuestionTimer() {
    stopQuestionTimer();
    const maxSec = game.timeLimit;
    let lastTickSec = Math.ceil(game.timeLeft);
    renderTimerBar(game.timeLeft, maxSec);

    timerInterval = setInterval(function () {
      if (!game || game.paused || game.locked) return;
      game.timeLeft = Math.max(0, +(game.timeLeft - 0.1).toFixed(1));
      const ceilSec = Math.ceil(game.timeLeft);
      if (ceilSec <= 5 && ceilSec > 0 && ceilSec !== lastTickSec) {
        lastTickSec = ceilSec;
        window.SoundEngine.playTick();
      }
      renderTimerBar(game.timeLeft, Math.max(maxSec, game.timeLeft));

      if (game.timeLeft <= 0) {
        stopQuestionTimer();
        handleAnswer(null, null);
      }
    }, 100);
  }

  function stopQuestionTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function renderTimerBar(left, total) {
    const pct = Math.max(0, Math.min(100, (left / total) * 100));
    const fill = $("timer-bar-fill");
    const num = $("timer-seconds");
    fill.style.width = pct + "%";
    num.textContent = Math.ceil(left) + "s";

    fill.classList.remove("warn", "danger");
    num.classList.remove("danger");
    if (left <= 4) {
      fill.classList.add("danger");
      num.classList.add("danger");
    } else if (left <= 7) {
      fill.classList.add("warn");
    }
  }

  function flashScorePopup(points) {
    const pop = $("score-popup");
    pop.textContent = "+" + points;
    pop.classList.remove("show");
    void pop.offsetWidth;
    pop.classList.add("show");
  }

  function handleAnswer(selectedText, clickedBtn) {
    if (!game || game.locked) return;
    game.locked = true;
    stopQuestionTimer();
    updatePowerupButtons();

    const q = game.questions[game.index];
    const isCorrect = selectedText === q.answer;
    game.totalAnswered += 1;

    window.ProgressStore.recordAnswer(q.id, isCorrect);

    const buttons = document.querySelectorAll("#options-grid .option-btn");
    buttons.forEach(function (b) {
      b.disabled = true;
      if (b.dataset.option === q.answer) {
        b.classList.add("correct");
      } else if (b === clickedBtn) {
        b.classList.add("wrong");
      }
    });

    if (isCorrect) {
      game.correctCount += 1;
      game.combo += 1;
      game.maxCombo = Math.max(game.maxCombo, game.combo);

      const speedBonus = Math.round((game.timeLeft / game.timeLimit) * 60);
      const mult = getComboMultiplier(game.combo);
      const earned = Math.round((100 + speedBonus) * mult);
      game.score += earned;

      window.SoundEngine.playCorrect(game.combo);
      updateHUD();
      flashScorePopup(earned);

      setTimeout(function () {
        if (!game) return;
        game.index += 1;
        renderQuestion();
      }, 650);
    } else {
      game.combo = 0;
      game.lives -= 1;
      game.wrongItems.push({
        id: q.id,
        target: q.target,
        highlightSentence: q.highlightSentence,
        yourAnswer: selectedText || "逾時未答",
        answer: q.answer,
        worksheetGloss: q.worksheetGloss,
        explanation: q.explanation
      });

      window.SoundEngine.playWrong();
      updateHUD();
      const heartsEl = $("hud-lives");
      heartsEl.classList.remove("shake");
      void heartsEl.offsetWidth;
      heartsEl.classList.add("shake");

      showExplainModal(q, selectedText);
    }
  }

  function showExplainModal(q, selectedText) {
    game.paused = true;
    $("exp-badge").textContent = selectedText
      ? "答錯了・扣除 1 顆桃花心"
      : "時間到！・扣除 1 顆桃花心";
    $("exp-heading").innerHTML = formatHighlightHTML(q.highlightSentence);
    $("exp-your-ans").textContent = selectedText || "逾時未作答";
    $("exp-right-ans").textContent = q.answer;
    $("exp-gloss").textContent = "工作紙釋義：" + q.worksheetGloss;
    $("exp-text").textContent = q.explanation;
    $("btn-exp-continue").textContent = game.lives <= 0
      ? "查看本局結算（Enter）"
      : "記住了，繼續接招（Enter）";
    $("explain-modal").classList.remove("hidden");
  }

  function closeExplainModalAndNext() {
    $("explain-modal").classList.add("hidden");
    if (!game) return;
    game.paused = false;
    game.index += 1;
    renderQuestion();
  }

  // ===== 3 種街機道具 =====
  function useFiftyFifty() {
    if (!game || game.locked || game.powerups.fifty) return;
    game.powerups.fifty = true;
    window.SoundEngine.playPowerup();

    const q = game.questions[game.index];
    const wrongBtns = Array.from(document.querySelectorAll("#options-grid .option-btn"))
      .filter(function (b) { return b.dataset.option !== q.answer && !b.disabled; });
    shuffle(wrongBtns).slice(0, 2).forEach(function (b) {
      b.disabled = true;
      b.classList.add("eliminated");
    });
    updatePowerupButtons();
  }

  function useFreezeTime() {
    if (!game || game.locked || game.powerups.freeze) return;
    game.powerups.freeze = true;
    window.SoundEngine.playPowerup();
    game.timeLeft = +(game.timeLeft + 10).toFixed(1);
    renderTimerBar(game.timeLeft, Math.max(game.timeLimit, game.timeLeft));
    updatePowerupButtons();
  }

  function useHint() {
    if (!game || game.locked || game.powerups.hint) return;
    game.powerups.hint = true;
    window.SoundEngine.playPowerup();
    const q = game.questions[game.index];
    const banner = $("q-hint-banner");
    banner.textContent = "🏮 桃源點津：" + q.hint;
    banner.classList.remove("hidden");
    updatePowerupButtons();
  }

  // ===== 結算與同步 =====
  async function finishSession() {
    stopQuestionTimer();
    petalSpeedMultiplier = 1;

    const completed = game.lives > 0 && game.index >= game.questions.length;
    if (completed) {
      // 剩餘生命轉為通關獎勵分
      game.score += game.lives * 80;
      window.SoundEngine.playVictory();
    } else {
      window.SoundEngine.playGameOver();
    }

    const wrongItems = game.wrongItems.slice();
    lastResultWrongIds = wrongItems.map(function (w) { return w.id; });

    const saved = window.ProgressStore.recordSessionEnd({
      mode: game.mode,
      stageId: game.stageId,
      modeLabel: game.modeLabel,
      score: game.score,
      correctCount: game.correctCount,
      totalAnswered: game.totalAnswered,
      maxCombo: game.maxCombo,
      livesLeft: game.lives,
      completed: completed,
      wrongItems: wrongItems
    });

    game = null;
    updateHeader();
    showView("result");

    const seal = $("result-seal");
    seal.textContent = completed ? "通關" : "惜敗";
    seal.classList.toggle("fail", !completed);
    $("result-title").textContent = completed
      ? "恭喜完成「" + saved.entry.modeLabel + "」！"
      : "桃花心已耗盡，復盤後再戰吧！";

    $("result-stars").innerHTML = [1, 2, 3].map(function (n) {
      return n <= saved.stars ? "★" : '<span class="stars-dim">★</span>';
    }).join("");

    $("res-score").textContent = saved.entry.score;
    $("res-accuracy").textContent = saved.entry.accuracy + "%";
    $("res-combo").textContent = saved.entry.maxCombo + " 連擊";
    $("res-mastery").textContent = saved.summary.masteryPct + "%";

    const btnMistakeRetry = $("btn-result-mistakes");
    btnMistakeRetry.classList.toggle("hidden", wrongItems.length === 0);

    // 渲染本局錯題復盤
    const list = $("result-mistakes-list");
    list.innerHTML = "";
    if (wrongItems.length === 0) {
      list.innerHTML = '<p class="muted-text">🎉 本局全數答對，零錯題！你對這些文言字詞掌握得十分紮實！</p>';
    } else {
      wrongItems.forEach(function (w) {
        const div = document.createElement("div");
        div.className = "mistake-item";
        div.innerHTML =
          '<div class="mistake-item-head">' + formatHighlightHTML(w.highlightSentence) + '</div>' +
          '<div class="mistake-item-ans">你的作答：<strong style="color:var(--vermilion)">' + w.yourAnswer + '</strong> ｜ 正確答案：<strong style="color:var(--jade)">' + w.answer + '</strong>（' + w.worksheetGloss + '）</div>' +
          '<div class="mistake-item-exp">' + w.explanation + '</div>';
        list.appendChild(div);
      });
    }

    // 非同步嘗試回傳至 Google Sheets
    const statusBox = $("result-sync-status");
    statusBox.className = "sync-status-box";
    statusBox.textContent = "⏳ 正在檢查成績回傳設定…";
    const res = await window.ProgressStore.sendToGoogleSheet(saved.syncPayload);
    statusBox.textContent = (res.status === "sent" ? "☁️ " : "💾 ") + res.message;
    if (res.status === "sent") statusBox.classList.add("ok");
  }

  // ===== 38 詞掌握度圖鑑 =====
  function renderCodex() {
    updateHeader();
    const rec = window.ProgressStore.getCurrentStudent();
    if (!rec) return;

    const statusText = {
      unseen: "未挑戰",
      weak: "待加強",
      mastered: "已掌握",
      expert: "精通"
    };

    const grid = $("codex-grid");
    grid.innerHTML = "";

    const filtered = window.VOCAB_DATA.filter(function (item) {
      const st = window.ProgressStore.getWordStatus(rec.words[item.id]);
      return activeCodexFilter === "all" || st === activeCodexFilter;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<p class="muted-text">此分類目前沒有字詞。</p>';
      return;
    }

    filtered.forEach(function (item) {
      const stat = rec.words[item.id];
      const st = window.ProgressStore.getWordStatus(stat);
      const card = document.createElement("div");
      card.className = "word-card status-" + st;
      card.innerHTML =
        '<div class="wc-top">' +
          '<span class="wc-id">#' + item.id + '・第' + item.stage + '關</span>' +
          '<span class="status-pill ' + st + '">' + statusText[st] + '</span>' +
        '</div>' +
        '<div class="wc-word">' + item.target + '</div>' +
        '<div class="wc-gloss">' + item.answer + '</div>' +
        '<div class="wc-sent">' + item.sentence + '</div>';

      card.addEventListener("click", function () {
        openWordModal(item, stat, st, statusText[st]);
      });
      grid.appendChild(card);
    });
  }

  function openWordModal(item, stat, statusKey, statusLabel) {
    $("wm-stage").textContent = "原表 #" + item.id + "・第 " + item.stage + " 關";
    const pill = $("wm-status");
    pill.textContent = statusLabel;
    pill.className = "status-pill " + statusKey;
    $("wm-sentence").innerHTML = formatHighlightHTML(item.highlightSentence);
    $("wm-gloss").textContent = "工作紙釋義：" + item.worksheetGloss;
    $("wm-explanation").textContent = item.explanation;

    if (stat && stat.attempts > 0) {
      const rate = Math.round((stat.correct / stat.attempts) * 100);
      $("wm-stats").textContent =
        "個人作答紀錄：累計 " + stat.attempts + " 次｜答對 " + stat.correct + " 次｜答錯 " + stat.wrong + " 次｜正確率 " + rate + "%｜目前連續答對 " + stat.streak + " 次";
    } else {
      $("wm-stats").textContent = "個人作答紀錄：尚未挑戰此字詞，快去對應關卡試試身手！";
    }

    $("word-modal").classList.remove("hidden");
  }

  // ===== 排行榜與歷史紀錄 =====
  function renderLeaderboard() {
    updateHeader();
    const lb = window.ProgressStore.getLeaderboard();
    const lbWrap = $("leaderboard-table-wrap");

    if (!lb.length) {
      lbWrap.innerHTML = '<p class="muted-text">尚無挑戰紀錄，完成第一局即可登上英雄榜！</p>';
    } else {
      let html = '<table class="data-table"><thead><tr><th>名次</th><th>學生</th><th>模式</th><th>分數</th><th>準確率</th></tr></thead><tbody>';
      lb.forEach(function (row, idx) {
        const medal = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : String(idx + 1);
        html +=
          "<tr>" +
          "<td><b>" + medal + "</b></td>" +
          "<td>" + row.className + " " + row.name + "</td>" +
          "<td>" + row.modeLabel + "</td>" +
          "<td><b>" + row.score + "</b></td>" +
          "<td>" + row.accuracy + "%</td>" +
          "</tr>";
      });
      html += "</tbody></table>";
      lbWrap.innerHTML = html;
    }

    const rec = window.ProgressStore.getCurrentStudent();
    const histWrap = $("history-list-wrap");
    if (!rec || !rec.history.length) {
      histWrap.innerHTML = '<p class="muted-text">目前還沒有個人作答紀錄。</p>';
    } else {
      histWrap.innerHTML = rec.history.map(function (h) {
        const dt = new Date(h.timestamp).toLocaleString("zh-Hant-HK", { hour12: false });
        return (
          '<div class="history-card">' +
            '<div class="history-head">' +
              '<span>' + h.modeLabel + '（' + (h.completed ? "通關" : "挑戰結束") + '）</span>' +
              '<span style="color:var(--vermilion)">' + h.score + ' 分</span>' +
            '</div>' +
            '<div class="history-meta">' + dt + '｜答對 ' + h.correctCount + '/' + h.totalAnswered + '（' + h.accuracy + '%）｜最高連擊 ' + h.maxCombo + '｜總掌握 ' + h.masteryPct + '%</div>' +
          '</div>'
        );
      }).join("");
    }
  }

  // ===== 設定頁 =====
  function renderSettings() {
    updateHeader();
    $("input-sheet-url").value = window.ProgressStore.getSheetUrl();
    $("settings-sheet-msg").textContent = window.ProgressStore.getSheetUrl()
      ? "目前狀態：已設定自動回傳網址。"
      : "目前狀態：未設定（僅本機存檔與 CSV 匯出）。";
  }

  // ===== 事件綁定 =====
  function bindEvents() {
    $("login-form").addEventListener("submit", function (e) {
      e.preventDefault();
      const className = $("input-class").value.trim();
      const studentNo = $("input-no").value.trim();
      const name = $("input-name").value.trim();
      if (!className || !studentNo || !name) return;
      window.ProgressStore.saveProfile({ className: className, studentNo: studentNo, name: name });
      window.SoundEngine.playPowerup();
      showView("lobby");
    });

    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showView(btn.dataset.view);
      });
    });

    $("btn-mute").addEventListener("click", function () {
      const muted = window.SoundEngine.toggleMute();
      $("btn-mute").textContent = muted ? "🔇" : "🔊";
    });

    $("btn-switch-student").addEventListener("click", function () {
      const p = window.ProgressStore.getProfile();
      if (p) {
        $("input-class").value = p.className || "";
        $("input-no").value = p.studentNo || "";
        $("input-name").value = p.name || "";
      }
      showView("login");
    });

    [$("btn-time-15"), $("btn-time-25")].forEach(function (btn) {
      btn.addEventListener("click", function () {
        const sec = Number(btn.dataset.time);
        window.ProgressStore.saveSettings({ timeLimit: sec });
        renderLobby();
      });
    });

    $("btn-start-endless").addEventListener("click", function () {
      startSession({
        mode: "endless",
        modeLabel: "38 詞無盡衝分",
        questions: shuffle(window.VOCAB_DATA)
      });
    });

    $("btn-start-mistakes").addEventListener("click", function () {
      const rec = window.ProgressStore.getCurrentStudent();
      const weak = window.ProgressStore.computeSummary(rec).weakWords;
      if (!weak.length) return;
      startSession({
        mode: "mistakes",
        modeLabel: "錯題修煉營",
        questions: shuffle(weak)
      });
    });

    $("btn-quit-game").addEventListener("click", function () {
      stopQuestionTimer();
      game = null;
      petalSpeedMultiplier = 1;
      $("explain-modal").classList.add("hidden");
      showView("lobby");
    });

    $("pw-fifty").addEventListener("click", useFiftyFifty);
    $("pw-freeze").addEventListener("click", useFreezeTime);
    $("pw-hint").addEventListener("click", useHint);
    $("btn-exp-continue").addEventListener("click", closeExplainModalAndNext);

    $("btn-result-replay").addEventListener("click", function () {
      if (!lastSessionConfig) return showView("lobby");
      startSession({
        mode: lastSessionConfig.mode,
        stageId: lastSessionConfig.stageId,
        modeLabel: lastSessionConfig.modeLabel,
        questions: shuffle(lastSessionConfig.questions)
      });
    });

    $("btn-result-mistakes").addEventListener("click", function () {
      const subset = window.VOCAB_DATA.filter(function (w) {
        return lastResultWrongIds.indexOf(w.id) !== -1;
      });
      if (!subset.length) return showView("lobby");
      startSession({
        mode: "mistakes",
        modeLabel: "本局錯題修煉",
        questions: shuffle(subset)
      });
    });

    $("btn-result-lobby").addEventListener("click", function () {
      showView("lobby");
    });

    [$("btn-export-csv"), $("btn-result-csv"), $("btn-codex-csv"), $("btn-settings-csv")].forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.ProgressStore.exportCSV();
      });
    });

    $("btn-sync-pending").addEventListener("click", async function () {
      const r = await window.ProgressStore.flushPendingSync();
      alert("已重送 " + r.sent + " 筆紀錄，剩餘暫存 " + r.remaining + " 筆。");
      renderLobby();
    });

    document.querySelectorAll("#codex-filters .filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCodexFilter = btn.dataset.filter;
        document.querySelectorAll("#codex-filters .filter-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderCodex();
      });
    });

    $("btn-wm-close").addEventListener("click", function () {
      $("word-modal").classList.add("hidden");
    });

    $("word-modal").addEventListener("click", function (e) {
      if (e.target === $("word-modal")) $("word-modal").classList.add("hidden");
    });

    $("btn-save-sheet-url").addEventListener("click", function () {
      const url = $("input-sheet-url").value.trim();
      window.ProgressStore.saveSettings({ customSheetUrl: url });
      $("settings-sheet-msg").textContent = url
        ? "✅ 已儲存 Google 試算表回傳網址！之後每局結束都會自動回傳。"
        : "已清除自訂網址（若 config.js 有設定則沿用該網址）。";
    });

    // 鍵盤快速鍵：1-4 作答、Enter 關閉解惑卡
    window.addEventListener("keydown", function (e) {
      if (currentView !== "game" || !game) return;
      if (!$("explain-modal").classList.contains("hidden")) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          closeExplainModalAndNext();
        }
        return;
      }
      if (!game.locked && ["1", "2", "3", "4"].indexOf(e.key) !== -1) {
        const idx = Number(e.key) - 1;
        const btns = document.querySelectorAll("#options-grid .option-btn");
        if (btns[idx] && !btns[idx].disabled) {
          handleAnswer(btns[idx].dataset.option, btns[idx]);
        }
      }
    });
  }

  // ===== 初始化 =====
  function init() {
    initPetalCanvas();
    bindEvents();

    const existing = window.ProgressStore.getProfile();
    if (existing && existing.name) {
      showView("lobby");
    } else {
      showView("login");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
