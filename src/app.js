/* Kolaudace – prototyp herní smyčky jedné místnosti */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const data = Ulozeni.nacti();
data.vysledky = data.vysledky || {};
let S = null;      // stav rozehrané místnosti
let tik = null;    // interval časovače

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const cas = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- úvod a mapa fází ---------- */
function domu() {
  clearInterval(tik); S = null;
  const prezdivka = data.prezdivka || '';
  app.innerHTML = `
  <main class="home">
    <header class="hero">
      <div class="badge">TDI · technický dozor investora</div>
      <h1>${esc(GAME.nazev)}</h1>
      <p class="sub">${esc(GAME.podtitul)}</p>
      <p class="story">Investor vám svěřil dozor na stavbě rodinného domu. Stavbyvedoucí spěchá a stavební deník čeká na podpis. Každou fázi smíte převzít, až když najdete všechny vady a víte, jak je opravit. Na konci čeká kolaudace.</p>
    </header>
    <label class="nick">Přezdívka do žebříčku
      <input id="nick" maxlength="20" value="${esc(prezdivka)}" placeholder="např. Betonář42" autocomplete="off">
      <small>Jen přezdívka, žádné jméno ani e-mail.</small>
    </label>
    <ol class="mapa">
      ${FAZE.map((f, i) => {
        const room = ROOMS.find(r => r.id === f.id);
        const v = data.vysledky[f.id];
        const otevreno = room || f.id === 'finale';
        return `<li class="faze ${otevreno ? 'open' : 'lock'} ${f.id === 'finale' ? 'fin' : ''}" data-id="${f.id}">
          <span class="num">${f.id === 'finale' ? '★' : i + 1}</span>
          <span class="nm">${esc(f.nazev)}</span>
          <span class="st">${v ? `${v.skore} b · ${cas(v.cas)}` : otevreno ? (f.id === 'finale' ? '15 otázek' : 'vstoupit') : 'připravujeme'}</span>
        </li>`;
      }).join('')}
    </ol>
    <button class="bonus-btn" id="trenink">📚 Trénink otázek z Chytrolínců <small>${Object.keys(data.banka || {}).length} / ${BANKA.length}</small></button>
    <button class="bonus-btn" id="bonus">📷 Fotky z dozoru <small>bonus · ${Object.keys(data.bonus || {}).length} / ${BONUS.length}</small></button>
    <section class="pravidla">
      <h2>Jak se hraje</h2>
      <ol>
        <li>Klikněte na místo, kde vidíte vadu. Klik vedle je planá reklamace: −${PRAVIDLA.minuti} bod.</li>
        <li>Nalezená vada otevře otázku. Za správnou odpověď dostanete číslici kódu.</li>
        <li>Po nalezení všech vad přijde kontrolní den: investor položí 3 otázky z Chytrolínců, každá správná odpověď +1 bod.</li>
        <li>Číslice zapište do stavebního deníku v pořadí vad 1 až 5 a podepište převzetí.</li>
        <li>Finále Kolaudace: 15 otázek ze všech fází, kolaudační souhlas dostanete za 11 správných.</li>
        <li>Nápověda stojí body: lupa ${PRAVIDLA.lupa}, ukazovátko ${PRAVIDLA.ukazovatko}.</li>
      </ol>
    </section>
    <footer class="foot">${esc(GAME.nazev)} · ${esc(GAME.verze)} · otázky z přednášek Pozemního stavitelství</footer>
  </main>`;
  $('#nick').addEventListener('input', e => { data.prezdivka = e.target.value.trim(); Ulozeni.uloz(data); });
  app.querySelectorAll('.faze.open').forEach(li => li.addEventListener('click', () => li.dataset.id === 'finale' ? kolaudace() : start(li.dataset.id)));
  $('#bonus').onclick = () => galerie();
  $('#trenink').onclick = () => trenink();
}

