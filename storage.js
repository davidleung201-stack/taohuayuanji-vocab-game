// 學生進度儲存、38 詞掌握度統計、排行榜、CSV 匯出與 Google Sheets 同步模組
window.ProgressStore = (function () {
  const KEYS = {
    PROFILE: "thyj_current_profile_v1",
    STUDENTS: "thyj_students_db_v1",
    LEADERBOARD: "thyj_leaderboard_v1",
    SETTINGS: "thyj_settings_v1",
    PENDING_SYNC: "thyj_pending_sync_v1"
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("localStorage 寫入失敗：", e);
    }
  }

  function getStudentKey(profile) {
    if (!profile) return "guest";
    const c = (profile.className || "").trim();
    const no = (profile.studentNo || "").trim();
    const n = (profile.name || "").trim();
    return [c, no, n].join("|") || "guest";
  }

  function createEmptyStudentRecord(profile) {
    return {
      profile: {
        className: (profile.className || "").trim(),
        studentNo: (profile.studentNo || "").trim(),
        name: (profile.name || "").trim()
      },
      words: {},       // { [wordId]: { attempts, correct, wrong, streak, inMistakeBook, lastSeen } }
      stages: {},      // { [stageId]: { bestScore, bestAccuracy, stars, clears } }
      bestEndless: 0,
      totalGames: 0,
      totalCorrect: 0,
      totalAttempts: 0,
      history: []      // 最近 20 筆遊玩紀錄
    };
  }

  function getProfile() {
    return safeRead(KEYS.PROFILE, null);
  }

  function saveProfile(profile) {
    const cleaned = {
      className: (profile.className || "").trim(),
      studentNo: (profile.studentNo || "").trim(),
      name: (profile.name || "").trim()
    };
    safeWrite(KEYS.PROFILE, cleaned);
    const db = safeRead(KEYS.STUDENTS, {});
    const k = getStudentKey(cleaned);
    if (!db[k]) {
      db[k] = createEmptyStudentRecord(cleaned);
      safeWrite(KEYS.STUDENTS, db);
    }
    return cleaned;
  }

  function getCurrentStudent() {
    const profile = getProfile();
    if (!profile) return null;
    const db = safeRead(KEYS.STUDENTS, {});
    const k = getStudentKey(profile);
    if (!db[k]) {
      db[k] = createEmptyStudentRecord(profile);
      safeWrite(KEYS.STUDENTS, db);
    }
    return db[k];
  }

  function saveCurrentStudent(record) {
    if (!record || !record.profile) return;
    const db = safeRead(KEYS.STUDENTS, {});
    db[getStudentKey(record.profile)] = record;
    safeWrite(KEYS.STUDENTS, db);
  }

  function getSettings() {
    const saved = safeRead(KEYS.SETTINGS, {});
    return {
      timeLimit: saved.timeLimit || (window.GAME_CONFIG ? window.GAME_CONFIG.DEFAULT_TIME_LIMIT : 15),
      customSheetUrl: saved.customSheetUrl || ""
    };
  }

  function saveSettings(partial) {
    const next = Object.assign(getSettings(), partial || {});
    safeWrite(KEYS.SETTINGS, next);
    return next;
  }

  function getSheetUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get("sheetUrl");
      if (fromQuery && fromQuery.trim()) return fromQuery.trim();
    } catch (e) {}
    const settings = getSettings();
    if (settings.customSheetUrl && settings.customSheetUrl.trim()) {
      return settings.customSheetUrl.trim();
    }
    return (window.GAME_CONFIG && window.GAME_CONFIG.GOOGLE_SCRIPT_URL || "").trim();
  }

  function getWordStatus(stat) {
    if (!stat || !stat.attempts) return "unseen";
    const acc = stat.correct / stat.attempts;
    if (stat.inMistakeBook || acc < 0.7) return "weak";
    if (stat.streak >= 3 && acc >= 0.85) return "expert";
    return "mastered";
  }

  function computeSummary(studentRecord) {
    const allWords = window.VOCAB_DATA || [];
    const counts = { unseen: 0, weak: 0, mastered: 0, expert: 0 };
    const weakWords = [];

    allWords.forEach(function (item) {
      const stat = studentRecord && studentRecord.words ? studentRecord.words[item.id] : null;
      const st = getWordStatus(stat);
      counts[st] += 1;
      if (st === "weak") {
        weakWords.push(item);
      }
    });

    const total = allWords.length || 38;
    const masteredCount = counts.mastered + counts.expert;
    const masteryPct = Math.round((masteredCount / total) * 100);
    return {
      total: total,
      counts: counts,
      masteredCount: masteredCount,
      masteryPct: masteryPct,
      weakWords: weakWords
    };
  }

  function recordAnswer(wordId, isCorrect) {
    const rec = getCurrentStudent();
    if (!rec) return;
    if (!rec.words[wordId]) {
      rec.words[wordId] = {
        attempts: 0,
        correct: 0,
        wrong: 0,
        streak: 0,
        inMistakeBook: false,
        lastSeen: ""
      };
    }
    const w = rec.words[wordId];
    w.attempts += 1;
    w.lastSeen = new Date().toISOString();
    rec.totalAttempts += 1;

    const targetStreak = (window.GAME_CONFIG && window.GAME_CONFIG.MASTERY_STREAK_TARGET) || 2;
    if (isCorrect) {
      w.correct += 1;
      w.streak += 1;
      rec.totalCorrect += 1;
      if (w.inMistakeBook && w.streak >= targetStreak) {
        w.inMistakeBook = false;
      }
    } else {
      w.wrong += 1;
      w.streak = 0;
      w.inMistakeBook = true;
    }

    saveCurrentStudent(rec);
  }

  function recordSessionEnd(sessionResult) {
    const rec = getCurrentStudent();
    if (!rec) return null;

    rec.totalGames += 1;
    const accPct = sessionResult.totalAnswered > 0
      ? Math.round((sessionResult.correctCount / sessionResult.totalAnswered) * 100)
      : 0;

    let stars = 0;
    if (sessionResult.completed) {
      if (accPct >= 90 && sessionResult.livesLeft >= 2) stars = 3;
      else if (accPct >= 75) stars = 2;
      else stars = 1;
    }

    if (sessionResult.mode === "stage" && sessionResult.stageId) {
      const sid = String(sessionResult.stageId);
      const prev = rec.stages[sid] || { bestScore: 0, bestAccuracy: 0, stars: 0, clears: 0 };
      rec.stages[sid] = {
        bestScore: Math.max(prev.bestScore, sessionResult.score),
        bestAccuracy: Math.max(prev.bestAccuracy, accPct),
        stars: Math.max(prev.stars, stars),
        clears: prev.clears + (sessionResult.completed ? 1 : 0)
      };
    } else if (sessionResult.mode === "endless") {
      rec.bestEndless = Math.max(rec.bestEndless || 0, sessionResult.score);
    }

    const summary = computeSummary(rec);
    const entry = {
      timestamp: new Date().toISOString(),
      modeLabel: sessionResult.modeLabel,
      score: sessionResult.score,
      correctCount: sessionResult.correctCount,
      totalAnswered: sessionResult.totalAnswered,
      accuracy: accPct,
      maxCombo: sessionResult.maxCombo,
      stars: stars,
      completed: sessionResult.completed,
      wrongItems: sessionResult.wrongItems.map(function (w) {
        return "#" + w.id + " " + w.target + "（" + w.answer + "）";
      }),
      masteryPct: summary.masteryPct
    };

    rec.history.unshift(entry);
    if (rec.history.length > 20) rec.history = rec.history.slice(0, 20);
    saveCurrentStudent(rec);

    // 更新本機排行榜（前 12 名）
    const lb = safeRead(KEYS.LEADERBOARD, []);
    lb.push({
      className: rec.profile.className,
      studentNo: rec.profile.studentNo,
      name: rec.profile.name,
      modeLabel: sessionResult.modeLabel,
      score: sessionResult.score,
      accuracy: accPct,
      maxCombo: sessionResult.maxCombo,
      date: new Date().toLocaleDateString("zh-Hant-HK")
    });
    lb.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.accuracy - a.accuracy;
    });
    safeWrite(KEYS.LEADERBOARD, lb.slice(0, 12));

    // 組裝可供 Google Sheets 接收的資料包
    const syncPayload = {
      timestamp: new Date().toLocaleString("zh-Hant-HK", { hour12: false }),
      className: rec.profile.className,
      studentNo: rec.profile.studentNo,
      name: rec.profile.name,
      modeLabel: sessionResult.modeLabel,
      score: sessionResult.score,
      correctCount: sessionResult.correctCount,
      totalAnswered: sessionResult.totalAnswered,
      accuracy: accPct,
      maxCombo: sessionResult.maxCombo,
      completed: sessionResult.completed ? "過關" : "挑戰結束",
      wrongWords: entry.wrongItems.join("；") || "無",
      masteredCount: summary.masteredCount,
      totalWords: summary.total,
      masteryPct: summary.masteryPct,
      weakWordsAll: summary.weakWords.map(function (w) {
        return "#" + w.id + " " + w.target;
      }).join("、") || "無",
      totalGames: rec.totalGames
    };

    return {
      entry: entry,
      stars: stars,
      summary: summary,
      syncPayload: syncPayload
    };
  }

  function getLeaderboard() {
    return safeRead(KEYS.LEADERBOARD, []);
  }

  function getPendingSyncCount() {
    return safeRead(KEYS.PENDING_SYNC, []).length;
  }

  function queuePendingSync(payload) {
    const q = safeRead(KEYS.PENDING_SYNC, []);
    q.push(payload);
    safeWrite(KEYS.PENDING_SYNC, q.slice(-30));
  }

  async function sendToGoogleSheet(payload) {
    const url = getSheetUrl();
    if (!url) {
      return { status: "unconfigured", message: "尚未設定 Google 試算表網址（本機進度已妥善保存）" };
    }
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      return { status: "sent", message: "已自動回傳學習紀錄至老師的 Google 試算表" };
    } catch (err) {
      queuePendingSync(payload);
      return { status: "queued", message: "網路暫時不穩，紀錄已暫存本機，可稍後一鍵重送" };
    }
  }

  async function flushPendingSync() {
    const url = getSheetUrl();
    const q = safeRead(KEYS.PENDING_SYNC, []);
    if (!url || !q.length) return { sent: 0, remaining: q.length };
    const remaining = [];
    let sent = 0;
    for (let i = 0; i < q.length; i++) {
      try {
        await fetch(url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(q[i])
        });
        sent += 1;
      } catch (e) {
        remaining.push(q[i]);
      }
    }
    safeWrite(KEYS.PENDING_SYNC, remaining);
    return { sent: sent, remaining: remaining.length };
  }

  function exportCSV() {
    const rec = getCurrentStudent();
    if (!rec) return;
    const summary = computeSummary(rec);
    const statusLabel = {
      unseen: "未挑戰",
      weak: "待加強",
      mastered: "已掌握",
      expert: "精通"
    };

    const rows = [
      ["《桃花源記》文言字詞學習進度報告"],
      ["班別", rec.profile.className, "學號", rec.profile.studentNo, "姓名", rec.profile.name],
      ["匯出時間", new Date().toLocaleString("zh-Hant-HK", { hour12: false }), "累計局數", rec.totalGames, "38詞總掌握率", summary.masteryPct + "%"],
      [],
      ["原表編號", "關卡", "文言原句", "考核字詞", "工作紙釋義", "掌握狀態", "作答次數", "答對次數", "答錯次數", "正確率"]
    ];

    (window.VOCAB_DATA || []).forEach(function (item) {
      const stat = rec.words[item.id];
      const st = getWordStatus(stat);
      const attempts = stat ? stat.attempts : 0;
      const correct = stat ? stat.correct : 0;
      const wrong = stat ? stat.wrong : 0;
      const rate = attempts > 0 ? Math.round((correct / attempts) * 100) + "%" : "-";
      rows.push([
        "#" + item.id,
        "第" + item.stage + "關",
        item.sentence,
        item.target,
        item.worksheetGloss,
        statusLabel[st],
        attempts,
        correct,
        wrong,
        rate
      ]);
    });

    const csv = "\uFEFF" + rows.map(function (r) {
      return r.map(function (cell) {
        const s = String(cell == null ? "" : cell);
        return '"' + s.replace(/"/g, '""') + '"';
      }).join(",");
    }).join("\r\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (rec.profile.className + "_" + rec.profile.studentNo + "_" + rec.profile.name).replace(/[^\w\u4e00-\u9fff-]/g, "");
    a.href = url;
    a.download = "桃花源記學習進度_" + (safeName || "學生") + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return {
    getProfile: getProfile,
    saveProfile: saveProfile,
    getCurrentStudent: getCurrentStudent,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getSheetUrl: getSheetUrl,
    getWordStatus: getWordStatus,
    computeSummary: computeSummary,
    recordAnswer: recordAnswer,
    recordSessionEnd: recordSessionEnd,
    getLeaderboard: getLeaderboard,
    getPendingSyncCount: getPendingSyncCount,
    sendToGoogleSheet: sendToGoogleSheet,
    flushPendingSync: flushPendingSync,
    exportCSV: exportCSV
  };
})();
