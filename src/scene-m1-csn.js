/* Scéna místnosti 1 ve výkresovém zobrazení podle ČSN 01 3420: čáry tenká : tlustá : velmi tlustá = 1 : 2 : 4 (čl. 3.3),
   kolmé písmo velké abecedy (3.4.2), délkové kóty v mm s hraničními úsečkami 45° (3.5.1), výškové kóty v m na tři desetinná místa
   nad praporkem kótovací značky (3.5.3 d), obrys výkopu velmi tlustou čarou (6.2.5).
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
  const sw = (x, y, f, t) => `${area(x, y, 46, 22, f, TEN)}${txt(x + 56, y + 16, t)}`;
  const hydroL = (x, y, w) => area(x, y, w, 5, 'hydro', 0);
  // svislá vrstva: šrafa otočená o 90°, aby značka sledovala směr vrstvy
  const areaV = (x, y, w, h, f) => `<g transform="translate(${x + w} ${y}) rotate(90)">${area(0, 0, h, w, f)}</g>`;

  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez A–A základem rodinného domu">
  <rect width="1200" height="720" fill="${P}"/>

  <!-- terén (rostlá zemina): značka jen u obrysu výkopu, pod pasem a pod štěrkopískem -->
  ${poly([[0, 262], [110, 262], [240, 360], [502, 360], [502, 350], [1200, 350], [1200, 372], [524, 372], [524, 382], [232, 382], [102, 284], [0, 284]], 'teren', 0)}
  <!-- zásyp výkopu -->
  ${poly([[110, 262], [347, 262], [347, 360], [240, 360]], 'zasyp', 0)}
  <!-- zhutněný štěrkopísek pod podlahou: dno nad základovou spárou (vada 4: jedna vrstva 430 mm) -->
  ${area(502, 264, 698, 86, 'kamenivo', OBR)}
  <!-- základový pas z prostého betonu -->
  ${area(372, 264, 130, 96, 'beton')}
  <!-- podkladní beton přes pas -->
  ${area(372, 234, 828, 30, 'beton')}
  <!-- vodorovná hydroizolace na podkladním betonu, souvislá i pod zdivem -->
  ${hydroL(372, 229, 828)}
  <!-- podlaha: tepelná izolace, roznášecí beton, dřevo -->
  ${area(460, 200, 740, 29, 'vata', OBR)}
  ${area(460, 176, 740, 24, 'beton', OBR)}
  ${area(460, 170, 740, 6, 'drevo', OBR)}
  <!-- zdivo s lomovou čarou -->
  ${area(372, 40, 88, 189, 'zdivo')}
  <rect x="367" y="22" width="98" height="20" fill="${P}"/>
  <path d="M360 40h34l5 -9l8 18l5 -9h52" fill="none" stroke="${K}" stroke-width="${TEN}"/>
  <!-- svislá hydroizolace vytažená na stěnu, končí jen 180 mm nad terénem (vada 2) -->
  <svg x="367" y="226" width="5" height="8" overflow="visible"><rect x="0" y="0" width="5" height="8" fill="${K}"/></svg>
  <g transform="translate(367 226) rotate(-90)">${hydroL(0, 0, 36)}</g>
  <!-- tepelná izolace XPS (perimetr) na pasu, podkladním betonu a soklu -->
  ${areaV(347, 172, 20, 57, 'vata')}${areaV(347, 229, 25, 131, 'vata')}

  <!-- obrys výkopu a upravený terén -->
  <path d="M0 262H110L240 360H502V350H1200" fill="none" stroke="${K}" stroke-width="${VTL}"/>
  ${ln(0, 262, 347, 262, VTL)}
  ${ln(372, 40, 372, 172, VTL)}${ln(460, 40, 460, 170, VTL)}${ln(460, 170, 1200, 170, VTL)}
  ${txt(120, 256, 'upravený terén')}

  <!-- nezámrzná hloubka -->
  ${ln(0, 502, 760, 502, TEN, 'stroke-dasharray="24 4 2 4 2 4"')}
  ${txt(16, 494, 'nezámrzná hloubka – lokalita Vysočina, jílovitá zemina')}

  <!-- výškové kóty a délková kóta hloubky založení -->
  ${vyska(1120, 170, '0,000', true)}
  ${vyska(40, 262, '−0,460')}
  ${vyska(560, 360, '−0,950')}
  ${kotaV(300, 262, 360, '490')}

  <!-- popisy -->
  ${popis(330, 80, 'keramické zdivo tl. 440 mm', 410, 120, true)}
  ${popis(330, 150, 'konec svislé hydroizolace', 368, 192, true)}
  ${popis(330, 214, 'XPS tl. 100 mm', 357, 280, true)}
  ${popis(60, 318, 'zásyp výkopu', 170, 300)}
  ${popis(560, 62, 'dřevěná podlaha, roznášecí beton tl. 120 mm', 600, 182)}
  ${popis(620, 92, 'tepelná izolace podlahy EPS tl. 150 mm', 680, 214)}
  ${popis(680, 122, 'hydroizolace: asfaltový pás typu R', 760, 231)}
  ${popis(740, 152, 'podkladní beton tl. 150 mm', 840, 250)}
  ${popis(1190, 318, 'štěrkopísek zhutněný v jedné vrstvě 430 mm', 1000, 300, true)}
  ${popis(600, 430, 'základový pas, prostý beton', 440, 320)}
  ${txt(860, 40, 'obytná místnost', 'class="csn nad" text-anchor="middle"')}
  ${txt(40, 40, 'exteriér', 'class="csn nad"')}

  <!-- legenda hmot podle ČSN 01 3406 -->
  <rect x="40" y="540" width="560" height="150" fill="${P}" stroke="${K}" stroke-width="1.2"/>
  ${txt(56, 564, 'legenda hmot (ČSN 01 3406)', 'class="csn nad"')}
  ${sw(56, 578, 'teren', 'terén')}${sw(56, 606, 'zasyp', 'zásyp')}${sw(56, 634, 'kamenivo', 'štěrkopísek')}${sw(56, 662, 'beton', 'beton')}
  ${sw(320, 578, 'zdivo', 'zdivo')}${sw(320, 606, 'vata', 'tepelná izolace')}${sw(320, 634, 'drevo', 'dřevo')}
  ${area(320, 670, 46, 5, 'hydro', 0)}${txt(376, 678, 'izolace proti vodě')}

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
