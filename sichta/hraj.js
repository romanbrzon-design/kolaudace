/* Vyřazovačka na přednášce – telefon studenta. Odesílá jen přezdívku, vzhled postavy a odpovědi;
   postava, přezdívka a přehledy odpovědí zůstávají v telefonu (localStorage). */
(() => {
const app = document.getElementById('app'), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), PIS = 'ABCD';
/* text otázky přichází z plátna: povolí se jen indexy a tučné písmo z banky */
const txt = s => esc(s).replace(/&#60;(\/?)(sub|sup|b|i)&#62;/g, '<$1$2>');
const fig = (l, n) => `<svg viewBox="-6 -8 172 226" aria-hidden="true">${postava(l, n)}</svg>`;
let D = {}; try { D = JSON.parse(localStorage.getItem('sichta.v1')) || {}; } catch (e) {}
const znam = !!(D.look && D.nick);     // telefon už svou postavu má
let look = D.look ? lookZ(lookText(D.look)) : zakladniLook(), kod = (location.hash.match(/^#(\d{5})$/) || [])[1] || '', nick = D.nick || '', ven = false, moje = {}, stop, cas, posl = '', ja = '', hra = null;
const SIN = '<a class="b w" href="sin.html" style="text-decoration:none">Síň slávy</a>';
const OBR = '../', PREHLEDY = 'sichta.prednasky', DNY = {day: 'numeric', month: 'numeric', year: 'numeric'};
const strana = (h, c = '') => { clearInterval(cas); app.innerHTML = `<main class="tel ${c}">${h}</main>`; window.scrollTo(0, 0); };
const brnk = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

/* ---------- co si telefon pamatuje: postava, přezdívka a přehledy posledních deseti her ---------- */
let prehledy = []; try { prehledy = JSON.parse(localStorage.getItem(PREHLEDY)) || []; } catch (e) {}
const ulozPrehled = () => { try { localStorage.setItem(PREHLEDY, JSON.stringify(prehledy)); } catch (e) {} };
const ulozPostavu = () => { try { D = JSON.parse(localStorage.getItem('sichta.v1')) || D; } catch (e) {} D.nick = nick; D.look = look; ulozD(); };
const ulozD = () => { try { localStorage.setItem('sichta.v1', JSON.stringify(D)); } catch (e) {} };
function prehledHry(r) {
  hra = prehledy.find(h => h.r === r); if (!hra) { hra = {r, kdy: Date.now(), kola: {}, moje: {}}; prehledy.unshift(hra); prehledy = prehledy.slice(0, 10); }
  moje = hra.moje; return hra; }
/* zapíše vyhodnocené kolo; zkažená otázka se v Šichtě vrátí na začátek opakování */
const uznane = s => Array.isArray(s.uz) ? s.uz : Object.values(s.uz || {});
const mojeVada = s => { const b = moje[s.i]; return Array.isArray(b) ? Vykresy.vada(s.vy, b[0], b[1], uznane(s)) : -1; };
/* kolo s výkresem převede na stejný tvar jako otázku: 0 = trefa, 1 = vedle */
function koloVykres(s) {
  const v = mojeVada(s), V = Vykresy.vady(s.vy), nz = Vykresy.najdi(s.vy).nazev;
  return {k: '', tm: 'Výkresy: ' + nz, t: `Najdi vadu na výkresu: ${nz}`, moje: s.i in moje ? (v === -1 ? 1 : 0) : -1, ok: 0, mojeT: 'klepnutí mimo vadu', okT: V.map(x => x.nazev).join(', '), x: V.map(x => `<b>${x.nazev}:</b> ${x.duvod ? x.duvod + ' ' : ''}${x.oprava}`).join(' '), im: '', kr: ''};
}
function zapisKolo(s) {
  const o = s.o || [], m = s.vy ? 0 : s.i in moje ? moje[s.i] : -1; if (!hra || hra.kola[s.i]) return;
  const mu = (s.h || []).find(x => x[0] === ja), ne = !(s.i in moje) && mu && mu[3] && mu[3] <= s.i ? 1 : 0;     // už mimo hru a netipoval: do výsledku se nepočítá
  if (s.vy) { if (Vykresy.najdi(s.vy)) { hra.kola[s.i] = Object.assign(koloVykres(s), {ne}); ulozPrehled(); } return; }
  hra.kola[s.i] = {k: s.k, t: s.t, moje: m, ok: s.ok, mojeT: o[m] || '', okT: o[s.ok] || '', x: s.v || '', im: s.im || '', kr: s.kr || '', ne};
  if (m !== s.ok && !ne && s.k) { try { D = JSON.parse(localStorage.getItem('sichta.v1')) || D; } catch (e) {} const d = new Date(); D.q = D.q || {}; D.q[s.k] = [0, Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5)]; ulozD(); }
  ulozPrehled();
}
const temata = PREDNASKY.flatMap(([p, t]) => t.map(([k, n]) => [k, `${p}: ${n}`])), tema = k => (temata.find(x => x[0] === prednaskaZ(String(k))) || ['', 'Ostatní'])[1];
const pocita = h => Object.values(h.kola).filter(o => !o.ne);
const otazkaP = o => { const d = o.moje === o.ok; return `<article class="${d ? 'd' : ''}"><b>${txt(o.t)}</b>${/^img\/[\w/.-]+$/.test(o.im) ? `<img src="${OBR + o.im}" alt="Obrázek k otázce"><small>${esc(o.kr)}</small>` : ''}${d || o.ne ? '' : `<span class="m">${o.moje < 0 ? 'Bez odpovědi v limitu' : `Tvoje odpověď: ${txt(o.mojeT)}`}</span>`}<span class="s">Správně: ${txt(o.okT)}</span>${o.x ? `<span class="p">${txt(o.x)}</span>` : ''}</article>`; };
function prehledHtml(h) {
  const k = pocita(h), ne = Object.values(h.kola).filter(o => o.ne), sp = k.filter(o => o.moje !== o.ok), do_ = k.filter(o => o.moje === o.ok), sk = {}; if (!k.length) return '';
  sp.forEach(o => { const n = o.tm || tema(o.k); sk[n] = (sk[n] || 0) + 1; }); const nej = Object.entries(sk).sort((a, b) => b[1] - a[1]);
  return `<section class="preh"><h2>Tvoje odpovědi: ${do_.length} z ${k.length} správně</h2>${nej.length ? `<p>Zopakuj si hlavně: <b>${nej.slice(0, 3).map(([n, c]) => `${esc(n)} (${c}×)`).join(', ')}</b></p>${sp.some(o => o.k) ? '<a class="b" href="./#chyby" style="text-decoration:none">Procvičit moje chyby</a>' : ''}${sp.some(o => o.tm) ? '<a class="b w" href="./#vykresy" style="text-decoration:none">Procvičit výkresy s vadami</a>' : ''}<h3>Co nevyšlo a proč</h3>${sp.map(otazkaP).join('')}` : '<p>Bez jediné chyby. Klobouk dolů.</p>'}
    ${do_.length ? `<details><summary>Co ti vyšlo (${do_.length})</summary>${do_.map(otazkaP).join('')}</details>` : ''}${ne.length ? `<details><summary>Otázky ze zbytku hry bez tvého tipu (${ne.length})</summary>${ne.map(otazkaP).join('')}</details>` : ''}</section>`;
}
const kdy = h => new Date(h.kdy).toLocaleDateString('cs-CZ', DNY);
function historie() {
  strana(`<button class="b w s" id="zp">Zpět</button><h1>Minulé přednášky</h1>${prehledy.map((h, i) => { const k = pocita(h); return `<button class="b w" data-h="${i}">${kdy(h)}: ${k.filter(o => o.moje === o.ok).length} z ${k.length} správně${h.misto ? `, ${h.misto}. místo` : ''}</button>`; }).join('')}`, 'horni');
  $('#zp').onclick = () => vstup(); $$('[data-h]').forEach(b => b.onclick = () => { const h = prehledy[b.dataset.h]; strana(`<button class="b w s" id="zp">Zpět</button><h1>${kdy(h)}</h1>${prehledHtml(h)}`, 'horni'); $('#zp').onclick = historie; });
}

/* ---------- vstup: poprvé si student postaví postavu, příště ho telefon pozná ---------- */
function vstup(chyba, uprav = !znam && !D.look) {
  const maHist = prehledy.some(h => Object.keys(h.kola).length), dal = uprav && !znam;
  strana(`<h1>${uprav ? 'Tvoje postava' : `Vítej zpět, ${esc(nick)}`}</h1><div class="post">${fig(look, 'rad')}</div>${chyba ? `<p class="poz"><b>${esc(chyba)}</b></p>` : ''}
  <input class="t kodv" id="kod" inputmode="numeric" maxlength="5" placeholder="kód" aria-label="Kód místnosti" value="${esc(kod)}" ${kod ? 'hidden' : ''}>
  ${uprav ? `<input class="t" id="nick" maxlength="16" autocomplete="off" placeholder="Přezdívka" aria-label="Přezdívka" value="${esc(nick)}">` : ''}<button class="b" id="jdu">Jdu do hry</button>
  ${uprav ? `<button class="b w" id="nah">Náhodná postava</button><div style="display:grid;gap:14px;text-align:left">${editorVzhledu(look)}</div>` : '<button class="b w" id="upr">Upravit postavu</button>'}${maHist ? '<button class="b w" id="his">Minulé přednášky</button>' : ''}${SIN}
  <p style="font-size:15px;color:var(--mute)">${dal ? 'Postavu si telefon zapamatuje i na příště. ' : ''}Stačí přezdívka, jméno nepiš. Přehled odpovědí zůstane jen v tomhle telefonu. Kdo se umístí, zůstane s postavou a přezdívkou v síni slávy, kterou vidí všichni.</p>`, uprav ? 'horni uprava' : '');
  const drz = () => { if ($('#nick')) nick = $('#nick').value; kod = $('#kod').value.trim(); };
  if ($('#nah')) $('#nah').onclick = () => { drz(); const n = zakladniLook(); VOLNE.forEach(k => look[k] = n[k]); vstup('', true); };
  if ($('#upr')) $('#upr').onclick = $('.post').onclick = () => { drz(); vstup('', true); }; if ($('#his')) $('#his').onclick = () => { drz(); historie(); };
  $$('[data-k]').forEach(b => b.onclick = () => { const y = window.scrollY; drz(); look[b.dataset.k] = +b.dataset.v; vstup('', true); window.scrollTo(0, y); });
  $('#jdu').onclick = () => { drz(); jdi(uprav); };
}
async function jdi(uprav) {
  nick = nick.trim().slice(0, 16); if (!/^\d{5}$/.test(kod)) { kod = ''; return vstup('Zadej pětimístný kód z plátna.', uprav); } if (!nick) return vstup('Doplň přezdívku.', true);
  ulozPostavu(); if (!SERVER.url) return vstup('Server pro přednášku ještě není zapnutý.', uprav);
  if ($('#jdu')) { $('#jdu').disabled = true; $('#jdu').textContent = 'Připojuji…'; }
  try { await Sit.prihlas(); ja = Sit.uid.slice(-7); const s = await Sit.cti(kod + '/stav'); if (!s) { kod = ''; return vstup('Taková místnost teď neběží. Zkontroluj kód.', uprav); }
    if (s.f === 'lobby') await Sit.zapis(`${kod}/hraci/${Sit.uid}`, zaznam()); else if (!await Sit.cti(`${kod}/hraci/${Sit.uid}`)) return vstup('Hra už běží. Počkej na další.', uprav);
    try { sessionStorage.setItem('sichta.mistnost', kod); } catch (e) {} stop && stop(); posl = ''; stop = Sit.sleduj(kod + '/stav', stav); } catch (e) { vstup(e.kod === 401 || e.kod === 403 ? 'Hra právě začala, už se nedá připojit.' : 'Spojení se nepovedlo. Zkus to znovu.', uprav); }
}
/* soupeři na telefonu: kdo hraje, a kdo právě padá */
function souperi(s, padaji = true) {
  const h = Array.isArray(s.h) ? s.h : []; if (!h.length) return ''; const zije = h.filter(x => !x[3]), pada = padaji && s.f === 'odhal' ? h.filter(x => x[3] === s.i + 1) : [], v = [...zije, ...pada].sort((a, b) => a[0] < b[0] ? -1 : 1);
  return `<div class="sou"><div class="dav ${v.length < 13 ? 'malo-l' : ''}">${v.map(x => `<div class="${x[3] ? 'pad' : ''} ${x[0] === ja ? 'ja' : ''}">${figurka(lookZ(x[2]), x[3] ? 'sad' : '')}<span>${x[0] === ja ? 'ty' : esc(x[1])}</span></div>`).join('')}</div></div>`;
}
/* Úprava postavy v čekárně. Každá změna se hned uloží do telefonu a za chvilku ukáže na plátně; po startu hry už databáze změnu nepřijme. */
let posCas, lobby = {}; const zaznam = () => ({n: nick, l: lookText(look), z: SinSlavy.ja()});
const posliPostavu = () => { ulozPostavu(); clearTimeout(posCas); posCas = setTimeout(() => Sit.zapis(`${kod}/hraci/${Sit.uid}`, zaznam()).catch(() => {}), 700); };
function cekarna(s) {
  strana(`<h1>Jsi na stavbě</h1><div class="post">${fig(look, 'rad')}</div><h2>${esc(nick)}</h2><button class="b w" id="upr">Upravit postavu</button><p><b id="kolik">${kolik(s)}</b></p><p>Tohle jsou tvoji soupeři. Čekej na začátek.</p><div id="sou">${souperi(s)}</div>`, 'horni');
  $('#upr').onclick = $('.post').onclick = () => { upravaVCekarne(); window.scrollTo(0, 0); };
}
function upravaVCekarne() {
  strana(`<div class="post">${fig(look, 'rad')}</div><button class="b" id="hot">Hotovo</button><p>Můžeš ladit, dokud hra nezačne.</p><div style="display:grid;gap:14px;text-align:left">${editorVzhledu(look)}</div>`, 'horni uprava');
  $$('[data-k]').forEach(b => b.onclick = () => { const y = window.scrollY; look[b.dataset.k] = +b.dataset.v; posliPostavu(); upravaVCekarne(); window.scrollTo(0, y); });
  $('#hot').onclick = () => { cekarna(lobby); window.scrollTo(0, 0); };
}
const kolik = s => s.h ? `Na stavbě je vás ${s.h.length}` : '';
async function stav(s) {
  if (s && s.f === 'lobby') lobby = s;
  const id = s ? s.f + s.i : 'nic'; if (s && s.f === 'lobby' && id === posl) { const e = $('#sou'); if (e) { e.innerHTML = souperi(s); $('#kolik').textContent = kolik(s); } return; }
  if (id === posl) return; posl = id; if (s && s.r) prehledHry(s.r);
  if (!s) { stop && stop(); try { sessionStorage.removeItem('sichta.mistnost'); } catch (e) {} const p = hra ? prehledHtml(hra) : ''; return strana(`<h1>Místnost je zavřená</h1>${p || `<div class="post">${fig(look)}</div><p>Díky za hru. Otázky si můžeš dál trénovat doma a stavět si vlastní dům.</p>`}${SIN}<a class="b w" href="./" style="text-decoration:none">Hrát Šichtu</a>`, p ? 'horni' : ''); }
  if (s.f === 'lobby') return cekarna(s);
  let zv; for (let i = 0; i < 4; i++) try { zv = await Sit.cti(`${kod}/zive/${Sit.uid}`); break; } catch (e) { await new Promise(r => setTimeout(r, 600)); }
  if (posl !== id) return; ven = zv === null; // undefined = nepodařilo se zjistit, hraje se dál
  if (s.f === 'otazka') return s.vy && Vykresy.najdi(s.vy) ? vykres(s) : otazka(s);
  if (s.f === 'kontrola') return strana(`<h1>Čas vypršel</h1><p>Na plátně se kontrolují klepnutí.</p>${s.vy ? `<div class="vykr">${Vykresy.svg(s.vy, Array.isArray(moje[s.i]) ? Vykresy.znacka(...moje[s.i]) : '')}</div>` : ''}<p>${s.i in moje ? 'Tvoje klepnutí je zapsané.' : ven ? '' : 'Klepnutí od tebe nedorazilo.'}</p>`);
  if (s.f === 'odhal') { zapisKolo(s); const o = moje[s.i], mu = (s.h || []).find(x => x[0] === ja); if (hra) hra.venku = mu && mu[3] && mu[3] <= s.i; const dobre = s.vy ? mojeVada(s) !== -1 : o === s.ok, pad = (s.h || []).filter(x => x[3] === s.i + 1 && x[0] !== ja).map(x => esc(x[1])), kdo = pad.length ? `<p>Právě ${pad.length === 1 ? 'vypadl hráč' : 'vypadli'}: <b>${pad.slice(0, 6).join(', ')}${pad.length > 6 ? ` a dalších ${pad.length - 6}` : ''}</b></p>` : ''; brnk(ven ? [80, 50, 80] : 30);
    const spr = s.vy ? prehledVykresu(s) : `<p>Správně: <b>${PIS[s.ok]}, ${txt((s.o || [])[s.ok])}</b></p>`, zas = s.b && s.b[2] > 0 ? `<p class="zasah">${dobre ? `<b>${vRade(s.i) > 2 ? 'Správně potřetí v řadě: tvůj zásah byl dvojitý.' : 'Tvůj zásah se počítá.'}</b> ` : ''}V tomhle kole přišel o ${s.b[2] | 0} ${s.b[2] === 1 ? 'život' : s.b[2] < 5 ? 'životy' : 'životů'}.</p>` : '', zb = `${zas}${obluda_(s)}<div class="cislo">${s.z | 0}</div><p>${s.z === 1 ? 'zůstává' : 'zbývá'} ve hře z ${s.c | 0}</p>`;
    return strana(ven ? `<h1>${dobre ? (s.b && s.b[2] > 0 ? 'Zásah z tribuny' : 'Dobře, ale mimo hru') : (hra && hra.venku ? 'Vedle' : 'Jsi ze hry')}</h1><div class="post">${fig(look, dobre ? '' : 'sad')}</div>${spr}${zb}${kdo}${souperi(s)}<p>${boj(s) ? 'Odpovídej dál: každá správná odpověď obludě ubere život. S odpovědí můžeš poslat nálepku na plátno a tipnout si vítěze.' : 'Můžeš tipovat dál, jen pro čest.'} Po hře uvidíš, co a proč bylo jinak.</p>` : `<h1>${s.nic ? 'Netrefil nikdo, hraješ dál' : 'Postupuješ'}</h1><div class="post">${fig(look, 'rad')}</div>${s.nic || s.vy ? spr : ''}${zb}${kdo}${souperi(s)}`, ven ? 'spa horni' : 'dob horni'); }
  if (s.f === 'konec') {
    const h = s.h || [], poradi = zv && zv.m ? zv.m | 0 : 1 + h.findIndex(x => x[0] === ja);     /* plátno posílá hráče už seřazené podle umístění */ if (hra) { hra.misto = poradi; hra.celkem = s.c | 0; ulozPrehled(); }
    const spol = `${Array.isArray(s.b) && s.b[1] > 0 ? obluda_(s) + `<p>${s.b[0] > 0 ? 'Tentokrát odolal.' : `Dostali jste ho společně.${s.os ? ` Odměna pro všechny: <b>${esc(s.os)}</b>` : ''}`}</p>` : ''}${hra && hra.tipOk ? `<p>${hra.tip === s.w ? 'Tip na vítěze ti vyšel.' : 'Tip na vítěze tentokrát nevyšel.'}</p>` : ''}`;
    const p = spol + (hra ? prehledHtml(hra) : '');
    if (zv && zv.m) { brnk([100, 60, 100, 60, 200]); return strana(`<h1>${poradi}. místo</h1><div class="post">${fig(look, 'rad')}</div><h2>${esc(nick)}</h2>${s.od ? `<p>Odměna: <b>${esc(s.od)}</b></p>` : ''}<p>Tvůj kód, ukaž ho vyučujícímu:</p><div class="cislo">${esc(zv.k)}</div>${p}${SIN}`, 'vit horni'); }
    return strana(`<h1>Konec hry</h1><div class="post">${fig(look)}</div><p>${poradi ? `Tvoje umístění: <b>${poradi}. z ${s.c | 0}</b>` : 'Vítězové jsou na plátně.'}</p>${p}${SIN}<a class="b w" href="./" style="text-decoration:none">Hrát Šichtu</a>`, 'horni'); }
}
function prehledVykresu(s) {
  const v = mojeVada(s), b = moje[s.i], V = Vykresy.vady(s.vy); if (!V.length) return '';
  return `<p><b>${v === 'uz' ? 'Tvoje místo vyučující uznal' : v !== -1 ? `Trefa: ${esc(V[v].nazev)}` : Array.isArray(b) ? 'Klepnutí mimo vadu' : 'Bez klepnutí'}</b></p><div class="vykr">${Vykresy.svg(s.vy, Vykresy.zony(s.vy) + Vykresy.kruhy(uznane(s)) + (Array.isArray(b) ? Vykresy.znacka(...b) : ''))}</div>${Vykresy.seznam(s.vy, false)}`;
}
/* odpočet společný pro otázku i výkres */
function odpocet(s, konec) {
  const t0 = Date.now();
  cas = setInterval(() => { const z = s.s - (Date.now() - t0) / 1000, e = $('.casb i'), c = $('#sek'); if (e) { e.style.width = Math.max(0, z / s.s * 100) + '%'; e.parentNode.classList.toggle('malo', z < 5); } if (c) { c.textContent = Math.max(0, Math.ceil(z)); c.classList.toggle('malo', z < 5); } if (z <= 0) { clearInterval(cas); konec(); if (!(s.i in moje)) $('#hl').textContent = ven ? 'Čas vypršel.' : 'Čas vypršel, to se počítá jako špatně.'; } }, 100);
}
/* odešle odpověď s opakováním; hodnota se uloží do telefonu, až ji server přijme */
async function odesli(s, odp, hodnota) {
  const hl = t => { if ($('#hl')) $('#hl').textContent = t; }; hl('Odesílám…');
  for (let i = 0; i < 4; i++) try { await Sit.zapis(`${kod}/odp/${s.i}/${Sit.uid}`, Object.assign(odp, navic(), {t: {'.sv': 'timestamp'}})); if (odp.w) hra.tipOk = 1; $$('[data-nal],#tip').forEach(x => x.disabled = true); moje[s.i] = hodnota; ulozPrehled(); return hl('Zapsáno. Čekáme na ostatní.'); } catch (e) { if (e.kod) return hl('Odpověď už server nepřijal.'); await new Promise(r => setTimeout(r, 500)); }
  hl('Nejde odeslat, zkontroluj připojení.');
}
/* životy obludy na telefonu: b = [zbývá, celkem, zásahů v kole, jméno] */
const obluda_ = s => { const b = s.b; if (!Array.isArray(b) || !(b[1] > 0)) return ''; const h = Math.max(0, b[0] | 0); return `<div class="oblt">${vyucujiciSvg(h ? '' : 'ko', skodaZ(h, b[1]))}<div><b>${esc(String(b[3] || 'Vyučující').slice(0, 24))}${h ? '' : ': poražen'}</b><div class="ohp"><i style="width:${Math.min(100, h / b[1] * 100)}%"></i><b>${h}</b></div></div></div>`; };
const vRade = i => { let n = 0; while (hra && hra.kola[i - n] && hra.kola[i - n].moje === hra.kola[i - n].ok) n++; return n; };
const boj = s => Array.isArray(s.b) && s.b[0] > 0;
/* Vyřazení: nálepka na plátno a tip na vítěze. Databáze bere od každého jeden zápis za kolo, proto obojí odchází až s odpovědí. */
let nal = -1;
function divak(s) {
  if (!ven || !hra || s.i in moje) return ''; const h = (Array.isArray(s.h) ? s.h : []).filter(x => !x[3]);
  return `<div class="div"><b>Nálepka na plátno</b><div class="nalp">${NALEPKY.map((n, i) => `<button data-nal="${i}" aria-label="${n}" aria-pressed="false">${nalepka(i)}</button>`).join('')}</div>${hra.tipOk ? `<p>Tvůj tip na vítěze: <b>${esc(hra.tipN)}</b></p>` : h.length > 1 ? `<label><b>Kdo vyhraje?</b><select class="t ci" id="tip"><option value="">Zatím netipuju</option>${h.map(x => `<option value="${esc(x[0])}" ${hra.tip === x[0] ? 'selected' : ''}>${esc(x[1])}</option>`).join('')}</select></label>` : ''}<small>Nálepka i tip odejdou s tvojí odpovědí. Tipovat vítěze jde jen jednou.</small></div>`;
}
function divakOvl() {
  nal = -1; $$('[data-nal]').forEach(b => b.onclick = () => { const i = +b.dataset.nal; nal = nal === i ? -1 : i; $$('[data-nal]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.nal === nal)); brnk(10); });
  if ($('#tip')) $('#tip').onchange = e => { hra.tip = e.target.value; hra.tipN = e.target.selectedOptions[0].textContent; };
}
const navic = () => ven && hra ? Object.assign(nal >= 0 ? {e: nal} : {}, hra.tip && !hra.tipOk ? {w: hra.tip} : {}) : {};
const hlavaKola = s => `<b>${ven ? (boj(s) ? 'Jsi mimo hru, ale zasáhnout ještě můžeš' : 'Mimo hru, tipuješ pro čest') : `${s.i + 1}. kolo, ve hře ${s.z | 0}`}</b><div class="cas"><div class="casb"><i></i></div><b id="sek">${s.s | 0}</b></div>`;
/* kolo Najdi vadu: klepnutí jen umístí značku, odešle ji až tlačítko nebo konec času */
function vykres(s) {
  strana(`${hlavaKola(s)}<h3>Najdi na výkresu vadu a klepni na ni</h3><div class="vykb"></div><button class="b" id="odes" disabled>Odeslat</button><p id="hl" role="status">Stačí jedna. Značku můžeš posouvat, dokud ji neodešleš.</p>${divak(s)}${obluda_(s)}${s.z <= 12 ? souperi(s) : ''}`, 'horni');
  divakOvl(); let b = Array.isArray(moje[s.i]) ? moje[s.i] : null, hotovo = !!b; const t = $('#odes');
  const znac = Vykresy.platno($('.vykb'), s.vy, (x, y) => { if (hotovo) return; b = [x, y]; znac(Vykresy.znacka(x, y)); t.disabled = false; brnk(10); }, b ? Vykresy.znacka(...b) : '');
  const posliBod = () => { if (hotovo || !b) return; hotovo = true; t.disabled = true; brnk(15); return odesli(s, {o: 0, x: b[0], y: b[1]}, b); };
  if (hotovo) $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.';
  t.onclick = posliBod; odpocet(s, () => { t.disabled = true; if (!hotovo && b) { moje[s.i] = b; posliBod(); } hotovo = true; });
}
function otazka(s) {
  strana(`${hlavaKola(s)}<h3>${txt(s.t)}</h3>${s.ob ? '<p class="poz">Obrázek je na plátně.</p>' : ''}${(s.o || []).slice(0, 4).map((o, j) => `<button class="mo p${j}" data-j="${j}"><b>${PIS[j]}</b><span>${txt(o)}</span></button>`).join('')}<p id="hl" role="status"></p>${divak(s)}${obluda_(s)}${s.z <= 12 ? souperi(s) : ''}`, 'horni');
  divakOvl(); const M = $$('.mo'), zam = () => M.forEach(b => b.disabled = true);
  const oznac = j => { zam(); M[j].classList.add('vy'); $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.'; };
  if (s.i in moje) oznac(moje[s.i]);
  M.forEach((b, j) => b.onclick = () => { oznac(j); brnk(15); odesli(s, {o: j}, j); });
  odpocet(s, zam);
}
let byl = ''; try { byl = sessionStorage.getItem('sichta.mistnost'); } catch (e) {}
vstup(); if (kod && byl === kod && znam) jdi(false);     // po obnovení stránky se hráč vrátí do hry sám
})();
