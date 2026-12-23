/* Místnost 5: Okna a dveře. Svislý řez prahem balkonových dveří a balkonem 1 : 10 (1 px = 4 mm).
   Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
SCENES.m5csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, txt, popis, kotaV, ramec, legenda, hydroL} = CSN();
  const SL = 470, SH = 520;            // ŽB deska 200 mm (50 px), průběžná z interiéru na balkon
  const WX0 = 340, WX1 = 450;          // obvodová stěna 440 mm pod deskou
  const FL = 410;                      // čistá podlaha interiéru
  const BAL = 458;                     // povrch balkonu (dlažba), vodorovně
  let s = '';
  // interiér: podlaha – potěr a izolace na desce
  s += area(40, FL, 320, 30, 'beton') + area(40, FL + 30, 320, SL - FL - 30, 'vata');
  // deska průběžná bez ISO nosníku
  s += area(40, SL, 1000, SH - SL, 'beton');
  // stěna pod deskou (nižší podlaží), ETICS
  s += area(WX0, SH, WX1 - WX0, 70, 'zdivo') + area(WX1, SH, 40, 70, 'vata');
  // balkon: hydroizolace a dlažba bez spádu
  s += hydroL(WX1, SL - 4, 590) + `<rect x="${WX1}" y="${BAL}" width="590" height="8" fill="${barvy ? '#d9d0c2' : P}" stroke="${K}" stroke-width="${TEN}"/>`;
  // práh a rám balkonových dveří (plast), kotvený turbošroubem, spára jen PUR pěna
  s += `<rect x="360" y="${FL - 14}" width="84" height="14" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<rect x="372" y="110" width="66" height="${FL - 14 - 110}" fill="${barvy ? '#eef1f3' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<rect x="380" y="130" width="50" height="${FL - 14 - 150}" fill="${barvy ? '#d4e6f1' : P}" stroke="${K}" stroke-width="${TEN}"/>${ln(405, 130, 405, FL - 34, TEN)}`;
  s += `<path d="M366 104l-6 12l12 12l-6 12" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  // PUR pěna pod prahem (žlutá tečkovaná) bez pásek
  s += `<rect x="360" y="${FL - 1}" width="84" height="${SL - FL - 30 + 1}" fill="${barvy ? '#f6e27a' : P}" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="2 3"/>`;
  // turbošrouby
  s += [380, 425].map(x => `${ln(x, FL - 14, x, SL + 18, 2.2)}${ln(x - 4, FL - 14, x + 4, FL - 14, 2.2)}`).join('');
  // zábradlí: sloupek a vodorovná výplň s mezerami 250 mm (62 px)
  const ZX = 1000, ZT = BAL - 250;
  s += `<rect x="${ZX}" y="${ZT}" width="10" height="${SH - ZT}" fill="${barvy ? '#c9d3dc' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  for (let y = BAL - 62; y > ZT + 10; y -= 62) s += `<rect x="${ZX - 6}" y="${y - 3}" width="6" height="6" fill="${K}"/>`;
  s += `<rect x="${ZX - 20}" y="${ZT - 10}" width="40" height="10" fill="${barvy ? '#c9d3dc' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += kotaV(1090, BAL - 124, BAL - 62, '250') + kotaV(1130, ZT - 10, BAL, '1 000');
  // obrys styku se vzduchem
  s += `<path d="M${WX1 + 40} 590V${SH}H1040V${SL}" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez balkonovými dveřmi a balkonem">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'řez C–C balkonovými dveřmi 1 : 10', 'class="csn nad"')}
  ${txt(60, 150, 'interiér', 'class="csn nad"')}${txt(700, 150, 'balkon', 'class="csn nad"')}
  ${popis(470, 220, 'balkonové dveře, plastový rám', 410, 250)}
  ${popis(470, 300, 'připojovací spára: jen PUR pěna', 400, 445)}
  ${popis(470, 340, 'kotvení turbošrouby', 425, 430)}
  ${popis(580, 400, 'dlažba na balkonu – vodorovně, spád 0 %', 700, 462)}
  ${popis(530, 548, 'ŽB deska průběžná z interiéru na balkon', 470, 500)}
  ${popis(860, 180, 'zábradlí, vodorovná výplň po 250 mm', 1000, 300, true)}
  ${popis(60, 400, 'podlaha: potěr, EPS', 120, 430)}
  ${legenda([['beton', 'železobeton, potěr'], ['zdivo', 'zdivo'], ['vata', 'tepelná izolace'], ['hydro', 'izolace proti vodě']], 40, 600, 560)}
  ${ramec('Fáze 5: Okna a dveře', 'řez C–C', 'M 1:10')}
</svg>`;
};

ROOMS.push({
  id: 'm5', cislo: 5, nazev: 'Okna a dveře',
  uvod: 'Okenáři osadili balkonové dveře a klempíř dokončil balkon. Před převzetím zkontrolujte řez prahem a balkonem a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm5-v1', nazev: 'Připojovací spára jen z PUR pěny', cislice: 3, proc: 'ze 3 vrstev spáry',
      zona: [{x: 356, y: 405, w: 92, h: 30}, {x: 466, y: 275, w: 270, h: 30}, {x: 356, y: 435, w: 92, h: 28}],
      oprava: 'Spáru utěsnit ve třech rovinách: uvnitř parotěsná páska, uprostřed izolační pěna, venku difúzně otevřená páska.',
      otazky: [
        {k: 'Z07-06', q: 'Spára pod prahem je vyplněná jen PUR pěnou. Jak se správně utěsní připojovací spára okna?', c: ['uvnitř parotěsná páska, ve spáře izolační pěna, venku difúzně otevřená páska', 'uvnitř difúzně otevřená páska, ve spáře izolační pěna, venku parotěsná páska', 'jen PUR pěnou po celé hloubce spáry, pásky nejsou potřeba', 'jen silikonovým tmelem po obvodu rámu zvenku i zevnitř'], x: 'Pravidlo: <b>uvnitř těsněji než venku</b>, aby pára mohla ven.'}
      ]
    },
    {
      id: 'm5-v2', nazev: 'Rám kotvený jen turbošrouby', cislice: 0, proc: 'číslice za vadu',
      zona: [{x: 410, y: 322, w: 150, h: 26}, {x: 560, y: 315, w: 85, h: 33}, {x: 374, y: 394, w: 14, h: 96}, {x: 418, y: 394, w: 14, h: 66}],
      oprava: 'Rám kotvit kotevními plechy (případně v kombinaci s turbošrouby podle výrobce), aby mohl dilatovat.',
      otazky: [
        {k: 'Z07-07', q: 'Rám dveří je kotvený jen turbošrouby. Proč norma nedoporučuje kotvit okna jen turbošrouby?', c: ['neumožňují dilataci rámu', 'jsou příliš drahé', 'nedrží v cihelném zdivu', 'rychle rezaví'], x: 'Turbošroub drží rám natvrdo – <b>nemůže dilatovat</b>. Lepší kotvicí plechy.'}
      ]
    },
    {
      id: 'm5-v3', nazev: 'Balkon bez spádu', cislice: 2, proc: 'z 1–2 %',
      zona: [{x: 450, y: 452, w: 545, h: 22}, {x: 576, y: 375, w: 345, h: 30}],
      oprava: 'Nášlapnou vrstvu balkonu vyspádovat 1–2 % od domu, s okapním plechem a hydroizolací pod dlažbou.',
      otazky: [
        {k: 'Z08-05', q: 'Dlažba balkonu je vodorovná. Jaký spád má mít nášlapná vrstva balkonu?', c: ['1–2 %', '0 % – vodorovně', '5–8 %', '10 %'], x: 'Voda musí odtékat od domu – <b>1–2 %</b>.'}
      ]
    },
    {
      id: 'm5-v4', nazev: 'Tepelný most v konzole balkonu', cislice: 4, proc: 'číslice za vadu',
      zona: [{x: 430, y: 476, w: 90, h: 44}, {x: 526, y: 523, w: 345, h: 30}, {x: 520, y: 476, w: 480, h: 44}],
      oprava: 'Konzolu balkonu oddělit od stropní desky ISO nosníkem (např. Isokorb) v rovině tepelné izolace stěny.',
      otazky: [
        {k: 'Z08-08', q: 'Deska balkonu je průběžná ze stropu bez přerušení. K čemu slouží ISO nosník (např. Schöck Isokorb) u balkonu?', c: ['přerušuje tepelný most mezi stropem a konzolou balkonu', 'nese zábradlí balkonu a přenáší z něj vodorovné síly', 'odvádí dešťovou vodu z balkonu do svodu', 'tlumí kročejový hluk šířený z balkonu do bytu'], x: 'Vložená izolace s nerezovou výztuží <b>přeruší tepelný most</b> – kout pod stropem nebude plesnivět.'}
      ]
    },
    {
      id: 'm5-v5', nazev: 'Velké mezery ve výplni zábradlí', cislice: 1, proc: 'ze 180 mm',
      zona: [{x: 985, y: 200, w: 30, h: 258}, {x: 1075, y: 326, w: 30, h: 70}, {x: 550, y: 155, w: 315, h: 30}],
      oprava: 'Doplnit výplň zábradlí tak, aby vodorovné mezery byly nejvýše 180 mm (svislé 120 mm).',
      otazky: [
        {k: 'Z08-11', q: 'Vodorovné mezery ve výplni zábradlí mají 250 mm. Jak široké mohou být nejvýše vodorovné mezery v zábradelní výplni (volný přístup osob)?', n: 180, u: 'mm', x: 'Svislé mezery 120 mm, <b>vodorovné 180 mm</b>.'}
      ]
    }
  ]
});
