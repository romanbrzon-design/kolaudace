/* Sdílené struktury a vyhodnocení otázek (stejný formát jako v Chytrolíncích) */
const ROOMS = [];
const SCENES = {};

const Q = {
  typ(q) { return q.c ? 'c' : q.m ? 'm' : 'n'; },
  // čísla: čárka i tečka, mezery jako oddělovač tisíců
  num(s) { const v = parseFloat(String(s).replace(/\s|\u00a0/g, '').replace(',', '.')); return isNaN(v) ? null : v; },
  spravne(q, odp) {
    const t = Q.typ(q);
    if (t === 'c') return odp === q.c[0];
    if (t === 'n') {
      const v = Q.num(odp); if (v === null) return false;
      const [od, doo] = q.r || [q.n, q.n];
      return v >= od - 1e-9 && v <= doo + 1e-9;
    }
    // více správných: vybrané musí být jen správné; bez any musí být všechny správné
    const sel = new Set(odp || []);
    if (!sel.size || [...sel].some(o => !q.m.includes(o))) return false;
    return q.any ? true : q.m.every(o => sel.has(o));
  },
  text(q) {
    const t = Q.typ(q);
    if (t === 'c') return q.c[0];
    if (t === 'n') return `${String(q.n).replace('.', ',')} ${q.u || ''}`.trim();
    return q.m.join(' · ');
  },
  michej(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
};

const Ulozeni = {
  klic: 'kolaudace.v1',
  nacti() { try { return JSON.parse(localStorage.getItem(this.klic)) || {}; } catch (e) { return {}; } },
  uloz(d) { try { localStorage.setItem(this.klic, JSON.stringify(d)); } catch (e) {} }
};
