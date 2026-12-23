/* Místnost 7: Koupelna a instalace. Řez podlahou a předstěnou koupelny 1 : 10 (1 px = 2,5 mm) a půdorys koupelny 1 : 50.
   Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
SCENES.m7csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const X1 = 760;
  let s = '';
  // strop, kročejová izolace, potěr bez spádu, hydroizolační stěrka, lepidlo 15 mm, dlažba
  s += area(40, 520, X1 - 40, 70, 'beton');
  s += area(100, 496, X1 - 100, 24, 'vata');
  s += area(100, 476, X1 - 100, 20, 'beton', OBR);
  const stav = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${K}" stroke-width="${TEN}"/>`;
  s += stav(100, 472, X1 - 100, 4, barvy ? RAL.hydro : '#222');              // hydroizolační stěrka
  s += stav(172, 466, X1 - 172, 6, '#bdbdb5');                                // lepidlo 15 mm
  s += stav(172, 462, X1 - 172, 4, barvy ? '#e8ecef' : P);                    // dlažba
  // nosná stěna a instalační předstěna z běžného SDK
  s += area(40, 100, 60, 420, 'zdivo');
  s += `<rect x="100" y="100" width="60" height="372" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>`;
  s += `<rect x="124" y="110" width="12" height="362" fill="none" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="10 4"/>${ln(130, 200, 130, 472, 3)}`;
  s += stav(160, 100, 10, 372, barvy ? '#eceadf' : P);                        // SDK deska běžná
  s += stav(170, 432, 2, 40, barvy ? RAL.hydro : '#222');                     // stěrka na stěně jen 100 mm
  s += stav(172, 100, 2, 362, '#bdbdb5') + stav(174, 100, 4, 362, barvy ? '#e8ecef' : P);   // lepidlo a obklad
  // podlahová vpust
  s += `<rect x="590" y="458" width="40" height="8" fill="${barvy ? '#c9d3dc' : P}" stroke="${K}" stroke-width="${OBR}"/><rect x="600" y="466" width="20" height="124" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<path d="M${X1} 450l-6 12l12 12l-6 12l0 104" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += kotaV(215, 432, 472, '100') + kotaV(700, 466, 472, '') + txt(708, 456, '15');
  // půdorys koupelny 1 : 50 (100 px = 1 m)
  const PX = 860, PY = 120, PW = 200, PH = 230;
  let p = `<rect x="${PX - 15}" y="${PY - 15}" width="${PW + 30}" height="${PH + 30}" fill="${barvy ? 'rgba(204,6,5,.16)' : P}" stroke="${K}" stroke-width="${OBR}"/><rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  p += `<rect x="950" y="${PY + PH - 1}" width="60" height="17" fill="${P}"/>${ln(950, PY + PH, 950, PY + PH + 15, OBR)}${ln(1010, PY + PH, 1010, PY + PH + 15, OBR)}`;
  p += `${ln(950, PY + PH, 950, PY + PH - 60, OBR)}<path d="M950 ${PY + PH - 60}A60 60 0 0 1 1010 ${PY + PH}" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  p += `<rect x="${PX + 6}" y="${PY + 6}" width="70" height="160" rx="10" fill="none" stroke="${K}" stroke-width="${TEN}"/><circle cx="${PX + 140}" cy="${PY + 120}" r="8" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  p += kotaH(PY + PH + 40, 950, 1010, '600', false);
  p += ln(PX - 30, PY + 120, PX + PW + 30, PY + 120, TEN, 'stroke-dasharray="20 4 2 4"') + txt(PX + PW + 20, PY + 112, 'E');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez podlahou koupelny a půdorys">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}${p}
  ${txt(40, 60, 'řez E–E podlahou koupelny 1 : 10', 'class="csn nad"')}${txt(PX - 15, 90, 'půdorys koupelny 1 : 50', 'class="csn nad"')}
  ${popis(240, 170, 'předstěna: SDK deska běžná (RB) 2 × 12,5 mm', 165, 220)}
  ${popis(240, 260, 'hydroizolační stěrka vytažena 100 mm', 171, 440)}
  ${popis(300, 380, 'dlažba, lepidlo tl. 15 mm', 420, 467)}
  ${popis(300, 420, 'potěr – vodorovně, bez spádu k vpusti', 480, 486)}
  ${popis(640, 625, 'podlahová vpust', 610, 560)}
  ${popis(1170, 440, 'dveře 600/1970', 1000, PY + 200, true)}
  ${legenda([['beton', 'železobeton, potěr'], ['zdivo', 'zdivo'], ['vata', 'kročejová izolace'], ['hydro', 'hydroizolační stěrka']], 40, 600, 590)}
  ${ramec('Fáze 7: Koupelna a instalace', 'řez E–E, půdorys', 'M 1:10, 1:50')}
</svg>`;
};

ROOMS.push({
  id: 'm7', cislo: 7, nazev: 'Koupelna a instalace',
  uvod: 'Obkladač hlásí koupelnu hotovou. Než ji převezmete, zkontrolujte řez podlahou a půdorys a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm7-v1', nazev: 'Hydroizolace málo vytažená na stěnu', cislice: 2, proc: 'z 200 mm',
      zona: [{x: 160, y: 425, w: 70, h: 52}, {x: 230, y: 240, w: 320, h: 28}],
      oprava: 'Hydroizolační stěrku vytáhnout na stěny aspoň 200 mm (ve sprše výš), kouty a prostupy vyztužit páskou a manžetami.',
      otazky: [
        {k: 'Z10-03', q: 'Stěrka je na stěnu vytažená jen 100 mm. Do jaké výšky se vytahuje hydroizolace podlahy v mokrém provozu na stěny?', n: 200, u: 'mm', x: 'V koupelnách apod. aspoň <b>200 mm</b> na stěnu.'}
      ]
    },
    {
      id: 'm7-v2', nazev: 'Podlaha bez spádu k vpusti', cislice: 0, proc: 'z 0,5 %',
      zona: [{x: 290, y: 398, w: 330, h: 28}, {x: 240, y: 476, w: 340, h: 20}, {x: 620, y: 476, w: 140, h: 20}],
      oprava: 'Potěr vyspádovat 0,5–2 % k podlahové vpusti, teprve pak provést stěrku a dlažbu.',
      otazky: [
        {k: 'Z10-02', q: 'Potěr je vodorovný. Jaký spád mají mít podlahy k podlahovým vpustem?', c: ['0,5–2 %', '5–8 %', '0 % (vodorovně)', '10–12 %'], x: 'Spád <b>0,5–2 %</b>, hydroizolace vytažená na stěny 200 mm.'}
      ]
    },
    {
      id: 'm7-v3', nazev: 'Běžný sádrokarton v koupelně', cislice: 9, proc: 'číslice za vadu',
      zona: [{x: 155, y: 100, w: 30, h: 320}, {x: 230, y: 150, w: 400, h: 28}],
      oprava: 'Předstěnu opláštit impregnovanými deskami (H2) a v mokrých zónách provést hydroizolační stěrku.',
      otazky: [
        {k: 'Z05-09', q: 'Předstěna je z běžné SDK desky. Kterou SDK desku použiješ do koupelny?', c: ['impregnovanou', 'protipožární', 'ohebnou', 'běžnou stavební'], x: 'Do vlhka patří <b>impregnovaná</b> deska (H2).'}
      ]
    },
    {
      id: 'm7-v4', nazev: 'Tlustá vrstva lepidla pod dlažbou', cislice: 5, proc: 'z 5 mm',
      zona: [{x: 290, y: 358, w: 220, h: 28}, {x: 690, y: 440, w: 50, h: 40}, {x: 180, y: 460, w: 565, h: 13}],
      oprava: 'Nerovnosti vyrovnat v podkladu a dlažbu lepit do tmele nejvýše 5 mm.',
      otazky: [
        {k: 'Z10-15', q: 'Dlažba je v lepidle 15 mm. Jak silná je nejvýše vrstva lepidla pod keramickou dlažbou?', c: ['5 mm', '1 mm', '20 mm', '50 mm'], x: 'Dlažba se lepí do tmele <b>max. 5 mm</b>, do malty 5–15 mm.'},
        {k: 'Z09-09', q: 'Jak tlustá smí být nejvýše vrstva tmele pod vnitřním obkladem?', c: ['5 mm', '15 mm', '25 mm', '50 mm'], x: 'Obklad se lepí do tmele nejvýše <b>5 mm</b>.'}
      ]
    },
    {
      id: 'm7-v5', nazev: 'Úzké dveře do koupelny', cislice: 7, proc: 'ze 700 mm',
      zona: [{x: 940, y: 330, w: 80, h: 70}, {x: 1030, y: 415, w: 145, h: 30}, {x: 940, y: 280, w: 80, h: 50}, {x: 955, y: 392, w: 50, h: 20}],
      oprava: 'Dveřní otvor rozšířit tak, aby dveře do koupelny měly aspoň 700 mm (lépe 800 mm).',
      otazky: [
        {k: 'P03-08', q: 'Dveře do koupelny mají 600 mm. Jakou nejmenší šířku musí mít dveře do koupelny nebo WC?', n: 700, u: 'mm', x: 'Dveře do hygienických prostor mají aspoň <b>700 mm</b>.'}
      ]
    }
  ]
});
