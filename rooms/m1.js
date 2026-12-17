/* Místnost 1: Základy a hydroizolace.
   Otázky jsou převzaté z Chytrolínců (6. úroveň, Pozemní stavitelství): pole k = ID otázky v původní databázi.
   Formát otázky: q text · c:[správně, špatně…] výběr · n:číslo, u:jednotka, r:[od,do] · m:[správné], w:[špatné] (any = stačí jedna) · x vysvětlení.
   zona = klikací oblasti (obdélníky) v jednotkách SVG scény (viewBox 1200 × 720). */
ROOMS.push({
  id: 'm1',
  cislo: 1,
  nazev: 'Základy a hydroizolace',
  uvod: 'Stavbyvedoucí hlásí: základy hotové, izolace natavená, podkladní beton vylitý, můžeme zasypat. Než podepíšete převzetí, projděte řez a najděte všechny 4 vady.',
  limitSec: 600,
  body: 10,
  vady: [
    {
      id: 'm1-v1', nazev: 'Mělké založení', cislice: 2, proc: '2 kritéria: nezámrzná hloubka a typ zeminy',
      zona: [{x: 280, y: 330, w: 240, h: 60}],
      oprava: 'Prohloubit základ pod nezámrznou hloubku podle lokality a zeminy (podbetonování), v jílech hlouběji podle geologického průzkumu.',
      otazky: [
        {k: '5', q: 'Základová spára je jen 0,49 m pod terénem. Do jaké hloubky je nutné zakládat stavbu?', m: ['dle nezámrzné hloubky', 'dle typu zeminy'], w: ['500 mm', '800 mm', '1 000 mm'], x: 'Jedno číslo pro všechny stavby neexistuje. Rozhoduje, <b>kam až půda promrzá</b> a <b>jaká zemina</b> pod stavbou je.'},
        {k: '41', q: 'Na čem záleží nezámrzná hloubka?', m: ['klimatické podmínky / nadmořská výška', 'druh zeminy', 'hladina podzemní vody'], w: ['počet podlaží', 'barva fasády', 'tloušťka zdiva'], any: 1, x: 'Jde o to, jak hluboko promrzne půda. Záleží tedy na <b>podnebí, zemině a vodě</b> v ní, ne na domě.'}
      ]
    },
    {
      id: 'm1-v2', nazev: 'Izolace málo vytažená nad terén', cislice: 3, proc: 'ze 300 mm',
      zona: [{x: 330, y: 180, w: 90, h: 70}],
      oprava: 'Doplnit pás a vytáhnout svislou izolaci aspoň 300 mm nad upravený terén, chránit ji soklovou izolací a ukončit lištou.',
      otazky: [
        {k: '27', q: 'Svislá izolace končí jen asi 180 mm nad terénem. Jaká je minimální výška vytažení hydroizolace nad terén?', n: 300, u: 'mm', x: 'Chrání zdivo před odstřikující vodou a sněhem, proto se vytahuje aspoň <b>300 mm</b> nad terén.'},
        {k: 'Z11-09', q: 'O kolik nejméně musí být svislá hydroizolace vytažena nad hladinu podzemní vody?', n: 300, u: 'mm', x: 'Bezpečnostní úsek nad HPV aspoň <b>300 mm</b>.'}
      ]
    },
    {
      id: 'm1-v3', nazev: 'Pás typu R ve spodní stavbě', cislice: 4, proc: 'číslice za vadu',
      zona: [{x: 670, y: 98, w: 330, h: 30}],
      oprava: 'Hydroizolaci spodní stavby provést z pásů typu S z modifikovaného asfaltu (SBS, APP), pás typu R vyměnit.',
      otazky: [
        {k: 'Z11-02', q: 'V popisu je hydroizolace z asfaltového pásu typu R. Jaké pásy se používají na hydroizolaci spodní stavby?', c: ['pásy typu S z modifikovaného asfaltu (SBS, APP)', 'pásy z oxidovaného asfaltu typu A', 'pásy typu R', 'jakékoli'], x: 'Spodní stavba = <b>typ S, modifikované</b>, oxidované spíš ne.'},
        {k: 'Z11-01', q: 'Co platí pro asfaltové pásy typu R?', c: ['mají vložku ze skelného rouna a nesmějí se kotvit', 'mají kovovou vložku', 'jsou nejtlustší', 'jsou bez vložky'], x: 'Typ R – <b>skelné rouno</b>, mechanicky slabé, nekotví se.'}
      ]
    },
    {
      id: 'm1-v4', nazev: 'Štěrkopísek hutněný najednou', cislice: 3, proc: 'ze 300 mm vrstev',
      zona: [{x: 520, y: 268, w: 680, h: 80}],
      oprava: 'Štěrkopískový polštář odtěžit a znovu zhutnit po vrstvách asi 300 mm, ověřit zhutnění zkouškou.',
      otazky: [
        {k: 'P06-04', q: 'Štěrkopísek pod podlahou byl zhutněn najednou v celé výšce 430 mm. Jak se má štěrkopískový polštář zhutňovat?', c: ['po vrstvách asi 300 mm', 'najednou celá výška', 'po vrstvách 20 mm', 'nehutní se'], x: 'Polštář se hutní <b>po vrstvách cca 300 mm</b> a zároveň funguje jako drenáž.'}
      ]
    }
  ]
});
