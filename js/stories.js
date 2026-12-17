/*
 * 🎵 BÀI VÈ và 📖 TRUYỆN TRANH (nội dung tự viết)
 * Mỗi trang: pic = emoji (cách nhau bằng dấu cách) hoặc 'art:tên-hình';
 *            text = câu tiếng Anh; ko = câu tiếng Hàn; vi = nghĩa tiếng Việt.
 * koTitle: tên tiếng Hàn. koPages: (tuỳ chọn) bộ trang riêng khi học tiếng Hàn.
 * Muốn thêm: chép một khối { id, title, ... } và viết các trang mới.
 */
const RHYMES = [
  {
    id: 'abc', title: 'ABC Chant', koTitle: '가나다 노래', vi: 'Vè chữ cái', icon: '🔤', color: '#FFB4A2',
    pages: [
      { pic: '🍎 🐻 🐱', text: 'A, B, C, D, E, F, G!', vi: 'A, B, C, D, E, F, G!' },
      { pic: '🎩 🍦 🪁 🦁', text: 'H, I, J, K, L, M, N!', vi: 'H, I, J, K, L, M, N!' },
      { pic: '🐙 🐷 👸 🐰', text: 'O, P, Q, R, S, T, U!', vi: 'O, P, Q, R, S, T, U!' },
      { pic: '🚐 🐳 🦊 🪀 🦓', text: 'V, W, X, Y, and Z!', vi: 'V, W, X, Y và Z!' },
      { pic: '🌈 🎉', text: 'Hooray! I can say my ABC!', vi: 'Hoan hô! Bé đọc được bảng chữ cái rồi!' },
    ],
    koPages: [
      { pic: '🎒 🦋 🐿️ 🍜', ko: '가, 나, 다, 라!', vi: 'Ga, na, da, ra!' },
      { pic: '🧢 🍌 🍎 🦆', ko: '마, 바, 사, 아!', vi: 'Ma, ba, sa, a!' },
      { pic: '🚗 🧀 🐘 🐰', ko: '자, 차, 카, 타!', vi: 'Ja, cha, ka, ta!' },
      { pic: '🍇 🦛 🎉', ko: '파, 하! 다 했어요!', vi: 'Pa, ha! Xong rồi!' },
    ],
  },
  {
    id: 'count', title: 'Count with Me', koTitle: '같이 세어요', vi: 'Cùng đếm nào', icon: '🔢', color: '#FFD97A',
    pages: [
      { pic: '🐸 🐸 🐸', text: 'One, two, three. Jump with me!', ko: '하나, 둘, 셋. 같이 뛰어요!', vi: 'Một, hai, ba. Nhảy cùng tớ nào!' },
      { pic: '👏 👏 ⚽', text: 'Four, five, six. Clap and kick!', ko: '넷, 다섯, 여섯. 박수 치고 차요!', vi: 'Bốn, năm, sáu. Vỗ tay và đá bóng!' },
      { pic: '🐥 🐥 🐥', text: 'Seven, eight, nine. Stand in a line!', ko: '일곱, 여덟, 아홉. 줄을 서요!', vi: 'Bảy, tám, chín. Xếp hàng nào!' },
      { pic: '🎉 🌟', text: 'Ten! Ten! Let\'s count again!', ko: '열! 열! 다시 세어요!', vi: 'Mười! Mười! Đếm lại nào!' },
    ],
  },
  {
    id: 'colors', title: 'Colors All Around', koTitle: '알록달록 색깔', vi: 'Màu sắc quanh em', icon: '🎨', color: '#C7B8FF',
    pages: [
      { pic: '🍎 ❤️', text: 'Red, red, like a big apple.', ko: '빨강, 빨강, 큰 사과처럼.', vi: 'Đỏ, đỏ, như quả táo to.' },
      { pic: '☀️ 🍌', text: 'Yellow, yellow, like the sun.', ko: '노랑, 노랑, 해님처럼.', vi: 'Vàng, vàng, như ông mặt trời.' },
      { pic: '🌿 🐸', text: 'Green, green, like the grass.', ko: '초록, 초록, 풀처럼.', vi: 'Xanh lá, như bãi cỏ.' },
      { pic: '🌊 🐳', text: 'Blue, blue, like the sea.', ko: '파랑, 파랑, 바다처럼.', vi: 'Xanh dương, như biển cả.' },
      { pic: '🌈', text: 'Colors, colors, fun for me!', ko: '색깔, 색깔, 정말 재밌어요!', vi: 'Màu sắc, màu sắc, thật vui!' },
    ],
  },
  {
    id: 'animals', title: 'Animal Friends', koTitle: '동물 친구', vi: 'Bạn động vật', icon: '🐮', color: '#A8E6A1',
    pages: [
      { pic: '🐶', text: 'Dog, dog. I see a dog!', ko: '강아지, 강아지. 강아지가 보여요!', vi: 'Chó, chó. Tớ thấy một con chó!' },
      { pic: '🐱', text: 'Cat, cat. I see a cat!', ko: '고양이, 고양이. 고양이가 보여요!', vi: 'Mèo, mèo. Tớ thấy một con mèo!' },
      { pic: '🐮', text: 'Cow, cow. I see a cow!', ko: '소, 소. 소가 보여요!', vi: 'Bò, bò. Tớ thấy một con bò!' },
      { pic: '🦆', text: 'Duck, duck. I see a duck!', ko: '오리, 오리. 오리가 보여요!', vi: 'Vịt, vịt. Tớ thấy một con vịt!' },
      { pic: '🦁', text: 'Lion, lion. I see a lion!', ko: '사자, 사자. 사자가 보여요!', vi: 'Sư tử, sư tử. Tớ thấy một con sư tử!' },
    ],
  },
  {
    id: 'diggers', title: 'Diggers at Work', koTitle: '일하는 공사 차량', vi: 'Xe công trình làm việc', icon: '🚜', color: '#FFE066',
    pages: [
      { pic: 'art:excavator', text: 'The excavator digs. Dig, dig, dig!', ko: '굴착기가 파요. 파, 파, 파!', vi: 'Máy xúc đào. Đào, đào, đào!' },
      { pic: 'art:dumptruck', text: 'The dump truck carries. Big, big, big!', ko: '덤프트럭이 날라요. 크다, 크다!', vi: 'Xe ben chở. To, to, to!' },
      { pic: 'art:mixer', text: 'The mixer goes round and round.', ko: '레미콘이 빙글빙글 돌아요.', vi: 'Xe trộn quay vòng vòng.' },
      { pic: 'art:roller', text: 'The roller rolls the ground.', ko: '롤러가 땅을 평평하게 해요.', vi: 'Xe lu lăn phẳng mặt đất.' },
      { pic: '👷 🏠', text: 'Beep, beep! The work is done!', ko: '빵빵! 일이 끝났어요!', vi: 'Bíp bíp! Xong việc rồi!' },
    ],
  },
];

