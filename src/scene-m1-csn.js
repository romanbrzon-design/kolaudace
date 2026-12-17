/* Scéna místnosti 1 ve výkresovém zobrazení podle ČSN 01 3420: čáry tenká : tlustá : velmi tlustá = 1 : 2 : 4 (čl. 3.3),
   kolmé písmo velké abecedy (3.4.2), délkové kóty v mm s hraničními úsečkami 45° (3.5.1), výškové kóty v m na tři desetinná místa
   nad praporkem kótovací značky (3.5.3 d), obrys výkopu velmi tlustou čarou (6.2.5), sklon za značkou trojúhelníku (3.5.2 d).
   Grafické značky a barvy hmot podle ČSN 01 3406 (2015) a Opravy 1 (2016). viewBox 1200 × 720, 200 px = 1 m. */
SCENES.m1csn = () => {
  const K = '#111', P = '#fffefb';
  const TEN = .9, OBR = 1.8, VTL = 3.6;      // tenká (šrafy, kóty, odkazy) : tlustá (obrysy a rozhraní v řezu) : velmi tlustá (výkop, styk se vzduchem)
  const CER = '13 3.5 2 3.5';               // čerchovaná čára prostého betonu
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const ln = (x1, y1, x2, y2, w = TEN, o = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${K}" stroke-width="${w}" ${o}/>`;
  const diag = (step, styles, lw = TEN) => (w, h) => { let s = '', i = 0; for (let x = -h; x < w; x += step, i++) { const st = styles[i % styles.length]; if (st === null) continue; s += `<line x1="${x}" y1="${h}" x2="${x + h}" y2="0" stroke="${K}" stroke-width="${lw}" ${st ? `stroke-dasharray="${st}"` : ''}/>`; } return s; };
  /* Grafické značky hmot podle ČSN 01 3406 (2015) + Opr. 1 (2016), tabulka 1 */
  const F = {
    zdivo: diag(12, ['']),                                   // zdivo: šikmé čáry
    beton: diag(11, ['', CER]),                              // beton nevyztužený: šikmé čáry střídavě plné a čerchované
    teren: diag(6, ['']),                                    // terén (rostlá zemina): šikmé čáry, kreslí se jen u obrysu
    zasyp: (w, h) => { const R = rnd(11); let s = ''; for (let y = 6; y < h; y += 11) for (let x = (y % 22 ? 4 : 10); x < w; x += 13) { const a = R() * Math.PI, l = 3.2 + R() * 1.6, cx = x + R() * 4, cy = y + R() * 3; s += `<line x1="${(cx - l * Math.cos(a)).toFixed(1)}" y1="${(cy - l * Math.sin(a)).toFixed(1)}" x2="${(cx + l * Math.cos(a)).toFixed(1)}" y2="${(cy + l * Math.sin(a)).toFixed(1)}" stroke="${K}" stroke-width=".8"/>`; } return s; },   // zásypy a násypy: krátké čárky
    kamenivo: (w, h) => { const R = rnd(5); let s = ''; for (let y = 8; y < h + 6; y += 14) for (let x = (y % 28 ? 6 : 14); x < w; x += 16) { const cx = x + R() * 5, cy = y + R() * 4; s += R() < .5 ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.9" fill="none" stroke="${K}" stroke-width=".8"/>` : `<path d="M${cx.toFixed(1)} ${(cy - 2.2).toFixed(1)}l2.2 3.8h-4.4z" fill="none" stroke="${K}" stroke-width=".8"/>`; } return s; },   // kamenivo (štěrky, písky): odvozené označení zemin
    vata: (w, h) => { const p = Math.max(14, h * .62), f = v => v.toFixed(1); let d = ''; for (let x = p / 2; x < w + p; x += p) { const a = x - p * .42, b = x + p * .42, ai = x - p * .16, bi = x + p * .16; d += `M${f(a)} 4C${f(a - 2)} ${f(h * .32)} ${f(ai)} ${f(h * .34)} ${f(ai)} ${f(h / 2)}C${f(ai)} ${f(h * .66)} ${f(a - 2)} ${f(h * .68)} ${f(a)} ${f(h - 4)}Q${f(x)} ${f(h + 1)} ${f(b)} ${f(h - 4)}C${f(b + 2)} ${f(h * .68)} ${f(bi)} ${f(h * .66)} ${f(bi)} ${f(h / 2)}C${f(bi)} ${f(h * .34)} ${f(b + 2)} ${f(h * .32)} ${f(b)} 4Q${f(x)} -1 ${f(a)} 4Z`; } return `<path d="${d}" fill="none" stroke="${K}" stroke-width=".9"/>`; },   // izolace tepelná: svislé „kosti“
    hydro: (w, h) => { let s = `<line x1="0" y1=".5" x2="${w}" y2=".5" stroke="${K}" stroke-width=".8"/><line x1="0" y1="${h - .5}" x2="${w}" y2="${h - .5}" stroke="${K}" stroke-width=".8"/>`; for (let x = 4; x < w; x += 24) s += `<rect x="${x}" y="0" width="12" height="${h}" fill="${K}"/>`; return s; },   // izolace proti vodě: dvojitá čára s plnými obdélníčky
    drevo: (w, h) => { let d = `M0 ${h}`; for (let x = 0; x < w; x += h * 1.4) d += `L${x + h * .7} 0L${x + h * 1.4} ${h}`; return `<path d="${d}" fill="none" stroke="${K}" stroke-width=".8"/>`; },   // dřevo
    nic: () => ''
  };
  /* Barevné označení podle tabulky (RAL), použije se jen u kolorovaného výkresu: GAME.barvy = true */
  const RAL = {teren: '#a6aaa3', zasyp: '#b5b8b1', kamenivo: '#b5b8b1', beton: '#903373', zdivo: '#cc0605', drevo: '#7e4b26', vata: '#ff9b00', hydro: '#ff9b00'};
  const barvy = typeof GAME !== 'undefined' && GAME.barvy;
  const pod = f => barvy && RAL[f] ? `<rect width="100%" height="100%" fill="${RAL[f]}" opacity="${f === 'zdivo' || f === 'beton' ? .22 : .3}"/>` : '';

  // výplň plochy: vnořené svg ořízne šrafu na obdélník
  const area = (x, y, w, h, f, obrys = OBR) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden"><rect width="${w}" height="${h}" fill="${P}"/>${pod(f)}${F[f](w, h)}</svg>${obrys ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="${obrys}"/>` : ''}`;
  // výplň obecného mnohoúhelníku (přes clipPath)
  let clipN = 0;
  const poly = (pts, f, obrys = OBR) => { const id = `csnc${clipN++}`, d = `M${pts.map(p => p.join(' ')).join('L')}Z`, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${P}"/><g transform="translate(${x0} ${y0})"><svg width="${w}" height="${h}" overflow="visible">${pod(f)}</svg>${F[f](w, h)}</g></g>${obrys ? `<path d="${d}" fill="none" stroke="${K}" stroke-width="${obrys}" stroke-linejoin="miter"/>` : ''}`; };
  const txt = (x, y, s, o = '') => `<text x="${x}" y="${y}" class="csn" ${o}>${s.toLocaleUpperCase('cs').replace(/ MM\b/g, ' mm').replace(/ TL\. /g, ' TL. ')}</text>`;
  // popis s odkazovou čarou: text nad vodorovnou poličkou, tečka na materiálu
  const popis = (tx, ty, s, bx, by, doleva = false) => { const w = s.length * 8.4 + 10, x1 = doleva ? tx - w : tx;
    return `${ln(bx, by, doleva ? tx : tx, ty)}${ln(x1, ty, x1 + w, ty)}<circle cx="${bx}" cy="${by}" r="2.8" fill="${K}"/>${txt(x1 + 4, ty - 5, s)}`; };
  // výšková kóta: trojúhelník na úrovni + hodnota
  const vyska = (x, y, s, vlevo = false) => { const w = s.length * 8.6 + 12, x2 = vlevo ? x - w : x + w;
    return `<path d="M${x - 7} ${y - 7}L${x} ${y}L${x + 7} ${y - 7}" fill="none" stroke="${K}" stroke-width="${TEN}"/>${ln(x, y, x, y - 30)}${ln(x, y - 30, x2, y - 30)}${txt(vlevo ? x2 + 4 : x + 5, y - 35, s, 'class="csn kota"')}`; };
  // délková kóta se šikmými značkami
  const kotaV = (x, a, b, s) => ln(x, a - 8, x, b + 8) + [a, b].map(y => ln(x - 12, y, x + 12, y) + ln(x - 5, y + 5, x + 5, y - 5, 1.8)).join('') + `<text x="${x - 6}" y="${(a + b) / 2}" class="csn kota" transform="rotate(-90 ${x - 6} ${(a + b) / 2})" text-anchor="middle">${s}</text>`;
  const kameny = [[240, 300, 16, 10, 20], [285, 322, 20, 13, -15], [318, 300, 14, 9, 30], [322, 345, 17, 11, 10], [262, 340, 13, 9, -30], [205, 330, 12, 8, 15], [300, 275, 11, 7, -10], [228, 282, 10, 7, 25]]
    .map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="${P}" stroke="${K}" stroke-width="1.4"/>`).join('');

  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez 1–1 základem rodinného domu">
  <rect width="1200" height="720" fill="${P}"/>

  <!-- rostlá zemina: značka podél obrysu výkopu a pod základy -->
  ${poly([[0, 262], [80, 262], [230, 380], [340, 380], [340, 360], [540, 360], [540, 380], [1200, 380], [1200, 400], [218, 400], [76, 284], [0, 284]], 'teren', 0)}
  <path d="M0 262H80L230 380H340V360M540 360V380H1200" fill="none" stroke="${K}" stroke-width="${VTL}"/>

  <!-- zásyp výkopu s kameny (vada 4) -->
  ${poly([[80, 262], [387, 262], [387, 277], [340, 277], [340, 350], [262, 350], [262, 380], [230, 380]], 'zasyp', 0)}
  ${kameny}
  <!-- drenáž v obsypu ze štěrku -->
  ${area(262, 350, 78, 30, 'kamenivo', TEN)}
  <circle cx="300" cy="366" r="11" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>
  ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${300 + 6.5 * Math.cos(a * Math.PI / 180)}" cy="${366 + 6.5 * Math.sin(a * Math.PI / 180)}" r="1.4" fill="${K}"/>`).join('')}

  <!-- štěrkopísek pod podlahou -->
  ${area(540, 280, 660, 100, 'kamenivo', 0)}
  <!-- základový pas z prostého betonu -->
  ${area(340, 280, 200, 80, 'beton')}
  <!-- podkladní beton, hydroizolace, podlaha -->
  ${area(478, 231, 722, 49, 'beton')}
  ${area(478, 226, 722, 5, 'hydro', 1.2)}
  ${area(478, 186, 722, 40, 'vata', 1.4)}
  ${area(478, 176, 722, 10, 'beton', 1.4)}
  ${area(478, 170, 722, 6, 'drevo', 1.4)}

  <!-- zdivo s lomovou čarou -->
  ${area(390, 40, 88, 240, 'zdivo')}
  <rect x="385" y="22" width="98" height="20" fill="${P}"/>
  <path d="M378 40h34l5 -9l8 18l5 -9h52" fill="none" stroke="${K}" stroke-width="${TEN}"/>

  <!-- svislá hydroizolace: končí v terénu (vada 2), ostrý kout (vada 3), bez ochrany (vada 4) -->
  <path d="M387 262V277H337V362" fill="none" stroke="${K}" stroke-width="5" stroke-dasharray="14 6" stroke-linejoin="miter"/>
  ${area(388, 275, 90, 5, 'hydro', 1.2)}

  <!-- upravený terén -->
  ${ln(0, 262, 387, 262, VTL)}
  <!-- styk se vzduchem: velmi tlustá čára -->
  ${ln(390, 42, 390, 262, VTL)}${ln(478, 42, 478, 170, VTL)}${ln(478, 170, 1200, 170, VTL)}
  ${txt(120, 256, 'upravený terén')}

  <!-- nezámrzná hloubka -->
  ${ln(0, 440, 760, 440, TEN, 'stroke-dasharray="24 4 2 4 2 4"')}
  ${txt(16, 432, 'nezámrzná hloubka – lokalita Vysočina, jílovitá zemina')}

  <!-- výškové kóty -->
  ${vyska(1120, 170, '0,000', true)}
  ${vyska(40, 262, '−0,460')}
  ${vyska(660, 360, '−0,950')}
  ${kotaV(590, 262, 360, '490')}
  ${ln(560, 262, 602, 262, TEN)}${ln(545, 360, 602, 360, TEN)}

  <!-- popisy -->
  ${popis(520, 70, 'keramické zdivo tl. 440 mm', 440, 120)}
  ${popis(600, 140, 'dřevěná podlaha, roznášecí beton, tepelná izolace', 700, 200)}
  ${popis(880, 300, 'podkladní beton, asfaltové pásy typu S', 860, 252)}
  ${popis(1180, 356, 'zhutněný štěrkopísek', 1080, 330, true)}
  ${popis(700, 418, 'základový pas, prostý beton', 500, 340)}
  ${popis(250, 196, 'konec svislé hydroizolace', 387, 262, true)}
  ${popis(60, 490, 'drenáž DN 100 v obsypu', 300, 372)}
  ${popis(30, 345, 'zásyp výkopu', 170, 300)}
  ${txt(840, 100, 'OBYTNÁ MÍSTNOST', 'class="csn nad" text-anchor="middle"')}
  ${txt(40, 120, 'EXTERIÉR', 'class="csn nad"')}

  <!-- pohled A: podélný řez drenáží (vada 5) -->
  <rect x="40" y="540" width="520" height="150" fill="${P}" stroke="${K}" stroke-width="1.2"/>
  ${txt(56, 566, 'řez B–B drenáží (1:20)', 'class="csn nad"')}
  ${area(70, 614, 410, 40, 'kamenivo', 0)}
  <rect x="70" y="626" width="410" height="16" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>
  ${ln(60, 634, 492, 634, .9, 'stroke-dasharray="24 5 3 5"')}
  ${area(480, 590, 50, 86, 'beton')}
  <rect x="490" y="600" width="30" height="76" fill="${P}" stroke="${K}" stroke-width="1.4"/>
  ${txt(505, 584, 'šachtice', 'text-anchor="middle"')}
  <path d="M222 604h26v-8z" fill="none" stroke="${K}" stroke-width="${TEN}"/>
  ${txt(254, 604, '0,0 %', 'class="csn kota"')}
  ${txt(72, 678, 'roh domu')}

  <!-- popisové pole -->
  <g>
    <rect x="800" y="560" width="370" height="130" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>
    ${ln(800, 596, 1170, 596)}${ln(800, 636, 1170, 636)}${ln(800, 663, 1170, 663)}${ln(1060, 636, 1060, 690)}
    ${txt(812, 585, 'RD „Kolaudace“ · kontrola TDI', 'class="csn nad"')}
    ${txt(812, 622, 'Fáze 1: Základy a hydroizolace')}
    ${txt(812, 655, 'Řez A–A')}${txt(1070, 655, 'M 1:20')}
    ${txt(812, 682, 'kóty v mm, výšky v m')}${txt(1070, 682, 'formát A4')}
  </g>
</svg>`;
};
