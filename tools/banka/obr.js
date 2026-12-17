// vytáhne obrázkové úlohy z part_vs3.js (Chytrolínci) pro Kolaudaci
const fs = require('fs'), vm = require('vm');
const S = '/home/user/romanbrzon-design/pocitaci-hrdinove/src/';
const ctx = {VS_Q: [], CATS: {}, VS_CATS: [], R: Math.random, A_: 'assets/', txt: s => s, console};
ctx.shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
ctx.pickN = (a, n) => ctx.shuffle(a.slice()).slice(0, n); ctx.pick = a => a[Math.floor(Math.random() * a.length)];
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(S + 'part_vs3.js', 'utf8') + ';this.VS_FOTO=VS_FOTO;this.VS_DET_BAD=VS_DET_BAD;this.VS_DET_OK=VS_DET_OK;', ctx);
const faze = k => ({A: 'm2', B: 'm4', C: 'm4', D: 'm1', E: 'm6', F: 'm6', G: 'm6', H: 'm6', J: 'finale', K: 'finale'})[k[0]];
const out = ctx.VS_Q.map(q => {
  const o = {k: q.k, t: q.t, f: faze(q.k), q: q.q};
  for (const x of ['c', 'n', 'u', 'r', 'x', 'pool']) if (q[x] != null) o[x] = q[x];
  if (q.vp) { if (q.vp[0] === 'foto') { const f = ctx.VS_FOTO[q.vp[1]]; o.img = 'img/banka/foto/' + q.vp[1] + '.webp'; o.kredit = `Foto: ${f[0]}, ${f[1]}, Wikimedia Commons`; } else o.vp = q.vp; }
  return o;
});
const cnt = {}; out.forEach(q => cnt[q.f] = (cnt[q.f] || 0) + 1); console.error(out.length, cnt);
module.exports = {obr: out, DET_BAD: ctx.VS_DET_BAD, DET_OK: ctx.VS_DET_OK};
if (require.main === module) console.log(JSON.stringify(out.slice(0, 3)), ctx.VS_DET_BAD.length);
