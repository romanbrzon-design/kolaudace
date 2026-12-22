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
  krytina: ['#b5452c', '#4b5563', '#7a4a2b', '#2f6b57'],
  fasada: ['#f2b632', '#ffffff', '#e8794a', '#7fb7a5', '#5f8fc4'],
  malba: ['#fff3d6', '#d9ecf7', '#f8d9cf', '#dcecc8', '#e6dcf2']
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
  const K = '#22303c';
  const r = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
  const p = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
  const l = (d, s, w = 2, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" ${o}/>`;
  // sklon střechy: osa hřebene x=240, spodní líc krokve
  const yS = x => 122 - (141 - Math.abs(240 - x)) * 0.577;
  const cihly = (x, y, w, h) => { let s = r(x, y, w, h, '#d9713f'); const n = Math.max(1, Math.round(h / 6.6));
    for (let i = 0; i < n; i++) { const yy = y + i * h / n; s += r(x, yy, w, 1, '#f3d9c4'); s += r(x + (i % 2 ? w * .3 : w * .62), yy, 1, h / n, '#f3d9c4'); } return s; };
  const okno = (x, y, w, h, sv) => r(x - 2, y - 2, w + 4, h + 4, '#fff') + r(x, y, w, h, sv ? '#ffe28a' : '#9fd4ee') + r(x + w / 2 - 1, y, 2, h, '#fff') + (sv ? '' : l(`M${x + 3} ${y + h - 5}L${x + w / 2 - 4} ${y + 4}`, '#d9f1fb', 2));
  const strecha = (dol, tl) => { // pás střechy: dol = odsazení nad spodní líc, tl = tloušťka
    const a = 74, b = 406; const y = x => yS(x) - dol;
    return `M${a} ${y(a)}L240 ${y(240)}L${b} ${y(b)}L${b} ${y(b) - tl}L240 ${y(240) - tl}L${a} ${y(a) - tl}Z`; };

  return function (krok, v = {}, x = {}) {
    const S = n => krok >= n, bk = BARVY_DOMU.krytina[v.krytina | 0] || BARVY_DOMU.krytina[0], bf = BARVY_DOMU.fasada[v.fasada | 0] || BARVY_DOMU.fasada[0], bm = BARVY_DOMU.malba[v.malba | 0] || BARVY_DOMU.malba[0];
    const ma = id => (x.veci || []).includes(id), sv = S(43);
    let s = '';
    // obloha, kopce
    s += r(0, -24, 480, 280, '#8fd0f0') + `<circle cx="420" cy="14" r="20" fill="#ffe36b"/>`;
    s += `<g class="mrak" fill="#fff"><ellipse cx="70" cy="22" rx="30" ry="9"/><ellipse cx="88" cy="15" rx="18" ry="10"/><ellipse cx="340" cy="0" rx="26" ry="7"/></g>`;
    s += p('M0 246V190Q70 150 150 190T320 180T480 176V246Z', '#6fbf7d') + p('M0 246V214Q110 186 230 216T480 204V246Z', '#58ab6b');
    // jeřáb, dokud není zkolaudováno
    if (S(1) && !S(45)) s += `<g stroke="#f2a100" stroke-width="3" fill="none"><path d="M452 246V-10M440 246V-10M440 -10H472M452 -10L300 -10M440 -20L452 -10"/><path d="M440 236L452 218L440 200L452 182L440 164L452 146L440 128L452 110L440 92L452 74L440 56L452 38L440 20L452 2" stroke-width="1.5"/></g><g class="hak"><path d="M330 -10V26" stroke="${K}" stroke-width="1.5"/><path d="M326 26h8v5h-8z" fill="${K}"/></g>${r(462, -14, 14, 14, '#7b8794')}`;
    // zemina
    s += r(0, 246, 480, 70, '#9a6b43') + r(0, 246, 480, 6, S(40) ? '#4aa24f' : '#7d9a4b');
    for (let i = 0; i < 26; i++) s += `<circle cx="${(i * 73) % 480}" cy="${262 + (i * 29) % 44}" r="${1.5 + i % 3}" fill="#7f5534"/>`;
    // výkop
    if (S(1) && !S(5)) s += p('M74 246L80 282H124L130 246ZM222 246L226 282H282L286 246ZM350 246L356 282H400L406 246Z', '#8fd0f0') + p('M74 246L80 282H124L130 246ZM222 246L226 282H282L286 246ZM350 246L356 282H400L406 246Z', '#5d3f27', 'opacity=".55"') + p('M8 246Q34 214 62 246Z', '#8a5c37');
    if (!S(1)) s += `<g stroke="#e8562a" stroke-width="2">${[92, 240, 388].map(a => `<path d="M${a} 230v18"/>`).join('')}<path d="M92 234H388" stroke-dasharray="5 4"/></g>`;
    if (S(2)) s += [[86, 26], [228, 26], [250, 22], [368, 26]].map(([a, w]) => r(a, 246, w, 36, '#b9bec2')).join('');
    if (S(3)) s += r(90, 238, 300, 8, '#cdd1d4');
    if (S(4)) s += r(90, 236.6, 300, 2.4, K);
    // zadní stěny interiéru
    const pat = S(30) ? bm : '#ddd5c8';
    if (S(10)) s += r(106, 172, 268, 66, pat);
    if (S(18)) s += p(`M106 156V${yS(106)}L240 ${yS(240)}L374 ${yS(374)}V156Z`, pat) + r(322, 155, 52, 18, pat);
    // rozestavěné zdivo přízemí
    const rad = Math.min(5, Math.max(0, krok - 5));
    if (rad) for (const [a, w] of [[92, 14], [236, 10], [374, 14]]) s += cihly(a, 236.6 - rad * 12.9, w, rad * 12.9);
    // bednění
    if (S(11) && !S(15)) { s += r(106, 172, 268, 3, '#e0b46b'); for (let a = 118; a < 374; a += 22) if (a < 230 || a > 250) s += r(a, 175, 3, 62, '#c98d3c'); }
    // okna a dveře v zadní stěně
    if (S(21)) s += okno(118, 184, 30, 20, sv); if (S(22)) s += okno(200, 82, 26, 24, sv) + okno(286, 104, 24, 22, sv);
    if (S(23)) s += r(274, 188, 24, 49, '#fff') + r(276, 190, 20, 47, '#2f6b57') + r(280, 195, 12, 14, sv ? '#ffe28a' : '#9fd4ee') + `<circle cx="292" cy="216" r="1.6" fill="#f2b632"/>`;
    if (S(24)) s += r(115, 206, 36, 2.5, K) + r(197, 108, 32, 2.5, K) + r(283, 128, 30, 2.5, K);
    // podlahy
    if (S(27)) s += r(106, 229, 130, 7.6, '#f4df7a') + r(246, 229, 128, 7.6, '#f4df7a') + r(106, 226, 130, 3, '#b0793f') + r(246, 226, 128, 3, '#b0793f') + r(106, 156, 216, 6, '#b0793f');
    // rozvody
    if (S(31)) s += l('M166 236V172M166 162V132H128', '#2f7fd0', 2) + l('M170 236V172M170 162V136H128', '#e04a3a', 2);
    // stropní deska s otvorem pro schodiště
    if (S(12)) s += r(92, 162, 230, 10, '#b9bec2') + r(374, 162, 14, 10, '#b9bec2');
    if (S(13)) s += cihly(92, 132, 14, 30) + cihly(374, 132, 14, 30);
    if (S(14)) s += r(92, 126, 14, 6, '#b9bec2') + r(374, 126, 14, 6, '#b9bec2');
    if (S(16)) s += r(252, 22, 14, 215, '#c4532f') + r(257, 22, 4, 215, '#8b3a20') + r(249, 18, 20, 5, '#9aa3aa');
    // příčka, schodiště
    if (S(26)) s += r(172, yS(172) + 1, 4, 156 - yS(172), '#d9713f');
    if (S(28)) { let d = 'M324 228'; for (let i = 0; i < 6; i++) d += `v-5.5h7`; d += 'H374v5H362L330 228Z'; s += p(d, '#8b98a3'); d = 'M366 195'; for (let i = 0; i < 6; i++) d += 'v-5.5h-7.3'; d += 'v5L360 195Z'; s += p(d, '#a9b4bd'); }
    if (S(29)) s += l('M322 156V136H300M300 156V136M311 156V136', K, 2) + l('M326 206L366 174', K, 2);
    // zařízení
    if (S(32)) s += p('M112 140h36v8q0 7-7 7h-22q-7 0-7-7z', '#fff', `stroke="${K}" stroke-width="1.2"`) + l('M116 140v-12h6', '#7b8794', 2);
    if (S(33)) s += p('M154 143h14q0 7-6 8v5h-6v-5q-2-2-2-8z', '#fff', `stroke="${K}" stroke-width="1.2"`) + r(166, 132, 4, 12, '#fff', `stroke="${K}" stroke-width="1"`);
    if (S(34)) s += r(108, 209, 44, 17, '#3d6f8f') + r(106, 207, 48, 3, '#f6efe2') + l('M122 210v16M137 210v16', '#fff', 1) + r(154, 180, 14, 46, '#e8edf0', `stroke="${K}" stroke-width="1"`) + l('M154 196h14', K, 1);
    if (S(35)) s += r(398, 224, 26, 22, '#eef2f4', `stroke="${K}" stroke-width="1.2"`) + `<circle cx="409" cy="235" r="8" fill="#c7d0d6" stroke="${K}"/><path class="vrtule" d="M409 228v14M402 235h14" stroke="${K}" stroke-width="2" style="transform-origin:409px 235px"/>` + r(302, 212, 18, 12, '#fff', `stroke="${K}" stroke-width="1"`);
    if (ma('gauc') && S(27)) s += r(178, 206, 44, 10, '#e8562a', 'rx="4"') + r(174, 212, 52, 11, '#ff7a3d', 'rx="4"') + r(178, 222, 3, 4, K) + r(219, 222, 3, 4, K);
    if (ma('tv') && S(27)) s += r(196, 180, 30, 18, K, 'rx="2"') + r(198, 182, 26, 14, '#4fb4e8', 'rx="1"');
    if (ma('postel') && S(27)) s += r(182, 144, 46, 8, '#5f8fc4', 'rx="3"') + r(182, 138, 12, 8, '#fff', 'rx="3"') + r(180, 134, 3, 22, '#7a4a2b') + r(180, 151, 50, 3, '#7a4a2b');
    if (ma('kytka') && S(27)) s += r(306, 146, 0, 0, '#000') + p('M271 156l2-9h10l2 9z', '#c4532f') + p('M278 147q-10-4-9-14q8 2 9 12q-1-14 6-18q5 9-4 19q6-7 11-5q-1 8-13 7', '#2f8f4e');
    // krov a střecha
    if (S(17)) s += r(94, 118, 10, 8, '#a86a32') + r(376, 118, 10, 8, '#a86a32') + r(235, 42, 10, 10, '#a86a32');
    if (S(18)) s += p(strecha(0, 8), S(20) ? '#f4df7a' : 'none') + (S(20) ? '' : l(strecha(0, 8), '#a86a32', 2));
    if (S(18)) for (let a = 84; a < 400; a += 22) if (Math.abs(a - 240) > 6) s += l(`M${a} ${yS(a)}V${yS(a) - 8}`, '#a86a32', 4);
    if (S(19)) s += p(strecha(9, 6), bk) + r(234, yS(240) - 19, 12, 6, bk, 'rx="3"');
    if (S(20)) s += l(`M106 ${yS(106) + 1}L240 ${yS(240) + 1}L374 ${yS(374) + 1}`, '#fff', 2.5);
    if (S(16)) s += r(252, 22, 14, yS(259) - 36, '#c4532f') + r(249, 18, 20, 5, '#9aa3aa');
    if (ma('fve') && S(19)) for (const a of [286, 316, 346]) s += p(`M${a} ${yS(a) - 16}L${a + 25} ${yS(a + 25) - 16}v-4L${a} ${yS(a) - 20}Z`, '#1f3f7a', 'stroke="#bcd3f5" stroke-width="1"');
    // fasáda
    if (S(36)) s += r(84, 238, 8, 26, '#f3a6b8') + r(388, 238, 8, 26, '#f3a6b8');
    if (S(37)) s += r(84, 128, 8, 110, '#f4df7a') + r(388, 128, 8, 110, '#f4df7a');
    if (S(38)) s += r(77, 131, 8, 107, bf, `stroke="${K}" stroke-width=".6"`) + r(395, 131, 8, 107, bf, `stroke="${K}" stroke-width=".6"`);
    if (S(39)) s += `<circle cx="72" cy="${yS(74) - 2}" r="4.5" fill="#7b8794"/><circle cx="408" cy="${yS(74) - 2}" r="4.5" fill="#7b8794"/>` + l(`M74 ${yS(74)}L78 142V244M406 ${yS(74)}L402 142V222`, '#7b8794', 2.5);
    if (S(40)) s += r(18, 206, 6, 42, '#7a4a2b') + `<circle cx="21" cy="196" r="20" fill="#3f9a4c"/><circle cx="34" cy="206" r="13" fill="#55b05f"/>`;
    // finále
    if (S(41)) for (let a = 420; a < 480; a += 10) s += r(a, 226, 6, 22, '#f6efe2', `stroke="${K}" stroke-width=".8"`);
    if (S(42)) for (let a = 40; a < 80; a += 13) s += r(a, 245, 11, 4, '#c7d0d6');
    if (S(44)) s += r(300, 192, 14, 9, '#c0281e', 'rx="1.5"') + `<text x="307" y="199" font-size="7" font-weight="700" fill="#fff" text-anchor="middle">27</text>`;
    if (ma('strom')) s += `<g transform="translate(436 248)"><path d="M-3 0h6v-8h-6z" fill="#7a4a2b"/><path d="M-19-7L0-34L19-7ZM-15-22L0-48L15-22ZM-10-38L0-60L10-38Z" fill="#1f7a45"/><g class="blik"><circle cx="-8" cy="-13" r="2.4" fill="#ffd23c"/><circle cx="7" cy="-18" r="2.4" fill="#ff5a4a"/><circle cx="-4" cy="-29" r="2.4" fill="#5cc8ff"/><circle cx="4" cy="-40" r="2.4" fill="#ffd23c"/></g><path d="M0-68l2.4 5 5.4.6-4 3.8 1 5.4L0-55.800l-4.8 2.6 1-5.4-4-3.8 5.4-.600z" fill="#ffd23c"/></g>`;
    if (ma('gril')) s += `<g transform="translate(58 248)"><path d="M-9-16L-12 0M9-16L12 0M0-14V-2" stroke="${K}" stroke-width="2"/><path d="M-13-24h26q0 10-13 10t-13-10z" fill="#c0281e"/><path d="M-13-25h26" stroke="${K}" stroke-width="2"/><path class="kour" d="M-3-29q-4-5 0-9t0-9M5-29q-4-5 0-9" stroke="#fff" stroke-width="2" fill="none"/></g>`;
    if (ma('virivka') && S(40)) s += r(424, 228, 50, 20, '#7a4a2b', 'rx="3"') + r(427, 226, 44, 6, '#7fdcf2', 'rx="3"') + `<g class="kour" fill="none" stroke="#fff" stroke-width="2"><path d="M438 222q-4-5 0-9M450 222q-4-5 0-9M461 222q-4-5 0-9"/></g>`;
    if (S(45)) s += l('M80 150L240 100L400 150', '#e8562a', 0) + `<g transform="translate(240 -4)"><path d="M0 30V-14" stroke="${K}" stroke-width="2"/><path class="vlajka" d="M1-14h34l-7 7 7 7H1z" fill="#e8562a"/><text x="4" y="-4" font-size="7" font-weight="700" fill="#fff">HOTOVO</text></g>`;
    // vady z reklamací: praskliny a vykřičníky
    const mista = {m1: [140, 262], m2: [99, 200], m3: [200, 167], m4: [150, 92], m5: [133, 194], m6: [345, 196], m7: [140, 146], m8: [392, 178], finale: [440, 236]};
    for (const f of x.vady || []) { const i = Object.keys(mista).indexOf(f), m = krok > i * 5 ? mista[f] : i >= 0 ? [270 + i * 14, 240] : null; if (m) s += `<g class="vada" transform="translate(${m[0]} ${m[1]})"><path d="M-14-6l7 5-3 6 9 1-2 7 12 3" stroke="${K}" stroke-width="2" fill="none"/><g class="pulz"><circle r="10" fill="#e0301e" stroke="#fff" stroke-width="2.5"/><path d="M0-5.500V1.500M0 4.500v1" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>`; }
    return s;
  };
})();
