/* Hàm dùng chung: vẽ hình minh hoạ, xáo trộn, hiệu ứng vui */
const rand = (n) => Math.floor(Math.random() * n);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample(list, n, exclude = []) {
  return shuffle(list.filter((x) => !exclude.includes(x))).slice(0, n);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const SHAPES = {
  circle: '<circle cx="50" cy="50" r="42"/>',
  square: '<rect x="12" y="12" width="76" height="76" rx="6"/>',
  triangle: '<polygon points="50,9 94,88 6,88"/>',
  rectangle: '<rect x="4" y="26" width="92" height="48" rx="6"/>',
  star: '<polygon points="50,5 61,38 96,38 68,59 79,93 50,72 21,93 32,59 4,38 39,38"/>',
  heart: '<path d="M50 88C20 66 5 48 5 30 5 15 17 6 30 6c10 0 17 6 20 14 3-8 10-14 20-14 13 0 25 9 25 24 0 18-15 36-45 58z"/>',
  oval: '<ellipse cx="50" cy="50" rx="45" ry="30"/>',
  diamond: '<polygon points="50,4 88,50 50,96 12,50"/>',
};

function shapeSVG(name, fill) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${fill}" stroke="rgba(0,0,0,.18)" stroke-width="4" stroke-linejoin="round">${SHAPES[name]}</g></svg>`;
}

