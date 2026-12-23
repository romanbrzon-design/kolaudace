/* Vyřazovačka na přednášce – obrazovka vyučujícího na plátno. O postupu rozhoduje jen tahle stránka. */
(() => {
const app = document.getElementById('app'), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), PIS = 'ABCD', NAC = {'.sv': 'timestamp'};
const fig = (l, n) => `<svg viewBox="-6 -8 172 226" aria-hidden="true">${postava(l, n)}</svg>`;
const sklon = (n, a, b, c) => n === 1 ? a : n > 1 && n < 5 ? b : c;
const kresba = q => q.vp && VI[q.vp[0]] ? VI[q.vp[0]](...q.vp.slice(1)) : '';
const obr = q => q.img ? `<div class="ob"><img src="${OBR + q.img}" alt="">${q.kredit ? `<small>${esc(q.kredit)}</small>` : ''}</div>` : q.svg && BANKA_SVG[q.svg] ? `<div class="ob">${BANKA_SVG[q.svg]}</div>` : kresba(q) ? `<div class="ob">${kresba(q)}</div>` : '';
const POOL = BANKA.filter(q => q.c && !q.gen && (q.c.length === 4 || q.pool) && (q.q + q.c.join('')).length < 270);
/* Čas na otázku podle složitosti: delší text a počítání dostanou víc. Je krátký schválně, aby nešlo odpověď vyhledat. */
const CASY = {klid: [20, 25, 30], sloz: [15, 20, 25], rych: [10, 15, 20]};
const limit = q => { const m = CASY[N.cas]; if (!m) return +N.cas || 20; const d = (q.q + q.c.join('')).replace(/<[^>]+>/g, '').length, pocita = (q.q.match(/\d+/g) || []).length > 2; return m[Math.min(2, (d > 150) + (d > 230) + pocita)]; };
let N = {cas: 'sloz', vitezu: 3, vyb: null, odmena: ''};
try { Object.assign(N, JSON.parse(localStorage.getItem('sichta.prednaska')) || {}); } catch (e) {}
let sit, H, casovac;       // sit = spojení, H = rozehraná hra

/* ---------- zkouška nanečisto: stejné rozhraní jako Firebase, 40 hráčů hraje počítač ---------- */
const JM = ['Betonář', 'Krokev', 'Pepa', 'Vaznice', 'Klára', 'Malta', 'Tonda', 'Cihla', 'Bára', 'Honza', 'Atika', 'Lešenář', 'Eliška', 'Římsa', 'Kuba', 'Štuk', 'Verča', 'Trám', 'Matěj', 'Šalung'];
function nanecisto(cb) {
  const T = {hraci: {}, odp: {}}, cek = [], pak = (f, t) => cek.push(setTimeout(f, t));
  for (let i = 0; i < 40; i++) pak(() => { if (H && H.f === 'lobby') { T.hraci['r' + i] = {n: JM[i % 20] + (i > 19 ? ' ' + (i - 18) : ''), l: lookText(nahodnyLook())}; cb(T); } }, 400 + i * 130 * (window.RYCHLE ? .1 : 1));
  return {zkus: true, kod: '12345', async stav(s, zive) { if (zive) T.zive = zive; if (s.f !== 'otazka') return; const t0 = Date.now(); T.t0 = t0;
      Object.keys(T.zive).forEach(u => Math.random() < .97 && pak(() => { if (H.f !== 'otazka' || H.i !== s.i) return; (T.odp[s.i] = T.odp[s.i] || {})[u] = {o: Math.random() < .7 ? H.ok : Math.floor(Math.random() * 4), t: Date.now()}; cb(T); }, (1500 + Math.random() * 9000) * (window.RYCHLE ? .05 : 1))); return t0; },
    async vyhod(u) { delete T.hraci[u]; cb(T); }, async zavri() { cek.forEach(clearTimeout); }};
}
/* ---------- skutečná hra přes Firebase ---------- */
async function zive(cb, spoj) {
  await Sit.prihlas(); let kod;
  for (let i = 0; ; i++) { kod = String(10000 + Math.floor(Math.random() * 90000)); try { await Sit.zapis(kod, {host: Sit.uid, cas: NAC, stav: {f: 'lobby', i: -1}}); break; } catch (e) { if (i > 4 || !e.kod) throw e; } }
  const stop = Sit.sleduj(kod, t => cb(t || {}), spoj);
  return {kod, async stav(s, zv) { const o = await Sit.zapis(kod, Object.assign({stav: s}, zv ? {zive: zv} : {}), 'PATCH'); return o.stav && o.stav.t0; },
    vyhod: u => Sit.zapis(kod + '/hraci/' + u, null), async zavri() { stop(); await Sit.zapis(kod, null).catch(() => {}); }};
}

/* ---------- nastavení ---------- */
function uvod(chyba) {
  clearInterval(casovac); H = null; const jde = !!SERVER.url;
  app.innerHTML = `<main class="nas2"><h1>Vyřazovačka na přednášce</h1><p>Studenti načtou QR kód a odpovídají na telefonu. Kdo odpoví špatně nebo nestihne čas, vypadává. Na plátně je pořád vidět, kolik lidí zbývá.</p>
  ${chyba ? `<p class="poz"><b>${esc(chyba)}</b></p>` : ''}
  <div class="dvo">  <label>Čas na otázku<select class="t ci" id="cas"><option value="sloz">Podle složitosti, 15 až 25 s</option><option value="rych">Rychlá hra, 10 až 20 s</option><option value="klid">Volnější, 20 až 30 s</option>${[10, 15, 20, 30].map(c => `<option value="${c}">Vždy ${c} s</option>`).join('')}</select></label>
  <label>Kolik lidí vyhrává<select class="t ci" id="vit"><option value="3">První tři</option><option value="1">Jen jeden</option></select></label>
  <label>Odměna (ukáže se na konci)<input class="t" id="odm" maxlength="60" placeholder="třeba body ke zkoušce" value="${esc(N.odmena)}"></label></div>
  <div class="vyber"><h2>Z čeho se ptát</h2><p>Zaškrtněte přednášky, které už proběhly. Kliknutím na název otevřete jednotlivé otázky. Výběr zůstane uložený v tomhle prohlížeči.</p><div class="rad"><b id="kolik"></b><button class="b w s" id="vse">Vybrat vše</button><button class="b w s" id="nic">Zrušit výběr</button></div>
  ${PREDNASKY.map(([nz, pr]) => `<h3>${nz}</h3>${pr.map(([id, n]) => { const c = POOL.filter(q => prednaskaZ(q.k) === id).length; return c ? `<details data-p="${id}"><summary><input type="checkbox" aria-label="${esc(n)}"><span>${id ? `<b>${id}</b> ` : ''}${esc(n)}</span><em></em></summary><div class="otl"></div></details>` : ''; }).join('')}`).join('')}</div>
  <div class="vyber"><h2>Síň slávy</h2><p>Kdo se umístí, zůstane v síni slávy s postavou a přezdívkou. Po každé přednášce přibudou další.</p><div id="sinb"></div><a class="b w s" href="sin.html" style="text-decoration:none;justify-self:start">Otevřít síň slávy</a></div>
  <button class="b" id="zive" ${jde ? '' : 'disabled'}>Otevřít místnost pro studenty</button>${jde ? '' : '<p class="poz">Server ještě není připojený, takže telefony se zatím nepřipojí. Zkouška nanečisto funguje.</p>'}
  <button class="b w" id="zkus">Zkouška nanečisto se 40 hráči počítače</button></main>`;
  const sinB = nove => { $('#sinb').innerHTML = `<p><b>${nove === true ? 'Heslo je nastavené. Na jiném počítači zadejte stejné.' : 'Vítězové se z tohoto počítače zapisují sami.'}</b></p>`; };
  if (jde) SinSlavy.heslo() ? sinB() : SinSlavy.formular($('#sinb'), sinB);
  $('#cas').value = N.cas; if (!$('#cas').value) $('#cas').value = 'sloz'; $('#vit').value = N.vitezu;
  const vyb = new Set(N.vyb || POOL.map(q => q.k)), ulozVyb = () => { N.vyb = vyb.size === POOL.length ? null : [...vyb]; try { localStorage.setItem('sichta.prednaska', JSON.stringify(N)); } catch (e) {} };
  const prepocti = () => { $$('[data-p]').forEach(d => { const q = POOL.filter(x => prednaskaZ(x.k) === d.dataset.p), k = q.filter(x => vyb.has(x.k)).length, c = d.querySelector('summary input'); c.checked = k > 0; c.indeterminate = k > 0 && k < q.length; d.querySelector('em').textContent = `${k} z ${q.length}`; d.querySelectorAll('.otl input').forEach(i => i.checked = vyb.has(i.value)); });
    $('#kolik').textContent = `Vybráno ${vyb.size} z ${POOL.length} otázek`; $('#zkus').disabled = vyb.size < 5; $('#zive').disabled = vyb.size < 5 || !jde; };
  $$('[data-p]').forEach(d => { const q = POOL.filter(x => prednaskaZ(x.k) === d.dataset.p), c = d.querySelector('summary input');
    c.onclick = e => { e.stopPropagation(); q.forEach(x => c.checked ? vyb.add(x.k) : vyb.delete(x.k)); ulozVyb(); setTimeout(prepocti); };
    d.ontoggle = () => { const o = d.querySelector('.otl'); if (!d.open || o.innerHTML) return; o.innerHTML = q.map(x => `<label><input type="checkbox" value="${esc(x.k)}"><span>${x.q}<small>${x.c[0]}</small></span></label>`).join(''); o.onchange = e => { e.target.checked ? vyb.add(e.target.value) : vyb.delete(e.target.value); ulozVyb(); prepocti(); }; prepocti(); }; });
  $('#vse').onclick = () => { POOL.forEach(q => vyb.add(q.k)); ulozVyb(); prepocti(); }; $('#nic').onclick = () => { vyb.clear(); ulozVyb(); prepocti(); }; prepocti();
  const start = async z => { N = {vyb: vyb.size === POOL.length ? null : [...vyb], cas: $('#cas').value, vitezu: +$('#vit').value, odmena: $('#odm').value.trim()}; try { localStorage.setItem('sichta.prednaska', JSON.stringify(N)); } catch (e) {}
    const p = POOL.filter(q => vyb.has(q.k)); H = {f: 'lobby', i: -1, hraci: {}, sada: Q.michej(p), vsechny: p, data: {}, zive: [], casy: {}, vypadli: [], spojeno: true, r: Math.random().toString(36).slice(2, 8), boti: {}, bodp: {}, kolo: {}};
    $$('button').forEach(b => b.disabled = true);
    try { sit = z ? nanecisto(prislo) : await zive(prislo, s => { if (H) { H.spojeno = s; const e = $('#spoj'); if (e) e.hidden = s; } }); lobby(); } catch (e) { uvod(e.kod === 401 || e.kod === 403 ? 'Databáze odmítla místnost otevřít. Nejspíš v ní chybí pravidla: vložte do Firebase obsah souboru pravidla-firebase.json (Realtime Database, záložka Rules) a dejte Publish.' : 'Místnost se nepodařilo otevřít. Zkontrolujte připojení a nastavení serveru. ' + e.message); } };
  $('#zive').onclick = () => start(false); $('#zkus').onclick = () => start(true);
}
const lista = (t, tl) => `<header class="lis">${t}<span id="spoj" ${H.spojeno ? 'hidden' : ''}>Obnovuji spojení…</span><span class="v">${tl.map(([id, n, c]) => `<button class="b s ${c || ''}" id="${id}">${n}</button>`).join('')}</span></header>`;
const sirka = (n, w, h) => { let s = 120; while (s > 26 && Math.floor(w / (s + 6)) * Math.floor(h / (s * 1.32 + 18)) < n) s -= 2; return s; };

function prislo(t) {
  if (!H) return; H.data = t;
  if (H.f === 'lobby') { H.hraci = {}; const jm = {}; Object.entries(t.hraci || {}).forEach(([u, h]) => { let n = String(h.n).slice(0, 16); jm[n] = (jm[n] || 0) + 1; if (jm[n] > 1) n += ' ' + jm[n]; H.hraci[u] = {n, l: lookZ(h.l), z: String(h.z || '').slice(0, 40)}; }); Object.assign(H.hraci, H.boti); zverejni(); if ($('#dav')) dav(); }
  if (H.f === 'otazka') { const o = odpovedi(), k = H.zive.filter(u => o[u]).length; if ($('#odp')) $('#odp').textContent = `Odpovědělo ${k} z ${H.zive.length}`; if (k === H.zive.length && H.t0) odhal(); }
}
const odpovedi = () => Object.assign({}, (H.data.odp || {})[H.i], H.bodp);
/* seznam hráčů pro telefony: [značka, jméno, vzhled, ve kterém kole vypadl (0 = hraje)]; značka je jen konec ID, ne přístup */
const znacka = u => u.slice(-7);
const lidi = () => Object.entries(H.hraci).map(([u, h]) => [znacka(u), h.n, lookText(h.l), H.kolo[u] || 0]);
let zvCas; const zverejni = () => { clearTimeout(zvCas); zvCas = setTimeout(() => H && H.f === 'lobby' && posli(() => H.f === 'lobby' && {f: 'lobby', i: -1, r: H.r, h: lidi()}).catch(() => {}), 500); };
/* počítačoví spoluhráči do skutečné hry, aby šla vyzkoušet i ve dvou */
function doplnBoty() {
  const ma = Object.keys(H.hraci).length; for (let i = 0; i < 40 - ma; i++) { const id = 'pc-bot' + String(i).padStart(2, '0'); H.boti[id] = {n: JM[i % 20] + (i > 19 ? ' ' + (i - 18) : '') + ' (PC)', l: nahodnyLook()}; }
  Object.assign(H.hraci, H.boti); zverejni(); dav();
}
/* ---------- čekárna s QR kódem ---------- */
function lobby() {
  const web = location.href.split('#')[0].replace(/prednaska\.html.*$/, 'hraj.html'), qr = qrcode(0, 'M'); qr.addData(web + '#' + sit.kod); qr.make();
  app.innerHTML = `<div class="pl">${lista(`<b>Šichta</b><span>${sit.zkus ? 'Zkouška nanečisto, hrají počítačoví hráči' : 'Vyřazovačka'}</span>`, [['zpet', 'Zrušit', 'w'], ...(sit.zkus ? [] : [['boti', 'Doplnit do 40 počítačem', 'w']]), ['start', 'Začít hru']])}
  <div class="lob"><div class="q"><h1>Načti a hraj</h1>${sit.zkus ? '' : qr.createSvgTag({cellSize: 8, margin: 2, scalable: true})}<div class="kod">${sit.kod}</div><p>${sit.zkus ? 'Tady bude QR kód. Při zkoušce se telefony nepřipojují.' : `${esc(web.replace(/^https?:\/\//, ''))} a zadej kód`}</p></div>
  <div class="l"><h1 id="poc"></h1><div class="dav" id="dav"></div></div></div></div>`;
  if ($('#boti')) $('#boti').onclick = e => { e.target.disabled = true; doplnBoty(); };
  $('#zpet').onclick = async () => { await sit.zavri(); uvod(); }; $('#start').onclick = () => { if (Object.keys(H.hraci).length < 2) return; H.zive = Object.keys(H.hraci); H.celkem = H.zive.length; H.cil = H.celkem <= N.vitezu * 2 ? 1 : N.vitezu; otazka(); }; dav();
}
function dav() {
  const k = Object.entries(H.hraci), e = $('#dav'); $('#poc').textContent = `Na stavbě: ${k.length}`; $('#start').disabled = k.length < 2;
  e.style.setProperty('--w', sirka(k.length, e.clientWidth, e.clientHeight) + 'px'); const bylo = H.videno || new Set();
  e.innerHTML = k.map(([u, h]) => `<button data-u="${esc(u)}" class="${bylo.has(u) ? '' : 'no'}" title="Kliknutím odebrat">${figurka(h.l)}<span>${esc(h.n)}</span></button>`).join(''); H.videno = new Set(k.map(x => x[0]));
  $$('#dav button').forEach(b => b.onclick = () => { const u = b.dataset.u; if (H.boti[u]) { delete H.boti[u]; delete H.hraci[u]; zverejni(); dav(); } else sit.vyhod(u); });
}
/* ---------- kolo ---------- */
const plocha = (st, dole) => { const q = H.q, o = obr(q); return `<div class="ota ${st}"><h1>${q.q}</h1><div class="tl ${o ? 's' : ''}">${o}<div class="moz">${H.moz.map((m, j) => `<div class="mo p${j} ${j === H.ok ? 'spr' : ''}"><b>${PIS[j]}</b><span>${m}</span>${H.pocty ? `<em>${H.pocty[j]}</em>` : ''}</div>`).join('')}</div></div>${dole}</div>`; };
const lide = (ids, pad = []) => { const n = ids.length + pad.length, w = sirka(n, innerWidth * .72, innerHeight * .27); return `<div class="dav" style="--w:${w}px">${[...ids.map(u => [u, '']), ...pad.map(u => [u, 'pad'])].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([u, c]) => `<div class="${c}">${figurka(H.hraci[u].l, c ? 'sad' : '')}<span>${esc(H.hraci[u].n)}</span></div>`).join('')}</div>`; };
async function otazka() {
  clearInterval(casovac); if (!H.sada.length) H.sada = Q.michej(H.vsechny); H.q = rozbal(H.sada.shift()); H.moz = Q.michej(H.q.c); H.ok = H.moz.indexOf(H.q.c[0]); H.cas = limit(H.q); H.i++; H.f = 'otazka'; H.pocty = null; H.t0 = 0; H.bodp = {}; const ja = H.i, moje = H;
  app.innerHTML = `<div class="pl" style="grid-template-rows:auto auto 1fr auto">${lista(`<b>${H.i + 1}. kolo</b><span id="odp">Odpovědělo 0 z ${H.zive.length}</span>`, [['skoc', 'Vyhodnotit hned', 'w']])}<div class="cas"><div class="casb"><i></i></div><b id="sek">${H.cas}</b></div>${plocha('', '')}
  <div class="spod"><div class="zby">Ve hře<b>${H.zive.length}</b>z ${H.celkem}</div>${lide(H.zive)}</div></div>`;
  $('#skoc').onclick = odhal;
  const zv = {}; H.zive.forEach(u => zv[u] = 1);
  try { H.t0 = await posli({f: 'otazka', i: H.i, t: H.q.q, o: H.moz, s: H.cas, ob: obr(H.q) ? 1 : 0, z: H.zive.length, c: H.celkem, r: H.r, h: lidi(), t0: NAC}, zv) || Date.now(); } catch (e) { return; }
  if (H !== moje || H.i !== ja || H.f !== 'otazka') return;
  const z = Date.now(); casovac = setInterval(() => { const s = H.cas - (Date.now() - z) / 1000, b = $('.casb i'), e = $('#sek'); if (b) { b.style.width = Math.max(0, s / H.cas * 100) + '%'; b.parentNode.classList.toggle('malo', s < 5); } if (e) { e.textContent = Math.max(0, Math.ceil(s)); e.classList.toggle('malo', s < 5); } if (s < -1.2) odhal(); }, 100); prislo(H.data);
  H.zive.filter(u => H.boti[u]).forEach(u => Math.random() < .97 && setTimeout(() => { if (H !== moje || H.i !== ja || H.f !== 'otazka') return; H.bodp[u] = {o: Math.random() < .75 ? H.ok : Math.floor(Math.random() * 4), t: H.t0 + Date.now() - z}; prislo(H.data); }, (2000 + Math.random() * (H.cas * 700 - 2000)) * (window.RYCHLE ? .1 : 1)));
}
/* zápis stavu s opakováním, aby hru nezastavil krátký výpadek sítě */
/* zápisy jdou za sebou ve frontě, aby pozdní seznam hráčů nepřepsal otázku */
let fronta = Promise.resolve();
const posli = (s, zv) => { const p = fronta.then(() => { const v = typeof s === 'function' ? s() : s; return v && posliHned(v, zv); }); fronta = p.catch(() => {}); return p; };
async function posliHned(s, zv) { for (let i = 0; ; i++) try { const r = await sit.stav(s, zv); return r; } catch (e) { if (i > 5) { const x = $('#spoj'); if (x) { x.hidden = false; x.textContent = 'Server neodpovídá'; } throw e; } await new Promise(r => setTimeout(r, 800 * (i + 1))); } }
function odhal() {
  if (H.f !== 'otazka') return; clearInterval(casovac); H.f = 'odhal';
  const o = Object.fromEntries(Object.entries(odpovedi()).filter(x => !H.t0 || x[1].t - H.t0 < (H.cas + 1.5) * 1000)); H.pocty = [0, 0, 0, 0]; H.zive.forEach(u => o[u] && H.pocty[o[u].o]++);
  let post = H.zive.filter(u => o[u] && o[u].o === H.ok), pad = H.zive.filter(u => !post.includes(u)); const nikdo = !post.length;
  post.forEach(u => H.casy[u] = (H.casy[u] || 0) + Math.max(0, o[u].t - H.t0)); if (nikdo) { post = H.zive; pad = []; }
  H.zive = post; if (pad.length) H.vypadli.unshift(pad); pad.forEach(u => H.kolo[u] = H.i + 1); const konec = post.length <= H.cil;
  app.innerHTML = `<div class="pl" style="grid-template-rows:auto 1fr auto">${lista(`<b>${nikdo ? 'Nikdo netrefil, hrají všichni dál' : pad.length ? `${sklon(pad.length, 'Odpadá', 'Odpadají', 'Odpadá')} ${pad.length} ${sklon(pad.length, 'člověk', 'lidé', 'lidí')}` : 'Všichni postupují'}</b>`, [...(konec ? [] : [['stop', 'Ukončit teď', 'w']]), ['dal', konec ? 'Vyhlásit vítěze' : 'Další otázka']])}${plocha('odh', H.q.x ? `<p class="vyk">${H.q.x}</p>` : '')}
  <div class="spod"><div class="zby">Ve hře<b>${post.length}</b>z ${H.celkem}</div>${lide(post, pad)}</div></div>`;
  const zv = {}; post.forEach(u => zv[u] = 1); posli({f: 'odhal', i: H.i, ok: H.ok, o: H.moz, nic: nikdo ? 1 : 0, z: post.length, c: H.celkem, x: pad.length, r: H.r, h: lidi(), t: H.q.q, k: H.q.k, fz: H.q.f, v: H.q.x || '', im: H.q.img || '', kr: H.q.kredit || ''}, zv).catch(() => {});
  $('#dal').onclick = konec ? vitezove : otazka; if ($('#stop')) $('#stop').onclick = vitezove;
}
/* pořadí: kdo vydržel déle, při shodě kdo odpovídal rychleji (v průměru stejný počet kol) */
function vitezove() {
  clearInterval(casovac); H.f = 'konec'; const rych = a => a.slice().sort((x, y) => (H.casy[x] ?? 1e12) - (H.casy[y] ?? 1e12)), por = [H.zive, ...H.vypadli].flatMap(rych).slice(0, N.vitezu), zv = {};
  const v = por.map((u, i) => { const k = String(1000 + Math.floor(Math.random() * 9000)); zv[u] = {m: i + 1, k}; return {u, k, m: i + 1}; });
  posli({f: 'konec', i: H.i, c: H.celkem, od: N.odmena, r: H.r, h: lidi()}, zv).catch(() => {});
  const vys = {1: '26vh', 2: '18vh', 3: '12vh'};
  app.innerHTML = `<div class="pl">${lista(`<b>${N.vitezu > 1 ? 'Vítězové' : 'Vítěz'}</b><span>${H.i + 1} ${sklon(H.i + 1, 'kolo', 'kola', 'kol')}, ${H.celkem} hráčů</span>`, [['nova', 'Zavřít místnost', 'w'], ['sin', 'Síň slávy']])}<div class="stup">${[2, 1, 3].map(m => v[m - 1]).filter(Boolean).map(x => `<div>${fig(H.hraci[x.u].l, 'rad')}${esc(H.hraci[x.u].n)}<small>kód ${x.k}</small><i style="--v:${vys[x.m]}">${x.m}</i></div>`).join('')}</div>
  <div class="pas" style="text-align:center;grid-template-columns:1fr"><h1>${N.odmena ? 'Odměna: ' + esc(N.odmena) : 'Gratulujeme'}</h1><span>Vítěz má na telefonu stejný kód jako na plátně. Podle něj si odměnu vyzvedne.</span><div id="sinz" role="status"></div></div></div>`;
  /* do síně slávy jdou jen lidé, počítačoví hráči ne */
  const lide = v.filter(x => !H.boti[x.u]).map(x => Object.assign({m: x.m}, H.hraci[x.u])), hra = H.r, celkem = H.celkem, hlas = t => { if ($('#sinz')) $('#sinz').textContent = t; }; let zapsano = Promise.resolve();
  const doSine = () => { hlas('Zapisuji do síně slávy…'); zapsano = SinSlavy.zapis(hra, lide, celkem).then(() => hlas('Vítězové jsou zapsaní v síni slávy.')).catch(() => { if (!$('#sinz')) return; $('#sinz').innerHTML = '<button class="b w s">Zápis do síně slávy se nepovedl. Zkusit znovu</button>'; $('#sinz button').onclick = doSine; }); };
  if (sit.zkus) hlas('Zkouška nanečisto se do síně slávy nezapisuje.'); else if (lide.length) SinSlavy.heslo() ? doSine() : SinSlavy.formular($('#sinz'), doSine);
  $('#sin').onclick = async () => { $('#sin').disabled = true; await zapsano; await sit.zavri(); location.href = 'sin.html'; };
  $('#nova').onclick = async () => { await zapsano; await sit.zavri(); uvod(); };
}
document.addEventListener('keydown', e => { if (e.key === ' ' && !/INPUT|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); const b = $('#dal') || $('#start'); if (b && !b.disabled) b.click(); } });
window.SAL = {get H() { return H; }, get kod() { return sit.kod; }, POOL}; // pro testy
uvod();
})();
