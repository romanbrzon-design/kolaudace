/* Šichta – hráčův dům v řezu. Každá splněná lekce přidá jeden krok (9 fází × 5 kroků = 45).
   dum(krok, volby, extra) vrátí obsah SVG s viewBoxem 0 -24 480 334. Měřítko cca 23 jednotek = 1 m. */
const KROKY = [
  ['Výkop', 'Základové pasy', 'Podkladní deska', 'Hydroizolace', 'Zásyp a hotová spodní stavba'],
  ['1. řada zdiva', '2. řada zdiva', '3. řada zdiva', '4. řada zdiva', 'Hotové zdivo přízemí'],
  ['Bednění stropu', 'Stropní deska', 'Nadezdívka', 'Ztužující věnec', 'Odbedněno'],
  ['Komín', 'Pozednice a vaznice', 'Krokve', 'Střešní krytina', 'Zateplená střecha'],
  ['Okno v přízemí', 'Okna v patře', 'Vchodové dveře', 'Parapety', 'Zavřená stavba'],
  ['Příčka v patře', 'Podlahy', 'Schodiště', 'Zábradlí', 'Vymalováno'],
  ['Rozvody vody', 'Vana', 'WC a umyvadlo', 'Kuchyň', 'Vytápění'],
  ['Zateplený sokl', 'Zateplení stěn', 'Omítka', 'Okapy', 'Upravený terén'],
  ['Plot', 'Dlažba', 'Osvětlení', 'Číslo popisné', 'Zkolaudováno']
];
const BARVY_DOMU = {
  krytina: ['#b8543a', '#66696a', '#7c5236', '#5d7a66'],
  fasada: ['#e3b04a', '#f7efda', '#d98a62', '#93b0a0', '#6f8fa8'],
  malba: ['#f5e9c8', '#cfdcd8', '#ecc9b4', '#d3dab2', '#d8cdd6']
};
/* nábytek a vybavení z obchodu; od = od kterého kroku se dá umístit */
const DUM_VECI = [
  {id: 'gauc', n: 'Gauč', cena: 3000, od: 27},
  {id: 'tv', n: 'Televize', cena: 5000, od: 27},
  {id: 'postel', n: 'Postel', cena: 4000, od: 27},
  {id: 'kytka', n: 'Monstera', cena: 1500, od: 27},
  {id: 'fve', n: 'Fotovoltaika', cena: 15000, od: 19},
  {id: 'strom', n: 'Vánoční stromek', cena: 2500, od: 5},
  {id: 'virivka', n: 'Vířivka', cena: 20000, od: 40},
  {id: 'gril', n: 'Gril', cena: 4000, od: 5}
];
const dum = (() => {
  const {ink, sh, cerna, sraf, kr} = TUS.pero(1.7, 2.5), K = TUS.INK;
  // r, p = plocha s obrysem tuší (drobnosti pod 3,5 jednotky jen plocha), b = plocha bez obrysu, l = tah štětcem
  const tl = (w, h) => Math.min(1.7, .7 + Math.min(w, h) * .09);
  const b = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
  const r = (x, y, w, h, f, o = '') => b(x, y, w, h, f, o.includes('rx') ? o.match(/rx="[^"]*"/)[0] : '') + (Math.min(w, h) >= 3.5 ? ink(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, tl(w, h)) : Math.max(w, h) > 12 ? ink(w > h ? `M${x} ${y + h}H${x + w}` : `M${x + w} ${y}V${y + h}`, 1) : '');
  const p = (d, f, o = '') => (f === 'none' ? '' : `<path d="${d}" fill="${f}" ${o}/>`) + (o.includes('opacity') ? '' : ink(d, 1.5));
  const l = (d, s, w = 2, o = '') => w ? s !== K ? `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${o}/>` : ink(d, w * 1.15) : '';
  // sklon střechy: osa hřebene x=240, spodní líc krokve
  const yS = x => 122 - (141 - Math.abs(240 - x)) * 0.577;
  const cihly = (x, y, w, h) => { let s = b(x, y, w, h, '#cf8560'); const n = Math.max(1, Math.round(h / 6.6));
    for (let i = 0; i < n; i++) { const yy = y + i * h / n; if (i) s += ink(`M${x} ${yy}H${x + w}`, .9); s += ink(`M${x + (i % 2 ? w * .3 : w * .62)} ${yy}v${h / n}`, .8); } return s + ink(`M${x} ${y}V${y + h}M${x + w} ${y}V${y + h}M${x} ${y}H${x + w}`, 1.6); };
  const okno = (x, y, w, h, sv) => r(x - 2, y - 2, w + 4, h + 4, '#f2ead2') + b(x, y, w, h, sv ? '#f0d27a' : '#b9d3d6') + ink(`M${x} ${y}H${x + w}V${y + h}H${x}Z`, 1) + ink(`M${x + w / 2} ${y}v${h}`, 1.8) + (sv ? '' : ink(`M${x + 3} ${y + h - 5}L${x + w / 2 - 4} ${y + 4}M${x + 6} ${y + h - 4}L${x + w / 2 - 3} ${y + 9}`, .9));
  const strecha = (dol, tl) => { // pás střechy: dol = odsazení nad spodní líc, tl = tloušťka
    const a = 74, b = 406; const y = x => yS(x) - dol;
    return `M${a} ${y(a)}L240 ${y(240)}L${b} ${y(b)}L${b} ${y(b) - tl}L240 ${y(240) - tl}L${a} ${y(a) - tl}Z`; };

  return function (krok, v = {}, x = {}) {
    const S = n => krok >= n, bk = BARVY_DOMU.krytina[v.krytina | 0] || BARVY_DOMU.krytina[0], bf = BARVY_DOMU.fasada[v.fasada | 0] || BARVY_DOMU.fasada[0], bm = BARVY_DOMU.malba[v.malba | 0] || BARVY_DOMU.malba[0];
    const ma = id => (x.veci || []).includes(id), sv = S(43);
    let s = '';
    // obloha, kopce
    s += b(0, -24, 480, 280, '#c5d5cf') + sh(kr(424, 14, 17), '#e9c65a') + ink('M424 -12V-18M399 14H393M406 -4L401 -9M449 14H455M442 -4L447 -9', 1.6);
    s += `<g class="mrak">${sh('M34 28C22 28 22 15 34 15C36 2 56 0 62 9C74 3 86 11 82 20C92 21 90 29 82 29Z', '#f2ead2')}${sh('M318 6C308 6 308 -4 318 -4C322 -13 338 -13 342 -6C352 -9 360 -2 357 6Z', '#f2ead2')}</g>`;
    const k1 = 'M-6 250V190Q70 150 150 190T320 180T486 176V250Z', k2 = 'M-6 250V214Q110 186 230 216T486 204V250Z';
    s += b(0, 0, 0, 0, K) + sh(k1, '#b7c48e') + sh(k2, '#a3b374') + sraf('M-4 226Q60 206 110 206L70 236L-4 244ZM400 214L484 208V240L430 242Z', -.5, 6, .8);
    // jeřáb, dokud není zkolaudováno
    if (S(1) && !S(45)) s += `${b(440, -10, 12, 256, '#e9b93c')}${b(300, -14, 172, 6, '#e9b93c')}${ink('M452 246V-20M440 246V-20M300 -14H474M300 -8H474M446 -24L330 -14M446 -24L472 -14', 2)}${ink('M440 236L452 218L440 200L452 182L440 164L452 146L440 128L452 110L440 92L452 74L440 56L452 38L440 20L452 2M310 -8L318 -14L326 -8L334 -14L342 -8L350 -14L358 -8L366 -14L374 -8L382 -14L390 -8L398 -14L406 -8L414 -14L422 -8L430 -14', 1.1)}<g class="hak"><path d="M330 -10V26" stroke="${K}" stroke-width="1.5"/><path d="M326 26h8v5h-8z" fill="${K}"/></g>${r(462, -14, 14, 14, '#8b8f8a')}`;
    // zemina
    s += b(0, 246, 480, 70, '#c0986c') + b(0, 246, 480, 6, S(40) ? '#7f9a55' : '#a08f58') + ink('M-6 246H486', 2.4) + ink('M-6 252C80 254 160 250 240 252S400 254 486 251', 1) + sraf('M0 284H480V312H0Z', -.15, 7, .9, '#8a6644');
    for (let i = 0; i < 26; i++) s += i % 3 ? ink(kr((i * 73) % 480, 262 + (i * 29) % 44, 1.5 + i % 3), .9) : ink(`M${(i * 73) % 480} ${262 + (i * 29) % 44}h9`, 1.2);
    // výkop
    if (S(1) && !S(5)) s += p('M74 246L80 282H124L130 246ZM222 246L226 282H282L286 246ZM350 246L356 282H400L406 246Z', '#c5d5cf') + p('M74 246L80 282H124L130 246ZM222 246L226 282H282L286 246ZM350 246L356 282H400L406 246Z', '#8a6644', 'opacity=".55"') + p('M8 246Q34 214 62 246Z', '#a9825a');
    if (!S(1)) s += `<g stroke="#d9693a" stroke-width="2">${[92, 240, 388].map(a => `<path d="M${a} 230v18"/>`).join('')}<path d="M92 234H388" stroke-dasharray="5 4"/></g>`;
    if (S(2)) s += [[86, 26], [228, 26], [250, 22], [368, 26]].map(([a, w]) => r(a, 246, w, 36, '#c9c7b9')).join('');
    if (S(3)) s += r(90, 238, 300, 8, '#d8d2c0');
    if (S(4)) s += r(90, 236.6, 300, 2.4, K);
    // zadní stěny interiéru
    const pat = S(30) ? bm : '#ddd3bd';
    if (S(10)) s += r(106, 172, 268, 66, pat);
    if (S(18)) s += p(`M106 156V${yS(106)}L240 ${yS(240)}L374 ${yS(374)}V156Z`, pat) + r(322, 155, 52, 18, pat);
    if (S(10)) s += sraf('M106 172H374V182H106Z', -.6, 5, .8);
    // rozestavěné zdivo přízemí
    const rad = Math.min(5, Math.max(0, krok - 5));
    if (rad) for (const [a, w] of [[92, 14], [236, 10], [374, 14]]) s += cihly(a, 236.6 - rad * 12.9, w, rad * 12.9);
    // bednění
    if (S(11) && !S(15)) { s += r(106, 172, 268, 3, '#dcb878'); for (let a = 118; a < 374; a += 22) if (a < 230 || a > 250) s += r(a, 175, 3, 62, '#c19654'); }
    // okna a dveře v zadní stěně
    if (S(21)) s += okno(118, 184, 30, 20, sv); if (S(22)) s += okno(200, 82, 26, 24, sv) + okno(286, 104, 24, 22, sv);
    if (S(23)) s += r(274, 188, 24, 49, '#f2ead2') + r(276, 190, 20, 47, '#5d7a66') + r(280, 195, 12, 14, sv ? '#f0d27a' : '#b9d3d6') + `<circle cx="292" cy="216" r="1.6" fill="#e3b04a"/>`;
    if (S(24)) s += r(115, 206, 36, 2.5, K) + r(197, 108, 32, 2.5, K) + r(283, 128, 30, 2.5, K);
    // podlahy
    if (S(27)) s += r(106, 229, 130, 7.6, '#ecd78a') + r(246, 229, 128, 7.6, '#ecd78a') + r(106, 226, 130, 3, '#b98a52') + r(246, 226, 128, 3, '#b98a52') + r(106, 156, 216, 6, '#b98a52');
    // rozvody
    if (S(31)) s += l('M166 236V172M166 162V132H128', '#4d7196', 2) + l('M170 236V172M170 162V136H128', '#b8473a', 2);
    // stropní deska s otvorem pro schodiště
    if (S(12)) s += r(92, 162, 230, 10, '#c9c7b9') + r(374, 162, 14, 10, '#c9c7b9');
    if (S(13)) s += cihly(92, 132, 14, 30) + cihly(374, 132, 14, 30);
    if (S(14)) s += r(92, 126, 14, 6, '#c9c7b9') + r(374, 126, 14, 6, '#c9c7b9');
    if (S(16)) s += r(252, 22, 14, 215, '#b9603f') + r(257, 22, 4, 215, '#7a3a26') + r(249, 18, 20, 5, '#a9b0ac');
    // příčka, schodiště
    if (S(26)) s += r(172, yS(172) + 1, 4, 156 - yS(172), '#cf8560');
    if (S(28)) { let d = 'M324 228'; for (let i = 0; i < 6; i++) d += `v-5.5h7`; d += 'H374v5H362L330 228Z'; s += p(d, '#a9aca2'); d = 'M366 195'; for (let i = 0; i < 6; i++) d += 'v-5.5h-7.3'; d += 'v5L360 195Z'; s += p(d, '#bfbfb2'); }
    if (S(29)) s += l('M322 156V136H300M300 156V136M311 156V136', K, 2) + l('M326 206L366 174', K, 2);
    // zařízení
    if (S(32)) s += p('M112 140h36v8q0 7-7 7h-22q-7 0-7-7z', '#f2ead2', `stroke="${K}" stroke-width="1.2"`) + l('M116 140v-12h6', '#8b8f8a', 2);
    if (S(33)) s += p('M154 143h14q0 7-6 8v5h-6v-5q-2-2-2-8z', '#f2ead2', `stroke="${K}" stroke-width="1.2"`) + r(166, 132, 4, 12, '#f2ead2', `stroke="${K}" stroke-width="1"`);
    if (S(34)) s += r(108, 209, 44, 17, '#5d7486') + r(106, 207, 48, 3, '#f2ead2') + l('M122 210v16M137 210v16', '#f2ead2', 1) + r(154, 180, 14, 46, '#e6dfca', `stroke="${K}" stroke-width="1"`) + l('M154 196h14', K, 1);
    if (S(35)) s += r(398, 224, 26, 22, '#e6dfca', `stroke="${K}" stroke-width="1.2"`) + `<circle cx="409" cy="235" r="8" fill="#c9c7b9" stroke="${K}"/><path class="vrtule" d="M409 228v14M402 235h14" stroke="${K}" stroke-width="2" style="transform-origin:409px 235px"/>` + r(302, 212, 18, 12, '#f2ead2', `stroke="${K}" stroke-width="1"`);
    if (ma('gauc') && S(27)) s += r(178, 206, 44, 10, '#d9693a', 'rx="4"') + r(174, 212, 52, 11, '#e08350', 'rx="4"') + r(178, 222, 3, 4, K) + r(219, 222, 3, 4, K);
    if (ma('tv') && S(27)) s += r(196, 180, 30, 18, K, 'rx="2"') + r(198, 182, 26, 14, '#8fb6c4', 'rx="1"');
    if (ma('postel') && S(27)) s += r(182, 144, 46, 8, '#6f8fa8', 'rx="3"') + r(182, 138, 12, 8, '#f2ead2', 'rx="3"') + r(180, 134, 3, 22, '#7c5236') + r(180, 151, 50, 3, '#7c5236');
    if (ma('kytka') && S(27)) s += r(306, 146, 0, 0, '#000') + p('M271 156l2-9h10l2 9z', '#b9603f') + p('M278 147q-10-4-9-14q8 2 9 12q-1-14 6-18q5 9-4 19q6-7 11-5q-1 8-13 7', '#7f9a55');
    // krov a střecha
    if (S(17)) s += r(94, 118, 10, 8, '#b98a52') + r(376, 118, 10, 8, '#b98a52') + r(235, 42, 10, 10, '#b98a52');
    if (S(18)) s += p(strecha(0, 8), S(20) ? '#ecd78a' : 'none') + (S(20) ? '' : `<path d="${strecha(0, 8)}" fill="#dcb878"/>${ink(strecha(0, 8), 1.6)}`);
    if (S(18)) for (let a = 84; a < 400; a += 22) if (Math.abs(a - 240) > 6) s += l(`M${a} ${yS(a)}V${yS(a) - 8}`, '#b98a52', 4);
    if (S(19)) s += p(strecha(9, 6), bk) + Array.from({length: 30}, (_, i) => 80 + i * 11).filter(a => Math.abs(a - 240) > 5).map(a => ink(`M${a} ${yS(a) - 9}v-6`, 1)).join('') + r(234, yS(240) - 19, 12, 6, bk, 'rx="3"');
    if (S(20)) s += l(`M106 ${yS(106) + 1}L240 ${yS(240) + 1}L374 ${yS(374) + 1}`, '#f2ead2', 2.5);
    if (S(16)) s += r(252, 22, 14, yS(259) - 36, '#b9603f') + r(249, 18, 20, 5, '#a9b0ac');
    if (ma('fve') && S(19)) for (const a of [286, 316, 346]) s += p(`M${a} ${yS(a) - 16}L${a + 25} ${yS(a + 25) - 16}v-4L${a} ${yS(a) - 20}Z`, '#46607f', 'stroke="#cdd9da" stroke-width="1"');
    // fasáda
    if (S(36)) s += r(84, 238, 8, 26, '#dfa3a0') + r(388, 238, 8, 26, '#dfa3a0');
    if (S(37)) s += r(84, 128, 8, 110, '#ecd78a') + r(388, 128, 8, 110, '#ecd78a');
    if (S(38)) s += r(77, 131, 8, 107, bf, `stroke="${K}" stroke-width=".6"`) + r(395, 131, 8, 107, bf, `stroke="${K}" stroke-width=".6"`);
    if (S(39)) s += l(`M74 ${yS(74)}L78 142V244M406 ${yS(74)}L402 142V222`, K, 4) + l(`M74 ${yS(74)}L78 142V244M406 ${yS(74)}L402 142V222`, '#a9b0ac', 2) + sh(kr(72, yS(74) - 2, 4.5), '#a9b0ac', 1.4) + sh(kr(408, yS(74) - 2, 4.5), '#a9b0ac', 1.4);
    if (S(40)) s += r(18, 206, 6, 42, '#7c5236') + sh('M6 214C-6 210 -4 192 4 190C2 176 20 170 28 178C40 176 48 188 42 196C50 206 40 218 30 214C22 220 12 220 6 214Z', '#8fa35a') + sraf('M44 196C50 206 40 218 30 214C22 220 12 220 6 214C22 214 36 208 44 196Z', .7, 3.5, .8);
    // finále
    if (S(41)) for (let a = 420; a < 480; a += 10) s += r(a, 226, 6, 22, '#f2ead2', `stroke="${K}" stroke-width=".8"`);
    if (S(42)) for (let a = 40; a < 80; a += 13) s += r(a, 245, 11, 4, '#c9c7b9');
    if (S(44)) s += r(300, 192, 14, 9, '#b8473a', 'rx="1.5"') + `<text x="307" y="199" font-size="7" font-weight="700" fill="#f2ead2" text-anchor="middle">27</text>`;
    if (ma('strom')) s += `<g transform="translate(436 248)">${sh('M-3 0h6v-8h-6z', '#7c5236', 1.3)}${['M-19 -7L0 -34L19 -7Z', 'M-15 -22L0 -48L15 -22Z', 'M-10 -38L0 -60L10 -38Z'].map(d => sh(d, '#7f9a55', 1.6)).join('')}<g class="blik"><circle cx="-8" cy="-13" r="2.4" fill="#e9b93c"/><circle cx="7" cy="-18" r="2.4" fill="#d9693a"/><circle cx="-4" cy="-29" r="2.4" fill="#8fb6c4"/><circle cx="4" cy="-40" r="2.4" fill="#e9b93c"/></g><path d="M0-68l2.4 5 5.4.6-4 3.8 1 5.4L0-55.800l-4.8 2.6 1-5.4-4-3.8 5.4-.600z" fill="#e9b93c"/></g>`;
    if (ma('gril')) s += `<g transform="translate(58 248)"><path d="M-9-16L-12 0M9-16L12 0M0-14V-2" stroke="${K}" stroke-width="2"/>${sh('M-13 -24H13Q13 -14 0 -14T-13 -24Z', '#b8473a', 1.6)}<path d="M-13-25h26" stroke="${K}" stroke-width="2"/><path class="kour" d="M-3-29q-4-5 0-9t0-9M5-29q-4-5 0-9" stroke="#f2ead2" stroke-width="2" fill="none"/></g>`;
    if (ma('virivka') && S(40)) s += r(424, 228, 50, 20, '#7c5236', 'rx="3"') + r(427, 226, 44, 6, '#a9cfd0', 'rx="3"') + `<g class="kour" fill="none" stroke="#f2ead2" stroke-width="2"><path d="M438 222q-4-5 0-9M450 222q-4-5 0-9M461 222q-4-5 0-9"/></g>`;
    if (S(45)) s += l('M80 150L240 100L400 150', '#d9693a', 0) + `<g transform="translate(240 -4)"><path d="M0 30V-14" stroke="${K}" stroke-width="2"/><g class="vlajka">${sh('M1 -14H42L35 -7L42 0H1Z', '#d9693a', 1.6)}<text x="4" y="-4" font-size="7.500" font-weight="700" fill="#f7efda">HOTOVO</text></g></g>`;
    // vady z reklamací: praskliny a vykřičníky
    const mista = {m1: [140, 262], m2: [99, 200], m3: [200, 167], m4: [150, 92], m5: [133, 194], m6: [345, 196], m7: [140, 146], m8: [392, 178], finale: [440, 236]};
    for (const f of x.vady || []) { const i = Object.keys(mista).indexOf(f), m = krok > i * 5 ? mista[f] : i >= 0 ? [270 + i * 14, 240] : null; if (m) s += `<g class="vada" transform="translate(${m[0]} ${m[1]})"><path d="M-14-6l7 5-3 6 9 1-2 7 12 3" stroke="${K}" stroke-width="2" fill="none"/><g class="pulz"><circle r="10" fill="#c8412e" stroke="#1d1a18" stroke-width="2"/><path d="M0-5.500V1.500M0 4.500v1" stroke="#f2ead2" stroke-width="3" stroke-linecap="round"/></g></g>`; }
    return s;
  };
})();
