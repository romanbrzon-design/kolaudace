/* Scéna místnosti 1, styl „plán“ (tmavý plán A i výkres na papíře C; SVG, viewBox 1200 × 720, měřítko 200 px = 1 m).
   Vady jsou nakreslené přímo ve scéně; klikací zóny jsou v rooms/m1.js. */
SCENES.m1plan = () => {
  const C = 'var(--line)', D = 'var(--dim)', A = 'var(--amber)', T = 'var(--ink)';
  const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" class="lbl" ${o}>${s}</text>`;
  // kameny v zásypu (pevné pozice, aby scéna byla vždy stejná)
  const kameny = [[240,300,16,10,20],[285,322,20,13,-15],[318,300,14,9,30],[322,345,17,11,10],[262,350,13,9,-30],[205,330,12,8,15],[300,275,11,7,-10],[228,282,10,7,25]]
    .map(([x,y,rx,ry,r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="var(--bg2)" stroke="${C}" stroke-width="1.4"/>`).join('');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene" role="img" aria-label="Řez základem rodinného domu">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="var(--grid)" stroke-width="1"/></pattern>
    <pattern id="zdivo" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke="${D}" stroke-width="1.4"/></pattern>
    <pattern id="beton" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="18" stroke="${D}" stroke-width="1.2" stroke-dasharray="9 4 2 4"/><circle cx="9" cy="5" r="1.2" fill="${D}"/></pattern>
    <pattern id="zemina" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="24" stroke="var(--soil)" stroke-width="1.2"/><line x1="5" y1="0" x2="5" y2="24" stroke="var(--soil)" stroke-width="1.2"/><line x1="10" y1="0" x2="10" y2="24" stroke="var(--soil)" stroke-width="1.2"/></pattern>
    <pattern id="sterk" width="22" height="18" patternUnits="userSpaceOnUse"><ellipse cx="6" cy="5" rx="4" ry="2.6" fill="none" stroke="${D}" stroke-width="1"/><ellipse cx="16" cy="13" rx="4" ry="2.6" fill="none" stroke="${D}" stroke-width="1"/></pattern>
  </defs>
  <rect width="1200" height="720" fill="var(--bg)"/>
  <rect width="1200" height="720" fill="url(#grid)"/>

  <!-- rostlá zemina a výkop -->
  <path d="M0 260H80L230 380H1200V720H0Z" fill="url(#zemina)"/>
  <path d="M0 260H80L230 380H1200" fill="none" stroke="var(--soil)" stroke-width="1.6"/>
  <!-- zásyp s kameny (vada 4) -->
  <path d="M80 260H340V380H230Z" fill="var(--bg2)" stroke="${D}" stroke-width="1" stroke-dasharray="6 5"/>
  ${kameny}
  <!-- drenáž ve štěrku -->
  <rect x="262" y="352" width="76" height="28" fill="url(#sterk)" stroke="${D}" stroke-width="1"/>
  <circle cx="300" cy="366" r="11" fill="var(--bg)" stroke="${C}" stroke-width="1.8"/>
  ${t(170, 404, 'drenáž DN 100', `text-anchor="end"`)}
  <line x1="174" y1="400" x2="288" y2="370" stroke="${D}" stroke-width="1"/>

  <!-- upravený terén -->
  <line x1="0" y1="260" x2="340" y2="260" stroke="${C}" stroke-width="2.4"/>
  ${t(20, 250, '± upravený terén')}

  <!-- základový pas (vada 1: spára 0,50 m pod terénem) -->
  <rect x="340" y="280" width="200" height="80" fill="url(#beton)" stroke="${C}" stroke-width="2"/>
  ${t(440, 330, 'základový pas, prostý beton', `text-anchor="middle"`)}
  <!-- nezámrzná hloubka -->
  <line x1="0" y1="440" x2="760" y2="440" stroke="var(--frost)" stroke-width="1.6" stroke-dasharray="14 8"/>
  ${t(20, 432, 'nezámrzná hloubka (lokalita: Vysočina, jíl)', `fill="var(--frost)"`)}
  <!-- kóta hloubky založení -->
  <g stroke="${A}" stroke-width="1.4">
    <line x1="560" y1="260" x2="600" y2="260"/><line x1="560" y1="360" x2="600" y2="360"/>
    <line x1="590" y1="260" x2="590" y2="360"/>
    <line x1="584" y1="266" x2="596" y2="254"/><line x1="584" y1="366" x2="596" y2="354"/>
  </g>
  ${t(602, 316, '500', `fill="${A}" class="lbl kota"`)}

  <!-- zdivo -->
  <rect x="390" y="40" width="88" height="240" fill="url(#zdivo)" stroke="${C}" stroke-width="2"/>
  ${t(434, 30, 'keramické zdivo 440', `text-anchor="middle"`)}

  <!-- vnitřek: štěrkopísek, podkladní beton, izolace, podlaha -->
  <rect x="540" y="280" width="660" height="100" fill="url(#sterk)" stroke="none"/>
  <rect x="478" y="230" width="722" height="50" fill="url(#beton)" stroke="${C}" stroke-width="1.6"/>
  <line x1="478" y1="230" x2="1200" y2="230" stroke="${A}" stroke-width="4"/>
  <rect x="478" y="170" width="722" height="56" fill="none" stroke="${D}" stroke-width="1.2"/>
  <line x1="478" y1="214" x2="1200" y2="214" stroke="${D}" stroke-width="1" stroke-dasharray="4 4"/>
  ${t(1180, 160, 'podlaha: nášlapná vrstva, potěr, tepelná izolace', `text-anchor="end"`)}
  ${t(1180, 260, 'podkladní beton, hydroizolace z asfaltových pásů typu S', `text-anchor="end"`)}
  ${t(1180, 336, 'zhutněný štěrkopísek', `text-anchor="end"`)}
  ${t(900, 100, 'OBYTNÁ MÍSTNOST', `text-anchor="middle" class="lbl big"`)}

  <!-- svislá hydroizolace: končí v terénu (vada 2), ostrý kout (vada 3), bez ochrany (vada 4) -->
  <path d="M388 262V278H338V362" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="miter"/>
  <line x1="388" y1="278" x2="478" y2="278" stroke="${A}" stroke-width="3"/>
  <circle cx="388" cy="262" r="3" fill="${A}"/>
  ${t(200, 196, 'konec svislé izolace', `text-anchor="middle"`)}
  <line x1="244" y1="202" x2="382" y2="258" stroke="${D}" stroke-width="1"/>

  <!-- pohled A: podélný řez drenáží (vada 5) -->
  <g>
    <rect x="40" y="540" width="520" height="150" rx="6" fill="var(--bg)" stroke="${D}" stroke-width="1.2"/>
    ${t(56, 566, 'POHLED A – podélný řez drenáží', `class="lbl big"`)}
    <rect x="70" y="614" width="410" height="40" fill="url(#sterk)" stroke="none"/>
    <line x1="70" y1="634" x2="480" y2="634" stroke="${C}" stroke-width="10" stroke-linecap="round" opacity=".9"/>
    <line x1="70" y1="634" x2="480" y2="634" stroke="var(--bg)" stroke-width="5" stroke-linecap="round"/>
    <path d="M150 637q15 4 30 0M260 637q15 4 30 0M370 637q15 4 30 0" fill="none" stroke="var(--water)" stroke-width="3"/>
    <rect x="480" y="590" width="50" height="86" fill="none" stroke="${C}" stroke-width="2"/>
    ${t(505, 584, 'šachtice', `text-anchor="middle"`)}
    ${t(275, 610, 'sklon 0,0 %', `text-anchor="middle" fill="${A}" class="lbl kota"`)}
    ${t(70, 676, 'roh domu')}
  </g>

  <!-- razítko výkresu -->
  <g>
    <rect x="800" y="560" width="370" height="130" fill="var(--bg)" stroke="${C}" stroke-width="1.4"/>
    <line x1="800" y1="596" x2="1170" y2="596" stroke="${C}" stroke-width="1"/>
    <line x1="800" y1="636" x2="1170" y2="636" stroke="${D}" stroke-width="1"/>
    ${t(816, 585, 'RD „Kolaudace“ · TDI kontrola', `class="lbl big"`)}
    ${t(816, 622, 'Fáze 1: Základy a hydroizolace')}
    ${t(816, 660, 'Řez 1–1 · M 1:20 (orientačně)')}
    ${t(816, 680, 'Kóty v mm')}
  </g>
</svg>`;
};
