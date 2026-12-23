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
function zapisKolo(s) {
  const o = s.o || [], m = s.i in moje ? moje[s.i] : -1; if (!hra || hra.kola[s.i]) return;
  const mu = (s.h || []).find(x => x[0] === ja), ne = m < 0 && mu && mu[3] && mu[3] <= s.i ? 1 : 0;     // už mimo hru a netipoval: do výsledku se nepočítá
  hra.kola[s.i] = {k: s.k, t: s.t, moje: m, ok: s.ok, mojeT: o[m] || '', okT: o[s.ok] || '', x: s.v || '', im: s.im || '', kr: s.kr || '', ne};
  if (m !== s.ok && !ne && s.k) { try { D = JSON.parse(localStorage.getItem('sichta.v1')) || D; } catch (e) {} const d = new Date(); D.q = D.q || {}; D.q[s.k] = [0, Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5)]; ulozD(); }
  ulozPrehled();
}
const temata = PREDNASKY.flatMap(([p, t]) => t.map(([k, n]) => [k, `${p}: ${n}`])), tema = k => (temata.find(x => x[0] === prednaskaZ(String(k))) || ['', 'Ostatní'])[1];
const pocita = h => Object.values(h.kola).filter(o => !o.ne);
const otazkaP = o => { const d = o.moje === o.ok; return `<article class="${d ? 'd' : ''}"><b>${txt(o.t)}</b>${/^img\/[\w/.-]+$/.test(o.im) ? `<img src="${OBR + o.im}" alt="Obrázek k otázce"><small>${esc(o.kr)}</small>` : ''}${d || o.ne ? '' : `<span class="m">${o.moje < 0 ? 'Bez odpovědi v limitu' : `Tvoje odpověď: ${txt(o.mojeT)}`}</span>`}<span class="s">Správně: ${txt(o.okT)}</span>${o.x ? `<span class="p">${txt(o.x)}</span>` : ''}</article>`; };
function prehledHtml(h) {
  const k = pocita(h), ne = Object.values(h.kola).filter(o => o.ne), sp = k.filter(o => o.moje !== o.ok), do_ = k.filter(o => o.moje === o.ok), sk = {}; if (!k.length) return '';
  sp.forEach(o => sk[tema(o.k)] = (sk[tema(o.k)] || 0) + 1); const nej = Object.entries(sk).sort((a, b) => b[1] - a[1]);
  return `<section class="preh"><h2>Tvoje odpovědi: ${do_.length} z ${k.length} správně</h2>${nej.length ? `<p>Zopakuj si hlavně: <b>${nej.slice(0, 3).map(([n, c]) => `${esc(n)} (${c}×)`).join(', ')}</b></p><a class="b" href="./#chyby" style="text-decoration:none">Procvičit moje chyby</a><h3>Co nevyšlo a proč</h3>${sp.map(otazkaP).join('')}` : '<p>Bez jediné chyby. Klobouk dolů.</p>'}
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
  if (s.f === 'otazka') return otazka(s);
  if (s.f === 'odhal') { zapisKolo(s); const o = moje[s.i], dobre = o === s.ok, pad = (s.h || []).filter(x => x[3] === s.i + 1 && x[0] !== ja).map(x => esc(x[1])), kdo = pad.length ? `<p>Právě ${pad.length === 1 ? 'vypadl hráč' : 'vypadli'}: <b>${pad.slice(0, 6).join(', ')}${pad.length > 6 ? ` a dalších ${pad.length - 6}` : ''}</b></p>` : ''; brnk(ven ? [80, 50, 80] : 30);
    const spr = `<p>Správně: <b>${PIS[s.ok]}, ${txt((s.o || [])[s.ok])}</b></p>`, zb = `<div class="cislo">${s.z | 0}</div><p>${s.z === 1 ? 'zůstává' : 'zbývá'} ve hře z ${s.c | 0}</p>`;
    return strana(ven ? `<h1>${dobre ? 'Dobře, ale mimo hru' : 'Jsi ze hry'}</h1><div class="post">${fig(look, dobre ? '' : 'sad')}</div>${spr}${zb}${kdo}${souperi(s)}<p>Můžeš tipovat dál, jen pro čest. Po hře uvidíš, co a proč bylo jinak.</p>` : `<h1>${s.nic ? 'Netrefil nikdo, hraješ dál' : 'Postupuješ'}</h1><div class="post">${fig(look, 'rad')}</div>${s.nic ? spr : ''}${zb}${kdo}${souperi(s)}`, ven ? 'spa horni' : 'dob horni'); }
  if (s.f === 'konec') {
    const h = s.h || [], m = h.find(x => x[0] === ja), poradi = zv && zv.m ? zv.m | 0 : m ? 1 + h.filter(x => x !== m && (m[3] ? !x[3] || x[3] > m[3] : false)).length : 0; if (hra) { hra.misto = poradi; hra.celkem = s.c | 0; ulozPrehled(); }
    const p = hra ? prehledHtml(hra) : '';
    if (zv && zv.m) { brnk([100, 60, 100, 60, 200]); return strana(`<h1>${poradi}. místo</h1><div class="post">${fig(look, 'rad')}</div><h2>${esc(nick)}</h2>${s.od ? `<p>Odměna: <b>${esc(s.od)}</b></p>` : ''}<p>Tvůj kód, ukaž ho vyučujícímu:</p><div class="cislo">${esc(zv.k)}</div>${p}${SIN}`, 'vit horni'); }
    return strana(`<h1>Konec hry</h1><div class="post">${fig(look)}</div><p>${poradi ? `Tvoje umístění: <b>${poradi}. z ${s.c | 0}</b>` : 'Vítězové jsou na plátně.'}</p>${p}${SIN}<a class="b w" href="./" style="text-decoration:none">Hrát Šichtu</a>`, 'horni'); }
}
function otazka(s) {
  strana(`<b>${ven ? 'Mimo hru, tipuješ pro čest' : `${s.i + 1}. kolo, ve hře ${s.z | 0}`}</b><div class="cas"><div class="casb"><i></i></div><b id="sek">${s.s | 0}</b></div><h3>${txt(s.t)}</h3>${s.ob ? '<p class="poz">Obrázek je na plátně.</p>' : ''}${(s.o || []).slice(0, 4).map((o, j) => `<button class="mo p${j}" data-j="${j}"><b>${PIS[j]}</b><span>${txt(o)}</span></button>`).join('')}<p id="hl" role="status"></p>${s.z <= 12 ? souperi(s) : ''}`, 'horni');
  const t0 = Date.now(), M = $$('.mo'), zam = () => M.forEach(b => b.disabled = true);
  const oznac = j => { zam(); M[j].classList.add('vy'); $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.'; };
  if (s.i in moje) oznac(moje[s.i]);
  M.forEach((b, j) => b.onclick = async () => { oznac(j); brnk(15); $('#hl').textContent = 'Odesílám…';
    for (let i = 0; i < 4; i++) try { await Sit.zapis(`${kod}/odp/${s.i}/${Sit.uid}`, {o: j, t: {'.sv': 'timestamp'}}); moje[s.i] = j; ulozPrehled(); if ($('#hl')) $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.'; return; } catch (e) { if (e.kod) { if ($('#hl')) $('#hl').textContent = 'Odpověď už server nepřijal.'; return; } await new Promise(r => setTimeout(r, 500)); }
    if ($('#hl')) $('#hl').textContent = 'Nejde odeslat, zkontroluj připojení.'; });
  cas = setInterval(() => { const z = s.s - (Date.now() - t0) / 1000, e = $('.casb i'), c = $('#sek'); if (e) { e.style.width = Math.max(0, z / s.s * 100) + '%'; e.parentNode.classList.toggle('malo', z < 5); } if (c) { c.textContent = Math.max(0, Math.ceil(z)); c.classList.toggle('malo', z < 5); } if (z <= 0) { clearInterval(cas); zam(); if (!(s.i in moje)) $('#hl').textContent = ven ? 'Čas vypršel.' : 'Čas vypršel, to se počítá jako špatně.'; } }, 100);
}
let byl = ''; try { byl = sessionStorage.getItem('sichta.mistnost'); } catch (e) {}
vstup(); if (kod && byl === kod && znam) jdi(false);     // po obnovení stránky se hráč vrátí do hry sám
})();
