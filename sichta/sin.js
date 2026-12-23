/* Síň slávy vyřazovačky: kdo se umístil, zůstává tu s postavou a přezdívkou. Čte každý přihlášený telefon,
   zapisuje a maže jen počítač, na kterém vyučující zadal svoje heslo (hlídají to pravidla databáze).
   Se zapnutým HESLO_MISTNOST (server.js) stejné heslo otevírá i místnost pro studenty. */
const SinSlavy = (() => {
  const KLIC = 'sichta.sin', esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const heslo = () => { try { return localStorage.getItem(KLIC) || ''; } catch (e) { return ''; } };
  /* stálá značka telefonu, aby se opakovaný vítěz poznal i za týden; nic jiného o něm neříká */
  const ja = () => { try { let z = localStorage.getItem('sichta.id'); if (!z) localStorage.setItem('sichta.id', z = Array.from(crypto.getRandomValues(new Uint8Array(9)), b => b.toString(36).padStart(2, '0')).join('')); return z; } catch (e) { return ''; } };
  const odmitnuto = e => e.kod === 401 || e.kod === 403;
  /* Heslo zadané ve formuláři (zaloz) se při prvním použití stane heslem vyučujícího, každé další se s ním porovná. Zapamatované heslo nové nikdy nezaloží, aby po smazání v konzoli neožilo to staré. Anonymní přihlášení se časem mění, proto si počítač heslo pamatuje. */
  async function over(h, zaloz) {
    let nove = false; if (zaloz) try { await Sit.zapis('/sprava/heslo', h); nove = true; } catch (e) { if (!odmitnuto(e)) throw e; }
    try { await Sit.zapis('/sprava/ucitele/' + Sit.uid, h); } catch (e) { if (odmitnuto(e)) { e.heslo = true; try { localStorage.removeItem(KLIC); } catch (x) {} } throw e; }
    try { localStorage.setItem(KLIC, h); } catch (e) {} return nove;
  }
  async function zapis(hra, vitezove, celkem) {
    if (!vitezove.length) return 0; await over(heslo()); const d = Date.now(), v = {};
    vitezove.forEach(x => v[`${hra}-${x.m}`] = Object.assign({n: x.n, l: lookText(x.l), m: x.m, d, c: celkem}, x.z ? {u: x.z} : {}));
    await Sit.zapis('/sin', v, 'PATCH'); return vitezove.length;
  }
  const smaz = async id => { await over(heslo()); await Sit.zapis('/sin/' + id, null); };
  /* zadání hesla; hotovo(true) znamená, že heslo vzniklo právě teď */
  function formular(box, hotovo) {
    box.innerHTML = `<form class="sinh"><label>${HESLO_MISTNOST ? 'Heslo pro vyučující' : 'Heslo k síni slávy'}<input class="t" type="password" minlength="6" maxlength="60" required autocomplete="off"></label><button class="b s">Ověřit</button><p role="status">Zadává ho jen vyučující, na každém počítači jednou. ${HESLO_MISTNOST ? 'Otevírá místnost pro studenty a zapisuje' : 'Zapisuje'} vítěze do síně slávy.</p></form>`;
    const f = box.querySelector('form'), p = f.querySelector('p'), b = f.querySelector('button');
    f.onsubmit = async e => { e.preventDefault(); b.disabled = true; p.textContent = 'Ověřuji…';
      try { if (!Sit.token) await Sit.prihlas(); hotovo(await over(f.querySelector('input').value, true)); } catch (x) { b.disabled = false; p.textContent = odmitnuto(x) ? 'Heslo nesedí.' : 'Spojení se nepovedlo. Zkuste to znovu.'; } };
  }
  /* hry od nejnovější, v každé pořadí na stupních */
  function hry(data) {
    const H = {}, kolikrat = {}; Object.entries(data || {}).forEach(([id, x]) => { const r = id.replace(/-\d+$/, ''); (H[r] = H[r] || {d: x.d, c: x.c, v: []}).v.push(Object.assign({id}, x)); if (x.u) kolikrat[x.u] = (kolikrat[x.u] || 0) + 1; });
    return Object.values(H).sort((a, b) => b.d - a.d).map(h => { h.v.sort((a, b) => a.m - b.m); h.v.forEach(x => x.krat = kolikrat[x.u] || 1); return h; });
  }
  const vyska = {1: 78, 2: 54, 3: 36}, stupen = {1: 2, 2: 1, 3: 3};
  const karta = (h, ja, nova) => `<section class="sink ${nova ? 'nova' : ''}"><h2>${new Date(h.d).toLocaleDateString('cs-CZ', {day: 'numeric', month: 'long', year: 'numeric'})}</h2>${h.c ? `<p>Počet hráčů: ${h.c | 0}</p>` : ''}<div class="sins">${h.v.map(x => `<div style="order:${stupen[x.m] || x.m}" class="${x.u && x.u === ja ? 'ja' : ''}">${figurka(lookZ(x.l), 'rad')}<b>${esc(x.n)}</b>${x.krat > 1 ? `<small>${x.krat}× v síni slávy</small>` : ''}<i style="height:${vyska[x.m] || 30}px">${x.m | 0}</i><button class="b w s" data-smaz="${esc(x.id)}" hidden>Odebrat</button></div>`).join('')}</div></section>`;
  /* ukázka, dokud není připojený server */
  const ukazka = () => { const J = ['Krokev', 'Eliška', 'Trám', 'Klára', 'Betonář', 'Štuk', 'Verča', 'Malta', 'Kuba'], v = {}, l = J.map((n, i) => `${i % 5}.${i % 7}.${(i * 3) % 7}.${i % 6}.${i % 4}.h1.v0.n0.p0.${(i * 5) % 7}`);
    [[0, 1, 2], [3, 0, 4], [5, 6, 7]].forEach((t, w) => t.forEach((j, m) => v[`u${w}-${m + 1}`] = {n: J[j], l: l[j], m: m + 1, d: Date.now() - (w * 7 + 1) * 864e5, c: 40 - w * 3, u: 'u' + j})); return v; };
  async function stranka(app) {
    const zivy = !!SERVER.url, obal = v => app.innerHTML = `<main class="sin"><header><h1>Síň slávy</h1><div class="rad"><button class="b w s" id="zpet">Zpět</button>${zivy && heslo() ? '<button class="b w s" id="upr">Upravit</button>' : ''}</div></header>${v}</main>`;
    const zpet = () => document.querySelector('#zpet').onclick = () => history.length > 1 ? history.back() : location.href = './';
    obal('<p>Načítám…</p>'); zpet(); let d;
    try { if (zivy) { await Sit.prihlas(); d = await Sit.cti('/sin'); } else d = ukazka(); } catch (e) { obal('<p class="poz">Síň slávy se nepodařilo načíst. Zkontroluj připojení a obnov stránku.</p>'); return zpet(); }
    const h = hry(d); obal(`${zivy ? '' : '<p class="poz">Tohle je ukázka s vymyšlenými hráči. Skuteční vítězové se začnou zapisovat, až bude připojený server.</p>'}${h.length ? `<div class="sing">${h.map((x, i) => karta(x, ja(), !i)).join('')}</div>` : '<p>Zatím je prázdná. První jména přibudou po nejbližší vyřazovačce.</p>'}`); zpet();
    if (document.querySelector('#upr')) document.querySelector('#upr').onclick = () => document.querySelectorAll('[data-smaz]').forEach(b => { b.hidden = !b.hidden; b.textContent = 'Odebrat'; delete b.dataset.jo; });
    document.querySelectorAll('[data-smaz]').forEach(b => b.onclick = async () => { if (!b.dataset.jo) { b.dataset.jo = 1; b.textContent = 'Opravdu?'; return; } b.disabled = true; try { await smaz(b.dataset.smaz); stranka(app); } catch (e) { b.disabled = false; b.textContent = 'Nepovedlo se'; delete b.dataset.jo; } });
  }
  return {heslo, over, ja, zapis, formular, stranka};
})();
