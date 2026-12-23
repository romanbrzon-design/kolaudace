/* Místnost 2: Zdivo. Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
ROOMS.push({
  id: 'm2',
  cislo: 2,
  nazev: 'Zdivo',
  uvod: 'Zedníci hlásí: obvodové zdivo přízemí je hotové, můžeme betonovat věnec. Prohlédněte pohled, řez i detail a najděte všech 5 vad.',
  limitSec: 600,
  body: 10,
  vady: [
    {
      id: 'm2-v1', nazev: 'Nedostatečný převaz styčných spár', cislice: 4, proc: 'z 1/4 cihly',
      zona: [{x: 160, y: 310, w: 220, h: 50}, {x: 466, y: 520, w: 295, h: 30}],
      oprava: 'Řadu rozebrat a přezdít s převazem aspoň 1/4 délky tvárnice, u broušených tvárnic podle kladečského plánu výrobce.',
      otazky: [
        {k: 'Z01-09', q: 'Spáry v jedné řadě jsou posunuté jen o 25 mm. O kolik se musí nejméně převazovat styčné spáry cihelného zdiva?', c: ['o 1/4 cihly', 'o 1/10 cihly', 'vůbec, stačí malta', 'o celou délku cihly'], x: 'Styčné spáry se převazují aspoň o <b>1/4 cihly</b>. Jinak se zdivo chová jako svislé sloupky a praská.'}
      ]
    },
    {
      id: 'm2-v2', nazev: 'Promaltovaná styčná spára P+D', cislice: 0, proc: 'z 0 mm malty ve styčné spáře',
      zona: [{x: 315, y: 210, w: 30, h: 50}, {x: 456, y: 495, w: 235, h: 30}],
      oprava: 'U tvárnic P+D styčnou spáru nemaltovat, tvárnice jen zasunout perem do drážky; větší mezery doplnit podle výrobce.',
      otazky: [
        {k: 'Z01-14', q: 'Styčná spára mezi tvárnicemi je vyplněná maltou. Co znamená u cihel označení P+D?', c: ['pero a drážka – styčná spára bez malty', 'pálená a děrovaná – cihla s otvory', 'pevnost a dutiny – údaj o únosnosti', 'přesná a dvojitá – broušená cihla'], x: 'Tvárnice se do sebe <b>zasunou perem do drážky</b>, styčná spára se nemaltuje.'},
        {k: 'Z03-16', q: 'Proč se u jednovrstvého zdiva z tepelněizolačních tvárnic nemaltuje styčná spára?', c: ['promaltovaná spára by byla tepelný most', 'malta by se do úzké spáry nevešla', 'kvůli rychlejšímu tuhnutí ložné malty', 'kvůli lepší neprůzvučnosti zdiva'], x: 'Malta vede teplo – tvárnice mají <b>P+D</b> a styčná spára zůstává bez malty.'}
      ]
    },
    {
      id: 'm2-v3', nazev: 'Tlustá ložná spára u broušených tvárnic', cislice: 1, proc: 'z 1 mm',
      zona: [{x: 900, y: 110, w: 260, h: 230}, {x: 780, y: 288, w: 48, h: 44}, {x: 774, y: 332, w: 36, h: 24}],
      oprava: 'Broušené tvárnice zdít na tenkovrstvou maltu nebo zdicí pěnu se spárou asi 1 mm; jen první řadu do vyrovnávací MVC.',
      otazky: [
        {k: 'Z01-10', q: 'Ložná spára v detailu má 10 mm. Jak tlustá má být ložná spára u broušených cihel?', c: ['asi 1 mm (tenkovrstvá malta nebo zdicí pěna)', 'asi 10–12 mm (běžná zdicí malta MVC)', 'asi 20 mm (tepelněizolační malta)', 'bez spáry, cihly se kladou na sucho bez ničeho'], x: 'Broušené cihly jsou přesné – stačí spára <b>cca 1 mm</b>. První řada ale do MVC tl. min. 10 mm.'},
        {k: 'Z01-15', q: 'Jak tlustá je ložná spára u přesných pórobetonových tvárnic (YTONG)?', c: ['1–3 mm (tenké maltové lože)', '10–12 mm (běžné maltové lože)', '20–30 mm (silné maltové lože)', 'bez spáry, tvárnice na sucho'], x: 'Přesné tvárnice se lepí na <b>tenké lože 1–3 mm</b>.'}
      ]
    },
    {
      id: 'm2-v4', nazev: 'Zdění v mrazu na namrzlý podklad', cislice: 8, proc: 'číslice za vadu',
      zona: [{x: 900, y: 360, w: 260, h: 110}],
      oprava: 'Zdivo zděné v mrazu posoudit a případně rozebrat, za mrazu nezdít, materiál i podklad chránit a zdivo zakrývat.',
      otazky: [
        {k: 'Z02-08', q: 'Podle deníku se zdilo při −3 °C na podklad s námrazou. Smí se zdít ze zmrzlých materiálů nebo na zmrzlý podklad?', c: ['ne, nesmí', 'ano, pokud se do malty přidá cement', 'ano, při mrazu do −5 °C', 'ano, malta zamrznutí nevadí'], x: 'Zmrzlá malta netuhne – ze zmrzlých materiálů ani na zmrzlý podklad <b>se zdít nesmí</b>.'}
      ]
    },
    {
      id: 'm2-v5', nazev: 'Dozdívka z CP na cementovou maltu', cislice: 6, proc: 'číslice za vadu',
      zona: [{x: 40, y: 258, w: 112, h: 152}, {x: 36, y: 495, w: 400, h: 30}],
      oprava: 'Dozdívku vybourat a vyzdít z tvárnic stejného systému; kde je nutné jiné zdivo, použít maltu MVC a vyřešit tepelný most.',
      otazky: [
        {k: 'Z01-05', q: 'Dozdívka je z cihel plných na čistě cementovou maltu. Jaká je hlavní nevýhoda čistě cementové malty?', c: ['křehkost – při nerovnoměrném zatížení praská', 'malá pevnost – nehodí se do nosného zdiva', 'dlouhé tuhnutí – plnou pevnost má až po 90 dnech', 'nelze ji použít ve venkovním prostředí'], x: 'Cementová malta je pevná, ale <b>křehká</b>, proto se přidává trochu vápna.'},
        {k: 'Z01-04', q: 'Která malta se nejčastěji používá na zdění?', c: ['vápenocementová (MVC)', 'vápenná (MV)', 'cementová (MC)', 'sádrovápenná (MVS)'], x: 'MVC má pevnost 1–2,5 MPa a málo se stlačuje – <b>nejčastější na zdění</b>.'}
      ]
    }
  ]
});
