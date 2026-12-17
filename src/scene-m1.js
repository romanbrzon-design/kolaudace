/* Scéna místnosti 1: řez základem rodinného domu, ilustrační styl (SVG, viewBox 1200 × 720, 200 px = 1 m).
   Geometrie je stejná jako ve zjednodušené verzi, klikací zóny v rooms/m1.js zůstávají platné. */
SCENES.m1 = () => {
  // popisek s odkazovou čarou: bílý štítek s textem
  const stitek = (x, y, s, o = {}) => {
    const w = Math.round(s.length * 7.4 + 20), h = 26, ax = o.anchor === 'end' ? x - w : o.anchor === 'middle' ? x - w / 2 : x;
    const line = o.to ? `<path d="M${o.from || `${ax + (o.anchor === 'end' ? w : 0)} ${y}`}L${o.to}" stroke="#20252e" stroke-width="1.3" fill="none"/><circle cx="${o.to.split(' ')[0]}" cy="${o.to.split(' ')[1]}" r="3.2" fill="#20252e"/>` : '';
    return `${line}<g filter="url(#tien)"><rect x="${ax}" y="${y - h / 2}" width="${w}" height="${h}" rx="6" fill="#fbfaf6" stroke="#20252e" stroke-width="1"/></g><text x="${ax + 10}" y="${y + 5}" class="s2">${s}</text>`;
  };
  const kameny = [[240,300,16,10,20],[285,322,20,13,-15],[318,300,14,9,30],[322,345,17,11,10],[262,350,13,9,-30],[205,330,12,8,15],[300,275,11,7,-10],[228,282,10,7,25],[190,300,9,6,0],[270,290,8,6,40]]
    .map(([x,y,rx,ry,r]) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y + 2}" rx="${rx}" ry="${ry}" fill="#3a332c" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#kamen)" stroke="#5b544c" stroke-width="1"/></g>`).join('');
  const travy = Array.from({length: 46}, (_, i) => { const x = 4 + i * 7.3, hgt = 6 + ((i * 37) % 9); return `<path d="M${x} 262q${(i % 3) - 1} -${hgt / 2} ${(i % 2 ? 3 : -2)} -${hgt}" stroke="${i % 4 ? '#5d9b3c' : '#79b84f'}" stroke-width="2" fill="none" stroke-linecap="round"/>`; }).join('');
  return `<svg viewBox="0 0 1200 720" xmlns="http://www.w3.org/2000/svg" class="scene scene2" role="img" aria-label="Řez základem rodinného domu">
  <defs>
    <linearGradient id="nebe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb7d9"/><stop offset="1" stop-color="#dfe9ef"/></linearGradient>
    <linearGradient id="interier" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe8dc"/><stop offset="1" stop-color="#e2d8c8"/></linearGradient>
    <linearGradient id="ornice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3f2a"/><stop offset="1" stop-color="#6e4f35"/></linearGradient>
    <linearGradient id="podlozi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a48"/><stop offset=".55" stop-color="#9b7b55"/><stop offset="1" stop-color="#a88b66"/></linearGradient>
    <linearGradient id="betonG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3c5c4"/><stop offset="1" stop-color="#a7aaa9"/></linearGradient>
    <linearGradient id="asfalt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#121417"/><stop offset=".5" stop-color="#2a2e34"/><stop offset="1" stop-color="#121417"/></linearGradient>
    <radialGradient id="kamen" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9b2a7"/><stop offset="1" stop-color="#7c756b"/></radialGradient>
    <linearGradient id="stinZed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <pattern id="kamenivo" width="26" height="22" patternUnits="userSpaceOnUse"><rect width="26" height="22" fill="url(#betonG)"/><circle cx="5" cy="6" r="1.6" fill="#8d908f"/><circle cx="17" cy="4" r="1.1" fill="#7f8281"/><circle cx="12" cy="15" r="2" fill="#959897"/><circle cx="22" cy="17" r="1.3" fill="#858887"/><circle cx="3" cy="19" r="1" fill="#7a7d7c"/></pattern>
    <pattern id="tvarnice" width="44" height="25" patternUnits="userSpaceOnUse"><rect width="44" height="25" fill="#c1673f"/><rect y="23.5" width="44" height="1.5" fill="#e8dccb"/><rect x="43" width="1" height="25" fill="#9a4c2c"/>${[4,12,20,28,36].map(x => `<rect x="${x}" y="4" width="4" height="7" rx="1" fill="#93492a"/><rect x="${x}" y="14" width="4" height="7" rx="1" fill="#93492a"/>`).join('')}</pattern>
    <pattern id="sterkopisek" width="20" height="16" patternUnits="userSpaceOnUse"><rect width="20" height="16" fill="#cbb58e"/><circle cx="4" cy="4" r="2.4" fill="#a99270"/><circle cx="13" cy="10" r="3" fill="#b39c78"/><circle cx="17" cy="3" r="1.4" fill="#9c8666"/><circle cx="6" cy="13" r="1.6" fill="#a08a6a"/></pattern>
    <pattern id="drenaz" width="18" height="14" patternUnits="userSpaceOnUse"><rect width="18" height="14" fill="#9aa0a4"/><ellipse cx="5" cy="4" rx="4" ry="3" fill="#c7cbce" stroke="#7d8387" stroke-width=".8"/><ellipse cx="13" cy="10" rx="4" ry="3" fill="#b9bec1" stroke="#7d8387" stroke-width=".8"/></pattern>
    <pattern id="zeminaZrna" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="6" cy="8" r="1.2" fill="#5e4430" opacity=".6"/><circle cx="20" cy="18" r="1.6" fill="#c9ab84" opacity=".5"/><circle cx="25" cy="5" r=".9" fill="#4d3626" opacity=".6"/><circle cx="11" cy="24" r="1.1" fill="#d2b791" opacity=".4"/></pattern>
    <filter id="tien" x="-10%" y="-20%" width="130%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".25"/></filter>
    <clipPath id="vykres"><rect width="1200" height="720" rx="0"/></clipPath>
  </defs>
  <g clip-path="url(#vykres)">
  <!-- obloha a interiér -->
  <rect width="1200" height="262" fill="url(#nebe)"/>
  <path d="M0 214q40 -30 80 -8q30 -26 70 -4q40 -24 80 2q30 -14 60 8q30 -18 70 4v52H0Z" fill="#7da36b" opacity=".45"/>
  <ellipse cx="160" cy="70" rx="70" ry="16" fill="#fff" opacity=".7"/><ellipse cx="210" cy="60" rx="46" ry="14" fill="#fff" opacity=".7"/>
  <rect x="478" y="0" width="722" height="172" fill="url(#interier)"/>
  <rect x="478" y="0" width="60" height="172" fill="url(#stinZed)"/>

  <!-- rostlá zemina: ornice a podloží -->
  <path d="M0 262H80L230 380H1200V720H0Z" fill="url(#podlozi)"/>
  <path d="M0 262H80L230 380H1200V720H0Z" fill="url(#zeminaZrna)"/>
  <path d="M0 262H80L104 281H0Z" fill="url(#ornice)"/>
  <!-- zásyp výkopu s kameny (vada 4) -->
  <rect x="230" y="356" width="970" height="26" fill="url(#podlozi)"/>
  <path d="M80 262H387V277H340V380H230Z" fill="#a8916f"/>
  <path d="M80 262H387V277H340V380H230Z" fill="url(#zeminaZrna)"/>
  <path d="M80 262L230 380" stroke="#5b432e" stroke-width="2" stroke-dasharray="8 6" fill="none"/>
  ${kameny}
  <!-- tráva -->
  <rect x="0" y="256" width="384" height="8" fill="#4f8a34"/>
  ${travy}

  <!-- štěrkopísek pod podlahou -->
  <rect x="540" y="280" width="660" height="100" fill="url(#sterkopisek)"/>
  <!-- drenáž v obsypu -->
  <rect x="262" y="350" width="78" height="30" fill="url(#drenaz)"/>
  <circle cx="300" cy="366" r="12" fill="#e9a23b" stroke="#a96a16" stroke-width="2"/>
  <circle cx="300" cy="366" r="7" fill="#3b2a12"/>

  <!-- základový pas -->
  <rect x="340" y="280" width="200" height="80" fill="url(#kamenivo)" stroke="#6f7372" stroke-width="1.5"/>
  <rect x="340" y="352" width="200" height="8" fill="#000" opacity=".12"/>
  <!-- podkladní beton a podlaha -->
  <rect x="478" y="230" width="722" height="50" fill="url(#kamenivo)" stroke="#6f7372" stroke-width="1.2"/>
  <rect x="478" y="226" width="722" height="5" fill="url(#asfalt)"/>
  <rect x="478" y="186" width="722" height="40" fill="#f2f0ea" stroke="#c9c6bd" stroke-width="1"/>
  <path d="M478 196h722M478 206h722M478 216h722" stroke="#dcd9cf" stroke-width="1"/>
  <rect x="478" y="176" width="722" height="10" fill="#b9b6ad"/>
  <rect x="478" y="170" width="722" height="6" fill="#a87b4f"/>
  <rect x="478" y="230" width="722" height="10" fill="#000" opacity=".08"/>

  <!-- zdivo z keramických tvárnic, lomová čára nahoře -->
  <rect x="390" y="40" width="88" height="240" fill="url(#tvarnice)" stroke="#6d321b" stroke-width="1.5"/>
  <rect x="390" y="40" width="10" height="240" fill="#000" opacity=".12"/>
  <path d="M384 40h30l6 -10l6 20l6 -10h52" stroke="#20252e" stroke-width="1.6" fill="none"/>
  <rect x="390" y="270" width="88" height="10" fill="#d9d4c9"/>

  <!-- svislá hydroizolace: končí v terénu (vada 2), ostrý kout (vada 3), bez ochrany (vada 4) -->
  <path d="M387 262V277H337V362" fill="none" stroke="url(#asfalt)" stroke-width="6" stroke-linejoin="miter"/>
  <path d="M387 262V277H337V362" fill="none" stroke="#5a6068" stroke-width="1" stroke-linejoin="miter" transform="translate(-1.5 -1.5)" opacity=".7"/>
  <rect x="388" y="276" width="90" height="5" fill="url(#asfalt)"/>
  <path d="M384 262h7" stroke="#e9e2d0" stroke-width="2"/>

  <!-- nezámrzná hloubka -->
  <line x1="0" y1="440" x2="760" y2="440" stroke="#e8f3ff" stroke-width="2.2" stroke-dasharray="14 9"/>
  <g transform="translate(24 418)" stroke="#e8f3ff" stroke-width="2" stroke-linecap="round"><path d="M0 -9V9M-8 -4.5L8 4.5M-8 4.5L8 -4.5"/></g>
  <text x="44" y="424" class="s2 sv">nezámrzná hloubka – lokalita Vysočina, jílovitá zemina</text>

  <!-- kóta hloubky založení -->
  <g stroke="#20252e" stroke-width="1.3">
    <line x1="560" y1="262" x2="604" y2="262"/><line x1="548" y1="360" x2="604" y2="360"/>
    <line x1="594" y1="262" x2="594" y2="360"/>
    <line x1="588" y1="268" x2="600" y2="256"/><line x1="588" y1="366" x2="600" y2="354"/>
  </g>
  <g filter="url(#tien)"><rect x="604" y="298" width="52" height="26" rx="6" fill="#ffd35c" stroke="#20252e"/></g>
  <text x="630" y="316" class="s2 kota" text-anchor="middle">500</text>

  <!-- popisky -->
  ${stitek(500, 22, 'keramické zdivo 440', {to: '440 60', from: '500 22'})}
  ${stitek(1180, 122, 'podlaha: dřevo, potěr, tepelná izolace', {anchor: 'end', to: '1000 182', from: '1000 135'})}
  ${stitek(1180, 300, 'podkladní beton + asfaltové pásy typu S', {anchor: 'end', to: '860 246', from: '900 287'})}
  ${stitek(1180, 344, 'zhutněný štěrkopísek', {anchor: 'end', to: '1000 360', from: '1030 344'})}
  ${stitek(570, 400, 'základový pas, prostý beton', {to: '470 340', from: '570 400'})}
  ${stitek(30, 160, 'konec svislé izolace', {to: '387 262', from: '200 173'})}
  ${stitek(30, 240, 'upravený terén ± 0,000', {})}
  ${stitek(30, 382, 'drenáž DN 100', {to: '288 368', from: '140 395'})}
  <text x="840" y="90" class="s2 big" text-anchor="middle">OBYTNÁ MÍSTNOST</text>

  <!-- pohled A: podélný řez drenáží (vada 5) -->
  <g filter="url(#tien)"><rect x="40" y="540" width="520" height="150" rx="10" fill="#fbfaf6" stroke="#20252e" stroke-width="1.2"/></g>
  <text x="58" y="568" class="s2 big">POHLED A – podélný řez drenáží</text>
  <rect x="70" y="612" width="410" height="44" fill="url(#drenaz)" rx="3"/>
  <rect x="70" y="626" width="410" height="16" rx="8" fill="#e9a23b" stroke="#a96a16" stroke-width="1.5"/>
  <path d="${Array.from({length: 40}, (_, i) => `M${78 + i * 10} 627v14`).join('')}" stroke="#c98320" stroke-width="1.5"/>
  <path d="M140 640q18 6 36 0M250 640q18 6 36 0M360 640q18 6 36 0" fill="none" stroke="#2f7fd6" stroke-width="3.5" stroke-linecap="round"/>
  <rect x="480" y="588" width="52" height="90" fill="#c3c5c4" stroke="#20252e" stroke-width="1.5"/>
  <rect x="488" y="596" width="36" height="74" fill="#5c6166"/>
  <text x="506" y="582" class="s2" text-anchor="middle">šachtice</text>
  <g filter="url(#tien)"><rect x="232" y="590" width="92" height="24" rx="6" fill="#ffd35c" stroke="#20252e"/></g>
  <text x="278" y="607" class="s2 kota" text-anchor="middle">sklon 0,0 %</text>
  <text x="72" y="678" class="s2">roh domu</text>

  <!-- razítko výkresu -->
  <g filter="url(#tien)"><rect x="800" y="560" width="370" height="130" rx="6" fill="#fbfaf6" stroke="#20252e" stroke-width="1.4"/></g>
  <line x1="800" y1="598" x2="1170" y2="598" stroke="#20252e"/>
  <line x1="800" y1="638" x2="1170" y2="638" stroke="#c9c6bd"/>
  <text x="818" y="586" class="s2 big">RD „Kolaudace“ · kontrola TDI</text>
  <text x="818" y="624" class="s2">Fáze 1: Základy a hydroizolace</text>
  <text x="818" y="662" class="s2">Řez 1–1 · M 1:20 (orientačně)</text>
  <text x="818" y="680" class="s2 dim">Kóty v mm</text>
  </g>
</svg>`;
};