const STORIES = [
  {
    id: 'duck', title: 'Little Duck Finds Mom', koTitle: '아기 오리의 엄마 찾기', vi: 'Vịt con tìm mẹ', icon: '🐥', color: '#FFF0A0',
    pages: [
      { pic: '🐥 ❓', text: 'Little Duck is lost. Where is Mom?', ko: '아기 오리가 길을 잃었어요. 엄마는 어디 있어요?', vi: 'Vịt con bị lạc. Mẹ đâu rồi?' },
      { pic: '🐥 🐮', text: 'Is this my mom? No, I am a cow.', ko: '우리 엄마예요? 아니, 나는 소야.', vi: 'Đây là mẹ tớ à? Không, tớ là bò.' },
      { pic: '🐥 🐷', text: 'Is this my mom? No, I am a pig.', ko: '우리 엄마예요? 아니, 나는 돼지야.', vi: 'Đây là mẹ tớ à? Không, tớ là lợn.' },
      { pic: '🐥 🐑', text: 'Is this my mom? No, I am a sheep.', ko: '우리 엄마예요? 아니, 나는 양이야.', vi: 'Đây là mẹ tớ à? Không, tớ là cừu.' },
      { pic: '🦆 🐥', text: 'Look! Here is Mom!', ko: '봐! 엄마 여기 있어!', vi: 'Nhìn kìa! Mẹ đây rồi!' },
      { pic: '🦆 ❤️ 🐥', text: 'Little Duck is happy. I love you, Mom!', ko: '아기 오리는 행복해요. 엄마, 사랑해요!', vi: 'Vịt con vui quá. Con yêu mẹ!' },
    ],
  },
  {
    id: 'diggers', title: 'The Busy Diggers', koTitle: '바쁜 공사 차량', vi: 'Những chiếc xe chăm chỉ', icon: '🏗️', color: '#FFE066',
    pages: [
      { pic: '🌳 🌳', text: 'Here is an empty field.', ko: '여기는 빈 땅이에요.', vi: 'Đây là một bãi đất trống.' },
      { pic: 'art:excavator', text: 'The excavator digs a big hole.', ko: '굴착기가 큰 구멍을 파요.', vi: 'Máy xúc đào một cái hố to.' },
      { pic: 'art:dumptruck', text: 'The dump truck takes the dirt away.', ko: '덤프트럭이 흙을 날라요.', vi: 'Xe ben chở đất đi.' },
      { pic: 'art:mixer', text: 'The mixer makes the concrete.', ko: '레미콘이 콘크리트를 만들어요.', vi: 'Xe trộn làm bê tông.' },
      { pic: 'art:crane', text: 'The crane lifts the blocks up high.', ko: '크레인이 블록을 높이 들어요.', vi: 'Cần cẩu nhấc gạch lên cao.' },
      { pic: '🏠 🎉', text: 'Look! A new house! Hooray!', ko: '와! 새 집이에요! 만세!', vi: 'Nhìn kìa! Một ngôi nhà mới! Hoan hô!' },
    ],
  },
  {
    id: 'bus', title: 'Red Bus Goes to School', koTitle: '빨간 버스, 학교 가요', vi: 'Xe buýt đỏ đến trường', icon: '🚌', color: '#FFB3C7',
    pages: [
      { pic: '🚌', text: 'This is a red bus. Beep, beep!', ko: '빨간 버스예요. 빵빵!', vi: 'Đây là xe buýt đỏ. Bíp bíp!' },
      { pic: '🚏 👦', text: 'The bus stops. A boy gets on.', ko: '버스가 멈춰요. 남자아이가 타요.', vi: 'Xe dừng lại. Một bạn trai lên xe.' },
      { pic: '🚏 👧', text: 'The bus stops. A girl gets on.', ko: '버스가 멈춰요. 여자아이가 타요.', vi: 'Xe dừng lại. Một bạn gái lên xe.' },
      { pic: '🚌 ⛰️', text: 'The bus goes up the hill.', ko: '버스가 언덕을 올라가요.', vi: 'Xe buýt leo lên đồi.' },
      { pic: '🏫 👋', text: 'Here is the school! Bye, bye, bus!', ko: '학교에 왔어요! 버스야, 안녕!', vi: 'Đến trường rồi! Tạm biệt xe buýt!' },
    ],
  },
  {
    id: 'bed', title: 'Time for Bed', koTitle: '잘 시간이에요', vi: 'Đến giờ đi ngủ', icon: '🌙', color: '#D7CCFF',
    pages: [
      { pic: '🌇', text: 'The sun goes down.', ko: '해가 져요.', vi: 'Mặt trời lặn.' },
      { pic: '🛁 🦆', text: 'I take a bath. Splash, splash!', ko: '목욕을 해요. 첨벙첨벙!', vi: 'Bé đi tắm. Tóe tóe!' },
      { pic: '🦷 ✨', text: 'I brush my teeth.', ko: '이를 닦아요.', vi: 'Bé đánh răng.' },
      { pic: '📖 👨', text: 'I read a book with Dad.', ko: '아빠랑 책을 읽어요.', vi: 'Bé đọc sách cùng bố.' },
      { pic: '🌙 😴', text: 'Good night! Sleep tight!', ko: '잘 자요! 좋은 꿈 꿔요!', vi: 'Chúc ngủ ngon!' },
    ],
  },
];

