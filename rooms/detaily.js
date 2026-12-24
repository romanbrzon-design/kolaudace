/* Další výkresy s vadami (d1–d6) pro Šichtu a vyřazovačku. Únikovka je nepoužívá, proto nemají číslice kódu ani otázky z banky.
   Vada: nazev, zona (kresba, kóta i popis; u překryvu má přednost menší), volby (odpovědi na „Proč je to špatně?“, správná první),
   duvod (vysvětlení s požadavkem), oprava. Popisy ve výkresu uvádějí jen stav, na vadu neupozorňují. Souřadnice 1200 × 720, vidět je y 22–596. */

/* ---------- d1: výkop rýhy 1 : 25 (160 px = 1 m) ---------- */
SCENES.d1csn = () => {
  const {K, P, TEN, OBR, VTL, ln, area, poly, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const T = 230, D = 518, L = 400, R = 496;                          // terén, dno (1 800 mm), stěny rýhy (600 mm)
  let s = poly([[40, T], [L, T], [L, D], [R, D], [R, T], [800, T], [800, T + 24], [R + 24, T + 24], [R + 24, D + 24], [L - 24, D + 24], [L - 24, T + 24], [40, T + 24]], 'teren', 0);
  s += `<path d="M40 ${T}H${L}V${D}H${R}V${T}H800" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += poly([[528, T], [590, 150], [622, 140], [700, T]], 'zasyp', OBR);       // výkopek 200 mm od hrany
  // zábrany 0,6 m vysoké, dál než 1,5 m od hrany
  const zabr = x => `<rect x="${x - 4}" y="${T - 96}" width="8" height="96" fill="${P}" stroke="${K}" stroke-width="${OBR}"/><rect x="${x - 9}" y="${T - 96}" width="18" height="14" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += zabr(140) + zabr(760);
  // žebřík: horní konec jen 300 mm nad terénem
  const zx = y => 484 - (D - y) * .27, z0 = T - 48;
  s += `<path d="M${zx(D)} ${D}L${zx(z0)} ${z0}" stroke="${K}" stroke-width="6"/><path d="M${zx(D)} ${D}L${zx(z0)} ${z0}" stroke="${P}" stroke-width="2.4"/>`;
  s += kotaV(370, z0, T, '300') + kotaV(270, T, D, '1 800') + kotaH(556, L, R, '600', false) + kotaH(T - 18, R, 528, '200');
  // lávka v příčném řezu, šířka 500 mm
  const A = 940, B = 1020, Y = 400;
  s += area(A, Y, B - A, 10, 'drevo') + [A, B - 6].map(x => `<rect x="${x}" y="${Y - 176}" width="6" height="176" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`).join('');
  s += [[A + 6, 0], [B - 12, 0]].map(([x]) => area(x, Y - 24, 6, 24, 'nic', TEN) + area(x, Y - 100, 6, 14, 'nic', TEN)).join('');
  s += area(A + 8, Y + 10, 12, 18, 'drevo') + area(B - 20, Y + 10, 12, 18, 'drevo');
  s += kotaH(456, A, B, '500', false) + kotaV(1070, Y - 176, Y, '1 100');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez výkopem rýhy a lávka">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'řez rýhou pro kanalizační přípojku 1 : 25', 'class="csn nad"')}${txt(860, 60, 'lávka přes rýhu, příčný řez 1 : 25', 'class="csn nad"')}
  ${txt(40, 84, 'zastavěné území, ruční výkop, hlína; do rýhy vstupují dělníci')}
  ${popis(230, 120, 'žebřík', zx(200), 200)}
  ${popis(110, 330, 'stěny svislé', L, 380)}
  ${popis(560, 116, 'výkopek z rýhy', 620, 180)}
  ${popis(40, 186, 'zábrana', 136, 200)}${popis(730, 290, 'zábrana', 760, 200)}
  ${popis(560, 420, 'rostlá zemina: hlína', 508, 440)}
  ${popis(850, 150, 'zábradlí na obou stranách', 943, 250)}
  ${popis(976, 510, 'podlaha z fošen', 962, 405)}
  ${legenda([['teren', 'rostlá zemina'], ['zasyp', 'vykopaná zemina'], ['drevo', 'dřevo']], 40, 600, 560)}
  ${ramec('Zemní práce: výkop rýhy', 'řez rýhou, lávka', 'M 1:25')}
</svg>`;
};
ROOMS.push({
  id: 'd1', cislo: 9, nazev: 'Výkop rýhy',
  vady: [
    {
      nazev: 'Nezapažené stěny rýhy', zona: [{x: 382, y: 232, w: 36, h: 286}, {x: 478, y: 232, w: 36, h: 286}, {x: 104, y: 308, w: 124, h: 28}, {x: 244, y: 222, w: 40, h: 304}],
      volby: ['v zastavěném území se ručně kopaná rýha paží už od hloubky 1,3 m', 'pažení je povinné u každého výkopu bez ohledu na hloubku', 'hlína se nesmí kopat svisle, i když je výkop zapažený'],
      duvod: 'Rýha je hluboká 1,8 m. Svislé stěny ručního výkopu se v zastavěném území paží od hloubky 1,3 m, jinde od 1,5 m (NV 591/2006 Sb.). Jinak hrozí zasypání.',
      oprava: 'Práci v rýze zastavit a stěny zapažit, nebo je vysvahovat podle soudržnosti zeminy.'
    }, {
      nazev: 'Úzká rýha', zona: [{x: 392, y: 520, w: 112, h: 60}],
      volby: ['při hloubce nad 1,2 m musí být rýha s pracovníky široká aspoň 800 mm', 'rýha má být stejně široká jako hluboká, tedy 1 800 mm', 'každá rýha pro potrubí musí mít šířku aspoň 1 500 mm'],
      duvod: 'Do rýhy se svislými stěnami, hlubší než 1,2 m, smí lidé, jen když má světlou šířku aspoň 0,8 m. Tady má 0,6 m.',
      oprava: 'Rýhu rozšířit na světlou šířku aspoň 800 mm, měřeno mezi pažením.'
    }, {
      nazev: 'Výkopek těsně u hrany', zona: [{x: 528, y: 138, w: 172, h: 92}, {x: 486, y: 184, w: 52, h: 44}, {x: 556, y: 92, w: 134, h: 28}],
      volby: ['zatížený okraj se může utrhnout, 0,5 m od hrany musí zůstat volné', 'výkopek smí ležet nejblíž 5 m od hrany, aby neprášil do rýhy', 'výkopek se musí vždy hned odvézt, na staveništi zůstat nesmí'],
      duvod: 'Okraj výkopu se nesmí zatěžovat do vzdálenosti 0,5 m od hrany. Výkopek leží 200 mm od ní, tlačí na stěnu a může spadnout na lidi.',
      oprava: 'Výkopek odhrnout aspoň 0,5 m od hrany, u nezapažené stěny ještě dál, mimo pás ohrožený usmyknutím.'
    }, {
      nazev: 'Krátký žebřík', zona: [{x: 344, y: 172, w: 74, h: 66}, {x: 226, y: 96, w: 72, h: 28}],
      volby: ['žebřík musí přesahovat výstupní úroveň aspoň o 1,1 m', 'žebřík má končit přesně v úrovni terénu, aby nepřekážel', 'do výkopu se žebřík dávat nesmí, povolené jsou jen schody'],
      duvod: 'Při vylézání se musí být čeho držet. Žebřík přesahuje výstupní úroveň aspoň o 1,1 m (NV 362/2005 Sb.), tady jen o 300 mm.',
      oprava: 'Použít delší žebřík s přesahem aspoň 1,1 m, nebo doplnit pevná madla.'
    }, {
      nazev: 'Úzká lávka', zona: [{x: 932, y: 392, w: 96, h: 90}, {x: 970, y: 486, w: 144, h: 28}],
      volby: ['přechod přes výkop na staveništi musí být široký aspoň 0,75 m', 'lávka přes výkop musí být vždy ocelová, dřevo je zakázané', 'přechod přes výkop musí mít šířku aspoň 3 m kvůli technice'],
      duvod: 'Přes výkop hlubší než 0,5 m se na staveništi zřizuje přechod široký aspoň 0,75 m, u hloubky nad 1,5 m se zábradlím po obou stranách. Zábradlí je v pořádku, šířka 500 mm ne.',
      oprava: 'Lávku rozšířit aspoň na 750 mm; na veřejném prostranství aspoň na 1,5 m.'
    }
  ]
});

/* ---------- d2: suterénní stěna a drenáž 1 : 20 (200 px = 1 m) ---------- */
SCENES.d2csn = () => {
  const {K, P, TEN, OBR, VTL, ln, area, areaV, poly, txt, popis, vyska, hydroL, ramec, legenda} = CSN();
  const TU = 170, TD = 142, X = 653, XE = 1165;                    // terén u domu a dál od domu (stoupá)
  const ter = x => TU + (TD - TU) * (x - X) / (XE - X);
  let s = poly([[X, TU], [900, ter(900)], [800, 560], [700, 560], [700, 520], [X, 520]], 'zasyp', 0);
  s += poly([[900, ter(900)], [XE, TD], [XE, TD + 24], [926, ter(926) + 24], [826, 584], [500, 584], [500, 560], [800, 560]], 'teren', 0);
  // základový pas, podkladní beton, vodorovná izolace, podlahová deska
  s += poly([[40, 500], [700, 500], [700, 560], [520, 560], [520, 520], [40, 520]], 'beton');
  s += area(40, 465, 520, 30, 'beton');
  s += area(560, 84, 88, 411, 'zdivo') + `<path d="M548 84h30l6 -10l10 20l6 -10h62" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += hydroL(40, 495, X - 40) + areaV(648, 110, 5, 390, 'hydro');
  s += `<path d="M${X} ${TU}L${XE} ${TD}" fill="none" stroke="${K}" stroke-width="${VTL}"/><path d="M900 ${ter(900)}L800 560H700" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<circle cx="752" cy="440" r="12" fill="${P}" stroke="${K}" stroke-width="${OBR}"/><circle cx="752" cy="440" r="8.5" fill="none" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="3 2.5"/>`;
  s += vyska(200, 465, '−2,100', true) + vyska(330, 495, '−2,250') + vyska(X + 24, ter(X + 24), '−0,625') + vyska(1080, ter(1080), '−0,500', true);
  s += ln(752, 452, 880, 452, TEN) + vyska(866, 452, '−2,035');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez suterénní stěnou a drenáží">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'řez suterénní stěnou 1 : 20', 'class="csn nad"')}${txt(150, 250, 'nevytápěný sklep', 'class="csn nad"')}
  ${popis(520, 130, 'zdivo tl. 440 mm', 590, 150, true)}
  ${popis(520, 330, 'svislá izolace: 2× asfaltový pás typu S', 651, 350, true)}
  ${popis(80, 400, 'podlaha: betonová mazanina', 68, 480)}
  ${popis(80, 560, 'vodorovná izolace: 2× asfaltový pás typu S', 68, 498)}
  ${popis(920, 330, 'zásyp: jílovitý výkopek', 800, 300)}
  ${popis(900, 520, 'drenáž DN 100, sklon 0,2 %', 758, 446)}
  ${popis(860, 215, 'upravený terén', 830, ter(830))}
  ${txt(690, 60, 'exteriér', 'class="csn nad"')}
  ${legenda([['beton', 'beton'], ['zdivo', 'zdivo'], ['zasyp', 'zásyp výkopkem'], ['teren', 'rostlá zemina'], ['hydro', 'izolace proti vodě']], 40, 600, 560)}
  ${ramec('Suterén: izolace a drenáž', 'řez stěnou', 'M 1:20')}
</svg>`;
};
ROOMS.push({
  id: 'd2', cislo: 10, nazev: 'Suterén a drenáž',
  vady: [
    {
      nazev: 'Malý sklon drenáže', zona: [{x: 894, y: 496, w: 250, h: 28}, {x: 738, y: 426, w: 28, h: 28}],
      volby: ['potrubí potřebuje sklon aspoň 0,5 %, jinak v něm voda stojí a zanáší se', 'drenáž musí mít sklon aspoň 10 %, aby voda odtekla co nejrychleji', 'drenážní potrubí se klade vždy vodorovně, sklon mu škodí'],
      duvod: 'Drenážní potrubí má mít sklon aspoň 0,5 %, lépe 1 %. Při 0,2 % voda stojí a trubka se zanese.',
      oprava: 'Potrubí přeložit se sklonem aspoň 0,5 %, v rozích osadit kontrolní šachty.'
    }, {
      nazev: 'Drenáž nad úrovní izolace podlahy', zona: [{x: 730, y: 418, w: 46, h: 44}, {x: 780, y: 398, w: 154, h: 60}, {x: 322, y: 442, w: 82, h: 56}],
      volby: ['voda by stála u izolace podlahy, trubka musí ležet pod ní', 'trubka má ležet těsně pod terénem, aby chytala dešťovou vodu', 'drenáž patří dovnitř pod podlahu sklepa, ne vedle domu'],
      duvod: 'Dno trubky je na −2,035, vodorovná izolace až na −2,250. Než voda do drenáže nateče, vystoupá přes spoj vodorovné a svislé izolace a tlačí na něj.',
      oprava: 'Drenáž osadit tak, aby i její nejvyšší místo leželo pod úrovní vodorovné izolace, ale aby výkop pro ni nepodkopal základ.'
    }, {
      nazev: 'Drenáž zasypaná jílem', zona: [{x: 700, y: 390, w: 106, h: 112}, {x: 914, y: 306, w: 210, h: 28}, {x: 672, y: 190, w: 180, h: 200}],
      volby: ['jíl vodu nepustí a trubku zanese, patří kolem ní štěrk s geotextilií', 'jíl je na drenáž příliš těžký, správně se zasypává polystyrenem', 'jíl se kolem trubky musí nejdřív zalít betonem, aby neujel'],
      duvod: 'Voda se přes jílovitý výkopek k trubce nedostane a jemné částice ji zanesou. Drenáž se obsypává štěrkem 16/32 a obaluje filtrační geotextilií.',
      oprava: 'Trubku obsypat praným štěrkem 16/32 a obsyp oddělit od zeminy geotextilií.'
    }, {
      nazev: 'Nechráněná svislá izolace', zona: [{x: 640, y: 172, w: 26, h: 328}, {x: 184, y: 306, w: 340, h: 28}],
      volby: ['zásyp a kameny pás prorazí, chybí přizdívka, XPS nebo nopová fólie', 'asfaltový pás patří na vnitřní líc zdiva, zvenku se nedává', 'svislý pás se musí před zasypáním natřít vápnem proti slunci'],
      duvod: 'Zásyp leží přímo na asfaltovém pásu. Při hutnění a sedání ho kameny prorazí nebo strhnou.',
      oprava: 'Před zasypáním izolaci chránit přizdívkou, deskami XPS nebo nopovou fólií a zasypávat po vrstvách.'
    }, {
      nazev: 'Terén se svažuje k domu', zona: [{x: 660, y: 128, w: 505, h: 44}, {x: 854, y: 190, w: 140, h: 28}, {x: 664, y: 100, w: 90, h: 70}, {x: 1000, y: 84, w: 90, h: 62}],
      volby: ['dešťová voda stéká ke stěně, terén má klesat od domu', 'terén u domu musí být úplně vodorovný, jinak se dům posune', 'terén musí končit nad horním okrajem svislé izolace'],
      duvod: 'U domu je terén na −0,625, dál od něj na −0,500. Dešťová voda tak teče ke stěně a do zásypu.',
      oprava: 'Terén upravit ve spádu od domu, u stěny udělat okapový chodník skloněný ven.'
    }
  ]
});

/* ---------- d3: plochá střecha u atiky 1 : 10 (400 px = 1 m) ---------- */
SCENES.d3csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, areaV, txt, popis, vyska, kotaV, kotaH, hydroL, ramec, legenda} = CSN();
  const X = 240, XE = 1120, V = 960;                                // vnitřní líc atiky, konec řezu, vpust
  let s = area(120, 400, XE - 120, 80, 'beton') + area(120, 130, 120, 270, 'beton') + `<path d="M121 400H239" stroke="${P}" stroke-width="3"/>`;
  s += area(120, 480, 120, 76, 'zdivo');
  s += areaV(56, 130, 64, 426, 'vata') + `<rect x="56" y="130" width="64" height="426" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  s += area(X, 304, XE - X, 96, 'vata');
  s += hydroL(X, 299, XE - X) + `<rect x="${X}" y="295" width="${XE - X}" height="4" fill="#d8d8d2" stroke="${K}" stroke-width=".6"/>`;
  s += hydroL(X, 290, XE - X) + areaV(X, 258, 5, 37, 'hydro') + `<rect x="${X}" y="252" width="8" height="7" fill="${K}"/>`;
  // oplechování se sklonem ven na dřevěném klínu
  s += `<path d="M56 130V122L240 112V130Z" fill="${barvy ? '#7e4b2655' : P}" stroke="${K}" stroke-width="${TEN}"/>`;
  s += `<path d="M44 140V120L252 108V128" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += ln(196, 92, 120, 96.5, TEN) + `<path d="M130 91L118 96.6L131 101" fill="none" stroke="${K}" stroke-width="${TEN}"/>` + txt(140, 84, '3°');
  // vpust
  s += `<rect x="${V - 18}" y="290" width="36" height="190" fill="${P}" stroke="${K}" stroke-width="${OBR}"/><path d="M${V - 44} 289H${V + 44}M${V - 26} 288q26 -34 52 0" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<path d="M${XE} 276v70l-6 8l12 16l-6 8v110" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += kotaV(290, 258, 290, '80') + kotaV(1090, 304, 400, '240') + kotaH(572, 120, 240, '300', false) + kotaH(572, 56, 120, '160', false);
  s += vyska(400, 290, '+6,480') + vyska(1010, 290, '+6,480');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez plochou střechou u atiky">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'řez plochou střechou u atiky 1 : 10', 'class="csn nad"')}
  ${popis(320, 110, 'oplechování atiky', 246, 111)}
  ${popis(320, 160, 'atika: železobeton tl. 300 mm', 200, 180)}
  ${popis(490, 200, 'hydroizolace: kotvená fólie z PVC', 580, 292)}
  ${popis(700, 245, 'parozábrana', 690, 301)}
  ${popis(790, 130, 'střešní vpust, pojistný přepad mimo řez', V, 272)}
  ${popis(330, 520, 'tepelná izolace EPS 240 mm', 420, 360)}
  ${popis(640, 520, 'stropní deska ŽB tl. 200 mm', 700, 440)}
  ${popis(300, 556, 'minerální vata 160 mm', 100, 505)}
  ${txt(900, 550, 'interiér: obytná místnost', 'class="csn nad"')}
  ${legenda([['beton', 'železobeton'], ['zdivo', 'zdivo'], ['vata', 'tepelná izolace'], ['hydro', 'hydroizolace, parozábrana']], 40, 600, 600)}
  ${ramec('Plochá střecha', 'řez u atiky', 'M 1:10')}
</svg>`;
};
ROOMS.push({
  id: 'd3', cislo: 11, nazev: 'Plochá střecha u atiky',
  vady: [
    {
      nazev: 'Hydroizolace málo vytažená na atiku', zona: [{x: 236, y: 248, w: 20, h: 46}, {x: 268, y: 246, w: 38, h: 54}],
      volby: ['má sahat aspoň 150 mm nad povrch střechy, jinak ji přeteče voda a sníh', 'hydroizolace nesmí na atiku vůbec, má končit u její paty', 'má sahat nejvýš 50 mm vysoko, aby se fólie na slunci neroztáhla'],
      duvod: 'Hydroizolace končí 80 mm nad povrchem střechy. Vytahuje se aspoň o 150 mm, u nízké atiky až na její korunu, aby vodu udržela i při ucpané vpusti nebo tání sněhu.',
      oprava: 'Fólii vytáhnout aspoň 150 mm nad povrch střechy, tady nejlépe až pod oplechování atiky.'
    }, {
      nazev: 'Střecha bez spádu', zona: [{x: 310, y: 280, w: 630, h: 14}, {x: 392, y: 238, w: 84, h: 52}, {x: 1002, y: 238, w: 84, h: 52}],
      volby: ['voda neodteče k vpusti a zůstanou kaluže, povrch má mít spád', 'rovný povrch je v pořádku, chyba je v tom, že má střecha vpust', 'plochá střecha musí mít spád aspoň 15°, aby sjel sníh'],
      duvod: 'U atiky i u vpusti je stejná výška +6,480, voda tedy nemá kam téct. Sklon má být aspoň 1° (asi 1,8 %), kaluže spolehlivě zmizí až kolem 3 %.',
      oprava: 'Udělat spádovou vrstvu, třeba ze spádových klínů EPS, se sklonem k vpusti.'
    }, {
      nazev: 'Parozábrana na studené straně', zona: [{x: 256, y: 296, w: 680, h: 11}, {x: 694, y: 221, w: 112, h: 28}],
      volby: ['pára projde izolací a pod fólií zkondenzuje, patří pod izolaci', 'parozábrana do ploché střechy nepatří, nahradí ji geotextilie', 'parozábrana má ležet až nahoře na hydroizolaci, aby ji chránila'],
      duvod: 'Parozábrana leží nad tepelnou izolací, tedy ve studené části. Vlhký vzduch z místnosti projde do izolace a pod parozábranou se vysráží.',
      oprava: 'Parozábranu položit na stropní desku pod tepelnou izolaci a u atiky ji vytáhnout a těsně napojit.'
    }, {
      nazev: 'Nezateplená atika', zona: [{x: 122, y: 132, w: 118, h: 268}, {x: 316, y: 136, w: 250, h: 28}],
      volby: ['železobeton vede teplo ven, izolace má atiku obalit i zevnitř a shora', 'atika se izoluje jen zevnitř, vata z venkovní strany je chyba', 'železobetonová atika teplo nevede, chyba je jen v její tloušťce'],
      duvod: 'Atika je zateplená jen zvenku. Teplo ze stropu utíká železobetonem do její koruny a vnitřního líce. V koutě pod stropem pak klesne teplota a hrozí plíseň.',
      oprava: 'Zateplit i vnitřní líc a korunu atiky, nebo ji od stropu oddělit prvkem pro přerušení tepelného mostu.'
    }, {
      nazev: 'Oplechování spádované ven', zona: [{x: 40, y: 98, w: 216, h: 34}, {x: 112, y: 66, w: 92, h: 38}, {x: 316, y: 86, w: 156, h: 28}],
      volby: ['voda stéká po fasádě a špiní ji, koruna má mít spád do střechy', 'oplechování musí být vodorovné, aby se na něm dalo stát', 'oplechování atiky se nedělá, korunu stačí natřít penetrací'],
      duvod: 'Šipka ukazuje sklon ven. Voda i led z koruny pak padají na fasádu a dolů na lidi. Koruna atiky se spáduje aspoň 3° směrem do střechy.',
      oprava: 'Podkladní klín otočit a oplechování spádovat do střechy, s okapničkami na obou stranách.'
    }
  ]
});

/* ---------- d4: provětrávaná fasáda 1 : 5 (1 px = 1 mm) ---------- */
SCENES.d4csn = () => {
  const {K, P, TEN, OBR, VTL, ln, barvy, area, areaV, txt, popis, kotaH, ramec, legenda} = CSN();
  const O = 380, M = 390, F = 410, G = 414, V = 574, Z = 604, ZE = 854, Y0 = 130, Y1 = 500;     // obklad, mezera 20, fólie, vata 160, mezera 30, zdivo 250
  const kov = barvy ? '#c9d3dc' : P;
  let s = area(Z, Y0, ZE - Z, 425, 'zdivo');
  s += areaV(G, Y0, V - G, Y1 - Y0, 'vata') + `<rect x="${G}" y="${Y0}" width="${V - G}" height="${Y1 - Y0}" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<rect x="${F}" y="${Y0}" width="4" height="${Y1 - Y0}" fill="#222"/>`;
  s += `<rect x="${O}" y="${Y0}" width="${M - O}" height="${Y1 - Y0}" fill="${barvy ? '#d9d0c2' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  // spodní ukončení plným plechem
  s += `<rect x="${O}" y="${Y1}" width="${Z - O}" height="6" fill="${K}"/>`;
  s += areaV(Z - 120, Y1 + 6, 120, 49, 'vata') + `<rect x="${Z - 120}" y="${Y1 + 6}" width="120" height="49" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  // konzola: patka přímo na zdivu, kotva do zdiva, výložník k obkladu
  const k = y => `<rect x="${M}" y="${y - 4}" width="${Z - M - 6}" height="8" fill="${kov}" stroke="${K}" stroke-width="${OBR}"/><rect x="${Z - 6}" y="${y - 36}" width="6" height="58" fill="${kov}" stroke="${K}" stroke-width="${OBR}"/><rect x="${Z - 14}" y="${y - 26}" width="84" height="8" fill="${kov}" stroke="${K}" stroke-width="${TEN}"/><rect x="${Z - 14}" y="${y - 30}" width="8" height="16" fill="${kov}" stroke="${K}" stroke-width="${TEN}"/>`;
  s += k(240) + k(420);
  s += `<path d="M${O - 14} ${Y0}H${Z + 90}l6 -12l12 24l6 -12H${ZE + 14}" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += `<path d="M${O} ${Y0}V${Y1 + 6}H${Z - 120}V555" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += kotaH(102, M, F, '20') + kotaH(102, G, V, '160') + kotaH(102, V, Z, '30') + kotaH(102, Z, ZE, '250');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Svislý řez provětrávanou fasádou">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'svislý řez provětrávanou fasádou u soklu 1 : 5', 'class="csn nad"')}
  ${txt(60, 110, 'exteriér', 'class="csn nad"')}${txt(960, 110, 'interiér', 'class="csn nad"')}
  ${popis(330, 170, 'obklad: vláknocementová deska', 385, 190, true)}
  ${popis(330, 240, 'větraná mezera', 400, 290, true)}
  ${popis(330, 330, 'fólie parotěsná, PE', 412, 350, true)}
  ${popis(330, 470, 'spodní ukončení: plný plech', 400, 503, true)}
  ${popis(330, 545, 'soklová izolace XPS 120 mm', 540, 532, true)}
  ${popis(900, 180, 'zdivo tl. 250 mm', 780, 200)}
  ${popis(900, 260, 'hliníková konzola na zdivu', 602, 254)}
  ${popis(900, 340, 'minerální vata', 500, 340)}
  ${popis(900, 410, 'vzduch za izolací', 589, 380)}
  ${legenda([['zdivo', 'zdivo'], ['vata', 'tepelná izolace']], 40, 600, 560)}
  ${ramec('Provětrávaná fasáda', 'svislý řez u soklu', 'M 1:5')}
</svg>`;
};
ROOMS.push({
  id: 'd4', cislo: 12, nazev: 'Provětrávaná fasáda',
  vady: [
    {
      nazev: 'Úzká větraná mezera', zona: [{x: 389, y: 132, w: 21, h: 340}, {x: 380, y: 80, w: 40, h: 36}, {x: 200, y: 216, w: 134, h: 28}],
      volby: ['mezera má být aspoň 40 mm, v užší vzduch neproudí a vlhkost neodvede', 'mezera má být nejvýš 5 mm, jinak v ní vzduch obklad rozkmitá', 'mezera u fasády nemá být, obklad se lepí přímo na izolaci'],
      duvod: 'Mezera má 20 mm. Aby v ní vzduch proudil a odváděl vlhkost i letní teplo, musí být široká aspoň 40 mm.',
      oprava: 'Rošt vyložit dál od stěny, aby po celé výšce zůstalo aspoň 40 mm volného průřezu.'
    }, {
      nazev: 'Uzavřený přívod vzduchu', zona: [{x: 374, y: 484, w: 236, h: 30}, {x: 94, y: 446, w: 242, h: 28}],
      volby: ['zespodu se nenasaje vzduch, mezera má být dole i nahoře otevřená', 'dole má být plech vyplněný pěnou, aby se mezera utěsnila', 'plech má být dřevěný, protože kov by na fasádě korodoval'],
      duvod: 'Plný plech mezeru dole uzavřel. Bez přívodu dole a odvodu nahoře vzduch neproudí a ani zateklá voda nemá kudy odtéct.',
      oprava: 'Pod mezeru dát děrovaný profil nebo mřížku proti hmyzu a hlodavcům, nahoře nechat výdech.'
    }, {
      nazev: 'Parotěsná fólie na venkovní straně', zona: [{x: 407, y: 132, w: 10, h: 366}, {x: 154, y: 306, w: 180, h: 28}],
      volby: ['pára z vaty nemůže ven a zkondenzuje, patří sem difuzně otevřená fólie', 'fólie patří až před obklad, aby ho chránila před deštěm', 'fólie má být z hliníku, protože PE v zimě propouští vodní páru'],
      duvod: 'Směrem ven má být skladba pro páru stále propustnější. Parotěsná fólie na studené straně páru zastaví a vata zvlhne.',
      oprava: 'Použít difuzně otevřenou pojistnou fólii pro fasády, nebo vatu s povrchovou úpravou, která fólii nepotřebuje.'
    }, {
      nazev: 'Konzola bez tepelné podložky', zona: [{x: 584, y: 198, w: 92, h: 66}, {x: 584, y: 378, w: 92, h: 66}, {x: 894, y: 236, w: 236, h: 28}, {x: 418, y: 230, w: 166, h: 20}, {x: 418, y: 410, w: 166, h: 20}],
      volby: ['kov prochází izolací až na zdivo a vede teplo ven, chybí podložka', 'konzola musí být jen v obkladu, zdiva se dotýkat nesmí vůbec', 'konzola má být měděná, protože měď vede teplo hůř než hliník'],
      duvod: 'Hliník vede teplo velmi dobře a konzola se opírá přímo o zdivo. V místě každé konzoly tak vzniká tepelný most.',
      oprava: 'Pod patky konzol vložit tepelněizolační podložky nebo použít systém s přerušeným tepelným mostem.'
    }, {
      nazev: 'Izolace nepřiléhá ke zdivu', zona: [{x: 575, y: 132, w: 28, h: 366}, {x: 564, y: 80, w: 50, h: 36}, {x: 894, y: 386, w: 168, h: 28}],
      volby: ['za izolací proudí studený vzduch a obchází ji, má ležet na zdivu', 'mezera za izolací má být větší, aspoň 100 mm, kvůli hluku', 'mezera se má vyplnit pískem, aby izolace nesla obklad'],
      duvod: 'Mezi vatou a zdivem je 30 mm vzduchu. Vzduch tam proudí, ochlazuje zdivo a izolace ztrácí účinek.',
      oprava: 'Desky přitlačit celou plochou na zdivo a přikotvit talířovými hmoždinkami, spáry kolem konzol dotěsnit.'
    }
  ]
});

/* ---------- d5: bezbariérová rampa 1 : 50 (60 px = 1 m) a detail prahu 1 : 5 (1 px = 1 mm) ---------- */
SCENES.d5csn = () => {
  const {K, P, TEN, OBR, VTL, ln, barvy, area, poly, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const A = 90, B = 690, C = 762, T = 270, H = 210;                 // rampa 10 m, podesta 1,2 m, převýšení 1 m
  let s = poly([[A, T], [B, H], [C, H], [C, T]], 'beton') + poly([[40, T], [C, T], [C, T + 16], [40, T + 16]], 'teren', 0) + ln(40, T, A, T, VTL);
  s += `<path d="M${A} ${T}L${B} ${H}H${C}" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += area(C, 80, 24, 206, 'zdivo') + `<rect x="${C}" y="${H - 126}" width="24" height="126" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>${ln(C + 12, H - 126, C + 12, H, 2.4)}` + area(C, H, 60, 12, 'beton');
  // zábradlí: madlo 900 mm, spodní vodicí tyč 200 mm; dole přesah 100 mm
  s += `<path d="M${A - 6} ${T - 54}H${A}L${B} ${H - 54}H${C}" fill="none" stroke="${K}" stroke-width="3"/><path d="M${A} ${T - 12}L${B} ${H - 12}H${C}" fill="none" stroke="${K}" stroke-width="1.6"/>`;
  for (let i = 0; i <= 6; i++) { const x = A + i * 100, y = T - i * 10; s += ln(x, y, x, y - 54, 1.6); }
  s += kotaH(312, A, B, '10 000', false) + kotaH(312, B, C, '1 200', false) + kotaV(852, H, T, '1 000') + ln(C + 60, H, 860, H) + ln(C, T, 860, T);
  // půdorys
  const Q0 = 400, Q1 = 490;
  s += `<rect x="${A}" y="${Q0}" width="${C - A}" height="${Q1 - Q0}" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>${ln(B, Q0, B, Q1, OBR)}`;
  s += `${ln(A + 40, 445, B - 40, 445)}<path d="M${B - 52} 440l12 5l-12 5" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += [Q0 + 5, Q1 - 5].map(y => ln(A - 6, y, C, y, 3.4)).join('') + ln(A - 6, Q0 - 24, A - 6, Q0 + 5) + kotaH(Q0 - 18, A - 6, A, '100') + kotaV(52, Q0, Q1, '1 500');
  s += area(C, 380, 24, 38, 'zdivo') + area(C, 472, 24, 38, 'zdivo') + ln(C + 24, 418, C + 78, 418, OBR) + `<path d="M${C + 78} 418A54 54 0 0 1 ${C + 24} 472" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  // detail prahu: vně dlažba, práh 50 mm, uvnitř podlaha
  const X = 900, Y = 250;
  s += `<rect x="${X}" y="90" width="270" height="250" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>` + area(X + 10, Y + 10, 250, 60, 'beton') + area(X + 10, Y, 90, 10, 'nic', TEN) + area(X + 160, Y, 100, 10, 'nic', TEN);
  s += area(X + 100, Y - 50, 60, 60, 'drevo') + `<rect x="${X + 108}" y="130" width="40" height="66" fill="${P}" stroke="${K}" stroke-width="${OBR}"/><path d="M${X + 102} 130h14l5 -8l8 16l5 -8h20" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  s += kotaV(X + 66, Y - 50, Y, '50') + ln(X + 60, Y - 50, X + 100, Y - 50);
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Bezbariérová rampa ke vstupu">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'rampa ke vstupu do obecního úřadu (novostavba), řez a půdorys 1 : 50', 'class="csn nad"')}
  ${txt(X, 80, 'detail prahu 1 : 5', 'class="csn nad"')}
  ${popis(130, 130, 'rampa, sklon 1 : 10', 420, 240)}
  ${popis(400, 110, 'madlo ve výšce 900 mm, vodicí tyč 200 mm', 560, 169)}
  ${popis(560, 370, 'podesta', 725, 420)}
  ${popis(130, 370, 'madlo po obou stranách', 300, 405)}
  ${popis(870, 480, 'dveře se světlou šířkou 900 mm', 834, 440)}
  ${popis(1060, 190, 'práh', 1045, 225)}
  ${txt(X + 14, 335, 'venku')}${txt(X + 200, 335, 'uvnitř')}
  ${legenda([['beton', 'beton'], ['zdivo', 'zdivo'], ['drevo', 'dřevo'], ['teren', 'rostlá zemina']], 40, 600, 560)}
  ${ramec('Bezbariérový vstup', 'řez, půdorys, detail', 'M 1:50, 1:5', 'obecní úřad')}
</svg>`;
};
ROOMS.push({
  id: 'd5', cislo: 13, nazev: 'Bezbariérová rampa',
  vady: [
    {
      nazev: 'Příliš strmá rampa', zona: [{x: 126, y: 106, w: 180, h: 28}, {x: 90, y: 204, w: 600, h: 68}, {x: 826, y: 200, w: 40, h: 80}],
      volby: ['u novostavby smí mít rampa sklon nejvýš 1 : 16 (6,25 %)', 'rampa pro vozík musí být úplně vodorovná, bez jakéhokoli sklonu', 'rampa má být strmější, aspoň 1 : 5, aby byla co nejkratší'],
      duvod: 'Sklon 1 : 10 je 10 %. Na tak strmou rampu člověk na vozíku sám nevyjede a dolů ho neubrzdí. U novostaveb je limit 1 : 16, sklon 1 : 12 jen u změn staveb (ČSN 73 4001).',
      oprava: 'Rampu navrhnout ve sklonu nejvýš 1 : 16. Na převýšení 1 m vyjde 16 m, tedy dvě ramena s podestou.'
    }, {
      nazev: 'Dlouhé rameno bez podesty', zona: [{x: 90, y: 296, w: 598, h: 40}, {x: 92, y: 412, w: 596, h: 66}],
      volby: ['rameno smí mít nejvýš 9 m, pak musí být podesta k odpočinku', 'rampa nesmí být delší než 2 m, delší nahrazuje výtah', 'rameno musí mít aspoň 15 m, aby se vozík stačil rozjet'],
      duvod: 'Jedno rameno měří 10 m. Po nejvýš 9 m musí následovat vodorovná podesta, kde si člověk na vozíku odpočine.',
      oprava: 'Rampu rozdělit na ramena dlouhá nejvýš 9 m a mezi ně vložit podestu dlouhou aspoň 1 500 mm.'
    }, {
      nazev: 'Krátká podesta u dveří', zona: [{x: 690, y: 296, w: 80, h: 40}, {x: 690, y: 400, w: 72, h: 90}, {x: 690, y: 206, w: 72, h: 62}, {x: 556, y: 346, w: 74, h: 28}],
      volby: ['vozík se na ní neotočí ani bezpečně nezastaví, má mít 1 500 mm', 'podesta má být dlouhá jen 600 mm, aby byl vstup rychlejší', 'podesta před dveřmi musí mít stejný sklon jako rampa'],
      duvod: 'Podesta je dlouhá 1 200 mm. K otočení vozíku je potřeba kruh o průměru 1 500 mm, stejnou délku musí mít i podesta.',
      oprava: 'Podestu prodloužit aspoň na 1 500 mm.'
    }, {
      nazev: 'Krátký přesah madla', zona: [{x: 70, y: 356, w: 46, h: 60}, {x: 70, y: 204, w: 34, h: 28}],
      volby: ['madlo má přesahovat začátek rampy o 300 mm, aby se ho dalo včas chytit', 'madlo má začínat až metr za začátkem rampy, aby se o něj nezakopávalo', 'madlo u rampy nemá být, vozíčkáře by jen zdržovalo'],
      duvod: 'Madlo přesahuje začátek ramene jen o 100 mm. Podle ČSN 73 4001 má přesahovat začátek i konec o 300 mm. Pomáhá to nevidomým i lidem, kteří se opírají.',
      oprava: 'Madla prodloužit na 300 mm před začátek a za konec ramene a konce zaoblit.'
    }, {
      nazev: 'Vysoký práh', zona: [{x: 938, y: 194, w: 128, h: 70}, {x: 1054, y: 166, w: 56, h: 28}],
      volby: ['práh smí mít nejvýš 20 mm, přes vyšší vozík nepřejede', 'práh má mít aspoň 100 mm, aby dovnitř nezatekla voda', 'práh nesmí být dřevěný, výška 50 mm je u vstupu v pořádku'],
      duvod: 'Práh má 50 mm. U bezbariérového vstupu smí být nejvýš 20 mm, přes vyšší se malá přední kolečka vozíku nedostanou.',
      oprava: 'Osadit dveře s prahem do 20 mm nebo bez prahu a vodu odvést žlábkem s roštem.'
    }
  ]
});

/* ---------- d6: vnitřní kanalizace, schéma 1 : 100 (60 px = 1 m) ---------- */
SCENES.d6csn = () => {
  const {K, P, TEN, OBR, VTL, ln, barvy, area, poly, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const X = 280, XU = 640, W = 740, T = 470;                        // odpadní potrubí, umyvadlo, vnější líc, terén
  const tr = (d, w = 9) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}"/><path d="${d}" fill="none" stroke="${barvy ? '#d08a4a' : P}" stroke-width="${w - 3.4}"/>`;
  let s = area(120, 150, 620, 18, 'beton') + area(120, 132, 620, 18, 'vata') + area(144, 305, 572, 16, 'beton') + area(120, 458, 620, 14, 'beton');
  s += area(120, 168, 24, 290, 'zdivo') + area(716, 168, 24, 290, 'zdivo') + ln(110, 131, 750, 131, VTL);
  s += poly([[W, T], [1160, T], [1160, T + 18], [W, T + 18]], 'teren', 0) + ln(W, T, 1160, T, VTL) + ln(60, T, 120, T, VTL);
  // potrubí: větrací a odpadní, svodné, připojovací
  s += tr(`M${X} 119V484L${X + 12} 496L1060 512`, 11) + `<path d="M${X - 9} 119H${X + 9}" stroke="${K}" stroke-width="3"/>`;
  s += tr(`M${X} 292L${XU} 288.4`, 8);
  s += tr(`M${X} 440L330 438.4`, 11);
  // umyvadlo se zápachovou uzávěrkou, mísa, čisticí tvarovka
  s += tr(`M${XU + 24} 252V268Q${XU + 24} 276 ${XU + 18} 276T${XU + 12} 268V265Q${XU + 12} 260 ${XU + 6} 260T${XU} 266V289`, 6) + `<path d="M${XU - 2} 234H${XU + 50}Q${XU + 48} 252 ${XU + 30} 252H${XU + 18}Q${XU} 252 ${XU - 2} 234Z" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<path d="M326 414H372Q370 436 348 440L346 458H334L330 440Q326 430 326 414Z" fill="${P}" stroke="${K}" stroke-width="${OBR}"/><rect x="366" y="386" width="18" height="30" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<rect x="${X - 11}" y="386" width="22" height="24" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>${ln(X - 11, 398, X + 11, 398)}`;
  // revizní šachta
  s += `<rect x="1050" y="${T - 4}" width="60" height="70" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>${ln(1044, T - 4, 1116, T - 4, VTL)}`;
  s += kotaV(230, 119, 131, '') + txt(192, 116, '200', 'class="csn kota"') + kotaH(340, X, XU, '6 000', false) + kotaV(860, T, 500, '') + txt(872, 491, '500', 'class="csn kota"');
  // půdorys napojení větve na svodné potrubí
  s += `<rect x="830" y="100" width="330" height="190" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>` + tr('M860 220H1130', 16) + tr('M980 130V212', 13) + `<path d="M1090 246h34m-9 -5l10 5l-10 5" fill="none" stroke="${K}" stroke-width="${TEN}"/>` + `<path d="M980 192H962V212" fill="none" stroke="${K}" stroke-width="${TEN}"/>` + txt(930, 196, '90°', 'class="csn kota"');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Schéma vnitřní kanalizace">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'rozvinutý řez splaškovou kanalizací 1 : 100', 'class="csn nad"')}${txt(830, 90, 'půdorys svodného potrubí', 'class="csn nad"')}
  ${txt(1066, 266, 'směr toku', 'text-anchor="start"')}
  ${popis(330, 100, 'větrací potrubí', X, 124)}
  ${popis(400, 232, 'připojovací potrubí', 470, 290)}${txt(400, 252, 'DN 50, nevětrané, sklon 1 %')}
  ${popis(550, 205, 'umyvadlo', XU + 12, 240)}
  ${popis(400, 380, 'čisticí tvarovka', X + 6, 394)}
  ${popis(400, 425, 'odpadní potrubí DN 110', X, 420)}
  ${popis(560, 550, 'svodné potrubí DN 125, sklon 2 %', 548, 502)}
  ${popis(900, 420, 'revizní šachta', 1070, 480)}
  ${popis(1000, 160, 'přípojná větev', 980, 170)}
  ${txt(764, 440, 'upravený terén')}
  ${legenda([['beton', 'železobeton, beton'], ['zdivo', 'zdivo'], ['vata', 'tepelná izolace'], ['teren', 'rostlá zemina']], 40, 600, 560)}
  ${ramec('Splašková kanalizace', 'rozvinutý řez, půdorys', 'M 1:100')}
</svg>`;
};
ROOMS.push({
  id: 'd6', cislo: 14, nazev: 'Vnitřní kanalizace',
  vady: [
    {
      nazev: 'Malý sklon připojovacího potrubí', zona: [{x: 394, y: 210, w: 230, h: 48}, {x: 290, y: 282, w: 336, h: 16}],
      volby: ['připojovací potrubí potřebuje sklon aspoň 3 %, jinak se zanáší', 'připojovací potrubí má být vodorovné, sklon patří jen svodnému', 'sklon musí být aspoň 20 %, aby voda strhla i mastnotu'],
      duvod: 'Připojovací potrubí má mít sklon aspoň 3 %. Při 1 % voda teče pomalu a usazeniny ho ucpou.',
      oprava: 'Potrubí přeložit se sklonem aspoň 3 %.'
    }, {
      nazev: 'Dlouhé nevětrané potrubí', zona: [{x: 272, y: 324, w: 376, h: 36}, {x: 394, y: 236, w: 230, h: 22}, {x: 288, y: 280, w: 340, h: 20}],
      volby: ['nevětrané smí mít nejvýš 4 m, delší může vysát vodu ze sifonu', 'nevětrané potrubí musí mít aspoň 10 m, aby se v něm voda zklidnila', 'na délce nezáleží, potrubí jen musí být celé z litiny'],
      duvod: 'Od umyvadla k odpadu je 6 m. Nevětrané připojovací potrubí smí mít nejvýš 4 m. V delším vzniká podtlak, který vysaje zápachovou uzávěrku, a do místnosti jde zápach.',
      oprava: 'Umyvadlo přiblížit k odpadu, nebo potrubí odvětrat (pak smí mít až 10 m).'
    }, {
      nazev: 'Nízko ukončené větrací potrubí', zona: [{x: 262, y: 100, w: 36, h: 34}, {x: 184, y: 98, w: 60, h: 46}, {x: 326, y: 76, w: 146, h: 28}],
      volby: ['má končit asi 500 mm nad střechou, jinak ho zavalí sníh', 'větrací potrubí má končit pod střechou, v tepelné izolaci', 'větrací potrubí se má zaústit do nejbližšího komína'],
      duvod: 'Potrubí končí jen 200 mm nad střechou. Běžně se vyvádí 500 mm nad její rovinu, blíž než 3 m od okna ještě výš. Zasypané sněhem by nevětralo.',
      oprava: 'Větrací potrubí prodloužit na 500 mm nad rovinu střechy.'
    }, {
      nazev: 'Kolmá odbočka na svodném potrubí', zona: [{x: 924, y: 122, w: 76, h: 112}, {x: 996, y: 136, w: 140, h: 28}],
      volby: ['v kolmém napojení se tvoří usazeniny, odbočka má být 45° nebo 60°', 'větev se má napojit proti směru toku, aby se voda zpomalila', 'na svodné potrubí se žádná další větev napojit nesmí'],
      duvod: 'Větev je napojená v úhlu 90°. Voda naráží do protější stěny a usazují se nečistoty. Na svodném potrubí se používají šikmé odbočky 45° nebo 60°.',
      oprava: 'Osadit šikmou odbočku 45° ve směru toku a směr větve změnit kolenem do 45°.'
    }, {
      nazev: 'Malé krytí potrubí venku', zona: [{x: 836, y: 464, w: 76, h: 44}, {x: 742, y: 488, w: 306, h: 30}],
      volby: ['v zemi venku má být krytí 1 m, mělčí potrubí může zamrznout', 'svodné potrubí má vést po povrchu, aby se dalo snadno čistit', 'krytí venku má být nejvýš 300 mm, hlouběji potrubí praskne'],
      duvod: 'Potrubí má nad sebou jen 500 mm zeminy. Vně budovy je potřeba krytí aspoň 1 m, výjimečně 0,8 m, kvůli mrazu a zatížení shora.',
      oprava: 'Svodné potrubí uložit hlouběji, aby mělo venku krytí aspoň 1 m.'
    }
  ]
});
