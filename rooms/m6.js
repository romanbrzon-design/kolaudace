/* Místnost 6: Příčky, podlahy a schodiště. Řez schodištěm 1 : 50 (100 px = 1 m).
   Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
SCENES.m6csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, poly, txt, popis, kotaV, ramec, legenda} = CSN();
  const Y0 = 560, Y1 = 270, X0 = 300, N = 20, ST = (Y0 - Y1) / N;     // 20 stupňů 145/145 mm
  const XE = X0 + (N - 1) * ST;                                       // výstupní hrana
  let s = '';
  // dolní deska a podlaha
  s += area(40, Y0, 1120, 22, 'beton');
  // horní strop: deska + plovoucí podlaha (potěr až ke stěně bez okrajového pásu)
  s += area(XE, Y1 + 10, 1130 - XE, 20, 'beton') + area(XE, Y1, 1130 - XE, 10, 'beton', TEN);
  // obvodová stěna vpravo
  s += area(1130, 90, 30, 492, 'zdivo');
  // schodišťové rameno: desková ŽB konstrukce
  const pts = [[X0, Y0]];
  for (let i = 0; i < N - 1; i++) { pts.push([X0 + i * ST, Y0 - (i + 1) * ST]); pts.push([X0 + (i + 1) * ST, Y0 - (i + 1) * ST]); }
  pts.push([XE, Y1]); pts.push([XE, Y1 + 30]); pts.push([X0 + 21, Y0]);
  s += poly(pts, 'beton', OBR);
  // příčka dozděná natvrdo pod strop
  s += area(820, Y1 + 30, 15, Y0 - Y1 - 30, 'zdivo') + `<rect x="818" y="${Y1 + 30}" width="19" height="5" fill="#9a9a94" stroke="${K}" stroke-width="${TEN}"/>`;
  // madlo ve výšce 750 mm nad hranami stupňů
  const H = 75;
  s += ln(X0 - 10, Y0 - H + 10, XE + 10, Y1 - H - 10, 3);
  for (const t of [.15, .5, .85]) { const x = X0 + t * (XE - X0), y = Y0 - t * (Y0 - Y1); s += ln(x, y - ST / 2, x, y - H, TEN); }
  const xm = X0 + .62 * (XE - X0), ym = Y0 - .62 * (Y0 - Y1);
  s += kotaV(xm + 40, ym - H, ym, '750');
  // úhel sklonu
  s += `<path d="M${X0 + 90} ${Y0}A90 90 0 0 0 ${X0 + 64} ${Y0 - 64}" fill="none" stroke="${K}" stroke-width="${TEN}"/>${ln(X0, Y0, X0 + 120, Y0, TEN)}${txt(X0 + 98, Y0 - 22, '45°')}`;
  // detail D1 – potěr u stěny 1 : 5
  const DX = 880, DY = 340;
  let d = `<rect x="${DX}" y="${DY}" width="200" height="170" fill="${P}" stroke="${K}" stroke-width="${TEN}"/>`;
  d += area(DX + 150, DY + 10, 40, 150, 'zdivo') + area(DX + 10, DY + 60, 140, 40, 'beton') + area(DX + 10, DY + 100, 140, 40, 'vata') + area(DX + 10, DY + 140, 140, 20, 'beton', TEN);
  d += txt(DX + 10, DY + 30, 'D1 – potěr u stěny 1 : 5', 'class="csn nad"');
  d += `<circle cx="1125" cy="${Y1 + 6}" r="16" fill="none" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="5 3"/>${ln(1115, Y1 + 20, DX + 120, DY, TEN, 'stroke-dasharray="5 3"')}`;
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Řez schodištěm">
  <rect width="1200" height="720" fill="${P}"/>
  ${s}${d}
  ${txt(40, 60, 'řez D–D schodištěm 1 : 50', 'class="csn nad"')}
  ${popis(40, 150, 'rameno: 20 stupňů 145/145 mm', 430, 440)}
  ${popis(40, 200, 'madlo ve výšce 750 mm', 380, 456)}
  ${popis(640, 105, 'plovoucí podlaha: potěr dotažen ke stěně', 1100, Y1 + 5)}
  ${popis(600, 230, 'příčka dozděna natvrdo pod strop', 828, 320)}
  ${txt(600, 255, '(rozpětí stropu 5,0 m)')}
  ${legenda([['beton', 'železobeton, potěr'], ['zdivo', 'zdivo'], ['vata', 'kročejová izolace'], ['malta', 'malta']], 40, 600, 560)}
  ${ramec('Fáze 6: Příčky, podlahy a schodiště', 'řez D–D, detail D1', 'M 1:50, 1:5')}
</svg>`;
};

ROOMS.push({
  id: 'm6', cislo: 6, nazev: 'Příčky, podlahy a schodiště',
  uvod: 'Hrubé vnitřní konstrukce jsou hotové, nastupují podlaháři a truhláři. Zkontrolujte řez schodištěm a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm6-v1', nazev: 'Příliš strmé schodiště', cislice: 4, proc: 'ze 41°',
      zona: [{x: 300, y: 480, w: 140, h: 80}, {x: 165, y: 128, w: 135, h: 30}],
      oprava: 'Schodiště přeprojektovat na menší sklon (v RD max. 35°, při konstrukční výšce do 3,0 m nejvýše 41°), prodloužit rameno nebo přidat podestu.',
      otazky: [
        {k: 'P04-06', q: 'Schodiště v rodinném domě má sklon 45°. Jaký nejvyšší sklon smí mít, je-li konstrukční výška podlaží nejvýše 3,0 m?', n: 41, u: '°', r: [40, 41], x: 'V RD je obecně max. 35°, při KV do 3,0 m <b>až 41°</b>.'}
      ]
    },
    {
      id: 'm6-v2', nazev: 'Příliš mnoho stupňů v rameni', cislice: 8, proc: 'z 18 stupňů',
      zona: [{x: 30, y: 128, w: 270, h: 30}, {x: 440, y: 330, w: 130, h: 80}],
      oprava: 'Rameno rozdělit mezipodestou tak, aby mělo nejvýše 18 stupňů (doporučeno 16).',
      otazky: [
        {k: 'P04-04', q: 'Rameno má 20 stupňů. Kolik nejvíce stupňů smí mít jedno schodišťové rameno (běžné stavby)?', n: 18, u: 'stupňů', x: 'Nejvýše <b>18</b>, doporučuje se 16. Bezbariérově nejvýše 16.'},
        {k: 'P04-03', q: 'Kolik nejméně stupňů musí mít schodišťové rameno?', n: 3, u: 'stupně', x: 'Rameno má aspoň <b>3 stupně</b>. Méně je jen vyrovnávací stupeň.'}
      ]
    },
    {
      id: 'm6-v3', nazev: 'Nízko osazené madlo', cislice: 9, proc: 'z 900 mm',
      zona: [{x: 30, y: 178, w: 240, h: 30}, {x: 470, y: 290, w: 70, h: 90}, {x: 293, y: 431, w: 58, h: 62, skryta: 1}, {x: 351, y: 369, w: 58, h: 62, skryta: 1}, {x: 409, y: 307, w: 58, h: 62, skryta: 1}, {x: 467, y: 245, w: 58, h: 62, skryta: 1}, {x: 525, y: 183, w: 58, h: 62, skryta: 1}],
      oprava: 'Madlo osadit ve výšce 900–1 200 mm nad hranami stupňů (pro děti doplnit druhé madlo 400–700 mm).',
      otazky: [
        {k: 'P04-18', q: 'Madlo je 750 mm nad hranami stupňů. V jaké výšce se umisťuje madlo zábradlí schodiště (dospělí)?', c: ['900 až 1 200 mm', '700 až 900 mm', '1 000 až 1 500 mm', '400 až 700 mm'], x: 'Madlo je ve výšce <b>900–1 200 mm</b>, pro děti do 12 let 400–700 mm.'}
      ]
    },
    {
      id: 'm6-v4', nazev: 'Potěr bez okrajové dilatace', cislice: 1, proc: 'z 10 mm',
      zona: [{x: 1100, y: 250, w: 50, h: 45}, {x: 880, y: 340, w: 200, h: 170}, {x: 636, y: 80, w: 350, h: 30}],
      oprava: 'Potěr u stěny odříznout a po celém obvodu vložit okrajový dilatační pás aspoň 10 mm až k povrchu podlahy.',
      otazky: [
        {k: 'Z10-04', q: 'Potěr plovoucí podlahy se dotýká stěny. Jak silná musí být nejméně okrajová dilatační vrstva mezi plovoucím potěrem a stěnou?', n: 10, u: 'mm', x: 'Okrajový pás aspoň <b>10 mm</b> po celém obvodu až k povrchu podlahy.'}
      ]
    },
    {
      id: 'm6-v5', nazev: 'Příčka natvrdo pod prohýbajícím se stropem', cislice: 5, proc: 'číslice za vadu',
      zona: [{x: 805, y: 300, w: 45, h: 260}, {x: 590, y: 210, w: 290, h: 50}],
      oprava: 'Mezi příčku a strop s rozpětím nad 3,5 m vložit stlačitelný pružný materiál, aby průhyb stropu nezatěžoval příčku.',
      otazky: [
        {k: 'Z05-03', q: 'Příčka je dozděná maltou natvrdo pod strop s rozpětím 5 m. Čím se vyplní mezera mezi zděnou příčkou a stropem s rozpětím větším než 3,5 m?', c: ['stlačitelným materiálem (kvůli průhybu stropu)', 'cementovou maltou natvrdo až ke stropu', 'klíny z cihel zatlučenými do mezery', 'nevyplní se, mezera zůstane prázdná kvůli větrání'], x: 'Strop se prohne a tlačil by na příčku – proto <b>stlačitelná výplň</b>.'}
      ]
    }
  ]
});
