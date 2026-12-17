/*
 * HÌNH VẼ XE CÔNG TRÌNH (SVG, khung 100 x 100)
 * Dùng trong data.js bằng trường art: 'excavator', 'bulldozer', ...
 */
const ART = (() => {
  const Y = '#FFC20E';      // vàng xe công trình
  const D = '#3B2F5C';      // viền
  const GLASS = '#BDE8FF';
  const STEEL = '#9AA0A6';

  const wheel = (x, y, r) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#333"/><circle cx="${x}" cy="${y}" r="${r * 0.45}" fill="#C8C8C8"/>`;
  const track = (x, y, w, h) => {
    const n = Math.max(3, Math.round(w / 13));
    let cogs = '';
    for (let i = 0; i < n; i++) cogs += `<circle cx="${x + h / 2 + (i * (w - h)) / (n - 1)}" cy="${y + h / 2}" r="${h * 0.28}" fill="#888" stroke="none"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#333"/>${cogs}`;
  };
  const wrap = (body) =>
    `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="${D}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;

  return {
    excavator: wrap(`
      ${track(8, 72, 58, 16)}
      <rect x="12" y="50" width="46" height="22" rx="4" fill="${Y}"/>
      <rect x="34" y="30" width="22" height="22" rx="3" fill="${Y}"/>
      <rect x="38" y="34" width="14" height="11" rx="2" fill="${GLASS}"/>
      <path d="M50 52 L76 16 L84 21 L60 56Z" fill="${Y}"/>
      <path d="M76 16 L93 44 L86 48 L72 22Z" fill="${Y}"/>
      <path d="M84 44 L99 50 L93 66 L79 60Z" fill="${STEEL}"/>`),

    bulldozer: wrap(`
      ${track(10, 70, 60, 18)}
      <rect x="14" y="48" width="48" height="23" rx="4" fill="${Y}"/>
      <rect x="20" y="25" width="26" height="25" rx="3" fill="${Y}"/>
      <rect x="24" y="29" width="18" height="13" rx="2" fill="${GLASS}"/>
      <rect x="52" y="34" width="5" height="15" fill="#555"/>
      <rect x="58" y="58" width="22" height="7" fill="${Y}"/>
      <path d="M78 42 Q92 64 82 90 L95 90 Q100 64 90 40Z" fill="${STEEL}"/>`),

    dumptruck: wrap(`
      <rect x="6" y="60" width="88" height="10" fill="#555"/>
      <path d="M6 28 L62 28 L58 60 L10 60Z" fill="#FF9F1C"/>
      <path d="M10 28 Q22 12 34 22 Q46 10 60 28Z" fill="#8B5A2B"/>
      <rect x="66" y="34" width="27" height="28" rx="4" fill="${Y}"/>
      <rect x="71" y="38" width="16" height="12" rx="2" fill="${GLASS}"/>
      ${wheel(22, 74, 11)}${wheel(46, 74, 11)}${wheel(80, 74, 11)}`),

    mixer: wrap(`
      <rect x="4" y="62" width="90" height="8" fill="#555"/>
      <path d="M8 56 Q4 30 28 24 L56 28 Q68 40 62 58Z" fill="#FF8C42"/>
      <path d="M20 26 L28 57 M34 25 L41 58 M47 27 L52 58" stroke="#fff" stroke-width="3.5"/>
      <rect x="68" y="36" width="25" height="28" rx="4" fill="${Y}"/>
      <rect x="73" y="40" width="15" height="12" rx="2" fill="${GLASS}"/>
      ${wheel(20, 75, 10)}${wheel(42, 75, 10)}${wheel(80, 75, 10)}`),

    roller: wrap(`
      <rect x="16" y="46" width="52" height="24" rx="4" fill="${Y}"/>
      <rect x="20" y="20" width="34" height="5" rx="2" fill="${Y}"/>
      <rect x="23" y="25" width="4" height="21" fill="#555"/>
      <rect x="47" y="25" width="4" height="21" fill="#555"/>
      <rect x="60" y="44" width="26" height="10" fill="${Y}"/>
      <circle cx="76" cy="72" r="18" fill="#8A8F94"/>
      <circle cx="76" cy="72" r="8" fill="#C8C8C8"/>
      ${wheel(30, 75, 14)}`),

    crane: wrap(`
      <rect x="6" y="62" width="82" height="10" fill="#555"/>
      <rect x="10" y="46" width="56" height="17" rx="3" fill="${Y}"/>
      <path d="M18 50 L80 8 L87 15 L28 57Z" fill="${Y}"/>
      <path d="M30 46 L40 42 M42 38 L52 34 M54 30 L64 26 M66 22 L74 18" stroke="${D}" stroke-width="2"/>
      <line x1="84" y1="12" x2="84" y2="40" stroke="#333" stroke-width="2"/>
      <path d="M84 40 v8 q0 6 -6 5" fill="none" stroke="#333" stroke-width="3"/>
      <rect x="66" y="38" width="26" height="26" rx="4" fill="${Y}"/>
      <rect x="71" y="42" width="16" height="11" rx="2" fill="${GLASS}"/>
      ${wheel(20, 76, 9)}${wheel(40, 76, 9)}${wheel(78, 76, 9)}`),

    forklift: wrap(`
      <rect x="64" y="12" width="7" height="66" fill="#555"/>
      <rect x="69" y="72" width="27" height="5" fill="#333"/>
      <rect x="73" y="48" width="22" height="24" fill="#C68B59"/>
      <path d="M73 58 H95" stroke="#8B5A2B" stroke-width="3"/>
      <rect x="22" y="16" width="36" height="5" rx="2" fill="${Y}"/>
      <rect x="25" y="21" width="4" height="27" fill="#555"/>
      <rect x="51" y="21" width="4" height="27" fill="#555"/>
      <rect x="8" y="46" width="56" height="26" rx="5" fill="${Y}"/>
      <rect x="8" y="46" width="12" height="26" rx="4" fill="#555"/>
      ${wheel(28, 76, 11)}${wheel(54, 76, 11)}`),

    loader: wrap(`
      <rect x="12" y="46" width="58" height="22" rx="4" fill="${Y}"/>
      <rect x="22" y="22" width="26" height="26" rx="3" fill="${Y}"/>
      <rect x="26" y="26" width="18" height="13" rx="2" fill="${GLASS}"/>
      <path d="M62 52 L82 38 L88 44 L68 58Z" fill="${Y}"/>
      <path d="M78 30 L98 36 L96 62 L76 60Z" fill="${STEEL}"/>
      ${wheel(28, 72, 15)}${wheel(66, 72, 15)}`),
  };
})();
