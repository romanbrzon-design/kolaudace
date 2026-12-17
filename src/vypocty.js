/* Generované výpočty a detail s chybami z Chytrolínců (pocitaci-hrdinove/src/part_vs2.js a part_vs3.js), převzato 2026-12-17.
   Generuje /tmp/bank/gen.js. Otázka v BANKA s polem gen se před zobrazením rozbalí funkcí rozbal(q): pokaždé jiná čísla. */
const R = Math.random;
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = arr => arr[Math.floor(R() * arr.length)];
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(R()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function pickN(arr,n){ return shuffle(arr.slice()).slice(0,n); }
const vsN = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');            // 2975 → 2 975
const vsD = (n,d) => (Math.round(n*1000)/1000).toFixed(d===undefined?Math.min(3,(String(Math.round(n*1000)/1000).split('.')[1]||'').length):d).replace('.',','); // 0.5 → 0,5
const VS_CALC = {
  vyska(){ const n=ri(15,20), h=ri(155,180); return [`Konstrukční výška podlaží je ${vsN(n*h)} mm a schodiště má ${n} stupňů. Jak vysoký je jeden stupeň?`, h, 'mm', `Konstrukční výšku vyděl počtem stupňů: ${vsN(n*h)} : ${n} = <b>${h} mm</b>.`]; },
  pocet(){ const n=ri(15,20), h=ri(155,180); return [`Konstrukční výška podlaží je ${vsN(n*h)} mm a jeden stupeň má výšku ${h} mm. Kolik stupňů schodiště má?`, n, 'stupňů', `Konstrukční výšku vyděl výškou stupně: ${vsN(n*h)} : ${h} = <b>${n}</b> stupňů.`]; },
  sirka(){ const h=ri(150,182); return [`Stupeň je vysoký ${h} mm. Jak má být široký podle vzorce 2h + b = 630 mm?`, 630-2*h, 'mm', `b = 630 − 2 · ${h} = 630 − ${2*h} = <b>${630-2*h} mm</b>.`]; },
  rameno(){ const n=ri(7,11), b=ri(26,32)*10; return [`Schodišťové rameno má ${n} stupňů, poslední je jalový. Stupně jsou široké ${b} mm. Jak dlouhé je rameno v půdorysu?`, (n-1)*b, 'mm', `Jalový stupeň už patří k podestě, proto do délky počítej jen ${n-1} šířek: ${n-1} · ${b} = <b>${vsN((n-1)*b)} mm</b>.`]; },
  kv(){ const s=2500+ri(0,6)*50, p=ri(6,20)*10, t=pick([200,210,230,250]), o=pick([10,15]); return [`Světlá výška místnosti je ${vsN(s)} mm, podlaha nad stropem má ${p} mm, nosná část stropu ${t} mm a omítka pod stropem ${o} mm. Skladby podlah jsou ve všech podlažích stejné. Jaká je konstrukční výška?`, s+p+t+o, 'mm', `Sečti světlou výšku, omítku, strop a podlahu: ${vsN(s)} + ${o} + ${t} + ${p} = <b>${vsN(s+p+t+o)} mm</b>.`]; },
  spad(){ const p=pick([1,2,3,4,5,6,7,8]), L=ri(2,12); return [`Plocha má spád ${p} %. O kolik klesne na délce ${L} m?`, p*L*10, 'mm', `${p} % znamená ${p*10} mm na každý metr: ${p*10} · ${L} = <b>${p*L*10} mm</b>.`]; },
  procenta(){ const p=ri(1,8), L=ri(2,12); return [`Plocha klesne o ${p*L*10} mm na délce ${L} m. Jaký má spád?`, p, '%', `Na 1 metr klesne ${p*L*10} : ${L} = ${p*10} mm. 10 mm na metr je 1 %, takže spád je <b>${p} %</b>.`]; },
  meritko(){ const m=pick([5,10,20,50,100,200]), v=ri(8,60); return [`Na výkresu v měřítku 1 : ${m} má prvek délku ${v} mm. Jak dlouhý je ve skutečnosti?`, m*v, 'mm', `Skutečnost je ${m}krát větší než výkres: ${v} · ${m} = <b>${vsN(m*v)} mm</b>.`]; },
  vykres(){ const m=pick([10,20,50,100,200]), v=ri(8,60); return [`Prvek je ve skutečnosti dlouhý ${vsN(m*v)} mm. Jak dlouhý bude na výkresu v měřítku 1 : ${m}?`, v, 'mm', `Skutečný rozměr vyděl měřítkem: ${vsN(m*v)} : ${m} = <b>${v} mm</b>.`]; },
  napeti(){ const b=pick([0.4,0.5,0.6,0.8,1]), s=ri(10,25)*10, N=Math.round(b*s); return [`Základový pas je široký ${vsD(b)} m a na 1 m jeho délky působí svislá síla ${N} kN. Jaké je napětí v základové spáře?`, s, 'kPa', `σ = N / A. Plocha 1 m pasu je ${vsD(b)} · 1 = ${vsD(b)} m², takže σ = ${N} : ${vsD(b)} = <b>${s} kPa</b>.`]; },
  patka(){ const a=pick([1,1.5,2]), A=a*a, s=ri(3,6)*40, N=Math.round(A*s); return [`Čtvercová patka má stranu ${vsD(a)} m a působí na ni svislá síla ${N} kN. Jaké je napětí v základové spáře?`, s, 'kPa', `σ = N / A. Plocha patky je ${vsD(a)} · ${vsD(a)} = ${vsD(A)} m², takže σ = ${N} : ${vsD(A)} = <b>${s} kPa</b>.`]; },
  pas(){ const R=pick([100,150,200,250]), b=ri(4,10)*100, N=R*b/1000; return [`Na 1 m základového pasu působí svislá síla ${N} kN. Únosnost základové půdy je ${R} kPa. Jak široký musí být pas nejméně?`, b, 'mm', `Potřebná plocha A = N / únosnost = ${N} : ${R} = ${vsD(b/1000)} m². Na 1 m délky je to šířka ${vsD(b/1000)} m, tedy <b>${vsN(b)} mm</b>.`]; },
  odpor(){ const [l,ds]=pick([[0.04,[80,120,160,200,240]],[0.035,[70,105,140,175,210]],[0.02,[60,80,100,120]]]), d=pick(ds), R=Math.round(d/1000/l); return [`Tepelná izolace má tloušťku ${d} mm a λ = ${vsD(l)} W/(m·K). Jaký má tepelný odpor R?`, R, 'm²·K/W', `R = d / λ, tloušťku dosaď v metrech: ${vsD(d/1000)} : ${vsD(l)} = <b>${R} m²·K/W</b>.`]; },
  izolace(){ const l=pick([0.03,0.035,0.04]), R=ri(2,6); return [`Jak tlustá musí být izolace s λ = ${vsD(l)} W/(m·K), aby měla tepelný odpor R = ${R} m²·K/W?`, Math.round(R*l*1000), 'mm', `d = R · λ = ${R} · ${vsD(l)} = ${vsD(R*l)} m = <b>${Math.round(R*l*1000)} mm</b>.`]; },
  deska(){ const d=ri(4,8)*40; return [`Železobetonová deska má tloušťku ${d} mm a objemovou tíhu 25 kN/m³. Jakou tíhu má 1 m² desky?`, d/40, 'kN/m²', `Tíhu vynásob tloušťkou v metrech: 25 · ${vsD(d/1000)} = <b>${d/40} kN/m²</b>.`]; },
  ryha(){ let L,s,h,V; do{ L=ri(5,40); s=pick([0.5,0.6,0.8]); h=pick([0.8,1,1.2,1.5]); V=L*s*h; }while(Math.abs(V-Math.round(V))>1e-9); V=Math.round(V); return [`Rýha pro základ je dlouhá ${L} m, široká ${vsD(s)} m a hluboká ${vsD(h)} m. Kolik zeminy se vykope?`, V, 'm³', `Objem = délka · šířka · hloubka: ${L} · ${vsD(s)} · ${vsD(h)} = <b>${V} m³</b>.`]; },
  tvarnice(){ const L=ri(4,12), h=pick([2.5,2.75,3]), k=16, o=ri(1,4); let P=L*h-o; return P===Math.round(P) ? [`Stěna je dlouhá ${L} m a vysoká ${vsD(h)} m, otvory v ní mají ${o} m². Na 1 m² je potřeba ${k} tvárnic. Kolik tvárnic koupíš?`, P*k, 'ks', `Plocha stěny bez otvorů: ${L} · ${vsD(h)} − ${o} = ${vsD(P)} m². Tvárnic je ${vsD(P)} · ${k} = <b>${P*k} ks</b>.`] : this.ryha(); },
  u(){ const l=0.04, d=pick([80,100,120,150,160,200]), rz=pick([0.5,0.8,1.2,1.9,2.4]), RT=Math.round((0.17+rz+d/1000/l)*100)/100, U=1/RT;
    const good=vsD(U,2); const set=[good]; for(const x of shuffle([U*1.6,U*0.6,U*2.3,U*1.3,RT])){ const t=vsD(x,2); if(set.length<4 && !set.includes(t)) set.push(t); }
    return {q:`Stěna má odpor zdiva ${vsD(rz)} m²·K/W, izolaci tl. ${d} mm s λ = 0,04 W/(m·K) a odpory při přestupu R<sub>si</sub> + R<sub>se</sub> = 0,17 m²·K/W. Jaký má součinitel prostupu tepla U ve W/(m²·K)?`, set, good, ex:`Odpor izolace: ${vsD(d/1000)} : 0,04 = ${vsD(d/1000/l)}. Celkem R<sub>T</sub> = 0,17 + ${vsD(rz)} + ${vsD(d/1000/l)} = ${vsD(RT)}. U = 1 : ${vsD(RT)} = <b>${good}</b> W/(m²·K).`}; },
};

const VS_DET_BAD = ["Základ je založen příliš mělko","Minerální izolace je dotažena až k zemině","Chybí zateplení základu / soklu","Keramická tvarovka tl. 150 mm je na obvodovou nosnou stěnu málo","Tepelná izolace tl. 50 mm je málo","Podlaha na terénu nemá tepelnou izolaci","Podkladní beton končí u základu, měl by přes něj přesahovat","Základ je příliš široký oproti zdivu","Není zakreslen výkop (pracovní prostor) u základu","Hydroizolace není vytažena nahoru nad terén","Podlaha interiéru je téměř v úrovni terénu","Kóty vlevo a vpravo si neodpovídají (450 proti 80 + 420)","Chybí omítky (vnitřní i vnější)"];
const VS_DET_OK = ["Tepelná izolace je umístěna z vnější strany zdiva","Hydroizolace je vedena pod nosnou stěnou","Obývací pokoj je zakreslen bez nábytku","V detailu chybí komín","Základ je navržen z betonu"];
function rozbal(q) {
  if (q.pool) return Object.assign({}, q, {c: [q.c[0], ...pickN(q.pool, 3)]});
  if (!q.gen) return q;
  if (q.gen === 'detail') { const g = pickN(VS_DET_BAD, 3), ok = pickN(VS_DET_OK, 2);
    return Object.assign({}, q, {vp: ['detail'], m: g, w: ok, x: 'Projdi si postupně založení, izolace, tloušťky a podlahu. V nabídce jsou <b>tři chyby</b>. Chybou <b>není</b>: ' + ok.map(x => x.charAt(0).toLowerCase() + x.slice(1)).join(' ani ') + '.'}); }
  const r = VS_CALC[q.gen]();
  if (Array.isArray(r)) { const [t, a, u, x] = r; return Object.assign({}, q, {q: t, n: a, u, x}); }
  return Object.assign({}, q, {q: r.q, c: [r.good, ...r.set.filter(s => s !== r.good)], x: r.ex});
}
