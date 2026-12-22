/* Kalkulačka k počítacím úlohám. Výraz se vyhodnocuje vlastním rozborem, ne přes eval. */
const POCITACI = new Set(['12a', '12b', '12c', '24', 'P04-11', 'P07-11', 'P07-13', 'P12-02', 'P12-25', 'P13-13', 'P13-27', 'TT-T02-11', 'TT-T07-05', 'TT-T11-06', 'TT-E05-07', 'T09-08']);
const pocitaci = q => !!q.gen && q.gen !== 'detail' || POCITACI.has(q.k);
/* spočítá výraz se znaky + − × ÷ ( ) a √, vrátí číslo, nebo null, když výraz nedává smysl */
function spocitej(t) {
  t = t.replace(/\s/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'); let i = 0;
  const clen = () => {
    if (t[i] === '-') { i++; return -clen(); }
    if (t[i] === '√') { i++; return Math.sqrt(clen()); }
    if (t[i] === '(') { i++; const v = soucet(); if (t[i] === ')') i++; else if (i < t.length) throw 0; return v; }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(t.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const soucin = () => { let v = clen(); for (;;) { if (t[i] === '*') { i++; v *= clen(); } else if (t[i] === '/') { i++; v /= clen(); } else if (t[i] === '(' || t[i] === '√') v *= clen(); else return v; } };
  const soucet = () => { let v = soucin(); for (;;) { if (t[i] === '+') { i++; v += soucin(); } else if (t[i] === '-') { i++; v -= soucin(); } else return v; } };
  try { const v = soucet(); return i === t.length && Number.isFinite(v) ? +v.toPrecision(12) : null; } catch (e) { return null; }
}
const cisloCz = (v, d = 6) => String(+v.toFixed(d)).replace('.', ',');
/* vykreslí kalkulačku do prvku e; vloz(text) dostane výsledek, když ho hráč chce použít jako odpověď */
function kalkulacka(e, vloz) {
  let v = '', po = false; const KL = ['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '√', '⌫'];
  e.innerHTML = `<div class="kdis" aria-live="polite"><span></span><b></b></div><div class="kkl">${KL.map(k => `<button class="${/[\d,]/.test(k) ? '' : 'op'}" data-k="${k}"${{'⌫': ' aria-label="Smazat znak"', C: ' aria-label="Vymazat vše"', '√': ' aria-label="Odmocnina"'}[k] || ''}>${k}</button>`).join('')}</div><div class="kdol"><button data-k="=">=</button>${vloz ? '<button class="vl" disabled>Použít jako odpověď</button>' : ''}</div>`;
  const s = e.querySelector('span'), b = e.querySelector('b'), vl = e.querySelector('.vl');
  const kresli = () => { const r = v ? spocitej(v) : null; s.textContent = v || '0'; b.textContent = r === null || String(r) === v.replace(',', '.') ? '' : '= ' + cisloCz(r); if (vl) vl.disabled = r === null || r < 0; };
  const stisk = k => {
    if (k === 'C') v = ''; else if (k === '⌫') v = v.slice(0, -1);
    else if (k === '=') { const r = spocitej(v); if (r === null) return; v = cisloCz(r).replace('-', '−'); po = true; return kresli(); }
    else { if (po && /[\d,(√]/.test(k)) v = ''; if (/[+×÷−]/.test(k) && /[+×÷−]$/.test(v)) v = v.slice(0, -1); if (v.length < 40) v += k; }
    po = false; kresli(); };
  e.addEventListener('click', x => { const k = x.target.closest('[data-k]'); if (k) stisk(k.dataset.k); });
  if (vl) vl.onclick = () => vloz(cisloCz(spocitej(v), 2));
  kresli(); return stisk;
}