/* ---------- bonus: fotky z dozoru ---------- */
function galerie(jenFaze) {
  clearInterval(tik); S = null;
  data.bonus = data.bonus || {};
  const skupiny = [...FAZE.filter(f => f.id !== 'finale'), {id: 'bozp', nazev: 'BOZP na stavbě'}]
    .filter(f => !jenFaze || f.id === jenFaze)
    .map(f => ({f, fotky: BONUS.filter(b => b.faze === f.id)})).filter(g => g.fotky.length);
  const body = Object.values(data.bonus).filter(Boolean).length * BONUS_BODY;
  app.innerHTML = `<main class="home galerie">
    <header class="hud" style="grid-template-columns:auto 1fr auto"><button class="ghost" id="zpet" aria-label="Zpět na mapu">←</button>
      <div class="title"><small>bonus</small><b>Fotky z dozoru</b></div><div class="stat"><small>body</small><b>${body}</b></div></header>
    <p class="story">Skutečné fotky ze staveb. Najděte, co je na nich špatně. Za správnou odpověď na první pokus +${BONUS_BODY} body.</p>
    ${skupiny.map(g => `<section><h2>${esc(g.f.nazev)}</h2><div class="fotky">${g.fotky.map(b => {
      const st = b.id in data.bonus ? (data.bonus[b.id] ? 'ok' : 'bad') : '';
      return `<button class="foto ${st}" data-id="${b.id}"><img src="img/bonus/${b.id}.jpg" alt="" loading="lazy"><span>${st === 'ok' ? '✓' : st === 'bad' ? '✗' : '?'}</span></button>`; }).join('')}</div></section>`).join('')}
    ${jenFaze ? '<button class="primary" id="vse">Všechny fotky z dozoru</button>' : ''}
    <div id="modal" class="modal" hidden></div>
  </main>`;
  $('#zpet').onclick = domu;
  if (jenFaze) $('#vse').onclick = () => galerie();
  app.querySelectorAll('.foto').forEach(el => el.onclick = () => bonusOtazka(BONUS.find(b => b.id === el.dataset.id), jenFaze));
}

