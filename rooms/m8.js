/* Místnost 8: Fasáda. Vodorovný řez kontaktním zateplením ETICS 1 : 5 (1 px = 1 mm) a schémata lepení a kotvení 1 : 20.
   Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
SCENES.m8csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, areaV, txt, popis, kotaH, ramec, legenda} = CSN();
  const W0 = 60, W1 = 360, M1 = 530, Y0 = 100, Y1 = 520;
  let s = '';
  s += area(W0, Y0, W1 - W0, Y1 - Y0, 'zdivo', 0) + ln(W0, Y0, W0, Y1, OBR);
  // lepidlo jen v terčích (bez obvodového rámečku)
  s += `<rect x="${W1}" y="${Y0}" width="10" height="${Y1 - Y0}" fill="${P}"/>`;
  for (const y of [130, 270, 420]) s += `<rect x="${W1}" y="${y}" width="10" height="60" rx="4" fill="#bdbdb5" stroke="${K}" stroke-width="${TEN}"/>`;
  // minerální vata, styk desek
  s += areaV(W1 + 10, Y0, M1 - W1 - 10, Y1 - Y0, 'vata') + `<rect x="${W1 + 10}" y="${Y0}" width="${M1 - W1 - 10}" height="${Y1 - Y0}" fill="none" stroke="${K}" stroke-width="${OBR}"/>` + ln(W1 + 10, 330, M1, 330, OBR);
  // síťka nalepená nasucho přímo na izolant, stěrka až na ní, akrylátová omítka
  s += `<rect x="${M1}" y="${Y0}" width="4" height="${Y1 - Y0}" fill="#e2e0d6" stroke="${K}" stroke-width="${TEN}"/>`;
  s += ln(M1 + .5, Y0, M1 + .5, Y1, 1.6, 'stroke-dasharray="3 2"');
  s += `<rect x="${M1 + 4}" y="${Y0}" width="3" height="${Y1 - Y0}" fill="${barvy ? '#f3e6c8' : P}" stroke="${K}" stroke-width="${TEN}"/>`;
  s += ln(M1 + 7, Y0, M1 + 7, Y1, VTL);
  // talířová hmoždinka kotvená jen 20 mm do nosné stěny
  s += `<rect x="340" y="296" width="${M1 - 340}" height="8" fill="${barvy ? '#cfd8dc' : P}" stroke="${K}" stroke-width="${TEN}"/><rect x="${M1 - 6}" y="270" width="6" height="60" fill="${barvy ? '#cfd8dc' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  s += kotaH(250, 340, W1, '20');
  // lomové čáry nahoře a dole
  s += [Y0, Y1].map(y => `<path d="M${W0 - 10} ${y}H${W0 + 120}l6 -12l12 24l6 -12H${M1 + 20}" fill="none" stroke="${K}" stroke-width="${TEN}"/>`).join('');
  // schéma lepení desky 1 000 × 500 (1 : 10, 200 × 100 px): jen terče
  const L = {x: 900, y: 110};
  let i = `<rect x="${L.x}" y="${L.y}" width="200" height="100" fill="${barvy ? 'rgba(255,155,0,.18)' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  for (const [a, b] of [[40, 30], [100, 30], [160, 30], [40, 70], [100, 70], [160, 70]]) i += `<circle cx="${L.x + a}" cy="${L.y + b}" r="12" fill="#bdbdb5" stroke="${K}" stroke-width="${TEN}"/>`;
  i += txt(L.x, L.y - 12, 'lepení desky: jen terče', 'class="csn nad"');
  // kotevní plán 1 m² (200 × 200 px): 4 hmoždinky
  const A = {x: 900, y: 280};
  let a = `<rect x="${A.x}" y="${A.y}" width="200" height="200" fill="${barvy ? 'rgba(255,155,0,.18)' : P}" stroke="${K}" stroke-width="${OBR}"/>${ln(A.x, A.y + 100, A.x + 200, A.y + 100)}${ln(A.x + 100, A.y, A.x + 100, A.y + 100)}${ln(A.x + 50, A.y + 100, A.x + 50, A.y + 200)}${ln(A.x + 150, A.y + 100, A.x + 150, A.y + 200)}`;
  for (const [p, q] of [[50, 50], [150, 50], [50, 150], [150, 150]]) a += `<circle cx="${A.x + p}" cy="${A.y + q}" r="7" fill="${K}"/>`;
  a += txt(A.x, A.y - 12, 'kotevní plán 1 m²: 4 hmoždinky', 'class="csn nad"') + kotaH(A.y + 225, A.x, A.x + 200, '1 000', false);
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez kontaktním zateplením">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}${i}${a}
  ${txt(40, 60, 'vodorovný řez ETICS 1 : 5', 'class="csn nad"')}${txt(900, 60, 'schémata 1 : 20', 'class="csn nad"')}
  ${popis(80, 560, 'zdivo tl. 300 mm', 200, 470)}
  ${popis(240, 90, 'lepicí terče bez obvodového rámečku', 365, 160)}
  ${popis(560, 150, 'minerální vata 160 mm', 450, 200)}
  ${popis(560, 230, 'hmoždinka, kotvení 20 mm do zdiva', 350, 300)}
  ${popis(560, 400, 'síťka nalepená nasucho na izolant', 531, 420)}
  ${popis(560, 460, 'omítka akrylátová', 536, 480)}
  ${legenda([['zdivo', 'zdivo'], ['vata', 'minerální vata'], ['malta', 'lepidlo']], 40, 600, 560)}
  ${ramec('Fáze 8: Fasáda', 'řez ETICS, schémata', 'M 1:5, 1:20')}
</svg>`;
};

ROOMS.push({
  id: 'm8', cislo: 8, nazev: 'Fasáda',
  uvod: 'Fasádníci chtějí sundat lešení. Před převzetím zateplení zkontrolujte řez a schémata a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm8-v1', nazev: 'Desky lepené jen na terče', cislice: 4, proc: 'ze 40 % plochy',
      zona: [{x: 890, y: 90, w: 220, h: 130}, {x: 355, y: 100, w: 20, h: 420}, {x: 236, y: 66, w: 290, h: 28}, {x: 890, y: 80, w: 220, h: 12}],
      oprava: 'Desky lepit metodou obvodový rámeček + terče na aspoň 40 % plochy (u MW s lamelami celoplošně), aby za izolantem nevznikal komínový efekt.',
      otazky: [
        {k: 'Z03-02', q: 'Desky jsou přilepené jen terči bez rámečku. Jak se lepí izolační desky ETICS bodově?', c: ['obvodový rámeček a terče, aspoň 40 % plochy', 'jen terče uprostřed desky, asi 10 % plochy', 'jen souvislý rámeček po obvodu desky', 'jen hmoždinkami, bez použití lepidla'], x: 'Bodové lepení = <b>rámeček + buchty, min. 40 %</b>.'}
      ]
    },
    {
      id: 'm8-v2', nazev: 'Málo hmoždinek', cislice: 6, proc: 'ze 6 ks/m²',
      zona: [{x: 890, y: 260, w: 220, h: 230}, {x: 890, y: 250, w: 235, h: 20}],
      oprava: 'Doplnit hmoždinky podle kotevního plánu, v ploše aspoň 6 ks/m², v nárožních oblastech víc.',
      otazky: [
        {k: 'Z03-03', q: 'Kotevní plán má 4 hmoždinky na m². Kolik nejméně hmoždinek na m² se dává v ploše fasády ETICS?', c: ['6 ks/m²', '2 ks/m²', '12 ks/m²', 'žádné'], x: 'V ploše aspoň <b>6 ks/m²</b>, na nárožích víc – podle kotevního plánu.'}
      ]
    },
    {
      id: 'm8-v3', nazev: 'Mělce kotvená hmoždinka', cislice: 3, proc: 'z 35 mm',
      zona: [{x: 325, y: 230, w: 55, h: 85}, {x: 560, y: 208, w: 290, h: 28}, {x: 335, y: 293, w: 195, h: 18}],
      oprava: 'Použít delší hmoždinky kotvené do únosné části nosné stěny aspoň 35 mm (podle typu podkladu a výtažné zkoušky).',
      otazky: [
        {k: 'Z03-04', q: 'Hmoždinka vstupuje do zdiva jen 20 mm. Kam musí být ukotvena hmoždinka ETICS?', c: ['do únosného materiálu nosné stěny (min. 35 mm)', 'jen do původní omítky stěny (min. 10 mm)', 'jen do izolantu, aby nevznikl tepelný most', 'do vrstvy lepidla mezi izolantem a stěnou'], x: 'Kotví se <b>do nosné konstrukce</b>, ne do omítky.'}
      ]
    },
    {
      id: 'm8-v4', nazev: 'Síťka nalepená nasucho', cislice: 1, proc: 'číslice za vadu',
      zona: [{x: 560, y: 378, w: 300, h: 28}, {x: 526, y: 100, w: 8, h: 420}],
      oprava: 'Výztužnou vrstvu provést znovu: stěrku nanést na izolant a síťku vtlačit „mokrý do mokrého“ do horní třetiny vrstvy.',
      otazky: [
        {k: 'Z03-05', q: 'Síťka leží přímo na izolantu a stěrka je až na ní. Jak se do základní vrstvy ETICS vkládá výztužná síťka?', c: ['„mokrý do mokrého“ – do čerstvé stěrky', 'nasucho na izolant a pak se natře stěrkou', 'pod izolační desky na lepidlo', 'až po úplném zaschnutí stěrky'], x: 'Síťka se vtlačí <b>do čerstvé stěrky</b>.'}
      ]
    },
    {
      id: 'm8-v5', nazev: 'Akrylátová omítka na minerální vatě', cislice: 7, proc: 'číslice za vadu',
      zona: [{x: 560, y: 438, w: 160, h: 28}, {x: 526, y: 100, w: 14, h: 420}],
      oprava: 'Na minerální vatu použít difúzně otevřenou omítku (silikátovou, silikonovou nebo minerální).',
      otazky: [
        {k: 'Z03-09', q: 'Na minerální vatě je akrylátová omítka. Která omítka je nejlevnější, pružná, ale málo paropropustná (vhodná hlavně na EPS)?', c: ['akrylátová', 'silikátová', 'minerální', 'silikonová'], x: '<b>Akrylátová</b> – pryskyřice, všechny odstíny, nízká paropropustnost. Na vatu patří paropropustná omítka.'},
        {k: 'Z03-07', q: 'Která vlastnost je výhodou minerální vlny proti EPS?', c: ['nehořlavost a malý difúzní odpor', 'nižší cena a snadnější montáž', 'nenasákavost a odolnost proti vodě', 'menší hmotnost a vyšší tvrdost'], x: 'MW je <b>nehořlavá a propustná pro páru</b> – omítka na ní musí být také paropropustná.'}
      ]
    }
  ]
});
