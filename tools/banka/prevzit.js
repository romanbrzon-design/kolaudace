/* Převezme banku stavařských otázek z hotového index.html Chytrolínců (tam je Romanova opravená sada).
   Použití: node tools/banka/prevzit.js <cesta k index.html Chytrolínců> [popis verze]
   Přepíše src/banka.js a src/vypocty.js. Vypíše obrázky, které je potřeba mít v img/banka/tzb (z assets/vs/tzb Chytrolínců). */
const fs = require('fs'), vm = require('vm'), path = require('path');
const html = fs.readFileSync(process.argv[2], 'utf8'), popis = process.argv[3] || '', kam = path.join(__dirname, '../../src/');
const od = html.indexOf('const VS_Q = ['), po = html.indexOf('/* ============ RPG data');
if (od < 0 || po < 0) throw new Error('V souboru chybí blok vysokoškolských otázek.');
let blok = html.slice(od, po);
const vypA = blok.indexOf('const vsN'), vyp = blok.slice(vypA, blok.indexOf('\n};', blok.indexOf('const VS_CALC')) + 4);
const ctx = {CATS: {}, SUBJ_DEFAULTS: {vs: {}, en: {}, pr: {}, cj: {}}, DEFAULT_CATS: {}, SUBJECTS: {}, A_: 'assets/', txt: s => s, document: {addEventListener() {}}, console, R: Math.random};
ctx.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); ctx.pick = a => a[Math.floor(Math.random() * a.length)];
ctx.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
ctx.pickN = (a, n) => ctx.shuffle(a.slice()).slice(0, n);
vm.createContext(ctx);
const V = vm.runInContext(blok.replace('const VS_CALC = {', 'const VS_CALC = this.CALC0 = {').replace(/^for\(const s of \['en'.*$/m, '') + '\n;({VS_Q, VS_FOTO, VS_TZBFOTO, VS_DET_BAD, VS_DET_OK, VS_TT_SVG})', ctx);
const VYP = Object.keys(vm.runInNewContext(vyp + ';VS_CALC'));

const RUCNE = {'28': 'm8', 'P02-09': 'finale', 'P06-16': 'm1', 'Z01-16': 'm2', 'Z10-07': 'm6'};   // v Chytrolíncích přesunuté do tématu teplo/akustika
const faze = q => {
  const k = q.k, t = q.t;
  if (RUCNE[k]) return RUCNE[k];
  if (/^[A-K]\d+$/.test(k)) return {A: 'm2', B: 'm4', C: 'm4', D: 'm1', E: 'm6', F: 'm6', G: 'm6', H: 'm6', J: 'finale', K: 'finale'}[k[0]];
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
const svg = {}, tzb = new Set();
const out = V.VS_Q.filter(q => !q.off).map(q => {
  const o = {k: q.k, t: q.t, f: faze(q), q: q.q}, vp = q.vp;
  for (const x of ['c', 'n', 'u', 'r', 'm', 'w', 'any', 'x', 'pool']) if (q[x] != null) o[x] = q[x];
  if (vp) {
    if (vp[0] === 'tzbfoto') { const f = V.VS_TZBFOTO[vp[1]]; tzb.add(vp[1]); o.img = `img/banka/tzb/${vp[1]}.webp`; o.kredit = `Foto: ${f[0]}, ${f[1]}, Wikimedia Commons (výřez)`; }
    else if (vp[0] === 'ttimg') { o.svg = vp[1]; svg[vp[1]] = V.VS_TT_SVG[vp[1]]; }
    else if (vp[0] === 'foto') { const f = V.VS_FOTO[vp[1]]; o.img = `img/banka/foto/${vp[1]}.webp`; o.kredit = `Foto: ${f[0]}, ${f[1]}, Wikimedia Commons`; }
    else o.vp = vp;
  }
  return o;
});
const FV = {vyska: 'm6', pocet: 'm6', sirka: 'm6', rameno: 'm6', kv: 'm6', spad: 'm7', procenta: 'm7', meritko: 'finale', vykres: 'finale', napeti: 'm1', patka: 'm1', pas: 'm1', ryha: 'm1', odpor: 'm8', izolace: 'm8', u: 'm8', deska: 'm3', tvarnice: 'm2'};
for (const id of VYP) out.push({k: 'V-' + id, t: 'vypocty', f: FV[id] || 'finale', q: 'Výpočet (' + id + ')', gen: id});
out.push({k: 'V-detail', t: 'stav', f: 'm1', q: 'Co je na detailu špatně?', gen: 'detail'});

const stary = fs.readFileSync(kam + 'vypocty.js', 'utf8'), a = stary.indexOf('const vsN'), b = stary.indexOf('const VS_DET_BAD'), c = stary.indexOf('function rozbal');
fs.writeFileSync(kam + 'vypocty.js', stary.slice(0, a) + vyp + `const VS_DET_BAD = ${JSON.stringify(V.VS_DET_BAD)};\nconst VS_DET_OK = ${JSON.stringify(V.VS_DET_OK)};\n` + stary.slice(c));
fs.writeFileSync(kam + 'banka.js',
`/* Banka otázek z Chytrolínců${popis ? ' (' + popis + ')' : ''}, převzato ${new Date().toISOString().slice(0, 10)}. Nepřepisovat ručně, generuje tools/banka/prevzit.js.
   k = ID otázky v Chytrolíncích, t = téma tam, f = fáze stavby v Kolaudaci (finale = předpisy, bezbariérovost, LCA…).
   img = fotka z Wikimedia Commons (autor a licence v kredit), svg = kresba z tepelné techniky (BANKA_SVG). */
const BANKA = ${JSON.stringify(out)};
const BANKA_SVG = ${JSON.stringify(svg)};
`);
console.log(out.length, 'otázek,', Object.keys(svg).length, 'kreseb, fotky TZB:', [...tzb].join(' '));
