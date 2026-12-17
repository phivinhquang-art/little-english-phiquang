/*
 * NỀN CHUYỂN ĐỘNG (to, nhiều lớp):
 *   trời: mặt trời, mây, chim, bướm, ong
 *   đồi cỏ: các con vật đi chậm
 *   đường phía sau: xe công trình chạy sang trái (nhỏ hơn, mờ hơn)
 *   đường phía trước: xe công trình to chạy sang phải
 * Chỉ để trang trí (mờ, nằm dưới nội dung, không bấm được). Bố mẹ tắt được trong Góc bố mẹ.
 * Kích thước tự thu nhỏ trên máy tính bảng / điện thoại (biến --k trong CSS).
 */
(function () {
  const el = document.createElement('div');
  el.id = 'scenery';
  el.setAttribute('aria-hidden', 'true');

  // [nội dung, lớp CSS, vị trí, thời gian đi hết màn hình (giây), độ trễ (giây), cỡ (px trên máy tính)]
  const sky = [
    ['cloud', 'cloud left', 'top:3%', 110, -15, 360],
    ['cloud', 'cloud left', 'top:16%', 140, -80, 270],
    ['cloud', 'cloud left', 'top:30%', 160, -40, 220],
    ['🐦', 'fly left', 'top:10%', 40, -8, 90],
    ['🦅', 'fly left', 'top:22%', 55, -35, 100],
    ['🦋', 'flutter right', 'top:40%', 50, -20, 90],
    ['🐝', 'flutter left', 'top:52%', 42, -5, 76],
    ['🦋', 'flutter left', 'top:60%', 60, -40, 80],
  ];
  // Con vật đi trên đồi cỏ – cách đều nhau trên một vòng 100 giây
  const animals = ['🐘', '🦒', '🦓', '🐄', '🐎', '🦁', '🐕', '🐢']
    .map((a, k, all) => [a, 'walk left', 'bottom:calc(178px * var(--k))', 100, -(100 / all.length) * k, [150, 170, 135, 130, 135, 135, 110, 95][k]]);
  // Đường phía sau: xe nhỏ hơn chạy sang trái (lật ngược hình)
  const back = ['roller', 'crane', 'forklift', 'loader']
    .map((a, k, all) => [`art:${a}`, 'drive left mirror back', 'bottom:calc(112px * var(--k))', 64, -(64 / all.length) * k, 165]);
  // Đường phía trước: xe to chạy sang phải
  const front = ['excavator', 'dumptruck', 'mixer', 'bulldozer', 'loader']
    .map((a, k, all) => [`art:${a}`, 'drive right front', 'bottom:calc(4px * var(--k))', 56, -(56 / all.length) * k, 230]);

  const html = (items) => items.map(([what, cls, pos, dur, delay, size]) => {
    const body = what.startsWith('art:') ? `<span class="art">${ART[what.slice(4)]}</span>`
      : what === 'cloud' ? '<span class="cloud-shape"></span>' : what;
    return `<span class="sc ${cls}" style="${pos};--dur:${dur}s;--delay:${delay}s;--size:${size}px"><span class="bob">${body}</span></span>`;
  }).join('');

  el.innerHTML = `
    <div class="sun">🌞</div>
    ${html(sky)}
    <div class="ground">
      <div class="hill"></div>
      <div class="road road-back"></div>
      <div class="road road-front"></div>
    </div>
    ${html(animals)}
    ${html(back)}
    ${html(front)}`;

  document.body.prepend(el);

  window.applyScenery = () => document.body.classList.toggle('no-scenery', !Store.settings.scenery);
  window.applyScenery();
})();
