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
/* Kolo Najdi vadu: výkres se čte déle než otázka, proto má vlastní limit. */
const CASY_VYKRES = {klid: 45, sloz: 30, rych: 20}, limitVykres = () => CASY_VYKRES[N.cas] || Math.max(20, +N.cas || 30);
let N = {cas: 'sloz', vitezu: 3, vyb: null, odmena: '', vady: 3, vyk: null, zivotu: 7, jmeno: '', odmenaS: ''};     // vady = kolikáté kolo je výkres (0 = žádné), vyk = vybrané výkresy (null = všechny), zivotu = životů obludy na hráče (0 = bez ní)
try { Object.assign(N, JSON.parse(localStorage.getItem('sichta.prednaska')) || {}); } catch (e) {}
/* výkresy přidané až po uložení nastavení se zapnou samy; vykz = výkresy, které vyučující při uložení viděl (starší nastavení znalo jen m1–m8) */
if (N.vyk) N.vyk = N.vyk.concat(Vykresy.VSE.map(v => v.id).filter(id => !(N.vykz || ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8']).includes(id)));
let sit, H, casovac;       // sit = spojení, H = rozehraná hra

const odpovedPocitace = p => { const ok = Math.random() < p; if (H.vyk) { const [x, y] = Vykresy.tip(H.vyk, ok); return {o: 0, x, y}; } return {o: ok ? H.ok : Math.floor(Math.random() * 4)}; };
/* kdo už vypadl, občas přihodí nálepku a tip na vítěze */
const divakPocitac = u => Object.assign(odpovedPocitace(.7), Math.random() < .3 ? {e: Math.floor(Math.random() * NALEPKY.length)} : {}, H.tipy[u] ? {} : {w: znacka(H.zive[Math.floor(Math.random() * H.zive.length)])});
/* ---------- zkouška nanečisto: stejné rozhraní jako Firebase, 40 hráčů hraje počítač ---------- */
const JM = ['Betonář', 'Krokev', 'Pepa', 'Vaznice', 'Klára', 'Malta', 'Tonda', 'Cihla', 'Bára', 'Honza', 'Atika', 'Lešenář', 'Eliška', 'Římsa', 'Kuba', 'Štuk', 'Verča', 'Trám', 'Matěj', 'Šalung'];
function nanecisto(cb) {
  const T = {hraci: {}, odp: {}}, cek = [], pak = (f, t) => cek.push(setTimeout(f, t));
  for (let i = 0; i < 40; i++) pak(() => { if (H && H.f === 'lobby') { T.hraci['r' + i] = {n: JM[i % 20] + (i > 19 ? ' ' + (i - 18) : ''), l: lookText(nahodnyLook())}; cb(T); } }, 400 + i * 130 * (window.RYCHLE ? .1 : 1));
  return {zkus: true, kod: '12345', async stav(s, zive) { if (zive) T.zive = zive; if (s.f !== 'otazka') return; const t0 = Date.now(); T.t0 = t0;
      Object.keys(T.hraci).forEach(u => (T.zive[u] ? Math.random() < .97 : obludaZije() && Math.random() < .8) && pak(() => { if (H.f !== 'otazka' || H.i !== s.i) return; (T.odp[s.i] = T.odp[s.i] || {})[u] = Object.assign(T.zive[u] ? odpovedPocitace(.7) : divakPocitac(u), {t: Date.now()}); cb(T); }, (1500 + Math.random() * 9000) * (window.RYCHLE ? .05 : 1))); return t0; },
    async vyhod(u) { delete T.hraci[u]; cb(T); }, async zavri() { cek.forEach(clearTimeout); }};
}
/* ---------- skutečná hra přes Firebase ---------- */
async function zive(cb, spoj) {
  await Sit.prihlas(); if (HESLO_MISTNOST) await SinSlavy.over(SinSlavy.heslo()); let kod;
  for (let i = 0; ; i++) { kod = String(10000 + Math.floor(Math.random() * 90000)); try { await Sit.zapis(kod, {host: Sit.uid, cas: NAC, stav: {f: 'lobby', i: -1}}); break; } catch (e) { if (i > 4 || !e.kod) throw e; } }
  const stop = Sit.sleduj(kod, t => cb(t || {}), spoj);
  return {kod, async stav(s, zv) { const o = await Sit.zapis(kod, Object.assign({stav: s}, zv ? {zive: zv} : {}), 'PATCH'); return o.stav && o.stav.t0; },
    vyhod: u => Sit.zapis(kod + '/hraci/' + u, null), async zavri() { stop(); await Sit.zapis(kod, null).catch(() => {}); }};
}

/* ---------- nastavení ---------- */
function uvod(chyba) {
  clearInterval(casovac); H = null; const jde = !!SERVER.url;
  app.innerHTML = `<main class="nas2"><a class="b w s" href="./" style="text-decoration:none;justify-self:start">Zpět do Šichty</a><h1>Vyřazovačka na přednášce</h1><p>Studenti načtou QR kód a odpovídají na telefonu. Kdo odpoví špatně nebo nestihne čas, vypadává. Na plátně je pořád vidět, kolik lidí zbývá.</p>
  ${chyba ? `<p class="poz"><b>${esc(chyba)}</b></p>` : ''}
  <div class="dvo">  <label>Čas na otázku<select class="t ci" id="cas"><option value="sloz">Podle složitosti, 15 až 25 s</option><option value="rych">Rychlá hra, 10 až 20 s</option><option value="klid">Volnější, 20 až 30 s</option>${[10, 15, 20, 30].map(c => `<option value="${c}">Vždy ${c} s</option>`).join('')}</select></label>
  <label>Kolik lidí vyhrává<select class="t ci" id="vit"><option value="3">První tři</option><option value="1">Jen jeden</option></select></label>
  <label>Odměna (ukáže se na konci)<input class="t" id="odm" maxlength="60" placeholder="třeba body ke zkoušce" value="${esc(N.odmena)}"></label></div>
  <div class="vyber"><h2>Z čeho se ptát</h2><p>Zaškrtněte přednášky, které už proběhly. Kliknutím na název otevřete jednotlivé otázky. Výběr zůstane uložený v tomhle prohlížeči.</p><div class="rad"><b id="kolik"></b><button class="b w s" id="vse">Vybrat vše</button><button class="b w s" id="nic">Zrušit výběr</button></div>
  ${PREDNASKY.map(([nz, pr]) => `<h3>${nz}</h3>${pr.map(([id, n]) => { const c = POOL.filter(q => prednaskaZ(q.k) === id).length; return c ? `<details data-p="${id}"><summary><input type="checkbox" aria-label="${esc(n)}"><span>${id ? `<b>${id}</b> ` : ''}${esc(n)}</span><em></em></summary><div class="otl"></div></details>` : ''; }).join('')}`).join('')}</div>
  <div class="vyber"><h2>Kolo Najdi vadu</h2><p>Studenti dostanou výkres a klepnou do místa, kde je chyba. Po kole uvidíte všechna klepnutí a můžete uznat i místo, které hra jako vadu nezná.</p>
  <label><b>Jak často</b><select class="t ci" id="vad"><option value="0">Vůbec</option><option value="5">Každé páté kolo</option><option value="3">Každé třetí kolo</option><option value="2">Každé druhé kolo</option><option value="1">Jen výkresy</option></select></label>
  <div id="vyky">${Vykresy.VSE.map(v => `<div class="vyn"><label><input type="checkbox" value="${v.id}" ${!N.vyk || N.vyk.includes(v.id) ? 'checked' : ''}><span>${esc(v.nazev)}</span><button class="b w s" type="button" data-nahl="${v.id}">Zkontrolovat</button></label><div class="nahl" hidden></div></div>`).join('')}</div></div>
  <div class="vyber"><h2>Obluda: vyučující</h2><div class="uvob">${vyucujiciSvg('')}<p>Na plátně stojí obří vyučující a každá správná odpověď mu ubere jeden život, od třetí v řadě dva. Zasahují i ti, kdo už vypadli, takže mají proč hrát dál. Životů má podle toho, kolik lidí se přihlásí: při třiceti hráčích 210. K tomu posílají na plátno nálepky a tipují vítěze.</p></div>
  <div class="dvo"><label>Síla obludy<select class="t ci" id="sil"><option value="7">Tvrdý soupeř, 7 životů na hráče</option><option value="5">Slabší, 5 životů na hráče</option><option value="10">Skoro neporazitelný, 10 na hráče</option><option value="0">Hrát bez obludy</option></select></label>
  <label>Jméno nad životy<input class="t" id="jmo" maxlength="24" placeholder="Vyučující" value="${esc(N.jmeno)}"></label><label>Odměna pro všechny, když ho porazí<input class="t" id="ods" maxlength="60" placeholder="může zůstat prázdné" value="${esc(N.odmenaS)}"></label></div></div>
  <div class="vyber"><h2>Zvuky</h2><p>Rána při zásahu obludy, tlukot a tikání v posledních vteřinách, gong a fanfára pro vítěze. Hrají z tohoto počítače, telefony mlčí. Během hry je vypnete i klávesou M.</p><div class="rad">${tlZvuk()}<button class="b w s" type="button" id="zkz">Vyzkoušet zvuk</button></div></div>
  ${Rozbor.seznam() ? `<div class="vyber"><h2>Co skupina kazila</h2><p>Přehledy z minulých přednášek, bez jmen. Uložené jsou jen v tomhle prohlížeči.</p><div class="rad">${Rozbor.seznam()}</div></div>` : ''}
  <div class="vyber"><h2>Síň slávy</h2><p>Kdo se umístí, zůstane v síni slávy s postavou a přezdívkou. Po každé přednášce přibudou další.</p>${HESLO_MISTNOST ? '' : '<div id="hesb"></div>'}<a class="b w s" href="sin.html" style="text-decoration:none;justify-self:start">Otevřít síň slávy</a></div>
  ${HESLO_MISTNOST ? '<div id="hesb"></div>' : ''}<button class="b" id="zive" ${jde ? '' : 'disabled'}>Otevřít místnost pro studenty</button>${jde ? '' : '<p class="poz">Server ještě není připojený, takže telefony se zatím nepřipojí. Zkouška nanečisto funguje.</p>'}
  <button class="b w" id="zkus">Zkouška nanečisto se 40 hráči počítače</button></main>`;
  /* se zapnutým HESLO_MISTNOST místnost pro studenty otevře jen vyučující s heslem, zkouška nanečisto je volná; po ověření se rovnou pokračuje, když už na tlačítko klikl */
  let chce = false; const hesB = nove => { $('#hesb').innerHTML = `<p><b>${nove === true ? 'Heslo je nastavené. Na jiném počítači zadejte stejné.' : HESLO_MISTNOST ? 'Heslo pro vyučující je na tomto počítači zadané.' : 'Vítězové se z tohoto počítače zapisují sami.'}</b></p>`; if (chce) start(false); };
  const ptej = () => SinSlavy.formular($('#hesb'), hesB);
  /* zapamatované heslo mohlo mezitím přestat platit, proto se ověří a případně se zeptá znovu */
  if (jde && SinSlavy.heslo()) { const box = $('#hesb'); hesB(); Sit.prihlas().then(() => SinSlavy.over(SinSlavy.heslo())).catch(e => { if (e.heslo && box.isConnected) ptej(); }); } else if (jde) ptej();
  $$('[data-roz]').forEach(b => b.onclick = () => Rozbor.otevri(Rozbor.najdi(b.dataset.roz), obr));
  $('#vad').value = N.vady; if (!$('#vad').value) $('#vad').value = 3;
  $$('[data-nahl]').forEach(b => b.onclick = e => { e.preventDefault(); const n = b.closest('.vyn').querySelector('.nahl'); n.hidden = !n.hidden; b.textContent = n.hidden ? 'Zkontrolovat' : 'Zavřít'; n.innerHTML = n.hidden ? '' : `<div class="vykr">${Vykresy.svg(b.dataset.nahl, Vykresy.zony(b.dataset.nahl))}</div>${Vykresy.seznam(b.dataset.nahl)}`; });
  $('#zkz').onclick = () => { if (!Zvuk.zapnuto) prepniZvuk(); setTimeout(() => { Zvuk.tik(2); setTimeout(() => Zvuk.tik(1), 500); setTimeout(() => Zvuk.uder(.8), 1000); }, 150); };
  $('#sil').value = N.zivotu; if (!$('#sil').value) $('#sil').value = 7;
  $('#cas').value = N.cas; if (!$('#cas').value) $('#cas').value = 'sloz'; $('#vit').value = N.vitezu;
  const vyb = new Set(N.vyb || POOL.map(q => q.k)), ulozVyb = () => { N.vyb = vyb.size === POOL.length ? null : [...vyb]; try { localStorage.setItem('sichta.prednaska', JSON.stringify(N)); } catch (e) {} };
  const prepocti = () => { $$('[data-p]').forEach(d => { const q = POOL.filter(x => prednaskaZ(x.k) === d.dataset.p), k = q.filter(x => vyb.has(x.k)).length, c = d.querySelector('summary input'); c.checked = k > 0; c.indeterminate = k > 0 && k < q.length; d.querySelector('em').textContent = `${k} z ${q.length}`; d.querySelectorAll('.otl input').forEach(i => i.checked = vyb.has(i.value)); });
    $('#kolik').textContent = `Vybráno ${vyb.size} z ${POOL.length} otázek`; $('#zkus').disabled = vyb.size < 5; $('#zive').disabled = vyb.size < 5 || !jde; };
  $$('[data-p]').forEach(d => { const q = POOL.filter(x => prednaskaZ(x.k) === d.dataset.p), c = d.querySelector('summary input');
    c.onclick = e => { e.stopPropagation(); q.forEach(x => c.checked ? vyb.add(x.k) : vyb.delete(x.k)); ulozVyb(); setTimeout(prepocti); };
    d.ontoggle = () => { const o = d.querySelector('.otl'); if (!d.open || o.innerHTML) return; o.innerHTML = q.map(x => `<label><input type="checkbox" value="${esc(x.k)}"><span>${x.q}<small>${x.c[0]}</small></span></label>`).join(''); o.onchange = e => { e.target.checked ? vyb.add(e.target.value) : vyb.delete(e.target.value); ulozVyb(); prepocti(); }; prepocti(); }; });
  $('#vse').onclick = () => { POOL.forEach(q => vyb.add(q.k)); ulozVyb(); prepocti(); }; $('#nic').onclick = () => { vyb.clear(); ulozVyb(); prepocti(); }; prepocti();
  const start = async z => { N = {vyb: vyb.size === POOL.length ? null : [...vyb], cas: $('#cas').value, vitezu: +$('#vit').value, odmena: $('#odm').value.trim(), vady: +$('#vad').value, vyk: $$('#vyky input:checked').map(i => i.value), vykz: Vykresy.VSE.map(v => v.id), zivotu: +$('#sil').value, jmeno: $('#jmo').value.trim(), odmenaS: $('#ods').value.trim()}; try { localStorage.setItem('sichta.prednaska', JSON.stringify(N)); } catch (e) {}
    const p = POOL.filter(q => vyb.has(q.k)); H = {f: 'lobby', i: -1, vyk: null, vykresy: [], uz: [], hraci: {}, sada: Q.michej(p), vsechny: p, data: {}, zive: [], casy: {}, vypadli: [], spojeno: true, r: Math.random().toString(36).slice(2, 8), boti: {}, bodp: {}, kolo: {}, hp: 0, hpm: 0, zas: 0, rada: {}, tipy: {}, nal: new Set()};
    $$('button').forEach(b => b.disabled = true);
    try { sit = z ? nanecisto(prislo) : await zive(prislo, s => { if (H) { H.spojeno = s; const e = $('#spoj'); if (e) e.hidden = s; } }); H.roz = Rozbor.nova(H.r, sit.zkus); lobby(); } catch (e) { uvod(e.heslo ? 'Heslo pro vyučující už neplatí, zadejte prosím nové.' : e.kod === 401 || e.kod === 403 ? 'Databáze odmítla místnost otevřít. Nejspíš v ní chybí pravidla: vložte do Firebase obsah souboru pravidla-firebase.json (Realtime Database, záložka Rules) a dejte Publish.' : 'Místnost se nepodařilo otevřít. Zkontrolujte připojení a nastavení serveru. ' + e.message); } };
  $('#zive').onclick = () => { if (!HESLO_MISTNOST || SinSlavy.heslo()) return start(false); chce = true; $('#hesb p').textContent = 'Místnost pro studenty otevřete po zadání hesla.'; $('#hesb input').focus(); }; $('#zkus').onclick = () => start(true);
}
/* zvuk zapíná a vypíná tlačítko v liště nebo klávesa M */
const popisZvuku = () => Zvuk.zapnuto ? 'Zvuk zapnutý' : 'Zvuk vypnutý';
const prepniZvuk = () => { Zvuk.prepni(); $$('.zvuk').forEach(b => { b.textContent = popisZvuku(); b.setAttribute('aria-pressed', Zvuk.zapnuto); }); };
const tlZvuk = () => `<button class="b w s zvuk" type="button" aria-pressed="${Zvuk.zapnuto}" title="Klávesa M">${popisZvuku()}</button>`;
document.addEventListener('click', e => { if (e.target.closest('.zvuk')) prepniZvuk(); });
const lista = (t, tl) => `<header class="lis">${t}<span id="spoj" ${H.spojeno ? 'hidden' : ''}>Obnovuji spojení…</span><span class="v">${tlZvuk()}${tl.map(([id, n, c]) => `<button class="b s ${c || ''}" id="${id}">${n}</button>`).join('')}</span></header>`;
const sirka = (n, w, h) => { let s = 120; while (s > 26 && Math.floor(w / (s + 6)) * Math.floor(h / (s * 1.32 + 18)) < n) s -= 2; return s; };

function prislo(t) {
  if (!H) return; H.data = t;
  if (H.f === 'lobby') { H.hraci = {}; const jm = {}; Object.entries(t.hraci || {}).forEach(([u, h]) => { let n = String(h.n).slice(0, 16); jm[n] = (jm[n] || 0) + 1; if (jm[n] > 1) n += ' ' + jm[n]; H.hraci[u] = {n, l: lookZ(h.l), z: String(h.z || '').slice(0, 40)}; }); Object.assign(H.hraci, H.boti); zverejni(); if ($('#dav')) dav(); }
  if (H.f === 'otazka') { const o = odpovedi(), k = H.zive.filter(u => o[u]).length; if ($('#odp')) $('#odp').textContent = `Odpovědělo ${k} z ${H.zive.length}`; divaci(o);
    /* když mají živí hotovo, dostanou vyřazení ještě chvilku na svůj zásah */
    if (k === H.zive.length && H.t0) { const cekame = obludaZije() && Object.keys(H.hraci).some(u => !o[u] && !H.zive.includes(u)); if (!cekame) vyhodnot(); else if (H.dohra !== H.i) { const i = H.dohra = H.i; if ($('#odp')) $('#odp').textContent += ', dobíhají vyřazení'; setTimeout(() => H && H.f === 'otazka' && H.i === i && vyhodnot(), window.RYCHLE ? 400 : 4000); } } }
}
const odpovedi = () => Object.assign({}, (H.data.odp || {})[H.i], H.bodp);
/* nálepky a tipy vyřazených jdou s jejich odpovědí; nálepka hned vyletí nad hráče, z tipů platí první */
function divaci(o) {
  Object.entries(o).forEach(([u, x]) => { if (!H.hraci[u] || H.zive.includes(u)) return; const c = H.i + u;
    if (!H.tipy[u] && typeof x.w === 'string') { const w = H.zive.find(z => znacka(z) === x.w); if (w) H.tipy[u] = w; }
    if (Number.isInteger(x.e) && NALEPKY[x.e] && !H.nal.has(c)) { H.nal.add(c); const e = document.createElement('div'); e.className = 'nalet'; e.style.left = 14 + Math.random() * 66 + '%'; e.innerHTML = `${nalepka(x.e)}<span>${esc(H.hraci[u].n)}</span>`; document.body.append(e); setTimeout(() => e.remove(), 4200); } });
}
/* obluda: životy má podle počtu hráčů, každá správná odpověď kohokoli ubere jeden */
const obludaZije = () => H.hpm > 0 && H.hp > 0, jmenoO = () => N.jmeno || 'Vyučující';
const zivoty = (hp = H.hp) => `<div class="ohp" role="img" aria-label="Životy: ${hp} z ${H.hpm}"><i style="width:${hp / H.hpm * 100}%"></i><b>${hp}</b></div>`;
const obludaBox = (st, navic = '') => { if (!H.hpm) return ''; const hp = st === 'zas' ? H.hp + H.zas : H.hp, sk = skodaZ(hp, H.hpm); return `<div class="obl ${st} ${hp && sk > 2 ? 'malo' : ''}">${vyucujiciSvg(st, sk)}${navic}<div class="dole"><span>${esc(jmenoO())}</span>${zivoty(hp)}</div></div>`; };
/* hláška v bublině: z každého seznamu v hlasky-obludy.js se vystřídají všechny, než se některá zopakuje */
const balik = {};
function rekni(druh, ms) {
  const e = $('.obl'), s = HLASKY_OBLUDY[druh]; if (!e || !s || !s.length) return; if (!balik[druh] || !balik[druh].length) balik[druh] = Q.michej(s);
  e.querySelectorAll('q').forEach(q => q.remove()); const q = document.createElement('q'); q.textContent = balik[druh].pop(); e.append(q);
  /* nad hlavou má místo jen vedle vysvětlení a na stupních vítězů; jinde by zakryla odpověď nebo výkres, proto je na chvíli z boku nad hráči */
  if (!$('.vyk,.stup')) { q.className = 'bok'; ms = ms || 5000; } if (ms) setTimeout(() => q.remove(), ms);
}
/* síla zásahu: první dvě správné odpovědi v řadě jeden život, od třetí dva; chyba nebo mlčení řadu přeruší */
function zasahy(o) { let z = 0; Object.keys(H.hraci).forEach(u => { const ok = o[u] && trefa(o[u]); H.rada[u] = ok ? (H.rada[u] || 0) + 1 : 0; if (ok) z += H.rada[u] > 2 ? 2 : 1; }); return z; }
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
  <div class="l"><h1 id="poc"></h1><b id="obz"></b><div class="dav" id="dav"></div></div></div></div>`;
  if ($('#boti')) $('#boti').onclick = e => { e.target.disabled = true; doplnBoty(); };
  $('#zpet').onclick = async () => { await sit.zavri(); uvod(); }; $('#start').onclick = () => { if (Object.keys(H.hraci).length < 2) return; H.zive = Object.keys(H.hraci); H.celkem = H.zive.length; H.cil = H.celkem <= N.vitezu * 2 ? 1 : N.vitezu; H.hp = H.hpm = Math.round(H.celkem * N.zivotu); otazka(); }; dav();
}
function dav() {
  const k = Object.entries(H.hraci), e = $('#dav'); $('#poc').textContent = `Na stavbě: ${k.length}`; if ($('#obz')) $('#obz').textContent = N.zivotu && k.length ? `${jmenoO()} bude mít ${Math.round(k.length * N.zivotu)} životů` : ''; $('#start').disabled = k.length < 2;
  e.style.setProperty('--w', sirka(k.length, e.clientWidth, e.clientHeight) + 'px'); const bylo = H.videno || new Set();
  e.innerHTML = k.map(([u, h]) => `<button data-u="${esc(u)}" class="${bylo.has(u) ? '' : 'no'}" title="Kliknutím odebrat">${figurka(h.l)}<span>${esc(h.n)}</span></button>`).join(''); H.videno = new Set(k.map(x => x[0]));
  $$('#dav button').forEach(b => b.onclick = () => { const u = b.dataset.u; if (H.boti[u]) { delete H.boti[u]; delete H.hraci[u]; zverejni(); dav(); } else sit.vyhod(u); });
}
/* ---------- kolo ---------- */
const plocha = (st, dole) => { const q = H.q, o = obr(q); return `<div class="ota ${st}"><h1>${q.q}</h1><div class="tl ${o ? 's' : ''}">${o}<div class="moz">${H.moz.map((m, j) => `<div class="mo p${j} ${j === H.ok ? 'spr' : ''}"><b>${PIS[j]}</b><span>${m}</span>${H.pocty ? `<em>${H.pocty[j]}</em>` : ''}</div>`).join('')}</div></div>${dole}</div>`; };
const lide = (ids, pad = [], vys = .27) => { const n = ids.length + pad.length, w = sirka(n, innerWidth * (H.hpm ? .55 : .72), innerHeight * vys); return `<div class="dav" style="--w:${w}px">${[...ids.map(u => [u, '']), ...pad.map(u => [u, 'pad'])].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([u, c]) => `<div class="${c}">${figurka(H.hraci[u].l, c ? 'sad' : '')}<span>${esc(H.hraci[u].n)}</span></div>`).join('')}</div>`; };
/* na kolikáté kolo vyjde výkres, vrátí jeho id; výkresy se střídají, dokud se nevypotřebují */
function dalsiVykres() { const v = N.vyk || Vykresy.VSE.map(x => x.id); if (!N.vady || !v.length || (H.i + 1) % N.vady) return null; if (!H.vykresy.length) H.vykresy = Q.michej(v); return H.vykresy.shift(); }
const plochaVykres = (nadpis, navic = '', bok = '') => `<div class="vykp"><h1>${nadpis}</h1><div class="plv ${bok ? 's' : ''}"><div class="kont">${Vykresy.svg(H.vyk, navic)}</div>${bok}</div></div>`;
const trefa = o => H.vyk ? Vykresy.vada(H.vyk, o.x, o.y, H.uz) !== -1 : o.o === H.ok;
const platne = () => Object.fromEntries(Object.entries(odpovedi()).filter(x => !H.t0 || x[1].t - H.t0 < (H.cas + 1.5) * 1000));
const klepnuti = o => H.kdo.filter(u => o[u] && isFinite(o[u].x) && isFinite(o[u].y)).map(u => [+o[u].x, +o[u].y, trefa(o[u])]);
const vyhodnot = () => H.vyk ? kontrola() : odhal();
/* Mezi koncem času a vyřazením ukáže klepnutí. Kliknutím do výkresu vyučující uzná další místo, druhým kliknutím to vrátí. */
function kontrola() {
  if (H.f !== 'otazka') return; clearInterval(casovac); H.f = 'kontrola'; H.kdo = H.zive; const o = platne(); posli({f: 'kontrola', i: H.i, vy: H.vyk, z: H.zive.length, c: H.celkem, r: H.r}).catch(() => {});
  app.innerHTML = `<div class="pl" style="grid-template-rows:auto 1fr">${lista(`<b>Trefa</b><span id="tref"></span>`, [['dal', 'Vyhodnotit']])}${plochaVykres(`${esc(Vykresy.najdi(H.vyk).nazev)}: kliknutím do výkresu uznáte i jiné místo`, ' ', Vykresy.seznam(H.vyk, false))}</div>`;
  const s = $('.vykp svg'), kresli = () => { s.querySelector('.navic').innerHTML = Vykresy.zony(H.vyk) + Vykresy.kruhy(H.uz) + Vykresy.tecky(klepnuti(o)); $('#tref').textContent = `${H.zive.filter(u => o[u] && trefa(o[u])).length} z ${H.zive.length}`; };
  s.onclick = e => { const b = Vykresy.bod(s, e), j = H.uz.findIndex(u => Math.hypot(u[0] - b[0], u[1] - b[1]) <= Vykresy.KRUH); if (j >= 0) H.uz.splice(j, 1); else H.uz.push(b); kresli(); };
  kresli(); $('#dal').onclick = odhal;
}
const obl = () => H.hpm ? [H.hp, H.hpm, H.zas, jmenoO()] : null;
async function otazka() {
  clearInterval(casovac); if (!H.sada.length) H.sada = Q.michej(H.vsechny); H.i++; H.uz = []; H.vyk = dalsiVykres(); H.q = H.vyk ? {q: 'Najdi na výkresu vadu', k: '', x: ''} : rozbal(H.sada.shift()); H.moz = H.vyk ? [] : Q.michej(H.q.c); H.ok = H.vyk ? 0 : H.moz.indexOf(H.q.c[0]); H.cas = H.vyk ? limitVykres() : limit(H.q); H.f = 'otazka'; H.pocty = null; H.t0 = 0; H.bodp = {}; const ja = H.i, moje = H;
  app.innerHTML = `<div class="pl" style="grid-template-rows:auto auto 1fr auto">${lista(`<b>${H.i + 1}. kolo</b><span id="odp">Odpovědělo 0 z ${H.zive.length}</span>`, [['skoc', 'Vyhodnotit hned', 'w']])}<div class="cas"><div class="casb"><i></i></div><b id="sek">${H.cas}</b></div>${H.vyk ? plochaVykres('Najdi vadu a klepni na ni v telefonu') : plocha('', '')}
  <div class="spod ${H.vyk ? 'nizky' : ''}"><div class="zby">Ve hře<b>${H.zive.length}</b>z ${H.celkem}</div>${lide(H.zive, [], H.vyk ? .15 : .27)}${obludaBox(H.hpm && !H.hp ? 'ko' : '')}</div></div>`;
  $('#skoc').onclick = vyhodnot;
  const zv = {}; H.zive.forEach(u => zv[u] = 1);
  /* poslední vteřiny: tlukot po vteřině, od pěti tikání, poslední dvě po půlvteřině, na konci gong */
  let pul = 99; const napeti = s => { const p = Math.max(0, Math.ceil(s * 2)); if (p >= pul) return; pul = p; if (p > Math.min(20, H.cas)) return;
    if (!p) Zvuk.gong(); else if (p <= 4 || p <= 10 && p % 2 === 0) Zvuk.tik(p / 2); else if (p % 2 === 0) Zvuk.srdce(); if (p === 10 && obludaZije()) rekni('cas', 4500); };
  try { H.t0 = await posli({f: 'otazka', i: H.i, t: H.q.q, o: H.moz, s: H.cas, ob: !H.vyk && obr(H.q) ? 1 : 0, vy: H.vyk || '', z: H.zive.length, c: H.celkem, r: H.r, h: lidi(), b: obl(), t0: NAC}, zv) || Date.now(); } catch (e) { return; }
  if (H !== moje || H.i !== ja || H.f !== 'otazka') return;
  if (obludaZije()) { if (!H.i) rekni('nastup', 5000); else if (H.vyk) rekni('vykres', 5000); else if (H.i % 2) rekni('otazka', 5000); }
  const z = Date.now(); casovac = setInterval(() => { const s = H.cas - (Date.now() - z) / 1000; napeti(s); const b = $('.casb i'), e = $('#sek'); if (b) { b.style.width = Math.max(0, s / H.cas * 100) + '%'; b.parentNode.classList.toggle('malo', s < 5); } if (e) { e.textContent = Math.max(0, Math.ceil(s)); e.classList.toggle('malo', s < 5); } if (s < -1.2) vyhodnot(); }, 100); prislo(H.data);
  Object.keys(H.boti).filter(u => H.hraci[u]).forEach(u => (H.zive.includes(u) ? Math.random() < .97 : obludaZije() && Math.random() < .8) && setTimeout(() => { if (H !== moje || H.i !== ja || H.f !== 'otazka') return; H.bodp[u] = Object.assign(H.zive.includes(u) ? odpovedPocitace(.75) : divakPocitac(u), {t: H.t0 + Date.now() - z}); prislo(H.data); }, (2000 + Math.random() * (H.cas * 700 - 2000)) * (window.RYCHLE ? .1 : 1)));
}
/* zápis stavu s opakováním, aby hru nezastavil krátký výpadek sítě */
/* zápisy jdou za sebou ve frontě, aby pozdní seznam hráčů nepřepsal otázku */
let fronta = Promise.resolve();
const posli = (s, zv) => { const p = fronta.then(() => { const v = typeof s === 'function' ? s() : s; return v && posliHned(v, zv); }); fronta = p.catch(() => {}); return p; };
async function posliHned(s, zv) { for (let i = 0; ; i++) try { const r = await sit.stav(s, zv); return r; } catch (e) { if (i > 5) { const x = $('#spoj'); if (x) { x.hidden = false; x.textContent = 'Server neodpovídá'; } throw e; } await new Promise(r => setTimeout(r, 800 * (i + 1))); } }
function odhal() {
  if (H.f !== (H.vyk ? 'kontrola' : 'otazka')) return; clearInterval(casovac); H.f = 'odhal';
  const o = platne(), bylo = H.hp; H.zas = Math.min(H.hp, zasahy(o)); H.hp -= H.zas; const porazen = bylo > 0 && !H.hp; H.pocty = [0, 0, 0, 0]; H.zive.forEach(u => o[u] && H.pocty[o[u].o]++);
  Rozbor.kolo(H.roz, {q: H.q, moz: H.moz, ok: H.ok, vy: H.vyk, uz: H.uz}, o, Object.keys(H.hraci).filter(u => !H.boti[u]), H.zive, trefa);
  let post = H.zive.filter(u => o[u] && trefa(o[u])), pad = H.zive.filter(u => !post.includes(u)); const nikdo = !post.length;
  post.forEach(u => H.casy[u] = (H.casy[u] || 0) + Math.max(0, o[u].t - H.t0)); if (nikdo) { post = H.zive; pad = []; }
  H.zive = post; if (pad.length) H.vypadli.unshift(pad); pad.forEach(u => H.kolo[u] = H.i + 1); const konec = post.length <= H.cil;
  app.innerHTML = `<div class="pl" style="grid-template-rows:auto 1fr auto">${lista(`<b>${porazen ? `${esc(jmenoO())}: poražen! ` : ''}${nikdo ? 'Nikdo netrefil, hrají všichni dál' : pad.length ? `${sklon(pad.length, 'Odpadá', 'Odpadají', 'Odpadá')} ${pad.length} ${sklon(pad.length, 'člověk', 'lidé', 'lidí')}` : 'Všichni postupují'}</b>`, [...(konec ? [] : [['stop', 'Ukončit teď', 'w']]), ['dal', konec ? 'Vyhlásit vítěze' : 'Další otázka']])}${H.vyk ? plochaVykres(esc(Vykresy.najdi(H.vyk).nazev), Vykresy.zony(H.vyk) + Vykresy.kruhy(H.uz) + Vykresy.tecky(klepnuti(o)), Vykresy.seznam(H.vyk, 'kratce')) : plocha('odh', H.q.x ? `<p class="vyk">${H.q.x}</p>` : '')}
  <div class="spod ${H.vyk ? 'nizky' : ''}"><div class="zby">Ve hře<b>${post.length}</b>z ${H.celkem}</div>${lide(post, pad, H.vyk ? .15 : .27)}${obludaBox(H.zas && H.hpm ? 'zas' : H.hpm && !H.hp ? 'ko' : '', H.zas ? `<em>−${H.zas}</em>` : '')}</div></div>`;
  $$('.nalet').forEach(e => setTimeout(() => e.remove(), 1500));
  if (H.zas) { const ja = H.i, m = H; setTimeout(() => { const e = $('.obl'); if (!e || H !== m || H.i !== ja || H.f !== 'odhal') return; e.querySelector('.ohp i').style.width = H.hp / H.hpm * 100 + '%'; e.querySelector('.ohp b').textContent = H.hp; if (H.hp) Zvuk.uder(H.zas / H.celkem); else Zvuk.ko(); setTimeout(() => { if (!e.isConnected) return; const sk = skodaZ(H.hp, H.hpm); e.className = `obl ${H.hp ? sk > 2 ? 'malo' : '' : 'ko'}`; e.querySelector('svg').outerHTML = vyucujiciSvg(H.hp ? '' : 'ko', sk); rekni(!H.hp ? 'porazen' : pad.length >= Math.max(2, (pad.length + post.length) / 4) ? 'vypadli' : 'zasah' + sk); }, 1100); }, 700); } else if (obludaZije()) rekni('mimo');
  const zv = {}; post.forEach(u => zv[u] = 1); posli({f: 'odhal', i: H.i, ok: H.ok, o: H.moz, nic: nikdo ? 1 : 0, z: post.length, c: H.celkem, x: pad.length, r: H.r, h: lidi(), t: H.q.q, k: H.q.k, fz: H.q.f, v: H.q.x || '', im: H.q.img || '', kr: H.q.kredit || '', vy: H.vyk || '', uz: H.uz, b: obl()}, zv).catch(() => {});
  $('#dal').onclick = konec ? vitezove : otazka; if ($('#stop')) $('#stop').onclick = vitezove;
}
/* pořadí: kdo vydržel déle, při shodě kdo odpovídal rychleji (v průměru stejný počet kol) */
function vitezove() {
  clearInterval(casovac); $$('.nalet').forEach(e => e.remove()); H.f = 'konec'; const rych = a => a.slice().sort((x, y) => (H.casy[x] ?? 1e12) - (H.casy[y] ?? 1e12)), cele = [H.zive, ...H.vypadli].flatMap(rych), por = cele.slice(0, N.vitezu), zv = {};
  const v = por.map((u, i) => { const k = String(1000 + Math.floor(Math.random() * 9000)); zv[u] = {m: i + 1, k}; return {u, k, m: i + 1}; });
  posli({f: 'konec', i: H.i, c: H.celkem, od: N.odmena, r: H.r, h: cele.map(u => [znacka(u), H.hraci[u].n, lookText(H.hraci[u].l), H.kolo[u] || 0]), b: obl(), os: H.hpm && !H.hp ? N.odmenaS : '', w: znacka(por[0])}, zv).catch(() => {});
  const tipu = Object.keys(H.tipy).length, uhodli = Object.keys(H.tipy).filter(u => H.tipy[u] === por[0] && H.hraci[u]).map(u => H.hraci[u].n);
  const vys = {1: '26vh', 2: '18vh', 3: '12vh'};
  app.innerHTML = `<div class="pl">${lista(`<b>${N.vitezu > 1 ? 'Vítězové' : 'Vítěz'}</b><span>${H.i + 1} ${sklon(H.i + 1, 'kolo', 'kola', 'kol')}, ${H.celkem} hráčů</span>`, [['nova', 'Zavřít místnost', 'w'], ...(H.roz.kola.length ? [['roz', 'Co skupina kazila']] : []), ['sin', 'Síň slávy']])}<div class="stup">${[2, 1, 3].map(m => v[m - 1]).filter(Boolean).map(x => `<div>${fig(H.hraci[x.u].l, 'rad')}${esc(H.hraci[x.u].n)}<small>kód ${x.k}</small><i style="--v:${vys[x.m]}">${x.m}</i></div>`).join('')}${H.hpm ? obludaBox(H.hp ? '' : 'ko') : ''}</div>
  <div class="pas" style="text-align:center;grid-template-columns:1fr"><h1>${N.odmena ? 'Odměna: ' + esc(N.odmena) : 'Gratulujeme'}</h1><span>Vítěz má na telefonu stejný kód jako na plátně. Podle něj si odměnu vyzvedne.</span>${H.hpm ? `<span><b>${esc(jmenoO())} ${H.hp ? `tentokrát odolal, zbylo mu ${H.hp} z ${H.hpm} životů.` : `padl. Dostali jste ho všichni společně${N.odmenaS ? ', odměna pro všechny: ' + esc(N.odmenaS) : ''}.`}</b></span>` : ''}${tipu ? `<span>${uhodli.length ? `Vítěze správně tipovali: <b>${uhodli.slice(0, 8).map(esc).join(', ')}${uhodli.length > 8 ? ` a dalších ${uhodli.length - 8}` : ''}</b>` : `Vítěze nikdo z ${tipu} tipujících neuhodl.`}</span>` : ''}<div id="sinz" role="status"></div></div></div>`;
  if (H.hpm) rekni(H.hp ? 'odolal' : 'porazen'); Zvuk.fanfara();
  /* do síně slávy jdou jen lidé, počítačoví hráči ne */
  const lide = v.filter(x => !H.boti[x.u]).map(x => Object.assign({m: x.m}, H.hraci[x.u])), hra = H.r, celkem = H.celkem, hlas = t => { if ($('#sinz')) $('#sinz').textContent = t; }; let zapsano = Promise.resolve();
  const doSine = () => { hlas('Zapisuji do síně slávy…'); zapsano = SinSlavy.zapis(hra, lide, celkem).then(() => hlas('Vítězové jsou zapsaní v síni slávy.')).catch(() => { if (!$('#sinz')) return; $('#sinz').innerHTML = '<button class="b w s">Zápis do síně slávy se nepovedl. Zkusit znovu</button>'; $('#sinz button').onclick = () => SinSlavy.heslo() ? doSine() : SinSlavy.formular($('#sinz'), doSine); }); };
  if (sit.zkus) hlas('Zkouška nanečisto se do síně slávy nezapisuje.'); else if (lide.length) SinSlavy.heslo() ? doSine() : SinSlavy.formular($('#sinz'), doSine);
  $('#sin').onclick = async () => { $('#sin').disabled = true; await zapsano; await sit.zavri(); location.href = 'sin.html'; };
  if ($('#roz')) $('#roz').onclick = () => Rozbor.otevri(H.roz, obr);
  $('#nova').onclick = async () => { await zapsano; await sit.zavri(); uvod(); };
}
document.addEventListener('keydown', e => { if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return prepniZvuk(); if (e.key === ' ' && !/INPUT|SELECT|BUTTON/.test(e.target.tagName)) { e.preventDefault(); const b = $('#dal') || $('#start'); if (b && !b.disabled) b.click(); } });
document.addEventListener('keydown', e => { if (e.key === ' ' && !/INPUT|SELECT|BUTTON/.test(e.target.tagName)) { const b = $('#dal') || $('#start'); if (!b) return; e.preventDefault(); if (!b.disabled) b.click(); } });
/* Plátna mají různé poměry stran: co se nevejde, zmenší se. Otázka, stupně vítězů a seznam vad přes --k, postavy přes --w; příliš malé postavy jsou bez jmen. */
const vejde = e => { const r = e.getBoundingClientRect(); return [...e.querySelectorAll('h1,.ob,.mo,.vyk,li,.stup svg,.dav>*')].every(x => { const q = x.getBoundingClientRect(); return !q.height || q.bottom <= r.bottom + 1 && q.top >= r.top - 1; }); };
function srovnej() {
  $$('.ota,.stup,.vykp ol.vady').forEach(e => { for (let k = 1; k >= .4; k -= .05) { e.style.setProperty('--k', k); if (vejde(e)) break; } });
  $$('.pl .dav').forEach(e => { if (e.clientHeight) for (let w = 120; w >= 18; w -= 2) { e.style.setProperty('--w', w + 'px'); e.classList.toggle('bezj', w < 44); if (vejde(e)) break; } });
}
new MutationObserver(m => m.some(x => [...x.addedNodes].some(n => n.nodeType === 1 && !n.closest('svg,.obl'))) && srovnej()).observe(app, {childList: true, subtree: true});
addEventListener('resize', srovnej); app.addEventListener('load', srovnej, true); document.fonts.ready.then(srovnej);
window.SAL = {get H() { return H; }, get kod() { return sit.kod; }, POOL}; // pro testy
uvod();
/* ze Šichty se dá zkouška nanečisto spustit rovnou */
if (location.hash === '#nanecisto') { history.replaceState(null, '', location.pathname + location.search); $('#zkus').click(); }
})();
