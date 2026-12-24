/* Společné kreslicí pomůcky pro výkresy podle ČSN 01 3420 (čáry, písmo, kóty) a ČSN 01 3406 (značky a barvy hmot).
   Každá scéna zavolá CSN() a dostane sadu funkcí; viewBox 1200 × 720. */
const CSN = () => {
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
  // vodorovná délková kóta
  const kotaH = (y, a, b, s, nad = true) => ln(a - 8, y, b + 8, y) + [a, b].map(x => ln(x, y - 12, x, y + 12) + ln(x - 5, y + 5, x + 5, y - 5, 1.8)).join('') + `<text x="${(a + b) / 2}" y="${nad ? y - 6 : y + 16}" class="csn kota" text-anchor="middle">${s}</text>`;
  // popisové pole vpravo dole
  const ramec = (faze, obsah, meritko, stavba = 'RD „Kolaudace“') => `<g><rect x="800" y="560" width="370" height="130" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>${ln(800, 596, 1170, 596)}${ln(800, 636, 1170, 636)}${ln(800, 663, 1170, 663)}${ln(1060, 636, 1060, 690)}${txt(812, 585, `${stavba} · kontrola TDI`, 'class="csn nad"')}${txt(812, 622, faze)}${txt(812, 655, obsah)}${txt(1070, 655, meritko)}${txt(812, 682, 'kóty v mm')}${txt(1070, 682, 'formát A4')}</g>`;
  // legenda hmot vlevo dole: položky [značka, text]; značka 'hydro' kreslí čáru izolace, 'malta' šedou plochu
  const legenda = (pol, x = 40, y = 575, w = 560) => { const rad = Math.ceil(pol.length / 2); let o = `<rect x="${x}" y="${y}" width="${w}" height="${36 + rad * 28}" fill="${P}" stroke="${K}" stroke-width="1.2"/>${txt(x + 16, y + 24, 'legenda hmot (ČSN 01 3406)', 'class="csn nad"')}`;
    pol.forEach(([f, t], i) => { const sx = x + 16 + (i < rad ? 0 : 290), sy = y + 36 + (i % rad) * 28;
      o += f === 'hydro' ? `${area(sx, sy + 8, 46, 5, 'hydro', 0)}${txt(sx + 56, sy + 16, t)}` : f === 'malta' ? `<rect x="${sx}" y="${sy}" width="46" height="22" fill="#9a9a94" stroke="${K}" stroke-width="${TEN}"/>${txt(sx + 56, sy + 16, t)}` : sw(sx, sy, f, t); });
    return o; };
  return {K, P, TEN, OBR, VTL, CER, ln, F, RAL, barvy, pod, area, poly, txt, popis, vyska, kotaV, sw, hydroL, areaV, kotaH, ramec, legenda, rnd};
};
