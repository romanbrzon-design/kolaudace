/* Přednášková vyřazovačka – spojení s Firebase Realtime Database přes REST (bez knihoven).
   Zapnutí: vyplňte dvě hodnoty z konzole Firebase. Obě jsou určené do veřejné stránky, tajné nejsou;
   přístup hlídají pravidla v pravidla-firebase.json. Dokud jsou prázdné, jede jen zkouška nanečisto. */
const SERVER = window.SERVER_TEST || {
  url: 'https://sichta-7d2db-default-rtdb.europe-west1.firebasedatabase.app',
  klic: 'AIzaSyDJC-ccvJqwm-_tuenWP-ra2yEb1ligwoc'   // Web API Key (Nastavení projektu → Obecné)
};
/* Heslo k otevření místnosti pro studenty. Teď vypnuté, aby si hru mohl vyzkoušet každý. Zapnutí před ostrou přednáškou:
   tady true, zveřejnit a po 10 minutách nahrát do Firebase pravidla-firebase-heslo.json (vypnutí opačně, první jdou pravidla-firebase.json). */
const HESLO_MISTNOST = window.HESLO_TEST ?? false;
const Sit = {
  uid: null, token: null, konec: 0,
  async prihlas() {
    if (SERVER.token) { ({uid: this.uid, token: this.token} = SERVER.token()); return; }
    let s = null; try { s = JSON.parse(localStorage.getItem('sichta.prihlaseni')); } catch (e) {} if (s && s.url !== SERVER.url) s = null;
    if (s && s.konec > Date.now() + 25 * 6e4) return void Object.assign(this, s);
    const posli = (adresa, hlava, telo) => fetch(`${adresa}?key=${encodeURIComponent(SERVER.klic)}`, {method: 'POST', headers: {'Content-Type': hlava}, body: telo});
    /* Firebase dovolí z jedné sítě jen 100 nových přihlášení za hodinu, proto se telefon hlásí stále stejným a jen ho prodlužuje */
    if (s && s.obnova) { const o = await posli('https://securetoken.googleapis.com/v1/token', 'application/x-www-form-urlencoded', 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(s.obnova)); if (o.ok) { const d = await o.json(); return this.uloz(d.user_id, d.id_token, d.expires_in, d.refresh_token); } }
    const o = await posli('https://identitytoolkit.googleapis.com/v1/accounts:signUp', 'application/json', '{"returnSecureToken":true}');
    if (!o.ok) throw new Error('Přihlášení se nepovedlo (' + o.status + ')');
    const d = await o.json(); this.uloz(d.localId, d.idToken, d.expiresIn, d.refreshToken);
  },
  uloz(uid, token, platnost, obnova) { Object.assign(this, {uid, token, konec: Date.now() + platnost * 1000}); try { localStorage.setItem('sichta.prihlaseni', JSON.stringify({uid, token, konec: this.konec, obnova, url: SERVER.url})); } catch (e) {}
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
