/* Šichta – herní logika. Otázky bere z banky Kolaudace (../src/banka.js, 933 otázek), nic nového si nevymýšlí. */
(() => {
const app = document.getElementById('app'), $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const kc = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0Kč';
const FID = FAZE.map(f => f.id), LIMIT_VAD = 10, OT_LEKCE = 8, OT_PROFI = 10, OT_DUEL = 7, CAS_DUEL = 20, CAS_BOSS = 30;
/* výplata: za správnou odpověď, za dokončenou lekci, za lekci bez chyby a za tři lekce v jednom dni; opravy platí dvojnásobek, procvičování polovinu */
const MZDA = {odpoved: 50, lekce: 100, cista: 150, den: 1500};
const FN = i => i === 8 ? 'Předpisy a kolaudace' : FAZE[i].nazev;
const HOD = ['Brigádník', 'Přidavač', 'Zedník', 'Předák', 'Mistr', 'Stavbyvedoucí', 'Autorizovaný inženýr'];

/* ---------- ikony ---------- */
const IK = {
  dum: 'M12 3L2 11h3v9h5v-6h4v6h5v-9h3z', clovek: 'M12 2a5 5 0 0 1 5 5H7a5 5 0 0 1 5-5zM6 8h12v1.500H6zM8 10.500h8a4 4 0 0 1-8 0zM4 22q0-7 8-7t8 7z',
  mec: 'M3 3l4 0 7 7-3 3-8-7zM21 3l-4 0-12 12-2-1-1 2 3 1.500L3 20l1.5 1.500L7 19l1.5 3 2-1-1-2L21 7zM15 13l3 3 2-1 1 2-2.5 1.500L21 20.5 19.5 22 17 19.5 15.5 22l-2-1 .5-2-2-2z',
  klic: 'M21 6l-4 4-3-3 4-4a6 6 0 0 0-8 8L3 18l3 3 7-7a6 6 0 0 0 8-8z', ohen: 'M13 1q1 5 4 8t3 7a8 7 0 0 1-16 0q0-4 3-7 1 3 3 3 0-6 3-11z',
  mince: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8 7h2.500v4L14 7h3l-4 4.5 4.3 5.500h-3L10.5 13v4H8z', helma: 'M3 15a9 9 0 0 1 6-8.500V13h1.500V5h3v8H15V6.500A9 9 0 0 1 21 15zM1.5 16h21v3h-21z',
  fajfka: 'M4 12l3-3 4 4 8-8 3 3-11 11z', zamek: 'M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z', kriz: 'M5 2l7 7 7-7 3 3-7 7 7 7-3 3-7-7-7 7-3-3 7-7-7-7z',
  zvuk: 'M3 9h4l6-5v16l-6-5H3zM16 8q3 4 0 8M19 5q5 7 0 14', ticho: 'M3 9h4l6-5v16l-6-5H3z', sip: 'M4 10h9V4l9 8-9 8v-6H4z'
};
const TPER = TUS.pero(2.2, 4);
const BIK = {ohen: '#c4532a', mince: '#b98414', helma: '#e9b93c'};
const ic = (n, c) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}" fill="${c || BIK[n] || 'currentColor'}"${n === 'zvuk' ? ' stroke="currentColor" stroke-width="1.8" fill-rule="evenodd"' : ''}${n === 'mince' ? ' fill-rule="evenodd"' : ''}/></svg>`;
const figura = (l, n) => `<svg viewBox="-6 -8 172 226" aria-hidden="true">${postava(l, n)}</svg>`;
const vnor = (l, n, x, y, v, tr = '') => `<g transform="translate(${x} ${y}) scale(${v / 220})${tr}">${postava(l, n)}</g>`;

/* ---------- uložená data ---------- */
const DB = 'sichta.v1', den = (d = new Date()) => Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5);
const NOVY = () => ({nick: '', look: null, krok: 0, penize: 500, xp: 0, serie: 0, posl: 0, dnes: [0, 0], q: {}, vady: {}, mam: ['h0', 'h1', 'v0', 'n0', 'p0', 't0', 'a0'], veci: [], volby: {krytina: 0, fasada: 0, malba: 0}, zvuk: 1, duely: {}, v: 0, p: 0});
let D = NOVY();
try { D = Object.assign(D, JSON.parse(localStorage.getItem(DB)) || {}); } catch (e) {}
['t0', 'a0'].forEach(x => D.mam.includes(x) || D.mam.push(x));     // starší uložené hry telefony a auta neznaly
if (D.look) D.look = Object.assign({telefon: 't0', auto: 'a0'}, D.look);
const uloz = () => { try { localStorage.setItem(DB, JSON.stringify(D)); } catch (e) {} };
const uroven = () => Math.floor(Math.sqrt(D.xp / 60)) + 1, hodnost = () => HOD[Math.min(HOD.length - 1, Math.floor((uroven() - 1) / 3))];
const efekt = k => ['helma', 'vrch', 'nastroj', 'zvire', 'telefon', 'auto'].reduce((a, t) => a + ((VEC(D.look[t]) || {})[k] || 0), 0);
const pocVad = () => Object.keys(D.vady).length;

