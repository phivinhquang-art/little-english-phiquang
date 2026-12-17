/* Đọc tiếng Anh / tiếng Hàn (Web Speech API) và âm thanh hiệu ứng (Web Audio, không cần file) */
const Speech = (() => {
  const ok = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let voice = null;
  let koVoice = null;
  let timer = null;

  function pickVoice() {
    const voices = speechSynthesis.getVoices();
    const us = voices.filter((v) => v.lang === 'en-US' || v.lang === 'en_US');
    voice = us.find((v) => /aria|jenny|samantha|zira|google us/i.test(v.name))
      || us[0]
      || voices.find((v) => /^en/i.test(v.lang))
      || null;
    const ko = voices.filter((v) => /^ko/i.test(v.lang));
    koVoice = ko.find((v) => /sunhi|online|natural|google/i.test(v.name)) || ko[0] || null;
  }

  if (ok) {
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }

  let finishPrev = null;
  let seq = 0;             // tăng mỗi lần đọc câu mới / dừng → huỷ phần còn lại của câu nhiều đoạn
  const PAUSE = 2000;      // nghỉ giữa các đoạn ngăn bởi "|", ví dụ "F.|Fish."

  /*
   * Đọc một câu. Trả về Promise xong khi đọc hết (hoặc bị ngắt) – video/truyện dùng để nối các bước.
   * Dấu "|" chia câu thành nhiều đoạn, nghỉ 2 giây giữa các đoạn ("F.|Fish." → F … Fish).
   * opts.onWord(charIndex): gọi khi bắt đầu đọc mỗi từ (để tô sáng chữ), nếu trình duyệt hỗ trợ.
   */
  function say(text, opts = {}) {
    const my = ++seq;
    const parts = String(text || '').split('|').map((s) => s.trim()).filter(Boolean);
    if (parts.length < 2) return sayOne(text, opts);
    return parts.reduce((p, part, i) => p.then(async () => {
      if (my !== seq) return;
      if (i) { await new Promise((r) => setTimeout(r, PAUSE)); if (my !== seq) return; }
      await sayOne(part, opts);
    }), Promise.resolve());
  }

  function sayOne(text, opts = {}) {
    const ko = opts.lang ? opts.lang === 'ko' : learnKo();
    cancel();
    return new Promise((resolve) => {
      const words = String(text || '').split(/\s+/).length;
      let guard = null;
      const finish = () => {
        clearTimeout(guard);
        if (finishPrev === finish) finishPrev = null;
        resolve();
      };
      finishPrev = finish;
      // Dự phòng: một số trình duyệt không báo "đọc xong", hoặc không có giọng đọc
      guard = setTimeout(finish, ok ? 2500 + words * 900 : 500 + words * 450);
      if (!ok || !text) return;
      // Chờ một chút sau cancel(), nếu không Chrome đôi khi bỏ qua câu mới
      timer = setTimeout(() => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = ko ? 'ko-KR' : 'en-US';
        const v = ko ? koVoice : voice;
        if (v) u.voice = v;
        u.rate = opts.rate || Number(Store.settings.rate) || 0.8;
        u.pitch = 1.1;
        u.onend = finish;
        u.onerror = finish;
        if (opts.onWord) u.onboundary = (e) => { if (e.name === 'word') opts.onWord(e.charIndex); };
        speechSynthesis.speak(u);
      }, 60);
    });
  }

  function cancel() {
    clearTimeout(timer);
    if (finishPrev) finishPrev();
    if (ok) speechSynthesis.cancel();
  }

  function stop() {
    seq++;
    cancel();
  }

  return { ok, say, stop, hasKorean: () => !!koVoice };
})();

const Sound = (() => {
  let ctx = null;

  function audio() {
    if (!Store.settings.sfx) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(c, freq, start, dur, type, vol) {
    const o = c.createOscillator();
    const g = c.createGain();
    const t = c.currentTime + start;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  return {
    tap() {
      const c = audio();
      if (c) tone(c, 660, 0, 0.08, 'sine', 0.06);
    },
    correct() {
      const c = audio();
      if (c) [523, 659, 784, 1047].forEach((f, i) => tone(c, f, i * 0.09, 0.28, 'triangle', 0.12));
    },
    pop() {
      const c = audio();
      if (!c) return;
      const o = c.createOscillator();
      const g = c.createGain();
      const t = c.currentTime;
      o.type = 'square';
      o.frequency.setValueAtTime(750, t);
      o.frequency.exponentialRampToValueAtTime(120, t + 0.12);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + 0.16);
    },

    /* Nhạc nền vui cho bài vè: hợp âm C – G – Am – F, nhịp 100, rất nhỏ để không át giọng đọc */
    music: (() => {
      const CHORDS = [[261.6, 329.6, 392], [196, 246.9, 293.7], [220, 261.6, 329.6], [174.6, 220, 261.6]];
      const BEAT = 0.6;
      let loop = null;
      let next = 0;
      let beat = 0;
      return {
        start() {
          const c = audio();
          if (!c || loop) return;
          next = c.currentTime + 0.1;
          beat = 0;
          loop = setInterval(() => {
            while (next < c.currentTime + 0.4) {
              const chord = CHORDS[Math.floor(beat / 4) % CHORDS.length];
              tone(c, chord[0] / 2, next - c.currentTime, 0.35, 'sine', 0.05);            // bè trầm
              const note = chord[[0, 1, 2, 1][beat % 4]];
              tone(c, note * 2, next - c.currentTime, 0.25, 'triangle', 0.025);          // tiếng leng keng
              next += BEAT;
              beat++;
            }
          }, 120);
        },
        stop() { clearInterval(loop); loop = null; },
      };
    })(),
  };
})();
