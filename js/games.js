/*
 * TRÒ CHƠI
 * Mỗi trò chơi nhận ctx = { root, topic, easy, replay(fn), win() }
 *   replay(fn): gắn hành động cho nút 🔊 "nghe lại"
 *   win()     : gọi khi bé làm đúng một lượt (âm thanh, pháo giấy, cộng sao)
 * và trả về một hàm dọn dẹp khi rời màn hình.
 * Chọn sai chỉ rung nhẹ rồi cho chọn lại: không trừ điểm, không đếm giờ.
 */

// Câu hỏi trò chơi: kind = 'find' | 'pop'. Tiếng Hàn dùng câu chung trong KO_TEXT.
const ask = (kind, topic, it) => (learnKo() ? KO_TEXT[kind] : topic[kind]).replace('{x}', gameName(it));

/* Hình trong trò chơi: ưu tiên ảnh thật; từ nào chưa có ảnh thật (màu, hình khối, cổ tích…) thì dùng hình vẽ */
function gamePicHTML(it, topic) {
  const srcs = photoURLs(it.src || topic.id, it.word);
  if (!srcs.length) return visualHTML(it);
  const src = srcs[rand(srcs.length)];   // từ có nhiều ảnh: mỗi lượt chơi một ảnh
  // Ảnh không tải được (mất mạng) thì thay bằng hình vẽ
  return `<span class="vis gphoto" data-fallback="${esc(visualHTML(it))}"><img src="${src}" alt="" decoding="async"
    referrerpolicy="no-referrer" onerror="this.parentNode.outerHTML = this.parentNode.dataset.fallback"></span>`;
}
// Mặt hiển thị trong trò chơi: chữ cái / số với ABC và Numbers, còn lại là ảnh thật
const gameFaceHTML = (it, topic) => (topic.face === 'big' ? bigHTML(it) : gamePicHTML(it, topic));

function pickTarget(items, last) {
  const pool = items.filter((x) => x !== last);
  return pool[rand(pool.length)];
}

/* 👂 Find it! – nghe một từ, chọn đúng hình. Số lựa chọn tăng dần sau mỗi 3 lần đúng. */
function findGame({ root, topic, easy, replay, win }) {
  let size = easy ? 2 : 3;
  const max = easy ? 3 : 4;
  let streak = 0;
  let last = null;
  let timer = null;

  function round() {
    let locked = false;
    const target = pickTarget(topic.items, last);
    last = target;
    const options = shuffle([target, ...sample(topic.items, size - 1, [target])]);

    root.innerHTML = `<div class="options n${size}">${options
      .map((o, k) => `<button class="opt" data-k="${k}" aria-label="${esc(W(o))}">${gameFaceHTML(o, topic)}</button>`)
      .join('')}</div>`;

    const prompt = () => Speech.say(ask('find', topic, target));
    replay(prompt);
    prompt();

    $$('.opt', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const o = options[+btn.dataset.k];
        if (o !== target) { wiggle(btn); return; }
        locked = true;
        btn.classList.add('correct');
        win();
        Speech.say(`${gameName(o)}! ${praise()}`);
        streak++;
        if (streak % 3 === 0 && size < max) size++;
        timer = setTimeout(round, 1900);
      });
    });
  }

  round();
  return () => clearTimeout(timer);
}