/* ---------- zvuk, konfety, hlášky ---------- */
let AC;
function ton(f, kdy = 0, d = .12, typ = 'triangle', hl = .16) {
  if (!D.zvuk) return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + kdy;
    o.type = typ; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(hl, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); } catch (e) {}
}
const ZV = {ok: k => { const z = 440 * 2 ** (Math.min(k, 8) / 12); ton(z); ton(z * 1.5, .08, .2); }, ne: () => { ton(150, 0, .25, 'sawtooth', .1); ton(105, .1, .3, 'sawtooth', .1); }, vyhra: () => [523, 659, 784, 1047].forEach((f, i) => ton(f, i * .11, .3)), klik: () => ton(700, 0, .04, 'square', .04)};
const brnk = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
function konfety() { const k = document.createElement('div'); k.className = 'konf'; k.innerHTML = Array.from({length: 60}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#e9b93c', '#c4532a', '#6f8fa8', '#4f7d3a', '#cf6f8e'][i % 5]};animation-delay:${Math.random() * .7}s"></i>`).join(''); document.body.append(k); setTimeout(() => k.remove(), 2800); }
function toast(t) { $$('.toast').forEach(e => e.remove()); const e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 2600); }
function dialog(html, tl) { const e = document.createElement('div'); e.className = 'dlg'; e.innerHTML = `<div role="dialog" aria-modal="true">${html}${tl.map(([t, c], i) => `<button class="b ${c}" data-i="${i}">${t}</button>`).join('')}</div>`;
  document.body.append(e); $$('[data-i]', e).forEach(b => b.onclick = () => { e.remove(); const f = tl[b.dataset.i][2]; f && f(); }); $('[data-i]', e).focus(); }
let casovac = null; const stopCas = () => { clearInterval(casovac); casovac = null; };
const jeviste = html => { stopCas(); app.innerHTML = html; window.scrollTo(0, 0); };

/* ---------- výběr otázek (opakování s odstupem) ---------- */
const PODLE = Object.fromEntries(BANKA.map(q => [q.k, q]));
const ODSTUP = [0, 1, 3, 7, 21, 60];
const zam = a => Q.michej(a);
const delka = q => (q.q || '').length + (q.c || [...(q.m || []), ...(q.w || [])]).reduce((a, o) => a + o.length, 0);
const vyber = (f, n, lekce = 4) => vyberZ(BANKA.filter(q => q.f === f && !D.vady[q.k]), n, lekce);
function vyberZ(z, n, lekce) {
  const pool = zam(z), dnes = den();
  const nove = pool.filter(q => !D.q[q.k]).sort((a, b) => (delka(a) - delka(b)) * (4 - lekce) / 4 + (Math.random() - .5) * 160);
  const cas = pool.filter(q => D.q[q.k] && D.q[q.k][1] <= dnes), zbytek = pool.filter(q => D.q[q.k] && D.q[q.k][1] > dnes);
  const out = [...cas.slice(0, 3), ...nove]; let gen = 0;
  return [...out, ...cas.slice(3), ...zbytek].filter(q => !q.gen || gen++ < 1).slice(0, n);
}
function zapis(q, ok, opravuje) {
  const s = D.q[q.k] || [0, 0]; s[0] = ok ? Math.min(5, s[0] + 1) : 0; s[1] = den() + ODSTUP[s[0]];
  /* pro připravenost: v kolika různých dnech za sebou byla odpověď správně a kdy naposledy */
  if (!ok) s[2] = 0; else if (s[3] !== den()) { s[2] = (s[2] === undefined ? +(s[0] > 1) : s[2]) + 1; s[3] = den(); }
  D.q[q.k] = s;
  if (!ok) D.vady[q.k] = q.f; else if (opravuje) delete D.vady[q.k];
}
/* převod otázky z banky na úlohu: výběr, pravdivost výroku, číslo, více možností */
function uloha(q0, formy = true) {
  const q = rozbal(q0), t = Q.typ(q), u = {q, k: q0.k, t};
  if (t === 'c') { u.mz = Q.michej(q.c); if (formy && VYROKY[q.k] && Math.random() < .6) { u.t = 'tf'; u.pravda = Math.random() < .5; u.nab = u.pravda ? q.c[0] : pick(vyrokMoznosti(q).slice(1)); } }
  if (t === 'm') u.mz = Q.michej([...q.m, ...q.w]);
  return u;
}
/* přiřazování: čtyři obrázky ze stejné skupiny a jejich názvy */
function parova(f) {
  const sk = {}; BANKA.filter(q => q.f === f && q.pool && q.vp).forEach(q => (sk[q.q] = sk[q.q] || []).push(q));
  const g = Object.values(sk).filter(a => a.length >= 4); if (!g.length) return null;
  const p = pickN(pick(g), 4); return {t: 'par', k: p[0].k, q: {q: 'Přiřaď názvy k obrázkům', f, x: ''}, pary: p, mz: Q.michej(p)};
}
const kresba = q => q.vp && VI[q.vp[0]] ? VI[q.vp[0]](...q.vp.slice(1)) : '';
const obrazek = q => q.img ? `<div class="ob"><img src="${OBR + q.img}" alt="Obrázek k otázce">${q.kredit ? `<small>${esc(q.kredit)}</small>` : ''}</div>` : q.svg && BANKA_SVG[q.svg] ? `<div class="ob">${BANKA_SVG[q.svg]}</div>` : kresba(q) ? `<div class="ob">${kresba(q)}</div>` : '';

/* ---------- vykreslení a vyhodnocení jedné úlohy; hotovo(ok) se zavolá právě jednou ---------- */
let klavesy = null;     // na počítači jde číslo i výpočet psát z klávesnice
document.addEventListener('keydown', e => { if (klavesy && !e.ctrlKey && !e.metaKey && !e.altKey && !$('.dlg') && klavesy(e.key)) e.preventDefault(); });
const ZNAK = {'*': '×', '/': '÷', '-': '−', '.': ',', Backspace: '⌫', Enter: '=', Delete: 'C'};
function ukaz(box, u, hotovo, skrty) {
  const q = u.q; let konec = false, stisk = null, pis = null; window.SICHTA.u = u; klavesy = null;
  const hot = ok => { if (konec) return; konec = true; klavesy = null; box.classList.add('zam'); hotovo(ok); };
  box.classList.remove('zam');
  const hl = {c: '', m: q.any ? 'Vyber aspoň jednu správnou' : 'Vyber všechny správné', n: 'Zadej číslo', tf: '', par: 'Klepni na obrázek a potom na jeho název'}[u.t];
  const tl = (o, i) => `<button class="o" data-i="${i}">${o}</button>`;
  let telo = '';
  if (u.t === 'c') telo = `<div class="od">${u.mz.map(tl).join('')}</div>${skrty && skrty() && u.mz.length > 3 ? `<div class="nas"><button class="b w s" id="skrt">${ic('klic')} Škrtnout dvě (${skrty()}×)</button></div>` : ''}`;
  if (u.t === 'm') telo = `<div class="od">${u.mz.map(tl).join('')}</div><button class="b" id="kont" disabled>Zkontrolovat</button>`;
  if (u.t === 'tf') telo = `<div class="tvrz">${vyrok(q, u.nab)}</div><div class="od dva"><button class="o" data-v="1">Pravda</button><button class="o" data-v="0">Nepravda</button></div>`;
  if (u.t === 'n') telo = `<div class="dis"><span id="cis"></span><small>${q.u || ''}</small></div><div class="kl">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ',', 0, '⌫'].map(c => `<button class="o" data-c="${c}"${c === '⌫' ? ' aria-label="Smazat"' : ''}>${c}</button>`).join('')}</div><button class="b" id="kont" disabled>Zkontrolovat</button>`;
  if (u.t === 'par') telo = `<div class="par">${u.pary.map((p, i) => `<button class="o" data-a="${i}" aria-label="Obrázek ${i + 1}">${kresba(p)}</button>`).join('')}</div><div class="od">${u.mz.map((p, i) => `<button class="o" data-b="${i}">${p.c[0]}</button>`).join('')}</div>`;
  box.innerHTML = `${hl ? `<div class="typ">${hl}</div>` : ''}<h3>${u.t === 'tf' ? 'Je tento výrok pravdivý?' : q.q}</h3>${u.t === 'par' ? '' : obrazek(q)}${pocitaci(q) ? '<div class="nas"><button class="b w s" id="kalk" aria-expanded="false">Kalkulačka</button></div><div class="kalk" hidden></div>' : ''}${telo}`;
  const kb = $('#kalk', box); let zadej = null;
  if (kb) { const e = $('.kalk', box), prepni = () => { e.hidden = !e.hidden; kb.setAttribute('aria-expanded', !e.hidden); kb.textContent = e.hidden ? 'Kalkulačka' : 'Zavřít kalkulačku'; box.classList.toggle('sk-kl', !e.hidden && u.t === 'n'); e.hidden || e.scrollIntoView({block: 'nearest'}); ZV.klik(); };
    kb.onclick = prepni; stisk = kalkulacka(e, u.t === 'n' ? t => { zadej(t); prepni(); } : null); }
  const os = $$('.od .o', box);
  if (u.t === 'c') {
    os.forEach((b, i) => b.onclick = () => { const ok = u.mz[i] === q.c[0]; b.classList.add(ok ? 'ok' : 'ne'); if (!ok) os[u.mz.indexOf(q.c[0])].classList.add('ok'); hot(ok); });
    const s = $('#skrt', box); if (s) s.onclick = () => { skrty(1); zam(os.filter((b, i) => u.mz[i] !== q.c[0])).slice(0, 2).forEach(b => b.classList.add('pry')); s.parentNode.remove(); ZV.klik(); };
  }
  if (u.t === 'tf') os.forEach(b => b.onclick = () => { const ok = (b.dataset.v === '1') === u.pravda; b.classList.add(ok ? 'ok' : 'ne'); hot(ok); });
  if (u.t === 'm') {
    os.forEach(b => b.onclick = () => { b.classList.toggle('vy'); ZV.klik(); $('#kont', box).disabled = !$('.vy', box); });
    $('#kont', box).onclick = e => { const v = u.mz.filter((o, i) => os[i].classList.contains('vy')); os.forEach((b, i) => { const s = q.m.includes(u.mz[i]); if (s) b.classList.add('ok'); else if (b.classList.contains('vy')) b.classList.add('ne'); }); e.target.remove(); hot(Q.spravne(q, v)); };
  }
  if (u.t === 'n') {
    let v = ''; const c = $('#cis', box), k = $('#kont', box);
    $$('.kl .o', box).forEach(b => b.onclick = () => { const x = b.dataset.c; v = x === '⌫' ? v.slice(0, -1) : v.length < 8 && !(x === ',' && v.includes(',')) ? v + x : v; c.textContent = v; k.disabled = Q.num(v) === null; ZV.klik(); });
    pis = x => { const b = $$('.kl .o', box).find(b => b.dataset.c === x); if (b) b.click(); else if (x === '=' && !k.disabled) k.click(); else return false; return true; };
    zadej = t => { v = t.slice(0, 8); c.textContent = v; k.disabled = Q.num(v) === null; };
    k.onclick = () => { const ok = Q.spravne(q, v); $('.dis', box).classList.add(ok ? 'ok' : 'ne'); k.remove(); hot(ok); };
  }
  if (u.t === 'par') {
    let a = null, chyb = 0, zb = 4; const A = $$('[data-a]', box), B = $$('[data-b]', box);
    A.forEach((b, i) => b.onclick = () => { if (b.classList.contains('ok')) return; A.forEach(x => x.classList.remove('vy')); b.classList.add('vy'); a = i; ZV.klik(); });
    B.forEach((b, i) => b.onclick = () => { if (a === null || b.classList.contains('ok')) return;
      if (u.mz[i] === u.pary[a]) { A[a].classList.remove('vy'); A[a].classList.add('ok'); A[a].insertAdjacentHTML('beforeend', `<small>${u.mz[i].c[0]}</small>`); b.classList.add('ok', 'zt'); ZV.ok(4 - zb); a = null; if (!--zb) hot(chyb < 2); }
      else { chyb++; u.spatne = u.pary[a]; b.classList.add('ne', 'tres'); ZV.klik(); setTimeout(() => b.classList.remove('ne', 'tres'), 450); } });
  }
  if (stisk || pis) klavesy = k => { if (!box.isConnected) return false; const x = ZNAK[k] || k, e = $('.kalk', box);
    if (e && !e.hidden) { if (!/^[\d,()+×÷−=C⌫]$/.test(x)) return false; stisk(x); return true; } return !!pis && pis(x); };
  return {vyprsi: () => { if (u.t === 'c') os[u.mz.indexOf(q.c[0])].classList.add('ok'); hot(false); }};
}
const spravna = u => u.t === 'par' ? u.pary.map(p => p.c[0]).join(', ') : u.t === 'tf' ? vyrok(u.q, u.q.c[0]) : Q.text(u.q);

/* ---------- první spuštění a postava ---------- */
const nahodny = zakladniLook;
const editor = editorVzhledu;
function nastup() {
  if (!D.look) D.look = nahodny();
  const kresli = () => {
    const nick = $('#nick') ? $('#nick').value : D.nick;
    const y = window.scrollY;
    app.innerHTML = `<div class="sat"><h1 style="padding:0 16px 6px;text-align:center">Nastupuješ na šichtu</h1>${figura(D.look, 'rad')}</div>
    <main class="str"><p>Postav si dům od výkopu po kolaudaci. Každá správná odpověď je kus stavby a výplata na výbavu. Nejdřív ale: kdo to staví?</p>
    <label class="sk"><b>Přezdívka</b><input class="t" id="nick" maxlength="16" autocomplete="off" placeholder="třeba Betonář" value="${esc(nick)}"></label>
    <button class="b w" id="nah">Náhodná postava</button>${editor(D.look)}<button class="b" id="jdu">Jdu stavět</button></main>`;
    window.scrollTo(0, y);
    $$('[data-k]').forEach(b => b.onclick = () => { D.look[b.dataset.k] = +b.dataset.v; ZV.klik(); kresli(); });
    $('#nah').onclick = () => { D.look = nahodny(); ZV.klik(); kresli(); };
    $('#jdu').onclick = () => { D.nick = $('#nick').value.trim().slice(0, 16) || 'Betonář'; uloz(); if (cekaKod) prijmi(cekaKod); else stavba(); };
  };
  stopCas(); kresli(); window.scrollTo(0, 0);
}

/* ---------- domovské obrazovky ---------- */
let tab = 'stavba';
function ram(html) {
  const v = pocVad();
  jeviste(`<header class="top"><span title="Šichty v řadě">${ic('ohen')}${serie()}</span><span title="Výplata">${ic('mince')}${kc(D.penize)}</span><span class="hod" title="Hodnost"><u>${esc(hodnost())}</u> · ${uroven()}</span><button class="x" id="zv" aria-label="${D.zvuk ? 'Vypnout' : 'Zapnout'} zvuk">${ic(D.zvuk ? 'zvuk' : 'ticho')}</button></header>
  <main>${html}</main><nav class="nav">${[['stavba', 'dum', 'Stavba'], ['reklamace', 'klic', 'Reklamace'], ['postava', 'clovek', 'Výbava'], ['souboj', 'mec', 'Souboj']].map(([id, i, n]) => `<button data-t="${id}" class="${tab === id ? 'on' : ''}">${ic(i)}${n}${id === 'reklamace' && v ? `<i>${v}</i>` : ''}</button>`).join('')}</nav>`);
  $$('[data-t]').forEach(b => b.onclick = () => ({stavba, reklamace, postava: vybava, souboj})[b.dataset.t]());
  $$('.scena .jaf').forEach(g => { g.onclick = () => { sekce = 'vzhled'; vybava(); }; g.onkeydown = e => { if (e.key === 'Enter') g.onclick(); }; });
  $('#zv').onclick = () => { D.zvuk = D.zvuk ? 0 : 1; uloz(); $('#zv').innerHTML = ic(D.zvuk ? 'zvuk' : 'ticho'); };
}
const serie = () => D.posl >= den() - 1 ? D.serie : 0;
/* příjezd vlevo od domu, jen když hráč něčím jezdí: scéna se o něj rozšíří */
const maAuto = () => D.look.auto && D.look.auto !== 'a0';
const prijezd = krok => `<path d="M-112 -30H0V246H-112Z" fill="#c5d5cf"/><path d="M-112 246V196Q-60 166 0 188V246Z" fill="#b7c48e"/><path d="M-112 246V218Q-60 204 0 212V246Z" fill="#a3b374"/>${TPER.ink('M-116 196Q-60 166 0 188', 1.6)}${TPER.ink('M-116 218Q-60 204 0 212', 1.6)}<path d="M-112 246H0V316H-112Z" fill="#c0986c"/><path d="M-112 246H0V252H-112Z" fill="${krok >= 40 ? '#7f9a55' : '#a08f58'}"/>${TPER.ink('M-116 246H2', 2.4)}<g class="prij"><g transform="translate(-104 247) scale(.58)">${vozidlo(D.look.auto)}</g></g>`;
const dumSVG = (nal = '', krok = D.krok) => `<svg viewBox="${maAuto() ? '-112 -24 592' : '0 -24 480'} 334" role="img" aria-label="Tvůj dům, krok ${krok} ze 45">${dum(krok, D.volby, {veci: D.veci, vady: [...new Set(Object.values(D.vady))]})}${maAuto() ? prijezd(krok) : ''}<g class="jaf" role="button" tabindex="0" aria-label="Upravit postavu">${vnor(D.look, nal, 14, 188, 74)}<path d="M6 180h84v112H6z" fill="transparent"/></g></svg>`;
function stavba() {
  tab = 'stavba'; const f = Math.min(8, Math.floor(D.krok / 5)), v = pocVad(), dn = D.dnes[0] === den() ? D.dnes[1] : 0, stop = v >= LIMIT_VAD;
  const pp = pripr(BANKA), zk = pp.umi + pp.uci + pp.kol;
  ram(`<div class="scena">${dumSVG(D.krok >= 45 ? 'rad' : '')}</div><div class="bub${maAuto() ? ' au' : ''}"><q>${esc(hlaskaDne())}</q></div>
  <div class="pas"><h2>${D.krok >= 45 ? 'Zkolaudováno' : esc(FN(f))}</h2><small>${D.krok ? `Naposledy: ${KROKY[Math.floor((D.krok - 1) / 5)][(D.krok - 1) % 5].toLowerCase()}` : 'Pozemek je vytyčený, můžeš kopat'}</small><span class="m">${D.krok}/45</span></div>
  ${stop ? `<div class="stop"><h2>Dozor zastavil stavbu</h2><p>Máš ${v} otevřených reklamací. Dokud neklesnou pod ${LIMIT_VAD}, dál se nestaví.</p><button class="b r" id="opr">Opravit reklamace</button></div>` : ''}
  <div class="smena"><div><h3>Dnešní šichta</h3><span>${dn >= 3 ? `Splněno, ${kc(MZDA.den)} navíc máš připsáno` : `Dokonči dnes ještě ${3 - dn} ${dn === 2 ? 'lekci' : 'lekce'} a k výplatě dostaneš ${kc(MZDA.den)} navíc`}</span></div><div class="k" role="img" aria-label="Hotovo ${Math.min(dn, 3)} ze 3"><b style="width:${Math.min(dn, 3) / 3 * 100}%"></b></div></div>
  <button class="tren" id="tren"><b>Trénink podle předmětu</b><span>Tepelná technika, LCA, TZB a další, chyby na fotkách a výkresech i režim pro profíky</span>${ic('sip')}</button>
  <div class="dlazd"><button id="pri"><b>Připravenost na zkoušku</b><span>${zk < MALO ? 'Zatím málo odpovědí' : `Umíš ${pp.umi} z ${BANKA.length} otázek`}</span></button><button id="sbi"><b>Sbírka průšvihů</b><span>${D.pr.m.length} z ${PRUSVIHY.length} karet</span>${D.pr.nov.length ? `<i>${D.pr.nov.length}</i>` : ''}</button></div>
  <ol class="cesta">${[...FID.keys()].sort((a, b) => (D.krok >= a * 5 + 5) - (D.krok >= b * 5 + 5) || a - b).map(i => { const id = FID[i]; const od = i * 5, h = D.krok >= od + 5, te = i === f && !h, zam = i > f;
    return `${h && i === 0 ? '<li class="hot"><h2>Hotové fáze</h2></li>' : ''}<li><button class="hl ${zam ? 'z' : ''}" data-f="${i}" ${zam ? 'disabled' : ''}>${ic(h ? 'fajfka' : zam ? 'zamek' : 'helma', h ? '#4f7d3a' : '')}<b>${esc(FN(i))}</b><span>${h ? 'procvičit' : zam ? OBLUDY[id].n : `${D.krok - od} z 5`}</span></button>
    ${te ? `<div class="uzly">${[0, 1, 2, 3].map(n => { const s = D.krok - od; return `<button class="uz ${s > n ? 'ho' : s === n ? 'te' : ''}" style="--dx:${[0, 54, 0, -54][n]}px" data-l="${n}" ${s === n && !stop ? '' : 'disabled'}><i>${ic(s > n ? 'fajfka' : s === n ? 'helma' : 'zamek', s === n ? '#fff' : '')}</i>${KROKY[i][n]}</button>`; }).join('')}
      ${Vykresy.najdi(id) ? `<button class="uz ${(D.kontroly || {})[id] ? 'ho' : 'te'}" style="--dx:0px" id="kontr"><i>${ic('klic', (D.kontroly || {})[id] ? '' : '#fff')}</i>Kontrola stavby<small>Najdi 5 vad na výkresu</small></button>` : ''}
      <button class="uz boss te" style="--dx:0px" id="boss" ${stop ? 'disabled' : ''}><i><svg viewBox="0 0 160 160">${obluda(id)}</svg></i>${OBLUDY[id].n}${D.krok - od < 4 ? '<small>Umíš to? Přeskoč rovnou sem</small>' : ''}</button></div>` : ''}</li>`; }).join('')}</ol>`);
  $$('[data-l]').forEach(b => b.onclick = () => lekce(f, +b.dataset.l));
  $$('[data-f]').forEach(b => b.onclick = () => { const i = +b.dataset.f; if (D.krok >= i * 5 + 5) lekce(i, 4, true); });
  $('#tren').onclick = () => trenink(); $('#pri').onclick = () => pripravenost(); $('#sbi').onclick = sbirka;
  if ($('#kontr')) $('#kontr').onclick = () => kontrola(FID[f], stavba);
  if ($('#boss')) $('#boss').onclick = () => boss(f);
  if ($('#opr')) $('#opr').onclick = () => oprava();
}
function reklamace() {
  tab = 'reklamace'; const p = {}; Object.values(D.vady).forEach(f => p[f] = (p[f] || 0) + 1); const n = pocVad();
  ram(`<div class="scena">${dumSVG(n ? 'sad' : 'rad')}</div><div class="str"><h2>${n ? `Otevřené reklamace: ${n}` : 'Dům je bez vad'}</h2>
  <p>${n ? `Každá chybná odpověď nechá na domě vadu. Zmizí, až na stejnou otázku odpovíš správně. Oprava se platí dvojnásobně. Při ${LIMIT_VAD} vadách dozor stavbu zastaví.` : 'Každá chybná odpověď tu nechá vadu k opravě. Zatím není co opravovat.'}</p>
  ${n ? `<button class="b r" id="opr">Opravit ${Math.min(n, OT_LEKCE)} ${n === 1 ? 'vadu' : n < 5 ? 'vady' : 'vad'}</button><ul class="vys">${Object.entries(p).map(([f, c]) => `<li><em>${c}×</em>${esc(FN(FID.indexOf(f)))}</li>`).join('')}</ul>` : ''}</div>`);
  if (n) $('#opr').onclick = oprava;
}
let sekce = 'nastroj';
function vybava() {
  tab = 'postava'; const T = {vzhled: 'Vzhled', helma: 'Přilby', vrch: 'Oblečení', nastroj: 'Nářadí', zvire: 'Parťák', telefon: 'Telefony', auto: 'Auta', dum: 'Dům'};
  let h = '';
  if (sekce === 'vzhled') h = editor(D.look);
  else if (sekce === 'dum') h = Object.entries({krytina: 'Krytina', fasada: 'Fasáda', malba: 'Malba'}).map(([k, n]) => `<div class="sk"><b>${n}</b><div class="rad">${BARVY_DOMU[k].map((c, i) => `<button class="ba ${D.volby[k] === i ? 'on' : ''}" style="background:${c}" data-d="${k}" data-v="${i}" aria-label="${n} ${i + 1}"></button>`).join('')}</div></div>`).join('') +
    `<div class="obch">${DUM_VECI.map(v => { const m = D.veci.includes(v.id), z = D.krok < v.od; return `<button class="zb ${m ? 'on' : z || D.penize < v.cena ? 'ne' : ''}" data-vec="${v.id}"><b>${v.n}</b>${z ? `<em>Od kroku ${v.od}</em>` : ''}<span class="ce">${m ? 'Pořízeno' : ic('mince') + kc(v.cena)}</span></button>`; }).join('')}</div>`;
  else h = `<div class="obch">${VYBAVA.filter(v => v.t === sekce).map(v => { const m = D.mam.includes(v.id), on = D.look[sekce] === v.id; return `<button class="zb ${on ? 'on' : !m && D.penize < v.cena ? 'ne' : ''}" data-z="${v.id}">${sekce === 'auto' ? `<svg viewBox="-6 -148 184 154">${v.id === 'a0' ? `<g transform="translate(34 -140) scale(.64)">${postava(D.look)}</g>` : vozidlo(v.id, D.look)}</svg>` : `<svg viewBox="${{telefon: '76 50 76 54', helma: '34 -4 92 78', vrch: '24 60 104 80', nastroj: '-50 72 180 144', zvire: '92 152 76 64'}[sekce]}">${postava(Object.assign({}, D.look, {[sekce]: v.id}))}</svg>`}<b>${v.n}</b>${v.ef ? `<em>${v.ef}</em>` : ''}<span class="ce">${on ? 'Aktuální' : m ? v.id === 'h0' ? 'Sundat přilbu' : v.id === 'p0' || v.id === 't0' ? 'Nechat doma' : v.id === 'a0' ? 'Chodit pěšky' : {helma: 'Nasadit', vrch: 'Obléct si', nastroj: 'Vzít do ruky', zvire: 'Vzít s sebou', telefon: 'Vzít do ruky', auto: 'Jezdit tímhle'}[sekce] : ic('mince') + kc(v.cena)}</span></button>`; }).join('')}</div>`;
  const y = $('.obch,.sk') ? window.scrollY : 0;
  ram(`${sekce === 'dum' ? `<div class="scena">${dumSVG()}</div>` : `<div class="sat ${sekce === 'vzhled' ? 'drzi' : ''}" id="fig">${sekce === 'auto' && maAuto() ? `<svg viewBox="0 0 330 226" aria-hidden="true">${vnor(D.look, '', 0, 6, 212)}<g transform="translate(140 212)">${vozidlo(D.look.auto)}</g></svg>` : figura(D.look, '')}</div>`}<div class="str"><div><h2>${esc(D.nick)}</h2><span>${hodnost()}, úroveň ${uroven()}. Další za ${60 * uroven() ** 2 - D.xp} bodů.</span></div>
  <div class="sk"><div class="rad">${Object.entries(T).map(([k, n]) => `<button class="ci ${sekce === k ? 'on' : ''}" data-s="${k}">${n}</button>`).join('')}</div></div>${h}
  <details class="cenik"><summary>Jak se tu vydělává</summary><ul><li>Správná odpověď: ${kc(MZDA.odpoved)}, od třetí v řadě o polovinu víc, od páté dvojnásobek</li><li>Dokončená lekce: ${kc(MZDA.lekce)}, bez jediné chyby ještě ${kc(MZDA.cista)}</li><li>Tři dokončené lekce za den: ${kc(MZDA.den)} navíc</li><li>Oprava reklamace platí dvojnásobek, procvičování hotové fáze polovinu</li><li>Režim Jsem profík: výplata a půl</li><li>Telefon přidává čas a body, auto peníze za lekci. Ve vyřazovačce a v soubojích hrají všichni se stejným časem.</li></ul></details></div>`);
  window.scrollTo(0, y);
  if ($('#fig')) $('#fig').onclick = () => { sekce = 'vzhled'; vybava(); };
  $$('[data-s]').forEach(b => b.onclick = () => { sekce = b.dataset.s; vybava(); });
  $$('[data-k]').forEach(b => b.onclick = () => { D.look[b.dataset.k] = +b.dataset.v; uloz(); ZV.klik(); vybava(); });
  $$('[data-d]').forEach(b => b.onclick = () => { D.volby[b.dataset.d] = +b.dataset.v; uloz(); ZV.klik(); vybava(); });
  const kup = (v, seznam, pak) => { if (!seznam.includes(v.id)) { if (D.penize < v.cena) return toast(`Chybí ti ${kc(v.cena - D.penize)}. Tři lekce za den vynesou i s denní odměnou kolem 3 000 Kč.`); D.penize -= v.cena; seznam.push(v.id); ZV.vyhra(); } pak && pak(); uloz(); vybava(); };
  $$('[data-z]').forEach(b => b.onclick = () => { const v = VEC(b.dataset.z); kup(v, D.mam, () => D.look[v.t] = v.id); });
  $$('[data-vec]').forEach(b => b.onclick = () => { const v = DUM_VECI.find(x => x.id === b.dataset.vec); if (D.krok < v.od) return toast(`Na tohle je dům připravený od kroku ${v.od}.`); kup(v, D.veci); });
}

/* ---------- společný průběh lekce, opravy a boje ---------- */
const CHVALA = ['Čistá práce', 'Sedí na milimetr', 'Jako podle vodováhy', 'Mistr kývá hlavou', 'Tohle by prošlo'], HANA = ['Tohle by neprošlo', 'Mistr kroutí hlavou', 'To se bude předělávat', 'Nová reklamace'];
/* započítá dokončenou lekci do dne a řady; true = právě se splnila dnešní šichta */
function zapoctiDen() { const d = den(); if (D.posl !== d) { D.serie = D.posl === d - 1 ? D.serie + 1 : 1; D.posl = d; } if (D.dnes[0] !== d) D.dnes = [d, 0]; return ++D.dnes[1] === 3; }
/* krat = násobek výplaty, uzavira = správná odpověď zavře i starou reklamaci, cas = sekundy nebo funkce úlohy */
function prubeh({sada, zivoty, cas, scena, krat = 1, uzavira, bossHP, zpet = stavba, hotovo}) {
  let i = 0, kombo = 0, spatne = 0, nejK = 0, dobre = 0, chyb = 0, chybPrvni = 0, zaklad = 0, rada = 0, hp = bossHP, stit = efekt('stit'), skrt = efekt('skrt'); const celkem = sada.length, zmax = zivoty;
  jeviste(`<div class="hra"><div class="hud"><button class="zav" aria-label="Ukončit">${ic('kriz', '#1d1a18')}</button><div class="pr"><i style="width:0"></i></div><div class="ziv"></div></div>${cas ? '<div class="hud cas" style="padding-top:0"><div class="pr" style="height:8px"><i style="width:100%"></i></div></div>' : ''}<div class="jev"></div><div class="ot"></div></div>`);
  const jev = $('.jev'), ot = $('.ot');
  const kr = (nal, st) => { jev.innerHTML = scena({nal, st, dobre, celkem, hp, hpm: bossHP}) + (kombo > 1 ? `<div class="kb">${kombo}× za sebou</div>` : ''); $('.ziv').innerHTML = Array.from({length: zmax}, (_, j) => `<span class="${j < zivoty ? '' : 'off'}">${ic('helma')}</span>`).join(''); $('.pr i').style.width = 100 * (bossHP ? 1 - hp / bossHP : dobre / celkem) + '%'; };
  $('.zav').onclick = () => dialog('<h2>Odejít ze šichty?</h2><p>Rozdělaná práce se nezapočítá.</p>', [['Zůstat', ''], ['Odejít', 'w', () => { uloz(); zpet(); }]]);
  function dalsi() {
    const u = sada[i]; if (!u) return konec(true);
    kr('', ''); window.scrollTo(0, 0); const lim = cas ? (typeof cas === 'function' ? cas(u) : cas) + efekt('cas') : 0; let zb = lim;
    const r = ukaz(ot, u, ok => {
      stopCas(); let hlaska = pick(ok ? CHVALA : HANA), pozn = '';
      const vsechny = u.t === 'par' ? u.pary : [PODLE[u.k]]; if (!u.znovu || !ok) vsechny.forEach(q => zapis(q, ok || u.t === 'par' && q !== u.spatne, uzavira));
      let st;
      if (ok) { kombo++; nejK = Math.max(nejK, kombo); dobre++; { const m = MZDA.odpoved * krat; zaklad += m; rada += m * (kombo >= 5 ? 1 : kombo >= 3 ? .5 : 0); } D.xp += Math.round(10 * (1 + efekt('body'))); ZV.ok(kombo); brnk(20); spatne = 0; if (!u.znovu) D.pr.n++;
        if (bossHP) { const z = kombo >= (efekt('krit') || 3) ? 2 : 1; hp = Math.max(0, hp - z); st = 'uder'; if (z > 1) hlaska = 'Dvojitý zásah'; } else st = 'pada'; }
      else { kombo = 0; spatne++; chyb++; if (!u.znovu) chybPrvni++; st = 'tres'; ZV.ne(); brnk([60, 40, 60]); if (stit > 0) { stit--; pozn = 'Parťák tě podržel, o život nepřicházíš.'; } else zivoty--; if (zivoty > 0) sada.push(Object.assign({}, u, {znovu: 1}, u.mz ? {mz: Q.michej(u.mz)} : {})); }
      kr(ok ? 'rad' : 'sad', st); uloz();
      const l = document.createElement('div'); l.className = `list ${ok ? 'ok' : 'ne'}`; l.setAttribute('role', 'status');
      l.innerHTML = `<h2>${hlaska}</h2>${pozn ? `<b>${pozn}</b>` : ''}${ok && !(u.t === 'tf' && !u.pravda) ? '' : `<b>Správně: ${spravna(u)}</b>`}${mistr(ok, kombo, spatne, u.znovu)}${u.q.x ? `<p>${u.q.x}</p>` : ''}<button class="b ${ok ? 'g' : 'r'}">Pokračovat</button>`;
      ot.after(l); const b = $('.b', l); b.focus({preventScroll: true});
      b.onclick = () => { l.remove(); i++; if (zivoty <= 0) konec(false); else if (bossHP && hp <= 0) konec(true); else dalsi(); };
    }, k => k ? skrt-- : skrt);
    if (lim) { const t0 = Date.now(), p = $('.cas i'); p.style.width = '100%'; casovac = setInterval(() => { zb = lim - (Date.now() - t0) / 1000; p.style.width = Math.max(0, zb / lim * 100) + '%'; if (zb <= 0) { stopCas(); r.vyprsi(); } }, 100); }
  }
  function konec(ok) {
    stopCas(); const c = Math.min(krat, 1.5), radky = [[`Správné odpovědi: ${dobre}`, zaklad]], plus = (n, v) => { v = Math.round(v); if (v) radky.push([n, v]); }, soucet = () => radky.reduce((a, x) => a + x[1], 0);
    plus('Příplatek za správné v řadě', rada); if (ok) { plus('Dokončeno', MZDA.lekce * c); if (!chyb) plus('Bez jediné chyby', MZDA.cista * c); }
    if (efekt('mzda')) plus(`Oblečení: +${Math.round(efekt('mzda') * 100)} %`, soucet() * efekt('mzda')); if (ok) plus('Příplatek na dopravu', efekt('cesta')); if (!ok) plus('Nedokončeno: polovina', -soucet() / 2);
    if (ok && zapoctiDen()) plus('Dnešní šichta splněna', MZDA.den);
    const mzda = soucet(); D.penize += mzda;
    hotovo({ok, mzda, chyb, chybPrvni, nejK, dobre, radky, karty: noveKarty(sada[0] && sada[0].q.f)}); uloz();
  }
  dalsi();
}
const cisla = r => `<div class="cis"><div><b>${kc(r.mzda)}</b>výplata</div><div><b>${r.nejK}×</b>nejdelší řada</div><div><b>${r.chyb}</b>${r.chyb === 1 ? 'chyba' : r.chyb && r.chyb < 5 ? 'chyby' : 'chyb'}</div></div><ul class="vyp">${r.radky.map(([n, v]) => `<li><span>${n}</span><b>${v < 0 ? '−' : ''}${kc(Math.abs(v))}</b></li>`).join('')}</ul>${(r.karty || []).map(k => `<button class="nk" data-karta="${k.id}"><svg viewBox="0 0 160 90" aria-hidden="true">${k.o()}</svg><span>Nová karta ve sbírce průšvihů</span><b>${esc(k.n)}</b></button>`).join('')}`;
/* postup lekcí: postava jde nebo jede po čáře k praporku */
const trasa = l => ({nal, st, dobre, celkem}) => { const jede = l.auto && l.auto !== 'a0', A = jede ? 66 : 44, B = jede ? 300 : 346, P = 346, kr = (B - A) / celkem, x = A + kr * dobre;
  return `<svg viewBox="0 0 400 112"><path d="M0 97h400v15H0z" fill="#c0986c"/>${TPER.ink('M-6 97C100 95 300 99 406 97', 2.6)}<path d="M${A} 101H${B}" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>${dobre ? `<path d="M${A} 101H${x}" stroke="#e9b93c" stroke-width="7" stroke-linecap="round"/>` : ''}
  <path d="M${P + 12} 100V34" stroke="#1d1a18" stroke-width="4" stroke-linecap="round"/>${TPER.sh(`M${P + 13} 35L${P + 44} 46L${P + 13} 57Z`, '#d9693a', 2.4)}<g class="${st === 'pada' ? 'jde' : st === 'tres' ? 'tres' : ''}" style="--o:${-kr}px">${jede ? `<g transform="translate(${x - 58} 101) scale(.68)">${vozidlo(l.auto, l, nal)}</g>` : vnor(l, nal, x - 34, 4, 95)}</g></svg>`; };
function smes(f, n, lekceN) { const s = vyber(FID[f], n, lekceN).map(q => uloha(q)); const p = lekceN % 2 ? parova(FID[f]) : null; if (p) s.splice(3, 1, p); return s; }

function lekce(f, n, cvic) {
  prubeh({krat: cvic ? .5 : 1, sada: smes(f, OT_LEKCE, cvic ? 3 : n), zivoty: 3 + efekt('zivot'), scena: trasa(D.look), hotovo: r => {
    const postup = r.ok && !cvic; if (postup) D.krok = Math.max(D.krok, f * 5 + n + 1);
    if (r.ok) { ZV.vyhra(); konfety(); }
    jeviste(`<main class="kon">${postup ? `<h1>Hotovo: ${KROKY[f][n].toLowerCase()}</h1><div class="scena">${dumSVG('rad')}</div>` : `<h1>${r.ok ? 'Procvičeno' : 'Konec šichty'}</h1><div class="post">${figura(D.look, r.ok ? 'rad' : 'sad')}</div>${r.ok ? '' : '<p>Došly ti životy. Chyby čekají v reklamacích.</p>'}`}${cisla(r)}<button class="b" id="ok">${r.ok ? 'Zpět na stavbu' : 'Zkusit znovu'}</button>${r.ok ? '' : '<button class="b w" id="dom">Zpět na stavbu</button>'}</main>`);
    $('#ok').onclick = () => r.ok || pocVad() >= LIMIT_VAD ? stavba() : lekce(f, n, cvic); if ($('#dom')) $('#dom').onclick = stavba;
  }});
}
function oprava() {
  const ks = zam(Object.keys(D.vady).filter(k => PODLE[k])).slice(0, OT_LEKCE); Object.keys(D.vady).forEach(k => PODLE[k] || delete D.vady[k]);
  const pred = pocVad(); if (!ks.length) return reklamace();
  prubeh({sada: ks.map(k => uloha(PODLE[k], false)), zivoty: 3 + efekt('zivot'), krat: 2, uzavira: true, scena: trasa(D.look), hotovo: r => {
    const op = pred - pocVad(); if (r.ok) { ZV.vyhra(); konfety(); }
    jeviste(`<main class="kon"><h1>${op ? `Opraveno: ${op}` : 'Zatím bez opravy'}</h1><div class="scena">${dumSVG(op ? 'rad' : 'sad')}</div>${cisla(r)}<p>${pocVad() ? `Zbývá otevřených reklamací: ${pocVad()}.` : 'Dům je zase bez vad.'}</p><button class="b" id="ok">Zpět na stavbu</button></main>`); $('#ok').onclick = stavba;
  }});
}
/* ---------- trénink podle předmětu a režim pro profíky: přístupné od začátku, dům se tím nestaví ---------- */
const PREDMETY = PREDNASKY.map(([n, p]) => ({n: n === 'Klíč testu a poznávačky' ? 'Šrafy, výpočty a klíč testu' : n, p, ids: new Set(p.map(x => x[0]))}));
const zPredmetu = i => BANKA.filter(q => PREDMETY[i].ids.has(prednaskaZ(q.k))), zPrednasky = id => BANKA.filter(q => prednaskaZ(q.k) === id);
const umi = a => a.filter(q => D.q[q.k] && D.q[q.k][0] > 0).length;
const radek = (n, a, data) => `<button class="tr" ${data}><b>${esc(n)}</b><span>${umi(a)} z ${a.length}</span><i><u style="width:${umi(a) / a.length * 100}%"></u></i></button>`;
function trenink(otevri) {
  tab = 'stavba'; const P = PREDMETY[otevri];
  ram(P ? `<div class="str"><button class="b w s" id="zp">Zpět na předměty</button><h2>${esc(P.n)}</h2><button class="b" id="mix">Trénovat celý předmět</button>${P.p.length > 1 ? `<h3>Nebo jen jedno téma</h3><div class="trl">${P.p.map(([id, n]) => { const a = zPrednasky(id); return a.length ? radek(n, a, `data-tema="${id}"`) : ''; }).join('')}</div>` : ''}</div>`
    : `<div class="str"><button class="b w s" id="zp">Zpět na stavbu</button>${chybyZPrednasky().length ? `<div class="prof"><h2>Chyby z přednášky</h2><p>Otázky z vyřazovačky, které ti nevyšly: ${chybyZPrednasky().length}. Když je teď dáš, zmizí odsud.</p><button class="b" id="chp">Procvičit</button></div>` : ''}<div class="prof"><h2>Jsem profík</h2><p>${OT_PROFI} těžších otázek ze všech předmětů, na čas a za výplatu a půl.${D.profi ? ` Tvůj rekord: ${D.profi} z ${OT_PROFI} napoprvé.` : ''}</p><button class="b r" id="profi">Dej mi to těžší</button></div>
      <h2>Trénink podle předmětu</h2><p>Všechno je otevřené od začátku. Lekce se počítá do dnešní šichty a platí se jako na stavbě, jen dům při ní neroste.</p><div class="trl">${PREDMETY.map((x, i) => radek(x.n, zPredmetu(i), `data-pr="${i}"`)).join('')}</div>${fotkyTr()}${kontrolyTr()}</div>`);
  if ($('#fot')) $('#fot').onclick = () => fotky();
  $$('[data-kon]').forEach(b => b.onclick = () => kontrola(b.dataset.kon, () => trenink()));
  $('#zp').onclick = () => P ? trenink() : stavba();
  $$('[data-pr]').forEach(b => b.onclick = () => trenink(+b.dataset.pr)); $$('[data-tema]').forEach(b => b.onclick = () => treninkLekce(otevri, b.dataset.tema));
  if ($('#chp')) $('#chp').onclick = zPrednaskyLekce;
  if ($('#mix')) $('#mix').onclick = () => treninkLekce(otevri); if ($('#profi')) $('#profi').onclick = profi;
}
const konecTreninku = (r, nadpis, znovu, zpet, navic = '') => {
  if (r.ok) { ZV.vyhra(); konfety(); }
  jeviste(`<main class="kon"><h1>${r.ok ? nadpis : 'Konec tréninku'}</h1><div class="post">${figura(D.look, r.ok ? 'rad' : 'sad')}</div>${r.ok ? '' : '<p>Došly ti životy. Chyby čekají v reklamacích.</p>'}${navic}${cisla(r)}<button class="b" id="ok">Ještě jednou</button><button class="b w" id="dom">Zpět</button></main>`);
  $('#ok').onclick = znovu; $('#dom').onclick = zpet; };
function treninkLekce(i, id, zpet = () => trenink(i)) {
  const tema = id === undefined ? zPredmetu(i) : zPrednasky(id); let s = vyberZ(tema, OT_LEKCE, 3);
  if (s.length < OT_LEKCE) s = s.concat(vyberZ(zPredmetu(i).filter(q => !tema.includes(q)), OT_LEKCE - s.length, 3));     // krátké téma doplní zbytek předmětu
  prubeh({sada: s.map(q => uloha(q)), zivoty: 3 + efekt('zivot'), uzavira: true, scena: trasa(D.look), zpet, hotovo: r => konecTreninku(r, 'Natrénováno', () => treninkLekce(i, id, zpet), zpet)});
}
/* ---------- hláška dne u postavy a komentáře mistra ---------- */
function hlaskaDne() {
  const d = den(), v = pocVad(), dt = new Date().getDay(), z = a => a[d % a.length];
  if (D.posl && d - D.posl > 3) return z(HLASKY.navrat);
  if (v >= 5 && d % 2) return HLASKY.vady[(d >> 1) % HLASKY.vady.length];
  if (D.krok >= 45 && d % 3 === 0) return HLASKY.hotovo[d / 3 % HLASKY.hotovo.length];
  const t = Math.floor((d + 3) / 7); if (t % 2 && dt === 1) return HLASKY.pondeli[(t >> 1) % 2]; if (t % 2 && dt === 5) return HLASKY.patek[(t >> 1) % 2];
  return z(HLASKY.denni);
}
let mistrBylo = '';
function mistr(ok, kombo, spatne, znovu) {
  const sk = !ok ? (spatne > 1 ? 'chyba2' : 'chyba') : znovu ? 'znovu' : {3: 'rada3', 5: 'rada5', 8: 'rada8'}[kombo]; if (!sk) return '';
  const a = HLASKY[sk].filter(x => x !== mistrBylo); mistrBylo = pick(a.length ? a : HLASKY[sk]);
  return `<div class="mis"><svg viewBox="22 -16 116 128" aria-hidden="true">${postava(MISTR, ok ? 'rad' : 'sad')}</svg><q>${esc(mistrBylo)}</q></div>`;
}
/* ---------- připravenost na zkoušku: umíš = správně aspoň ve dvou různých dnech a naposledy bez chyby ---------- */
const MALO = 30, MALO_PR = 8;
const stavQ = q => { const s = D.q[q.k]; return !s ? 'nic' : !s[0] ? 'kol' : (s[2] === undefined ? +(s[0] > 1) : s[2]) > 1 ? 'umi' : 'uci'; };
function pripr(a) { const o = {umi: 0, uci: 0, kol: 0, nic: 0, vse: a.length}; a.forEach(q => o[stavQ(q)]++); o.zk = o.vse - o.nic; o.sk = o.zk ? (o.umi + o.uci * .6) / o.zk : 1; return o; }
const pruh = p => `<i class="pru">${['umi', 'uci', 'kol'].map(k => `<u class="${k}" style="width:${p[k] / p.vse * 100}%"></u>`).join('')}</i>`;
/* nejslabší téma: z těch, kde už hráč něco zkusil a kde mu něco nejde */
function nejslabsi(i) {
  const t = PREDMETY.flatMap((P, j) => i === undefined || i === j ? P.p.map(([id, n]) => ({j, id, n: id ? n : P.n, p: pripr(zPrednasky(id))})) : []).filter(t => t.p.kol && t.p.zk > 1);
  return t.sort((a, b) => a.p.sk - b.p.sk || b.p.kol - a.p.kol)[0];
}
function pripravenost(i) {
  tab = 'stavba'; const P = PREDMETY[i], c = pripr(P ? zPredmetu(i) : BANKA), sl = nejslabsi(i), malo = c.zk < (P ? MALO_PR : MALO), dnes = BANKA.filter(q => D.q[q.k] && D.q[q.k][0] && D.q[q.k][1] <= den() && (!P || P.ids.has(prednaskaZ(q.k)))).length;
  const rad = (n, a, data) => { const p = pripr(a); return `<button class="tr" ${data}><b>${esc(n)}</b><span>${p.zk ? `umíš ${p.umi} z ${p.vse}` : 'ještě nic'}</span>${pruh(p)}${p.kol ? `<em>Kolísá: ${p.kol}</em>` : ''}</button>`; };
  ram(`<div class="str"><button class="b w s" id="zp">${P ? 'Všechny předměty' : 'Zpět na stavbu'}</button><h2>${P ? esc(P.n) : 'Připravenost na zkoušku'}</h2>
  ${malo ? `<div class="prip"><b class="vel">Zatím málo odpovědí</b><p>Máš za sebou ${c.zk} z ${c.vse} otázek${P ? ' tohohle předmětu' : ''}. Až jich bude aspoň ${P ? MALO_PR : MALO}, dá se říct, jak na tom jsi.</p></div>` : `<div class="prip"><b class="vel">Umíš ${c.umi} z ${c.vse}</b>${pruh(c)}<p>${sl ? `Nejslabší je zatím <b>${esc(sl.n)}</b>.` : 'Žádné téma teď nekolísá. Pokračuj v tom, co ještě neznáš.'}${dnes ? ` Dnes je dobré zopakovat ${dnes} ${dnes === 1 ? 'otázku' : dnes < 5 ? 'otázky' : 'otázek'}.` : ''}</p></div>`}
  <ul class="leg"><li class="umi"><b>${c.umi}</b>umíš<small>správně aspoň ve dvou různých dnech</small></li><li class="uci"><b>${c.uci}</b>učíš se<small>zatím správně jen v jednom dni</small></li><li class="kol"><b>${c.kol}</b>kolísá<small>naposledy špatně</small></li><li class="nic"><b>${c.nic}</b>nezkoušeno<small>čeká na tebe</small></li></ul>
  ${sl ? `<button class="b" id="sla">Procvičit: ${esc(sl.n)}</button>` : `<button class="b" id="mix">${P ? 'Procvičit celý předmět' : 'Vybrat, co trénovat'}</button>`}
  <h3>${P ? 'Podle tématu' : 'Podle předmětu'}</h3><p>${P ? 'Klepnutím téma rovnou procvičíš.' : 'Klepnutím otevřeš jednotlivá témata.'}</p>
  <div class="trl">${P ? P.p.map(([id, n]) => { const a = zPrednasky(id); return a.length ? rad(n, a, `data-tema="${id}"`) : ''; }).join('') : PREDMETY.map((x, j) => rad(x.n, zPredmetu(j), `data-pr="${j}"`)).join('')}</div></div>`);
  const zpet = () => pripravenost(i);
  $('#zp').onclick = () => P ? pripravenost() : stavba(); if ($('#sla')) $('#sla').onclick = () => treninkLekce(sl.j, sl.id, zpet); if ($('#mix')) $('#mix').onclick = () => P ? treninkLekce(i, undefined, zpet) : trenink();
  $$('[data-pr]').forEach(b => b.onclick = () => pripravenost(+b.dataset.pr)); $$('[data-tema]').forEach(b => b.onclick = () => treninkLekce(i, b.dataset.tema, zpet));
}
/* ---------- sbírka průšvihů: za každých deset správných odpovědí jedna karta, přednostně z fáze, která se právě hrála ---------- */
const NA_KARTU = 10;
function noveKarty(f) {
  const out = []; while (D.pr.m.length < Math.min(PRUSVIHY.length, Math.floor(D.pr.n / NA_KARTU))) { const z = PRUSVIHY.filter(k => !D.pr.m.includes(k.id)), k = z.find(k => k.f === f) || z[0]; D.pr.m.push(k.id); D.pr.nov.push(k.id); out.push(k); } return out;
}
if (!D.pr) { D.pr = {n: Object.values(D.q).filter(s => s[0] > 0).length, m: [], nov: []}; noveKarty(); }     // kdo už hrál, dostane karty za dosavadní správné odpovědi
const odkaz = z => z ? `<a href="${esc(z[1])}" target="_blank" rel="noopener">${esc(z[0])}</a>` : '';
function karta(id) {
  const k = PRUSVIHY.find(x => x.id === id); if (!k || !D.pr.m.includes(id)) return; const byla = D.pr.nov.includes(id); D.pr.nov = D.pr.nov.filter(x => x !== id); uloz();
  dialog(`<div class="kar"><svg viewBox="0 0 160 90" aria-hidden="true">${k.o()}</svg><h2>${esc(k.n)}</h2><small>${esc(k.kde)}</small><h3>Co se stalo</h3><p>${esc(k.co)}</p><h3>Proč</h3><p>${esc(k.proc)}</p>${k.cena ? `<h3>Kolik to stálo</h3><p>${esc(k.cena)}</p>` : ''}<h3>Co si z toho vzít</h3><p>${esc(k.pou)}</p><small>Zdroj: ${odkaz(k.z)}${k.z2 ? ', ' + odkaz(k.z2) : ''}</small></div>`, [['Zavřít', '', () => byla && $('.karty') && sbirka()]]);
  $('.dlg>div').scrollTop = 0;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-karta]'); if (b) karta(b.dataset.karta); });
function sbirka() {
  tab = 'stavba'; const m = D.pr.m, zb = NA_KARTU - D.pr.n % NA_KARTU, y = $('.karty') ? window.scrollY : 0;
  ram(`<div class="str"><button class="b w s" id="zp">Zpět na stavbu</button><h2>Sbírka průšvihů</h2><p>Skutečné stavby, na kterých se něco nepovedlo. Za každých ${NA_KARTU} správných odpovědí se odemkne další karta.</p>
  <p><b>${m.length} z ${PRUSVIHY.length}</b>${m.length < PRUSVIHY.length ? `, další za ${zb} ${zb === 1 ? 'správnou odpověď' : zb < 5 ? 'správné odpovědi' : 'správných odpovědí'}` : ', máš je všechny'}</p>
  <div class="karty">${PRUSVIHY.map(k => m.includes(k.id) ? `<button class="ka" data-karta="${k.id}"><svg viewBox="0 0 160 90" aria-hidden="true">${k.o()}</svg><b>${esc(k.n)}</b><small>${esc(k.kde)}</small>${D.pr.nov.includes(k.id) ? '<i>nová</i>' : ''}</button>` : `<div class="ka zak"><span>${ic('zamek')}</span><b>Zamčeno</b><small>${esc(FN(FID.indexOf(k.f)))}</small></div>`).join('')}</div></div>`);
  $('#zp').onclick = stavba; if (y) window.scrollTo(0, y);
}
/* ---------- kontrola stavby: výkres s pěti vadami na konci fáze i v tréninku ---------- */
const KONTROLA = {nalez: 100, duvod: 50, vedle: 50, napoveda: 50};
function kontrola(id, zpet) {
  const NAP = `Napovědět za ${kc(KONTROLA.napoveda)}`, M = Vykresy.najdi(id), V = M.vady, nal = [], proc = [], poprve = !(D.kontroly || {})[id]; let vedle = 0, napov = 0, svit = '', rada = null;
  jeviste(`<main class="kontr"><div class="hla"><button class="zav" aria-label="Ukončit">${ic('kriz', '#1d1a18')}</button><h2>Kontrola: ${esc(M.nazev)}</h2></div><p>Než přijde dozor, najdi na výkresu ${V.length} vad a klepni na ně. Za vadu dostaneš ${kc(KONTROLA.nalez)}, ${V[0].volby ? `za správný důvod ${kc(KONTROLA.duvod)}, ` : ''}klepnutí vedle stojí ${kc(KONTROLA.vedle)}.</p>
  <div class="stv"><span id="nal"></span><span id="ved"></span></div><p id="radi" role="status"></p><div class="vykb"></div><button class="b w" id="nap">${NAP}</button><button class="b w" id="vzd">Ukázat zbytek a skončit</button></main>`);
  const znac = Vykresy.platno($('.vykb'), id, klep), stav = () => { $('#nal').textContent = `Nalezeno ${nal.length} z ${V.length}`; $('#ved').textContent = vedle ? `Vedle ${vedle}×` : ''; znac(Vykresy.zony(id, nal) + svit); };
  function klep(x, y) {
    if ($('.list')) return; const v = Vykresy.vada(id, x, y, [], nal); if (nal.includes(v)) return;
    if (v === -1) { vedle++; ZV.ne(); brnk([40, 30, 40]); stav(); return toast('Tady žádná z pěti vad není.'); }
    if (rada && rada.v === v) { rada = null; svit = ''; $('#nap').textContent = NAP; $('#radi').textContent = ''; }
    nal.push(v); ZV.ok(nal.length); brnk(20); stav();
    const l = document.createElement('div'), vada = V[v]; l.className = 'list ok'; l.setAttribute('role', 'status'); $('.kontr').after(l);
    const vysvetli = (nadpis, ok) => {
      l.className = 'list ' + (ok ? 'ok' : 'ne'); l.innerHTML = `<h2>${nadpis}</h2>${vada.duvod ? `<p>${esc(vada.duvod)}</p>` : ''}<p><b>Oprava:</b> ${esc(vada.oprava)}</p><button class="b ${ok ? 'g' : 'r'}">${nal.length === V.length ? 'Dokončit' : 'Hledat dál'}</button>`;
      const b = $('.b', l); b.focus({preventScroll: true}); b.onclick = () => { l.remove(); if (nal.length === V.length) konec(); };
    };
    if (!vada.volby) return vysvetli(esc(vada.nazev), true);
    /* nejdřív důvod: název vady se ukáže až po odpovědi, aby nenapovídal */
    const mz = Q.michej(vada.volby); l.innerHTML = `<h2>Trefa! Proč je to špatně?</h2><div class="od">${mz.map(o => `<button class="o">${esc(o)}</button>`).join('')}</div>`;
    $$('.o', l).forEach((b, i) => b.onclick = () => { const ok = mz[i] === vada.volby[0]; proc.push(ok); if (ok) ZV.ok(nal.length); else { ZV.ne(); brnk([40, 30, 40]); } vysvetli(`${ok ? 'Přesně tak' : 'Tímhle to není'}: ${esc(vada.nazev)}`, ok); });
  }
  function konec() {
    const vse = nal.length === V.length, radky = [], plus = (n, k) => { k = Math.round(k); if (k) radky.push([n, k]); }, soucet = () => radky.reduce((a, x) => a + x[1], 0), krat = poprve ? 1 : .5;
    plus(`Nalezené vady: ${nal.length}`, nal.length * KONTROLA.nalez * krat); plus(`Správné důvody: ${proc.filter(Boolean).length} z ${proc.length}`, proc.filter(Boolean).length * KONTROLA.duvod * krat); plus(`Klepnutí vedle: ${vedle}`, -Math.min(vedle * KONTROLA.vedle * krat, soucet())); plus(`Nápovědy: ${napov}`, -Math.min(napov * KONTROLA.napoveda * krat, soucet()));
    if (vse) { plus('Dokončeno', MZDA.lekce * krat); if (!vedle && !napov && proc.every(Boolean)) plus('Bez jediné chyby', MZDA.cista * krat); if (zapoctiDen()) plus('Dnešní šichta splněna', MZDA.den); D.kontroly = Object.assign({}, D.kontroly, {[id]: 1}); ZV.vyhra(); konfety(); }
    D.penize += soucet(); uloz();
    jeviste(`<main class="kon"><h1>${vse ? 'Stavba zkontrolovaná' : `Nalezeno ${nal.length} z ${V.length}`}</h1><div class="post">${figura(D.look, vse ? 'rad' : '')}</div><div class="cis"><div><b>${kc(soucet())}</b>výplata</div><div><b>${nal.length}</b>nalezeno</div><div><b>${vedle}</b>vedle</div></div><ul class="vyp">${radky.map(([n, k]) => `<li><span>${n}</span><b>${k < 0 ? '−' : ''}${kc(Math.abs(k))}</b></li>`).join('')}</ul>
    <button class="b" id="dom">Pokračovat</button><button class="b w" id="ok">Projít znovu</button><div class="vykr">${Vykresy.svg(id, Vykresy.zony(id))}</div>${Vykresy.seznam(id)}</main>`);
    $('#dom').onclick = zpet; $('#ok').onclick = () => kontrola(id, zpet);
  }
  $('.zav').onclick = () => dialog('<h2>Odejít z kontroly?</h2><p>Nalezené vady se nezapočítají.</p>', [['Zůstat', ''], ['Odejít', 'w', zpet]]);
  $('#vzd').onclick = konec;
  /* první nápověda ukáže oblast, druhá k téže vadě i její název; další klepnutí už jen vrátí pohled na kruh */
  $('#nap').onclick = () => {
    if (!rada) { const v = V.findIndex((_, i) => !nal.includes(i)), z = V[v].zona[0], cx = z.x + z.w / 2; rada = {v, x: cx + (cx < 600 ? 40 : -40), y: z.y + z.h / 2, n: 0}; svit = `<circle class="napo" cx="${rada.x}" cy="${rada.y}" r="130"/>`; }
    if (rada.n < 2) { rada.n++; napov++; }
    $('#radi').innerHTML = rada.n === 1 ? 'Vada je ve žlutém kruhu.' : `Ve žlutém kruhu hledej: <b>${esc(V[rada.v].nazev)}</b>`; $('#nap').textContent = rada.n === 1 ? `Prozradit název vady za ${kc(KONTROLA.napoveda)}` : 'Ukázat kruh znovu';
    stav(); znac.ukaz(rada.x, rada.y);
  };
  stav();
}
/* ---------- najdi chybu na fotce: klepnout na vadu, vybrat proč je to špatně, vysvětlení (fotky.js) ---------- */
const FOTO = {naKolo: 5, nalez: 100, proc: 50, pokusu: 3};
const umiFotek = () => FOTKY.filter(f => (D.fotky || {})[f.id]).length;
function fotky(zpet = () => trenink()) {
  /* nejdřív fotky, které hráč ještě nedal bez chyby, potom ostatní */
  const umim = f => (D.fotky || {})[f.id] || 0, sada = zam(FOTKY).sort((a, b) => umim(a) - umim(b)).slice(0, FOTO.naKolo), stav = {nal: 0, proc: 0, vedle: 0}; let i = 0;
  const konec = () => {
    const radky = [], plus = (n, k) => { if (k) radky.push([n, k]); };
    plus(`Vady nalezené na fotce: ${stav.nal}`, stav.nal * FOTO.nalez); plus(`Správné důvody: ${stav.proc}`, stav.proc * FOTO.proc); plus('Dokončeno', MZDA.lekce);
    if (stav.nal === sada.length && stav.proc === sada.length && !stav.vedle) plus('Bez jediné chyby', MZDA.cista);
    if (zapoctiDen()) plus('Dnešní šichta splněna', MZDA.den);
    const c = radky.reduce((a, x) => a + x[1], 0); D.penize += c; uloz(); ZV.vyhra(); konfety();
    jeviste(`<main class="kon"><h1>Obhlídka hotová</h1><div class="post">${figura(D.look, 'rad')}</div><div class="cis"><div><b>${kc(c)}</b>výplata</div><div><b>${stav.nal} z ${sada.length}</b>nalezeno</div><div><b>${stav.proc} z ${sada.length}</b>proč</div></div><ul class="vyp">${radky.map(([n, k]) => `<li><span>${n}</span><b>${kc(k)}</b></li>`).join('')}</ul><button class="b" id="ok">Další fotky</button><button class="b w" id="dom">Zpět</button></main>`);
    $('#ok').onclick = () => fotky(zpet); $('#dom').onclick = zpet;
  };
  const dalsi = () => { if (i >= sada.length) return konec(); fotka(sada[i++], `${i} z ${sada.length}`, stav, dalsi, zpet); };
  dalsi();
}
function fotka(f, poradi, stav, hotovo, zpet) {
  let vedle = 0, faze = 0; const mz = Q.michej(f.c), v = f.vyska;
  jeviste(`<main class="kontr"><div class="hla"><button class="zav" aria-label="Ukončit">${ic('kriz', '#1d1a18')}</button><h2>Najdi chybu na fotce</h2><b>${poradi}</b></div><p id="ukol" role="status">Klepni na místo, kde je něco špatně.</p>
  <div class="foto"><svg viewBox="0 0 1200 ${v}" role="img" aria-label="Fotka ze stavby"><image href="foto/${f.id}.jpg" width="1200" height="${v}"/><g class="navic"></g></svg><small>Foto: <a href="${esc(f.zdroj)}" target="_blank" rel="noopener">${esc(f.autor)}, Wikimedia Commons</a>, ${f.deed ? `<a href="${esc(f.deed)}" target="_blank" rel="noopener">${esc(f.licence)}</a>` : esc(f.licence)}, upraveno (${f.orez ? 'výřez, ' : ''}zmenšení)</small></div><button class="b w" id="vzd">Nevidím ji, ukázat</button><div class="proc" hidden></div></main>`);
  const s = $('.foto svg'), znac = $('.navic', s), p = $('.proc');
  const otazka = nasel => {
    faze = 1; if (nasel) { stav.nal++; ZV.ok(1); brnk(20); }
    znac.innerHTML = f.zony.map(z => `<rect class="zo" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"/>`).join('');
    $('#vzd').hidden = true; $('#ukol').innerHTML = nasel ? '<b>Ano, tady to je.</b> A teď proč.' : 'Vada je v zeleném rámečku. Zkus říct aspoň proč.';
    p.hidden = false; p.innerHTML = `<h3>${esc(f.q)}</h3><div class="od">${mz.map(o => `<button class="o">${esc(o)}</button>`).join('')}</div>`; p.scrollIntoView({block: 'nearest'});
    const os = $$('.o', p); os.forEach((b, n) => b.onclick = () => {
      if (faze > 1) return; faze = 2; const ok = mz[n] === f.c[0]; b.classList.add(ok ? 'ok' : 'ne'); os[mz.indexOf(f.c[0])].classList.add('ok'); p.classList.add('zam');
      if (ok) { stav.proc++; ZV.ok(2); } else { ZV.ne(); brnk([40, 30, 40]); }
      D.fotky = Object.assign({}, D.fotky, {[f.id]: nasel && ok ? 1 : 0}); uloz();
      const l = document.createElement('div'); l.className = `list ${ok ? 'ok' : 'ne'}`; l.setAttribute('role', 'status'); l.innerHTML = `<h2>${esc(f.nazev)}</h2><p>${esc(f.x)}</p><p><b>Správně:</b> ${esc(f.oprava)}</p><button class="b ${ok ? 'g' : 'r'}">Pokračovat</button>`;
      $('.kontr').after(l); const d = $('.b', l); d.focus({preventScroll: true}); d.onclick = hotovo; });
  };
  s.addEventListener('click', e => {
    if (faze) return; const [x, y] = Vykresy.bod(s, e), T = 25;
    if (f.zony.some(z => x >= z.x - T && x <= z.x + z.w + T && y >= z.y - T && y <= z.y + z.h + T)) return otazka(true);
    vedle++; stav.vedle++; ZV.ne(); brnk([40, 30, 40]); znac.innerHTML += Vykresy.znacka(x, y);
    if (vedle >= FOTO.pokusu) otazka(false); else toast('Tady ne, zkus to jinde.');
  });
  $('#vzd').onclick = () => otazka(false);
  $('.zav').onclick = () => dialog('<h2>Odejít od fotek?</h2><p>Výplata za tohle kolo propadne.</p>', [['Zůstat', ''], ['Odejít', 'w', zpet]]);
}
const fotkyTr = () => `<h2>Najdi chybu na fotce</h2><p>Skutečné stavby, skutečné průšvihy. Najdi vadu a řekni, proč je to špatně.</p><div class="trl"><button class="tr" id="fot"><b>Projít ${FOTO.naKolo} fotek</b><span>${umiFotek()} z ${FOTKY.length}</span><i><u style="width:${umiFotek() / FOTKY.length * 100}%"></u></i></button></div>`;
const kontrolyTr = () => `<h2>Najdi vadu na výkresu</h2><p>${Vykresy.VSE.length} výkresů ze stavby, na každém je pět vad. U některých se po nalezení vady ptáme i proč je to špatně.</p><div class="trl">${Vykresy.VSE.map(m => `<button class="tr" data-kon="${m.id}"><b>${esc(m.nazev)}</b><span>${(D.kontroly || {})[m.id] ? 'zkontrolováno' : '5 vad'}</span></button>`).join('')}</div>`;
/* chyby z přednáškové vyřazovačky: přehledy ukládá hraj.js do stejného telefonu */
const PREHLEDY = 'sichta.prednasky';
const chybyZPrednasky = () => { try { const p = JSON.parse(localStorage.getItem(PREHLEDY)) || [], u = new Set(); p.forEach(h => Object.values(h.kola || {}).forEach(o => o.moje !== o.ok && !o.ne && PODLE[o.k] && !(D.q[o.k] && D.q[o.k][0] > 0) && u.add(o.k))); return [...u]; } catch (e) { return []; } };
function zPrednaskyLekce() {
  const ks = chybyZPrednasky().slice(0, OT_LEKCE); if (!ks.length) { trenink(); return toast('Chyby z přednášek už máš opravené.'); }
  prubeh({sada: ks.map(k => uloha(PODLE[k], false)), zivoty: 3 + efekt('zivot'), uzavira: true, scena: trasa(D.look), zpet: () => trenink(), hotovo: r => { const zb = chybyZPrednasky().length; konecTreninku(r, 'Chyby opravené', zb ? zPrednaskyLekce : () => trenink(), () => trenink(), zb ? `<p>Z přednášek ještě zbývá: <b>${zb}</b></p>` : '<p>Z přednášek už nic nezbývá.</p>'); }});
}
/* Banka obtížnost neuvádí, proto se odhaduje: počítání, čísla zpaměti, víc správných, podobné možnosti a to, co hráč dřív zkazil. */
function narocnost(q) {
  const s = D.q[q.k]; let v = pocitaci(q) || q.gen ? 3 : q.m || q.n !== undefined ? 2 : 0;
  if (q.c && !q.gen) { const d = q.c.map(o => o.length), cisel = q.c.filter(o => /\d/.test(o)).length; if (q.c.length === 4 && cisel > 2) v += 1.5; if (Math.min(...d) > 25 && Math.max(...d) / Math.min(...d) < 1.6) v += 1.5; if (q.c.length < 4) v -= 1; }
  return v + (s ? s[0] === 0 ? 1.5 : -s[0] / 2 : 0);
}
function profiSada() {
  const out = []; let gen = 0; const sk = zam(PREDMETY.map((_, i) => zPredmetu(i).map(q => [q, narocnost(q) + Math.random() * 2.5]).sort((a, b) => b[1] - a[1]).map(x => x[0])));
  for (let i = 0; out.length < OT_PROFI; i++) { const a = sk[i % sk.length]; let q = a.shift(); while (q && q.gen && gen >= 2) q = a.shift(); if (!q) continue; if (q.gen) gen++; out.push(q); }
  return zam(out);
}
const casProfi = u => pocitaci(u.q) || u.q.gen ? 90 : delka(u.q) > 200 ? 45 : 30;
function profi() {
  prubeh({sada: profiSada().map(q => uloha(q, false)), zivoty: 3 + efekt('zivot'), krat: 1.5, uzavira: true, cas: casProfi, scena: trasa(D.look), zpet: () => trenink(), hotovo: r => {
    const napoprve = OT_PROFI - r.chybPrvni, rekord = r.ok && napoprve > (D.profi || 0); if (rekord) D.profi = napoprve;
    konecTreninku(r, rekord ? 'Nový rekord' : 'Profík', profi, () => trenink(), r.ok ? `<p>Napoprvé správně: <b>${napoprve} z ${OT_PROFI}</b></p>` : ''); }});
}
function boss(f) {
  const id = FID[f], o = OBLUDY[id], hpm = f === 8 ? 12 : 8;
  jeviste(`<main class="kon"><div class="post" style="height:230px"><svg viewBox="0 0 160 160">${obluda(id)}</svg></div><h1>${o.n}</h1><p>${o.h} Každá správná odpověď je zásah, tři za sebou dávají dvojitý. Na otázku máš ${CAS_BOSS + efekt('cas')} sekund.</p><button class="b" id="ano">Do boje</button><button class="b w" id="ne">Zpět</button></main>`);
  $('#ne').onclick = stavba;
  $('#ano').onclick = () => prubeh({sada: vyber(id, 20, 4).filter(q => !q.gen).map(q => uloha(q)), zivoty: 3 + efekt('zivot'), cas: CAS_BOSS, bossHP: hpm,
    scena: ({nal, st, hp}) => `<svg viewBox="0 0 400 140"><path d="M0 0h400v140H0z" fill="#ecdfbd"/>${TPER.sraf('M210 0H400V120H210Z', -.9, 11, 1.5, '#d6c79f')}${TPER.sh('M-6 144V74L60 46L130 78L210 42L290 76L406 44V144Z', '#cbb98c')}<path d="M0 124h400v16H0z" fill="#a9825a"/>${TPER.ink('M-6 124C100 122 300 126 406 124', 2.6)}<g class="${st === 'uder' ? 'uder' : st === 'tres' ? 'tres' : ''}">${vnor(D.look, nal, 40, 10, 120)}</g><g class="${st === 'uder' ? 'zas' : ''}"><g transform="translate(250 14) scale(.72)">${obluda(id, hp <= 0)}</g></g><g transform="translate(236 6)"><rect width="140" height="10" rx="5" fill="#f7efda"/><rect width="${140 * hp / hpm}" height="10" rx="5" fill="#c8412e"/><rect width="140" height="10" rx="5" fill="none" stroke="#1d1a18" stroke-width="2"/></g></svg>`,
    hotovo: r => {
      let vec = null;
      if (r.ok) { D.krok = Math.max(D.krok, (f + 1) * 5); const m = VYBAVA.filter(v => !D.mam.includes(v.id) && v.cena <= 3000 + f * 2500); if (m.length) { vec = pick(m); D.mam.push(vec.id); if (vec.cena > (VEC(D.look[vec.t]) || {cena: 0}).cena) D.look[vec.t] = vec.id; } else D.penize += 2000; ZV.vyhra(); konfety(); }
      uloz();
      jeviste(`<main class="kon"><h1>${r.ok ? (f === 8 ? 'Dům je zkolaudovaný' : `${o.n}: vyřešeno`) : `${o.n} tentokrát vyhrává`}</h1>${r.ok && !vec ? `<div class="scena">${dumSVG('rad')}</div>` : `<div class="post">${figura(D.look, r.ok ? 'rad' : 'sad')}</div>`}${r.ok ? `<p>Fáze ${esc(FN(f))} je hotová. ${vec ? `Ve skladu na tebe čekalo: <b>${vec.n}</b>${vec.ef ? ` (${vec.ef.toLowerCase()})` : ''}.` : 'Sklad je prázdný, bereš 2 000 Kč.'}</p>` : '<p>Projdi si reklamace a zkus to znovu.</p>'}${cisla(r)}<button class="b" id="ok">Zpět na stavbu</button></main>`); $('#ok').onclick = stavba;
    }});
}

/* ---------- souboje ---------- */
let cekaKod = null;
const kod = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/* rozbalí a zkontroluje kód od soupeře: nic z něj se nebere bez ověření */
function rozluskni(t) {
  try {
    t = String(t).trim(); const m = t.match(/s=([\w-]+)/); if (m) t = m[1]; if (!/^[\w-]{20,4000}$/.test(t)) return null;
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    const hr = h => { if (!Array.isArray(h) || !Array.isArray(h[2]) || h[2].length !== OT_DUEL) return null; const L = lookZ((Array.isArray(h[1]) ? h[1] : []).join('.'));
      return {nick: String(h[0]).slice(0, 16), look: L, r: h[2].map(x => [x && x[0] ? 1 : 0, Math.min(CAS_DUEL, Math.max(0, +((x || [])[1]) || 0))])}; };
    if (o[0] !== 1 || !/^\w{4,12}$/.test(o[1]) || !Array.isArray(o[3]) || o[3].length !== OT_DUEL || !o[3].every(k => PODLE[k] && PODLE[k].c)) return null;
    const A = hr(o[4]), B = o[5] ? hr(o[5]) : null; return A ? {id: o[1], tema: FID.includes(o[2]) ? o[2] : '*', ks: o[3], A, B} : null;
  } catch (e) { return null; }
}
const lookPole = l => lookText(l).split('.').map(x => isNaN(x) ? x : +x);
const hrac = h => [h.nick, lookPole(h.look), h.r];
const bodu = x => x && x[0] ? 100 + Math.round(100 * (1 - x[1] / CAS_DUEL)) : 0, soucet = r => r.reduce((a, x) => a + bodu(x), 0);
const DUELOVE = BANKA.filter(q => q.c && q.c.length === 4 && !q.gen && delka(q) < 260);
const JEDEN = DUELOVE.filter(q => !q.img && !q.svg && !q.vp && q.q.length < 85 && q.c.every(o => o.length < 42));
const temata = () => `<option value="*">Mix ze všech fází</option>${FID.map((f, i) => `<option value="${f}">${esc(FN(i))}</option>`).join('')}`;
const nazTema = t => t === '*' ? 'mix ze všech fází' : FN(FID.indexOf(t)).toLowerCase();
/* deterministické zamíchání, aby měli oba hráči stejné pořadí odpovědí */
function michejS(a, s) { a = a.slice(); let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; for (let i = a.length - 1; i > 0; i--) { h = (h * 1664525 + 1013904223) >>> 0; const j = Math.floor(h / 4294967296 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* rozcestník pro vyučujícího; heslo hlídá až otevření místnosti (prednaska.js a pravidla databáze) */
function vyucujici() {
  tab = 'souboj'; const odkaz = (h, t, p, c = 'w') => `<a class="b ${c}" href="${h}" style="text-decoration:none">${t}</a><p style="font-size:15px;color:var(--mute)">${p}</p>`;
  ram(`<div class="str"><button class="b w s" id="zps">Zpět</button><h2>Pro vyučující</h2>
  ${odkaz('prednaska.html', 'Vyřazovačka pro studenty', 'Otevři ji na počítači připojeném k plátnu. Vybereš přednášky a otevřeš místnost, studenti se připojí telefonem přes QR kód.' + (HESLO_MISTNOST ? ' Místnost je na heslo.' : ''), '')}
  ${odkaz('prednaska.html#nanecisto', 'Zkouška nanečisto', 'Stejná hra se 40 hráči, které hraje počítač.' + (HESLO_MISTNOST ? ' Heslo nepotřebuje.' : ''))}
  ${odkaz('sin.html', 'Síň slávy', 'Vítězové všech vyřazovaček. Podívat se může každý.')}</div>`);
  $('#zps').onclick = souboj; window.scrollTo(0, 0);
}
function souboj() {
  tab = 'souboj';
  ram(`<div class="vs"><div>${figura(D.look)}${esc(D.nick)}</div><b>vs.</b><div>${figura({kuze: 2, vlasy: 0, barva: 1, tvar: 2, kalhoty: 1, helma: 'h2', vrch: 'v2', nastroj: 'n1', zvire: 'p0'})}?</div></div>
  <div class="str"><p>Všichni dostanete stejných ${OT_DUEL} otázek. Kdo odpoví správně a rychleji, staví vyšší věž. Bilance ve dvou: <b>${D.v} výher, ${D.p} proher</b>.</p>
  <label class="sk"><b>Téma</b><select class="t ci" id="tema" style="width:100%">${temata()}</select></label>
  <button class="b" id="parta">Vyzvat partu</button><p style="font-size:15px;color:var(--mute)">Jeden odkaz pro všechny, třeba do skupinového chatu. Každý hraje, kdy má čas, a výsledky uvidíte ve společném žebříčku.</p>
  <div id="moje"></div>
  <button class="b w" id="vyzva">Vyzvat jednoho kamaráda</button><p style="font-size:15px;color:var(--mute)">Zahraješ svoje kolo a pošleš odkaz nebo kód přes WhatsApp, Teams, cokoli. Soupeř hraje, kdy má čas, proti tvému záznamu.</p>
  <button class="b m" id="jeden">Dva na jednom telefonu</button>
  <button class="b w" id="franta">Cvičně proti počítači</button>
  <a class="b w" href="hraj.html" style="text-decoration:none">Připojit se k vyřazovačce</a>
  <button class="b w" id="uci">Pro vyučující</button>
  <div class="sk"><b>Přišel ti kód?</b><textarea class="t" id="kod" rows="2" aria-label="Kód od soupeře" placeholder="Vlož sem odkaz nebo kód"></textarea><button class="b w" id="vloz">Otevřít</button></div></div>`);
  const nova = () => { const t = $('#tema').value, p = pickN(DUELOVE.filter(q => t === '*' || q.f === t), OT_DUEL); return {id: Math.random().toString(36).slice(2, 10), tema: t, ks: p.map(q => q.k)}; };
  $('#vyzva').onclick = () => duel(nova(), null); $('#parta').onclick = () => zalozPartu(nova()); mojeParty();
  $('#franta').onclick = () => { const d = nova(); d.stroj = 1; d.A = {nick: 'Počítač', look: {kuze: 2, vlasy: 0, barva: 1, tvar: 2, kalhoty: 1, helma: 'h2', vrch: 'v2', nastroj: 'n1', zvire: 'p0'}, r: d.ks.map(() => [Math.random() < .62 ? 1 : 0, 5 + Math.random() * 9])}; duel(d, d.A); };
  $('#uci').onclick = vyucujici;
  $('#jeden').onclick = () => jeden($('#tema').value);
  $('#vloz').onclick = () => prijmi($('#kod').value);
}
function prijmi(t) {
  cekaKod = null; const pa = String(t).match(/#p=([a-z0-9]{10,16})(?![\w-])/); if (pa) return parta(pa[1]); const d = rozluskni(t); if (!d) { souboj(); return toast('Tenhle kód nejde přečíst. Zkopíruj ho prosím celý.'); }
  if (d.B) return vysledek(d, d.A, d.B, 'A');
  if (D.duely[d.id]) { souboj(); return toast('Tenhle souboj už máš odehraný.'); }
  jeviste(`<main class="kon"><h1>${esc(d.A.nick)} tě vyzývá</h1><div class="post">${figura(d.A.look, 'rad')}</div><p>${OT_DUEL} otázek, ${esc(nazTema(d.tema))}. Na každou máš ${CAS_DUEL} sekund.</p><button class="b" id="ano">Přijmout výzvu</button><button class="b w" id="ne">Teď ne</button></main>`);
  $('#ano').onclick = () => duel(d, d.A); $('#ne').onclick = stavba;
}
function vez(x, r, b, posl) { let y = 128, s = ''; r.forEach((o, i) => { const h = bodu(o) * .078; if (!h) return; y -= h; s += `<g class="${posl && i === r.length - 1 ? 'pada' : ''}">${TPER.sh(`M${x} ${y.toFixed(1)}h56v${h.toFixed(1)}h-56Z`, b, 1.8)}</g>`; }); return s; }
function duel(d, soup) {
  const r = []; let i = 0;
  jeviste(`<div class="hra"><div class="hud"><button class="zav" aria-label="Ukončit">${ic('kriz', '#1d1a18')}</button><div class="pr"><i style="width:0"></i></div><b id="por"></b></div><div class="hud cas" style="padding-top:0"><div class="pr" style="height:8px"><i style="width:100%"></i></div></div><div class="jev"></div><div class="ot"></div></div>`);
  $('.zav').onclick = () => dialog('<h2>Vzdát souboj?</h2><p>Kolo se nezapočítá.</p>', [['Hrát dál', ''], ['Odejít', 'w', souboj]]);
  const kr = (nal, po) => { const s = soup ? soup.r.slice(0, r.length) : [];
    $('.jev').innerHTML = `<svg viewBox="0 0 400 140"><path d="M0 128h400v12H0z" fill="#c0986c"/>${TPER.ink('M-6 128C100 126 300 130 406 128', 2.6)}${vez(112, r, '#cf8560', po)}${soup ? vez(232, s, '#6f8fa8', po) : ''}${vnor(D.look, nal, 24, 26, 104)}${soup ? vnor(soup.look, po ? (s[s.length - 1][0] ? 'rad' : 'sad') : '', 304, 26, 104) : ''}<text x="140" y="15" font-size="15" font-weight="700" text-anchor="middle" fill="#1d1a18">${soucet(r)}</text>${soup ? `<text x="260" y="15" font-size="15" font-weight="700" text-anchor="middle" fill="#1d1a18">${soucet(s)}</text>` : ''}</svg>`; };
  const dalsi = () => {
    if (i >= OT_DUEL) return konec();
    const q = PODLE[d.ks[i]], u = {q, k: q.k, t: 'c', mz: michejS(q.c, d.id + i)}, t0 = Date.now(), p = $('.cas i');
    kr(''); $('#por').textContent = `${i + 1}/${OT_DUEL}`; $('.pr i').style.width = 100 * i / OT_DUEL + '%'; window.scrollTo(0, 0);
    const box = $('.ot'), k = ukaz(box, u, ok => { stopCas(); r.push([ok ? 1 : 0, Math.min(CAS_DUEL, Math.round((Date.now() - t0) / 100) / 10)]); zapis(q, ok); D.xp += ok ? 10 : 0; ok ? ZV.ok(i) : ZV.ne(); brnk(ok ? 20 : 80); kr(ok ? 'rad' : 'sad', true); i++; setTimeout(() => box.isConnected && dalsi(), ok ? 1100 : 1900); });
    casovac = setInterval(() => { const z = CAS_DUEL - (Date.now() - t0) / 1000; p.style.width = Math.max(0, z / CAS_DUEL * 100) + '%'; if (z <= 0) { stopCas(); k.vyprsi(); } }, 100);
  };
  const konec = () => { const ja = {nick: D.nick, look: D.look, r}; D.duely[d.id] = soup ? 2 : 1; uloz(); if (d.hotovo) return d.hotovo(r);
    if (soup) vysledek(d, soup, ja, 'B'); else odesli([1, d.id, d.tema, d.ks, hrac(ja)], `<h1>Tvoje věž: ${soucet(r)} bodů</h1><div class="post">${figura(D.look, 'rad')}</div><p>Teď pošli výzvu. Soupeř dostane stejné otázky a uvidí, jak rychle rosteš.</p>`, `${D.nick} tě vyzývá na souboj ve hře Šichta. Přijmeš?`); };
  dalsi();
}
/* ---------- souboj party: jeden odkaz pro víc lidí, výsledky se sbírají v databázi (větev parta) ----------
   z = zadání {q otázky, m téma, t kdy}, h = výsledky podle hráčů {n, l, r, t}; každý smí svůj výsledek zapsat jen jednou */
const poleR = r => r.map(x => x.join(',')).join(';');
const zPole = t => { const a = String(t).split(';').map(x => x.split(',')); return a.length === OT_DUEL ? a.map(x => [x[0] === '1' ? 1 : 0, Math.min(CAS_DUEL, Math.max(0, +x[1] || 0))]) : null; };
const pamatujPartu = (id, m) => { D.party = [{id, m, t: Date.now()}, ...(D.party || []).filter(p => p.id !== id)].slice(0, 8); uloz(); };
const potiz = e => e.kod === 401 || e.kod === 403 ? 'Souboj party databáze ještě nepovoluje. Zkus to prosím později.' : 'Spojení se nepovedlo. Zkontroluj internet a zkus to znovu.';
const poradiParty = h => { const a = Object.entries(h || {}).map(([u, x]) => ({u, n: String(x.n).slice(0, 16), l: lookZ(x.l), r: zPole(x.r), t: +x.t || 0})).filter(x => x.r).map(x => Object.assign(x, {b: soucet(x.r)})).sort((a, b) => b.b - a.b || a.t - b.t); a.forEach(x => x.m = 1 + a.filter(y => y.b > x.b).length); return a; };
async function zalozPartu(d) {
  const b = $('#parta'), id = Array.from(crypto.getRandomValues(new Uint8Array(12)), x => (x % 36).toString(36)).join(''); b.disabled = true; b.textContent = 'Zakládám…';
  try { await Sit.prihlas(); await Sit.zapis(`/parta/${id}/z`, {q: d.ks.join(','), m: d.tema, t: {'.sv': 'timestamp'}}); if (!b.isConnected) return; pamatujPartu(id, d.tema); parta(id); } catch (e) { if (b.isConnected) { b.disabled = false; b.textContent = 'Vyzvat partu'; toast(potiz(e)); } }
}
/* přehled posledních soubojů party na kartě Souboj, i s aktuálním umístěním */
async function mojeParty() {
  const e = $('#moje'), p = D.party || []; if (!p.length) return;
  e.innerHTML = `<div class="sk"><b>Souboje party</b><div class="trl">${p.map((x, i) => `<button class="tr" data-party="${i}"><b>${esc(nazTema(x.m).replace(/^./, c => c.toUpperCase()))}</b><span>${new Date(x.t).toLocaleDateString('cs-CZ', {day: 'numeric', month: 'numeric'})}</span></button>`).join('')}</div></div>`;
  $$('[data-party]', e).forEach(b => b.onclick = () => parta(p[+b.dataset.party].id));
  try { await Sit.prihlas(); await Promise.all(p.map(async (x, i) => { const t = await Sit.cti('/parta/' + x.id), s = $(`[data-party="${i}"] span`, e); if (!t || !t.z) { D.party = D.party.filter(y => y.id !== x.id); return; }
    if (t.z.t < Date.now() - 91 * 864e5) { await Sit.zapis('/parta/' + x.id, null).catch(() => {}); D.party = D.party.filter(y => y.id !== x.id); return; }
    const a = poradiParty(t.h), ja = a.find(y => y.u === Sit.uid); if (s) s.textContent = ja ? `${ja.m}. z ${a.length}` : 'ještě nehráno'; })); uloz(); } catch (err) {}
}
const korunka = `<g transform="translate(4 14)">${TPER.sh('M52 -10L46 -38L64 -24L80 -44L96 -24L114 -38L108 -10Z', '#e9b93c') + TPER.ink('M54 -16H106', 1.8)}</g>`;
/* poražený v žebříčku: jen hlava a ramena, ať je vidět, že brečí */
const smutny = l => `<svg viewBox="22 -8 120 112" aria-hidden="true">${postava(l, 'sad')}${TPER.sh('M74 60C70 66 70 71 74 72C78 71 78 66 74 60Z', '#8fb6d4', 1.6)}${TPER.sh('M99 62C95 68 95 73 99 74C103 73 103 68 99 62Z', '#8fb6d4', 1.6)}</svg>`;
/* žebříček: vítěz velký na stupínku, ostatní pod ním smutní; obnovuje se sám, dokud je otevřený */
async function parta(id) {
  jeviste('<main class="kon"><h1>Souboj party</h1><p>Načítám…</p></main>'); const misto = $('.kon'); let t = null, stop = () => {};
  const konec = h => { stop(); jeviste(`<main class="kon"><h1>Souboj party</h1><p>${h}</p><button class="b" id="zno">Zkusit znovu</button><button class="b w" id="dom">Zpět</button></main>`); $('#zno').onclick = () => parta(id); $('#dom').onclick = souboj; };
  try {
    await Sit.prihlas(); t = await Sit.cti('/parta/' + id); if (!misto.isConnected) return;
    if (!t || !t.z) return konec('Tenhle souboj už neexistuje. Starší než tři měsíce se mažou.');
    /* výsledek, který se minule nepodařilo odeslat */
    const ceka = (D.pceka || {})[id]; if (ceka && !(t.h || {})[Sit.uid]) { await Sit.zapis(`/parta/${id}/h/${Sit.uid}`, {n: D.nick, l: lookText(D.look), r: ceka, t: {'.sv': 'timestamp'}}); t = await Sit.cti('/parta/' + id); } if (ceka) { delete D.pceka[id]; uloz(); }
  } catch (e) { return misto.isConnected && konec(potiz(e)); }
  if (!misto.isConnected) return; const ks = String(t.z.q).split(','), tema = FID.includes(t.z.m) ? t.z.m : '*'; if (ks.length !== OT_DUEL || !ks.every(k => PODLE[k] && PODLE[k].c)) return konec('Zadání tohohle souboje se nedá přečíst.'); pamatujPartu(id, tema);
  const web = /^https?:$/.test(location.protocol), odkaz = location.href.split('#')[0] + '#p=' + id, zprava = `${D.nick} vyzývá celou partu na souboj ve hře Šichta. Kdo postaví nejvyšší věž?`; let videt = '';
  const kresli = () => {
    const a = poradiParty(t.h), ja = a.find(x => x.u === Sit.uid), v = a[0], ost = a.slice(1), stav = a.map(x => x.u + x.b).join(); if (stav === videt && $('.zebr')) return; videt = stav; const y = $('.zebr') ? window.scrollY : 0;
    const kdo = x => `${esc(x.n)}${x === ja ? ' <em>ty</em>' : ''}`;
    jeviste(`<main class="kon zebr"><h1>Souboj party</h1><p>${OT_DUEL} otázek, ${esc(nazTema(tema))}. ${a.length ? `Odehráno: <b>${a.length}</b>` : 'Zatím nikdo nehrál.'}</p>
    ${v ? `<div class="vitz"><svg viewBox="-6 -38 172 256" role="img" aria-label="Vede ${esc(v.n)}">${postava(v.l, 'rad')}${korunka}</svg><div class="stupe"><b>${kdo(v)}</b><span>${v.b} bodů</span></div></div>` : ''}
    ${ost.length ? `<ol class="porz">${ost.map(x => `<li class="${x === ja ? 'ja' : ''}"><i>${x.m}.</i>${smutny(x.l)}<b>${kdo(x)}</b><span>${x.b} bodů</span></li>`).join('')}</ol>` : v ? '<p>Zatím bez soupeře. Pošli odkaz dál, ať má kdo smutnit.</p>' : ''}
    ${ja ? '' : `<button class="b" id="hraju">Zahrát svoje kolo</button><p>Na každou otázku máš ${CAS_DUEL} sekund. Hraje se jen jednou.</p>`}
    ${web && navigator.share ? `<button class="b ${ja ? '' : 'w'}" id="sd">Poslat odkaz partě</button>` : ''}<button class="b ${ja && !(web && navigator.share) ? '' : 'w'}" id="kp">Zkopírovat odkaz</button><input class="t odk" readonly aria-label="Odkaz na souboj" value="${esc(odkaz)}">
    ${ja ? `<ul class="vys">${ks.map((k, i) => { const ok = a.filter(x => x.r[i][0]).length; return `<li><em style="color:${ja.r[i][0] ? 'var(--ok2)' : 'var(--bad2)'}">${bodu(ja.r[i])}</em>${PODLE[k].q}<small>${PODLE[k].c[0]}</small><span class="dalo">Správně ${ok} z ${a.length}</span></li>`; }).join('')}</ul>` : ''}
    <button class="b w" id="dom">Zpět</button><p class="pozn">Přezdívku, postavu a body uvidí každý, kdo má odkaz.</p></main>`); if (y) window.scrollTo(0, y);
    $('#kp').onclick = async () => { try { await navigator.clipboard.writeText(`${zprava}\n${odkaz}`); toast('Zkopírováno, vlož to do zprávy'); } catch (e) { $('.odk').select(); toast('Označeno, zkopíruj ručně'); } };
    if ($('#sd')) $('#sd').onclick = () => navigator.share({text: zprava, url: odkaz}).catch(() => {});
    $('#dom').onclick = () => { stop(); souboj(); };
    if ($('#hraju')) $('#hraju').onclick = () => { stop(); duel({id, tema, ks, hotovo: async r => {
      D.pceka = Object.assign({}, D.pceka, {[id]: poleR(r)}); D.penize += 200; uloz(); const pred = poradiParty(t.h), b = soucet(r); if (!pred.some(x => x.b >= b)) { ZV.vyhra(); konfety(); } toast(`${b} bodů, výplata ${kc(200)}`); parta(id); }}, v ? {nick: v.n, look: v.l, r: v.r} : null); };
  };
  kresli(); stop = Sit.sleduj('/parta/' + id, x => { if (!$('.zebr')) return stop(); if (x && x.z) { t = x; kresli(); } });
}
function odesli(o, html, zprava, navic = '') {
  const k = kod(o), web = /^https?:$/.test(location.protocol) && /github\.io$|^localhost$|^127\./.test(location.hostname), odkaz = web ? location.href.split('#')[0] + '#s=' + k : k;
  jeviste(`<main class="kon">${html}<textarea class="t" id="kk" rows="3" readonly aria-label="Kód souboje">${odkaz}</textarea>${web && navigator.share ? '<button class="b" id="sd">Poslat</button>' : ''}<button class="b ${web && navigator.share ? 'w' : ''}" id="kp">Zkopírovat ${web ? 'odkaz' : 'kód'}</button>${navic}<button class="b w" id="dom">Hotovo</button></main>`);
  $('#kp').onclick = async () => { try { await navigator.clipboard.writeText(`${zprava}\n${odkaz}`); toast('Zkopírováno, vlož to do zprávy'); } catch (e) { $('#kk').select(); toast('Označeno, zkopíruj ručně'); } };
  if ($('#sd')) $('#sd').onclick = () => navigator.share({text: zprava, url: odkaz}).catch(() => {});
  $('#dom').onclick = souboj; $$('[data-odv]').forEach(b => b.onclick = souboj);
}
function vysledek(d, A, B, jaJsem) {
  const ja = jaJsem === 'A' ? A : B, on = jaJsem === 'A' ? B : A, a = soucet(ja.r), b = soucet(on.r), vyh = a > b, rem = a === b;
  // výzvu pošle A; její výsledek se mu započítá jen jednou a jen na zařízení, kde ji založil
  const pocitat = jaJsem === 'B' ? !d.stroj : D.duely[d.id] === 1; let zisk = 0;
  if (pocitat && !rem) vyh ? D.v++ : D.p++; if (pocitat || d.stroj) { zisk = d.stroj ? (vyh ? 200 : 50) : vyh ? 600 : 200; D.penize += zisk; } if (pocitat) D.duely[d.id] = 2; uloz();
  if (vyh) { ZV.vyhra(); konfety(); }
  const tab = `<ul class="vys">${d.ks.map((k, i) => `<li><em style="color:${ja.r[i][0] ? 'var(--ok2)' : 'var(--bad2)'}">${bodu(ja.r[i])} : ${bodu(on.r[i])}</em>${PODLE[k].q}<small>${PODLE[k].c[0]}</small></li>`).join('')}</ul>`;
  const html = `<h1>${rem ? 'Remíza' : vyh ? 'Tvoje věž je vyšší' : `${esc(on.nick)} má vyšší věž`}</h1><div class="vs" style="border-radius:14px"><div>${figura(ja.look, vyh ? 'rad' : rem ? '' : 'sad')}${esc(ja.nick)}</div><b style="font-size:26px">${a} : ${b}</b><div>${figura(on.look, vyh ? 'sad' : rem ? '' : 'rad')}${esc(on.nick)}</div></div>${zisk ? `<p>Výplata za souboj: <b>${kc(zisk)}</b></p>` : ''}`;
  if (jaJsem === 'B' && !d.stroj) odesli([1, d.id, d.tema, d.ks, hrac(A), hrac(B)], html + `<p>Pošli výsledek zpátky, ať ho ${esc(A.nick)} uvidí.</p>`, `${D.nick} přijímá výzvu ve hře Šichta. Výsledek: ${a} : ${b}`, tab);
  else { jeviste(`<main class="kon">${html}${tab}<button class="b" id="odv">Další souboj</button><button class="b w" id="dom">Zpět na stavbu</button></main>`); $('#odv').onclick = souboj; $('#dom').onclick = stavba; }
}
/* dva hráči proti sobě na jednom telefonu: první správná odpověď bere patro, kdo má dřív pět, vyhrává */
function jeden(tema) {
  let sada = zam(JEDEN.filter(q => tema === '*' || q.f === tema)); if (sada.length < 9) sada = sada.concat(zam(JEDEN.filter(q => !sada.includes(q)))); let i = 0; const s = [0, 0];
  jeviste('<div class="dva-h"><section class="pul"></section><div class="stred"></div><section class="pul"></section></div>'); const P = $$('.pul'), S = $('.stred');
  const stred = t => { S.innerHTML = `<button class="zav" aria-label="Ukončit">${ic('kriz', '#fff')}</button><span style="transform:rotate(180deg)">${s[0]}</span><span style="font-size:19px">${t}</span><span>${s[1]}</span>`; $('.zav', S).onclick = souboj; };
  const kolo = () => { const w = s.indexOf(5); if (w >= 0) return konec(w); const q = sada[i++ % sada.length], mz = Q.michej(q.c), out = [0, 0]; let h = false; stred('do 5 pater');
    P.forEach((p, n) => { p.className = 'pul'; p.innerHTML = `<h3>${q.q}</h3><div class="od">${mz.map(o => `<button class="o">${o}</button>`).join('')}</div>`; $$('.o', p).forEach((b, j) => b.onclick = () => { if (h || out[n]) return;
      if (mz[j] === q.c[0]) { h = true; s[n]++; b.classList.add('ok'); P[1 - n].classList.add('za'); ZV.ok(s[n]); stred('patro!'); } else { out[n] = 1; b.classList.add('ne'); p.classList.add('za'); ZV.ne(); if (out[1 - n]) { h = true; stred('nikdo'); } }
      if (h) { P.forEach(x => $$('.o', x)[mz.indexOf(q.c[0])].classList.add('ok')); setTimeout(() => S.isConnected && kolo(), 1700); } }); }); };
  const konec = w => { ZV.vyhra(); konfety(); P.forEach((p, n) => { p.className = 'pul'; p.innerHTML = `<h2 style="text-align:center">${n === w ? 'Vyhráváš' : 'Tentokrát ne'}</h2><p style="text-align:center">${s[n]} : ${s[1 - n]}</p>${n ? '<button class="b" id="znv">Odveta</button><button class="b w" id="kon">Konec</button>' : ''}`; }); stred('konec'); $('#znv').onclick = () => jeden(tema); $('#kon').onclick = souboj; };
  kolo();
}

/* ---------- start ---------- */
function zHash() { if (location.hash === '#vykresy' && D.nick && D.look) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} trenink(); if ($('[data-kon]')) $('[data-kon]').scrollIntoView({block: 'center'}); return true; } if (location.hash === '#chyby' && D.nick && D.look) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} zPrednaskyLekce(); return true; } const m = location.hash.match(/^#(?:s=([\w-]+)|p=[a-z0-9]{10,16})$/), cely = location.hash; if (!m) return false; try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (D.nick) prijmi(cely); else { cekaKod = cely; nastup(); } return true; }
window.SICHTA = {get D() { return D; }, uloz, stavba, vybava, souboj, vyucujici, reklamace, lekce, boss, kontrola, fotky, fotka, trenink, pripravenost, sbirka, karta, hlaskaDne, pripr, nejslabsi, noveKarty, profi, profiSada, narocnost, PREDMETY, zPredmetu, DUELOVE, JEDEN}; // pro testy
window.addEventListener('hashchange', zHash);
if (!zHash()) D.nick && D.look ? stavba() : nastup();
})();