// Tên và các trang theo ngôn ngữ đang học
const bookTitle = (b) => (learnKo() && b.koTitle ? b.koTitle : b.title);
const bookPages = (b) => (learnKo() && b.koPages ? b.koPages : b.pages);
const pageText = (p) => (learnKo() ? p.ko || p.text : p.text);

/*
 * Trình đọc dùng chung cho truyện và bài vè:
 * đọc từng trang, tô sáng từng từ đang đọc, chạm vào một từ để nghe riêng từ đó.
 * music = true: có nhạc nền (bài vè).
 */
function readerView({ root, book, music, onFinish }) {
  const pages = bookPages(book);
  const n = pages.length;
  let i = 0;
  let playing = false;
  let token = 0;

  root.innerHTML = `
    <div class="book" style="--c:${book.color}">
      <div class="page"></div>
      <button class="bigplay" aria-label="Play">${playSVG}</button>
    </div>
    <div class="vbar" aria-hidden="true"><i></i></div>
    <div class="vcontrols">
      <button class="navbtn" data-r="prev" aria-label="Previous">${arrowSVG(-1)}</button>
      <button class="navbtn play" data-r="toggle" aria-label="Play">${playSVG}</button>
      <button class="navbtn" data-r="next" aria-label="Next">${arrowSVG(1)}</button>
    </div>
    <div class="counter vcount"></div>`;

  const pageEl = $('.page', root);
  const bigplay = $('.bigplay', root);
  const toggle = $('[data-r="toggle"]', root);

  function render() {
    const p = pages[i];
    let pos = 0;
    // Mỗi từ một thẻ span, ghi lại vị trí ký tự để khớp với sự kiện đọc
    const words = pageText(p).split(' ').map((w) => {
      const html = `<span class="w" data-at="${pos}" data-word="${esc(w.replace(/[.,!?“”"]/g, ''))}">${esc(w)}</span>`;
      pos += w.length + 1;
      return html;
    }).join(' ');
    pageEl.innerHTML = `
      <div class="page-pic">${picHTML(p.pic)}</div>
      <p class="page-text">${words}</p>
      ${isVi() ? `<p class="page-vi vi">${p.vi}</p>` : ''}`;
    $('.vbar i', root).style.width = `${((i + 1) / n) * 100}%`;
    $('.vcount', root).textContent = `${i + 1} / ${n}`;
    toggle.innerHTML = playing ? pauseSVG : playSVG;
    bigplay.hidden = playing;
  }

  function highlight(charIndex) {
    const ws = $$('.w', pageEl);
    let cur = ws[0];
    ws.forEach((w) => { if (+w.dataset.at <= charIndex) cur = w; });
    ws.forEach((w) => w.classList.toggle('on', w === cur));
  }

  async function readPage(tk) {
    render();
    bounce($('.page-pic', pageEl));
    await Speech.say(pageText(pages[i]), { onWord: highlight });
    if (tk !== token) return;
    $$('.w', pageEl).forEach((w) => w.classList.remove('on'));
    await wait(music ? 500 : 900);
    if (tk !== token) return;
    if (i < n - 1) { i++; readPage(tk); return; }
    stopPlaying();
    celebrate(30);
    Sound.correct();
    Speech.say(TL('The end!', '끝!'));
    if (onFinish) onFinish();
  }

  function startPlaying() {
    playing = true;
    token++;
    if (music) Sound.music.start();
    readPage(token);
  }

  function stopPlaying() {
    playing = false;
    token++;
    Sound.music.stop();
    Speech.stop();
    render();
  }

  function go(d) {
    i = (i + d + n) % n;
    Sound.tap();
    if (playing) { token++; readPage(token); } else render();
  }

  // Chạm vào một từ: đọc riêng từ đó
  pageEl.addEventListener('click', (e) => {
    const w = e.target.closest('.w');
    if (!w) { if (!playing) startPlaying(); return; }
    if (playing) stopPlaying();
    bounce(w);
    Speech.say(w.dataset.word);
  });
  bigplay.addEventListener('click', startPlaying);
  toggle.addEventListener('click', () => (playing ? stopPlaying() : startPlaying()));
  $('[data-r="prev"]', root).addEventListener('click', () => go(-1));
  $('[data-r="next"]', root).addEventListener('click', () => go(1));
  const onPause = () => { if (playing) stopPlaying(); };
  window.addEventListener('pause-media', onPause);

  render();
  return () => {
    token++;
    Sound.music.stop();
    Speech.stop();
    window.removeEventListener('pause-media', onPause);
  };
}