/* 🧩 Match – dễ: tìm 2 hình giống nhau; khó hơn: ghép hình với chữ (hoặc chữ cái/số với hình). */
function matchGame({ root, topic, easy, replay, win }) {
  const pairs = easy ? 3 : 4;
  let timer = null;

  function round() {
    const picks = sample(topic.items, pairs);
    const cards = shuffle(picks.flatMap((it, p) => {
      const a = { p, it, html: gameFaceHTML(it, topic), name: topic.face === 'big' ? gameName(it) : W(it) };
      if (easy) return [a, { ...a }];
      const b = topic.face === 'big'
        ? { p, it, html: gamePicHTML(it, topic), name: W(it) }
        : { p, it, html: wordHTML(it), name: W(it) };
      return [a, b];
    }));

    root.innerHTML = `<div class="match n${cards.length}">${cards
      .map((c, k) => `<button class="mcard" data-k="${k}" aria-label="${esc(c.name)}">${c.html}</button>`)
      .join('')}</div>`;

    const intro = easy ? TT('pairsSame', 'Find two that are the same!') : TT('match', topic.match);
    replay(() => Speech.say(intro));
    Speech.say(intro);

    let selected = null;
    let left = picks.length;   // chủ đề ít từ (Từ đang học) có thể ít cặp hơn mặc định

    $$('.mcard', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('done')) return;
        const c = cards[+btn.dataset.k];
        Sound.tap();

        if (!selected) {
          selected = btn;
          btn.classList.add('sel');
          Speech.say(c.name);
          return;
        }
        if (selected === btn) {
          btn.classList.remove('sel');
          selected = null;
          return;
        }

        const first = cards[+selected.dataset.k];
        if (first.p === c.p) {
          [selected, btn].forEach((b) => { b.classList.remove('sel'); b.classList.add('done'); });
          selected = null;
          left--;
          Sound.correct();
          if (left === 0) {
            win();
            Speech.say(`${W(c.it)}! ${TT('didIt', 'You did it!')}`);
            timer = setTimeout(round, 2600);
          } else {
            Speech.say(`${W(c.it)}! ${praise()}`);
          }
        } else {
          wiggle(btn);
          wiggle(selected);
          selected.classList.remove('sel');
          selected = null;
          Speech.say(c.name);
        }
      });
    });
  }

  round();
  return () => clearTimeout(timer);
}

/* 🎈 Pop! – nghe tên, chạm đúng quả bóng. */
function popGame({ root, topic, easy, replay, win }) {
  const count = easy ? 3 : 5;
  const palette = ['#FF6B6B', '#FFA62B', '#FFD43B', '#5CCB6A', '#4D96FF', '#B983FF', '#FF7FB0'];
  let last = null;
  let timer = null;

  function round() {
    let locked = false;
    const target = pickTarget(topic.items, last);
    last = target;
    const options = shuffle([target, ...sample(topic.items, count - 1, [target])]);
    const offset = rand(palette.length);

    root.innerHTML = `<div class="sky">${options.map((o, k) => {
      const color = o.swatch || palette[(k + offset) % palette.length];
      const inner = o.swatch ? '' : `<span class="bface">${gameFaceHTML(o, topic)}</span>`;
      const light = o.swatch === '#FFFFFF' ? ' light' : '';
      return `<button class="balloon${light}" style="--b:${color};--d:${-k * 0.7}s" data-k="${k}" aria-label="${esc(W(o))}">${inner}</button>`;
    }).join('')}</div>`;

    const prompt = () => Speech.say(ask('pop', topic, target));
    replay(prompt);
    prompt();

    $$('.balloon', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const o = options[+btn.dataset.k];
        if (o !== target) { wiggle(btn); return; }
        locked = true;
        btn.classList.add('pop');
        Sound.pop();
        win();
        Speech.say(`${gameName(o)}! ${praise()}`);
        timer = setTimeout(round, 1600);
      });
    });
  }

  round();
  return () => clearTimeout(timer);
}

/* 🃏 Memory – lật thẻ úp, tìm 2 thẻ giống nhau. Dễ: 3 cặp, khó: 6 cặp. */
function memoryGame({ root, topic, easy, replay, win }) {
  const pairs = easy ? 3 : 6;
  let timer = null;

  function round() {
    // Hai thẻ cùng cặp dùng chung một hình (từ có nhiều ảnh chỉ chọn một lần)
    const cards = shuffle(sample(topic.items, pairs).flatMap((it, p) => {
      const html = gameFaceHTML(it, topic);
      return [{ p, it, html }, { p, it, html }];
    }));
    root.innerHTML = `<div class="memory n${cards.length}">${cards.map((c, k) => `
      <button class="flip" data-k="${k}" aria-label="Card ${k + 1}">
        <span class="inner"><span class="back">?</span><span class="front">${c.html}</span></span>
      </button>`).join('')}</div>`;

    const intro = TT('memory', 'Find the pairs!');
    replay(() => Speech.say(intro));
    Speech.say(intro);

    let open = [];
    let left = cards.length / 2;
    let busy = false;

    $$('.flip', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (busy || btn.classList.contains('up')) return;
        const c = cards[+btn.dataset.k];
        btn.classList.add('up');
        btn.setAttribute('aria-label', W(c.it));
        Sound.tap();
        Speech.say(gameName(c.it));
        open.push(btn);
        if (open.length < 2) return;

        busy = true;
        const [a, b] = open;
        open = [];
        if (cards[+a.dataset.k].p === cards[+b.dataset.k].p) {
          setTimeout(() => {
            a.classList.add('done');
            b.classList.add('done');
            busy = false;
            left--;
            Sound.correct();
            if (left === 0) {
              win();
              Speech.say(`${W(c.it)}! ${TT('didIt', 'You did it!')}`);
              timer = setTimeout(round, 2600);
            }
          }, 450);
        } else {
          timer = setTimeout(() => {
            a.classList.remove('up');
            b.classList.remove('up');
            busy = false;
          }, 1100);
        }
      });
    });
  }

  round();
  return () => clearTimeout(timer);
}

