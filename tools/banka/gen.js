const fs = require('fs'), vm = require('vm');
const src7 = fs.readFileSync('/home/user/romanbrzon-design/pocitaci-hrdinove/src/part_vs7.js', 'utf8');
const a = src7.indexOf('const VS_TT_SVG = '), b = src7.indexOf('};', a);
const SVG = vm.runInNewContext('(' + src7.slice(a + 18, b + 1) + ')');
const all = require('./all.json');
const faze = q => {
  const k = q.k, t = q.t;
  if (t === 'zaklady' || t === 'hydro') return 'm1';
  if (t === 'zdivo') return 'm2';
  if (/^Z04-/.test(k) || t === 'stropy') return 'm3';
  if (/^Z06-/.test(k) || k === '29') return 'm4';
  if (t === 'okna') return 'm5';
  if (t === 'schody' || t === 'zabradli' || t === 'podlahy' || t === 'akustika' || /^Z05-/.test(k)) return 'm6';
  if (/^tzb_/.test(t)) return 'm7';
  if (t === 'fasady' || t === 'teplo') return 'm8';
  if (t === 'konstr') return /hydroiz|izolac/.test(q.q) ? 'm1' : 'm8';
  return 'finale';      // úvod, předpisy, bezbariérovost, LCA
};
const used = new Set();
const out = all.map(q => {
  const o = {k: q.k, t: q.t, f: faze(q), q: q.q};
  for (const x of ['c', 'n', 'u', 'r', 'm', 'w', 'any', 'x']) if (q[x] !== undefined) o[x] = q[x];
  if (q.vp) { if (q.vp[0] === 'tzbfoto') o.img = 'img/banka/tzb/' + q.vp[1] + '.webp'; else if (q.vp[0] === 'ttimg') { o.svg = q.vp[1]; used.add(q.vp[1]); } }
  return o;
});
// obrázkové úlohy (part_vs3.js) a generované výpočty (part_vs2.js)
const O = require('./obr.js'); out.push(...O.obr);
const FV = {vyska: 'm6', pocet: 'm6', sirka: 'm6', rameno: 'm6', kv: 'm6', spad: 'm7', procenta: 'm7', meritko: 'finale', vykres: 'finale', napeti: 'm1', patka: 'm1', pas: 'm1', ryha: 'm1', odpor: 'm8', izolace: 'm8', u: 'm8', deska: 'm3', tvarnice: 'm2'};
const src2 = fs.readFileSync('/home/user/romanbrzon-design/pocitaci-hrdinove/src/part_vs2.js', 'utf8');
const ids = Object.keys(vm.runInNewContext(src2.slice(src2.indexOf('const VS_CALC'), src2.indexOf('\n};', src2.indexOf('const VS_CALC')) + 3) + ';VS_CALC'));
for (const id of ids) out.push({k: 'V-' + id, t: 'vypocty', f: FV[id], q: 'Výpočet (' + id + ')', gen: id});
out.push({k: 'V-detail', t: 'stav', f: 'm1', q: 'Co je na detailu špatně?', gen: 'detail'});
fs.writeFileSync('/home/user/kolaudace/src/vypocty.js',
`/* Generované výpočty a detail s chybami z Chytrolínců (pocitaci-hrdinove/src/part_vs2.js a part_vs3.js), převzato ${new Date().toISOString().slice(0, 10)}.
   Generuje /tmp/bank/gen.js. Otázka v BANKA s polem gen se před zobrazením rozbalí funkcí rozbal(q): pokaždé jiná čísla. */
const R = Math.random;
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = arr => arr[Math.floor(R() * arr.length)];
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pickN(arr,n){ return shuffle(arr.slice()).slice(0,n); }
${src2.slice(src2.indexOf('const vsN'), src2.indexOf('\n};', src2.indexOf('const VS_CALC')) + 4)}
const VS_DET_BAD = ${JSON.stringify(O.DET_BAD)};
const VS_DET_OK = ${JSON.stringify(O.DET_OK)};
function rozbal(q) {
  if (q.pool) return Object.assign({}, q, {c: [q.c[0], ...pickN(q.pool, 3)]});
  if (!q.gen) return q;
  if (q.gen === 'detail') { const g = pickN(VS_DET_BAD, 3), ok = pickN(VS_DET_OK, 2);
    return Object.assign({}, q, {vp: ['detail'], m: g, w: ok, x: 'Projdi si postupně založení, izolace, tloušťky a podlahu. V nabídce jsou <b>tři chyby</b>. Chybou <b>není</b>: ' + ok.map(x => x.charAt(0).toLowerCase() + x.slice(1)).join(' ani ') + '.'}); }
  const r = VS_CALC[q.gen]();
  if (Array.isArray(r)) { const [t, a, u, x] = r; return Object.assign({}, q, {q: t, n: a, u, x}); }
  return Object.assign({}, q, {q: r.q, c: [r.good, ...r.set.filter(s => s !== r.good)], x: r.ex});
}
`);
const svg = {}; used.forEach(id => { svg[id] = SVG[id]; });
const cnt = {}; out.forEach(q => { cnt[q.f] = (cnt[q.f] || 0) + 1; }); console.log(cnt, Object.keys(svg).length, JSON.stringify(svg).length);
const tz = {}; out.filter(q => q.img).forEach(q => tz[q.img] = 1); console.log(Object.keys(tz).length);
fs.writeFileSync('/home/user/kolaudace/src/banka.js',
`/* Banka otázek z Chytrolínců (romanbrzon-design/pocitaci-hrdinove, src/part_vs*.js), převzato ${new Date().toISOString().slice(0, 10)}.
   k = ID otázky v Chytrolíncích, t = téma tam, f = fáze stavby v Kolaudaci (finale = předpisy, bezbariérovost, LCA…).
   img = obrázek z přednášek TZB, svg = kresba z tepelné techniky (BANKA_SVG). Nepřepisovat ručně – generuje /tmp/bank/gen.js. */
const BANKA = ${JSON.stringify(out)};
const BANKA_SVG = ${JSON.stringify(svg)};
`);
