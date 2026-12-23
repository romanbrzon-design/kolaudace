/* Přednášková vyřazovačka – spojení s Firebase Realtime Database přes REST (bez knihoven).
   Zapnutí: vyplňte dvě hodnoty z konzole Firebase. Obě jsou určené do veřejné stránky, tajné nejsou;
   přístup hlídají pravidla v pravidla-firebase.json. Dokud jsou prázdné, jede jen zkouška nanečisto. */
const SERVER = window.SERVER_TEST || {
  url: 'https://sichta-7d2db-default-rtdb.europe-west1.firebasedatabase.app',
  klic: 'AIzaSyDJC-ccvJqwm-_tuenWP-ra2yEb1ligwoc'   // Web API Key (Nastavení projektu → Obecné)
};
const Sit = {
  uid: null, token: null, konec: 0,
  async prihlas() {
    if (SERVER.token) { ({uid: this.uid, token: this.token} = SERVER.token()); return; }
    try { const s = JSON.parse(localStorage.getItem('sichta.prihlaseni')); if (s && s.konec > Date.now() + 25 * 6e4 && s.url === SERVER.url) return void Object.assign(this, s); } catch (e) {}
    const o = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + encodeURIComponent(SERVER.klic), {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"returnSecureToken":true}'});
    if (!o.ok) throw new Error('Přihlášení se nepovedlo (' + o.status + ')');
    const d = await o.json(); this.uid = d.localId; this.token = d.idToken; this.konec = Date.now() + d.expiresIn * 1000;
    try { localStorage.setItem('sichta.prihlaseni', JSON.stringify({uid: this.uid, token: this.token, konec: this.konec, url: SERVER.url})); } catch (e) {}
  },
  /* cesta začínající lomítkem vede od kořene databáze, ostatní do místností */
  adr(c) { return `${SERVER.url.replace(/\/+$/, '')}${c[0] === '/' ? c : '/mistnosti/' + c}.json?auth=${this.token}${SERVER.ns ? '&ns=' + SERVER.ns : ''}`; },
  async zapis(c, v, m = 'PUT') { const o = await fetch(this.adr(c), {method: v === null ? 'DELETE' : m, body: v === null ? undefined : JSON.stringify(v)}); if (!o.ok) throw Object.assign(new Error('Zápis odmítnut'), {kod: o.status}); return o.json(); },
  async cti(c) { const o = await fetch(this.adr(c)); if (!o.ok) throw Object.assign(new Error('Čtení odmítnuto'), {kod: o.status}); return o.json(); },
  /* živý odběr větve: drží kopii stromu a po každé změně zavolá cb(strom) */
  sleduj(c, cb, stav = () => {}) {
    let strom = null, es, zavreno = false;
    const uprav = (p, d, slouc) => { const k = p.split('/').filter(Boolean);
      if (!k.length) { strom = slouc ? Object.assign(strom || {}, d) : d; } else { if (!strom || typeof strom !== 'object') strom = {}; let u = strom; k.slice(0, -1).forEach(x => u = u[x] = u[x] && typeof u[x] === 'object' ? u[x] : {}); const z = k[k.length - 1];
        if (slouc) u[z] = Object.assign(u[z] || {}, d); else if (d === null) delete u[z]; else u[z] = d; } };
    const otevri = () => { es = new EventSource(this.adr(c));
      es.addEventListener('put', e => { const m = JSON.parse(e.data); uprav(m.path, m.data); stav(true); cb(strom); });
      es.addEventListener('patch', e => { const m = JSON.parse(e.data); uprav(m.path, m.data, true); cb(strom); });
      es.onerror = () => { stav(false); if (es.readyState === 2 && !zavreno) setTimeout(otevri, 2000); }; };
    otevri(); return () => { zavreno = true; es.close(); };
  }
};
