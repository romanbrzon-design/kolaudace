/* Místnost 3: Překlady a stropy. Vlevo pohled na nadpraží 1 : 20 (200 px = 1 m), vpravo řez A–A stropem 1 : 10 (1 px = 2,5 mm).
   Otázky z Chytrolínců (pole k = ID otázky). Zóny v jednotkách SVG scény (viewBox 1200 × 720). */
SCENES.m3csn = () => {
  const {K, P, TEN, OBR, VTL, ln, RAL, barvy, area, txt, popis, kotaV, kotaH, ramec, legenda} = CSN();
  const tint = (x, y, w, h, f) => barvy ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${RAL[f]}" opacity=".14"/>` : '';
  // ---------- pohled na nadpraží 1 : 20 ----------
  const X0 = 40, X1 = 660, VT = 120, VB = 144, Y1 = 470;           // stěna, věnec 120 mm
  let v = tint(X0, VT, X1 - X0, Y1 - VT, 'zdivo');
  v += area(X0, VT, X1 - X0, VB - VT, 'beton');                    // věnec v pohledu (řezná plocha naznačena)
  // otvor A s ocelovým překladem 2× I 140, uložení jen 100 mm (20 px)
  v += `<rect x="100" y="230" width="200" height="${Y1 - 230}" fill="${P}"/>`;
  v += `<rect x="80" y="202" width="240" height="28" fill="${barvy ? '#c9d3dc' : P}" stroke="${K}" stroke-width="${OBR}"/>${ln(80, 208, 320, 208)}${ln(80, 224, 320, 224)}`;
  // otvor B s plochým překladem KP 11,5 bez nadezdívky: nad překladem prázdno až k věnci
  v += `<rect x="400" y="230" width="200" height="${Y1 - 230}" fill="${P}"/>`;
  v += `<rect x="375" y="216" width="250" height="14" fill="${barvy ? '#e9b4a8' : P}" stroke="${K}" stroke-width="${OBR}"/>`;
  v += `<rect x="375" y="${VB}" width="250" height="${216 - VB}" fill="${P}" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="6 4"/>`;
  // obrysy
  v += `<path d="M${X0} ${VT}H${X1}V${Y1}H${X0}Z" fill="none" stroke="${K}" stroke-width="${VTL}"/>`;
  v += [100, 400].map(x => `<path d="M${x} ${Y1}V230H${x + 200}V${Y1}" fill="none" stroke="${K}" stroke-width="${VTL}"/>${ln(x, 230, x + 200, Y1)}${ln(x, Y1, x + 200, 230)}`).join('');
  v += kotaH(186, 80, 100, '100') + kotaH(186, 300, 320, '100');
  v += kotaH(490, 100, 300, '1 000', false) + kotaH(490, 400, 600, '1 000', false);
  // ---------- řez A–A stropem 1 : 10 ----------
  const W0 = 740, W1 = 916, ST = 252, SB = 300, NB = 268;          // zeď, strop 120 mm (nadbetonávka 40 + MIAKO 80)
  let r = area(W0, SB, W1 - W0, 200, 'zdivo', 0) + `<path d="M${W0} ${SB + 200}V${SB}H${W1}V${SB + 200}" fill="none" stroke="${K}" stroke-width="${OBR}"/>`;
  r += area(W0, ST, 20, SB - ST, 'zdivo') + area(W0 + 20, ST, 24, SB - ST, 'vata');   // věncovka s izolantem
  r += area(W0 + 44, ST, 884 - W0 - 44, SB - ST, 'beton');                            // věnec 120 mm, jen 2 pruty
  r += [[800, 260], [800, 292]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${K}"/>`).join('');
  r += `<rect x="790" y="255" width="20" height="42" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  r += area(884, ST, 1180 - 884, NB - ST, 'beton');                                    // nadbetonávka 40 mm
  r += area(884, NB, 1180 - 884, SB - NB, 'beton');                                    // žebro nad nosníkem
  r += `<rect x="884" y="${SB - 16}" width="${1180 - 884}" height="16" fill="${barvy ? '#e9b4a8' : P}" stroke="${K}" stroke-width="${OBR}"/>`;   // nosník POT, uložení 80 mm (32 px)
  r += ln(884, SB - 8, 1180, SB - 8, TEN, 'stroke-dasharray="4 3"');
  for (let x = 930; x < 1180; x += 62) r += `<rect x="${x}" y="${NB}" width="56" height="${SB - NB - 16}" fill="none" stroke="${K}" stroke-width="${TEN}" stroke-dasharray="8 4"/>`;   // vložky MIAKO za rovinou řezu
  r += `<path d="M1180 ${ST - 8}l-6 12l12 12l-6 12l0 ${SB - ST}" fill="none" stroke="${K}" stroke-width="${TEN}"/>`;
  r += kotaV(720, ST, SB, '120') + kotaV(1150, ST, NB, '40') + kotaH(330, 884, W1, '80', false);

  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene-csn" role="img" aria-label="Pohled na nadpraží a řez stropem">
  <rect width="1200" height="720" fill="${P}"/>
  ${v}${r}
  ${txt(X0, 60, 'pohled na nadpraží 1 : 20', 'class="csn nad"')}
  ${txt(W0, 60, 'řez A–A stropem 1 : 10', 'class="csn nad"')}
  ${popis(60, 100, 'ztužující věnec', 300, 132)}
  ${popis(40, 528, 'překlad 2× I 140, uložení 100 mm, bez obetonování', 200, 216)}
  ${popis(250, 552, 'plochý překlad KP 11,5 – bez nadezdívky a nabetonávky', 500, 223)}
  ${popis(740, 100, 'věnec v. 120 mm, výztuž 2 × Ø 12', 830, 278)}
  ${popis(900, 150, 'nosník POT, uložení 80 mm', 950, 290)}
  ${popis(960, 210, 'nadbetonávka 40 mm', 1050, 260)}
  ${popis(1150, 400, 'vložky MIAKO 80', 1020, 290, true)}
  ${popis(1150, 460, 'zdivo tl. 440 mm', 860, 420, true)}
  ${legenda([['zdivo', 'zdivo, keramické dílce'], ['beton', 'beton, železobeton'], ['vata', 'tepelná izolace']])}
  ${ramec('Fáze 3: Překlady a stropy', 'pohled, řez A–A', 'M 1:20, 1:10')}
</svg>`;
};

ROOMS.push({
  id: 'm3', cislo: 3, nazev: 'Překlady a stropy',
  uvod: 'Stavbyvedoucí chce zítra betonovat strop. Než povolíte betonáž, zkontrolujte překlady, věnec a stropní konstrukci a najděte všech 5 vad.',
  limitSec: 600, body: 10,
  vady: [
    {
      id: 'm3-v1', nazev: 'Krátké uložení ocelového překladu', cislice: 1, proc: 'ze 150 mm',
      zona: [{x: 60, y: 172, w: 55, h: 62}, {x: 285, y: 172, w: 55, h: 62}, {x: 36, y: 503, w: 425, h: 30}, {x: 115, y: 196, w: 170, h: 38}],
      oprava: 'Překlad vyměnit nebo prodloužit na uložení aspoň 150 mm na kvalitní zdivo nebo podložku, nosníky obetonovat nebo omítnout na pletivo.',
      otazky: [
        {k: 'Z04-04', q: 'Ocelový překlad je uložený jen 100 mm. Jaké je minimální uložení ocelového překladu (I nebo U profil)?', n: 150, u: 'mm', x: 'Ocelové nosníky se ukládají aspoň <b>150 mm</b> na kvalitní zdivo nebo beton.'},
        {k: 'Z04-05', q: 'Proč se ocelové překlady obetonovávají nebo omítají na pletivo?', c: ['kvůli požární ochraně', 'kvůli lepší akustice', 'aby se při zatížení nekroutily', 'aby byly lehčí a levnější'], x: 'Ocel při požáru rychle ztrácí únosnost – <b>chrání se</b> obetonováním nebo omítkou.'}
      ]
    },
    {
      id: 'm3-v2', nazev: 'Plochý překlad bez tlakové zóny', cislice: 7, proc: 'číslice za vadu',
      zona: [{x: 370, y: 144, w: 260, h: 92}, {x: 246, y: 528, w: 460, h: 30}],
      oprava: 'Nad plochými překlady vyzdít nadezdívku nebo vybetonovat tlakovou zónu podle tabulek výrobce, do té doby překlady podepřít.',
      otazky: [
        {k: 'Z04-07', q: 'Nad plochým překladem není nadezdívka ani nabetonávka. Kdy jsou ploché keramické překlady (KP 11,5) plně únosné?', c: ['až po spřažení s nadezdívkou nebo nabetonávkou', 'hned po osazení do malty, bez dalšího podepření', 'po 24 hodinách, kdy zatvrdne malta v uložení', 'nikdy, jsou to jen nenosné obkladové prvky'], x: 'Plochý překlad je jen tažená část – <b>tlakovou zónu tvoří nadezdívka</b>. Při montáži podepřít.'}
      ]
    },
    {
      id: 'm3-v3', nazev: 'Slabý ztužující věnec', cislice: 4, proc: 'ze 4 prutů',
      zona: [{x: 784, y: 252, w: 100, h: 48}, {x: 700, y: 245, w: 30, h: 62}, {x: 736, y: 75, w: 290, h: 30}, {x: 56, y: 75, w: 145, h: 28}, {x: 42, y: 118, w: 620, h: 28}],
      oprava: 'Věnec navrhnout aspoň 150 mm vysoký se 4 pruty Ø 10–12 mm a třmínky, výztuž v rozích zatáhnout k protilehlému líci.',
      otazky: [
        {k: 'Z04-09', q: 'Věnec má jen 2 pruty. Jakou nejmenší výztuž má mít ztužující věnec?', c: ['4 pruty průměru 10–12 mm', '1 prut průměru 6 mm', 'jen KARI síť bez prutů', 'věnec se nevyztužuje'], x: 'Věnec má aspoň <b>4 pruty Ø 10–12 mm</b> a třmínky.'},
        {k: 'Z04-11', q: 'Věnec je vysoký 120 mm. Jaká je minimální výška ztužujícího věnce?', n: 150, u: 'mm', x: 'Věnec má výšku aspoň <b>150 mm</b>, obvykle jako výška stropu.'}
      ]
    },
    {
      id: 'm3-v4', nazev: 'Krátké uložení nosníků POT', cislice: 5, proc: 'ze 125 mm',
      zona: [{x: 876, y: 280, w: 48, h: 30}, {x: 870, y: 318, w: 60, h: 30}, {x: 896, y: 125, w: 230, h: 30}, {x: 924, y: 272, w: 60, h: 30}],
      oprava: 'Nosníky POT uložit aspoň 125 mm do maltového lože, případně upravit polohu věnce.',
      otazky: [
        {k: 'P07-05', q: 'Nosník POT leží na zdi jen 80 mm. Jaké je minimální uložení nosníků POT na zdivo?', n: 125, u: 'mm', x: 'Nosníky POT se ukládají aspoň <b>125 mm</b> do malty na zdivo.'}
      ]
    },
    {
      id: 'm3-v5', nazev: 'Tenká nadbetonávka nad MIAKO', cislice: 6, proc: 'ze 60 mm',
      zona: [{x: 924, y: 248, w: 256, h: 22}, {x: 1135, y: 245, w: 30, h: 30}, {x: 956, y: 185, w: 170, h: 30}],
      oprava: 'Nadbetonávku zvětšit na aspoň 60 mm a vložit KARI síť.',
      otazky: [
        {k: 'P07-06', q: 'Nadbetonávka má jen 40 mm. Jak silná musí být nejméně nadbetonávka nad vložkami MIAKO?', n: 60, u: 'mm', x: 'Nad tvarovkami je monolitická deska aspoň <b>60 mm</b> s KARI sítí.'}
      ]
    }
  ]
});
