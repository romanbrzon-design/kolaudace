/* Místnost 4: Krov, střecha a komín. Příčný řez hřebenem s komínem 1 : 50 (100 px = 1 m… zjednodušeno: 200 px = 1 m ve svislé ose komína).
   Kreslí se v měřítku 1 : 20 (200 px = 1 m). Otázky z Chytrolínců (pole k = ID otázky). */
SCENES.m4csn = () => {
  const {K, P, TEN, OBR, VTL, ln, F, RAL, barvy, pod, area, poly, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const HX = 640, HY = 200, SL = .55;                     // hřeben a sklon (tg ≈ 29°)
  const yS = x => HY + Math.abs(x - HX) * SL;             // horní líc krytiny
  const T = 34;                                            // tloušťka krokve + krytiny ve svislici
  const KX0 = 400, KX1 = 480, KT = 140;                    // komín: 1,2 m od hřebene, ústí 300 mm nad hřebenem (60 px)
  const STR = 480;                                         // strop (horní líc)
  let s = '';
  // krokve (dřevo) v řezu – pás pod krytinou, levá a pravá strana; komín je prochází
  const pas = (xa, xb) => poly([[xa, yS(xa)], [xb, yS(xb)], [xb, yS(xb) + T], [xa, yS(xa) + T]], 'drevo', OBR);
  s += pas(120, KX0 - 12) + pas(KX1 + 4, HX) + pas(HX, 1160);
  // výměna u komína jen 20 mm (4 px) od líce
  s += area(KX1 + 4, yS(KX1 + 4) - 2, 18, 56, 'drevo');
  s += area(KX0 - 30, yS(KX0 - 30) - 4, 18, 56, 'drevo');
  // vaznice (pod krokvemi) a sloupky
  const vaz = x => area(x - 16, yS(x) + T, 32, 40, 'drevo') + area(x - 8, yS(x) + T + 40, 16, STR - yS(x) - T - 40, 'drevo');
  s += vaz(270) + vaz(1010);
  // strop – ŽB deska zabetonovaná ke komínu bez dilatace
  s += area(60, STR, KX0 - 60, 40, 'beton') + area(KX1, STR, 1180 - KX1, 40, 'beton');
  // komín: plášť zdivo, průduch, krycí deska jen 50 mm (10 px)
  s += area(KX0, KT + 10, KX1 - KX0, 560 - KT - 10, 'zdivo', 0);
  s += `<rect x="${KX0 + 20}" y="${KT}" width="${KX1 - KX0 - 40}" height="${560 - KT}" fill="${P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += `<path d="M${KX0} 560V${KT + 10}H${KX1}V560" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  s += area(KX0 - 12, KT, KX0 + 20 - (KX0 - 12), 10, 'beton') + area(KX1 - 20, KT, KX1 + 12 - (KX1 - 20), 10, 'beton');
  // obrys krytiny (styk se vzduchem)
  s += `<path d="M120 ${yS(120)}L${KX0 - 12} ${yS(KX0 - 12)}M${KX1} ${yS(KX1)}L${HX} ${HY}L1160 ${yS(1160)}" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  // úroveň hřebene a kóta převýšení
  s += ln(KX1 + 10, HY, HX + 30, HY, TEN, 'stroke-dasharray="20 4 2 4"');
  s += kotaV(560, KT, HY, '300') + kotaH(110, KX1, HX, '800');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez hřebenem střechy s komínem">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}
  ${txt(40, 60, 'řez B–B hřebenem s komínem 1 : 20', 'class="csn nad"')}
  ${popis(40, 120, 'krycí deska komínové hlavy tl. 50 mm', 420, 145)}
  ${popis(700, 150, 'úroveň hřebene', 650, 200)}
  ${popis(530, 360, 'výměna 20 mm od líce komína', 495, 300)}
  ${popis(900, 245, 'vaznice 100/160', 900, 302)}
  ${popis(1120, 420, 'krokev 160/200', 1010, 380, true)}
  ${popis(120, 440, 'krokev 160/200', 270, 405)}
  ${popis(500, 545, 'stropní deska zabetonovaná ke komínu', 476, 500)}
  ${popis(40, 575, 'třívrstvý komín, průduch Ø 160', 440, 540)}
  ${legenda([['zdivo', 'komínové tvárnice'], ['beton', 'železobeton'], ['drevo', 'dřevo']], 40, 608)}
  ${ramec('Fáze 4: Krov, střecha a komín', 'řez B–B', 'M 1:20')}
</svg>`;
};

ROOMS.push({
  id: 'm4', cislo: 4, nazev: 'Krov, střecha a komín',
  uvod: 'Tesaři hlásí krov hotový a pokrývači chtějí začít s krytinou. Zkontrolujte řez hřebenem s komínem a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm4-v1', nazev: 'Nízké ústí komína nad hřebenem', cislice: 6, proc: 'z 650 mm',
      zona: [{x: 480, y: 120, w: 170, h: 86}, {x: 696, y: 125, w: 140, h: 30}, {x: 480, y: 84, w: 170, h: 36}],
      oprava: 'Komín nadezdít tak, aby ústil aspoň 650 mm nad hřebenem (komín je blíž než 2 m od hřebene).',
      otazky: [
        {k: 'Z06-12', q: 'Komín je 0,8 m od hřebene a ústí jen 300 mm nad ním. Jak vysoko nad hřebenem musí ústit komín, který je od hřebene šikmé střechy blíž než 2 m?', n: 650, u: 'mm', x: 'Do 2 m od hřebene: <b>650 mm nad hřebenem</b>. Dál od hřebene se uplatní větrný úhel 10°.'},
        {k: 'Z06-13', q: 'Jak vysoko nad atikou ploché střechy musí ústit komín?', n: 1000, u: 'mm', x: 'Na ploché střeše aspoň <b>1,0 m</b> (1 000 mm) nad atikou.'}
      ]
    },
    {
      id: 'm4-v2', nazev: 'Dřevo příliš blízko komína', cislice: 5, proc: 'z 50 mm',
      zona: [{x: 480, y: 250, w: 30, h: 70}, {x: 526, y: 335, w: 245, h: 30}, {x: 480, y: 320, w: 30, h: 18}, {x: 368, y: 338, w: 34, h: 66}],
      oprava: 'Výměnu odsadit aspoň 50 mm od omítnutého líce komína a mezeru vyplnit nehořlavou izolací.',
      otazky: [
        {k: 'Z06-15', q: 'Výměna krovu je 20 mm od komína. Jaká je nejmenší vzdálenost dřevěného prvku od omítnutého líce komína?', c: ['50 mm', '0 mm', '5 mm', '1 000 mm'], x: 'Dřevo musí být od omítnutého komína aspoň <b>50 mm</b>.'}
      ]
    },
    {
      id: 'm4-v3', nazev: 'Strop pevně spojený s komínem', cislice: 2, proc: 'číslice za vadu',
      zona: [{x: 370, y: 470, w: 140, h: 60}, {x: 496, y: 520, w: 320, h: 30}],
      oprava: 'Mezi stropem a komínem vytvořit dilataci 20–30 mm vyplněnou nehořlavou minerální vlnou, strop nesmí na komín přenášet zatížení.',
      otazky: [
        {k: 'Z06-14', q: 'Stropní deska je zabetonovaná ke komínu. Smí být komínové těleso spojeno se stropní konstrukcí?', c: ['ne, musí být oddilatováno (spára vyplněná minerální vlnou)', 'ano, strop se do komínového tělesa pevně kotví', 'ano, pokud je strop betonový a komín je postavený z cihel', 'jen u nerezových komínů, u zděných ne'], x: 'Strop se nesmí o komín opírat – <b>dilatace 2–3 cm</b> vyplněná nehořlavou vlnou.'}
      ]
    },
    {
      id: 'm4-v4', nazev: 'Tenká krycí deska komínové hlavy', cislice: 8, proc: 'z 80 mm',
      zona: [{x: 384, y: 130, w: 112, h: 28}, {x: 36, y: 95, w: 320, h: 28}],
      oprava: 'Krycí desku komínové hlavy provést aspoň 80 mm tlustou ve spádu od průduchu s okapničkou.',
      otazky: [
        {k: 'Z06-19', q: 'Krycí deska komínové hlavy má 50 mm. Jak silná musí být nejméně betonová krycí deska komínové hlavy?', n: 80, u: 'mm', x: 'Deska komínové hlavy aspoň <b>80 mm</b>, ve spádu od průduchu.'}
      ]
    },
    {
      id: 'm4-v5', nazev: 'Zaměněné popisy krokve a vaznice', cislice: 9, proc: 'číslice za vadu',
      zona: [{x: 890, y: 222, w: 150, h: 30}, {x: 940, y: 392, w: 190, h: 34}, {x: 110, y: 412, w: 150, h: 34}, {x: 250, y: 432, w: 40, h: 48}, {x: 988, y: 432, w: 42, h: 48}, {x: 885, y: 285, w: 50, h: 50}, {x: 990, y: 365, w: 40, h: 27}],
      oprava: 'Opravit popisy ve výkresu: šikmé prvky ve spádu jsou krokve, vodorovné podélné nosníky pod nimi jsou vaznice.',
      otazky: [
        {k: '29', q: 'Ve výkresu jsou prvky krovu popsané obráceně. Jaký je rozdíl mezi krokví a vaznicí?', c: ['krokev je šikmá ve spádu střechy, vaznice je vodorovný nosník pod krokvemi', 'krokev je vodorovný nosník pod vaznicemi, vaznice je šikmá ve spádu střechy', 'krokev je ocelový nosník, vaznice dřevěný trám ve stejném směru', 'obojí jsou svislé sloupky krovu, liší se jen průřezem a délkou'], x: '<b>Krokev</b> jde šikmo po spádu střechy. <b>Vaznice</b> leží vodorovně podél domu a krokve podpírá.'}
      ]
    }
  ]
});
