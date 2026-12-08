/**
 * audio-manager.js
 * HTML5 Web Audio API 音效與背景音樂（BGM）合成管理模組
 * 從《道家重地 - 紅塵內功》獨立抽離，支援全域掛載 (window.AudioManager) 與 ES/CommonJS 匯出
 */
(function (global) {
  "use strict";

  const AudioManager = (() => {
    let audioCtx = null;
    let bgmTimer = null;
    let switchTimer = null;
    let isMuted = false;

    const getContext = () => {
      if (!audioCtx) {
        const AudioContextClass = global.AudioContext || global.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      return audioCtx;
    };

    const bgmStyles = [
      {
        name: "Lo-Fi 慵懶雨夜",
        styleType: "Lo-Fi",
        melody: [261.63, 329.63, 392.00, 493.88, 587.33, 493.88, 392.00, 329.63],
        interval: 450,
        type: "triangle",
        decayMul: 1.2,
        gainVal: 0.04
      },
      {
        name: "Ambient 靈氣冥想",
        styleType: "Ambient",
        melody: [174.61, 220.00, 261.63, 349.23, 440.00, 523.25],
        interval: 800,
        type: "sine",
        decayMul: 2.2,
        gainVal: 0.03
      },
      {
        name: "Corporate 活力創想",
        styleType: "Corporate",
        melody: [523.25, 659.25, 587.33, 659.25, 783.99, 659.25, 587.33, 659.25],
        interval: 220,
        type: "sine",
        decayMul: 0.7,
        gainVal: 0.035
      },
      {
        name: "Future Bass 光電馳騁",
        styleType: "Future Bass",
        melody: [311.13, 392.00, 466.16, 622.25, 466.16, 523.25, 622.25, 783.99],
        interval: 260,
        type: "sawtooth",
        decayMul: 0.9,
        gainVal: 0.025
      }
    ];

    let currentBgmStyle = null;

    const stopBGM = () => {
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
      if (switchTimer) {
        clearInterval(switchTimer);
        switchTimer = null;
      }
    };

    const playRandomBGM = () => {
      if (isMuted) return;
      stopBGM();
      try {
        const ctx = getContext();
        if (!ctx) return;

        const startPlaying = () => {
          if (isMuted) return;
          let newStyle;
          do {
            newStyle = bgmStyles[Math.floor(Math.random() * bgmStyles.length)];
          } while (bgmStyles.length > 1 && newStyle === currentBgmStyle);
          currentBgmStyle = newStyle;

          let step = 0;
          if (bgmTimer) clearInterval(bgmTimer);
          bgmTimer = setInterval(() => {
            if (isMuted || !currentBgmStyle) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const freq = currentBgmStyle.melody[step % currentBgmStyle.melody.length];

            osc.type = currentBgmStyle.type;
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            const duration = (currentBgmStyle.interval * (currentBgmStyle.decayMul || 1.0)) / 1000;
            gain.gain.setValueAtTime(currentBgmStyle.gainVal || 0.03, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
            step++;
          }, currentBgmStyle.interval);
        };

        startPlaying();
        if (switchTimer) clearInterval(switchTimer);
        switchTimer = setInterval(() => {
          if (!isMuted) startPlaying();
        }, 17000);
      } catch (e) {}
    };

    const playBGM = () => {
      if (!bgmTimer) playRandomBGM();
    };

    const toggleMute = () => {
      isMuted = !isMuted;
      if (isMuted) {
        stopBGM();
      } else {
        playRandomBGM();
      }
      return isMuted;
    };

    const btnClick = () => {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      } catch (e) {}
    };

    const attackSound = () => {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } catch (e) {}
    };

    const levelUpSound = () => {
      if (isMuted) return;
      try {
        const ctx = getContext();
        if (!ctx) return;
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = freq;
          const startTime = ctx.currentTime + idx * 0.08;
          gain.gain.setValueAtTime(0.15, startTime);
          gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startTime);
          osc.stop(startTime + 0.3);
        });
      } catch (e) {}
    };

    return {
      toggleMute,
      isMuted: () => isMuted,
      getCurrentBgmStyle: () => currentBgmStyle,
      bgmStyles,
      btnClick,
      attackSound,
      levelUpSound,
      playRandomBGM,
      playBGM,
      stopBGM
    };
  })();

  if (typeof module !== "undefined" && module.exports) {
    module.exports = AudioManager;
  }
  global.AudioManager = AudioManager;
})(typeof window !== "undefined" ? window : globalThis);