function bonusOtazka(b, jenFaze) {
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div class="card bonus-card">
    <div class="tag">Fotka z dozoru</div>
    <img class="bonus-img" src="img/bonus/${b.id}.jpg" alt="">
    <h3>${esc(b.q)}</h3>
    <div class="opts">${Q.michej(b.c).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>
    <button class="zavrit" id="zavrit">Zavřít</button>
  </div>`;
  $('#zavrit').onclick = () => { m.hidden = true; };
  m.querySelectorAll('.opt').forEach(o => o.onclick = () => {
    const ok = Q.spravne(b, o.dataset.v);
    if (!(b.id in data.bonus)) { data.bonus[b.id] = ok; Ulozeni.uloz(data); }
    m.innerHTML = `<div class="card bonus-card ${ok ? 'ok' : 'bad'}">
      <div class="tag">${ok ? 'Správně' : 'Špatně'}</div>
      <img class="bonus-img" src="img/bonus/${b.id}.jpg" alt="">
      <p class="expl">${b.x}</p>
      ${!ok ? `<p class="spravna">Správná odpověď: <b>${esc(b.c[0])}</b></p>` : ''}
      <button class="primary" id="dal">Další fotka</button>
    </div>`;
    $('#dal').onclick = () => galerie(jenFaze);
  });
}

/* ---------- místnost ---------- */
function start(id) {
  const room = ROOMS.find(r => r.id === id);
  S = {room, found: {}, body: room.body, start: Date.now(), minuti: 0, chyby: 0, napovedy: 0, hotovo: false, zoom: false};
  app.innerHTML = `
  <main class="room">
    <header class="hud">
      <button class="ghost" id="zpet" aria-label="Zpět na mapu">←</button>
      <div class="title"><small>Fáze ${room.cislo}</small><b>${esc(room.nazev)}</b></div>
      <div class="stat" title="Reklamační body"><small>body</small><b id="body">${S.body}</b></div>
      <div class="stat"><small>čas</small><b id="cas">0:00</b></div>
    </header>
    <p class="intro">${esc(room.uvod)}</p>
    <div class="kod" id="kod">${room.vady.map((v, i) => `<span class="slot" data-i="${i}"><small>vada ${i + 1}</small><b>?</b></span>`).join('')}</div>
    <div class="stage styl-${GAME.styl}" id="stage">${(SCENES[room.id + ({plan: 'plan', vykres: 'plan', csn: 'csn'}[GAME.styl] || '')] || SCENES[room.id])()}</div>
    <div class="tools">
      <button id="lupa">Lupa <small>−${PRAVIDLA.lupa}</small></button>
      <button id="ukaz">Ukazovátko <small>−${PRAVIDLA.ukazovatko}</small></button>
      <button id="zoom">Přiblížit</button>
      <span class="nalez" id="nalez">Nalezeno 0 / ${room.vady.length}</span>
    </div>
    <div id="modal" class="modal" hidden></div>
  </main>`;
  const svg = $('#stage svg');
  svg.insertAdjacentHTML('beforeend', '<g id="fx"></g><g id="marks"></g>');
  svg.addEventListener('click', klik);
  $('#zpet').onclick = () => { if (S.hotovo || confirmLeave()) domu(); };
  $('#lupa').onclick = () => napoveda('lupa');
  $('#ukaz').onclick = () => napoveda('ukaz');
  $('#zoom').onclick = () => { S.zoom = !S.zoom; $('#stage').classList.toggle('zoom', S.zoom); $('#zoom').textContent = S.zoom ? 'Oddálit' : 'Přiblížit'; };
  clearInterval(tik);
  tik = setInterval(() => { const el = $('#cas'); if (el && S && !S.hotovo) el.textContent = cas((Date.now() - S.start) / 1000); }, 500);
}

function confirmLeave() {
  // bez systémového dialogu: druhé kliknutí do 3 s potvrdí odchod
  const b = $('#zpet');
  if (b.dataset.armed) return true;
  b.dataset.armed = 1; b.textContent = 'Opustit?';
  setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = '←'; } }, 3000);
  return false;
}

function svgBod(svg, e) {
  const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}
const uvnitr = (p, z) => p.x >= z.x && p.x <= z.x + z.w && p.y >= z.y && p.y <= z.y + z.h;

function klik(e) {
  if (!S || S.hotovo || !$('#modal').hidden) return;
  const svg = e.currentTarget, p = svgBod(svg, e);
  // menší zóna má přednost (vady leží blízko sebe)
  const kandidati = [];
  S.room.vady.forEach((v, i) => v.zona.forEach(z => { if (uvnitr(p, z)) kandidati.push({i, plocha: z.w * z.h}); }));
  kandidati.sort((a, b) => a.plocha - b.plocha);
  const hit = kandidati.find(k => !S.found[k.i]) || kandidati[0];
  if (!hit) { minuti(p); return; }
  if (S.found[hit.i]) { blik(p, 'uz'); return; }
  otevriVadu(hit.i);
}

function minuti(p) {
  S.minuti++; uber(PRAVIDLA.minuti);
  blik(p, 'miss', `−${PRAVIDLA.minuti}`);
}

function blik(p, cls, txt = '') {
  const fx = $('#fx');
  fx.insertAdjacentHTML('beforeend', `<g class="ping ${cls}"><circle cx="${p.x}" cy="${p.y}" r="18"/>${txt ? `<text x="${p.x + 22}" y="${p.y - 10}">${txt}</text>` : ''}</g>`);
  const g = fx.lastElementChild; setTimeout(() => g.remove(), 900);
}

function uber(n) {
  S.body = Math.max(0, S.body - n);
  const el = $('#body'); el.textContent = S.body; el.parentElement.classList.remove('hit'); void el.offsetWidth; el.parentElement.classList.add('hit');
}

/* ---------- nápovědy ---------- */
function napoveda(druh) {
  if (S.hotovo) return;
  const zbyva = S.room.vady.map((v, i) => i).filter(i => !S.found[i]);
  if (!zbyva.length) return;
  const i = zbyva[Math.floor(Math.random() * zbyva.length)];
  const z = S.room.vady[i].zona[0];
  S.napovedy++;
  const fx = $('#fx');
  if (druh === 'lupa') {
    uber(PRAVIDLA.lupa);
    const cx = z.x + z.w / 2, cy = z.y + z.h / 2;
    const qx = cx < 600 ? 0 : 600, qy = cy < 360 ? 0 : 360;
    fx.insertAdjacentHTML('beforeend', `<rect class="hint-q" x="${qx}" y="${qy}" width="600" height="360"/>`);
  } else {
    uber(PRAVIDLA.ukazovatko);
    fx.insertAdjacentHTML('beforeend', `<rect class="hint-z" x="${z.x - 6}" y="${z.y - 6}" width="${z.w + 12}" height="${z.h + 12}" rx="10"/>`);
  }
  const el = fx.lastElementChild; setTimeout(() => el.remove(), 2600);
}

/* ---------- otázka k vadě ---------- */
function otevriVadu(i) {
  const v = S.room.vady[i];
  S.aktivni = {i, pokus: 0};
  ukazOtazku();
  oznac(i, 'open');
}

function oznac(i, stav) {
  const v = S.room.vady[i], z = v.zona[0];
  const marks = $('#marks');
  let g = marks.querySelector(`[data-i="${i}"]`);
  if (!g) {
    marks.insertAdjacentHTML('beforeend', `<g class="mark" data-i="${i}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"/><circle cx="${z.x + z.w - 4}" cy="${z.y + 4}" r="15"/><text x="${z.x + z.w - 4}" y="${z.y + 10}">${i + 1}</text></g>`);
    g = marks.lastElementChild;
  }
  g.setAttribute('class', `mark ${stav}`);
}

function ukazOtazku() {
  const {i, pokus} = S.aktivni;
  const v = S.room.vady[i], q = v.otazky[Math.min(pokus, v.otazky.length - 1)];
  const t = Q.typ(q);
  let vstup = '';
  if (t === 'c') vstup = `<div class="opts">${Q.michej(q.c).map(o => `<button class="opt" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  if (t === 'm') vstup = `<p class="pozn">${q.any ? 'Vyberte aspoň jednu správnou možnost.' : 'Vyberte všechny správné možnosti.'}</p><div class="opts multi">${Q.michej([...q.m, ...q.w]).map(o => `<label class="opt"><input type="checkbox" value="${esc(o)}"> ${esc(o)}</label>`).join('')}</div><button class="primary" id="odeslat">Odpovědět</button>`;
  if (t === 'n') vstup = `<form class="numform" id="numform"><input id="num" inputmode="decimal" autocomplete="off" placeholder="hodnota"><span class="unit">${esc(q.u || '')}</span><button class="primary">Odpovědět</button></form>`;
  const m = $('#modal');
  m.hidden = false;
  m.innerHTML = `<div class="card">
    <div class="tag">Vada ${i + 1}${pokus ? ' · druhý pokus' : ''}</div>
    <h3>${esc(q.q)}</h3>
    ${vstup}
    <p class="src">Otázka ${esc(q.k)} z přednášek PS</p>
  </div>`;
  if (t === 'c') m.querySelectorAll('.opt').forEach(b => b.onclick = () => vyhodnot(q, b.dataset.v));
  if (t === 'm') $('#odeslat').onclick = () => vyhodnot(q, [...m.querySelectorAll('input:checked')].map(x => x.value));
  if (t === 'n') { $('#numform').onsubmit = e => { e.preventDefault(); vyhodnot(q, $('#num').value); }; setTimeout(() => $('#num').focus(), 50); }
}

function vyhodnot(q, odp) {
  const {i, pokus} = S.aktivni, v = S.room.vady[i];
  const ok = Q.spravne(q, odp);
  const posledni = pokus + 1 >= v.otazky.length;
  if (!ok) { S.chyby++; uber(PRAVIDLA.spatne); }
  const ziska = ok || posledni;
  const m = $('#modal');
  m.innerHTML = `<div class="card ${ok ? 'ok' : 'bad'}">
    <div class="tag">${ok ? 'Správně' : `Špatně · −${PRAVIDLA.spatne} bod`}</div>
    <h3>${esc(v.nazev)}</h3>
    <p class="expl">${q.x}</p>
    ${!ok ? `<p class="spravna">Správná odpověď: <b>${esc(Q.text(q))}</b></p>` : ''}
    ${ziska ? `<p class="oprava"><b>Jak opravit:</b> ${esc(v.oprava)}</p>
      <div class="digit"><span>Číslice pro vadu ${i + 1}</span><b>${v.cislice}</b><small>${esc(v.proc)}</small></div>
      <button class="primary" id="dal">Zapsat a hledat dál</button>`
    : `<button class="primary" id="dal">Zkusit jinou otázku k této vadě</button>`}
  </div>`;
  $('#dal').onclick = () => {
    if (ziska) {
      S.found[i] = {ok: ok && pokus === 0};
      oznac(i, ok ? 'done' : 'done chyba');
      const slot = $(`.slot[data-i="${i}"]`); slot.classList.add('got'); slot.querySelector('b').textContent = v.cislice;
      m.hidden = true; S.aktivni = null;
      const n = Object.keys(S.found).length;
      $('#nalez').textContent = `Nalezeno ${n} / ${S.room.vady.length}`;
      if (n === S.room.vady.length) kontrolniDen();
    } else { S.aktivni.pokus++; ukazOtazku(); }
  };
}


/* ---------- otázky z banky Chytrolínců (src/banka.js) ---------- */
const POZNAMKA = '<p class="src">Otázka %K z Chytrolínců</p>';
const obrazek = q => q.img ? `<figure class="banka-foto"><img class="bonus-img" src="${q.img}" alt="">${q.kredit ? `<figcaption>${esc(q.kredit)}</figcaption>` : ''}</figure>`
  : q.svg && BANKA_SVG[q.svg] ? `<div class="banka-svg">${BANKA_SVG[q.svg]}</div>`
  : q.vp && VI[q.vp[0]] ? `<div class="banka-svg vi vi-${q.vp[0]}">${VI[q.vp[0]](...q.vp.slice(1))}</div>` : '';
function vstupHTML(q) {
  const t = Q.typ(q);
  if (t === 'c') return `<div class="opts">${Q.michej(q.c).map(o => `<button class="opt" data-v="${esc(o)}">${o}</button>`).join('')}</div>`;
  if (t === 'm') return `<p class="pozn">${q.any ? 'Vyberte aspoň jednu správnou možnost.' : 'Vyberte všechny správné možnosti.'}</p><div class="opts multi">${Q.michej([...q.m, ...q.w]).map(o => `<label class="opt"><input type="checkbox" value="${esc(o)}"> ${o}</label>`).join('')}</div><button class="primary" id="odeslat">Odpovědět</button>`;
  return `<form class="numform" id="numform"><input id="num" inputmode="decimal" autocomplete="off" placeholder="hodnota"><span class="unit">${q.u || ''}</span><button class="primary">Odpovědět</button></form>`;
}
function napoj(m, q, cb) {
  const t = Q.typ(q);
  if (t === 'c') m.querySelectorAll('.opt').forEach(b => b.onclick = () => cb(b.dataset.v));
  if (t === 'm') $('#odeslat').onclick = () => cb([...m.querySelectorAll('input:checked')].map(x => x.value));
  if (t === 'n') { $('#numform').onsubmit = e => { e.preventDefault(); cb($('#num').value); }; setTimeout(() => $('#num') && $('#num').focus(), 50); }
}
const zBanky = (f, n, krome = new Set()) => {
  const pool = BANKA.filter(q => (!f || f.includes(q.f)) && !krome.has(q.k));
  const neznam = Q.michej(pool.filter(q => !(data.banka || {})[q.k])), znam = Q.michej(pool.filter(q => (data.banka || {})[q.k]));
  return [...neznam, ...znam].slice(0, n).map(rozbal);   // rozbal: generované výpočty dostanou nová čísla, poznávačky náhodné špatné odpovědi
};
const zapamatuj = (q, ok) => { data.banka = data.banka || {}; if (ok) data.banka[q.k] = 1; Ulozeni.uloz(data); };

// kontrolní den s investorem: po nalezení všech vad 3 otázky z banky dané fáze, správná odpověď +1 bod
function kontrolniDen() {
  const pouzite = new Set(S.room.vady.flatMap(v => v.otazky.map(o => o.k)));
  const sada = zBanky([S.room.id], 3, pouzite);
  if (!sada.length) return denik();
  let i = 0, dobre = 0;
  const m = $('#modal'); m.hidden = false;
  const ukaz = () => {
    const q = sada[i];
    m.innerHTML = `<div class="card">
      <div class="tag">Kontrolní den s investorem · otázka ${i + 1} / ${sada.length}</div>
      <p class="pozn">Investor se ptá, než podepíšete zápis. Za správnou odpověď +1 bod.</p>
      ${obrazek(q)}<h3>${q.q}</h3>${vstupHTML(q)}${POZNAMKA.replace('%K', esc(q.k))}</div>`;
    window.aktOtazka = q;
    napoj(m, q, odp => {
      const ok = Q.spravne(q, odp); zapamatuj(q, ok);
      if (ok) { dobre++; uber(-1); }
      m.innerHTML = `<div class="card ${ok ? 'ok' : 'bad'}"><div class="tag">${ok ? 'Správně · +1 bod' : 'Špatně'}</div>
        <p class="expl">${q.x || ''}</p>${!ok ? `<p class="spravna">Správná odpověď: <b>${Q.text(q)}</b></p>` : ''}
        <button class="primary" id="dal">${i + 1 < sada.length ? 'Další otázka' : 'K podpisu zápisu'}</button></div>`;
      $('#dal').onclick = () => { i++; if (i < sada.length) ukaz(); else denik(); };
    });
  };
  ukaz();
}

// obecná stránka kvízu: dalsi() vrací další otázku nebo null
function kviz({titul, podtitul, dalsi, stav, poOdpovedi, konec, tlacitkoKonec = 'Ukončit'}) {
  clearInterval(tik); S = null;
  app.innerHTML = `<main class="home kviz">
    <header class="hud" style="grid-template-columns:auto 1fr auto"><button class="ghost" id="zpet" aria-label="Zpět na mapu">←</button>
      <div class="title"><small>${esc(podtitul)}</small><b>${esc(titul)}</b></div><div class="stat"><small>stav</small><b id="kstav"></b></div></header>
    <div id="kbox"></div>
  </main>`;
  $('#zpet').onclick = domu;
  const box = $('#kbox');
  const ukaz = () => {
    $('#kstav').textContent = stav();
    const q = dalsi();
    if (!q) return konec(box);
    window.aktOtazka = q;
    box.innerHTML = `<div class="card kcard"><div class="tag">${esc(tema(q))}</div>${obrazek(q)}<h3>${q.q}</h3>${vstupHTML(q)}${POZNAMKA.replace('%K', esc(q.k))}<button class="zavrit" id="kkonec">${tlacitkoKonec}</button></div>`;
    $('#kkonec').onclick = () => konec(box, true);
    napoj(box, q, odp => {
      const ok = Q.spravne(q, odp); zapamatuj(q, ok); poOdpovedi(q, ok);
      $('#kstav').textContent = stav();
      box.innerHTML = `<div class="card kcard ${ok ? 'ok' : 'bad'}"><div class="tag">${ok ? 'Správně' : 'Špatně'}</div>${obrazek(q)}<h3>${q.q}</h3>
        <p class="expl">${q.x || ''}</p>${!ok ? `<p class="spravna">Správná odpověď: <b>${Q.text(q)}</b></p>` : ''}
        <button class="primary" id="dal">Další</button><button class="zavrit" id="kkonec">${tlacitkoKonec}</button></div>`;
      $('#dal').onclick = ukaz; $('#kkonec').onclick = () => konec(box, true);
      window.scrollTo(0, 0);
    });
    window.scrollTo(0, 0);
  };
  ukaz();
}
const NAZEV_FAZE = id => ({m7: 'Koupelna a instalace (TZB)', m8: 'Fasáda a tepelná technika'})[id] || (FAZE.find(f => f.id === id) || {}).nazev || id;
const tema = q => q.f === 'finale' ? 'Předpisy, bezbariérovost, LCA a další' : NAZEV_FAZE(q.f);

// trénink: výběr tématu (fáze), pak otázky dokola, nejdřív ty, které ještě neumíte
function trenink() {
  clearInterval(tik); S = null;
  const sk = [...FAZE.filter(f => f.id !== 'finale').map(f => ({id: f.id, nazev: NAZEV_FAZE(f.id)})), {id: 'finale', nazev: 'Předpisy, bezbariérovost, LCA a další'}, {id: '*', nazev: 'Všechno dohromady'}];
  const umi = data.banka || {};
  app.innerHTML = `<main class="home galerie">
    <header class="hud" style="grid-template-columns:auto 1fr auto"><button class="ghost" id="zpet" aria-label="Zpět na mapu">←</button>
      <div class="title"><small>trénink</small><b>Otázky z Chytrolínců</b></div><div class="stat"><small>umím</small><b>${Object.keys(umi).length}</b></div></header>
    <p class="story">Všech ${BANKA.length} otázek z přednášek Pozemního stavitelství, TZB, tepelné techniky a LCA, roztříděných podle fází stavby, včetně výpočtů (pokaždé jiná čísla) a obrázkových poznávaček. Otázky, které už umíte, přijdou na řadu až nakonec.</p>
    <ol class="mapa">${sk.map(t => { const pool = BANKA.filter(q => t.id === '*' || q.f === t.id), u = pool.filter(q => umi[q.k]).length;
      return `<li class="faze open" data-id="${t.id}"><span class="num">${t.id === '*' ? '∑' : t.id === 'finale' ? '§' : t.id.slice(1)}</span><span class="nm">${esc(t.nazev)}</span><span class="st">${u} / ${pool.length}</span></li>`; }).join('')}</ol>
  </main>`;
  $('#zpet').onclick = domu;
  app.querySelectorAll('.faze').forEach(li => li.onclick = () => {
    const id = li.dataset.id, nazev = sk.find(t => t.id === id).nazev;
    let fronta = zBanky(id === '*' ? null : [id], 9999), n = 0, ok = 0;
    kviz({titul: nazev, podtitul: 'trénink', dalsi: () => fronta.length ? fronta.shift() : null, stav: () => `${ok}/${n}`,
      poOdpovedi: (q, d) => { n++; if (d) ok++; else fronta.splice(Math.min(fronta.length, 5), 0, q); },
      konec: () => trenink(), tlacitkoKonec: 'Zpět na témata'});
  });
}

// finále Kolaudace: 15 otázek – po jedné z každé fáze a zbytek z předpisů a ostatních, splněno od 11 správných
function kolaudace() {
  const sada = [];
  FAZE.filter(f => f.id !== 'finale').forEach(f => sada.push(...zBanky([f.id], 1)));
  sada.push(...zBanky(['finale'], 15 - sada.length));
  const sada2 = Q.michej(sada), start0 = Date.now();
  let i = 0, ok = 0;
  kviz({titul: 'Kolaudace', podtitul: 'finále · kolaudační komise', stav: () => `${ok}/${i}`,
    dalsi: () => sada2[i] || null,
    poOdpovedi: (q, d) => { i++; if (d) ok++; },
    tlacitkoKonec: 'Vzdát kolaudaci',
    konec: (box, predcasne) => {
      if (predcasne) return domu();
      const sec = Math.round((Date.now() - start0) / 1000), prosel = ok >= 11;
      const skore = ok * 100 + (prosel ? Math.round(PRAVIDLA.casBonusMax * Math.max(0, 1 - sec / 900)) : 0);
      const prev = data.vysledky.finale, novy = !prev || skore > prev.skore;
      if (novy) data.vysledky.finale = {skore, cas: sec, kdy: new Date().toISOString().slice(0, 10)};
      data.zebricek = (data.zebricek || []).concat({room: 'finale', kdo: data.prezdivka || 'anonym', skore, cas: sec}).sort((a, b) => b.skore - a.skore).slice(0, 20);
      Ulozeni.uloz(data);
      box.innerHTML = `<div class="card denik done">
        ${prosel ? '<div class="razitko">KOLAUDOVÁNO</div>' : ''}
        <div class="tag">Kolaudační komise · ${new Date().toLocaleDateString('cs-CZ')}</div>
        <h3>${prosel ? 'Kolaudační souhlas vydán' : 'Kolaudace zamítnuta'}</h3>
        <p>${prosel ? 'Stavba je způsobilá k užívání.' : 'Komise požaduje odstranit nedostatky. Potřebujete aspoň 11 správných odpovědí z 15.'}</p>
        <div class="score"><div><small>správně</small><b>${ok} / ${sada2.length}</b></div><div><small>čas ${cas(sec)}</small><b>${prosel ? '+ ' + (skore - ok * 100) : '–'}</b></div><div class="tot"><small>skóre${novy ? ' · nový rekord' : ''}</small><b>${skore}</b></div></div>
        <button class="primary" id="znovu">Zkusit znovu</button><button class="druhe" id="mapa">Zpět na mapu stavby</button></div>`;
      $('#znovu').onclick = kolaudace; $('#mapa').onclick = domu;
    }});
}

/* ---------- stavební deník ---------- */
function denik(chyba = '') {
  const n = S.room.vady.length;
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = `<div class="card denik">
    <div class="tag">Stavební deník · zápis TDI</div>
    <h3>Převzetí fáze ${S.room.cislo}: ${esc(S.room.nazev)}</h3>
    <p>Všechny vady jsou nalezené. Zapište kód z číslic v pořadí vad 1 až ${n} a podepište zápis.</p>
    <ul class="ziskane">${S.room.vady.map((v, k) => `<li><small>vada ${k + 1}</small><span>${esc(v.nazev)}</span><b>${v.cislice}</b></li>`).join('')}</ul>
    <form id="kodform" class="kodform">
      ${Array.from({length: n}, (_, k) => `<input maxlength="1" inputmode="numeric" pattern="[0-9]" aria-label="číslice ${k + 1}">`).join('')}
      <button class="primary sign">Podepsat zápis</button>
    </form>
    ${chyba ? `<p class="err">${chyba}</p>` : ''}
  </div>`;
  const ins = [...m.querySelectorAll('.kodform input')];
  ins.forEach((el, k) => el.addEventListener('input', () => { el.value = el.value.replace(/\D/g, '').slice(-1); if (el.value && ins[k + 1]) ins[k + 1].focus(); }));
  ins[0].focus();
  $('#kodform').onsubmit = e => {
    e.preventDefault();
    const kod = ins.map(x => x.value).join(''), spravny = S.room.vady.map(v => v.cislice).join('');
    if (kod === spravny) hotovo();
    else { uber(PRAVIDLA.spatne); denik(`Kód nesedí (−${PRAVIDLA.spatne} bod). Zkontrolujte pořadí vad podle čísel ve scéně.`); }
  };
}

function hotovo() {
  S.hotovo = true; clearInterval(tik);
  const sec = Math.round((Date.now() - S.start) / 1000);
  const bonus = Math.round(PRAVIDLA.casBonusMax * Math.max(0, 1 - sec / S.room.limitSec));
  const skore = S.body * 100 + bonus;
  const prev = data.vysledky[S.room.id];
  const novy = !prev || skore > prev.skore;
  if (novy) data.vysledky[S.room.id] = {skore, cas: sec, kdy: new Date().toISOString().slice(0, 10)};
  data.zebricek = (data.zebricek || []).concat({room: S.room.id, kdo: data.prezdivka || 'anonym', skore, cas: sec}).sort((a, b) => b.skore - a.skore).slice(0, 20);
  Ulozeni.uloz(data);
  const radky = data.zebricek.filter(r => r.room === S.room.id).slice(0, 5);
  $('#modal').innerHTML = `<div class="card denik done">
    <div class="razitko">PŘEVZATO</div>
    <div class="tag">Zápis podepsán · ${new Date().toLocaleDateString('cs-CZ')}</div>
    <h3>Fáze ${S.room.cislo} převzata</h3>
    <div class="score">
      <div><small>reklamační body</small><b>${S.body} × 100</b></div>
      <div><small>čas ${cas(sec)}</small><b>+ ${bonus}</b></div>
      <div class="tot"><small>skóre${novy ? ' · nový rekord' : ''}</small><b>${skore}</b></div>
    </div>
    <p class="stat-line">Planých reklamací: ${S.minuti} · špatných odpovědí: ${S.chyby} · nápověd: ${S.napovedy}</p>
    <h4>Žebříček na tomto zařízení</h4>
    <ol class="zeb">${radky.map(r => `<li><span>${esc(r.kdo)}</span><b>${r.skore}</b><small>${cas(r.cas)}</small></li>`).join('')}</ol>
    <p class="pozn">Žebříček skupiny (přes server) přijde v další verzi.</p>
    ${BONUS.some(b => b.faze === S.room.id) ? '<button class="primary" id="bonusf">📷 Bonus: fotky z dozoru této fáze</button>' : ''}
    <button class="${BONUS.some(b => b.faze === S.room.id) ? 'druhe' : 'primary'}" id="mapa">Zpět na mapu stavby</button>
  </div>`;
  $('#mapa').onclick = domu;
  const bf = $('#bonusf'); if (bf) { const id = S.room.id; bf.onclick = () => galerie(id); }
}

domu();
})();
