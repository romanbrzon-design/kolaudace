/* Šichta – vlastní postava (SVG skládané z vrstev), výbava z obchodu a obludy na konci fází. */
const VZHLED = {
  kuze: ['#ffd9bd', '#f2bd94', '#d6965f', '#9c6238', '#643c22'],
  vlasy: ['krátké', 'patka', 'culík', 'dlouhé', 'kudrny', 'drdol', 'pleška'],
  barva: ['#2b1d16', '#6b3f22', '#c98a3a', '#f0cf73', '#b5452c', '#9aa3aa', '#e85aa0'],
  tvar: ['nic', 'strniště', 'plnovous', 'knír', 'brýle', 'ochranné brýle'],
  kalhoty: ['#2f4a63', '#5b5148', '#c96a1e', '#3f6b45']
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
  {id: 'p2', t: 'zvire', n: 'Stavební kocour', cena: 6000, ef: 'Odpustí první chybu v lekci', stit: 1}, {id: 'p3', t: 'zvire', n: 'Hlídací pes', cena: 14000, ef: 'Odpustí první dvě chyby v lekci', stit: 2}
];
const VEC = id => VYBAVA.find(v => v.id === id);
const tmav = (hex, k = .8) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

/* postava(l, nalada) → obsah SVG, viewBox 0 0 160 220; nalada: '', 'rad' (radost), 'sad' (smutek) */
function postava(l = {}, nalada = '') {
  const K = '#22303c', g = (o, i) => o[i | 0] || o[0];
  const sk = g(VZHLED.kuze, l.kuze), vl = g(VZHLED.barva, l.barva), kal = g(VZHLED.kalhoty, l.kalhoty), sk2 = tmav(sk, .88);
  const tr = {v0: '#4fb4e8', v1: '#4fb4e8', v2: '#c0392b', v3: '#e9edf0', v4: '#2b3a4a'}[l.vrch] || '#4fb4e8';
  const v = l.vlasy | 0, t = l.tvar | 0, h = l.helma || 'h1', ram = 0;
  let s = `<ellipse cx="80" cy="212" rx="46" ry="6" fill="#22303c" opacity=".18"/><g class="telo">`;
  // dlouhé vlasy vzadu
  if (v === 3) s += `<path d="M38 62Q34 118 46 122H114Q126 118 122 62Z" fill="${vl}"/>`;
  if (v === 2) s += `<path d="M112 46q26 4 22 40q-3 14-12 16q4-24-12-34z" fill="${vl}"/>`;
  // nohy a boty
  s += `<path d="M57 158h22v44H57zM81 158h22v44H81z" fill="${kal}"/><path d="M50 200h29v12H46q0-10 4-12zM81 200h29q4 2 4 12H81z" fill="#5a3b22"/><path d="M46 209h33v3H46zM81 209h33v3H81z" fill="${K}"/>`;
  // levá ruka
  s += `<g transform="rotate(${nalada === 'rad' ? 128 : 0} 52 118)"><rect x="37" y="112" width="17" height="44" rx="8" fill="${tr}"/><circle cx="45.5" cy="158" r="8.5" fill="${sk}"/></g>`;
  // trup
  s += `<path d="M50 118q0-12 12-12h36q12 0 12 12v46H50z" fill="${tr}"/>`;
  if (l.vrch === 'v1') s += `<path d="M50 116q2-10 12-10h8l10 18 10-18h8q10 0 12 10v46H82v-34h-4v34H50z" fill="#ff7a1a"/><path d="M50 140h28v7H50zM82 140h28v7H82zM58 107h6v33h-6zM96 107h6v33h-6z" fill="#f4f7a0"/>`;
  if (l.vrch === 'v2') s += `<path d="M58 106v58M72 106v58M88 106v58M102 106v58M50 122h60M50 138h60M50 152h60" stroke="${K}" stroke-width="3" opacity=".45"/><path d="M68 106l12 10 12-10" fill="none" stroke="#fff" stroke-width="3"/>`;
  if (l.vrch === 'v3') s += `<path d="M58 128h44v36H58z" fill="#2f6fb0"/><path d="M62 106v24M98 106v24" stroke="#2f6fb0" stroke-width="7"/><rect x="68" y="134" width="24" height="14" rx="2" fill="#245a91"/><path d="M73 130v9M78 130v9" stroke="#f2b632" stroke-width="2.5"/><circle cx="62" cy="129" r="2.5" fill="#f2b632"/><circle cx="98" cy="129" r="2.5" fill="#f2b632"/>`;
  if (l.vrch === 'v4') s += `<path d="M68 106h24l-12 40z" fill="#fff"/><path d="M80 112l5 6-3 22-2 4-2-4-3-22z" fill="#e8562a"/><path d="M66 106l14 42 14-42" fill="none" stroke="#1d2935" stroke-width="3"/><circle cx="80" cy="154" r="2" fill="#f2b632"/><rect x="92" y="124" width="11" height="8" rx="1" fill="#fff"/>`;
  s += `<path d="M50 158h60v8H50z" fill="#7a4a2b"/><path d="M75 157h10v10H75z" fill="#f2b632"/>`;
  // hlava
  s += `<rect x="70" y="92" width="20" height="18" fill="${sk2}"/><rect x="42" y="30" width="76" height="70" rx="32" fill="${sk}"/><circle cx="42" cy="68" r="8" fill="${sk}"/><circle cx="118" cy="68" r="8" fill="${sk}"/>`;
  // vlasy
  if (v === 0) s += `<path d="M42 62q-4-36 38-36t38 36q-6-14-14-16H56q-8 2-14 16z" fill="${vl}"/>`;
  if (v === 1) s += `<path d="M42 64q-6-40 38-40t38 40q-4-12-10-14q-34 2-46-10q-4 14-20 24z" fill="${vl}"/>`;
  if (v === 2 || v === 3) s += `<path d="M41 70q-6-46 39-46t39 46q-6-22-20-26q-30 6-58 26z" fill="${vl}"/>`;
  if (v === 4) s += [[46, 52], [50, 36], [64, 27], [80, 24], [96, 27], [110, 36], [114, 52]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="13" fill="${vl}"/>`).join('');
  if (v === 5) s += `<circle cx="80" cy="16" r="14" fill="${vl}"/><path d="M42 62q-4-36 38-36t38 36q-14-20-38-20t-38 20z" fill="${vl}"/>`;
  // obličej
  const oy = 66;
  s += nalada === 'rad' ? `<path d="M57 ${oy}q6-9 12 0M91 ${oy}q6-9 12 0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    : `<g class="oci"><ellipse cx="63" cy="${oy}" rx="5" ry="6.5" fill="${K}"/><ellipse cx="97" cy="${oy}" rx="5" ry="6.5" fill="${K}"/><circle cx="65" cy="${oy - 2.5}" r="1.8" fill="#fff"/><circle cx="99" cy="${oy - 2.5}" r="1.8" fill="#fff"/></g>`;
  s += `<path d="M54 ${oy - 13}q8-${nalada === 'sad' ? -3 : 5} 16 0M90 ${oy - 13}q8-${nalada === 'sad' ? -3 : 5} 16 0" stroke="${v === 6 ? K : vl}" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="75" rx="5" ry="4" fill="${sk2}"/>`;
  if (t === 1) s += `<path d="M46 76q4 24 34 24t34-24q-6 8-14 6-10-4-20 0-10-4-20 0-8 2-14-6z" fill="${vl}" opacity=".28"/>`;
  if (t === 2) s += `<path d="M44 70q0 40 36 40t36-40q-6 12-16 10-10-3-20 0-10-3-20 0-10 2-16-10z" fill="${vl}"/>`;
  s += nalada === 'sad' ? `<path d="M70 92q10-8 20 0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    : nalada === 'rad' ? `<path d="M67 84h26q-1 13-13 13t-13-13z" fill="#7a2430"/><path d="M69 84h22v4H69z" fill="#fff"/>`
    : `<path d="M69 86q11 9 22 0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  if (t === 3) s += `<path d="M80 79q-10-4-20 6q12 4 20-1q8 5 20 1q-10-10-20-6z" fill="${vl}"/>`;
  if (t === 4) s += `<g fill="#ffffff55" stroke="${K}" stroke-width="3"><circle cx="63" cy="${oy}" r="12"/><circle cx="97" cy="${oy}" r="12"/><path d="M75 ${oy}h10" fill="none"/></g>`;
  if (t === 5) s += `<path d="M46 56h68v10q0 12-14 12-10 0-20-6-10 6-20 6-14 0-14-12z" fill="#ffe36b99" stroke="#ff7a1a" stroke-width="3"/>`;
  // přilby
  const hel = (c, c2) => `<path d="M40 48q0-36 40-36t40 36z" fill="${c}"/><path d="M71 12h18v36H71z" fill="${c2}"/><path d="M34 46h92q4 0 4 5t-4 5H34q-4 0-4-5t4-5z" fill="${c2}"/><path d="M50 36q4-14 16-17" stroke="#fff" stroke-width="4" opacity=".6" fill="none" stroke-linecap="round"/>`;
  if (h === 'h1') s += hel('#ffd21f', '#f0b400'); if (h === 'h2') s += hel('#ff7a1a', '#de5c00');
  if (h === 'h3') s += hel('#ffffff', '#dfe6ea') + `<rect x="30" y="54" width="14" height="24" rx="6" fill="#c0281e"/><rect x="116" y="54" width="14" height="24" rx="6" fill="#c0281e"/>`;
  if (h === 'h4') s += `<path d="M40 40Q12 34 16 4q12 18 30 18zM120 40q28-6 24-36q-12 18-30 18z" fill="#f6efe2"/>` + hel('#9aa3aa', '#6d7780') + `<circle cx="52" cy="51" r="2.5" fill="#f2b632"/><circle cx="80" cy="51" r="2.5" fill="#f2b632"/><circle cx="108" cy="51" r="2.5" fill="#f2b632"/>`;
  if (h === 'h5') s += hel('#ffcf33', '#e39d00') + `<path d="M80 18l4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1z" fill="#fff6c9"/>`;
  // pravá ruka s nářadím
  const nas = {n0: `<path d="M114 78h5v96h-5z" fill="#b0793f"/><path d="M107 78h19v5h-19z" fill="#7a4a2b"/><path d="M104 172h25v18q-6 14-12.5 16q-6.5-2-12.5-16z" fill="#8b98a3"/>`,
    n1: `<rect x="109" y="96" width="14" height="96" rx="2" fill="#ffd21f" stroke="${K}" stroke-width="1.5"/><rect x="112" y="136" width="8" height="16" rx="3" fill="#b8f26b"/><path d="M112 142h8M112 146h8" stroke="${K}"/>`,
    n2: `<path d="M104 148h34v14h-34z" fill="#1f7a8c"/><path d="M106 160h12v20h-12z" fill="#1f7a8c"/><path d="M103 178h18v8h-18z" fill="${K}"/><path d="M138 151h8v8h-8z" fill="${K}"/><path d="M146 154h14v2h-14z" fill="#8b98a3"/>`,
    n3: `<path d="M116 170L104 210M116 170L130 210M116 170V208" stroke="#b0793f" stroke-width="3"/><rect x="104" y="146" width="24" height="24" rx="3" fill="#ffd21f" stroke="${K}" stroke-width="1.5"/><rect x="109" y="138" width="14" height="9" fill="${K}"/><path class="paprsek" d="M0 143H160" stroke="#ff2d1a" stroke-width="2"/>`}[l.nastroj] || '';
  s += `<g transform="rotate(${ram} 108 118)">${nas}<rect x="106" y="112" width="17" height="44" rx="8" fill="${tr}"/><circle cx="115" cy="158" r="8.5" fill="${sk}"/></g></g>`;
  // parťák
  if (l.zvire === 'p1') s += `<g class="zvire" transform="translate(8 184)"><path d="M4 14q2-12 16-10l4-6q8-2 8 6l4 2-5 2q-1 14-15 13z" fill="#8b98a3"/><path d="M8 14q8-6 16 0-6 6-16 0z" fill="#5f6d78"/><circle cx="27" cy="1.5" r="1.5" fill="#e8562a"/><path d="M17 20v7M22 20v7" stroke="#e8562a" stroke-width="2"/></g>`;
  if (l.zvire === 'p2') s += `<g class="zvire" transform="translate(2 170)"><path d="M6 40Q-6 26 4 14" stroke="#e08a3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 42q-2-22 14-22t14 22z" fill="#e08a3a"/><path d="M8 2l7 5h10l7-5v16q-2 9-12 9T8 18z" fill="#f09a48"/><circle cx="15" cy="14" r="2" fill="${K}"/><circle cx="25" cy="14" r="2" fill="${K}"/><path d="M18 19h4l-2 2z" fill="#c0392b"/><path d="M10 5q10-9 20 0z" fill="#ffd21f"/></g>`;
  if (l.zvire === 'p3') s += `<g class="zvire" transform="translate(-4 164)"><path d="M8 48V28q0-8 12-8h8q10 0 10 10v18h-7V38H15v10z" fill="#7a4a2b"/><path d="M12 4h22q8 6 8 14h-10q-2 8-12 6-10-2-8-20z" fill="#8f5a35"/><path d="M12 4q-10 4-6 18 8-2 8-12z" fill="#5a3b22"/><circle cx="26" cy="11" r="2" fill="${K}"/><circle cx="41" cy="16" r="2.5" fill="${K}"/><path d="M12 24h20v4H12z" fill="#e8562a"/></g>`;
  return s;
}

/* Obludy = závady na konci každé fáze. viewBox 0 0 160 160 */
const OBLUDY = {
  m1: {n: 'Spodní voda', h: 'Teče ti do základů.', b: '#2f86d6'}, m2: {n: 'Trhlina', h: 'Leze zdí a šíří se.', b: '#c4532f'},
  m3: {n: 'Průhyb', h: 'Sedí ti na stropě.', b: '#8b98a3'}, m4: {n: 'Zatékání', h: 'Našlo si cestu pod krytinu.', b: '#4a5fc4'},
  m5: {n: 'Průvan', h: 'Fouká každou spárou.', b: '#7fc9d8'}, m6: {n: 'Vrzavá podlaha', h: 'Ozve se vždycky v noci.', b: '#a86a32'},
  m7: {n: 'Ucpaný odpad', h: 'Bublá a nejde pryč.', b: '#6f7d3a'}, m8: {n: 'Plíseň', h: 'Miluje tepelné mosty.', b: '#3f8f57'},
  finale: {n: 'Kolaudační komise', h: 'Chce vidět všechny doklady.', b: '#4b3a6b'}
};
function obluda(f, zranena) {
  const K = '#22303c', o = OBLUDY[f] || OBLUDY.m1, b = o.b, t = tmav(b, .72);
  const oci = (x, y, d = 22, r = 11) => [x - d, x + d].map((a, i) => `<circle cx="${a}" cy="${y}" r="${r}" fill="#fff"/>${zranena ? `<path d="M${a - 5} ${y - 5}l10 10M${a + 5} ${y - 5}l-10 10" stroke="${K}" stroke-width="3"/>` : `<circle cx="${a - 2}" cy="${y + 2}" r="${r * .5}" fill="${K}"/>`}<path d="M${a - r} ${y - r + (i ? 6 : -4)}L${a + r} ${y - r + (i ? -4 : 6)}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`).join('');
  const zuby = (x, y, w = 40) => `<path d="M${x - w / 2} ${y}h${w}q-2 16-${w / 2} 16t-${w / 2}-16z" fill="#3a1420"/><path d="M${x - w / 2 + 3} ${y}l5 7 5-7zM${x + w / 2 - 13} ${y}l5 7 5-7z" fill="#fff"/>`;
  const tela = {
    m1: `<path d="M80 12Q132 78 132 106q0 44-52 44t-52-44q0-28 52-94z" fill="${b}"/><path d="M48 104q0-18 14-38" stroke="#bfe3ff" stroke-width="7" fill="none" stroke-linecap="round"/>${oci(80, 86)}${zuby(80, 112)}<path d="M4 150q12-14 24 0t24 0 24 0 24 0 24 0 24 0v10H4z" fill="${t}"/>`,
    m2: `<path d="M22 20h116v130H22z" fill="${b}"/><path d="M22 46h116M22 72h116M22 98h116M22 124h116M60 20v26M104 20v26M42 46v26M84 46v26M122 46v26M60 72v26M104 72v26M42 98v26M122 98v26M60 124v26M104 124v26" stroke="#f3d9c4" stroke-width="3"/><path d="M84 20l-12 22 18 14-16 18 10 14-14 22 16 16-10 24" stroke="${K}" stroke-width="8" fill="none"/>${oci(80, 70, 28)}${zuby(80, 100, 46)}`,
    m3: `<path d="M6 34h148v18q-74 78-148 0z" fill="${b}"/><path d="M6 34h148v10H6z" fill="#b9c4cc"/><path d="M14 52v98M146 52v98" stroke="${t}" stroke-width="12"/><path d="M20 46q60 56 120 0" stroke="${t}" stroke-width="4" fill="none" stroke-dasharray="8 6"/>${oci(80, 62)}${zuby(80, 82, 34)}<path d="M80 98v30m-9-10l9 12 9-12" stroke="#e0301e" stroke-width="6" fill="none"/>`,
    m4: `<path d="M34 78q-26-2-22-26t28-20q8-24 38-22t36 24q30-4 34 20t-26 24z" fill="${b}"/>${oci(80, 50)}${zuby(80, 66, 34)}<g class="kapky" fill="#5cb8ff"><path d="M40 92q10 16 0 20t0-20zM66 104q12 18 0 23t0-23zM94 92q10 16 0 20t0-20zM120 106q12 18 0 23t0-23zM52 130q10 15 0 19t0-19zM106 132q10 15 0 19t0-19z"/></g>`,
    m5: `<path d="M80 150q-14-8-6-16-38-2-32-22-32-8-20-34-16-34 30-46 40-14 66 8 34 20 14 46 4 26-26 30-4 20-20 18 4 10-6 16z" fill="${b}"/><path d="M30 60q50 18 100-4M36 92q44 14 82-2M58 118q22 8 42-2" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>${oci(80, 54)}<circle cx="80" cy="84" r="11" fill="#3a1420"/>`,
    m6: `<path d="M10 104h140v18H10z" fill="${t}"/><path d="M14 62l42-10 4 48-44 6zM62 52l42 4-2 46-40-2zM108 58l42-4-4 48-40 2z" fill="${b}"/><path d="M22 76l26-6M24 90l28-4M70 66l26 2M116 72l26-2M114 90l28-2" stroke="${t}" stroke-width="3"/>${oci(80, 70, 26)}${zuby(80, 92, 44)}<path d="M26 122v28M134 122v28" stroke="${t}" stroke-width="10"/><path d="M20 40l-8-12M80 36V20M140 40l8-12" stroke="#e8562a" stroke-width="5" stroke-linecap="round"/>`,
    m7: `<path d="M50 6h60v26H50z" fill="#9aa3aa"/><path d="M42 30h76v12H42z" fill="#c7d0d6"/><path d="M52 42h56q36 30 30 70-4 38-58 38t-58-38q-6-40 30-70z" fill="${b}"/><circle cx="46" cy="122" r="8" fill="#93a34e"/><circle cx="112" cy="130" r="11" fill="#93a34e"/><circle cx="118" cy="98" r="6" fill="#93a34e"/>${oci(80, 82)}${zuby(80, 104, 44)}`,
    m8: `<g fill="${b}">${[[80, 84, 48], [38, 62, 22], [120, 58, 24], [32, 108, 22], [128, 106, 24], [62, 132, 22], [104, 134, 20], [80, 34, 22]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}"/>`).join('')}</g><g fill="${t}">${[[40, 58], [126, 60], [30, 112], [126, 116], [66, 136], [80, 28], [104, 130], [50, 100]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="6"/>`).join('')}</g>${oci(80, 76)}${zuby(80, 100)}`,
    finale: `<path d="M20 150q0-54 26-62h68q26 8 26 62z" fill="${b}"/><path d="M66 88h28l-14 46z" fill="#fff"/><path d="M80 92l6 8-4 26h-4l-4-26z" fill="#c0281e"/><rect x="46" y="20" width="68" height="70" rx="26" fill="#f2bd94"/><path d="M46 46q4-34 34-34t34 34q-10-14-34-14T46 46z" fill="#6d7780"/>${oci(80, 54, 17, 10)}${zuby(80, 72, 28)}<g transform="rotate(-14 34 120)"><rect x="8" y="96" width="46" height="54" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M15 108h32M15 118h32M15 128h20" stroke="#8b98a3" stroke-width="3"/></g><path d="M118 104h26v16h-26zM126 88h10v18h-10z" fill="#7a4a2b"/><path d="M116 120h30v6h-30z" fill="#c0281e"/>`
  };
  return tela[f] || tela.m1;
}

/* vzhled jako krátký text pro přenos po síti; při čtení se každá hodnota ověří */
const VZ = ['kuze', 'vlasy', 'barva', 'tvar', 'kalhoty'], VB = ['helma', 'vrch', 'nastroj', 'zvire'];
const lookText = l => [...VZ, ...VB].map(k => l[k]).join('.');
function lookZ(t) { const a = String(t).split('.'), l = {}; VZ.forEach((k, i) => l[k] = Math.min(6, Math.max(0, a[i] | 0))); VB.forEach((k, i) => l[k] = (VYBAVA.find(v => v.t === k && v.id === a[5 + i]) || VYBAVA.find(v => v.t === k)).id); return l; }
const nahodnyLook = () => { const n = m => Math.floor(Math.random() * m); return {kuze: n(5), vlasy: n(7), barva: n(7), tvar: n(6), kalhoty: n(4), helma: ['h1', 'h1', 'h2'][n(3)], vrch: ['v0', 'v1', 'v2'][n(3)], nastroj: ['n0', 'n1'][n(2)], zvire: 'p0'}; };
