/* Illustrasjoner: norske trafikkskilt og trafikksituasjoner som SVG. */
(function () {
  const RED = '#D8232A', BLUE = '#1B5CA6', YEL = '#FFC81F', INK = '#1a1a1a';
  const wrap = (vb, inner, cls) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" class="art ${cls || ''}" role="img" aria-label="Illustrasjon">${inner}</svg>`;

  /* ---------- piktogrammer ---------- */
  const ped = (x, y, s, c) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="2" cy="-22" r="5" fill="${c}" stroke="none"/>
      <path d="M2 -14 L0 4 M0 4 L-9 20 M0 4 L9 20 M1 -10 L-9 0 M1 -10 L11 -2"/></g>`;
  const carFront = (x, y, s, c) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">
      <path d="M-14 -4 L-10 -16 H10 L14 -4 Z"/><rect x="-18" y="-5" width="36" height="14" rx="3"/>
      <rect x="-16" y="8" width="7" height="8" rx="2"/><rect x="9" y="8" width="7" height="8" rx="2"/></g>`;
  const arrowUp = (x, y, s, c) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30 L16 -6 H6 V30 H-6 V-6 H-16 Z" fill="${c}"/>`;
  const rundArrows = (c) => [0, 120, 240].map(r =>
    `<g transform="rotate(${r} 60 60)"><path d="M60 32 A28 28 0 0 0 32.1 57.6" fill="none" stroke="${c}" stroke-width="9"/><path d="M20 55 L44 55 L32 73 Z" fill="${c}"/></g>`).join('');

  /* ---------- skiltformer (120 x 120) ---------- */
  const tri = (inner) => `<path d="M60 12 L111 102 H9 Z" fill="#fff" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/>${inner}`;
  const ring = (inner) => `<circle cx="60" cy="60" r="49" fill="#fff" stroke="${RED}" stroke-width="12"/>${inner}`;
  const bCirc = (inner) => `<circle cx="60" cy="60" r="54" fill="${BLUE}"/><circle cx="60" cy="60" r="50" fill="none" stroke="#fff" stroke-width="2"/>${inner}`;
  const bSq = (inner) => `<rect x="6" y="6" width="108" height="108" rx="8" fill="${BLUE}"/><rect x="10" y="10" width="100" height="100" rx="6" fill="none" stroke="#fff" stroke-width="2"/>${inner}`;
  const txt = (t, y, size, fill) => `<text x="60" y="${y}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${fill || INK}">${t}</text>`;
  const diamond = `<rect x="20" y="20" width="80" height="80" rx="5" transform="rotate(45 60 60)" fill="#fff" stroke="#222" stroke-width="2.5"/><rect x="32" y="32" width="56" height="56" rx="1" transform="rotate(45 60 60)" fill="${YEL}" stroke="#222" stroke-width="2.5"/>`;

  const SIGNS = {
    vike: () => `<path d="M9 18 H111 L60 108 Z" fill="#fff" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/>`,
    stopp: () => `<polygon points="38,6 82,6 114,38 114,82 82,114 38,114 6,82 6,38" fill="${RED}"/><polygon points="40,11 80,11 109,40 109,80 80,109 40,109 11,80 11,40" fill="none" stroke="#fff" stroke-width="3"/>${txt('STOP', 72, 32, '#fff')}`,
    forkjors: () => diamond,
    forkjorsSlutt: () => diamond + `<path d="M30 90 L90 30" stroke="#222" stroke-width="15"/>`,
    forkjorskryss: () => tri(`<path d="M60 40 L69 52 V68 H81 V76 H69 V94 L60 86 L51 94 V76 H39 V68 H51 V52 Z" fill="${INK}"/>`),
    farligKryss: () => tri(`<path d="M44 52 L76 88 M76 52 L44 88" stroke="${INK}" stroke-width="9"/>`),
    innkjForbudt: () => `<circle cx="60" cy="60" r="54" fill="${RED}"/><rect x="22" y="50" width="76" height="20" rx="2" fill="#fff"/>`,
    forbudtAlle: () => ring(''),
    fart30: () => ring(txt('30', 78, 50)),
    fart50: () => ring(txt('50', 78, 50)),
    fart60: () => ring(txt('60', 78, 50)),
    fart80: () => ring(txt('80', 78, 50)),
    sone30: () => `<rect x="12" y="4" width="96" height="112" rx="8" fill="#fff" stroke="#222" stroke-width="3"/>${txt('Sone', 29, 22)}<g transform="translate(22 35) scale(.63)">${ring(txt('30', 78, 50))}</g>`,
    parkForbudt: () => `<circle cx="60" cy="60" r="49" fill="${BLUE}" stroke="${RED}" stroke-width="12"/><path d="M26 26 L94 94" stroke="${RED}" stroke-width="12"/>`,
    stansForbudt: () => `<circle cx="60" cy="60" r="49" fill="${BLUE}" stroke="${RED}" stroke-width="12"/><path d="M26 26 L94 94 M94 26 L26 94" stroke="${RED}" stroke-width="12"/>`,
    pabudtHoyre: () => bCirc(`<path d="M24 52 H66 V36 L98 60 L66 84 V68 H24 Z" fill="#fff"/>`),
    rundkjPabudt: () => bCirc(rundArrows('#fff')),
    gangfelt: () => bSq(`<path d="M60 22 L98 94 H22 Z" fill="#fff"/>${ped(60, 70, 1, INK)}<path d="M38 92 H82" stroke="${INK}" stroke-width="3" stroke-dasharray="6 4"/>`),
    motorvei: () => bSq(`<path d="M38 100 L46 28 H54 L52 100 Z M68 100 L66 28 H74 L82 100 Z" fill="#fff"/><rect x="18" y="44" width="84" height="10" fill="#fff"/><rect x="24" y="54" width="6" height="10" fill="#fff"/><rect x="90" y="54" width="6" height="10" fill="#fff"/>`),
    motortrafikkvei: () => bSq(carFront(60, 62, 2.2, '#fff') + `<rect x="36" y="52" width="48" height="6" fill="${BLUE}" opacity=".0"/>`),
    forbikjForbudt: () => ring(carFront(40, 62, 1.05, RED) + carFront(80, 62, 1.05, INK)),
    vikeMotende: () => ring(`<g transform="rotate(180 42 60)">${arrowUp(42, 60, 1, INK)}</g>${arrowUp(78, 60, 1, RED)}`),
    motendeVike: () => bSq(`<g transform="rotate(180 40 62)">${arrowUp(40, 62, .8, RED)}</g>${arrowUp(78, 60, 1.25, '#fff')}`),
    blindvei: () => bSq(`<rect x="52" y="44" width="16" height="58" fill="#fff"/><rect x="34" y="24" width="52" height="20" fill="${RED}" stroke="#fff" stroke-width="3"/>`),
    enveis: () => `<rect x="4" y="36" width="112" height="48" rx="6" fill="${BLUE}"/><rect x="7" y="39" width="106" height="42" rx="4" fill="none" stroke="#fff" stroke-width="2"/><path d="M18 53 H76 V44 L104 60 L76 76 V67 H18 Z" fill="#fff"/>`,
    parkering: () => bSq(txt('P', 88, 84, '#fff')),
    fareSving: () => tri(`<path d="M50 94 V74 Q50 60 62 56" fill="none" stroke="${INK}" stroke-width="9"/><path d="M58 44 L78 52 L62 68 Z" fill="${INK}"/>`),
    fareGlatt: () => tri(`<g transform="translate(60 62) rotate(-14)">${carFront(0, 0, .85, INK)}</g><path d="M46 80 q-6 6 0 12 M72 78 q6 6 0 14" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`),
    fareBarn: () => tri(ped(50, 80, .78, INK) + ped(72, 84, .6, INK)),
    fareLys: () => tri(`<rect x="50" y="42" width="20" height="52" rx="5" fill="${INK}"/><circle cx="60" cy="52" r="6" fill="${RED}"/><circle cx="60" cy="68" r="6" fill="${YEL}"/><circle cx="60" cy="84" r="6" fill="#2BA84A"/>`),
    fareAnnen: () => tri(`<rect x="55" y="42" width="10" height="32" rx="3" fill="${INK}"/><circle cx="60" cy="86" r="6" fill="${INK}"/>`),
    fareSmal: () => tri(`<path d="M46 94 V76 L52 62 V46 M74 94 V76 L68 62 V46" fill="none" stroke="${INK}" stroke-width="7"/>`),
    fareBakke: () => tri(`<path d="M32 92 L86 92 L86 62 Z" fill="${INK}"/>${txt('10%', 60, 16)}`),
    fareMotende: () => tri(`<g transform="rotate(180 48 70)">${arrowUp(48, 70, .62, INK)}</g>${arrowUp(72, 70, .62, INK)}`),
    fareRundkj: () => tri(`<g transform="translate(60 72) scale(.48) translate(-60 -60)">${rundArrows(INK)}</g>`),
    fareGangfelt: () => tri(ped(60, 74, .8, INK) + `<path d="M38 96 H82" stroke="${INK}" stroke-width="4" stroke-dasharray="7 4"/>`),
    fareKo: () => tri(carFront(60, 58, .7, INK) + carFront(46, 82, .7, INK) + carFront(74, 82, .7, INK)),
  };
  const sign = (k) => wrap('0 0 120 120', SIGNS[k](), 'art-sign');
  const signs = (...ks) => wrap(`0 0 ${ks.length * 130 - 10} 120`,
    ks.map((k, i) => `<g transform="translate(${i * 130} 0)">${SIGNS[k]()}</g>`).join(''), 'art-signs');

  /* ---------- scener sett ovenfra (320 x 240) ---------- */
  const GRASS = '#BFE3B4', ROAD = '#5d6470', LINE = '#fff';
  const COL = { du: '#FF5A6E', A: '#3B82F6', B: '#F5A524', C: '#8B5CF6' };
  const car = (x, y, rot, label, col, w = 24, h = 40) => { const du = label === 'DU'; if (du) col = '#BFE5C3'; return (
    `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="7" fill="${col}" stroke="#fff" stroke-width="2"/>
     <rect x="${-w / 2 + 3}" y="${-h / 2 + 7}" width="${w - 6}" height="8" rx="3" fill="#dff1ff"/><rect x="${-w / 2 + 4}" y="${h / 2 - 11}" width="${w - 8}" height="5" rx="2" fill="#dff1ff" opacity=".8"/>
     ${du ? `<rect x="${-w / 2 + 3.5}" y="${-h / 2 + 11}" width="${w - 7}" height="${h - 18}" rx="4" fill="#15171C"/>` : ''}</g>
     <text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="${label.length > 1 ? 10 : 13}" fill="#fff" stroke="#0006" stroke-width=".5">${label}</text>`); };
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="context-stroke"/></marker></defs>`;
  const miniSign = (k, x, y) => `<g transform="translate(${x - 13} ${y - 13}) scale(.22)"><circle cx="60" cy="60" r="66" fill="#fff" opacity=".9"/>${SIGNS[k]()}</g>`;

  const CX = 160, CY = 120, HW = 30, LN = 15;
  // posisjoner for hver arm: bil (inn mot krysset), inngang, utgang
  const ARM = {
    S: { car: [CX + LN, CY + HW + 34], rot: 0, ent: [CX + LN, CY + HW + 8], out: [CX - LN, CY + HW + 46], sign: [CX + HW + 17, CY + HW + 17], vert: true },
    N: { car: [CX - LN, CY - HW - 34], rot: 180, ent: [CX - LN, CY - HW - 8], out: [CX + LN, CY - HW - 46], sign: [CX - HW - 17, CY - HW - 17], vert: true },
    E: { car: [CX + HW + 34, CY - LN], rot: 270, ent: [CX + HW + 8, CY - LN], out: [CX + HW + 46, CY + LN], sign: [CX + HW + 17, CY - HW - 17], vert: false },
    W: { car: [CX - HW - 34, CY + LN], rot: 90, ent: [CX - HW - 8, CY + LN], out: [CX - HW - 46, CY - LN], sign: [CX - HW - 17, CY + HW + 17], vert: false },
  };
  /* kryss({arms:'NESW', cars:[{at:'S',to:'N',id:'du'}], signs:{E:'vike'}, extra:''}) */
  function kryss(o) {
    const arms = o.arms || 'NESW';
    let s = defs + `<rect width="320" height="240" fill="${GRASS}"/>`;
    const road = { N: [CX - HW, 0, 2 * HW, CY], S: [CX - HW, CY, 2 * HW, 120], E: [CX, CY - HW, 160, 2 * HW], W: [0, CY - HW, CX, 2 * HW] };
    for (const a of arms) { const r = road[a]; s += `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${ROAD}"/>`; }
    s += `<rect x="${CX - HW}" y="${CY - HW}" width="${2 * HW}" height="${2 * HW}" fill="${ROAD}"/>`;
    const dash = { N: [CX, 0, CX, CY - HW], S: [CX, CY + HW, CX, 240], E: [CX + HW, CY, 320, CY], W: [0, CY, CX - HW, CY] };
    for (const a of arms) { const d = dash[a]; s += `<path d="M${d[0]} ${d[1]} L${d[2]} ${d[3]}" stroke="${YEL}" stroke-width="2.5" stroke-dasharray="10 8"/>`; }
    for (const k in (o.signs || {})) { const p = ARM[k].sign; s += miniSign(o.signs[k], p[0], p[1]); }
    s += o.extra || '';
    for (const c of o.cars) {
      const A = ARM[c.at], col = COL[c.id] || COL.A;
      if (c.to) {
        const e = A.ent, x = ARM[c.to].out;
        const straight = A.vert === ARM[c.to].vert;
        const d = straight ? `M${e[0]} ${e[1]} L${A.vert ? e[0] : x[0]} ${A.vert ? x[1] : e[1]}`
          : `M${e[0]} ${e[1]} Q${A.vert ? e[0] : x[0]} ${A.vert ? x[1] : e[1]} ${x[0]} ${x[1]}`;
        s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="${d}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" marker-end="url(#ah)"/>`;
      }
      s += car(A.car[0], A.car[1], A.rot, c.id === 'du' ? 'DU' : c.id, col);
    }
    return wrap('0 0 320 240', s, 'art-scene');
  }

  const cyclist = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot || 0})"><rect x="-3" y="-13" width="6" height="26" rx="3" fill="#222"/><circle r="6" fill="#19B3A6" stroke="#fff" stroke-width="2"/></g>`;
  const walker = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse rx="9" ry="6" fill="${c || '#8B5CF6'}" stroke="#fff" stroke-width="2"/><circle r="4.5" fill="#F8D2B0"/></g>`;
  const vroad = (extra) => defs + `<rect width="320" height="240" fill="${GRASS}"/><rect x="${CX - 36}" y="0" width="72" height="240" fill="${ROAD}"/>` + extra;

  const SCENES = {
    gangfelt: () => vroad(
      `<path d="M160 0 V240" stroke="${YEL}" stroke-width="2.5" stroke-dasharray="10 8"/>
       <rect x="96" y="0" width="28" height="240" fill="#d9d4cb"/><rect x="196" y="0" width="28" height="240" fill="#d9d4cb"/>
       ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${127 + i * 12}" y="78" width="7" height="34" fill="#fff"/>`).join('')}
       ${miniSign('gangfelt', 240, 110)}${walker(212, 95)}<path d="M203 95 H186" stroke="#8B5CF6" stroke-width="3" marker-end="url(#ah)"/>
       ${car(178, 180, 0, 'DU', COL.du)}`),
    rundkj: () => defs + `<rect width="320" height="240" fill="${GRASS}"/>
       <rect x="130" y="0" width="60" height="240" fill="${ROAD}"/><rect x="0" y="90" width="320" height="60" fill="${ROAD}"/>
       <circle cx="160" cy="120" r="72" fill="${ROAD}"/><circle cx="160" cy="120" r="30" fill="#8fce7e" stroke="#fff" stroke-width="3"/>
       <path d="M160 68 A52 52 0 0 0 108 120" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" opacity=".7" marker-end="url(#ah)"/>
       ${miniSign('vike', 207, 212)}${miniSign('rundkjPabudt', 207, 186)}
       ${car(206, 134, 20, 'A', COL.A)}<path d="M202 112 Q196 92 180 80" fill="none" stroke="${COL.A}" stroke-width="4" marker-end="url(#ah)"/>
       ${car(175, 212, 0, 'DU', COL.du)}`,
    buss: () => vroad(
      `<path d="M160 0 V240" stroke="${YEL}" stroke-width="2.5" stroke-dasharray="10 8"/>
       <path d="M196 30 H222 V130 H196 Z" fill="${ROAD}"/><rect x="226" y="40" width="26" height="80" rx="4" fill="#d9d4cb"/>
       ${miniSign('fart50', 250, 190)}
       <g><rect x="196" y="52" width="26" height="70" rx="6" fill="#E94B3C" stroke="#fff" stroke-width="2"/><rect x="199" y="56" width="20" height="9" rx="3" fill="#dff1ff"/>
       <text x="209" y="94" text-anchor="middle" font-family="Arial" font-weight="800" font-size="9" fill="#fff">BUSS</text>
       <circle cx="198" cy="54" r="5" fill="#FFB300"><animate attributeName="opacity" values="1;.15;1" dur="1s" repeatCount="indefinite"/></circle></g>
       <path d="M200 46 Q186 30 180 14" fill="none" stroke="#E94B3C" stroke-width="4" marker-end="url(#ah)"/>
       ${car(178, 185, 0, 'DU', COL.du)}`),
    lastebil: () => kryss({
      arms: 'NESW', cars: [], extra:
        `<g><rect x="162" y="160" width="26" height="62" rx="4" fill="#64748B" stroke="#fff" stroke-width="2"/><rect x="163" y="158" width="24" height="18" rx="4" fill="#334155" stroke="#fff" stroke-width="2"/>
        <circle cx="188" cy="160" r="5" fill="#FFB300"><animate attributeName="opacity" values="1;.15;1" dur="1s" repeatCount="indefinite"/></circle></g>
        <path d="M177 150 Q178 136 206 135" fill="none" stroke="#334155" stroke-width="4" marker-end="url(#ah)"/>
        <path d="M190 160 L226 160 L226 236 L190 236 Z" fill="#FF5A6E" opacity=".28"/>
        <text x="208" y="232" text-anchor="middle" font-family="Arial" font-weight="700" font-size="8" fill="#9f1239">blindsone</text>
        ${cyclist(202, 196)}`
    }),
    hoyresving: () => kryss({
      arms: 'NESW', cars: [{ at: 'S', to: 'E', id: 'du' }], extra:
        `<rect x="190" y="150" width="9" height="90" fill="#C2410C" opacity=".55"/>${cyclist(194, 176)}<path d="M194 160 V132" stroke="#19B3A6" stroke-width="4" marker-end="url(#ah)"/>`
    }),
    hindring: () => vroad(
      `<path d="M160 0 V240" stroke="${YEL}" stroke-width="2.5" stroke-dasharray="10 8"/>
       ${car(180, 105, 0, 'P', '#94A3B8')}${car(178, 195, 0, 'DU', COL.du)}${car(143, 30, 180, 'A', COL.A)}
       <path d="M176 168 Q150 140 150 105" fill="none" stroke="${COL.du}" stroke-width="4" stroke-dasharray="6 5" marker-end="url(#ah)"/>`),
    sperrelinje: () => vroad(
      `<path d="M157 0 V240" stroke="${YEL}" stroke-width="3"/><path d="M163 0 V240" stroke="${YEL}" stroke-width="3" stroke-dasharray="14 5"/>
       <path d="M126 0 V240 M194 0 V240" stroke="#fff" stroke-width="2"/>${car(178, 180, 0, 'DU', COL.du)}`),
    gulHel: () => vroad(
      `<path d="M160 0 V240" stroke="${YEL}" stroke-width="4"/><path d="M126 0 V240 M194 0 V240" stroke="#fff" stroke-width="2"/>${car(178, 180, 0, 'DU', COL.du)}${car(178, 80, 0, 'A', COL.A)}`),
    avstand: () => vroad(
      `<path d="M160 0 V240" stroke="${YEL}" stroke-width="2.5" stroke-dasharray="10 8"/>${car(178, 40, 0, 'A', COL.A)}${car(178, 200, 0, 'DU', COL.du)}
       <path d="M210 62 V178" stroke="#1F2340" stroke-width="2" marker-end="url(#ah)" marker-start="url(#ah)"/>
       <rect x="218" y="106" width="58" height="26" rx="13" fill="#1F2340"/><text x="247" y="124" text-anchor="middle" font-family="Arial" font-weight="800" font-size="14" fill="#fff">? sek</text>`),
    lys: (on) => `<rect width="120" height="240" fill="none"/><rect x="30" y="10" width="60" height="170" rx="16" fill="#1F2340"/><rect x="54" y="180" width="12" height="60" fill="#475569"/>
       <circle cx="60" cy="42" r="20" fill="${on.includes('r') ? '#FF3B30' : '#4b2a2a'}"/><circle cx="60" cy="95" r="20" fill="${on.includes('g') ? '#FFC81F' : '#4b452a'}">${on.includes('b') ? '<animate attributeName="fill" values="#FFC81F;#4b452a;#FFC81F" calcMode="discrete" dur="1.2s" repeatCount="indefinite"/>' : ''}</circle><circle cx="60" cy="148" r="20" fill="${on.includes('n') ? '#34C759' : '#2a4b33'}"/>`,
    mork: () => `<rect width="320" height="240" fill="#0f172a"/><rect x="124" y="0" width="72" height="240" fill="#1e293b"/>
       <path d="M160 0 V240" stroke="#a38a2a" stroke-width="2.5" stroke-dasharray="10 8"/>
       <path d="M168 170 L150 22 L224 22 L190 170 Z" fill="#fde68a" opacity=".20"/>
       ${walker(204, 138, '#111827')}${walker(204, 34, '#111827')}<rect x="197" y="31" width="14" height="4" fill="#fff"/><text x="232" y="142" font-family="Arial" font-weight="800" font-size="13" fill="#94a3b8">A</text><text x="232" y="38" font-family="Arial" font-weight="800" font-size="13" fill="#fff">B</text>
       ${car(178, 195, 0, 'DU', COL.du)}`,
  };
  const scene = (k, arg) => k === 'lys' ? wrap('0 0 120 240', SCENES.lys(arg), 'art-light') :
    (k === 'lastebil' || k === 'hoyresving') ? SCENES[k]() : wrap('0 0 320 240', SCENES[k](), 'art-scene');

  /* ---------- mopedbil sett fra siden (forside / ikon) ---------- */
  const mopedbil = () => wrap('0 0 300 170', `
    <ellipse cx="150" cy="153" rx="100" ry="8" fill="#1F2340" opacity=".12"/>
<g transform="translate(30 -13) scale(.8 1.1)">
    <path d="M40 130 V92 Q40 82 50 80 L80 76 L118 34 Q123 28 132 28 H236 Q250 28 254 42 L262 84 V130 Z" fill="#BFE5C3"/>
    <path d="M40 112 H262 V130 H40 Z" fill="#A9D7B0"/>
    <path d="M52 80 L80 76 L118 34 Q123 28 132 28 H236 Q247 28 251 35 H196 V82 H98 L60 85 Z" fill="#15171C"/>
    <path d="M133 40 H188 V77 H105 Z" fill="#2E3947"/><path d="M142 40 H162 L136 77 H116 Z" fill="#fff" opacity=".13"/>
    <path d="M236 35 H251 L258 78 H236 Z" fill="#15171C"/>
    <path d="M100 84 V126 M196 82 V126" stroke="#8FC09A" stroke-width="1.5" fill="none"/>
    <path d="M105 86 H112 L135 126 H127 Z" fill="#15171C"/><path d="M121 98 H206 L202 106 H126 Z" fill="#15171C"/>
    <rect x="172" y="87" width="16" height="5" rx="2.5" fill="#D9F1DB" stroke="#8FC09A"/>
    <path d="M90 70 h17 q5 0 5 5 v4 h-19 q-5 0 -5 -5 Z" fill="#BFE5C3" stroke="#8FC09A" stroke-width="1.2"/>
    <rect x="40" y="88" width="42" height="4" rx="2" fill="#15171C"/><rect x="74" y="88" width="8" height="4" rx="2" fill="#FF9F43"/>
    <rect x="40" y="101" width="24" height="6" rx="2" fill="#15171C"/><rect x="258" y="86" width="5" height="14" rx="2" fill="#E5484D"/></g>
    <g transform="translate(104 128)"><circle r="24" fill="#15171C"/><circle r="15.5" fill="#F2F4F5"/>
      <path d="M-12 -3 L-3 -12 L12 3 L3 12 Z M12 -3 L3 -12 L-12 3 L-3 12 Z" fill="#15171C"/><circle r="5.5" fill="#F2F4F5"/><circle r="2.5" fill="#15171C"/></g><g transform="translate(203 128)"><circle r="24" fill="#15171C"/><circle r="15.5" fill="#F2F4F5"/>
      <path d="M-12 -3 L-3 -12 L12 3 L3 12 Z M12 -3 L3 -12 L-12 3 L-3 12 Z" fill="#15171C"/><circle r="5.5" fill="#F2F4F5"/><circle r="2.5" fill="#15171C"/></g>`, 'art-hero');

  window.ART = { sign, signs, kryss, scene, mopedbil };
})();