/* Mũi tên vẽ bằng SVG (emoji mũi tên trên Windows trông như ô vuông xanh) */
const arrowSVG = (dir) => `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="${dir < 0 ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Nút phát / tạm dừng (emoji ▶️ trên Windows cũng hiện thành ô vuông xanh) */
const playSVG = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const pauseSVG = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/></svg>';

/* Chữ cầu vồng: mỗi chữ cái một màu */
const RAINBOW = ['#FF4D6D', '#FF8C1A', '#F2B705', '#3DB54A', '#1E90FF', '#8B5CF6', '#FF5FA2'];
function rainbow(text, start = 0) {
  let k = start;
  return Array.from(String(text)).map((ch) => {
    if (ch === ' ') return ' ';
    const color = RAINBOW[k++ % RAINBOW.length];
    return `<span class="rb" style="color:${color}">${esc(ch)}</span>`;
  }).join('');
}

/* Hình minh hoạ của một từ: emoji, nhiều emoji để đếm, vệt màu, hình khối hoặc hình vẽ */
function visualHTML(it) {
  if (it.swatch) return `<span class="vis swatch" style="--sw:${it.swatch}"></span>`;
  if (it.shape) return `<span class="vis shape">${shapeSVG(it.shape, it.fill)}</span>`;
  if (it.art) return `<span class="vis art">${ART[it.art]}</span>`;
  if (it.count) {
    const icons = Array.from({ length: it.count }, () => `<i>${it.emoji}</i>`).join('');
    return `<span class="vis count n${it.count}">${icons}</span>`;
  }
  return `<span class="vis emoji">${it.emoji}</span>`;
}

/*
 * Ảnh thật bên cạnh hình (nếu có ảnh và bố mẹ bật "Ảnh thật"). Không có mạng thì ảnh tự ẩn.
 * Từ có 2 ảnh (ví dụ Child) thì hiện cả 2 ảnh, nhỏ hơn một chút.
 */
// Chủ đề chỉ hiện ảnh thật (bỏ hình vẽ) khi từ đó đã có ảnh thật
const PHOTO_ONLY_TOPICS = ['family'];

/* Hình vẽ + ảnh thật của một từ; chủ đề trong PHOTO_ONLY_TOPICS có ảnh thật thì bỏ hình vẽ */
function picsHTML(topicId, it, cls, visualWrap = (v) => v) {
  const photo = photoHTML(topicId, it, cls);
  if (photo && PHOTO_ONLY_TOPICS.includes(it.src || topicId)) return photo;
  return visualWrap(visualHTML(it)) + photo;
}

function photoHTML(topicId, it, cls = '') {
  if (!Store.settings.photos) return '';
  // it.src: chủ đề gốc của từ (từ trong "Từ đang học" vẫn dùng ảnh của chủ đề gốc)
  const srcs = photoURLs(it.src || topicId, it.word);
  if (!srcs.length) return '';
  const one = (src) => `<span class="photo ${cls}"><img src="${src}" alt="${esc(W(it))}" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></span>`;
  return srcs.length > 1 ? `<span class="photo-pair">${srcs.map(one).join('')}</span>` : one(srcs[0]);
}

/* Hình trong truyện / bài vè: chuỗi emoji, hoặc 'art:tên' để dùng hình vẽ trong art.js */
function picHTML(pic) {
  return String(pic).split(' ').map((p) => (p.startsWith('art:')
    ? `<span class="vis art">${ART[p.slice(4)]}</span>`
    : `<span class="pic-emoji">${p}</span>`)).join('');
}

/* ----- Từ theo ngôn ngữ bé đang học (tiếng Anh hoặc tiếng Hàn) ----- */
// Chữ hiển thị: "Dog" hoặc "강아지"
const W = (it) => (learnKo() && it.ko ? it.ko[0] : it.word);
// Cách đọc: IPA cho tiếng Anh (/dɔɡ/), phiên âm Latin cho tiếng Hàn (gangaji)
const pronOf = (it) => (learnKo() ? (it.ko ? it.ko[1] : '') : (typeof IPA !== 'undefined' && IPA[it.word] ? `/${IPA[it.word]}/` : ''));
const pronHTML = (it, cls = '') => { const p = pronOf(it); return p ? `<span class="pron ${cls}">${esc(p)}</span>` : ''; };

const bigHTML = (it) => `<span class="big-face">${it.big}</span>`;
const wordHTML = (it) => `<span class="word-face">${esc(W(it))}</span>`;

/* Mặt hiển thị trong trò chơi: chữ cái/số với ABC và Numbers, còn lại là hình */
const faceHTML = (it, topic) => (topic.face === 'big' ? bigHTML(it) : visualHTML(it));

/* Tên đọc trong câu hỏi trò chơi ("A", "3", "Dog" / "기역", "셋", "강아지") và câu đọc trên thẻ từ */
const gameName = (it) => (learnKo() ? (it.koName || W(it)) : (it.big || it.word));
const sayOf = (it) => (learnKo() ? (it.sayKo || W(it)) : (it.say || it.word));

function wiggle(el) {
  el.classList.remove('shake');
  void el.offsetWidth;
  el.classList.add('shake');
}

function bounce(el) {
  el.classList.remove('bounce');
  void el.offsetWidth;
  el.classList.add('bounce');
}

const PRAISE = ['Great job!', 'Well done!', 'Awesome!', 'You did it!', 'Super!', 'Yay!', 'Good job!'];
const praise = () => (learnKo() ? KO_PRAISE[rand(KO_PRAISE.length)] : PRAISE[rand(PRAISE.length)]);
// Câu tiếng của ngôn ngữ đang học trong KO_TEXT (tiếng Hàn) hoặc câu tiếng Anh truyền vào
const TT = (key, en) => (learnKo() ? KO_TEXT[key] : en);

/* Mưa sao và pháo giấy */
function celebrate(n = 22) {
  const fx = document.getElementById('fx');
  const icons = ['⭐', '🌟', '✨', '🎉', '💖', '🎈', '🌈'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'conf';
    s.textContent = icons[rand(icons.length)];
    s.style.left = `${Math.random() * 100}vw`;
    s.style.fontSize = `${24 + rand(26)}px`;
    s.style.animationDelay = `${Math.random() * 0.35}s`;
    s.style.setProperty('--x', `${Math.random() * 30 - 15}vw`);
    s.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    s.style.setProperty('--t', `${1.4 + Math.random() * 1.1}s`);
    fx.appendChild(s);
    setTimeout(() => s.remove(), 3200);
  }
}
