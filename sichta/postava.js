/* Šichta – vlastní postava (SVG skládané z vrstev), výbava z obchodu a obludy na konci fází. */
const VZHLED = {
  kuze: ['#f3d3b0', '#e6b58c', '#c98f5e', '#96633f', '#6a4630'],
  vlasy: ['krátké', 'patka', 'culík', 'dlouhé', 'kudrny', 'drdol', 'pleška'],
  barva: ['#2b1d16', '#6f4529', '#bb8440', '#e3c876', '#ad4a30', '#a3a69f', '#cf6f8e'],
  vousy: ['bez vousů', 'strniště', 'plnovous', 'knír', 'bradka', 'dlouhé vousy', 'kotlety'],
  bryle: ['bez brýlí', 'brýle', 'ochranné', 'kulaté', 'sluneční'],
  detail: ['nic', 'pihy', 'řasy', 'líčka', 'náplast', 'náušnice'],
  kalhoty: ['#5d7486', '#7a6c5c', '#c4713a', '#6d8259'],
  tricko: ['#5f97ad', '#b8473a', '#6d8b4e', '#d8a53a', '#8a6b9c', '#e6dfca', '#4a4f56']
};
const VYBAVA = [
  {id: 'h0', t: 'helma', n: 'Bez přilby', cena: 0}, {id: 'h1', t: 'helma', n: 'Žlutá přilba', cena: 0},
  {id: 'h2', t: 'helma', n: 'Oranžová přilba', cena: 2000}, {id: 'h3', t: 'helma', n: 'Přilba se sluchátky', cena: 7000, ef: '+1 život v lekci', zivot: 1},
  {id: 'h4', t: 'helma', n: 'Vikinská přilba', cena: 12000, ef: '+1 život v lekci', zivot: 1}, {id: 'h5', t: 'helma', n: 'Zlatá přilba', cena: 30000, ef: '+2 životy v lekci', zivot: 2},
  {id: 'v0', t: 'vrch', n: 'Tričko', cena: 0}, {id: 'v1', t: 'vrch', n: 'Reflexní vesta', cena: 1500, ef: '+5 % výplata', mzda: .05},
  {id: 'v2', t: 'vrch', n: 'Flanelka', cena: 4000, ef: '+10 % výplata', mzda: .1}, {id: 'v3', t: 'vrch', n: 'Montérky', cena: 10000, ef: '+15 % výplata', mzda: .15},
  {id: 'v4', t: 'vrch', n: 'Sako stavbyvedoucího', cena: 25000, ef: '+25 % výplata', mzda: .25},
  {id: 'n0', t: 'nastroj', n: 'Lopata', cena: 0}, {id: 'n1', t: 'nastroj', n: 'Vodováha', cena: 2500, ef: 'Jednou za lekci škrtne dvě špatné odpovědi', skrt: 1},
  {id: 'n2', t: 'nastroj', n: 'Vrtačka', cena: 9000, ef: 'Dvojitý zásah obludy už od 2 správných za sebou', krit: 2}, {id: 'n3', t: 'nastroj', n: 'Rotační laser', cena: 18000, ef: 'Třikrát za lekci škrtne dvě špatné odpovědi', skrt: 3},
  {id: 'p0', t: 'zvire', n: 'Bez parťáka', cena: 0}, {id: 'p1', t: 'zvire', n: 'Holub z lešení', cena: 1500, ef: 'Jen dělá společnost'},
  {id: 'p2', t: 'zvire', n: 'Stavební kocour', cena: 6000, ef: 'Odpustí první chybu v lekci', stit: 1}, {id: 'p3', t: 'zvire', n: 'Hlídací pes', cena: 14000, ef: 'Odpustí první dvě chyby v lekci', stit: 2},
  /* cas = sekundy navíc u obludy a v režimu Jsem profík, body = násobek bodů k hodnosti; ve vyřazovačce ani v souboji neplatí, tam mají všichni stejně */
  {id: 't0', t: 'telefon', n: 'Bez telefonu', cena: 0}, {id: 't1', t: 'telefon', n: 'Tlačítkový telefon', cena: 1500, ef: '+5 sekund na otázku na čas', cas: 5},
  {id: 't2', t: 'telefon', n: 'Odolný telefon', cena: 6000, ef: '+10 sekund a +10 % bodů', cas: 10, body: .1}, {id: 't3', t: 'telefon', n: 'Chytrý telefon', cena: 13000, ef: '+10 sekund a +20 % bodů', cas: 10, body: .2},
  {id: 't4', t: 'telefon', n: 'Skládací telefon', cena: 28000, ef: '+15 sekund a +50 % bodů', cas: 15, body: .5},
  /* cesta = Kč navíc za každou dokončenou lekci */
  {id: 'a0', t: 'auto', n: 'Pěšky', cena: 0}, {id: 'a1', t: 'auto', n: 'Elektrokoloběžka', cena: 2000, ef: '+20 Kč za lekci', cesta: 20}, {id: 'a2', t: 'auto', n: 'Ojetý kombík', cena: 8000, ef: '+50 Kč za lekci', cesta: 50},
  {id: 'a3', t: 'auto', n: 'Dodávka', cena: 16000, ef: '+100 Kč za lekci', cesta: 100}, {id: 'a4', t: 'auto', n: 'Pickup', cena: 30000, ef: '+150 Kč za lekci', cesta: 150}, {id: 'a5', t: 'auto', n: 'Kabriolet', cena: 60000, ef: '+250 Kč za lekci', cesta: 250}
];
/* Hodnota vlastnosti. Starší postavy měly vousy a brýle dohromady v poli tvar (4 a 5 = brýle), nové je mají zvlášť. */
const vlastnost = (l, k) => l[k] !== undefined ? l[k] | 0 : k === 'vousy' ? (l.tvar < 4 ? l.tvar | 0 : 0) : k === 'bryle' ? Math.max(0, (l.tvar | 0) - 3) : 0;
const VEC = id => VYBAVA.find(v => v.id === id);
const tmav = (hex, k = .8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

/* postava(l, nalada) → obsah SVG, viewBox 0 0 160 220; nalada: '', 'rad' (radost), 'sad' (smutek).
   Kreslí se tuší (tus.js) ve vlastních souřadnicích: 0,0 = krk, chodidla y = 450. */
const PT = TUS.pero(5, 5), PH = TUS.pero(3.7, 3);
function postava(l = {}, nalada = '') { return TUS.mez('fig' + nalada + lookText(l), () => nakresliPostavu(l, nalada)); }
function nakresliPostavu(l, nalada) {
  const {ink, sh, cerna, sraf, ud, plocha} = PT, I = TUS.INK, g = (o, i) => o[i | 0] || o[0];
  const sk = g(VZHLED.kuze, l.kuze), kal = l.vrch === 'v3' ? '#4d7196' : g(VZHLED.kalhoty, l.kalhoty), vr = l.vrch || 'v0', ZL = '#e9b93c', OR = '#d9693a', KR = '#f2ead2';
  const lat = {v0: g(VZHLED.tricko, l.tricko), v1: '#7f9fb0', v2: '#b8473a', v3: '#e6dfca', v4: '#46535f'}[vr] || '#5f97ad';
  // ruka: rameno, loket, zápěstí; rukáv podle oblečení
  const ruka = (r, k, z) => { const m = (a, b, t) => a + (b - a) * t, kon = vr === 'v4' ? .86 : vr === 'v0' ? 0 : .12, dal = vr === 'v0' ? [m(r[0], k[0], .72), m(r[1], k[1], .72)] : null;
    let s = ud([[...(dal || k), 13], [...(dal ? k : [m(k[0], z[0], .5), m(k[1], z[1], .5)]), dal ? 12 : 11], [...z, 9]], sk);
    return s + ud(dal ? [[...r, 18], [m(r[0], k[0], .4), m(r[1], k[1], .4), 18], [...dal, 17]] : [[...r, 18], [...k, 17], [m(k[0], z[0], kon), m(k[1], z[1], kon), 15]], lat) + (vr === 'v2' ? ink(`M${r[0] - 12} ${r[1] + 22}L${r[0] + 14} ${r[1] + 26}M${k[0] - 14} ${k[1] - 12}L${k[0] + 12} ${k[1] - 8}`, 3) : ''); };
  const pest = (x, y) => sh(`M${x - 15} ${y - 14}C${x - 19} ${y} ${x - 16} ${y + 15} ${x - 8} ${y + 17}C${x} ${y + 19} ${x + 12} ${y + 17} ${x + 15} ${y + 10}C${x + 18} ${y} ${x + 15} ${y - 10} ${x + 9} ${y - 16}C${x} ${y - 20} ${x - 10} ${y - 20} ${x - 15} ${y - 14}Z`, sk) + ink(`M${x - 8} ${y + 1}L${x - 8} ${y + 15}M${x} ${y}L${x} ${y + 17}M${x + 8} ${y - 1}L${x + 7} ${y + 14}`, 2.6);
  let s = '';
  // nářadí v pravé ruce (vlevo na obrázku)
  const nar = {
    n0: () => sh('M-94 96L-84 96L-84 372L-94 372Z', '#b98a52') + sh('M-112 84L-66 84L-66 98L-112 98Z', '#8a5c37') + sh('M-116 360C-102 366 -76 366 -62 360L-62 408C-66 432 -80 446 -89 452C-98 446 -112 432 -116 408Z', '#a9b0ac') + ink('M-89 374L-89 420', 3) + sraf('M-74 366L-62 362L-62 408C-66 430 -76 442 -82 446Z', .7, 7),
    n1: () => sh('M-102 150L-76 150L-76 450L-102 450Z', ZL) + [170, 300, 404].map(y => sh(`M-98 ${y}h18v26h-18Z`, '#cfe08a', 2.8) + ink(`M-98 ${y + 9}h18M-98 ${y + 17}h18`, 2)).join(''),
    n2: () => sh('M-152 214L-72 208L-68 246L-150 246Z', '#3f7f86') + sh('M-100 240L-74 240L-68 292L-98 294Z', '#3f7f86') + sh('M-110 288L-58 286L-58 306L-110 308Z', '#39352f') + sh('M-170 220L-152 218L-152 242L-170 240Z', '#8b8f8a') + ink('M-206 230L-170 230', 6) + ink('M-140 224L-112 222M-140 232L-112 230', 2.4),
    n3: () => ink('M-88 316L-124 450M-88 316L-54 450M-88 316L-88 446', 9) + sh('M-114 256L-62 256L-62 318L-114 318Z', ZL) + sh('M-104 232L-72 232L-72 256L-104 256Z', '#39352f') + sh('M-102 276h28v16h-28Z', KR, 3) + `<path class="paprsek" d="M-215 244H215" stroke="#c8321e" stroke-width="5"/>`
  }[l.nastroj];
  // nohy a boty
  s += ud([[-19, 208, 27], [-25, 290, 25], [-28, 350, 21], [-31, 402, 20]], kal) + ud([[19, 208, 27], [30, 290, 25], [36, 350, 21], [43, 402, 20]], kal) + plocha('M-43 198L43 198L44 240L4 264L-4 264L-44 240Z', kal) + ink('M1 226C2 244 1 254 0 268', 3.4);
  s += sraf('M6 256C12 300 20 340 26 398L38 398C32 340 28 300 26 246Z', .5, 8) + sraf('M-45 250C-50 300 -50 350 -50 396L-40 396C-39 340 -37 300 -34 252Z', .5, 8) + ink('M-40 340C-32 348 -20 348 -10 340M22 342C32 350 44 348 56 338', 3);
  for (const x of [-31, 44]) s += sh(`M${x - 21} 396C${x - 23} 418 ${x - 25} 434 ${x - 23} 450L${x + 50} 450C${x + 52} 434 ${x + 40} 426 ${x + 21} 420C${x + 19} 412 ${x + 19} 404 ${x + 19} 396Z`, '#7c5236') + cerna(`M${x - 24} 441L${x + 51} 441L${x + 52} 452L${x - 25} 452Z`) + ink(`M${x + 4} 411L${x + 19} 407M${x + 8} 420L${x + 23} 416`, 3);
  // krk a trup
  s += sh('M-17 24L-19 64L19 64L17 24Z', sk) + cerna('M-16 38C-4 50 10 50 18 40L18 53C6 58 -6 56 -17 47Z');
  const trup = 'M-48 66C-28 53 26 53 46 66C54 104 46 154 45 210L-45 210C-48 154 -58 106 -48 66Z';
  const zapesti = {n0: [-88, 214], n1: [-88, 136], n2: [-86, 226], n3: [-88, 214]}[l.nastroj] || [-80, 226];
  if (nar) s += nar();
  s += ruka([-42, 82], l.nastroj === 'n1' ? [-82, 122] : [-78, 148], [zapesti[0], zapesti[1] - 14]) + pest(...zapesti);
  // druhá ruka: radost = nahoru, smutek = visí, jinak v bok nebo s telefonem před sebou
  const TEL = {
    t1: (x, y) => ink(`M${x + 12} ${y - 62}V${y - 84}`, 6) + sh(`M${x - 19} ${y - 64}H${x + 19}V${y + 14}H${x - 19}Z`, '#5d7486') + sh(`M${x - 12} ${y - 56}H${x + 12}V${y - 38}H${x - 12}Z`, '#cfe08a', 2.6) + [-30, -21].map(d => ink(`M${x - 11} ${y + d}h4M${x - 2} ${y + d}h4M${x + 7} ${y + d}h4`, 4.5)).join(''),
    t2: (x, y) => sh(`M${x - 25} ${y - 74}H${x + 25}V${y + 14}H${x - 25}Z`, OR) + sh(`M${x - 17} ${y - 62}H${x + 17}V${y + 4}H${x - 17}Z`, '#39352f', 3) + ink(`M${x - 9} ${y - 32}L${x + 7} ${y - 52}`, 3, KR),
    t3: (x, y) => sh(`M${x - 23} ${y - 78}H${x + 23}V${y + 14}H${x - 23}Z`, '#39352f') + sh(`M${x - 17} ${y - 71}H${x + 17}V${y + 6}H${x - 17}Z`, '#8fb6c4', 2) + ink(`M${x - 10} ${y - 60}H${x + 9}M${x - 10} ${y - 50}H${x + 4}M${x - 10} ${y - 40}H${x + 9}`, 3.4),
    t4: (x, y) => sh(`M${x - 40} ${y - 72}L${x} ${y - 80}V${y + 10}L${x - 40} ${y + 4}Z`, '#8fb6c4') + sh(`M${x} ${y - 80}L${x + 40} ${y - 72}V${y + 4}L${x} ${y + 10}Z`, '#b9d3d6') + sh(`M${x + 9} ${y - 62}L${x + 31} ${y - 58}V${y - 34}L${x + 9} ${y - 36}Z`, ZL, 2.4) + ink(`M${x - 32} ${y - 60}L${x - 9} ${y - 64}M${x - 32} ${y - 50}L${x - 14} ${y - 53}M${x - 32} ${y - 40}L${x - 9} ${y - 43}`, 3)
  }[l.telefon];
  const R2 = nalada === 'rad' ? [[42, 82], [106, 62], [118, -6]] : nalada === 'sad' ? [[42, 82], [58, 146], [58, 206]] : TEL ? [[42, 82], [84, 152], [108, 100]] : [[42, 82], [92, 138], [56, 188]];
  if (nalada === 'rad') s += (TEL ? TEL(121, -26) : '') + pest(121, -24) + ruka(...R2); else if (nalada === 'sad') s += ruka(...R2) + (TEL ? TEL(62, 262) : '') + pest(58, 222); else if (!TEL) s += ruka(...R2);
  s += sh(trup, lat);
  if (vr === 'v0') s += ink('M-20 57C-12 72 12 72 20 57', 3.4) + sraf('M26 96L46 90L44 208L20 208Z', .9, 8);
  if (vr === 'v1') { s += sh('M-19 58L-2 76L2 84L17 58L25 64L10 94L2 84L-8 94L-27 64Z', lat, 3) + sh('M-48 66L-25 59L-3 120L-3 206L-46 206C-48 152 -58 106 -48 66Z', OR) + sh('M46 66L23 59L3 120L3 206L46 206C46 152 54 102 46 66Z', OR);
    for (const d of ['M-52 142L-3 146L-3 163L-49 159Z', 'M50 142L3 146L3 163L48 159Z', 'M-42 64L-29 60L-21 144L-35 143Z', 'M40 64L28 60L21 144L35 143Z']) s += sh(d, KR, 2.8);
    s += sraf('M24 164L48 160L46 206L14 206Z', .9, 7) + sraf('M-54 102L-39 102L-37 206L-48 206Z', .9, 7); }
  if (vr === 'v2') s += ink('M-32 60C-34 110 -30 160 -28 208M-14 58L-12 208M18 58L16 208M33 61C36 110 32 160 30 208M-52 96L50 96M-52 126L48 126M-49 156L46 156M-47 184L45 184', 3.6, '#5b1f1a') + sh('M-24 58L-2 80L-12 94L-32 66Z', lat, 3.4) + sh('M22 58L2 80L12 94L32 66Z', lat, 3.4) + ink('M1 82L1 208', 3);
  if (vr === 'v3') s += sh('M-32 58L-20 56L-14 118L-28 118Z', kal, 3.6) + sh('M30 58L18 56L14 118L28 118Z', kal, 3.6) + sh('M-34 114L34 114L44 208L-44 208Z', kal) + sh('M-18 128L18 128L18 156L-18 156Z', '#5d83a8', 3) + ink('M-6 122L-6 146M4 122L4 146', 3.4, '#c99a2c') + sh('M-22 116a4 4 0 1 0 .1 0Z', ZL, 2.4) + sh('M22 116a4 4 0 1 0 .1 0Z', ZL, 2.4) + sraf('M22 160L38 156L42 206L16 206Z', .9, 7);
  if (vr === 'v4') s += sh('M-20 57L20 57L2 158Z', KR, 3) + sh('M-6 66L6 66L10 118L1 136L-8 118Z', '#b8473a', 3) + sh('M-24 58L0 154L-14 154L-38 108L-30 100L-40 92Z', '#55636f', 3.6) + sh('M24 58L2 154L14 154L38 108L30 100L40 92Z', '#55636f', 3.6) + ink('M1 154L1 208', 3) + sh('M22 128L38 126L38 136L22 138Z', KR, 2.6) + sraf('M14 160L44 160L44 206L10 206Z', .9, 7, 2.4, '#15171a');
  if (vr !== 'v4') s += sh('M-46 201L46 201L46 218L-46 218Z', '#6b4a33') + sh('M-9 200L9 200L9 219L-9 219Z', ZL, 3.2); else s += ink('M-45 209L45 209', 5);
  if (!nalada && !TEL) s += pest(50, 200);
  // hlava ve třičtvrtečním pohledu, větší kvůli čitelnosti na mobilu
  s += `<g transform="translate(${nalada === 'sad' ? '4 48) rotate(7' : '0 42'}) scale(1.8) translate(0 -42)">${hlava(l, nalada, sk)}</g>`;
  if (!nalada && TEL) s += ruka(...R2) + TEL(116, 84) + pest(114, 86);
  return `<path d="${'M34 212C60 207 110 207 128 212C108 217 56 217 34 212Z'}" fill="${I}" opacity=".22"/><g class="telo"><g transform="translate(74 212) scale(.345) translate(0 -450)">${s}</g></g>${partak(l.zvire)}`;
}
function hlava(l, nalada, sk) {
  const {ink, sh, cerna, sraf, ud, kr, plocha} = PH, I = TUS.INK, vl = VZHLED.barva[l.barva | 0] || VZHLED.barva[0], v = l.vlasy | 0, t = vlastnost(l, 'vousy'), br = vlastnost(l, 'bryle'), de = vlastnost(l, 'detail'), h = l.helma || 'h1', ph = h !== 'h0', ZL = '#e9b93c';
  let s = '';
  if (v === 3) s += sh('M-28 -34C-50 -6 -50 44 -42 66C-28 74 -8 68 -4 50L22 50C32 36 34 8 30 -14Z', vl) + ink('M-38 10C-38 30 -36 46 -34 60M-30 14C-30 34 -28 50 -26 62', 2);
  if (v === 2) s += ud([[-26, -20, 8], [-48, -14, 12], [-56, 12, 10], [-48, 38, 3]], vl) + ink('M-42 -12C-50 0 -52 14 -50 28', 2);
  if (v === 5) s += sh(ph ? kr(-40, 14, 14) : kr(-8, -66, 15), vl) + ink(ph ? 'M-48 10C-42 4 -34 8 -34 16' : 'M-17 -70C-10 -78 2 -74 2 -64', 2);
  // lebka, obličej, ucho
  s += sh('M-28 -8C-34 -46 -12 -56 4 -55C24 -54 33 -36 28 -10Z', sk) + sh('M-27 -16C-30 8 -25 24 -15 33C-7 40 4 46 13 44C21 42 25 34 27 24C28 16 29 10 27 4C25 -2 29 -6 28 -16Z', sk) + plocha('M-25 -22H26V-8H-25Z', sk);
  // vlasy
  const cap = {0: 'M-31 5C-38 -42 -16 -61 6 -59C29 -57 37 -36 30 -13C26 -24 20 -32 12 -34C0 -32 -10 -32 -16 -26C-20 -16 -20 -6 -22 1C-26 -2 -30 0 -31 5Z', 4: 'M-30 14C-42 10 -44 -4 -36 -10C-48 -18 -42 -34 -32 -34C-34 -50 -16 -60 -8 -53C0 -67 18 -63 20 -53C34 -55 42 -38 34 -30C42 -22 38 -10 30 -10C26 -20 20 -26 12 -27C2 -21 -8 -21 -16 -25C-18 -12 -20 -2 -22 5Z', 6: 'M-30 8C-34 -4 -34 -14 -30 -22C-24 -16 -20 -8 -21 2C-25 0 -28 4 -30 8Z'};
  cap[1] = cap[2] = cap[3] = 'M-31 9C-40 -42 -18 -63 8 -61C32 -59 38 -34 30 -9C28 -18 26 -22 22 -27C8 -14 -8 -16 -17 -22C-20 -12 -20 -4 -22 3C-26 0 -30 4 -31 9Z'; cap[5] = cap[0];
  s += sh(cap[v] || cap[0], vl); if (!ph && v !== 6) s += ink('M-24 -26C-20 -44 -6 -52 6 -52M-12 -34C-6 -42 6 -46 16 -44', 2.2, vl === '#2b1d16' ? '#6b5a4c' : I);
  s += sh('M-22 0C-32 -6 -34 14 -23 17C-20 14 -20 6 -22 0Z', sk, 3) + ink('M-28 5C-25 5 -25 9 -26 11', 2);
  // vousy
  if (t === 1) s += sraf('M-22 14C-18 28 -6 40 8 43C18 44 24 36 26 22C18 34 6 36 -4 28C-12 26 -18 20 -22 14Z', .9, 3.4, 1.5);
  if (t === 2) s += sh('M-26 8C-29 34 -16 48 2 53C18 56 30 44 30 20C24 14 16 16 10 18C2 16 -10 20 -17 10Z', vl) + ink('M-12 28C-8 38 -2 44 4 46M20 40C24 36 26 32 26 28', 2, '#00000088');
  if (t === 4) s += sh('M3 35C1 46 7 56 14 56C22 56 26 45 24 34C18 40 10 41 3 35Z', vl, 2.8) + ink('M10 45L12 52M17 45L16 52', 1.8, '#00000088');
  if (t === 5) s += sh('M-26 8C-34 40 -16 76 8 82C30 74 36 44 30 20C24 14 16 16 10 18C2 16 -10 20 -17 10Z', vl) + ink('M-14 32C-12 50 -4 64 4 72M2 46C4 58 8 66 10 72M22 42C22 54 18 64 14 70', 2, '#00000088');
  if (t === 6) s += sh('M-25 0C-29 18 -23 32 -11 37C-10 28 -15 16 -17 3Z', vl, 2.8);
  if (de === 1) s += [[-8, 10], [-3, 14], [-10, 16], [23, 9], [25, 14]].map(([x, y]) => plocha(kr(x, y, 1.5), '#8a4b28')).join('');
  if (de === 3) s += plocha(kr(-6, 13, 6, 4.5) + kr(24, 12, 3.5, 4), '#d9584a66');
  if (de === 5) s += sh(kr(-28, 22, 3.6), ZL, 2.4);
  // oči, obočí, nos, ústa
  s += nalada === 'rad' ? ink('M-3 -1C0 -8 6 -8 9 -1M16 -1C19 -7 24 -7 26 -1', 3.6) : `<g class="oci" style="transform-origin:10px -4px">${cerna(kr(4, -4, 3.3, 5))}${cerna(kr(20.5, -4, 2.9, 4.8))}</g>`;
  s += nalada === 'sad' ? ink('M-5 -10C0 -14 5 -17 10 -17M16 -17C21 -17 25 -14 28 -10', 3.8) : ink('M-5 -13C0 -18 6 -17 10 -14M17 -15C20 -17 24 -16 27 -12', 3.8);
  s += ink('M13 -4C15 4 21 9 20 13C18 16 14 16 11 14', 3.2);
  if (t === 3) s += sh('M13 18C4 16 -4 20 -7 28C2 30 10 28 14 24C18 28 24 28 29 25C26 18 20 16 13 18Z', vl, 2.6);
  s += nalada === 'rad' ? sh('M0 23C8 27 16 26 23 21C24 34 16 38 11 37C5 36 1 31 0 23Z', '#7a2a26', 3) + plocha('M3 25C10 28 16 27 21.500 24L21 28C15 31 8 31 4 29Z', '#f7efda') : nalada === 'sad' ? ink('M3 32C8 25 16 25 21 29', 3.2) : t === 3 ? ink('M6 32C10 34 14 34 18 32', 2.8) : ink('M2 25C8 30 16 29 22 22', 3.2) + ink('M8 33C11 35 14 35 17 33', 2.2);
  if (t < 2) s += ink('M0 21C-2 24 -2 27 0 29', 2);
  if (br === 1) s += plocha(kr(3, -3, 10) + kr(22, -3, 8.5, 10), '#ffffff55') + ink(kr(3, -3, 10) + kr(22, -3, 8.5, 10) + 'M-7 -4L-24 -2', 2.8);
  if (br === 2) s += plocha('M-10 -14L31 -14L31 0C31 9 20 9 15 5C10 10 -10 10 -10 0Z', '#ecd78a99') + ink('M-10 -14L31 -14L31 0C31 9 20 9 15 5C10 10 -10 10 -10 0Z', 3) + ink('M-10 -8L-28 -4', 5);
  if (br === 3) s += plocha(kr(3, -3, 10.5) + kr(23, -3, 8.5, 10), '#ffffff44') + ink(kr(3, -3, 10.5) + kr(23, -3, 8.5, 10) + 'M-7 -4L-24 -2', 4.2);
  if (br === 4) s += cerna('M-10 -12L14 -12C15 0 10 7 3 7C-5 7 -10 0 -10 -12ZM16 -12L33 -12C33 0 29 7 24 7C19 7 16 0 16 -12Z') + ink('M12 -11L18 -11M-9 -9L-26 -4', 3.6) + ink('M-4 -7L1 0M21 -7L25 0', 2.2, '#ffffffaa');
  if (de === 2 && br !== 4) s += ink('M-1 -8L-6 -12M2 -9L-1 -14M23 -8L27 -12M20 -9L22 -14', 2.4);
  if (de === 4) s += `<g transform="rotate(-24 -6 15)">${sh('M-15 11H3V19H-15Z', '#f2dcb4', 2.2)}${ink('M-9 11V19M-3 11V19', 1.6)}</g>`;
  // přilby
  const hel = (c, c2) => sh('M-36 -13C-39 -45 -19 -62 3 -62C28 -61 38 -41 36 -14C14 -24 -14 -23 -36 -13Z', c) + ink('M-3 -61C-10 -51 -12 -36 -11 -21M10 -61C16 -51 18 -36 17 -19', 3) + sh('M-39 -14C-17 -25 20 -25 52 -8C52 -3 45 -2 37 -5C14 -15 -14 -14 -38 -5Z', c2 || c) + sraf('M-34 -19C-36 -42 -27 -53 -16 -57C-24 -44 -26 -33 -24 -21Z', 1.1, 5, 2);
  if (h === 'h1') s += hel(ZL); if (h === 'h2') s += hel('#d9693a');
  if (h === 'h3') s += hel('#f2ead2') + ink('M-22 -24L-25 4', 6) + sh('M-35 -4C-38 8 -36 22 -28 24C-18 24 -14 16 -15 6C-16 -4 -22 -9 -28 -8C-32 -8 -34 -6 -35 -4Z', '#b8473a') + ink('M-29 -1C-31 6 -30 12 -27 17', 2.2);
  if (h === 'h4') s += sh('M-32 -28C-54 -28 -66 -44 -62 -70C-54 -54 -42 -50 -26 -48Z', '#f2ead2') + sh('M34 -28C54 -28 66 -44 62 -70C54 -54 42 -50 28 -48Z', '#f2ead2') + ink('M-52 -44L-44 -52M52 -44L45 -52', 2.4) + hel('#a9b0ac', '#8b8f8a') + [-26, -4, 20, 38].map((x, i) => cerna(kr(x, [-14, -19, -17, -10][i], 2))).join('');
  if (h === 'h5') s += hel('#eec23a', '#d79a22') + sh('M3 -52L7 -43L16 -42L9 -36L11 -27L3 -32L-5 -27L-3 -36L-10 -42L-1 -43Z', '#fbf0c2', 2.4) + ink('M46 -52L56 -62M52 -42L66 -46M34 -64L38 -76', 3);
  return s;
}
/* parťáci stojí vpravo u nohou */
function partak(z) {
  const {ink, sh, cerna, sraf, kr} = PT, wrap = (t, s) => `<g class="zvire" transform="${t}">${s}</g>`;
  if (z === 'p1') return wrap('translate(136 212) scale(.36)', ink('M-6 -26L-8 0M10 -26L10 0M-18 0L0 0M2 0L20 0', 5, '#b8573a') + sh('M-62 -34C-40 -40 -30 -62 -8 -66C8 -68 14 -82 18 -94C24 -110 48 -110 52 -94C54 -84 50 -76 48 -66C46 -38 24 -22 -4 -22C-24 -22 -44 -26 -62 -34Z', '#9aa7ab') + sh('M-44 -36C-26 -56 0 -60 18 -50C8 -34 -20 -28 -44 -36Z', '#77868c', 4) + ink('M-24 -40C-12 -46 0 -48 8 -46', 3) + sh('M50 -94L66 -88L50 -84Z', '#d9693a', 3.4) + cerna(kr(38, -94, 4)) + sraf('M20 -78L48 -72C48 -62 44 -54 38 -48L16 -62Z', .4, 6));
  if (z === 'p2') return wrap('translate(136 212) scale(.36)', ink('M-34 -12C-66 -16 -66 -56 -48 -70', 13) + ink('M-34 -12C-66 -16 -66 -56 -48 -70', 7, '#cf8440') + sh('M-38 0C-46 -34 -30 -66 0 -68C30 -66 44 -34 38 0Z', '#cf8440') + ink('M-10 0L-10 -22M12 0L12 -22M-34 -30L-20 -28M-34 -18L-22 -17M34 -30L22 -28', 3.4) + sh('M-34 -112L-28 -134L-10 -124L14 -124L32 -134L36 -112C40 -84 24 -64 2 -64C-22 -64 -38 -84 -34 -112Z', '#dc954f') + sh('M-30 -118C-30 -146 -10 -152 2 -152C18 -152 34 -142 34 -118C14 -126 -10 -126 -30 -118Z', '#e9b93c') + ink('M-38 -116C-14 -128 18 -128 44 -114', 6) + cerna(kr(-10, -100, 4, 6)) + cerna(kr(16, -100, 4, 6)) + cerna('M-3 -88L9 -88L3 -81Z') + ink('M3 -81C-2 -74 -8 -76 -10 -78M3 -81C8 -74 14 -76 16 -78M-22 -88L-48 -92M-22 -82L-46 -80M28 -88L54 -92M28 -82L52 -80', 2.6));
  if (z !== 'p3') return '';
  const PS = '#a8683c', noha = x => sh(`M${x - 9} -34L${x - 8} -8C${x - 9} -2 ${x - 8} 0 ${x - 4} 0L${x + 14} 0C${x + 16} -6 ${x + 10} -9 ${x + 8} -9L${x + 10} -34Z`, PS);
  return wrap('translate(131 213) scale(.235)', PT.sh('M-96 -52C-118 -60 -130 -82 -128 -98C-120 -90 -112 -74 -92 -66Z', PS, 7) + noha(-68) + noha(38) + sh('M-100 -50C-98 -72 -70 -74 -40 -70C-10 -68 14 -72 34 -80L62 -104L82 -74C74 -52 66 -36 48 -30C10 -22 -50 -22 -82 -28C-94 -32 -100 -40 -100 -50Z', PS, 7) + noha(-84) + noha(54) + sraf('M-90 -38C-50 -28 20 -28 52 -38L48 -29C10 -22 -50 -22 -82 -27Z', .8, 9, 4) + sh('M42 -78L60 -58L68 -64L52 -86Z', '#d9693a', 5) + sh('M52 -112C56 -128 78 -132 90 -120L128 -104C134 -100 132 -90 124 -90L100 -88C96 -80 82 -78 72 -80C58 -84 50 -98 52 -112Z', PS, 7) + cerna(kr(126, -102, 7)) + ink('M124 -94C116 -90 108 -92 102 -96', 4) + cerna(kr(91, -112, 5, 6)) + sh('M62 -122C48 -118 42 -96 48 -76C56 -68 68 -78 70 -92C74 -104 74 -116 62 -122Z', '#7d4a2a', 6));
}

/* Čím hráč jezdí: šířka 170, země y = 0, předek vpravo. S postavou l sedí řidič uvnitř, bez ní vůz jen stojí. */
const PA = TUS.pero(3.4, 3);
function vozidlo(id, l, nalada = '') { return TUS.mez('voz' + id + nalada + (l ? lookText(l) : ''), () => nakresliVozidlo(id, l, nalada)); }
function nakresliVozidlo(id, l, nalada) {
  const {ink, sh, cerna, sraf, kr, plocha} = PA, ZL = '#e9b93c', KR = '#f2ead2', SK = '#cfe0de';
  const kolo = (x, r = 18) => cerna(kr(x, -r, r)) + sh(kr(x, -r, r * .5), '#a9b0ac', 2.2) + cerna(kr(x, -r, 2.4));
  const ridic = (x, y) => l ? `<g transform="translate(${x} ${y}) scale(.52)">${hlava(l, nalada, VZHLED.kuze[l.kuze | 0] || VZHLED.kuze[0])}</g>` : '';
  // okno: sklo, řidič oříznutý tvarem okna, rám
  const okno = (d, x, y) => plocha(d, SK) + (l && x ? `<clipPath id="ok-${id}"><path d="${d}"/></clipPath><g clip-path="url(#ok-${id})">${ridic(x, y)}</g>` : ink(d.replace(/^M([-\d.]+) ([-\d.]+).*/, (_, a, b) => `M${+a + 8} ${+b + 26}L${+a + 20} ${+b + 8}M${+a + 16} ${+b + 28}L${+a + 26} ${+b + 13}`), 2, '#ffffffcc')) + ink(d, 3);
  const svetla = (x, y) => sh(`M${x - 9} ${y}H${x}V${y + 11}H${x - 9}Z`, '#f7e9a8', 2.4) + sh(`M4 ${y}H11V${y + 11}H4Z`, '#c8412e', 2.4);
  if (id === 'a1') return (l ? `<g transform="translate(20 -140) scale(.6)">${postava(l, nalada)}</g>` : '') + kolo(34, 10) + kolo(134, 10) + sh('M30 -18H120V-10H30Z', '#39352f') + ink('M134 -10L120 -92', 7) + ink('M104 -92H132', 7) + sh('M122 -76H133L135 -64H125Z', ZL, 2.4);
  if (id === 'a2') return ink('M34 -110H104M42 -104V-111M96 -104V-111', 3) + sh('M22 -118H122V-111H22Z', '#b98a52', 2.6) + sh('M4 -16V-46C4 -52 8 -54 14 -54L24 -96C26 -102 30 -104 36 -104H104C110 -104 114 -102 118 -96L136 -56L158 -50C166 -48 168 -42 168 -34V-16Z', '#a98f5c') + okno('M34 -96H62V-54H24Z') + okno('M70 -96H104L122 -54H70Z', 92, -78) + ink('M66 -102V-18M74 -40H84M132 -52V-26', 2.6) + plocha('M8 -26C16 -32 22 -24 18 -18H6ZM112 -20C118 -30 128 -26 126 -18Z', '#9c5a34') + sraf('M70 -50H128L126 -18H70Z', .6, 7, 1.6) + svetla(168, -44) + kolo(38) + kolo(132);
  if (id === 'a3') return ink('M30 -134V-126M96 -134V-126M14 -134H112M14 -142H112M24 -142V-134M40 -142V-134M56 -142V-134M72 -142V-134M88 -142V-134M104 -142V-134', 3) + sh('M4 -16V-116C4 -122 8 -126 14 -126H108C116 -126 122 -122 126 -114L144 -66L160 -58C166 -55 168 -50 168 -42V-16Z', KR) + sh('M4 -52H78V-34H4Z', '#d9693a', 2.4) + okno('M84 -112H110L130 -62H84Z', 103, -82) + ink('M78 -124V-18M84 -50H94M40 -124V-18', 2.6) + sraf('M8 -34H76V-18H8Z', .6, 7, 1.6) + svetla(168, -50) + kolo(36) + kolo(132);
  if (id === 'a4') return sh('M10 -62V-78H30V-62ZM30 -62V-78H50V-62Z', '#cf8560', 2.4) + sh('M20 -78V-92H42V-78Z', '#cf8560', 2.4) + sh('M2 -24V-62H62V-108C62 -112 66 -114 70 -114H110C116 -114 120 -112 124 -104L140 -66L160 -60C168 -58 170 -52 170 -44V-24Z', '#3f7f86') + okno('M72 -106H110L128 -64H72Z', 95, -87) + ink('M62 -62V-28M130 -60V-34M74 -50H86M8 -52H56', 2.6) + sraf('M66 -46H126L124 -26H66Z', .6, 7, 1.6) + svetla(170, -52) + kolo(36, 22) + kolo(134, 22);
  if (id === 'a5') return (l ? sh('M62 -40C62 -58 72 -62 86 -62C100 -62 108 -58 110 -40Z', VZHLED.tricko[l.tricko | 0] || VZHLED.tricko[0]) + ridic(84, -84) : '') + sh('M52 -44V-68C54 -72 62 -72 64 -68V-44Z', '#6b4a33', 2.6) + sh('M4 -16V-34C8 -46 22 -50 46 -50H60L66 -42H108L114 -52C138 -50 160 -44 168 -32V-16Z', '#c8412e') + ink('M114 -52L100 -80', 5) + ink('M66 -42V-20M108 -42V-20M72 -34H82M20 -30H56', 2.6) + ink('M120 -44C138 -42 150 -38 158 -34', 2.2, KR) + sraf('M8 -28H164V-18H8Z', .6, 7, 1.6) + svetla(168, -34) + kolo(38) + kolo(132);
  return '';
}

/* Obludy = závady na konci každé fáze. viewBox 0 0 160 160 */
const OBLUDY = {
  m1: {n: 'Spodní voda', h: 'Teče ti do základů.', b: '#6f9fb8'}, m2: {n: 'Trhlina', h: 'Leze zdí a šíří se.', b: '#c4704c'},
  m3: {n: 'Průhyb', h: 'Sedí ti na stropě.', b: '#a3aaa3'}, m4: {n: 'Zatékání', h: 'Našlo si cestu pod krytinu.', b: '#7d8fb0'},
  m5: {n: 'Průvan', h: 'Fouká každou spárou.', b: '#a9c9c4'}, m6: {n: 'Vrzavá podlaha', h: 'Ozve se vždycky v noci.', b: '#b98a52'},
  m7: {n: 'Ucpaný odpad', h: 'Bublá a nejde pryč.', b: '#8a9150'}, m8: {n: 'Plíseň', h: 'Miluje tepelné mosty.', b: '#8fa35a'},
  finale: {n: 'Kolaudační komise', h: 'Chce vidět všechny doklady.', b: '#6d6480'}
};
const PO = TUS.pero(3.4, 3);
function obluda(f, zranena) { return TUS.mez('obl' + f + !!zranena, () => nakresliObludu(f, zranena)); }
function nakresliObludu(f, zranena) {
  const {ink, sh, cerna, sraf, kr, plocha} = PO, o = OBLUDY[f] || OBLUDY.m1, b = o.b, B = '#f7efda', t = tmav(b, .72);
  const oci = (x, y, d = 20, r = 13) => [x - d, x + d].map((a, i) => sh(kr(a, y, r, r * 1.12), B, 3) + (zranena ? ink(`M${a - 6} ${y - 6}L${a + 6} ${y + 6}M${a + 6} ${y - 6}L${a - 6} ${y + 6}`, 4) : cerna(kr(a - 4, y + 3, r * .42, r * .52)))).join('') + ink(`M${x - d - r - 4} ${y - r - 7}L${x - d + r} ${y - r + 3}M${x + d + r + 4} ${y - r - 7}L${x + d - r} ${y - r + 3}`, 6);
  const zuby = (x, y, w = 44) => { const h = w / 2; return zranena ? ink(`M${x - h} ${y + 12}C${x - h / 2} ${y} ${x + h / 2} ${y} ${x + h} ${y + 12}`, 5) : cerna(`M${x - h} ${y}C${x - h / 2} ${y + 7} ${x + h / 2} ${y + 7} ${x + h} ${y - 1}C${x + h * .9} ${y + 18} ${x + h * .4} ${y + 25} ${x} ${y + 25}C${x - h * .5} ${y + 25} ${x - h * .9} ${y + 16} ${x - h} ${y}Z`) + plocha(`M${x - h * .75} ${y + 2}L${x - h * .5} ${y + 11}L${x - h * .25} ${y + 4}ZM${x + h * .2} ${y + 4}L${x + h * .45} ${y + 12}L${x + h * .7} ${y + 2}ZM${x - h * .3} ${y + 23}L${x - h * .1} ${y + 15}L${x + h * .1} ${y + 24}Z`, B); };
  const tela = {
    m1: () => sh('M80 8C92 40 132 74 132 108C132 138 108 152 80 152C52 152 28 138 28 108C28 74 68 40 80 8Z', b) + sraf('M118 78C130 96 134 116 124 132C112 148 92 152 76 151C104 144 122 120 118 78Z', .8, 6) + ink('M44 104C44 88 52 76 60 66', 5, B) + oci(80, 88) + zuby(80, 112) + sh('M2 158V146C12 134 20 146 30 146C40 146 46 134 56 146C66 154 74 134 84 146C94 154 102 134 112 146C122 154 130 136 140 146C148 152 154 144 158 142V158Z', t) + ink('M12 26C18 34 18 42 12 44C6 42 6 34 12 26ZM144 40C150 48 150 56 144 58C138 56 138 48 144 40Z', 3),
    m2: () => sh('M20 16H140V152H20Z', b) + ink('M20 43H140M20 70H140M20 97H140M20 124H140M60 16V43M104 16V43M40 43V70M84 43V70M122 43V70M60 70V97M104 70V97M40 97V124M122 97V124M60 124V152M104 124V152', 2.4) + sraf('M112 16H140V152H122Z', .8, 7) + cerna('M88 14L70 38L92 54L72 74L86 92L66 114L88 130L74 154L84 154L100 128L78 114L98 92L84 76L106 52L84 38L98 14Z') + oci(80, 68, 30, 14) + zuby(80, 96, 54),
    m3: () => ink('M16 46V154M144 46V154', 11) + sh('M4 26H156V46C120 112 40 112 4 46Z', b) + sh('M4 26H156V40H4Z', '#d8d2c0') + sraf('M30 74C60 98 100 98 130 74C108 102 52 104 30 74Z', .6, 6) + ink('M22 46C60 76 100 76 138 46', 2.4) + oci(80, 58, 22, 12) + zuby(80, 74, 38) + ink('M80 108V138', 7, '#b8332a') + ink('M68 126L80 142L92 126', 7, '#b8332a') + ink('M34 88L28 98M48 96L44 108M126 88L132 98M112 96L116 108', 3),
    m4: () => sh('M36 84C14 86 4 66 12 52C6 34 26 22 40 28C48 6 80 2 92 16C112 6 136 18 132 38C154 42 156 70 136 78C124 90 60 90 36 84Z', b) + sraf('M20 74C60 88 110 84 148 58C148 72 136 78 134 79C120 92 56 90 34 84Z', .5, 6) + oci(80, 44) + zuby(80, 60, 36) + [[36, 96], [64, 104], [92, 96], [120, 104], [50, 130], [106, 132]].map(([x, y], i) => sh(`M${x} ${y}C${x + 9} ${y + 13} ${x + 8} ${y + 23} ${x} ${y + 23}C${x - 8} ${y + 23} ${x - 9} ${y + 13} ${x} ${y}Z`, '#8fb6c4', 2.8)).join(''),
    m5: () => sh('M78 154C64 146 72 138 68 132C36 136 34 116 42 108C10 104 8 80 20 72C0 38 40 14 66 22C108 6 160 20 146 60C160 82 142 104 126 104C126 126 104 128 98 126C96 144 86 148 78 154Z', b) + ink('M28 62C60 82 110 80 138 56M32 92C64 108 104 104 130 86M58 120C74 126 90 124 102 116', 3.4) + ink('M36 34C54 24 76 24 92 28M120 34C130 40 134 48 132 54', 2.6) + oci(80, 54, 21, 13) + (zranena ? zuby(80, 78, 26) : cerna(kr(80, 88, 9, 11))) + ink('M150 96C160 92 160 82 152 82M6 118C18 112 28 118 24 126M130 134C142 130 152 134 150 142', 3),
    m6: () => sh('M8 106H152V124H8Z', t) + ink('M28 124V154M132 124V154', 11) + sh('M12 62L56 50L60 100L16 106Z', b) + sh('M62 48L104 54L102 102L60 98Z', b) + sh('M108 58L152 52L148 104L106 100Z', b) + ink('M20 76C30 72 40 72 50 70M22 92C32 90 42 90 52 88M70 62L96 66M116 72C126 68 136 70 144 68M114 90L142 90', 2.2) + sraf('M108 80L150 76L148 104L106 100Z', .9, 6) + oci(80, 68, 24, 13) + zuby(80, 88, 48) + ink('M22 40L12 24M46 34L42 16M80 32V12M114 34L118 16M138 38L150 24', 5, '#b8573a'),
    m7: () => sh('M50 2H110V28H50Z', '#a9b0ac') + sh('M42 26H118V40H42Z', '#c9cbc0') + sh('M52 40H108C136 62 142 90 138 114C134 142 108 154 80 154C52 154 26 142 22 114C18 90 24 62 52 40Z', b) + sraf('M122 60C138 90 134 120 116 138C104 150 84 153 70 153C110 142 124 110 122 60Z', .8, 6) + oci(80, 80) + zuby(80, 102, 48) + [[42, 122, 8], [116, 122, 6], [40, 66, 6], [56, 140, 5], [124, 92, 5]].map(c => sh(kr(...c), '#a3ad62', 2.8)).join('') + ink('M62 6V24M98 8V22', 2.4),
    m8: () => `<g transform="translate(80 152) scale(.62)">${sh('M-92 0C-120 -6 -122 -40 -104 -52C-128 -70 -118 -108 -92 -110C-100 -140 -72 -166 -46 -156C-36 -186 10 -190 22 -162C50 -176 80 -152 72 -124C102 -124 116 -92 98 -70C122 -56 122 -10 92 0Z', b, 5.4) + sraf('M-92 0C-120 -6 -122 -40 -104 -52C-90 -30 -40 -14 40 -22C80 -28 100 -50 98 -70C122 -56 122 -10 92 0Z', .7, 9, 3) + [[-76, -84, 8], [-54, -132, 6], [52, -130, 7], [80, -88, 6], [-20, -164, 5], [-84, -30, 6], [78, -34, 7]].map(c => ink(kr(...c), 3)).join('')}</g>${oci(81, 84, 17, 13)}${zuby(81, 108, 54)}`,
    finale: () => sh('M12 156C12 118 20 98 46 92H114C140 98 148 118 148 156Z', b) + sh('M62 90H98L80 132Z', B, 3) + sh('M76 94H84L88 118L80 130L72 118Z', '#b8473a', 2.8) + sh('M46 40C46 14 114 14 114 40C118 66 108 90 80 92C52 90 42 66 46 40Z', '#eec39c') + sh('M44 50C38 12 60 4 80 4C102 4 122 14 116 50C112 34 104 26 96 24C82 32 60 28 54 26C48 34 46 42 44 50Z', '#8b8f8a') + oci(80, 50, 16, 10) + ink('M52 50L46 48M108 50L114 48', 3) + zuby(80, 68, 32) + sh('M4 96L50 86L62 142L16 152Z', B) + ink('M14 106L46 99M16 116L48 109M19 126L50 119M21 136L40 132', 2.6) + sh('M118 102H150V120H118Z', '#8a5c37') + sh('M128 82H140V102H128Z', '#8a5c37') + sh('M114 120H154V128H114Z', '#b8473a') + sraf('M96 136H146V156H90Z', .8, 6)
  };
  return (tela[f] || tela.m1)();
}

/* Obluda pro vyřazovačku: vyučující jako komiksový záporák, vlastní postava v plášti s obří červenou tužkou. viewBox 0 0 240 240.
   st '' | 'zas' (právě dostal) | 'ko'; skoda 0–3 = jak moc je poničený podle zbývajících životů */
const vyucujici = (st = '', skoda = 0) => TUS.mez('vyuc' + st + skoda, () => {
  const {ink, sh, cerna, sraf, kr, plocha} = PO, ko = st === 'ko', zas = st === 'zas', d = ko ? 3 : skoda, KU = '#dfa98a', VT = '#51453b', VS = '#a09a90', VO = '#8d8277', PL = '#2c2b33', MI = '#34466b', CE = '#c8412e', OC = '#8f9693', RU = '#3a3940';
  const zr = f => `<g transform="translate(240 0) scale(-1 1)">${f}</g>`;
  const hrot = sh('M-10 -70L0 -100L10 -70Z', '#e8c795', 3) + cerna('M-4 -88L0 -101L4 -88Z');
  const zare = d > 2 ? '' : [34, 22].map(w => `<path d="M0 -92V-14" stroke="#ff6a4a" stroke-opacity=".26" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const tuzka = `<g transform="translate(34 152) rotate(-13)">${zare}${d > 2 ? sh('M-10 52V-18L-4 -30L1 -20L6 -32L10 -20V52Z', CE) : sh('M-10 52V-70H10V52Z', CE) + hrot + ink('M-3 -64V46', 2.2, '#ffb3a0')}${sh('M-10 52H10V66H-10Z', '#e9b0a0')}</g>` + (d > 2 && !ko ? `<g transform="translate(88 108) rotate(-58) scale(.8)">${sh('M-10 -30L-4 -40L2 -28L10 -38V-70H-10Z', CE)}${hrot}</g>` : '');
  const pest = sh('M16 148C16 136 28 132 40 134C54 134 60 144 58 156C56 168 42 174 30 170C20 168 14 160 16 148Z', RU) + ink('M24 144H48M22 152H50M25 161H47', 2.4, '#77757f');
  const nar = sh('M20 206C12 176 40 150 80 158C80 178 66 194 46 210Z', OC) + ink('M32 184C44 172 58 166 72 166', 2.6, '#c9cdc6') + cerna(kr(40, 194, 2.6)) + cerna(kr(66, 172, 2.6)) + sh('M36 166L30 144L50 157Z', OC);
  /* oči pod těžkými víčky */
  const oko = (x, s) => ko ? ink(`M${x - 8} 80L${x + 8} 94M${x + 8} 80L${x - 8} 94`, 4.2) : zas ? ink(`M${x - 10 * s} 80L${x + 8 * s} 87L${x - 10 * s} 94`, 4.2)
    : sh(`M${x - 13} 88C${x - 7} 79 ${x + 7} 79 ${x + 13} 88C${x + 7} 95 ${x - 7} 95 ${x - 13} 88Z`, '#fffdf4', 2) + plocha(kr(x + s, 87, 5.6), CE) + cerna(kr(x + s, 87, 2.8)) + plocha(`M${x - 14} 87C${x - 7} 77 ${x + 7} 77 ${x + 14} 87C${x + 7} ${d > 1 ? 85 : 83} ${x - 7} ${d > 1 ? 85 : 83} ${x - 14} 87Z`, KU) + ink(`M${x - 14} 87C${x - 7} ${d > 1 ? 85 : 82.5} ${x + 7} ${d > 1 ? 85 : 82.5} ${x + 14} 87`, 3.4);
  const strana = sh('M84 50L72 54L77 61L66 65L73 72L64 79L73 84L67 93L76 96L74 106L84 108C84 90 86 74 92 60Z', VS) + ink('M78 66L84 72M75 80L82 83M78 93L82 95', 1.8, '#6f695f');
  return sh('M10 246C4 196 22 164 70 148L50 84L94 128H146L190 84L170 148C218 164 236 196 230 246Z', PL) + sh('M50 84L94 128L74 152Z', '#8f2f28') + sh('M190 84L146 128L166 152Z', '#8f2f28') + sraf('M176 160C214 172 230 200 230 246H190Z', .8, 8, 2, '#55535f')
    + (d > 1 ? sh('M206 246L198 218L190 232L184 206L176 246Z', '#c5d5cf', 2.6) : '')
    + sh('M46 246C46 194 72 166 100 154H140C168 166 194 194 194 246Z', MI) + sraf('M150 170C176 182 194 206 194 246H168Z', .8, 7, 1.8)
    + sh('M96 132H144V164H96Z', KU) + sraf('M96 146H144V160H96Z', .3, 6, 1.8) + sh('M88 152C98 168 142 168 152 152L144 178L120 188L96 178Z', CE)
    + sh('M78 136C58 150 66 178 104 192L120 200L136 192C174 178 182 150 162 136C162 158 142 176 120 182C98 176 78 158 78 136Z', '#445a85') + sh(kr(100, 194, 4.2), '#d8d2c0', 2) + sh(kr(140, 194, 4.2), '#d8d2c0', 2) + ink('M100 199C98 212 100 222 97 232M140 199C142 212 139 220 142 228', 3, '#e8e0c8')
    + sh('M100 214H140V228H100Z', '#e9b93c', 2.6) + sh('M112 217H128V225H112Z', '#cfe39a', 1.8) + ink('M117 217V225M123 217V225', 1.4)
    + nar + zr(nar) + (d > 0 ? ink('M186 170L194 180L188 188L198 198', 2.6) : '') + (d > 1 ? ink('M44 176L52 184L46 192L56 200', 2.8) : '')
    // hlava: uši, obličej, vous, vlasy
    + sh('M84 84C74 80 72 104 85 112Z', KU) + sh('M156 84C166 80 168 104 155 112Z', KU)
    + sh('M83 58C80 84 81 108 86 126C93 144 106 153 120 153C134 153 147 144 154 126C159 108 160 84 157 58C148 42 92 42 83 58Z', KU) + sraf('M146 70C156 90 154 118 146 130C140 112 142 90 146 70Z', .9, 6, 1.5, '#a86f55')
    + sh('M83 108C83 128 91 145 106 151C115 155 125 155 134 151C149 145 157 128 157 108C153 116 151 124 145 131C138 140 130 142 120 142C110 142 102 140 95 131C89 124 87 116 83 108Z', VO, 2.6) + ink('M90 126L93 134M97 135L100 143M106 141L108 149M116 144V151M126 144L125 151M135 140L133 148M143 134L140 142M150 125L147 133', 2, '#d9d3c6') + ink('M94 130L96 138M112 144L112 150M130 143L129 150M147 130L144 138', 1.8, VT)
    + ink('M112 82C112 92 108 100 106 107C107 113 114 112 120 116C126 112 133 113 134 107C132 100 128 92 128 82', 3) + ink('M99 108C96 112 95 116 95 119M141 108C144 112 145 116 145 119', 2, '#a86f55')
    + (d > 1 ? plocha('M124 90C130 100 150 101 156 90C152 80 128 80 124 90Z', '#8a5a86') : '')
    + oko(100, 1) + oko(140, -1) + (ko || zas ? '' : ink('M91 98C96 101 104 101 109 98M131 98C136 101 144 101 149 98', 1.8, '#a86f55'))
    + (ko ? ink('M86 72C94 68 104 68 113 73M127 73C136 68 146 68 154 72', 6.5, VT) : d > 2 ? ink('M86 78C94 71 104 69 113 70M127 70C136 69 146 71 154 78', 6.5, VT) : ink('M85 71C94 68 105 71 114 78M126 78C135 71 146 68 155 71', 7, VT)) + (ko ? '' : ink('M117 70V77M123 70V77', 2))
    + (ko ? ink('M104 134C110 126 130 126 136 134', 4) : zas ? cerna(kr(120, 131, 11, 8)) : d > 2 ? sh('M103 126H137V136H103Z', '#fffdf4', 2.8) + ink('M110 126V136M118 126V136M126 126V136M132 126V136M103 131H137', 1.8) : d > 1 ? ink('M104 131C110 126 116 134 122 129C128 126 132 132 137 129', 3.6) : ink('M104 129C112 127 128 127 138 125', 3.8))
    + sh('M98 126C100 116 112 113 120 116C128 113 140 116 142 126C144 132 142 137 140 139C139 130 132 124 120 123C108 124 101 130 100 139C98 137 96 132 98 126Z', '#6d6055', 2.4) + (zas || ko ? '' : sh('M114 137C117 135 123 135 126 137C126 143 123 147 120 147C117 147 114 143 114 137Z', VT, 1.8)) + (ko ? sh('M114 130H125V142C124 148 115 148 114 142Z', '#d98a86', 2.2) : '')
    + strana + zr(strana)
    + sh('M84 68C78 60 80 52 74 48L82 45L77 35L89 36L88 22L99 29L103 14L112 25L120 9L126 23L137 11L140 26L153 18L151 32L165 31L158 43L168 49L159 54C161 60 160 64 156 68C154 58 148 54 143 57L138 66L133 55L126 63L118 54L109 62L103 54L95 60C89 60 86 63 84 68Z', VT) + ink('M96 34L102 46M112 30L113 45M128 28L125 44M143 34L136 47M152 42L146 51M88 44L95 52', 2, '#a59a8a')
    + (d > 0 ? `<g transform="translate(149 112) rotate(-24)">${sh('M-11 -4H11V4H-11Z', '#f0d9b0', 2)}${ink('M-3 -2V2M3 -2V2', 1.6)}</g>` : '')
    + (d > 2 ? sh('M82 60C104 52 136 52 158 60L157 71C136 63 104 63 83 71Z', '#fbf3dd', 2.6) + plocha(kr(104, 61, 5, 3.6), CE) + sh('M158 60L176 54L172 66L178 74L157 70Z', '#fbf3dd', 2.4) : '')
    + (d > 1 && !ko ? sh('M66 100C60 110 61 117 67 118C73 117 73 110 66 100ZM176 74C170 84 171 91 177 92C183 91 183 84 176 74Z', '#8fb6d4', 2.2) : '')
    + (d > 2 && !ko ? ink('M196 60C188 52 200 46 194 36C190 28 200 24 198 16M212 74C206 66 216 60 210 52', 3.4, '#77757f') : '')
    + (ko ? '' : tuzka + pest) + (ko ? `<g transform="translate(120 236) rotate(83) scale(.9)">${sh('M-10 52V-18L-4 -30L1 -20L6 -32L10 -20V52Z', CE)}</g>` : '')
    + (ko ? [[62, 26], [120, -6], [180, 26]].map(([x, y]) => sh(`M${x} ${y - 11}L${x + 3} ${y - 3}L${x + 12} ${y - 3}L${x + 5} ${y + 3}L${x + 8} ${y + 12}L${x} ${y + 6}L${x - 8} ${y + 12}L${x - 5} ${y + 3}L${x - 12} ${y - 3}L${x - 3} ${y - 3}Z`, '#e9b93c', 2.4)).join('') : '');
});
const vyucujiciSvg = (st, skoda) => `<svg viewBox="-12 -18 252 260" aria-hidden="true">${vyucujici(st, skoda)}</svg>`;
/* stupeň poničení a věta podle zbývajících životů */
const skodaZ = (hp, max) => { const p = hp / max; return p > .75 ? 0 : p > .5 ? 1 : p > .25 ? 2 : 3; };
const REC_OBLUDY = ['Na tohle jste se učili?', 'Au. Kdo vám poradil?', 'Počkat, tohle nebylo v plánu.', 'Dost! Zkoušku dáme jindy.', 'Dobře. Umíte to.'];
/* Nálepky, které na plátno posílají vyřazení. Pořadí se přenáší po síti, nové přidávat jen na konec. */
const NALEPKY = ['Smích', 'Úžas', 'Slzy', 'Palec nahoru', 'Cihla', 'Srdce'];
const nalepka = i => TUS.mez('nal' + i, () => { const {ink, sh, cerna, kr} = PO, Z = '#e9b93c', tv = sh(kr(32, 32, 26), Z);
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${[
    () => tv + ink('M17 27L25 22M17 22L25 27M47 27L39 22M47 22L39 27', 3) + cerna('M17 35H47C46 50 18 50 17 35Z') + sh('M24 44C28 40 36 40 40 44C36 48 28 48 24 44Z', '#c8412e', 1.4),
    () => tv + sh(kr(23, 25, 6), '#fff', 2) + sh(kr(41, 25, 6), '#fff', 2) + cerna(kr(23, 25, 2.2)) + cerna(kr(41, 25, 2.2)) + cerna(kr(32, 45, 6, 8)),
    () => tv + ink('M17 24C20 28 25 28 27 24M37 24C39 28 44 28 47 24M23 47C27 40 37 40 41 47', 3.2) + sh('M19 30C14 38 14 44 19 45C24 44 24 38 19 30ZM45 30C40 38 40 44 45 45C50 44 50 38 45 30Z', '#8fb6d4', 2),
    () => sh('M22 30L32 8C38 6 42 11 40 17L37 26H52C57 27 57 33 54 35C57 38 55 43 52 43C53 47 51 50 48 50C48 54 45 56 42 56H22Z', '#eec39c') + sh('M8 28H22V58H8Z', '#3f6f8c') + ink('M42 35H53M42 43H51M41 50H47', 2.2),
    () => sh('M6 26L18 16H58L48 26Z', '#d98d6c') + sh('M6 26H48V48H6Z', '#c06a42') + sh('M48 26L58 16V38L48 48Z', '#9a4f2f') + ink('M14 34H26M30 40H42', 2),
    () => sh('M32 56C10 40 4 26 10 16C16 6 28 10 32 20C36 10 48 6 54 16C60 26 54 40 32 56Z', '#c8412e') + ink('M16 24C16 18 20 16 23 17', 3, '#f0b0a0')
  ][i]()}</svg>`; });

/* vzhled jako krátký text pro přenos po síti; při čtení se každá hodnota ověří */
const VN = ['vousy', 'bryle', 'detail'];
const VZ = ['kuze', 'vlasy', 'barva', 'tvar', 'kalhoty'], VB = ['helma', 'vrch', 'nastroj', 'zvire'];
const lookText = l => [...[...VZ, ...VB].map(k => k === 'tvar' ? l[k] | 0 : l[k]), l.tricko | 0, ...VN.map(k => vlastnost(l, k)), l.telefon || 't0', l.auto || 'a0'].join('.');
function lookZ(t) { const a = String(t).split('.'), l = {}; VZ.forEach((k, i) => l[k] = Math.min(6, Math.max(0, a[i] | 0))); VB.forEach((k, i) => l[k] = (VYBAVA.find(v => v.t === k && v.id === a[5 + i]) || VYBAVA.find(v => v.t === k)).id); l.tricko = Math.min(6, Math.max(0, a[9] | 0)); VN.forEach((k, i) => { if (a[10 + i] !== undefined) l[k] = Math.min(6, Math.max(0, a[10 + i] | 0)); }); ['telefon', 'auto'].forEach((k, i) => l[k] = (VYBAVA.find(v => v.t === k && v.id === a[13 + i]) || VYBAVA.find(v => v.t === k)).id); return l; }
const nahodnyLook = () => { const n = m => Math.floor(Math.random() * m); return {kuze: n(5), vlasy: n(7), barva: n(7), tvar: 0, vousy: n(2) * n(7), bryle: n(2) * n(5), detail: n(2) * n(6), kalhoty: n(4), tricko: n(7), helma: ['h1', 'h1', 'h2'][n(3)], vrch: ['v0', 'v1', 'v2'][n(3)], nastroj: ['n0', 'n1'][n(2)], zvire: 'p0', telefon: ['t0', 't0', 't1', 't2', 't3'][n(5)], auto: 'a0'}; };
/* vzhled, který má každý zdarma */
const zakladniLook = () => Object.assign(nahodnyLook(), {helma: 'h1', vrch: 'v0', nastroj: 'n0', telefon: 't0'});
const VOLNE = ['kuze', 'vlasy', 'barva', 'tvar', 'vousy', 'bryle', 'detail', 'kalhoty', 'tricko'];   // co jde měnit bez nákupu
/* výběr vzhledu; tlačítka nesou data-k (vlastnost) a data-v (pořadí) */
const editorVzhledu = l => { const ba = (k, n) => `<div class="sk"><b>${n}</b><div class="rad">${VZHLED[k].map((c, i) => `<button class="ba ${(l[k] | 0) === i ? 'on' : ''}" style="background:${c}" data-k="${k}" data-v="${i}" aria-label="${n} ${i + 1}"></button>`).join('')}</div></div>`;
  const ci = (k, n) => `<div class="sk"><b>${n}</b><div class="rad">${VZHLED[k].map((c, i) => `<button class="ci ${vlastnost(l, k) === i ? 'on' : ''}" data-k="${k}" data-v="${i}">${c}</button>`).join('')}</div></div>`;
  return ba('kuze', 'Pleť') + ci('vlasy', 'Vlasy') + ba('barva', 'Barva vlasů') + ci('vousy', 'Vousy') + ci('bryle', 'Brýle') + ci('detail', 'Detail obličeje') + (l.vrch === 'v0' ? ba('tricko', 'Tričko') : '') + ba('kalhoty', 'Kalhoty'); };
/* postava jako obrázek: když jich je na stránce čtyřicet, prohlížeč každou vykreslí jen jednou */
const FIGURKY = {};
function figurka(l, nalada = '') { const k = lookText(l) + nalada; return `<img alt="" src="${FIGURKY[k] = FIGURKY[k] || URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -8 172 226" width="172" height="226">${postava(l, nalada)}</svg>`], {type: 'image/svg+xml'}))}">`; }
