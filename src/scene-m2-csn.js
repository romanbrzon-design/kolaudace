/* Scéna místnosti 2 (Zdivo): pohled na obvodovou stěnu z broušených tvárnic P+D, řez A–A a detail ložné spáry.
   Pohled 1 : 20 (200 px = 1 m), tvárnice 250 × 249 mm = 50 × 50 px. Detail D1 1 : 5 (1 mm = 1 px). */
SCENES.m2csn = () => {
  const {K, P, TEN, OBR, VTL, ln, F, RAL, barvy, pod, area, txt, popis, kotaV, sw, hydroL} = CSN();
  const X0 = 40, X1 = 680, Y0 = 110, Y1 = 460, VR = 50;          // pohled: rozsah a výška řady
  const rady = Math.round((Y1 - Y0) / VR);                         // 7 řad
  const OKNO = {x: 420, w: 160, y: Y0, h: 200};                    // okenní otvor v horních čtyřech řadách
  const DOZ = {x: X0, w: 110, r0: 1, r1: 3};                       // dozdívka z CP (vada 5) v řadách 1–3 odspodu… počítáno shora
  const SPAT = {r: 4, x0: 160, x1: 380};                           // řada s převazem jen 25 mm (vada 1)
  const MALT = {r: 2, x: 330};                                     // promaltovaná styčná spára (vada 2)
  let s = '';
  // obrys stěny v pohledu (styk se vzduchem = velmi tlustá)
  const vOkne = (x, y) => x > OKNO.x && x < OKNO.x + OKNO.w && y < OKNO.y + OKNO.h;
  for (let r = 0; r < rady; r++) {
    const y = Y0 + r * VR;
    if (r) s += (y <= OKNO.y + OKNO.h) ? ln(X0, y, OKNO.x, y) + ln(OKNO.x + OKNO.w, y, X1, y) : ln(X0, y, X1, y);
    // styčné spáry: převaz o polovinu tvárnice, v řadě SPAT jen o 25 mm (5 px) proti řadě nad ní
    const posun = r % 2 ? 25 : 0;
    for (let x = X0 + posun + 50; x < X1; x += 50) {
      let xx = x;
      if (r === SPAT.r && x > SPAT.x0 && x < SPAT.x1) xx = x - 25 + 5;
      if (vOkne(xx, y + 1)) continue;
      if (r >= rady - DOZ.r1 - 1 && r <= rady - DOZ.r0 - 1 && xx < DOZ.x + DOZ.w) continue;
      if (r === MALT.r && xx === MALT.x) continue;
      s += ln(xx, y, xx, y + VR);
    }
  }
  // promaltovaná styčná spára (vada 2)
  s += `<rect x="${MALT.x - 3}" y="${Y0 + MALT.r * VR}" width="6" height="${VR}" fill="#9a9a94" stroke="${K}" stroke-width="${TEN}"/>`;
  // dozdívka z cihel plných CP 290 × 65 mm na cementovou maltu s tlustými spárami (vada 5)
  const dy0 = Y0 + (rady - DOZ.r1 - 1) * VR, dy1 = Y0 + (rady - DOZ.r0) * VR;
  s += `<rect x="${DOZ.x}" y="${dy0}" width="${DOZ.w}" height="${dy1 - dy0}" fill="#8d8d86"/>`;
  for (let y = dy0 + 1.5, i = 0; y < dy1 - 2; y += 15, i++)
    for (let x = DOZ.x + (i % 2 ? -29 : 0) + 1.5; x < DOZ.x + DOZ.w; x += 60) {
      const a = Math.max(x, DOZ.x + 1.5), b = Math.min(x + 57, DOZ.x + DOZ.w - 1.5);
      if (b > a) s += `<rect x="${a}" y="${y}" width="${b - a}" height="12" fill="${barvy ? '#e7b3a5' : P}" stroke="${K}" stroke-width=".7"/>`;
    }
  // okno (otvor) a obrys stěny
  s += `<rect x="${OKNO.x}" y="${OKNO.y - 20}" width="${OKNO.w}" height="${OKNO.h + 20}" fill="${P}"/>`;
  s += `<path d="M${X0} ${Y0 - 20}V${Y1}H${X1}V${Y0 - 20}" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += `<path d="M${OKNO.x} ${Y0 - 20}V${OKNO.y + OKNO.h}H${OKNO.x + OKNO.w}V${Y0 - 20}" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += ln(OKNO.x, OKNO.y + OKNO.h, OKNO.x + OKNO.w, OKNO.y - 20, TEN) + ln(OKNO.x, OKNO.y - 20, OKNO.x + OKNO.w, OKNO.y + OKNO.h, TEN);
  // podklad: strop / podkladní beton pod stěnou
  s += area(X0 - 20, Y1, X1 - X0 + 40, 26, 'beton') + hydroL(X0 - 20, Y1 - 3, X1 - X0 + 40);
  // řez A–A
  const SX = 760, SW = 88;
  let rez = area(SX, Y0 - 20, SW, Y1 - Y0 + 20, 'zdivo', 0);
  for (let r = 1; r < rady; r++) rez += ln(SX, Y0 + r * VR, SX + SW, Y0 + r * VR);
  rez += `<rect x="${SX}" y="${Y0 - 20}" width="${SW}" height="${Y1 - Y0 + 20}" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  rez += area(SX - 40, Y1, SW + 80, 26, 'beton') + hydroL(SX - 40, Y1 - 3, SW + 80);
  rez += ln(SX - 30, Y0 - 20, SX + SW + 30, Y0 - 20, TEN, 'stroke-dasharray="20 4 2 4"');
  // detail D1 – ložná spára 1 : 5
  const DX = 900, DY = 110, DW = 260, DH = 230;
  let det = `<rect x="${DX}" y="${DY}" width="${DW}" height="${DH}" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>`;
  det += area(DX + 40, DY + 20, 150, 90, 'zdivo') + `<rect x="${DX + 40}" y="${DY + 110}" width="150" height="10" fill="#9a9a94" stroke="${K}" stroke-width="${TEN}"/>` + area(DX + 40, DY + 120, 150, 90, 'zdivo');
  det += kotaV(DX + 215, DY + 110, DY + 120, '') + txt(DX + 226, DY + 119, '10');
  det += txt(DX + 10, DY + DH - 8, 'D1 – ložná spára 1 : 5', 'class="csn nad"');
  // poznámka stavbyvedoucího (vada 4)
  const NX = 900, NY = 360;
  let poz = `<rect x="${NX}" y="${NY}" width="260" height="110" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>`;
  poz += txt(NX + 10, NY + 22, 'stavební deník 12. 1.:', 'class="csn nad"') + txt(NX + 10, NY + 48, 'zděno ráno při −3 °C,') + txt(NX + 10, NY + 70, 'podklad s námrazou,') + txt(NX + 10, NY + 92, 'zdivo nezakryto');

  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Pohled a řez obvodovou stěnou">
  <rect width="1200" height="720" fill="${P}"/>
  ${barvy ? `<rect x="${X0}" y="${Y0 - 20}" width="${X1 - X0}" height="${Y1 - Y0 + 20}" fill="${RAL.zdivo}" opacity=".12"/>` : ''}
  ${s}${rez}${det}${poz}
  ${txt(X0, 60, 'pohled na vnitřní líc stěny 1 : 20', 'class="csn nad"')}
  ${txt(SX - 20, 60, 'řez A–A', 'class="csn nad"')}
  ${popis(60, 92, 'broušené tvárnice P+D tl. 440 mm, tenkovrstvá malta', 120, 140)}
  ${popis(40, 520, 'dozdívka z cihel plných CP na cementovou maltu', 90, 400)}
  ${popis(460, 520, 'promaltovaná styčná spára', 330, 230)}
  ${popis(470, 545, 'řada osazena s posunem spár 25 mm', 300, 335)}
  <circle cx="804" cy="310" r="22" fill="none" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="6 4"/>${ln(826, 310, 900, 230, TEN, 'stroke-dasharray="6 4"')}
  ${txt(782, 350, 'D1')}

  <!-- legenda -->
  <rect x="40" y="575" width="560" height="115" fill="${P}" stroke="${K}" stroke-width="1.2"/>
  ${txt(56, 599, 'legenda hmot (ČSN 01 3406)', 'class="csn nad"')}
  ${sw(56, 612, 'zdivo', 'zdivo')}${sw(56, 642, 'beton', 'beton')}
  ${area(320, 620, 46, 5, 'hydro', 0)}${txt(376, 628, 'izolace proti vodě')}
  <rect x="320" y="642" width="46" height="22" fill="#9a9a94" stroke="${K}" stroke-width="${TEN}"/>${txt(376, 658, 'malta')}

  <!-- popisové pole -->
  <g>
    <rect x="800" y="560" width="370" height="130" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>
    ${ln(800, 596, 1170, 596)}${ln(800, 636, 1170, 636)}${ln(800, 663, 1170, 663)}${ln(1060, 636, 1060, 690)}
    ${txt(812, 585, 'RD „Kolaudace“ · kontrola TDI', 'class="csn nad"')}
    ${txt(812, 622, 'Fáze 2: Zdivo')}
    ${txt(812, 655, 'pohled, řez A–A, detail D1')}${txt(1070, 655, 'M 1:20')}
    ${txt(812, 682, 'kóty v mm')}${txt(1070, 682, 'formát A4')}
  </g>
</svg>`;
};
