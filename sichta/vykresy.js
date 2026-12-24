/* Výkresy s vadami z únikovky (rooms/m1–m8) a další detaily (rooms/detaily.js, d1–d6), scény podle ČSN: kreslení, zóny vad a vyhodnocení klepnutí.
   Souřadnice jsou v jednotkách výkresu 1200 × 720. Používá je vyřazovačka i Šichta. */
const Vykresy = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const OREZ = [0, 22, 1200, 574], VULE = 12, KRUH = 45;     // výřez bez spodku legendy, tolerance prstu, poloměr místa uznaného vyučujícím
  const VSE = ROOMS.slice().sort((a, b) => a.cislo - b.cislo), najdi = id => VSE.find(r => r.id === id);
  const vady = id => (najdi(id) || {vady: []}).vady;
  const cislo = v => typeof v === 'number' && isFinite(v);
  /* pořadí trefené vady, 'uz' = místo uznané vyučujícím, -1 = vedle; menší zóna má přednost, u okraje pomůže tolerance */
  function vada(id, x, y, uznane = [], nalezene = []) {
    if (!cislo(x) || !cislo(y)) return -1;
    for (const t of [0, VULE]) {
      const k = []; vady(id).forEach((v, i) => v.zona.forEach(z => { if (x >= z.x - t && x <= z.x + z.w + t && y >= z.y - t && y <= z.y + z.h + t) k.push([z.w * z.h, i]); }));
      k.sort((a, b) => a[0] - b[0]); const n = k.find(a => !nalezene.includes(a[1])) || k[0]; if (n) return n[1];
    }
    return uznane.some(u => Math.hypot(u[0] - x, u[1] - y) <= KRUH) ? 'uz' : -1;
  }
  const znacka = (x, y) => cislo(x) && cislo(y) ? `<g class="zam" transform="translate(${x} ${y})"><circle r="20"/><path d="M-32 0H-10M10 0H32M0 -32V-10M0 10V32"/></g>` : '';
  const zony = (id, jen) => vady(id).map((v, i) => !jen || jen.includes(i) ? v.zona.map((z, n) => z.skryta ? '' : `<rect class="zo" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="5"/>${n ? '' : `<g class="zc" transform="translate(${z.x} ${z.y})"><circle r="15"/><text y="7">${i + 1}</text></g>`}`).join('') : '').join('');
  const kruhy = uz => (uz || []).map(u => `<circle class="uzn" cx="${+u[0]}" cy="${+u[1]}" r="${KRUH}"/>`).join('');
  /* body = klepnutí hráčů [[x, y, trefa]] */
  const tecky = b => b.map(([x, y, ok]) => `<circle class="kl ${ok ? 'ok' : ''}" cx="${x}" cy="${y}" r="9"/>`).join('');
  const svg = (id, navic = '') => SCENES[id + 'csn'] ? SCENES[id + 'csn']().replace('viewBox="0 0 1200 720"', `viewBox="${OREZ.join(' ')}"`).replace(/<\/svg>\s*$/, `<g class="navic">${navic}</g></svg>`) : '';
  /* oprava: true = důvod i oprava, 'kratce' = jen jedno z nich (na plátno), false = jen názvy vad */
  const seznam = (id, oprava = true) => `<ol class="vady">${vady(id).map(v => `<li><b>${esc(v.nazev)}</b>${oprava ? `<span>${!v.duvod ? esc(v.oprava) : oprava === 'kratce' ? esc(v.duvod) : `${esc(v.duvod)} <b>Oprava:</b> ${esc(v.oprava)}`}</span>` : ''}</li>`).join('')}</ol>`;
  const bod = (s, e) => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(s.getScreenCTM().inverse()); return [Math.round(q.x), Math.round(q.y)]; };
  /* Výkres na dotyk s přiblížením. klep(x, y) dostane místo na výkresu; vrací funkci, která překreslí značky. */
  function platno(box, id, klep, navic = '') {
    box.innerHTML = `<div class="vykr">${svg(id, navic)}</div><button class="b w s" type="button" data-lupa>Přiblížit</button>`;
    const okno = box.querySelector('.vykr'), s = okno.querySelector('svg'), lupa = box.querySelector('[data-lupa]'); let stred = null;
    const naStred = () => { const [x, y] = stred || [600, 300]; okno.scrollLeft = x / 1200 * okno.scrollWidth - okno.clientWidth / 2; okno.scrollTop = (y - OREZ[1]) / OREZ[3] * okno.scrollHeight - okno.clientHeight / 2; };
    s.addEventListener('click', e => { const b = bod(s, e); stred = b; klep(...b); });
    lupa.onclick = () => { const z = okno.classList.toggle('zblizka'); lupa.textContent = z ? 'Celý výkres' : 'Přiblížit'; if (z) naStred(); };
    const znac = h => s.querySelector('.navic').innerHTML = h;
    /* posune přiblížený výkres i stránku na dané místo, aby nápověda nezůstala mimo obrazovku */
    znac.ukaz = (x, y) => { stred = [x, y]; naStred(); okno.scrollIntoView({block: 'nearest'}); };
    return znac;
  }
  /* klepnutí počítačového hráče: ok = do některé vady, jinak náhodně */
  function tip(id, ok) { const v = vady(id); if (!ok || !v.length) return [Math.floor(40 + Math.random() * 1120), Math.floor(60 + Math.random() * 500)]; const z = v[Math.floor(Math.random() * v.length)].zona[0]; return [Math.round(z.x + z.w * (.2 + Math.random() * .6)), Math.round(z.y + z.h * (.2 + Math.random() * .6))]; }
  return {VSE, KRUH, najdi, vady, vada, znacka, zony, kruhy, tecky, svg, seznam, bod, platno, tip};
})();
