// Web Audio API 五聲音階國風音效引擎（無需外部音檔）
window.SoundEngine = (function () {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem("thyj_muted") === "1";
  } catch (e) {
    muted = false;
  }

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, volume, delay) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + (delay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // 五聲音階：宮(C5) 商(D5) 角(E5) 徵(G5) 羽(A5) 高宮(C6) 高商(D6)
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

  return {
    isMuted: function () {
      return muted;
    },
    toggleMute: function () {
      muted = !muted;
      try {
        localStorage.setItem("thyj_muted", muted ? "1" : "0");
      } catch (e) {}
      if (!muted) {
        playTone(659.25, 0.14, "sine", 0.1, 0);
      }
      return muted;
    },
    playCorrect: function (combo) {
      const idx = Math.min(Math.max(0, (combo || 1) - 1), PENTATONIC.length - 1);
      const base = PENTATONIC[idx];
      playTone(base, 0.24, "triangle", 0.16, 0);
      playTone(base * 1.5, 0.28, "sine", 0.1, 0.06);
      if (combo >= 3) {
        playTone(base * 2, 0.32, "sine", 0.08, 0.12);
      }
    },
    playWrong: function () {
      // 低沉木魚雙敲感
      playTone(210, 0.16, "sawtooth", 0.09, 0);
      playTone(155, 0.24, "triangle", 0.13, 0.09);
    },
    playPowerup: function () {
      playTone(587.33, 0.14, "sine", 0.12, 0);
      playTone(880.0, 0.18, "triangle", 0.12, 0.07);
      playTone(1174.66, 0.24, "sine", 0.1, 0.14);
    },
    playTick: function () {
      playTone(784, 0.06, "sine", 0.06, 0);
    },
    playVictory: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (n, i) {
        playTone(n, 0.32, "triangle", 0.14, i * 0.09);
      });
    },
    playGameOver: function () {
      const notes = [440, 392, 329.63, 261.63];
      notes.forEach(function (n, i) {
        playTone(n, 0.28, "triangle", 0.11, i * 0.12);
      });
    }
  };
})();
