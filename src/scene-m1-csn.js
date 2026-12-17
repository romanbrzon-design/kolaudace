/* Scéna místnosti 1 ve výkresovém zobrazení podle ČSN 01 3420: čáry tenká : tlustá : velmi tlustá = 1 : 2 : 4 (čl. 3.3),
   kolmé písmo velké abecedy (3.4.2), délkové kóty v mm s hraničními úsečkami 45° (3.5.1), výškové kóty v m na tři desetinná místa
   nad praporkem kótovací značky (3.5.3 d), obrys výkopu velmi tlustou čarou (6.2.5).
   Grafické značky a barvy hmot podle ČSN 01 3406 (2015) a Opravy 1 (2016). viewBox 1200 × 720, 200 px = 1 m. */
SCENES.m1csn = () => {
  const {K, P, TEN, OBR, VTL, CER, ln, F, RAL, barvy, pod, area, poly, txt, popis, vyska, kotaV, sw, hydroL, areaV} = CSN();

  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez A–A základem rodinného domu">
  <rect width="1200" height="720" fill="${P}"/>

  <!-- terén (rostlá zemina): značka jen u obrysu výkopu, pod pasem a pod štěrkopískem -->
  ${poly([[0, 262], [110, 262], [240, 360], [502, 360], [502, 350], [1200, 304], [1200, 326], [524, 326], [524, 382], [232, 382], [102, 284], [0, 284]], 'teren', 0)}
  <!-- zásyp výkopu -->
  ${poly([[110, 262], [372, 262], [372, 360], [240, 360]], 'zasyp', 0)}
  <!-- zhutněný štěrkopísek tl. 200 mm pod podlahou, dno nad základovou spárou -->
  ${area(502, 264, 698, 40, 'kamenivo', OBR)}
  <!-- základový pas z prostého betonu -->
  ${area(372, 264, 130, 96, 'beton')}
  <!-- podkladní beton přes pas -->
  ${area(372, 234, 828, 30, 'beton')}
  <!-- vodorovná hydroizolace na podkladním betonu, souvislá i pod zdivem -->
  ${hydroL(372, 229, 828)}
  <!-- podlaha: tepelná izolace jen 50 mm (vada 4), roznášecí beton, dřevo -->
  ${area(460, 219, 740, 10, 'vata', OBR)}
  ${area(460, 195, 740, 24, 'beton', OBR)}
  ${area(460, 189, 740, 6, 'drevo', OBR)}
  <!-- zdivo s lomovou čarou -->
  ${area(372, 40, 88, 189, 'zdivo')}
  <rect x="367" y="22" width="98" height="20" fill="${P}"/>
  <path d="M360 40h34l5 -9l8 18l5 -9h52" fill="none" stroke="${K}" stroke-width="${TEN}"/>
  <!-- hydroizolace končí ve vodorovné spáře jen 165 mm nad terénem, není vytažená (vada 1); chybí tepelná izolace soklu a základu (vada 2) -->

  <!-- obrys výkopu a upravený terén -->
  <path d="M0 262H110L240 360H502V304H1200" fill="none" stroke="${K}" stroke-width="${VTL}"/>
  ${ln(0, 262, 372, 262, VTL)}
  ${ln(372, 40, 372, 262, VTL)}${ln(460, 40, 460, 189, VTL)}${ln(460, 189, 1200, 189, VTL)}
  ${txt(120, 256, 'upravený terén')}

  <!-- nezámrzná hloubka -->
  ${ln(0, 502, 760, 502, TEN, 'stroke-dasharray="24 4 2 4 2 4"')}
  ${txt(16, 494, 'nezámrzná hloubka – lokalita Vysočina, jílovitá zemina')}

  <!-- výškové kóty a délková kóta hloubky založení -->
  ${vyska(1120, 189, '0,000', true)}
  ${vyska(40, 262, '−0,365')}
  ${vyska(560, 360, '−0,855')}
  ${kotaV(300, 262, 360, '490')}

  <!-- popisy -->
  ${popis(330, 80, 'keramické zdivo tl. 440 mm', 410, 120, true)}
  ${popis(330, 190, 'konec hydroizolace', 372, 231, true)}
  ${popis(60, 318, 'zásyp výkopu', 170, 300)}
  ${popis(560, 62, 'dřevěná podlaha, roznášecí beton tl. 120 mm', 600, 207)}
  ${popis(620, 92, 'tepelná izolace podlahy EPS tl. 50 mm', 680, 224)}
  ${popis(680, 122, 'hydroizolace: oxidovaný asfaltový pás', 760, 231)}
  ${popis(740, 152, 'podkladní beton tl. 150 mm', 840, 250)}
  ${popis(1190, 350, 'zhutněný štěrkopísek tl. 200 mm', 1000, 290, true)}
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
