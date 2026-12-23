/* Šichta – kreslení „tuší“ ve stylu starého novinového komiksu.
   Z obyčejné SVG cesty udělá obrys štětcem proměnné šířky, šrafuru nebo plochu.
   Čisté výpočty bez DOM; stejná cesta dává vždy stejnou čáru, výsledky se pamatují. */
const TUS = (() => {
  const INK = '#1d1a18', f = n => +n.toFixed(1), mem = new Map();
  /* cesta → lomené čáry [{p: [[x, y]…], z: uzavřená}] */
  function lom(d, krok = 4) {
    const t = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || [], out = [];
    let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, cur = null;
    const n = () => +t[i++], bod = (a, b) => { cur.p.push([a, b]); x = a; y = b; };
    const cara = (a, b) => { const k = Math.max(1, Math.ceil(Math.hypot(a - x, b - y) / krok)), x0 = x, y0 = y; for (let j = 1; j <= k; j++) bod(x0 + (a - x0) * j / k, y0 + (b - y0) * j / k); };
    const kub = (a, b, e, g, u, v) => { const x0 = x, y0 = y, k = Math.max(3, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(e - a, g - b) + Math.hypot(u - e, v - g)) / krok * .9));
      for (let j = 1; j <= k; j++) { const s = j / k, m = 1 - s; bod(m * m * m * x0 + 3 * m * m * s * a + 3 * m * s * s * e + s * s * s * u, m * m * m * y0 + 3 * m * m * s * b + 3 * m * s * s * g + s * s * s * v); } px = e; py = g; };
    const oblouk = (rx, ry, fi, vel, sm, u, v) => { // převod na střed dle SVG
      const x0 = x, y0 = y, q = fi * Math.PI / 180, C = Math.cos(q), S = Math.sin(q), dx = (x0 - u) / 2, dy = (y0 - v) / 2, a = C * dx + S * dy, b = -S * dx + C * dy;
      if (!rx || !ry) return cara(u, v); const L = a * a / rx / rx + b * b / ry / ry; if (L > 1) { rx *= Math.sqrt(L); ry *= Math.sqrt(L); }
      const k = (vel === sm ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), cx = k * rx * b / ry, cy = -k * ry * a / rx;
      const mx = C * cx - S * cy + (x0 + u) / 2, my = S * cx + C * cy + (y0 + v) / 2, t1 = Math.atan2((b - cy) / ry, (a - cx) / rx); let dt = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - t1;
      if (sm && dt < 0) dt += 2 * Math.PI; if (!sm && dt > 0) dt -= 2 * Math.PI; const m = Math.max(4, Math.ceil(Math.abs(dt) * Math.max(rx, ry) / krok));
      for (let j = 1; j <= m; j++) { const T = t1 + dt * j / m, X = rx * Math.cos(T), Y = ry * Math.sin(T); bod(C * X - S * Y + mx, S * X + C * Y + my); } };
    while (i < t.length) {
      if (/[a-zA-Z]/.test(t[i])) c = t[i++];
      const r = c === c.toLowerCase(), C = c.toUpperCase(), ox = r ? x : 0, oy = r ? y : 0;
      if (C === 'Z') { if (cur) { cara(sx, sy); cur.z = 1; } x = sx; y = sy; cur = null; continue; }
      if (C === 'M') { x = sx = n() + ox; y = sy = n() + oy; cur = {p: [[x, y]], z: 0}; out.push(cur); c = r ? 'l' : 'L'; px = x; py = y; continue; }
      if (!cur) { cur = {p: [[x, y]], z: 0}; out.push(cur); }
      if (C === 'L') { cara(n() + ox, n() + oy); px = x; py = y; }
      else if (C === 'H') { cara(n() + ox, y); px = x; py = y; }
      else if (C === 'V') { cara(x, n() + oy); px = x; py = y; }
      else if (C === 'C') kub(n() + ox, n() + oy, n() + ox, n() + oy, n() + ox, n() + oy);
      else if (C === 'S') kub(2 * x - px, 2 * y - py, n() + ox, n() + oy, n() + ox, n() + oy);
      else if (C === 'Q' || C === 'T') { const a = C === 'Q' ? n() + ox : 2 * x - px, b = C === 'Q' ? n() + oy : 2 * y - py, u = n() + ox, v = n() + oy, x0 = x, y0 = y; kub(x0 + (a - x0) * 2 / 3, y0 + (b - y0) * 2 / 3, u + (a - u) * 2 / 3, v + (b - v) * 2 / 3, u, v); px = a; py = b; }
      else if (C === 'A') { oblouk(Math.abs(n()), Math.abs(n()), n(), n() ? 1 : 0, n() ? 1 : 0, n() + ox, n() + oy); px = x; py = y; }
      else i++;
    }
    return out;
  }
  const nah = d => { let h = 7; for (let i = 0; i < d.length; i++) h = (h * 31 + d.charCodeAt(i)) >>> 0; return () => (h = (h * 16807 + 11) % 2147483647) / 2147483647; };
  function tah(P, w, z, R) { // jeden tah štětcem
    const n = P.length, L = [], Q = [], a1 = R() * 6.28, a2 = R() * 6.28; if (n < 2) return '';
    for (let i = 0; i < n; i++) {
      const a = P[i ? i - 1 : z ? n - 2 : 0], b = P[i < n - 1 ? i + 1 : z ? 1 : n - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l, t = i / (n - 1);
      const k = (z ? 1 : Math.pow(Math.sin(Math.PI * Math.min(.96, Math.max(.04, t))), .5)) * (.8 + .2 * Math.sin(a1 + i * .13) + .36 * Math.max(0, -x * .35 - y * .1 + .2)), h = w * k / 2, o = w * .1 * Math.sin(a2 + i * .25);
      L.push([P[i][0] - y * (h + o), P[i][1] + x * (h + o)]); Q.push([P[i][0] + y * (h - o), P[i][1] - x * (h - o)]);
    }
    const sp = B => B.map(p => f(p[0]) + ' ' + f(p[1])).join('L');
    return z ? `M${sp(L)}ZM${sp(Q.reverse())}Z` : `M${sp(L.concat(Q.reverse()))}Z`;
  }
  function mez(k, fn) { let v = mem.get(k); if (v === undefined) { if (mem.size > 6000) mem.clear(); mem.set(k, v = fn()); } return v; }
  const obrys = (d, w, krok) => mez(`o${w}|${krok}|${d}`, () => { const R = nah(d); return lom(d, krok).map(c => tah(c.p, w, c.z, R)).join(''); });
  const plocha = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`;
  /* sada nástrojů pro danou tloušťku; krok = hustota bodů */
  function pero(w0, krok = 4, inkB = INK) {
    const ink = (d, w = w0, c = inkB) => `<path d="${obrys(d, w, krok)}" fill="${c}"/>`;
    const sh = (d, c, w = w0) => plocha(d, c) + ink(d, w);
    const cerna = d => plocha(d, inkB);
    const kr = (x, y, a, b = a) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`;
    /* šrafura: rovnoběžné tahy oříznuté tvarem */
    const sraf = (d, uhel, mezera, w = w0 * .45, c = inkB) => `<path d="${mez(`s${uhel}|${mezera}|${w}|${d}`, () => {
      const R = nah(d), V = lom(d, krok * 1.5).map(o => o.p), C = Math.cos(uhel), S = Math.sin(uhel), T = V.map(p => p.map(([x, y]) => [x * C + y * S, -x * S + y * C])); let m = 1e9, M = -1e9, s = '';
      T.forEach(p => p.forEach(q => { m = Math.min(m, q[1]); M = Math.max(M, q[1]); }));
      for (let y = m + mezera * .5; y < M; y += mezera * (.8 + .4 * R())) { const X = []; T.forEach(p => { for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; if (a[1] > y !== b[1] > y) X.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } }); X.sort((a, b) => a - b);
        for (let i = 0; i + 1 < X.length; i += 2) if (X[i + 1] - X[i] > w * 1.5) { const Q = [], n = Math.max(2, Math.ceil((X[i + 1] - X[i]) / krok / 2)); for (let j = 0; j <= n; j++) { const x = X[i] + (X[i + 1] - X[i]) * j / n; Q.push([x * C - y * S, x * S + y * C]); } s += tah(Q, w, 0, R); } }
      return s; })}" fill="${c}"/>`;
    /* končetina: osa s poloměry [[x, y, r]…] → cesta se zaoblenými konci */
    const konc = A => mez('k' + A.join(), () => { const P = [], n = A.length, g = i => A[Math.max(0, Math.min(n - 1, i))];
      for (let i = 0; i < n - 1; i++) for (let k = 0; k < 8; k++) { const t = k / 8, a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); P.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t))); }
      P.push(A[n - 1]); const L = [], Q = [], m = P.length - 1; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(m, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[0] - a[0]) / l, y = (b[1] - a[1]) / l; L.push([p[0] - y * p[2], p[1] + x * p[2]]); Q.push([p[0] + y * p[2], p[1] - x * p[2]]); });
      const cap = (p, z) => { const o = Math.atan2(z[1] - p[1], z[0] - p[0]); return [1, 2, 3, 4, 5].map(k => [p[0] + Math.cos(o - Math.PI * k / 6) * p[2], p[1] + Math.sin(o - Math.PI * k / 6) * p[2]]); };
      return 'M' + L.concat(cap(P[m], L[m]), Q.slice().reverse(), cap(P[0], Q[0])).map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z'; });
    return {ink, sh, cerna, kr, sraf, konc, plocha, ud: (A, c, w) => sh(konc(A), c, w)};
  }
  return {INK, pero, mez};
})();
