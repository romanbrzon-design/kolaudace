const fs = require('fs'), vm = require('vm');
const dir = '/home/user/romanbrzon-design/pocitaci-hrdinove/src/';
const out = [];
function arrays(src) {           // najde literály polí objektů s klíčem q
  const res = []; let i = 0;
  const re = /\[\s*\{/g; let mm;
  while ((mm = re.exec(src))) { i = mm.index;
    let d = 0, j = i, str = null;
    for (; j < src.length; j++) { const c = src[j];
      if (str) { if (c === '\\') { j++; continue; } if (c === str) str = null; continue; }
      if (c === '"' || c === "'" || c === '`') { str = c; continue; }
      if (c === '[') d++; else if (c === ']') { d--; if (!d) break; } }
    const lit = src.slice(i, j + 1);
    if (/\bq\s*["']?\s*:/.test(lit.slice(0, 300))) { try { const a = vm.runInNewContext('(' + lit + ')'); if (Array.isArray(a) && a[0] && a[0].q) res.push(a); } catch (e) { } }
    re.lastIndex = j + 1;
  }
  return res;
}
{ const src = fs.readFileSync(dir + 'part_vs.js', 'utf8'); const a = src.indexOf('const VS_Q = ['), b = src.indexOf('\n];', a); vm.runInNewContext('(' + src.slice(a + 13, b + 2) + ')').forEach(q => out.push({...q, _f: 'part_vs.js'})); }
for (const f of [ 'part_vs4.js', 'part_vs5.js', 'part_vs6.js', 'part_vs7.js', 'part_vs3.js']) {
  const src = fs.readFileSync(dir + f, 'utf8');
  for (const a of arrays(src)) for (const q of a) out.push({...q, _f: f});
}
const by = {}; out.forEach(q => { by[q._f] = (by[q._f] || 0) + 1; });
console.log(out.length, by);
const t = {}; out.forEach(q => { t[q.t] = (t[q.t] || 0) + 1; }); console.log(t);
console.log('s obrazkem', out.filter(q => q.vp).length, 'typy', JSON.stringify(out.reduce((a, q) => { const k = q.c ? 'c' : q.m ? 'm' : q.n !== undefined ? 'n' : '?' + Object.keys(q).join(); a[k] = (a[k] || 0) + 1; return a; }, {})));
fs.writeFileSync('/tmp/bank/all.json', JSON.stringify(out));