/*
 * 🎤 Say it! – nghe từ, bấm micro và nói theo. Trình duyệt nhận giọng nói (Chrome/Edge, cần mạng)
 * để chấm; nếu không hỗ trợ thì bé nói to rồi bấm 👍 (bố mẹ khen).
 */
function sayGame({ root, topic, replay, win }) {
  // Trang nhúng trong khung (link chia sẻ) không được dùng micro → chuyển sang nút 👍
  let framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  const SR = framed ? null : (window.SpeechRecognition || window.webkitSpeechRecognition);
  let last = null;
  let rec = null;
  let timer = null;

  // Giữ chữ Latin, số và chữ Hàn; bỏ dấu câu
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9가-힣ㄱ-ㆎ ]/g, ' ').replace(/\s+/g, ' ').trim();
  function distance(a, b) {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return d[a.length][b.length];
  }
  // Chấm dễ dãi: chỉ cần nghe thấy từ đó, hoặc gần đúng (trẻ nhỏ phát âm chưa chuẩn)
  function heardRight(heard, it) {
    const h = norm(heard);
    const wants = learnKo() ? [W(it), it.koName] : [it.word, it.big];
    return wants.filter(Boolean).map(norm).some((w) => h === w || ` ${h} `.includes(` ${w} `)
      || (learnKo() && h.replace(/ /g, '').includes(w.replace(/ /g, '')))
      || distance(h, w) <= Math.max(learnKo() ? 0 : 1, Math.floor(w.length / 4)));
  }

  function round() {
    const it = pickTarget(topic.items, last);
    last = it;
    let done = false;
    root.innerHTML = `
      <div class="sayit">
        <div class="say-pic">${gamePicHTML(it, topic)}</div>
        <div class="say-word">${rainbow(it.big ? `${it.big} · ${W(it)}` : W(it))}</div>
        ${pronHTML(it)}
        <div class="say-actions">
          <button class="navbtn listen" aria-label="Listen">🔊</button>
          <button class="mic${SR ? '' : ' selfcheck'}" aria-label="${SR ? 'Say it' : 'I said it'}">${SR ? '🎤' : '👍'}</button>
        </div>
        <p class="say-msg" aria-live="polite">${SR ? L('Tap 🎤 and say the word!', 'Bấm 🎤 rồi nói từ này nhé!') : L('Say the word out loud, then tap 👍', 'Bé nói to từ này, rồi bấm 👍')}</p>
      </div>`;
    const mic = $('.mic', root);
    const msg = $('.say-msg', root);
    const listen = () => Speech.say(W(it));
    replay(listen);
    $('.listen', root).addEventListener('click', listen);
    listen();

    const success = () => {
      if (done) return;
      done = true;
      mic.classList.remove('on');
      mic.classList.add('ok');
      msg.textContent = praise();
      win();
      Speech.say(`${W(it)}! ${praise()}`);
      timer = setTimeout(round, 2300);
    };

    mic.addEventListener('click', () => {
      if (done) return;
      if (!SR) { success(); return; }
      if (rec) { rec.abort(); return; }
      Speech.stop();
      rec = new SR();
      rec.lang = learnKo() ? 'ko-KR' : 'en-US';
      rec.maxAlternatives = 5;
      rec.interimResults = false;
      mic.classList.add('on');
      msg.textContent = L('Listening…', 'Đang nghe…');
      rec.onresult = (e) => {
        const alts = Array.from(e.results[0]).map((a) => a.transcript);
        if (alts.some((a) => heardRight(a, it))) success();
        else {
          wiggle(mic);
          msg.textContent = `${L('I heard', 'Nghe thấy')}: “${alts[0]}”. ${L('Try again!', 'Thử lại nhé!')}`;
          Speech.say(`${TT('tryAgain', 'Try again!')} ${W(it)}.`);
        }
      };
      rec.onerror = (e) => {
        msg.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed'
          ? L('The microphone is blocked. Please allow it in the browser.', 'Micro đang bị chặn. Hãy cho phép micro trong trình duyệt.')
          : L('I could not hear you. Try again!', 'Chưa nghe rõ. Thử lại nhé!');
      };
      rec.onend = () => { mic.classList.remove('on'); rec = null; };
      rec.start();
    });
  }

  round();
  return () => { clearTimeout(timer); if (rec) rec.abort(); };
}

