/* Místnost 1: Základy a hydroizolace.
   Otázky jsou převzaté z Chytrolínců (6. úroveň, Pozemní stavitelství): pole k = ID otázky v původní databázi.
   Formát otázky: q text · c:[správně, špatně…] výběr · n:číslo, u:jednotka, r:[od,do] · m:[správné], w:[špatné] (any = stačí jedna) · x vysvětlení.
   zona = klikací oblasti (obdélníky) v jednotkách SVG scény (viewBox 1200 × 720). */
ROOMS.push({
  id: 'm1',
  cislo: 1,
  nazev: 'Základy a hydroizolace',
  uvod: 'Stavbyvedoucí hlásí: základy hotové, izolace natavená, podkladní beton vylitý, můžeme zasypat. Než podepíšete převzetí, projděte řez a najděte všech 5 vad.',
  limitSec: 600,
  body: 10,
  vady: [
    {
      id: 'm1-v1', nazev: 'Hydroizolace nevytažená nad terén', cislice: 3, proc: 'ze 300 mm',
      zona: [{x: 330, y: 200, w: 90, h: 58}, {x: 165, y: 165, w: 175, h: 28}],
      oprava: 'Navázat pás a vytáhnout hydroizolaci po líci zdiva aspoň 300 mm nad upravený terén, chránit ji soklovou izolací a ukončit lištou.',
      otazky: [
        {k: '27', q: 'Hydroizolace končí ve spáře pod zdivem, jen 165 mm nad terénem. Jaká je minimální výška vytažení hydroizolace nad terén?', n: 300, u: 'mm', x: 'Chrání zdivo před odstřikující vodou a sněhem, proto se vytahuje aspoň <b>300 mm</b> nad terén.'},
        {k: 'Z11-09', q: 'O kolik nejméně musí být svislá hydroizolace vytažena nad hladinu podzemní vody?', n: 300, u: 'mm', x: 'Bezpečnostní úsek nad HPV aspoň <b>300 mm</b>.'}
      ]
    },
    {
      id: 'm1-v2', nazev: 'Chybí tepelná izolace soklu a základu', cislice: 1, proc: 'z 1 m pod terénem',
      zona: [{x: 335, y: 260, w: 55, h: 100}],
      oprava: 'Na sokl a základ nalepit perimetrickou izolaci (XPS) aspoň 1 m pod terén, chránit ji a teprve potom zasypat.',
      otazky: [
        {k: 'P06-16', q: 'Sokl a základ nemají žádnou tepelnou izolaci. Do jaké hloubky pod terénem musí stěna splňovat stejné tepelnětechnické požadavky jako nad terénem?', c: ['1 m', '0,3 m', 'až k základové spáře', 'nikde, pod terénem se neizoluje'], x: 'Požadavky platí ještě <b>1 m pod terénem</b>, jinak vzniká tepelný most.'},
        {k: '17', q: 'Proč vzniká v místě neizolovaného betonového soklu tepelný most? Seřaďte materiály od nejhoršího po nejlepší tepelný vodič.', c: ['tepelná izolace → zdivo → beton → hliník', 'hliník → beton → zdivo → tepelná izolace', 'tepelná izolace → beton → zdivo → hliník', 'zdivo → tepelná izolace → hliník → beton'], x: 'Beton vede teplo mnohem lépe než <b>izolace</b> i zdivo, proto bez izolace soklem uniká teplo.'}
      ]
    },
    {
      id: 'm1-v3', nazev: 'Mělké založení', cislice: 2, proc: '2 kritéria: nezámrzná hloubka a typ zeminy',
      zona: [{x: 395, y: 335, w: 200, h: 50}, {x: 285, y: 280, w: 30, h: 80}, {x: 8, y: 474, w: 420, h: 32}, {x: 557, y: 305, w: 78, h: 30}, {x: 596, y: 405, w: 245, h: 30}],
      oprava: 'Prohloubit základ pod nezámrznou hloubku podle lokality a zeminy (podbetonování), v jílech hlouběji podle geologického průzkumu.',
      otazky: [
        {k: '5', q: 'Základová spára je jen 0,49 m pod terénem. Do jaké hloubky je nutné zakládat stavbu?', m: ['dle nezámrzné hloubky', 'dle typu zeminy'], w: ['500 mm', '800 mm', '1 000 mm'], x: 'Jedno číslo pro všechny stavby neexistuje. Rozhoduje, <b>kam až půda promrzá</b> a <b>jaká zemina</b> pod stavbou je.'},
        {k: '41', q: 'Na čem záleží nezámrzná hloubka?', m: ['klimatické podmínky / nadmořská výška', 'druh zeminy', 'hladina podzemní vody'], w: ['počet podlaží', 'barva fasády', 'tloušťka zdiva'], any: 1, x: 'Jde o to, jak hluboko promrzne půda. Záleží tedy na <b>podnebí, zemině a vodě</b> v ní, ne na domě.'}
      ]
    },
    {
      id: 'm1-v4', nazev: 'Tenká tepelná izolace podlahy', cislice: 5, proc: 'z 50 mm',
      zona: [{x: 460, y: 214, w: 740, h: 18}, {x: 615, y: 70, w: 330, h: 28}],
      oprava: 'Tloušťku tepelné izolace podlahy navrhnout výpočtem podle požadovaného součinitele prostupu tepla U (ČSN 73 0540-2), u RD obvykle 120 až 200 mm.',
      otazky: [
        {k: '15', q: 'Tepelná izolace podlahy má jen 50 mm. Tloušťka se navrhuje výpočtem součinitele prostupu tepla. Jak se U spočítá?', c: ['U = 1 / R_T, kde R_T = R_si + Σ(d/λ) + R_se', 'U = Σ(d · λ), kde d je tloušťka každé vrstvy', 'U = R_si + Σ(d/λ) + R_se, tedy přímo součet odporů', 'U = λ · R_T, kde R_T je odpor celé konstrukce'], x: 'Sečti odpory všech vrstev (d/λ) a odpory při přestupu tepla. U je <b>převrácená hodnota</b> součtu, takže tenká izolace = velké U.'},
        {k: '16', q: 'Co je to tepelná vodivost?', c: ['schopnost materiálu vést teplo – λ [W/(m·K)]', 'teplo naakumulované v materiálu – c [J/(kg·K)]', 'odpor konstrukce proti průchodu tepla – R [m²·K/W]', 'teplota rosného bodu – θ [°C]'], x: 'Značí se λ. Čím menší λ a čím větší tloušťka, tím lépe vrstva izoluje.'}
      ]
    },
    {
      id: 'm1-v5', nazev: 'Oxidovaný asfaltový pás ve spodní stavbě', cislice: 7, proc: 'číslice za vadu',
      zona: [{x: 670, y: 98, w: 330, h: 30}, {x: 460, y: 231, w: 740, h: 10, skryta: 1}],
      oprava: 'Hydroizolaci spodní stavby provést z pásů typu S z modifikovaného asfaltu (SBS, APP).',
      otazky: [
        {k: 'Z11-02', q: 'V popisu je hydroizolace z oxidovaného asfaltového pásu. Jaké pásy se používají na hydroizolaci spodní stavby?', c: ['pásy typu S z modifikovaného asfaltu (SBS, APP)', 'pásy typu A z oxidovaného asfaltu s lepenkou', 'pásy typu R se skelným rounem, bez kotvení', 'jakékoli asfaltové pásy, typ nerozhoduje'], x: 'Spodní stavba = <b>typ S, modifikované</b>, oxidované spíš ne.'}
      ]
    }
  ]
});
