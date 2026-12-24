/* Điều hướng giữa các màn hình, thẻ từ, video, góc bố mẹ, nhắc giờ nghỉ và chuyển ngôn ngữ EN/VI */
(function () {
  const app = document.getElementById('app');
  const modal = document.getElementById('modal');
  let cleanup = null;
  let parentOk = false;

  /* ---------- Chữ giao diện theo ngôn ngữ ---------- */
  const TEXT = {
    en: {
      tagline: 'Tap a picture to start!', learn: 'Learn', watch: 'Watch', video: 'Video',
      parents: 'Grown-ups', settings: 'Settings', language: 'Language',
      speed: 'Reading speed', verySlow: 'Very slow', slow: 'Slow', normal: 'Normal',
      testVoice: 'Test the voice', listen: '🔊 Listen', sfx: 'Sound effects',
      level: 'Difficulty', easy: 'Easy · age 2–3', hard: 'Harder · age 4–6',
      breakAfter: 'Break reminder', min: 'min', off: 'Off',
      noVoice: 'This browser cannot read English aloud. Please use Chrome, Edge or Safari.',
      progress: 'Progress', words: 'words', hint: 'Numbers show how many rounds your child has completed.',
      reset: 'Reset progress', resetConfirm: 'Delete all learning progress? This cannot be undone.',
      gateTitle: 'For grown-ups', gateAsk: 'Answer to continue:', gateErr: 'Not quite. Try again!',
      cancel: 'Cancel', ok: 'OK',
      breakTitle: 'Time for a break!', breakText: 'Drink some water, stretch, and look far away 👀',
      breakGo: 'Grown-ups: continue',
      funZone: 'Fun Zone', songs: 'Songs', stories: 'Stories', trace: 'Trace',
      wotd: 'Word of the Day', learnIt: 'Learn it',
      starsCount: 'stars',
      autoNext: 'Auto 2.25s',
      proForAdults: 'For grown-ups', proTitle: 'Engineer English', proGroupsN: 'groups', proTermsN: 'terms',
      proSub: 'Construction, MEP, QS & payment, bidding, FIDIC, meetings – for grown-ups',
      proSearch: 'Search English or Vietnamese…', proNone: 'No matching terms.', proAll: 'All terms',
      proCards: 'Flashcards', proQuiz: 'Quiz', proListen: '▶ Listen all', proStop: '■ Stop',
      proExample: 'Example', proShow: 'Tap to show the meaning', proCardHint: 'Tap the card (or press Space) to show / hear again · ← → to move',
      proQuizAsk: 'Which English term means:', proAgain: 'Try again', proBackList: 'Word list', proPerfect: 'Perfect!',
      myClear: '🗑️ Remove all', myClearSure: 'Tap again to remove all', myShiftHint: 'Tip: tap “+ Learn” on one word, then hold Shift and tap another word to select every word in between.',
      myWords: 'My Words', myAdd: '+ Learn', myOn: '✓ Learning',
      myEmpty: 'No words yet. Open the Picture Dictionary and tap “+ Learn” next to the words your child is learning.',
      myFew: 'Choose at least 3 words to unlock the games.', myOpenDict: '📕 Choose words',
      photos: 'Real photos', scenery: 'Moving background',
      lessons: 'Lessons by Age', age: 'Age', lessonsN: 'lessons', learning: 'I\'m learning',
      goals: 'Goals', goalWords: 'Recognize and say these words:', goalPhrases: 'Use these phrases:',
      howTo: 'How to teach (about 15 minutes)', tip: 'Teacher tip', listenBtn: 'Listen', slow: 'Slow',
      phrases: 'Phrases', activity: 'Activity', review: 'Review', playTime: 'Play time!',
      playHint: 'Great job! Now practise with a video and games:', print: 'Print', printNow: 'Print this lesson',
      letterName: 'Letter name', letterSound: 'Sound', meaning: 'Meaning',
      phrasesTitle: 'Everyday Phrases', phrasesSub: 'Little sentences to say every day',
      dict: 'Picture Dictionary', dictSub: 'Every word with IPA, Korean and Vietnamese',
      search: 'Search a word…', all: 'All', found: 'words', coloring: 'Coloring',
      playAll: '▶ Play all', stopAll: '■ Stop',
      photoCredits: 'Photo credits', creditsIntro: 'Photos from Wikimedia Commons. Each photo belongs to its author and is used under the license shown. Tap a photo name to see its page.',
      noKoVoice: 'No Korean voice was found. Use Microsoft Edge or Chrome (they have online Korean voices), or add Korean in Windows Settings → Time & language → Speech.',
      credits: 'Real photos come from Wikimedia Commons (free licenses, many photographers). "Say it!" uses the browser\'s online speech service.',
    },
    vi: {
      tagline: 'Chạm vào hình để bắt đầu!', learn: 'Học từ', watch: 'Xem video', video: 'Xem video',
      parents: 'Góc bố mẹ', settings: 'Cài đặt', language: 'Ngôn ngữ',
      speed: 'Tốc độ đọc', verySlow: 'Rất chậm', slow: 'Chậm', normal: 'Bình thường',
      testVoice: 'Thử giọng đọc', listen: '🔊 Nghe thử', sfx: 'Âm thanh hiệu ứng',
      level: 'Độ khó', easy: 'Dễ · 2–3 tuổi', hard: 'Khó · 4–6 tuổi',
      breakAfter: 'Nhắc bé nghỉ sau', min: 'phút', off: 'Tắt',
      noVoice: 'Trình duyệt này không đọc được tiếng Anh. Hãy dùng Chrome, Edge hoặc Safari.',
      progress: 'Tiến độ của bé', words: 'từ', hint: 'Số bên cạnh là số lượt bé đã hoàn thành.',
      reset: 'Xoá tiến độ', resetConfirm: 'Xoá toàn bộ tiến độ học của bé? Không thể hoàn tác.',
      gateTitle: 'Dành cho bố mẹ', gateAsk: 'Trả lời câu hỏi để tiếp tục:', gateErr: 'Chưa đúng, thử lại nhé.',
      cancel: 'Huỷ', ok: 'OK',
      breakTitle: 'Nghỉ một chút nhé!', breakText: 'Bé uống nước, vận động và nhìn ra xa 👀',
      breakGo: 'Bố mẹ: cho học tiếp',
      funZone: 'Góc vui chơi', songs: 'Bài vè', stories: 'Truyện', trace: 'Tô chữ',
      wotd: 'Từ của ngày', learnIt: 'Học ngay',
      starsCount: 'sao',
      autoNext: 'Tự chuyển 2,25s',
      proForAdults: 'Dành cho người lớn', proTitle: 'Tiếng Anh kỹ sư', proGroupsN: 'nhóm', proTermsN: 'từ',
      proSub: 'Xây dựng, cơ điện, khối lượng & thanh toán, đấu thầu, FIDIC, họp & email – dành cho người lớn',
      proSearch: 'Tìm tiếng Anh hoặc tiếng Việt…', proNone: 'Không tìm thấy từ nào.', proAll: 'Tất cả',
      proCards: 'Thẻ ghi nhớ', proQuiz: 'Trắc nghiệm', proListen: '▶ Nghe tất cả', proStop: '■ Dừng',
      proExample: 'Ví dụ', proShow: 'Chạm để xem nghĩa', proCardHint: 'Chạm vào thẻ (hoặc phím Space) để xem nghĩa / nghe lại · ← → để chuyển thẻ',
      proQuizAsk: 'Từ tiếng Anh nào có nghĩa:', proAgain: 'Làm lại', proBackList: 'Danh sách từ', proPerfect: 'Tuyệt vời!',
      myClear: '🗑️ Bỏ chọn hết', myClearSure: 'Bấm lần nữa để bỏ hết', myShiftHint: 'Mẹo: bấm “+ Học” ở một từ, rồi giữ phím Shift và bấm một từ khác để chọn hết các từ ở giữa.',
      myWords: 'Từ đang học', myAdd: '+ Học', myOn: '✓ Đang học',
      myEmpty: 'Chưa có từ nào. Mở Từ điển hình ảnh và bấm “+ Học” ở những từ bé đang học.',
      myFew: 'Chọn ít nhất 3 từ để mở các trò chơi.', myOpenDict: '📕 Chọn từ',
      photos: 'Ảnh thật', scenery: 'Nền chuyển động',
      lessons: 'Bài học theo độ tuổi', age: 'Tuổi', lessonsN: 'bài', learning: 'Bé học',
      goals: 'Mục tiêu', goalWords: 'Nghe, nói và nhận biết các từ:', goalPhrases: 'Dùng được mẫu câu:',
      howTo: 'Cách dạy (khoảng 15 phút)', tip: 'Gợi ý dạy', listenBtn: 'Nghe', slow: 'Chậm',
      phrases: 'Mẫu câu', activity: 'Hoạt động', review: 'Ôn tập', playTime: 'Giờ chơi!',
      playHint: 'Giỏi lắm! Giờ cùng luyện tập bằng video và trò chơi:', print: 'In', printNow: 'In bài học này',
      letterName: 'Tên chữ', letterSound: 'Âm', meaning: 'Nghĩa',
      phrasesTitle: 'Câu nói cơ bản', phrasesSub: 'Những câu bé nói mỗi ngày',
      dict: 'Từ điển hình ảnh', dictSub: 'Mọi từ kèm IPA, tiếng Hàn và tiếng Việt',
      search: 'Tìm một từ…', all: 'Tất cả', found: 'từ', coloring: 'Tô màu',
      playAll: '▶ Nghe tất cả', stopAll: '■ Dừng',
      photoCredits: 'Nguồn ảnh', creditsIntro: 'Ảnh lấy từ Wikimedia Commons. Mỗi ảnh thuộc về tác giả của nó và được dùng theo giấy phép ghi bên cạnh. Bấm vào tên ảnh để xem trang gốc.',
      noKoVoice: 'Không tìm thấy giọng đọc tiếng Hàn. Hãy dùng Microsoft Edge hoặc Chrome (có giọng tiếng Hàn trực tuyến), hoặc thêm tiếng Hàn trong Cài đặt Windows → Thời gian & ngôn ngữ → Giọng nói.',
      credits: 'Ảnh thật lấy từ Wikimedia Commons (giấy phép tự do, nhiều tác giả). Trò "Nói theo" dùng dịch vụ nhận giọng nói trực tuyến của trình duyệt.',
    },
  };
  const t = (key) => TEXT[Store.settings.lang][key] || TEXT.en[key];

  // Nghĩa tiếng Việt: chỉ hiện ở chế độ VI
  const vi = (text) => (isVi() ? `<span class="vi">${text}</span>` : '');
  // Tên chủ đề / trò chơi: EN chỉ tiếng Anh; VI hiện tiếng Việt to, tiếng Anh nhỏ
  const names = (en, viText) => (isVi()
    ? `<span class="en">${viText}</span><span class="sub">${en}</span>`
    : `<span class="en">${en}</span>`);

  function applyLang() {
    document.documentElement.lang = Store.settings.lang;
    document.body.classList.toggle('lang-vi', isVi());
  }

  const langSwitch = () => `
    <div class="lang-switch" role="group" aria-label="Language">
      <button data-lang="en" aria-pressed="${!isVi()}">EN</button>
      <button data-lang="vi" aria-pressed="${isVi()}">VI</button>
    </div>`;

  // Nút chọn ngôn ngữ bé đang học: English | 한국어
  const targetSwitch = () => `
    <div class="target-switch" role="group" aria-label="${t('learning')}">
      <span class="target-label">${t('learning')}:</span>
      <button data-target="en" aria-pressed="${!learnKo()}"><b>ABC</b> English</button>
      <button data-target="ko" aria-pressed="${learnKo()}"><b>가나</b> 한국어</button>
    </div>`;

  // Trang đang được nhúng (ví dụ link chia sẻ Artifact): không in được, không dùng micro
  let IN_FRAME = false;
  try { IN_FRAME = window.self !== window.top; } catch (e) { IN_FRAME = true; }

  /*
   * 📌 TỪ ĐANG HỌC: chủ đề "ảo" gồm các từ bố mẹ tick trong Từ điển.
   * Mỗi từ là bản sao của từ gốc kèm src = chủ đề gốc (để lấy đúng ảnh thật).
   */
  const MY_ID = 'mywords';
  const MY_MIN_GAMES = 3;
  function myWordsTopic() {
    const items = Store.myWords.map((key) => {
      const k = key.indexOf(':');
      // Chủ đề "Diggers" (construction) đã gộp vào Xe cộ (vehicles)
      const src = key.slice(0, k) === 'construction' ? 'vehicles' : key.slice(0, k);
      const it = (TOPICS.find((x) => x.id === src) || { items: [] }).items.find((x) => x.word === key.slice(k + 1));
      return it ? { ...it, src } : null;
    }).filter(Boolean);
    return {
      id: MY_ID, en: 'My Words', vi: 'Từ đang học', ko: '배우는 단어', icon: '📌', color: '#FFE08A', dark: '#C77700',
      find: 'Find the {x}!', pop: 'Pop the {x}!', match: 'Match the picture and the word!', items,
    };
  }

  const topicById = (id) => (id === MY_ID ? myWordsTopic() : TOPICS.find((x) => x.id === id));

  /* Nút "Bỏ chọn hết": bấm lần 1 hỏi lại (đổi chữ trong 3 giây), bấm lần 2 mới xoá hết Từ đang học */
  function bindClearMyWords(btn, after) {
    if (!btn) return;
    const label = btn.textContent;
    let armed = null;
    btn.addEventListener('click', () => {
      if (!armed) {
        btn.textContent = t('myClearSure');
        btn.classList.add('armed');
        wiggle(btn);
        armed = setTimeout(() => { armed = null; btn.textContent = label; btn.classList.remove('armed'); }, 3000);
        return;
      }
      clearTimeout(armed);
      armed = null;
      btn.textContent = label;
      btn.classList.remove('armed');
      Store.clearMyWords();
      Sound.pop();
      after();
    });
  }
  const visible = (tp) => tp && (!tp.only || tp.only === (learnKo() ? 'ko' : 'en'));
  const topicName = (tp) => (learnKo() ? tp.ko : tp.en);
  const go = (hash) => { location.hash = hash; };

  function setTheme(topic) {
    const root = document.documentElement.style;
    root.setProperty('--c', topic ? topic.color : '#FFD97A');
    root.setProperty('--cd', topic ? topic.dark : '#E0662C');
  }

  function topbar(title, back, right, left) {
    return `<header class="topbar">
      ${back ? `<button class="iconbtn" data-go="${back}" aria-label="Back">${arrowSVG(-1)}</button>` : left || '<span class="spacer"></span>'}
      <div class="title">${title}</div>
      ${right || '<span class="spacer"></span>'}
    </header>`;
  }

  /* ---------- Sao ---------- */
  // Gọi khi bé hoàn thành một lượt (trò chơi, tô chữ, video, truyện...)
  window.reward = function reward() { Store.addStar(); };

  /* ---------- Trang chủ ---------- */
  // Từ của ngày: mỗi ngày một từ có ảnh thật, giống nhau trong cả ngày
  function wordOfTheDay() {
    const pool = [];
    TOPICS.forEach((tp) => tp.items.forEach((it, idx) => {
      if (PHOTOS[`${tp.id}:${it.word}`] && !tp.only && (!learnKo() || it.ko)) pool.push([tp, it, idx]);
    }));
    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    return pool[day % pool.length];
  }

  function funTile(href, icon, label, color) {
    return `<button class="tile" style="--c:${color};--cd:#5b3fa0" data-go="${href}">
      <span class="ic" aria-hidden="true">${icon}</span><span class="en">${label}</span></button>`;
  }

  function tile(topic) {
    const done = Store.learned(topic.id).length;
    return `<button class="tile" style="--c:${topic.color};--cd:${topic.dark}" data-go="#/topic/${topic.id}">
      <span class="ic" aria-hidden="true">${topic.icon}</span>
      ${names(topic.en, topic.vi)}
      ${learnKo() ? `<span class="ko-sub">${topic.ko}</span>` : ''}
      ${done ? `<span class="prog">⭐ ${done}/${topic.items.length}</span>` : ''}
    </button>`;
  }

  function lessonsBanner() {
    return `<section class="lessons-banner">
      <h2 class="group-title"><span aria-hidden="true">🎓</span> ${t('lessons')}</h2>
      <div class="ages">
        ${AGE_GROUPS.map((g) => {
          const all = LESSONS.filter((l) => l.age === g.age);
          const done = all.filter((l) => Store.lessonDone(l.id)).length;
          return `<button class="age-btn" style="--c:${g.color}" data-go="#/lessons/${g.age}">
            <span class="age-num">${g.age}</span>
            <span class="age-label">${t('age')} ${g.age}</span>
            <span class="age-prog">${done ? `✓ ${done}/${all.length}` : `${all.length} ${t('lessonsN')}`}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="learn-links">
        <button class="learn-link" style="--c:#FFE082" data-go="#/phrases">
          <span class="ic" aria-hidden="true">💬</span>
          <span><b>${t('phrasesTitle')}</b><small>${t('phrasesSub')}</small></span>
        </button>
        <button class="learn-link" style="--c:#B3E5FC" data-go="#/words">
          <span class="ic" aria-hidden="true">📕</span>
          <span><b>${t('dict')}</b><small>${t('dictSub')}</small></span>
        </button>
      </div>
    </section>`;
  }

  function viewHome() {
    setTheme(null);
    app.innerHTML = `
      ${topbar('', null, '<button class="iconbtn lock" data-go="#/parents" aria-label="Grown-ups">🔒</button>', langSwitch())}
      <section class="hero">
        <button class="hello" data-say="${esc(TT('hello', 'Hello! Let\'s learn English!'))}">
          <span class="hero-icon" aria-hidden="true">🌈</span>
          <span class="hero-title">${rainbow(learnKo() ? 'Little Korean' : 'Little English')}</span>
        </button>
        <p class="tagline">${t('tagline')}</p>
        ${targetSwitch()}
      </section>
      ${lessonsBanner()}
      ${(() => {
        const my = myWordsTopic();
        return `<section class="group">
          <h2 class="group-title"><span aria-hidden="true">📌</span> ${t('myWords')}</h2>
          <nav class="grid">
            <button class="tile" style="--c:${my.color};--cd:${my.dark}" data-go="#/topic/${MY_ID}">
              <span class="ic" aria-hidden="true">${my.icon}</span>
              ${names(my.en, my.vi)}
              ${learnKo() ? `<span class="ko-sub">${my.ko}</span>` : ''}
              <span class="prog">${my.items.length} ${t('words')}</span>
            </button>
          </nav>
        </section>`;
      })()}
      ${(() => {
        const [tp, it, idx] = wordOfTheDay();
        return `<section class="wotd" style="--c:${tp.color};--cd:${tp.dark}">
          <div class="wotd-label">⭐ ${t('wotd')}</div>
          <button class="wotd-card" data-say="${esc(sayOf(it))}">
            <span class="wotd-pic">${visualHTML(it)}</span>
            ${photoHTML(tp.id, it, 'wotd-photo')}
            <span class="wotd-word"><span>${rainbow(W(it))}</span>${pronHTML(it)}${vi(it.vi)}</span>
          </button>
          <button class="btn small" data-go="#/learn/${tp.id}/${idx}">${t('learnIt')} ▸</button>
        </section>`;
      })()}
      <section class="group">
        <h2 class="group-title"><span aria-hidden="true">🎪</span> ${t('funZone')}</h2>
        <nav class="grid">
          ${funTile('#/songs', '🎵', t('songs'), '#FFC2D4')}
          ${funTile('#/stories', '📚', t('stories'), '#B9DFFF')}
          ${funTile('#/trace', '✏️', t('trace'), '#C5F0E8')}
          ${funTile('#/color', '🖍️', t('coloring'), '#FFCCBC')}
        </nav>
      </section>
      ${TOPIC_GROUPS.map((g) => `
        <section class="group">
          <h2 class="group-title"><span aria-hidden="true">${g.icon}</span> ${isVi() ? g.vi : g.en}</h2>
          <nav class="grid" aria-label="${esc(g.en)}">${g.ids.map(topicById).filter(visible).map(tile).join('')}</nav>
        </section>`).join('')}
      <section class="group pro-home">
        <h2 class="group-title"><span aria-hidden="true">👷</span> ${t('proForAdults')}</h2>
        <nav class="grid">
          <button class="tile pro-tile" style="--c:#C9D3FF;--cd:#3D3570" data-go="#/pro">
            <span class="ic" aria-hidden="true">👷</span>
            ${names('Engineer English', 'Tiếng Anh kỹ sư')}
            <span class="prog">${PRO_GROUPS.length} ${t('proGroupsN')} · ${proAllItems().length} ${t('proTermsN')}</span>
          </button>
        </nav>
      </section>`;
  }

  /* ---------- Trang chủ đề: chọn học, xem video hoặc chơi ---------- */
  function viewTopic(topic) {
    setTheme(topic);
    const n = topic.items.length;
    // Từ đang học: chưa có từ → chỉ hiện hướng dẫn; ít hơn 3 từ → chưa mở trò chơi
    const acts = (n ? [
      { href: `#/learn/${topic.id}`, icon: '📖', en: 'Learn', vi: TEXT.vi.learn },
      { href: `#/watch/${topic.id}`, icon: '🎬', en: 'Watch', vi: TEXT.vi.watch },
    ] : []).concat(n >= MY_MIN_GAMES ? Object.entries(GAMES).map(([id, g]) => ({ href: `#/game/${id}/${topic.id}`, ...g })) : []);
    const myNote = topic.id !== MY_ID ? '' : `
      <div class="my-note">
        ${n < MY_MIN_GAMES ? `<p>${n ? t('myFew') : t('myEmpty')}</p>` : ''}
        <button class="btn small" data-go="#/words">${t('myOpenDict')}</button>
        ${n ? `<button class="btn small my-clear">${t('myClear')}</button>` : ''}
      </div>`;

    app.innerHTML = `
      ${topbar(`<button class="title-btn" data-say="${esc(topicName(topic))}"><span aria-hidden="true">${topic.icon}</span> ${rainbow(topicName(topic))}</button>`,
        '#/', langSwitch())}
      ${isVi() ? `<p class="subtitle">${topic.vi}</p>` : ''}
      ${myNote}
      <div class="activities">
        ${acts.map((a) => `<button class="bigbtn" data-go="${a.href}">
          <span class="ic" aria-hidden="true">${a.icon}</span>
          ${names(a.en, a.vi)}
        </button>`).join('')}
      </div>`;
    bindClearMyWords($('.my-clear', app), () => viewTopic(topicById(MY_ID)));
    Speech.say(topicName(topic));
  }

  /* ---------- Thẻ từ ---------- */
  function viewLearn(topic, start) {
    setTheme(topic);
    const n = topic.items.length;
    /*
     * Thứ tự thẻ: mỗi lần mở là một thứ tự ngẫu nhiên mới (cả Từ đang học).
     * Riêng ABC, Hangul, Số đếm (face 'big') giữ đúng thứ tự A→Z, 1→10.
     * Mở từ một từ cụ thể (vd. "Từ của ngày" → #/learn/fruits/3) thì từ đó luôn hiện đầu tiên.
     */
    const first = Math.min(Math.max(0, start || 0), n - 1);
    let items = topic.items;
    let i = first;
    if (topic.face !== 'big') {
      const head = start ? [topic.items[first]] : [];
      items = head.concat(shuffle(topic.items.filter((it) => !head.includes(it))));
      i = 0;
    }
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${topic.icon}</span> ${rainbow(topicName(topic))}`, `#/topic/${topic.id}`)}
      <section class="learn">
        <button class="card" aria-live="polite"></button>
        <div class="nav">
          <button class="navbtn" data-dir="-1" aria-label="Previous">${arrowSVG(-1)}</button>
          <span class="counter"></span>
          <button class="navbtn" data-dir="1" aria-label="Next">${arrowSVG(1)}</button>
          <button class="auto-btn" aria-pressed="${!!Store.settings.autoNext}" aria-label="${t('autoNext')}">
            <span aria-hidden="true">⏱️</span> ${t('autoNext')}</button>
        </div>
      </section>`;

    const area = $('.learn', app);
    const card = $('.card', app);
    const counter = $('.counter', app);
    const autoBtn = $('.auto-btn', app);

    /* Tự động chuyển: đọc xong từ thì chờ 2,25 giây rồi sang thẻ sau (bật/tắt bằng nút ⏱️, nhớ lựa chọn) */
    const AUTO_DELAY = 2250;
    let autoTimer = null;
    let sayToken = 0;
    function speak() {
      clearTimeout(autoTimer);
      const my = ++sayToken;
      Speech.say(sayOf(items[i])).then(() => {
        if (my !== sayToken) return;
        if (i === n - 1) { finish(); return; }   // thẻ cuối: dừng hẳn, không quay lại thẻ đầu
        if (!Store.settings.autoNext) return;
        autoTimer = setTimeout(() => step(1), AUTO_DELAY);
      });
    }

    /* Học hết thẻ cuối: chúc mừng một lần; nếu đang tự chuyển thì tắt luôn để mở khoá nút ◀ */
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      celebrate();
      Sound.correct();
      if (Store.settings.autoNext) {
        Store.set('autoNext', false);
        autoBtn.setAttribute('aria-pressed', false);
        updateNav();
      }
    }

    function show(dir) {
      const it = items[i];
      const photo = photoHTML(topic.id, it, 'card-photo');
      card.classList.toggle('has-big', !!it.big);
      card.classList.toggle('has-photo', !!photo);
      card.classList.toggle('photo-only', !!photo && PHOTO_ONLY_TOPICS.includes(it.src || topic.id));
      card.innerHTML = `
        ${it.big ? `<span class="bigtext">${it.big}${it.small ? `<small>${it.small}</small>` : ''}</span>` : ''}
        <span class="visual-row">${picsHTML(topic.id, it, 'card-photo', (v) => `<span class="visual">${v}</span>`)}</span>
        <span class="word">${rainbow(W(it), i)}</span>
        ${pronHTML(it)}
        ${vi(it.vi)}`;
      counter.textContent = `${i + 1} / ${n}`;
      card.classList.remove('slide-l', 'slide-r');
      void card.offsetWidth;
      if (dir) card.classList.add(dir > 0 ? 'slide-l' : 'slide-r');
      Store.markLearned(topic.id, it.word);
      updateNav();
      speak();
    }

    // Không vòng lại: ở thẻ đầu không lùi được, ở thẻ cuối không tiến được
    function step(d) {
      const j = i + d;
      if (j < 0 || j >= n) return;
      clearTimeout(autoTimer);
      i = j;
      Sound.tap();
      show(d);
    }

    // Bé / bố mẹ tự chuyển thẻ. Khi đang "Tự chuyển" thì khoá cả hai chiều (nút ◀ ▶, phím ← → Enter, vuốt)
    const navBtns = $$('.navbtn', app);
    const manual = (d) => { if (Store.settings.autoNext) return; step(d); };
    // Nút ◀ ▶ mờ đi khi đang tự chuyển, hoặc khi đã ở thẻ đầu / thẻ cuối
    const updateNav = () => {
      const auto = !!Store.settings.autoNext;
      navBtns.forEach((b) => {
        const off = auto || (+b.dataset.dir < 0 ? i === 0 : i === n - 1);
        b.disabled = off;
        b.classList.toggle('locked', off);
      });
    };

    card.addEventListener('click', () => { bounce(card); speak(); });
    navBtns.forEach((b) => b.addEventListener('click', () => manual(+b.dataset.dir)));
    autoBtn.addEventListener('click', () => {
      const on = !Store.settings.autoNext;
      Store.set('autoNext', on);
      autoBtn.setAttribute('aria-pressed', on);
      updateNav();
      bounce(autoBtn);
      Sound.tap();
      if (!on) { clearTimeout(autoTimer); return; }
      // Bật lại khi đang ở thẻ cuối thì học lại từ thẻ đầu
      if (i === n - 1) { finished = false; i = 0; show(-1); } else speak();
    });

    let x0 = null;
    let y0 = null;
    area.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    area.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) manual(dx < 0 ? 1 : -1);
    });

    const onKey = (e) => {
      if (!modal.hidden) return;
      // Enter chỉ chuyển thẻ khi không đang đứng trên một nút khác (tránh bấm nhầm nút ⏱️)
      if (e.key === 'ArrowRight' || (e.key === 'Enter' && !e.target.closest('button:not(.card)'))) { e.preventDefault(); manual(1); }
      if (e.key === 'ArrowLeft') manual(-1);
    };
    document.addEventListener('keydown', onKey);

    show(0);
    return () => { clearTimeout(autoTimer); sayToken++; document.removeEventListener('keydown', onKey); };
  }

  /* ---------- Video ---------- */
  function viewWatch(topic) {
    setTheme(topic);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">🎬</span> ${rainbow(topicName(topic))}`, `#/topic/${topic.id}`)}
      <section class="video"></section>`;
    return videoPlayer({ root: $('.video', app), topic });
  }

  /* ---------- Trò chơi ---------- */
  function viewGame(gameId, topic) {
    setTheme(topic);
    const g = GAMES[gameId];
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${g.icon}</span> ${isVi() ? g.vi : g.en}`, `#/topic/${topic.id}`,
        '<button class="iconbtn" id="replay" aria-label="Listen again">🔊</button>')}
      <div class="stars" aria-label="Stars"><span>⭐</span> <b id="starCount">0</b></div>
      <section class="game"></section>`;

    const replayBtn = $('#replay', app);
    const starCount = $('#starCount', app);
    let stars = 0;

    return g.run({
      root: $('.game', app),
      topic,
      easy: Store.settings.level === 'easy',
      replay(fn) { replayBtn.onclick = fn; },
      win() {
        stars++;
        starCount.textContent = stars;
        bounce(starCount.parentElement);
        Sound.correct();
        celebrate();
        Store.addPlay(topic.id, gameId);
        reward();
      },
    });
  }

  /* ---------- Bài vè & truyện ---------- */
  function viewBooks(kind) {
    setTheme(null);
    const list = kind === 'songs' ? RHYMES : STORIES;
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${kind === 'songs' ? '🎵' : '📚'}</span> ${t(kind)}`, '#/')}
      <nav class="grid books">
        ${list.map((b) => `<button class="tile" style="--c:${b.color};--cd:#5b3fa0" data-go="#/${kind}/${b.id}">
          <span class="ic" aria-hidden="true">${b.icon}</span>
          ${names(bookTitle(b), b.vi)}
        </button>`).join('')}
      </nav>`;
    Speech.say(kind === 'songs' ? TT('sing', 'Let\'s sing!') : TT('story', 'Story time!'));
  }

  function viewReader(kind, book) {
    setTheme(null);
    app.innerHTML = `
      ${topbar(rainbow(bookTitle(book)), `#/${kind}`)}
      <section class="video reader"></section>`;
    return readerView({ root: $('.reader', app), book, music: kind === 'songs', onFinish: reward });
  }

  /* ---------- Tô chữ ---------- */
  function viewTrace(setId) {
    setTheme(null);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">✏️</span> ${t('trace')}`, '#/')}
      <section class="trace"></section>`;
    return traceView({ root: $('.trace', app), setId, onWin: reward });
  }

  /* ---------- 🎓 Bài học theo độ tuổi ---------- */
  const ageOf = (age) => AGE_GROUPS.find((g) => g.age === age);

  function viewAges() {
    setTheme(null);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">🎓</span> ${t('lessons')}`, '#/', langSwitch())}
      ${targetSwitch()}
      <div class="age-cards">
        ${AGE_GROUPS.map((g) => `<button class="age-card" style="--c:${g.color}" data-go="#/lessons/${g.age}">
          <span class="age-num">${g.age}</span>
          <span class="age-text"><b>${t('age')} ${g.age}</b> · ${isVi() ? g.vi : g.en}</span>
          <span class="age-ic" aria-hidden="true">${g.icon}</span>
        </button>`).join('')}
      </div>`;
  }

  function viewAgeLessons(age) {
    const g = ageOf(age);
    if (!g) return viewAges();
    setTheme(null);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${g.icon}</span> ${t('age')} ${age}`, '#/lessons', langSwitch())}
      <p class="subtitle">${isVi() ? g.vi : g.en} · ${learnKo() ? '한국어' : 'English'}</p>
      <div class="lesson-list">
        ${LESSONS.filter((l) => l.age === age).map((base, k) => {
          const l = lessonFor(base);
          const items = lessonItems(l);
          return `<button class="lesson-card" style="--c:${g.color}" data-go="#/lesson/${l.id}">
            <span class="lesson-no">${k + 1}</span>
            <span class="lesson-info">
              <b>${esc(l.title)}</b>
              <small>${esc(l.vi)}</small>
              <span class="lesson-words">${items.map((it) => esc(W(it))).join(' · ')}</span>
            </span>
            <span class="lesson-pics" aria-hidden="true">${items.slice(0, 3).map(visualHTML).join('')}</span>
            ${Store.lessonDone(l.id) ? '<span class="lesson-done" aria-label="Done">✓</span>' : ''}
          </button>`;
        }).join('')}
      </div>`;
  }

  /* Các trang của một bài học: bìa → từng từ → mẫu câu → ôn tập → giờ chơi */
  function lessonSlides(base) {
    const l = lessonFor(base);
    const topic = topicById(l.topic);
    const items = lessonItems(l);
    const g = ageOf(l.age);
    const tipOf = (it) => {
      let sound = '';
      if (it.big && learnKo()) sound = it.sound || '';
      else if (it.big && LETTER_IPA[it.big]) sound = LETTER_IPA[it.big][1];
      return (TEACH_TIPS[l.kind] || TEACH_TIPS.point)[isVi() ? 1 : 0]
        .replace(/\{w\}/g, W(it)).replace(/\{L\}/g, it.big || '').replace(/\{s\}/g, sound);
    };
    const audio = (text) => `<div class="ls-audio">
        <button class="btn" data-say="${esc(text)}">🔊 ${t('listenBtn')}</button>
        <button class="btn ghost" data-slow="${esc(text)}">🐢 ${t('slow')}</button>
      </div>`;
    const letterInfo = (it) => {
      if (!it.big || l.topic === 'numbers') return '';
      if (learnKo()) {
        return `<div class="ls-letter-info">${t('letterName')}: <b>${it.koName}</b> · ${t('letterSound')}: <b>${esc(it.sound)}</b></div>`;
      }
      const [name, sound] = LETTER_IPA[it.big] || ['', ''];
      return `<div class="ls-letter-info">${t('letterName')}: <b class="pron">/${name}/</b> · ${t('letterSound')}: <b class="pron">/${sound}/</b></div>`;
    };

    const slides = [];
    slides.push({ say: l.title, html: `
      <div class="slide cover" style="--c:${g.color}">
        <div class="ls-age">${g.icon} ${t('age')} ${l.age} · ${learnKo() ? '한국어' : 'English'}</div>
        <h2 class="ls-title">${rainbow(l.title)}</h2>
        <p class="ls-sub">${esc(l.vi)}</p>
        <div class="ls-preview" aria-hidden="true">${items.map(visualHTML).join('')}</div>
        <div class="ls-box">
          <h3>🎯 ${t('goals')}</h3>
          <ul>
            <li>${t('goalWords')} <b>${items.map((it) => esc(W(it))).join(', ')}</b></li>
            <li>${t('goalPhrases')} <b>${l.phrases.map((p) => esc(p[0])).join(' · ')}</b></li>
          </ul>
        </div>
        <div class="ls-box">
          <h3>🧭 ${t('howTo')}</h3>
          <ol>${LESSON_STEPS.map(([ic, en, viText]) => `<li><span aria-hidden="true">${ic}</span> ${isVi() ? viText : en}</li>`).join('')}</ol>
        </div>
      </div>` });

    items.forEach((it) => {
      slides.push({ say: sayOf(it), html: `
        <div class="slide word-slide" style="--c:${topic.color};--cd:${topic.dark}">
          ${it.big && l.topic !== 'numbers' ? `<div class="ls-letter">${it.big}${it.small ? `<small>${it.small}</small>` : ''}</div>${letterInfo(it)}` : ''}
          <div class="ls-pics">${picsHTML(topic.id, it, 'ls-photo')}</div>
          <div class="ls-word">${rainbow(W(it))}</div>
          ${pronHTML(it, 'big')}
          <div class="ls-meaning">${learnKo() && l.topic !== 'hangul' ? `<span>English: <b>${esc(it.word)}</b></span>` : ''}<span class="vi">${t('meaning')}: <b>${esc(it.vi)}</b></span></div>
          ${audio(sayOf(it))}
          <div class="tip"><b>💡 ${t('tip')}:</b> ${esc(tipOf(it))}</div>
        </div>` });
    });

    slides.push({ say: l.phrases[0] ? l.phrases[0][0] : '', html: `
      <div class="slide phrase-slide">
        <h2 class="ls-h">💬 ${t('phrases')}</h2>
        ${l.phrases.map(([text, ipa, viText]) => `
          <div class="phrase">
            <div class="phrase-text">${esc(text)}</div>
            <div class="pron">${learnKo() ? esc(ipa) : `/${esc(ipa)}/`}</div>
            ${viText ? `<div class="vi">${esc(viText)}</div>` : ''}
            ${audio(text)}
          </div>`).join('')}
        <div class="tip"><b>🤸 ${t('activity')}:</b> ${esc(l.practice[isVi() ? 1 : 0])}</div>
      </div>` });

    slides.push({ say: '', html: `
      <div class="slide review-slide">
        <h2 class="ls-h">🔁 ${t('review')}</h2>
        <div class="review-grid">
          ${items.map((it) => `<button class="review-chip" data-say="${esc(sayOf(it))}">
            <span class="rc-pic">${visualHTML(it)}</span>
            <span class="rc-word">${esc(W(it))}</span>
            ${pronHTML(it)}
          </button>`).join('')}
        </div>
      </div>` });

    const playLinks = [{ href: `#/watch/${topic.id}`, icon: '🎬', en: 'Watch', vi: TEXT.vi.watch }]
      .concat(Object.entries(GAMES).map(([id, gm]) => ({ href: `#/game/${id}/${topic.id}`, ...gm })));
    if (l.kind === 'letter') playLinks.push({ href: `#/trace/${learnKo() ? (l.id.startsWith('6') ? 'vowels' : 'consonants') : 'upper'}`, icon: '✏️', en: 'Trace', vi: TEXT.vi.trace });
    slides.push({ say: TL('Great job! Let\'s play!', '잘했어요! 이제 놀아요!'), done: true, html: `
      <div class="slide play-slide">
        <h2 class="ls-h">🎮 ${t('playTime')}</h2>
        <p>${t('playHint')}</p>
        <div class="activities">
          ${playLinks.map((a) => `<button class="bigbtn" style="--c:${topic.color};--cd:${topic.dark}" data-go="${a.href}">
            <span class="ic" aria-hidden="true">${a.icon}</span>${names(a.en, a.vi)}</button>`).join('')}
        </div>
      </div>` });
    return { l, slides };
  }

  function viewLesson(id, start) {
    const base = LESSONS.find((x) => x.id === id);
    if (!base) return viewAges();
    setTheme(null);
    const { l, slides } = lessonSlides(base);
    const n = slides.length;
    let i = Math.min(Math.max(0, start || 0), n - 1);
    app.innerHTML = `
      ${topbar(rainbow(l.title), `#/lessons/${l.age}`, IN_FRAME ? '' : `<button class="iconbtn" data-go="#/print/${l.id}" aria-label="${t('print')}">🖨️</button>`)}
      <section class="lesson">
        <div class="slide-wrap"></div>
        <div class="nav">
          <button class="navbtn" data-dir="-1" aria-label="Previous">${arrowSVG(-1)}</button>
          <span class="dots">${slides.map((_, k) => `<i data-k="${k}"></i>`).join('')}</span>
          <button class="navbtn" data-dir="1" aria-label="Next">${arrowSVG(1)}</button>
        </div>
      </section>`;
    const wrap = $('.slide-wrap', app);

    function show(dir) {
      wrap.innerHTML = slides[i].html;
      wrap.classList.remove('slide-l', 'slide-r');
      void wrap.offsetWidth;
      if (dir) wrap.classList.add(dir > 0 ? 'slide-l' : 'slide-r');
      $$('.dots i', app).forEach((d, k) => d.classList.toggle('on', k === i));
      $$('.navbtn', app)[0].style.visibility = i === 0 ? 'hidden' : '';
      $$('.navbtn', app)[1].style.visibility = i === n - 1 ? 'hidden' : '';
      window.scrollTo(0, 0);
      if (slides[i].say) Speech.say(slides[i].say);
      if (slides[i].done && Store.finishLesson(l.id)) { celebrate(36); Sound.correct(); reward(); }
    }
    const step = (d) => { const j = i + d; if (j < 0 || j >= n) return; i = j; Sound.tap(); show(d); };
    $$('.navbtn', app).forEach((b) => b.addEventListener('click', () => step(+b.dataset.dir)));

    let x0 = null;
    wrap.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    wrap.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
    });
    const onKey = (e) => {
      if (!modal.hidden) return;
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    show(0);
    return () => document.removeEventListener('keydown', onKey);
  }

  /* Bản in: tất cả các trang của bài học, mỗi trang một tờ */
  function viewPrint(id) {
    const base = LESSONS.find((x) => x.id === id);
    if (!base) return viewAges();
    setTheme(null);
    const { l, slides } = lessonSlides(base);
    app.innerHTML = `
      ${topbar(rainbow(l.title), `#/lesson/${l.id}`, `<button class="iconbtn" id="doPrint" aria-label="${t('printNow')}">🖨️</button>`)}
      <p class="subtitle no-print"><button class="btn" id="doPrint2">🖨️ ${t('printNow')}</button></p>
      <div class="print-doc">${slides.slice(0, -1).map((s) => s.html).join('')}</div>`;
    const doPrint = () => window.print();
    $('#doPrint', app).addEventListener('click', doPrint);
    $('#doPrint2', app).addEventListener('click', doPrint);
  }

  /* ---------- 💬 Câu nói cơ bản ---------- */
  function viewPhraseCats() {
    setTheme(null);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">💬</span> ${t('phrasesTitle')}`, '#/', langSwitch())}
      <p class="subtitle">${t('phrasesSub')} · ${learnKo() ? '한국어' : 'English'}</p>
      <nav class="phrase-cats">
        ${PHRASE_GROUPS.map((g) => `<button class="tile" style="--c:${g.color};--cd:#5b3fa0" data-go="#/phrases/${g.id}">
          <span class="ic" aria-hidden="true">${g.icon}</span>
          ${names(learnKo() ? g.ko : g.en, g.vi)}
          <span class="prog">${g.phrases.length}</span>
        </button>`).join('')}
      </nav>`;
  }

  function viewPhrases(id) {
    const g = PHRASE_GROUPS.find((x) => x.id === id);
    if (!g) return viewPhraseCats();
    setTheme(null);
    const textOf = (p) => (learnKo() ? p[3] : p[1]);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${g.icon}</span> ${learnKo() ? g.ko : g.en}`, '#/phrases', langSwitch())}
      ${isVi() ? `<p class="subtitle">${g.vi}</p>` : ''}
      <div class="playall"><button class="btn" id="playAll">${t('playAll')}</button></div>
      <div class="phrase-list">
        ${g.phrases.map((p) => `
          <div class="phrase-card">
            <span class="pc-emoji" aria-hidden="true">${p[0]}</span>
            <div>
              <div class="pc-text">${esc(textOf(p))}</div>
              <div class="pc-pron pron">${learnKo() ? esc(p[4]) : `/${esc(p[2])}/`}</div>
              <div class="pc-mean">${isVi() ? esc(p[5]) : learnKo() ? esc(p[1]) : ''}</div>
            </div>
            <div class="pc-btns">
              <button class="btn" data-say="${esc(textOf(p))}" aria-label="${t('listenBtn')}">🔊</button>
              <button class="btn ghost" data-slow="${esc(textOf(p))}" aria-label="${t('slow')}">🐢</button>
            </div>
          </div>`).join('')}
      </div>`;

    // Nghe tất cả: đọc lần lượt từng câu, câu đang đọc được viền sáng
    let token = 0;
    const btn = $('#playAll', app);
    const cards = $$('.phrase-card', app);
    const stop = () => { token++; Speech.stop(); cards.forEach((c) => c.classList.remove('on')); btn.textContent = t('playAll'); };
    btn.addEventListener('click', async () => {
      if (btn.textContent === t('stopAll')) { stop(); return; }
      const tk = ++token;
      btn.textContent = t('stopAll');
      for (const [k, card] of cards.entries()) {
        cards.forEach((c) => c.classList.toggle('on', c === card));
        card.scrollIntoView({ block: 'center', behavior: 'smooth' });
        await Speech.say(textOf(g.phrases[k]));
        if (tk !== token) return;
        await wait(700);
        if (tk !== token) return;
      }
      stop();
      reward();
    });
    return stop;
  }

  /* ---------- 👷 Tiếng Anh kỹ sư (người lớn; dữ liệu trong js/pro.js, chỉ tiếng Anh + nghĩa tiếng Việt) ---------- */
  const PRO_RATE = 0.95;   // người lớn: đọc nhanh hơn phần của bé
  const PRO_SLOW = 0.6;
  // Đọc to cho tự nhiên: "A / B" → "A, B", bỏ ngoặc, "&" → "and", bỏ "…"
  const proSpeakable = (s) => String(s).replace(/\s*[/·(]\s*/g, ', ').replace(/\s*\)\s*/g, ' ').replace(/&/g, ' and ')
    .replace(/…/g, '').replace(/\s*,\s*,/g, ',').replace(/\s+/g, ' ').trim();
  const proSay = (text, slow) => Speech.say(proSpeakable(text), { lang: 'en', rate: slow ? PRO_SLOW : PRO_RATE });
  const proAllItems = () => PRO_GROUPS.flatMap((g) => g.items);
  const proGroup = (id) => (id === 'all'
    ? { id: 'all', icon: '📚', en: TEXT.en.proAll, vi: TEXT.vi.proAll, color: '#E0E7FF', items: proAllItems() }
    : PRO_GROUPS.find((g) => g.id === id));
  const proName = (g) => (isVi() ? g.vi : g.en);
  const proTheme = (g) => setTheme({ color: g ? g.color : '#E0E7FF', dark: '#3D3570' });
  // Tìm không dấu: "thanh toan" cũng ra "thanh toán"
  const proPlain = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

  const proCardHTML = (it, k) => `
    <div class="pro-card" data-k="${k}">
      <div class="pro-head"><b class="pro-en">${esc(it.en)}</b>${it.ipa ? `<span class="pron">/${esc(it.ipa)}/</span>` : ''}</div>
      <div class="pro-vi">${esc(it.vi)}</div>
      ${it.ex ? `<div class="pro-ex">“${esc(it.ex)}”<span class="pro-exvi">${esc(it.exVi)}</span></div>` : ''}
      <div class="pro-btns">
        <button class="btn small" data-pro-say="${esc(it.en)}" aria-label="${t('listenBtn')}">🔊</button>
        <button class="btn small ghost" data-pro-slow="${esc(it.en)}" aria-label="${t('slow')}">🐢</button>
        ${it.ex ? `<button class="btn small ghost" data-pro-say="${esc(it.ex)}">🔊 ${t('proExample')}</button>` : ''}
      </div>
    </div>`;

  // Nút nghe trong danh sách / kết quả tìm kiếm. before(): việc cần làm trước (vd. dừng "Nghe tất cả")
  function bindProSay(root, before = () => {}) {
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-pro-say], [data-pro-slow]');
      if (!b) return;
      before();
      bounce(b);
      proSay(b.dataset.proSay || b.dataset.proSlow, !!b.dataset.proSlow);
    });
  }

  /* Trang đầu: ô tìm kiếm (mọi nhóm) + các nhóm */
  function viewProHub() {
    proTheme(null);
    const all = proAllItems();
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">👷</span> ${t('proTitle')}`, '#/', langSwitch())}
      <p class="subtitle">${t('proSub')}</p>
      <div class="pro-tools"><input class="dict-search pro-search" type="search" placeholder="${t('proSearch')}" aria-label="${t('proSearch')}"></div>
      <div class="pro-results" hidden></div>
      <nav class="phrase-cats pro-groups">
        ${PRO_GROUPS.concat([proGroup('all')]).map((g) => `<button class="tile" style="--c:${g.color};--cd:#3D3570" data-go="#/pro/${g.id}">
          <span class="ic" aria-hidden="true">${g.icon}</span>
          ${names(g.en, g.vi)}
          <span class="prog">${g.items.length}</span>
        </button>`).join('')}
      </nav>`;
    const results = $('.pro-results', app);
    const groups = $('.pro-groups', app);
    $('.pro-search', app).addEventListener('input', (e) => {
      const q = proPlain(e.target.value.trim());
      results.hidden = !q;
      groups.hidden = !!q;
      if (!q) return;
      const rows = all.filter((it) => [it.en, it.vi, it.ex, it.exVi].some((s) => proPlain(s).includes(q)));
      results.innerHTML = rows.length ? rows.map(proCardHTML).join('') : `<p class="subtitle">${t('proNone')}</p>`;
    });
    bindProSay(results);
  }

  /* Danh sách một nhóm + Nghe tất cả (đọc thuật ngữ rồi câu ví dụ, lần lượt từng mục) */
  function viewProList(id) {
    const g = proGroup(id);
    if (!g) return viewProHub();
    proTheme(g);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">${g.icon}</span> ${esc(proName(g))}`, '#/pro', langSwitch())}
      ${isVi() ? '' : `<p class="subtitle">${esc(g.vi)}</p>`}
      <div class="pro-modes">
        <button class="btn" data-go="#/pro/${g.id}/cards">🃏 ${t('proCards')}</button>
        <button class="btn" data-go="#/pro/${g.id}/quiz">❓ ${t('proQuiz')}</button>
        <button class="btn" id="proPlay">${t('proListen')}</button>
      </div>
      <div class="pro-list">${g.items.map(proCardHTML).join('')}</div>`;

    let token = 0;
    const btn = $('#proPlay', app);
    const cards = $$('.pro-card', app);
    const stop = () => { token++; Speech.stop(); cards.forEach((c) => c.classList.remove('on')); btn.textContent = t('proListen'); };
    btn.addEventListener('click', async () => {
      if (btn.textContent === t('proStop')) { stop(); return; }
      const tk = ++token;
      btn.textContent = t('proStop');
      for (const [k, card] of cards.entries()) {
        cards.forEach((c) => c.classList.toggle('on', c === card));
        card.scrollIntoView({ block: 'center', behavior: 'smooth' });
        const it = g.items[k];
        await proSay(it.en);
        if (tk !== token) return;
        await wait(700);
        if (it.ex) { await proSay(it.ex); if (tk !== token) return; }
        await wait(1200);
        if (tk !== token) return;
      }
      stop();
    });
    bindProSay($('.pro-list', app), () => { if (btn.textContent === t('proStop')) stop(); });
    return stop;
  }

  /* Thẻ ghi nhớ: mặt trước là thuật ngữ tiếng Anh; chạm để xem nghĩa + câu ví dụ. Xáo thứ tự mỗi lần mở, dừng ở thẻ cuối */
  function viewProCards(id) {
    const g = proGroup(id);
    if (!g) return viewProHub();
    proTheme(g);
    const items = shuffle(g.items);
    const n = items.length;
    let i = 0;
    let open = false;
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">🃏</span> ${esc(proName(g))}`, `#/pro/${g.id}`)}
      <section class="learn pro-flash">
        <button class="card pro-fcard" aria-live="polite"></button>
        <div class="nav">
          <button class="navbtn" data-dir="-1" aria-label="Previous">${arrowSVG(-1)}</button>
          <span class="counter"></span>
          <button class="navbtn" data-dir="1" aria-label="Next">${arrowSVG(1)}</button>
        </div>
        <p class="pro-hint">${t('proCardHint')}</p>
      </section>`;
    const card = $('.pro-fcard', app);
    const counter = $('.counter', app);
    const navBtns = $$('.navbtn', app);

    function show() {
      const it = items[i];
      card.classList.toggle('open', open);
      card.innerHTML = `
        <span class="pro-fen">${esc(it.en)}</span>
        ${it.ipa ? `<span class="pron">/${esc(it.ipa)}/</span>` : ''}
        ${open ? `<span class="pro-fvi">${esc(it.vi)}</span>
          ${it.ex ? `<span class="pro-ex">“${esc(it.ex)}”<span class="pro-exvi">${esc(it.exVi)}</span></span>` : ''}`
          : `<span class="pro-reveal">👀 ${t('proShow')}</span>`}`;
      counter.textContent = `${i + 1} / ${n}`;
      navBtns.forEach((b) => {
        const off = +b.dataset.dir < 0 ? i === 0 : i === n - 1;
        b.disabled = off;
        b.classList.toggle('locked', off);
      });
    }
    function go(d) {
      const j = i + d;
      if (j < 0 || j >= n) return;
      i = j;
      open = false;
      Sound.tap();
      show();
      proSay(items[i].en);
    }
    function flip() {
      if (open) { proSay(items[i].en); return; }
      open = true;
      show();
      if (items[i].ex) proSay(items[i].ex);
      if (i === n - 1) { celebrate(); Sound.correct(); }
    }
    card.addEventListener('click', flip);
    navBtns.forEach((b) => b.addEventListener('click', () => go(+b.dataset.dir)));
    const onKey = (e) => {
      if (!modal.hidden) return;
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    };
    document.addEventListener('keydown', onKey);
    show();
    proSay(items[0].en);
    return () => document.removeEventListener('keydown', onKey);
  }

  /* Trắc nghiệm: hiện nghĩa tiếng Việt, chọn đúng thuật ngữ tiếng Anh trong 4 đáp án; 10 câu mỗi lượt */
  function viewProQuiz(id) {
    const g = proGroup(id);
    if (!g) return viewProHub();
    proTheme(g);
    const pool = g.items.length >= 4 ? g.items : proAllItems();   // đáp án nhiễu lấy cùng nhóm cho khó hơn
    const qs = shuffle(g.items).slice(0, Math.min(10, g.items.length));
    let k = 0;
    let score = 0;
    let timer = null;
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">❓</span> ${esc(proName(g))}`, `#/pro/${g.id}`)}
      <section class="pro-quiz"></section>`;
    const root = $('.pro-quiz', app);

    function ask() {
      if (k >= qs.length) { end(); return; }
      const it = qs[k];
      const opts = shuffle([it, ...sample(pool, 3, [it])]);
      root.innerHTML = `
        <div class="pq-top"><span>${k + 1} / ${qs.length}</span><span>✅ ${score}</span></div>
        <p class="pq-ask">${t('proQuizAsk')}</p>
        <div class="pq-vi">${esc(it.vi)}</div>
        <div class="pq-opts">${opts.map((o, j) => `<button class="pq-opt" data-j="${j}">${esc(o.en)}</button>`).join('')}</div>`;
      let done = false;
      const btns = $$('.pq-opt', root);
      btns.forEach((b) => b.addEventListener('click', () => {
        if (done) return;
        done = true;
        const right = opts[+b.dataset.j] === it;
        if (right) { score++; b.classList.add('right'); Sound.correct(); } else {
          b.classList.add('wrong');
          wiggle(b);
          btns[opts.indexOf(it)].classList.add('right');
        }
        proSay(it.en);
        timer = setTimeout(() => { k++; ask(); }, right ? 1500 : 2800);
      }));
    }
    function end() {
      if (score === qs.length) celebrate(40); else if (score >= qs.length * 0.7) celebrate();
      root.innerHTML = `
        <div class="pq-end">
          <div class="pq-score">${score} / ${qs.length}</div>
          ${score === qs.length ? `<p class="pq-ask">${t('proPerfect')}</p>` : ''}
          <button class="btn" id="pqAgain">🔄 ${t('proAgain')}</button>
          <button class="btn ghost" data-go="#/pro/${g.id}">📖 ${t('proBackList')}</button>
        </div>`;
      $('#pqAgain', root).addEventListener('click', () => { cleanup = viewProQuiz(id); });
    }
    ask();
    return () => clearTimeout(timer);
  }

  /* ---------- 📕 Từ điển hình ảnh ---------- */
  function viewWords() {
    setTheme(null);
    const topics = TOPICS.filter((tp) => tp.id !== 'alphabet' && tp.id !== 'hangul');
    const total = topics.reduce((s, tp) => s + tp.items.length, 0);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">📕</span> ${t('dict')}`, '#/', langSwitch())}
      <div class="dict-tools">
        <input class="dict-search" type="search" placeholder="${t('search')}" aria-label="${t('search')}">
        <div class="chips" role="tablist">
          <button class="chip on" data-topic="">${t('all')}</button>
          <button class="chip chip-my" data-topic="${MY_ID}">📌 ${t('myWords')} <b class="my-count">${Store.myWords.length}</b></button>
          ${topics.map((tp) => `<button class="chip" data-topic="${tp.id}">${tp.icon} ${isVi() ? tp.vi : tp.en}</button>`).join('')}
        </div>
        <div class="dict-bar">
          <span class="dict-count"></span>
          <button class="btn small my-clear">${t('myClear')}</button>
        </div>
        <p class="dict-hint">${t('myShiftHint')}</p>
      </div>
      <div class="dict-list"></div>`;

    // Bỏ dấu tiếng Việt để tìm "con cho" cũng ra "Con chó"
    const plain = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    const list = $('.dict-list', app);
    let topicFilter = '';
    let query = '';

    function draw() {
      const q = plain(query.trim());
      let shown = 0;
      const onlyMine = topicFilter === MY_ID;
      list.innerHTML = topics.filter((tp) => !topicFilter || onlyMine || tp.id === topicFilter).map((tp) => {
        const rows = tp.items.filter((it) => (!onlyMine || Store.isMyWord(`${tp.id}:${it.word}`))
          && (!q || [it.word, it.vi, it.ko && it.ko[0], it.ko && it.ko[1]].some((s) => plain(s).includes(q))));
        shown += rows.length;
        if (!rows.length) return '';
        return `<section class="dict-group">
          <h3>${tp.icon} ${isVi() ? tp.vi : tp.en} <small>· ${tp.ko}</small></h3>
          <div class="dict-rows">${rows.map((it) => {
            const key = `${tp.id}:${it.word}`;
            const on = Store.isMyWord(key);
            return `
            <div class="dict-row${on ? ' mine' : ''}">
              <span class="dr-pic">${visualHTML(it)}</span>
              <span class="dr-en"><b>${esc(it.word)}</b>${IPA[it.word] ? `<span class="pron">/${esc(IPA[it.word])}/</span>` : ''}</span>
              <span class="dr-ko">${it.ko ? `<b>${esc(it.ko[0])}</b><span class="pron">${esc(it.ko[1])}</span>` : ''}</span>
              <span class="dr-vi">${esc(it.vi)}</span>
              <span class="dr-btns">
                <button data-say-en="${esc(it.say || it.word)}" aria-label="English">🔊 EN</button>
                ${it.ko ? `<button data-say-ko="${esc(it.sayKo || it.ko[0])}" aria-label="한국어">🔊 KO</button>` : ''}
                <button class="my-tick" data-my="${esc(key)}" aria-pressed="${on}">${on ? t('myOn') : t('myAdd')}</button>
              </span>
            </div>`;
          }).join('')}
          </div>
        </section>`;
      }).join('');
      $('.dict-count', app).textContent = `${shown} / ${total} ${t('found')}`;
    }

    $('.dict-search', app).addEventListener('input', (e) => { query = e.target.value; draw(); });
    $$('.chip', app).forEach((c) => c.addEventListener('click', () => {
      topicFilter = c.dataset.topic;
      $$('.chip', app).forEach((x) => x.classList.toggle('on', x === c));
      Sound.tap();
      draw();
    }));
    // Cập nhật một nút tick và dòng chứa nó theo trạng thái on/off
    const paintTick = (btn, on) => {
      btn.setAttribute('aria-pressed', on);
      btn.textContent = on ? t('myOn') : t('myAdd');
      btn.closest('.dict-row').classList.toggle('mine', on);
    };
    const updateCount = () => {
      $('.my-count', app).textContent = Store.myWords.length;
      $('.my-clear', app).hidden = !Store.myWords.length;
    };
    let lastTick = null;   // nút tick bấm gần nhất – mốc cho Shift + bấm

    // Giữ Shift khi bấm thì trình duyệt hay bôi đen chữ giữa hai nút: chặn việc đó
    list.addEventListener('mousedown', (e) => { if (e.shiftKey && e.target.closest('[data-my]')) e.preventDefault(); });
    list.addEventListener('click', (e) => {
      // Tick "Đang học": thêm / bỏ từ khỏi mục 📌 Từ đang học
      const my = e.target.closest('[data-my]');
      if (my) {
        const ticks = $$('[data-my]', list);
        const from = ticks.indexOf(lastTick);
        if (e.shiftKey && from >= 0 && lastTick !== my) {
          // Shift + bấm: mọi từ từ mốc đến từ vừa bấm (theo thứ tự đang hiện) đều theo trạng thái của mốc
          const on = lastTick.getAttribute('aria-pressed') === 'true';
          const to = ticks.indexOf(my);
          ticks.slice(Math.min(from, to), Math.max(from, to) + 1).forEach((b) => { Store.setMyWord(b.dataset.my, on); paintTick(b, on); });
          if (on) Sound.correct(); else Sound.tap();
        } else {
          const on = Store.toggleMyWord(my.dataset.my);
          paintTick(my, on);
          if (on) Sound.pop(); else Sound.tap();
        }
        lastTick = my;
        updateCount();
        bounce(my);
        return;
      }
      const en = e.target.closest('[data-say-en]');
      const ko = e.target.closest('[data-say-ko]');
      if (en) { bounce(en); Speech.say(en.dataset.sayEn, { lang: 'en' }); }
      if (ko) { bounce(ko); Speech.say(ko.dataset.sayKo, { lang: 'ko' }); }
    });
    bindClearMyWords($('.my-clear', app), () => {
      $$('[data-my]', list).forEach((b) => paintTick(b, false));
      lastTick = null;
      updateCount();
      if (topicFilter === MY_ID) draw();
    });
    draw();
    updateCount();
  }

  /* ---------- 🖍️ Tô màu ---------- */
  function viewColoring(start) {
    setTheme(null);
    app.innerHTML = `
      ${topbar(`<span aria-hidden="true">🖍️</span> ${t('coloring')}`, '#/')}
      <section class="coloring"></section>`;
    coloringView({ root: $('.coloring', app), start, onWin: reward });
  }

  /* ---------- 📷 Nguồn ảnh (tác giả + giấy phép của từng ảnh) ---------- */
  function viewCredits() {
    setTheme(null);
    const list = typeof PHOTO_CREDITS !== 'undefined' ? PHOTO_CREDITS : [];
    app.innerHTML = `
      ${topbar(`📷 ${t('photoCredits')}`, '#/parents')}
      <div class="parents">
        <section class="panel">
          <p class="hint">${t('creditsIntro')}</p>
          <div class="credit-list">
            ${list.map(([file, name, author, license]) => `
              <div class="credit-row">
                <img src="${file}" alt="" loading="lazy">
                <div>
                  <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}" target="_blank" rel="noopener">${esc(name.replace(/_/g, ' '))}</a>
                  <small>${esc(author)}${license ? ` · ${esc(license)}` : ''}</small>
                </div>
              </div>`).join('')}
          </div>
        </section>
      </div>`;
  }

  /* ---------- Góc bố mẹ ---------- */
  function viewParents() {
    setTheme(null);
    const s = Store.settings;
    const counted = Object.entries(GAMES).map(([id, g]) => [id, isVi() ? g.vi : g.en])
      .concat([['watch', t('video')]]);

    app.innerHTML = `
      ${topbar(t('parents'), '#/')}
      <div class="parents">
        <section class="panel">
          <h2>${t('settings')}</h2>
          <div class="row"><span>${t('language')}</span>${langSwitch()}</div>
          <div class="row wrap">${targetSwitch()}</div>
          ${learnKo() && Speech.ok && !Speech.hasKorean() ? `<p class="warn">${t('noKoVoice')}</p>` : ''}
          <label class="row"><span>${t('speed')}</span>
            <select id="sRate">
              <option value="0.6">${t('verySlow')}</option>
              <option value="0.8">${t('slow')}</option>
              <option value="1">${t('normal')}</option>
            </select>
          </label>
          <div class="row"><span>${t('testVoice')}</span>
            <button class="btn small" data-say="${esc(TT('voiceTest', 'Hello! I am happy to learn with you.'))}">${t('listen')}</button></div>
          <label class="row"><span>${t('sfx')}</span><input type="checkbox" id="sSfx"></label>
          <label class="row"><span>${t('photos')}</span><input type="checkbox" id="sPhotos"></label>
          <label class="row"><span>${t('scenery')}</span><input type="checkbox" id="sScenery"></label>
          <label class="row"><span>${t('level')}</span>
            <select id="sLevel">
              <option value="easy">${t('easy')}</option>
              <option value="hard">${t('hard')}</option>
            </select>
          </label>
          <label class="row"><span>${t('breakAfter')}</span>
            <select id="sBreak">
              ${[10, 15, 20, 30].map((m) => `<option value="${m}">${m} ${t('min')}</option>`).join('')}
              <option value="0">${t('off')}</option>
            </select>
          </label>
          ${Speech.ok ? '' : `<p class="warn">${t('noVoice')}</p>`}
        </section>

        <section class="panel">
          <h2>${t('progress')}</h2>
          <div class="progress">
            ${TOPICS.map((topic) => {
              const done = Store.learned(topic.id).length;
              const plays = Store.plays(topic.id);
              const pct = Math.round((done / topic.items.length) * 100);
              return `<div class="prow">
                <div class="pname"><span aria-hidden="true">${topic.icon}</span> ${isVi() ? topic.vi : topic.en}</div>
                <div class="pnum">${done}/${topic.items.length} ${t('words')}</div>
                <div class="bar" role="img" aria-label="${done}/${topic.items.length}"><i style="width:${pct}%;background:${topic.dark}"></i></div>
                <div class="pgames">${counted.map(([id, name]) => `${name}: <b>${plays[id] || 0}</b>`).join(' · ')}</div>
              </div>`;
            }).join('')}
          </div>
          <p class="hint">⭐ ${Store.stars} ${t('starsCount')}</p>
          <p class="hint">${t('hint')}</p>
          <button class="btn danger" id="reset">${t('reset')}</button>
        </section>

        <section class="panel">
          <p class="hint">${t('credits')}</p>
          ${typeof PHOTO_CREDITS !== 'undefined' ? `<button class="btn small" data-go="#/credits">📷 ${t('photoCredits')}</button>` : ''}
        </section>
      </div>`;

    const bind = (id, key, read) => {
      const input = $(`#${id}`, app);
      if (input.type === 'checkbox') input.checked = !!s[key];
      else input.value = String(s[key]);
      input.addEventListener('change', () => Store.set(key, read(input)));
    };
    bind('sSfx', 'sfx', (el) => el.checked);
    bind('sPhotos', 'photos', (el) => el.checked);
    bind('sScenery', 'scenery', (el) => { setTimeout(window.applyScenery); return el.checked; });
    bind('sRate', 'rate', (el) => Number(el.value));
    bind('sLevel', 'level', (el) => el.value);
    bind('sBreak', 'breakMin', (el) => Number(el.value));

    $('#reset', app).addEventListener('click', () => {
      // Hỏi lại ngay trên nút (không dùng confirm() vì một số nơi nhúng trang chặn hộp thoại)
      const btn = $('#reset', app);
      if (!btn.dataset.armed) {
        btn.dataset.armed = '1';
        btn.textContent = `⚠️ ${t('resetConfirm')} → ${t('ok')}`;
        return;
      }
      Store.resetProgress();
      viewParents();
    });
  }

  /* ---------- Câu đố cho bố mẹ (để bé không vô tình bấm vào) ---------- */
  function askGate(onOk, onCancel) {
    const a = 3 + rand(7);
    const b = 2 + rand(7);
    modal.innerHTML = `
      <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="gateTitle">
        <h2 id="gateTitle">${t('gateTitle')}</h2>
        <p>${t('gateAsk')}</p>
        <p class="sum">${a} + ${b} = ?</p>
        <input id="gateInput" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Answer">
        <p class="err" hidden>${t('gateErr')}</p>
        <div class="actions">
          <button class="btn ghost" id="gateCancel">${t('cancel')}</button>
          <button class="btn" id="gateOk">${t('ok')}</button>
        </div>
      </div>`;
    modal.hidden = false;
    const input = $('#gateInput', modal);
    input.focus();

    const close = () => { modal.hidden = true; modal.innerHTML = ''; };
    const submit = () => {
      if (Number(input.value) === a + b) { close(); onOk(); }
      else { $('.err', modal).hidden = false; input.select(); }
    };
    $('#gateOk', modal).addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    $('#gateCancel', modal).addEventListener('click', () => { close(); if (onCancel) onCancel(); });
  }

  /* ---------- Nhắc giờ nghỉ ---------- */
  let activeSeconds = 0;

  function showBreak() {
    window.dispatchEvent(new Event('pause-media'));
    Speech.say(TT('breakTime', 'Time for a break! You learned so much today!'));
    modal.innerHTML = `
      <div class="sheet break" role="dialog" aria-modal="true" aria-labelledby="breakTitle">
        <div class="break-icon" aria-hidden="true">🧸</div>
        <h2 id="breakTitle">${t('breakTitle')}</h2>
        <p>${t('breakText')}</p>
        <button class="btn" id="breakGo">${t('breakGo')}</button>
      </div>`;
    modal.hidden = false;
    $('#breakGo', modal).addEventListener('click', () => {
      askGate(() => { activeSeconds = 0; }, showBreak);
    });
  }

  setInterval(() => {
    if (document.hidden || !modal.hidden || location.hash.startsWith('#/parents')) return;
    activeSeconds++;
    const limit = Number(Store.settings.breakMin) * 60;
    if (limit > 0 && activeSeconds >= limit) showBreak();
  }, 1000);

  /* ---------- Bộ điều hướng ---------- */
  function render() {
    if (cleanup) { cleanup(); cleanup = null; }
    Speech.stop();   // rời trang thì không đọc tiếp đoạn sau ("F" … "Fish")
    const [view, a, b] = location.hash.replace(/^#\/?/, '').split('/');
    if (view !== 'parents') parentOk = false;
    window.scrollTo(0, 0);

    // Chủ đề không thuộc ngôn ngữ đang học (ABC khi học tiếng Hàn, Hangul khi học tiếng Anh) → về trang chủ
    const tp = topicById(view === 'game' ? b : a);
    if (['topic', 'learn', 'watch', 'game'].includes(view) && !visible(tp)) return viewHome();
    // Từ đang học chưa đủ từ → về trang chủ đề (có hướng dẫn chọn từ)
    if (tp && tp.id === MY_ID && ((view === 'game' && tp.items.length < MY_MIN_GAMES)
      || (['learn', 'watch'].includes(view) && !tp.items.length))) return viewTopic(tp);

    if (view === 'lessons') return a ? viewAgeLessons(Number(a)) : viewAges();
    if (view === 'lesson') { cleanup = viewLesson(a, Number(b) || 0); return; }
    if (view === 'print') return viewPrint(a);
    if (view === 'phrases') { if (a) { cleanup = viewPhrases(a); return; } return viewPhraseCats(); }
    if (view === 'words') return viewWords();
    // 👷 Tiếng Anh kỹ sư: #/pro · #/pro/<nhóm> · #/pro/<nhóm>/cards · #/pro/<nhóm>/quiz
    if (view === 'pro') {
      if (!a) return viewProHub();
      if (b === 'cards') { cleanup = viewProCards(a); return; }
      if (b === 'quiz') { cleanup = viewProQuiz(a); return; }
      cleanup = viewProList(a);
      return;
    }
    if (view === 'credits') return viewCredits();
    if (view === 'color') return viewColoring(Number(a) || 0);
    if (view === 'topic' && topicById(a)) return viewTopic(topicById(a));
    if (view === 'learn' && topicById(a)) { cleanup = viewLearn(topicById(a), Number(b) || 0); return; }
    if (view === 'songs' || view === 'stories') {
      const book = (view === 'songs' ? RHYMES : STORIES).find((x) => x.id === a);
      if (book) { cleanup = viewReader(view, book); return; }
      return viewBooks(view);
    }
    if (view === 'trace') { cleanup = viewTrace(a); return; }
    if (view === 'watch' && topicById(a)) { cleanup = viewWatch(topicById(a)); return; }
    if (view === 'game' && GAMES[a] && topicById(b)) { cleanup = viewGame(a, topicById(b)); return; }
    if (view === 'parents') {
      if (parentOk) return viewParents();
      viewHome();
      askGate(() => { parentOk = true; viewParents(); }, () => go('#/'));
      return;
    }
    viewHome();
  }

  // Một bộ xử lý chung: data-go (chuyển trang), data-lang (đổi ngôn ngữ), data-say (đọc to)
  app.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('[data-target]');
    if (targetBtn) {
      Store.set('target', targetBtn.dataset.target);
      Sound.tap();
      render();
      Speech.say(TT('hello', 'Hello! Let\'s learn English!'));
      return;
    }
    const slowBtn = e.target.closest('[data-slow]');
    if (slowBtn) { bounce(slowBtn); Speech.say(slowBtn.dataset.slow, { rate: 0.5 }); return; }
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      Store.set('lang', langBtn.dataset.lang);
      applyLang();
      Sound.tap();
      render();
      return;
    }
    const nav = e.target.closest('[data-go]');
    if (nav) {
      Sound.tap();
      if (location.hash === nav.dataset.go) render();
      else go(nav.dataset.go);
      return;
    }
    const sayBtn = e.target.closest('[data-say]');
    if (sayBtn) { bounce(sayBtn); Speech.say(sayBtn.dataset.say); }
  });

  // Link chia sẻ có thể chọn sẵn ngôn ngữ: index.html?learn=ko&lang=vi
  const params = new URLSearchParams(location.search);
  if (['en', 'ko'].includes(params.get('learn'))) Store.set('target', params.get('learn'));
  if (['en', 'vi'].includes(params.get('lang'))) Store.set('lang', params.get('lang'));

  window.addEventListener('hashchange', render);
  applyLang();
  render();
})();
