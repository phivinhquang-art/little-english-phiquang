/*
 * 🎬 VIDEO PHÁT ÂM
 * Tự chạy lần lượt từng từ của chủ đề:
 *   1. hình xuất hiện và đọc từ
 *   2. đánh vần từng chữ cái (từ ngắn) – chữ đang đọc được tô sáng
 *   3. đọc lại cả từ
 * Riêng ABC: chữ cái lớn, rồi 3 từ bắt đầu bằng chữ đó.
 * Không cần file video hay mạng: hình là emoji/SVG, tiếng là giọng đọc của trình duyệt.
 */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function videoPlayer({ root, topic }) {
  const items = topic.items;
  const n = items.length;
  let i = 0;
  let playing = false;
  let token = 0;

  root.innerHTML = `
    <div class="screen" role="region" aria-label="Video">
      <div class="stage"></div>
      <button class="bigplay" aria-label="Play">${playSVG}</button>
    </div>
    <div class="vbar" aria-hidden="true"><i></i></div>
    <div class="vcontrols">
      <button class="navbtn" data-v="prev" aria-label="Previous">${arrowSVG(-1)}</button>
      <button class="navbtn play" data-v="toggle" aria-label="Play">${playSVG}</button>
      <button class="navbtn" data-v="next" aria-label="Next">${arrowSVG(1)}</button>
    </div>
    <div class="counter vcount"></div>`;

  const stage = $('.stage', root);
  const bigplay = $('.bigplay', root);
  const bar = $('.vbar i', root);
  const toggle = $('[data-v="toggle"]', root);
  const counter = $('.vcount', root);

  const letters = (word, mark) => Array.from(word).map((ch, k) => {
    if (ch === ' ') return '<span class="sp"> </span>';
    const hl = mark && ch.toUpperCase() === mark ? ' key' : '';
    return `<span class="lt${hl}" style="color:${RAINBOW[k % RAINBOW.length]}">${esc(ch)}</span>`;
  }).join('');

  function sceneHTML(it) {
    if (it.examples) {
      return `<div class="scene abc">
        <div class="s-big">${it.big}<small>${it.small || ''}</small></div>
        <div class="s-examples">${it.examples.map((e) => `
          <div class="ex"><span class="ex-pic">${e.emoji}</span><span class="ex-word">${letters(e.word, learnKo() ? null : it.big)}</span></div>`).join('')}
        </div>
      </div>`;
    }
    const word = W(it);
    return `<div class="scene">
      <div class="s-pic">${picsHTML(topic.id, it, 'scene-photo')}</div>
      <div class="s-word${word.length > (learnKo() ? 5 : 8) ? ' long' : ''}">${letters(word)}</div>
      <div class="s-vi">${pronHTML(it)}${isVi() ? ` <span class="vi" lang="vi">${it.vi}</span>` : ''}</div>
    </div>`;
  }

  function setUI() {
    bar.style.width = `${((i + 1) / n) * 100}%`;
    counter.textContent = `${i + 1} / ${n}`;
    toggle.innerHTML = playing ? pauseSVG : playSVG;
    toggle.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    bigplay.hidden = playing;
  }

  function showStill() {
    stage.innerHTML = sceneHTML(items[i]);
    setUI();
  }

  const show = (el) => el && el.classList.add('show');

  async function runScene(tk) {
    const alive = () => tk === token;
    const it = items[i];
    stage.innerHTML = sceneHTML(it);
    const scene = stage.firstElementChild;
    scene.classList.add('run');
    setUI();
    Store.markLearned(topic.id, it.word);
    await wait(50);

    if (it.examples) {
      const letterName = learnKo() ? `${gameName(it)}.` : `${it.big}.`;
      show($('.s-big', scene));
      await Speech.say(letterName);
      if (!alive()) return;
      await wait(250);
      for (const [k, ex] of $$('.ex', scene).entries()) {
        show(ex);
        await Speech.say(it.examples[k].word);
        if (!alive()) return;
        await wait(250);
      }
      await Speech.say(letterName);
    } else {
      show($('.s-pic', scene));
      await Speech.say(sayOf(it));
      if (!alive()) return;
      await wait(250);

      const lts = $$('.lt', scene);
      const word = W(it);
      const spell = learnKo()
        ? word.length <= 4 && !/\s/.test(word)
        : word.replace(/[^a-z]/gi, '').length <= 6 && !/\s/.test(word);
      if (spell) {
        // Đánh vần: D – O – G  /  강 – 아 – 지 (đọc từng âm tiết)
        for (const lt of lts) {
          show(lt);
          if (!/[a-z가-힣]/i.test(lt.textContent)) continue;
          lt.classList.add('hl');
          await Speech.say(learnKo() ? lt.textContent : `${lt.textContent.toUpperCase()}.`);
          lt.classList.remove('hl');
          if (!alive()) return;
        }
      } else {
        lts.forEach((lt, k) => { lt.style.transitionDelay = `${k * 70}ms`; show(lt); });
        await wait(lts.length * 70 + 300);
      }
      if (!alive()) return;
      show($('.s-vi', scene));
      bounce($('.s-word', scene));
      await Speech.say(`${word}!`);
    }

    if (!alive()) return;
    await wait(900);
    if (!alive()) return;

    if (i < n - 1) {
      i++;
      runScene(tk);
    } else {
      playing = false;
      setUI();
      celebrate(30);
      Sound.correct();
      Store.addPlay(topic.id, 'watch');
      reward();
      Speech.say(TT('theEnd', 'The end! Great watching!'));
    }
  }

  function play() {
    playing = true;
    token++;
    if (i === n - 1 && bigplay.dataset.ended) i = 0;
    delete bigplay.dataset.ended;
    runScene(token);
  }

  function pause() {
    playing = false;
    token++;
    Speech.stop();
    showStill();
  }

  function go(d) {
    i = (i + d + n) % n;
    token++;
    Speech.stop();
    Sound.tap();
    if (playing) runScene(token);
    else { showStill(); Speech.say(sayOf(items[i])); }
  }

  const togglePlay = () => (playing ? pause() : play());
  bigplay.addEventListener('click', togglePlay);
  stage.addEventListener('click', togglePlay);
  toggle.addEventListener('click', togglePlay);
  $('[data-v="prev"]', root).addEventListener('click', () => go(-1));
  $('[data-v="next"]', root).addEventListener('click', () => go(1));

  const onPause = () => { if (playing) pause(); };
  window.addEventListener('pause-media', onPause);

  showStill();
  return () => {
    token++;
    Speech.stop();
    window.removeEventListener('pause-media', onPause);
  };
}
