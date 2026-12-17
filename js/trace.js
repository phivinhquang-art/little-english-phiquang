/*
 * ✏️ TÔ CHỮ – bé dùng ngón tay (hoặc chuột) tô theo chữ mờ.
 * Tô phủ đủ phần lớn nét chữ mà không lem ra ngoài quá nhiều là đạt.
 */
// only: 'en' / 'ko' = chỉ hiện khi học tiếng Anh / tiếng Hàn
const TRACE_SETS = {
  upper: { label: 'ABC', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', only: 'en' },
  lower: { label: 'abc', chars: 'abcdefghijklmnopqrstuvwxyz', only: 'en' },
  consonants: { label: 'ㄱㄴㄷ', chars: 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ', only: 'ko' },
  vowels: { label: 'ㅏㅓㅗ', chars: 'ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ', only: 'ko' },
  numbers: { label: '123', chars: '0123456789' },
};
const traceSetVisible = (s) => !s.only || s.only === (learnKo() ? 'ko' : 'en');
const defaultTraceSet = () => (learnKo() ? 'consonants' : 'upper');
const NUMBER_NAMES = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

function traceView({ root, setId, onWin }) {
  if (!TRACE_SETS[setId] || !traceSetVisible(TRACE_SETS[setId])) setId = defaultTraceSet();
  const set = TRACE_SETS[setId];
  const chars = Array.from(set.chars);
  let i = 0;
  let timer = null;

  root.innerHTML = `
    <div class="trace-tabs" role="tablist">
      ${Object.entries(TRACE_SETS).filter(([, s]) => traceSetVisible(s)).map(([id, s]) => `<button role="tab" aria-selected="${id === setId}" data-go="#/trace/${id}">${s.label}</button>`).join('')}
    </div>
    <div class="trace-box">
      <canvas class="trace-canvas" aria-label="Tracing board"></canvas>
      <div class="trace-hint" aria-hidden="true">☝️</div>
    </div>
    <div class="vcontrols">
      <button class="navbtn" data-t="prev" aria-label="Previous">${arrowSVG(-1)}</button>
      <button class="navbtn" data-t="clear" aria-label="Clear">🧽</button>
      <button class="navbtn" data-t="listen" aria-label="Listen">🔊</button>
      <button class="navbtn" data-t="next" aria-label="Next">${arrowSVG(1)}</button>
    </div>
    <div class="counter vcount"></div>`;

  const canvas = $('.trace-canvas', root);
  const ctx = canvas.getContext('2d');
  const guide = document.createElement('canvas');  // chữ mẫu (để chấm)
  const ink = document.createElement('canvas');    // nét bé đã tô (để chấm)
  let size = 300;
  let dpr = 1;
  let guideMask = null;
  let guideCount = 0;
  let drawing = false;
  let done = false;
  let color = 0;
  let lastPt = null;

  const jamo = (ch) => HANGUL.find((h) => h[0] === ch);
  const nameOf = (ch) => {
    if (/[0-9]/.test(ch)) return learnKo() ? (+ch ? KO[NUMBER_NAMES[+ch]][0] : '영') : NUMBER_NAMES[+ch];
    if (jamo(ch)) return `${jamo(ch)[1]}.`;
    return `${ch.toUpperCase()}.`;
  };
  const sayChar = () => {
    const ch = chars[i];
    if (/[0-9]/.test(ch)) return Speech.say(nameOf(ch));
    if (jamo(ch)) return Speech.say(`${jamo(ch)[1]}.|${jamo(ch)[3]}.`);
    const row = LETTERS.find((l) => l[0] === ch.toUpperCase());
    return Speech.say(`${ch.toUpperCase()}.|${row[1]}.`);
  };

  function fontFor(px) { return `700 ${px}px Fredoka, Jua, "Baloo 2", "Malgun Gothic", "Arial Rounded MT Bold", sans-serif`; }

  function drawGuide() {
    const ch = chars[i];
    const px = Math.round(size * (/[a-z]/.test(ch) ? 0.78 : jamo(ch) ? 0.66 : 0.72));
    // Mặt nạ chữ (để chấm điểm), vẽ ở độ phân giải thường
    guide.width = size; guide.height = size;
    const g = guide.getContext('2d');
    g.clearRect(0, 0, size, size);
    g.font = fontFor(px);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#000';
    g.fillText(ch, size / 2, size * 0.53);
    const data = g.getImageData(0, 0, size, size).data;
    guideMask = new Uint8Array(size * size);
    guideCount = 0;
    for (let k = 0; k < size * size; k++) if (data[k * 4 + 3] > 128) { guideMask[k] = 1; guideCount++; }

    ink.width = size; ink.height = size;

    // Chữ mờ có viền nét đứt cho bé nhìn theo
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.font = fontFor(px);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#EEE7FB';
    ctx.fillText(ch, size / 2, size * 0.53);
    ctx.setLineDash([size * 0.025, size * 0.02]);
    ctx.lineWidth = Math.max(2, size * 0.008);
    ctx.strokeStyle = '#B7A5E6';
    ctx.strokeText(ch, size / 2, size * 0.53);
    ctx.setLineDash([]);
  }

  function setup() {
    const box = $('.trace-box', root);
    size = Math.floor(Math.min(box.clientWidth, window.innerHeight * 0.55, 520));
    dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    show();
  }

  function show() {
    done = false;
    drawGuide();
    $('.vcount', root).textContent = `${i + 1} / ${chars.length}`;
    $('.trace-hint', root).hidden = false;
  }

  function point(e) {
    const r = canvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function stroke(a, b) {
    const w = size * 0.085;
    const hue = RAINBOW[color % RAINBOW.length];
    for (const [c, scale, col] of [[ctx, dpr, hue], [ink.getContext('2d'), 1, '#000']]) {
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.lineWidth = w;
      c.strokeStyle = col;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(b.x, b.y);
      c.stroke();
    }
  }

  function check() {
    const data = ink.getContext('2d').getImageData(0, 0, size, size).data;
    let covered = 0;
    let inked = 0;
    let outside = 0;
    for (let k = 0; k < size * size; k += 2) {
      const on = data[k * 4 + 3] > 128;
      if (on) { inked++; if (!guideMask[k]) outside++; }
      if (on && guideMask[k]) covered++;
    }
    const coverage = covered / (guideCount / 2);
    const spill = inked ? outside / inked : 0;
    if (coverage >= 0.6 && spill < 0.6) {
      done = true;
      Sound.correct();
      celebrate();
      if (onWin) onWin();
      Speech.say(`${nameOf(chars[i])} ${praise()}`);
      timer = setTimeout(() => { i = (i + 1) % chars.length; show(); sayChar(); }, 2200);
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (done) return;
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    lastPt = point(e);
    stroke(lastPt, lastPt);
    $('.trace-hint', root).hidden = true;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = point(e);
    stroke(lastPt, p);
    lastPt = p;
  });
  const end = () => {
    if (!drawing) return;
    drawing = false;
    color++;
    check();
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  const go = (d) => { clearTimeout(timer); i = (i + d + chars.length) % chars.length; Sound.tap(); show(); sayChar(); };
  $('[data-t="prev"]', root).addEventListener('click', () => go(-1));
  $('[data-t="next"]', root).addEventListener('click', () => go(1));
  $('[data-t="clear"]', root).addEventListener('click', () => { clearTimeout(timer); Sound.tap(); show(); });
  $('[data-t="listen"]', root).addEventListener('click', sayChar);

  const onResize = () => setup();
  window.addEventListener('resize', onResize);

  // Đợi font Fredoka tải xong để chữ mẫu vẽ đúng kiểu
  const ready = document.fonts && document.fonts.load
    ? Promise.all([document.fonts.load('700 100px Fredoka'), document.fonts.load('100px Jua', 'ㄱㅏ')]).catch(() => {})
    : Promise.resolve();
  ready.then(() => { setup(); sayChar(); });

  return () => {
    clearTimeout(timer);
    window.removeEventListener('resize', onResize);
  };
}