/*
 * 🔤 Spell it – nhìn hình, chạm các ô chữ theo đúng thứ tự để ghép thành từ.
 * Tiếng Anh: ghép chữ cái (D-O-G). Tiếng Hàn: ghép âm tiết (강-아-지).
 * Khó hơn: thêm 2 ô chữ thừa để bé phải chọn.
 */
function spellGame({ root, topic, easy, replay, win }) {
  const ABC = 'ABCDEFGHIJKLMNOPRSTUVWY';
  const KO_DECOYS = '가나다라마바사아자차카타파하';
  const pieces = (it) => Array.from(learnKo() ? W(it) : W(it).toUpperCase());
  const fits = (it) => {
    const w = W(it);
    return learnKo() ? w.length <= 4 && !/\s/.test(w) : /^[A-Za-z]+$/.test(w) && w.length <= (easy ? 5 : 7);
  };
  let pool = topic.items.filter(fits);
  if (pool.length < 3) pool = topic.items.filter((it) => !/[\s-]/.test(W(it)) && W(it).length <= 9);
  if (!pool.length) pool = topic.items;
  let last = null;
  let timer = null;

  function round() {
    const it = pickTarget(pool, last);
    last = it;
    const letters = pieces(it);
    const decoys = easy ? [] : sample(Array.from(learnKo() ? KO_DECOYS : ABC).filter((c) => !letters.includes(c)), 2);
    const tiles = shuffle(letters.concat(decoys));
    let pos = 0;

    root.innerHTML = `
      <div class="spell">
        <button class="spell-pic" aria-label="Listen">${gamePicHTML(it, topic)}</button>
        <div class="slots">${letters.map((_, k) => `<span class="sp-slot${k === 0 ? ' next' : ''}"></span>`).join('')}</div>
        <div class="tiles">${tiles.map((c, k) => `<button class="tile-letter" data-k="${k}">${esc(c)}</button>`).join('')}</div>
      </div>`;
    const prompt = () => Speech.say(W(it));
    replay(prompt);
    $('.spell-pic', root).addEventListener('click', prompt);
    prompt();

    $$('.tile-letter', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (pos >= letters.length || btn.disabled) return;
        const c = tiles[+btn.dataset.k];
        if (c !== letters[pos]) { wiggle(btn); return; }
        const slots = $$('.sp-slot', root);
        slots[pos].textContent = c;
        slots[pos].classList.remove('next');
        slots[pos].classList.add('filled');
        btn.disabled = true;
        Sound.tap();
        Speech.say(learnKo() ? c : `${c}.`);
        pos++;
        if (pos < letters.length) { slots[pos].classList.add('next'); return; }
        win();
        setTimeout(() => Speech.say(`${W(it)}! ${praise()}`), 400);
        timer = setTimeout(round, 2600);
      });
    });
  }

  round();
  return () => clearTimeout(timer);
}

const GAMES = {
  // en / vi: tên hiển thị theo ngôn ngữ đang chọn
  find: { run: findGame, icon: '👂', en: 'Find it!', vi: 'Tìm hình' },
  match: { run: matchGame, icon: '🧩', en: 'Match', vi: 'Ghép hình' },
  memory: { run: memoryGame, icon: '🃏', en: 'Memory', vi: 'Lật hình' },
  pop: { run: popGame, icon: '🎈', en: 'Pop!', vi: 'Bắn bóng' },
  say: { run: sayGame, icon: '🎤', en: 'Say it!', vi: 'Nói theo' },
  spell: { run: spellGame, icon: '🔤', en: 'Spell it', vi: 'Ghép chữ' },
};
