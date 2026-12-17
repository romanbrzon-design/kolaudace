/* Místnost 1: Základy a hydroizolace.
   Otázky jsou převzaté z Chytrolínců (6. úroveň, Pozemní stavitelství): pole k = ID otázky v původní databázi.
   Formát otázky: q text · c:[správně, špatně…] výběr · n:číslo, u:jednotka, r:[od,do] · m:[správné], w:[špatné] (any = stačí jedna) · x vysvětlení.
   zona = klikací oblasti (obdélníky) v jednotkách SVG scény (viewBox 1200 × 720). */
ROOMS.push({
  id: 'm1',
  cislo: 1,
  nazev: 'Základy a hydroizolace',
  uvod: 'Stavbyvedoucí hlásí: základy hotové, izolace natavená, můžeme zasypat. Než podepíšete převzetí, projděte řez a najděte všech 5 vad.',
  limitSec: 600,
  body: 10,
  vady: [
    {
      id: 'm1-v1', nazev: 'Mělké založení', cislice: 2, proc: '2 kritéria: nezámrzná hloubka a typ zeminy',
      zona: [{x: 340, y: 300, w: 290, h: 160}],
      oprava: 'Prohloubit základ pod nezámrznou hloubku podle lokality a zeminy (podbetonování), v jílech hlouběji podle geologického průzkumu.',
      otazky: [
        {k: '5', q: 'Základová spára je 0,50 m pod terénem. Do jaké hloubky je nutné zakládat stavbu?', m: ['dle nezámrzné hloubky', 'dle typu zeminy'], w: ['500 mm', '800 mm', '1 000 mm'], x: 'Jedno číslo pro všechny stavby neexistuje. Rozhoduje, <b>kam až půda promrzá</b> a <b>jaká zemina</b> pod stavbou je.'},
        {k: '41', q: 'Na čem záleží nezámrzná hloubka?', m: ['klimatické podmínky / nadmořská výška', 'druh zeminy', 'hladina podzemní vody'], w: ['počet podlaží', 'barva fasády', 'tloušťka zdiva'], any: 1, x: 'Jde o to, jak hluboko promrzne půda. Záleží tedy na <b>podnebí, zemině a vodě</b> v ní, ne na domě.'}
      ]
    },
    {
      id: 'm1-v2', nazev: 'Izolace nevytažená nad terén', cislice: 3, proc: 'ze 300 mm',
      zona: [{x: 340, y: 180, w: 100, h: 88}],
      oprava: 'Doplnit pás a vytáhnout svislou izolaci aspoň 300 mm nad upravený terén, chránit ji soklovou izolací a ukončit lištou.',
      otazky: [
        {k: '27', q: 'Svislá izolace končí v úrovni terénu. Jaká je minimální výška vytažení hydroizolace základů nad terén?', n: 300, u: 'mm', x: 'Chrání zdivo před odstřikující vodou a sněhem, proto se vytahuje aspoň <b>300 mm</b> nad terén.'},
        {k: 'Z11-09', q: 'O kolik nejméně musí být svislá hydroizolace vytažena nad hladinu podzemní vody?', n: 300, u: 'mm', x: 'Bezpečnostní úsek nad HPV aspoň <b>300 mm</b>.'}
      ]
    },
    {
      id: 'm1-v3', nazev: 'Ostrý kout pod asfaltovým pásem', cislice: 5, proc: 'z r = 50 mm',
      zona: [{x: 350, y: 268, w: 80, h: 32}],
      oprava: 'Kout vyspravit maltou do zaoblení (fabion) r = 50 mm a pás přes něj znovu natavit.',
      otazky: [
        {k: 'P06-15', q: 'Pás je v koutě ostře zalomený. Jakým poloměrem se zaoblují kouty pod asfaltovou hydroizolací?', n: 50, u: 'mm', x: 'Pás by se v ostrém koutě zlomil – kouty se zaoblí <b>r = 50 mm</b>.'},
        {k: 'Z11-02', q: 'Jaké asfaltové pásy se používají na hydroizolaci spodní stavby?', c: ['pásy typu S z modifikovaného asfaltu (SBS, APP)', 'pásy z oxidovaného asfaltu typu A', 'pásy typu R', 'jakékoli'], x: 'Spodní stavba = <b>typ S, modifikované</b>, oxidované spíš ne.'}
      ]
    },
    {
      id: 'm1-v4', nazev: 'Nechráněná svislá izolace', cislice: 1, proc: 'ze 100 mm přizdívky',
      zona: [{x: 170, y: 262, w: 168, h: 88}],
      oprava: 'Před zásypem chránit svislou izolaci přizdívkou, deskami XPS nebo nopovou fólií, zasypávat po vrstvách bez velkých kamenů.',
      otazky: [
        {k: 'Z11-12', q: 'Zásyp s kameny leží přímo na izolaci. Čím se chrání svislá hydroizolace spodní stavby?', c: ['přizdívkou, deskami XPS nebo nopovou fólií', 'omítkou', 'sádrokartonem', 'nechrání se'], x: 'Ochrana: <b>přizdívka (100 mm), XPS, nopová fólie</b>.'},
        {k: 'Z11-06', q: 'Čím se chrání fólie hydroizolace proti mechanickému poškození?', c: ['geotextilií (min. 500 g/m²)', 'polystyrenem tl. 5 mm', 'asfaltovým nátěrem', 'nechrání se'], x: 'Pod i nad fólii patří <b>geotextilie</b> aspoň 500 g/m².'}
      ]
    },
    {
      id: 'm1-v5', nazev: 'Drenáž bez spádu', cislice: 0, proc: 'z 0,5 %',
      zona: [{x: 40, y: 540, w: 520, h: 150}, {x: 262, y: 352, w: 76, h: 28}],
      oprava: 'Drenáž přeložit ve štěrku 16/32 se spádem aspoň 0,5 % (lépe 1 %) k šachtici, šachtice v rozích a koutech.',
      otazky: [
        {k: 'Z11-10', q: 'Drenáž leží vodorovně. Jaký nejmenší sklon má mít drenážní potrubí kolem budovy?', c: ['0,5 % (lépe 1 %)', '0 %', '5 %', '10 %'], x: 'Drenáž ve štěrku 16/32 se spádem <b>min. 0,5 %</b>.'},
        {k: 'Z11-11', q: 'Kde musí být na liniové drenáži kontrolní a čisticí šachtice?', c: ['v rozích a koutech budovy, nejvýše po 50 m', 'jen na konci', 'každé 2 m', 'nejsou potřeba'], x: 'Každá větev musí jít <b>vyčistit</b> – šachtice v rozích, max. po 50 m.'}
      ]
    }
  ]
});
