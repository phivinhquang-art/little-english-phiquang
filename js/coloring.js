/*
 * 🖍️ TÔ MÀU – chọn màu rồi chạm vào từng phần của bức tranh để tô.
 * Tranh: các xe công trình trong art.js + vài tranh đơn giản vẽ thêm ở đây.
 */
const COLOR_ART = (() => {
  const D = '#3B2F5C';
  const wrap = (body) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="${D}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  return {
    house: wrap(`
      <rect x="18" y="44" width="64" height="46" fill="#FFE0B2"/>
      <polygon points="10,46 50,12 90,46" fill="#E57373"/>
      <rect x="42" y="62" width="16" height="28" fill="#8D6E63"/>
      <rect x="24" y="52" width="14" height="14" fill="#BDE8FF"/>
      <rect x="62" y="52" width="14" height="14" fill="#BDE8FF"/>
      <rect x="66" y="18" width="8" height="16" fill="#A1887F"/>
      <circle cx="54" cy="77" r="1.5" fill="${D}"/>`),
    fish: wrap(`
      <ellipse cx="46" cy="50" rx="30" ry="20" fill="#FFB74D"/>
      <polygon points="74,50 94,34 94,66" fill="#FF8A65"/>
      <path d="M40 32 Q48 20 58 32Z" fill="#FF8A65"/>
      <circle cx="30" cy="46" r="5" fill="#fff"/>
      <circle cx="30" cy="46" r="2" fill="${D}"/>
      <path d="M46 38 Q54 50 46 62" fill="none"/>`),
    butterfly: wrap(`
      <ellipse cx="32" cy="36" rx="20" ry="16" fill="#BA68C8"/>
      <ellipse cx="68" cy="36" rx="20" ry="16" fill="#BA68C8"/>
      <ellipse cx="34" cy="66" rx="15" ry="13" fill="#4FC3F7"/>
      <ellipse cx="66" cy="66" rx="15" ry="13" fill="#4FC3F7"/>
      <circle cx="30" cy="36" r="6" fill="#FFF176"/>
      <circle cx="70" cy="36" r="6" fill="#FFF176"/>
      <rect x="46" y="26" width="8" height="52" rx="4" fill="#5D4037"/>
      <path d="M48 26 Q42 14 36 12 M52 26 Q58 14 64 12" fill="none"/>`),
    rocket: wrap(`
      <path d="M50 6 Q70 26 66 70 L34 70 Q30 26 50 6Z" fill="#ECEFF1"/>
      <circle cx="50" cy="38" r="9" fill="#81D4FA"/>
      <polygon points="34,52 20,76 34,72" fill="#E57373"/>
      <polygon points="66,52 80,76 66,72" fill="#E57373"/>
      <rect x="40" y="70" width="20" height="8" fill="#90A4AE"/>
      <path d="M42 78 Q50 98 58 78Z" fill="#FFB74D"/>`),
  };
})();

// Danh sách tranh: [khoá, svg, từ tương ứng để đọc tên]
function coloringPictures() {
  const words = { excavator: 'Excavator', bulldozer: 'Bulldozer', dumptruck: 'Dump truck', mixer: 'Concrete truck',
    roller: 'Roller', crane: 'Crane', forklift: 'Forklift' };
  const find = (topicId, w) => TOPICS.find((t) => t.id === topicId).items.find((it) => it.word === w);
  return Object.keys(ART).filter((k) => words[k]).map((k) => [k, ART[k], find('construction', words[k])])
    .concat([
      ['house', COLOR_ART.house, find('places', 'Home')],
      ['fish', COLOR_ART.fish, find('animals', 'Fish')],
      ['butterfly', COLOR_ART.butterfly, find('bugs', 'Butterfly')],
      ['rocket', COLOR_ART.rocket, find('space', 'Rocket')],
    ]);
}

const PAINTS = ['#FF4D6D', '#FF8C1A', '#FFD43B', '#3DB54A', '#1E90FF', '#8B5CF6', '#FF8FB8', '#8D5B3E', '#90A4AE', '#222222', '#FFFFFF', '#BDE8FF'];

function coloringView({ root, start, onWin }) {
  const pics = coloringPictures();
  let i = Math.min(Math.max(0, start || 0), pics.length - 1);
  let paint = PAINTS[0];
  let rewarded = false;

  root.innerHTML = `
    <div class="color-title"></div>
    <div class="color-board"></div>
    <div class="palette" role="radiogroup" aria-label="Colors">
      ${PAINTS.map((c, k) => `<button class="paint${k === 0 ? ' on' : ''}" style="--p:${c}" data-paint="${c}" role="radio" aria-checked="${k === 0}" aria-label="Color ${k + 1}"></button>`).join('')}
    </div>
    <div class="vcontrols">
      <button class="navbtn" data-c="prev" aria-label="Previous">${arrowSVG(-1)}</button>
      <button class="navbtn" data-c="reset" aria-label="Start again">🔄</button>
      <button class="navbtn" data-c="example" aria-label="Show colors">✨</button>
      <button class="navbtn" data-c="next" aria-label="Next">${arrowSVG(1)}</button>
    </div>`;

  const board = $('.color-board', root);
  const fillable = () => $$('rect, circle, ellipse, polygon, path', board).filter((el) => el.dataset.orig !== 'none');

  function show() {
    const [, svg, it] = pics[i];
    board.innerHTML = svg;
    rewarded = false;
    $$('rect, circle, ellipse, polygon, path', board).forEach((el) => {
      const f = el.getAttribute('fill');
      el.dataset.orig = f || 'none';
      if (f && f !== 'none') el.setAttribute('fill', '#FFFFFF');
    });
    $('.color-title', root).innerHTML = it ? `<span>${rainbow(W(it))}</span> ${pronHTML(it)}` : '';
    if (it) Speech.say(W(it));
  }

  board.addEventListener('click', (e) => {
    const el = e.target.closest('rect, circle, ellipse, polygon, path');
    if (!el || el.dataset.orig === 'none') return;
    el.setAttribute('fill', paint);
    el.dataset.done = '1';
    Sound.pop();
    // Tô được khoảng 3/4 bức tranh là được khen (bé nhỏ khó chạm trúng các chi tiết rất nhỏ)
    const parts = fillable();
    if (!rewarded && parts.filter((x) => x.dataset.done).length >= parts.length * 0.75) {
      rewarded = true;
      celebrate(30);
      Sound.correct();
      Speech.say(praise());
      if (onWin) onWin();
    }
  });

  $$('.paint', root).forEach((b) => b.addEventListener('click', () => {
    paint = b.dataset.paint;
    $$('.paint', root).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    Sound.tap();
  }));
  const go = (d) => { i = (i + d + pics.length) % pics.length; Sound.tap(); show(); };
  $('[data-c="prev"]', root).addEventListener('click', () => go(-1));
  $('[data-c="next"]', root).addEventListener('click', () => go(1));
  $('[data-c="reset"]', root).addEventListener('click', () => { Sound.tap(); show(); });
  $('[data-c="example"]', root).addEventListener('click', () => {
    fillable().forEach((el) => { el.setAttribute('fill', el.dataset.orig); el.dataset.done = '1'; });
    Sound.tap();
  });

  show();
}
