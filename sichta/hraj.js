/* Vyřazovačka na přednášce – telefon studenta. Odesílá jen přezdívku, vzhled postavy a odpovědi. */
(() => {
const app = document.getElementById('app'), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), PIS = 'ABCD';
/* text otázky přichází z plátna: povolí se jen indexy a tučné písmo z banky */
const txt = s => esc(s).replace(/&#60;(\/?)(sub|sup|b|i)&#62;/g, '<$1$2>');
const fig = (l, n) => `<svg viewBox="-6 -8 172 226" aria-hidden="true">${postava(l, n)}</svg>`;
let D = {}; try { D = JSON.parse(localStorage.getItem('sichta.v1')) || {}; } catch (e) {}
let look = D.look ? lookZ(lookText(D.look)) : nahodnyLook(), kod = (location.hash.match(/^#(\d{5})$/) || [])[1] || '', nick = D.nick || '', ven = false, moje = {}, stop, cas, posl = '';
const strana = (h, c = '') => { clearInterval(cas); app.innerHTML = `<main class="tel ${c}">${h}</main>`; window.scrollTo(0, 0); };
const brnk = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

function vstup(chyba) {
  strana(`<h1>Vyřazovačka</h1><div class="post">${fig(look, 'rad')}</div>${chyba ? `<p class="poz"><b>${esc(chyba)}</b></p>` : ''}
  <button class="b w" id="nah">Jiná postava</button><input class="t kodv" id="kod" inputmode="numeric" maxlength="5" placeholder="kód" aria-label="Kód místnosti" value="${esc(kod)}" ${kod ? 'hidden' : ''}>
  <input class="t" id="nick" maxlength="16" autocomplete="off" placeholder="Přezdívka" aria-label="Přezdívka" value="${esc(nick)}"><button class="b" id="jdu">Jdu do hry</button><p style="font-size:15px;color:var(--mute)">Stačí přezdívka, jméno nepiš. Po hře se vše smaže.</p>`);
  $('#nah').onclick = () => { nick = $('#nick').value; kod = $('#kod').value; look = nahodnyLook(); vstup(); };
  $('#jdu').onclick = async () => {
    nick = $('#nick').value.trim().slice(0, 16); kod = $('#kod').value.trim();
    if (!/^\d{5}$/.test(kod)) { kod = ''; return vstup('Zadej pětimístný kód z plátna.'); } if (!nick) return vstup('Doplň přezdívku.');
    if (!SERVER.url) return vstup('Server pro přednášku ještě není zapnutý.');
    $('#jdu').disabled = true; $('#jdu').textContent = 'Připojuji…';
    try { await Sit.prihlas(); const s = await Sit.cti(kod + '/stav'); if (!s) { kod = ''; return vstup('Taková místnost teď neběží. Zkontroluj kód.'); }
      if (s.f === 'lobby') await Sit.zapis(`${kod}/hraci/${Sit.uid}`, {n: nick, l: lookText(look)}); else if (!await Sit.cti(`${kod}/hraci/${Sit.uid}`)) return vstup('Hra už běží. Počkej na další.');
      stop && stop(); posl = ''; stop = Sit.sleduj(kod + '/stav', stav); } catch (e) { vstup(e.kod === 401 || e.kod === 403 ? 'Hra právě začala, už se nedá připojit.' : 'Spojení se nepovedlo. Zkus to znovu.'); }
  };
}
async function stav(s) {
  const id = s ? s.f + s.i : 'nic'; if (id === posl) return; posl = id;
  if (!s) { stop && stop(); return strana(`<h1>Místnost je zavřená</h1><div class="post">${fig(look)}</div><p>Díky za hru. Otázky si můžeš dál trénovat doma a stavět si vlastní dům.</p><a class="b" href="./" style="text-decoration:none">Hrát Šichtu</a>`); }
  if (s.f === 'lobby') return strana(`<h1>Jsi na stavbě</h1><div class="post">${fig(look, 'rad')}</div><h2>${esc(nick)}</h2><p>Najdi se na plátně a počkej na začátek.</p>`);
  let zv; for (let i = 0; i < 4; i++) try { zv = await Sit.cti(`${kod}/zive/${Sit.uid}`); break; } catch (e) { await new Promise(r => setTimeout(r, 600)); }
  if (posl !== id) return; ven = zv === null; // undefined = nepodařilo se zjistit, hraje se dál
  if (s.f === 'otazka') return otazka(s);
  if (s.f === 'odhal') { const o = moje[s.i], dobre = o === s.ok; brnk(ven ? [80, 50, 80] : 30);
    const spr = `<p>Správně: <b>${PIS[s.ok]}, ${txt((s.o || [])[s.ok])}</b></p>`, zb = `<div class="cislo">${s.z | 0}</div><p>${s.z === 1 ? 'zůstává' : 'zbývá'} ve hře z ${s.c | 0}</p>`;
    return strana(ven ? `<h1>${dobre ? 'Dobře, ale mimo hru' : 'Jsi ze hry'}</h1><div class="post">${fig(look, dobre ? '' : 'sad')}</div>${spr}${zb}<p>Můžeš tipovat dál, jen pro čest.</p>` : `<h1>${s.nic ? 'Netrefil nikdo, hraješ dál' : 'Postupuješ'}</h1><div class="post">${fig(look, 'rad')}</div>${s.nic ? spr : ''}${zb}`, ven ? 'spa' : 'dob'); }
  if (s.f === 'konec') return zv && zv.m ? (brnk([100, 60, 100, 60, 200]), strana(`<h1>${zv.m | 0}. místo</h1><div class="post">${fig(look, 'rad')}</div><h2>${esc(nick)}</h2>${s.od ? `<p>Odměna: <b>${esc(s.od)}</b></p>` : ''}<p>Tvůj kód, ukaž ho vyučujícímu:</p><div class="cislo">${esc(zv.k)}</div>`, 'vit')) : strana(`<h1>Konec hry</h1><div class="post">${fig(look)}</div><p>Vítězové jsou na plátně. Příště to můžeš být ty.</p><a class="b" href="./" style="text-decoration:none">Trénovat v Šichtě</a>`);
}
function otazka(s) {
  strana(`<b>${ven ? 'Mimo hru, tipuješ pro čest' : `${s.i + 1}. kolo, ve hře ${s.z | 0}`}</b><div class="cas"><div class="casb"><i></i></div><b id="sek">${s.s | 0}</b></div><h3>${txt(s.t)}</h3>${s.ob ? '<p class="poz">Obrázek je na plátně.</p>' : ''}${(s.o || []).slice(0, 4).map((o, j) => `<button class="mo p${j}" data-j="${j}"><b>${PIS[j]}</b><span>${txt(o)}</span></button>`).join('')}<p id="hl" role="status"></p>`);
  const t0 = Date.now(), M = $$('.mo'), zam = () => M.forEach(b => b.disabled = true);
  const oznac = j => { zam(); M[j].classList.add('vy'); $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.'; };
  if (s.i in moje) oznac(moje[s.i]);
  M.forEach((b, j) => b.onclick = async () => { oznac(j); brnk(15); $('#hl').textContent = 'Odesílám…';
    for (let i = 0; i < 4; i++) try { await Sit.zapis(`${kod}/odp/${s.i}/${Sit.uid}`, {o: j, t: {'.sv': 'timestamp'}}); moje[s.i] = j; if ($('#hl')) $('#hl').textContent = 'Zapsáno. Čekáme na ostatní.'; return; } catch (e) { if (e.kod) { if ($('#hl')) $('#hl').textContent = 'Odpověď už server nepřijal.'; return; } await new Promise(r => setTimeout(r, 500)); }
    if ($('#hl')) $('#hl').textContent = 'Nejde odeslat, zkontroluj připojení.'; });
  cas = setInterval(() => { const z = s.s - (Date.now() - t0) / 1000, e = $('.casb i'), c = $('#sek'); if (e) { e.style.width = Math.max(0, z / s.s * 100) + '%'; e.parentNode.classList.toggle('malo', z < 5); } if (c) { c.textContent = Math.max(0, Math.ceil(z)); c.classList.toggle('malo', z < 5); } if (z <= 0) { clearInterval(cas); zam(); if (!(s.i in moje)) $('#hl').textContent = ven ? 'Čas vypršel.' : 'Čas vypršel, to se počítá jako špatně.'; } }, 100);
}
vstup();
})();
