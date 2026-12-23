/* Přehled pro vyučujícího po vyřazovačce: co skupina kazila a jaké odpovědi volila. Drží jen součty, žádná jména ani značky hráčů.
   Hry se studenty zůstávají v prohlížeči vyučujícího (localStorage, posledních 20), zkouška nanečisto se neukládá. */
const Rozbor = (() => {
  const KLIC = 'sichta.rozbory', UMI = .8, MAX = 20;     // UMI = od jaké úspěšnosti se otázka bere jako zvládnutá
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), PIS = 'ABCD';
  const temata = PREDNASKY.flatMap(([p, t]) => t.map(([k, n]) => [k, `${p}: ${n}`]));
  const tema = o => o.vy ? 'Výkresy s vadami' : (temata.find(x => x[0] === prednaskaZ(String(o.k))) || ['', 'Ostatní'])[1];
  const nacti = () => { try { const h = JSON.parse(localStorage.getItem(KLIC)); return Array.isArray(h) ? h : []; } catch (e) { return []; } };
  const uspech = o => o.d / o.n, proc = x => Math.round(x * 100) + ' %', soucet = (a, f) => a.reduce((s, x) => s + f(x), 0);
  const celkem = h => soucet(h.kola, o => o.d) / soucet(h.kola, o => o.n);
  const nova = (r, zkus) => ({r, zkus, kdy: Date.now(), hraci: 0, kola: []});
  /* odp = odpovědi {hráč: {o, x, y}}, hraci = všichni počítaní hráči, zive = kdo z nich v tom kole ještě hrál.
     Vyřazení se počítají, jen když odpověděli; kdo hraje a mlčí, patří do „bez odpovědi“. */
  function kolo(h, {q, moz, ok, vy, uz}, odp, hraci, zive, trefa) {
    const o = {k: q.k, t: q.q, x: q.x || '', d: 0, n: 0, nic: 0};
    if (vy) Object.assign(o, {vy, uz: (uz || []).slice(), kl: []}); else Object.assign(o, {m: moz, ok, p: moz.map(() => 0), ob: {img: q.img, kredit: q.kredit, svg: q.svg, vp: q.vp}});
    hraci.forEach(u => {
      const a = odp[u], plati = a && (vy ? isFinite(a.x) && isFinite(a.y) : a.o in o.p); if (!plati && !zive.includes(u)) return;
      o.n++; if (!plati) return void o.nic++; const dobre = trefa(a); if (dobre) o.d++; if (vy) o.kl.push([+a.x, +a.y, dobre]); else o.p[a.o]++;
    });
    h.hraci = hraci.length; if (!o.n) return; h.kola.push(o); if (h.zkus) return;
    try { localStorage.setItem(KLIC, JSON.stringify([h, ...nacti().filter(x => x.r !== h.r)].slice(0, MAX))); } catch (e) {}
  }
  function otazkaHtml(o, obr) {
    const max = o.vy ? 0 : Math.max(...o.p.filter((_, j) => j !== o.ok));
    const radek = (c, pis, text, pocet, pozn) => `<li class="${c}"><b>${pis}</b><span>${text}${pozn ? `<em>${pozn}</em>` : ''}</span><i><u style="width:${pocet / o.n * 100}%"></u></i><strong>${pocet}</strong></li>`;
    return `<article><header><h3>${o.vy ? `Najdi vadu: ${esc((Vykresy.najdi(o.vy) || {nazev: ''}).nazev)}` : o.t}</h3><p><b>${proc(uspech(o))}</b>${o.d} z ${o.n} správně</p></header><small>${esc(tema(o))}</small>
    ${o.vy ? `<div class="vykr">${Vykresy.svg(o.vy, Vykresy.zony(o.vy) + Vykresy.kruhy(o.uz) + Vykresy.tecky(o.kl))}</div>${Vykresy.seznam(o.vy)}<p>Tečky jsou klepnutí studentů, zelené trefily vadu.${o.nic ? ` Bez klepnutí: ${o.nic}.` : ''}</p>`
      : `${obr(Object.assign({q: o.t}, o.ob))}<ul>${o.m.map((m, j) => radek(j === o.ok ? 'spr' : o.p[j] > 1 && o.p[j] === max ? 'nej' : '', PIS[j], m, o.p[j], j === o.ok ? 'správně' : o.p[j] > 1 && o.p[j] === max ? 'nejčastější chyba' : '')).join('')}${o.nic ? radek('', '–', 'Bez odpovědi', o.nic) : ''}</ul>${o.x ? `<p class="duvod">${o.x}</p>` : ''}`}</article>`;
  }
  function html(h, obr) {
    const kola = h.kola.slice().sort((a, b) => uspech(a) - uspech(b)), sp = kola.filter(o => uspech(o) < UMI), um = kola.filter(o => uspech(o) >= UMI), T = {};
    kola.forEach(o => { const t = T[tema(o)] = T[tema(o)] || {d: 0, n: 0}; t.d += o.d; t.n += o.n; });
    const slabe = Object.entries(T).filter(([, t]) => uspech(t) < UMI).sort((a, b) => uspech(a[1]) - uspech(b[1])).slice(0, 3);
    return `<div class="akce"><button class="b w s" data-zpet>Zpět</button><button class="b s" data-tisk>Vytisknout nebo uložit do PDF</button></div><h1>Co skupina kazila</h1>
    <p>${h.zkus ? 'Zkouška nanečisto, odpovídal počítač' : new Date(h.kdy).toLocaleString('cs-CZ', {day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'})}. Hráčů: ${h.hraci}, otázek: ${kola.length}, správných odpovědí: <b>${proc(celkem(h))}</b>.</p>
    ${slabe.length ? `<section class="zop"><h2>Příště zopakovat</h2><ol>${slabe.map(([n, t]) => `<li><b>${esc(n)}</b> ${proc(uspech(t))} správně</li>`).join('')}</ol></section>` : ''}
    ${sp.length ? `<h2>Od nejhorší otázky</h2>${sp.map(o => otazkaHtml(o, obr)).join('')}` : '<p><b>Každou otázku zvládly aspoň čtyři pětiny odpovídajících.</b></p>'}
    ${um.length ? `<details><summary>Co skupina uměla (${um.length})</summary>${um.map(o => otazkaHtml(o, obr)).join('')}</details>` : ''}
    <p class="pozn">Bez jmen. Počítají se i odpovědi těch, kdo už vypadli a hráli dál.${h.zkus ? ' Zkouška nanečisto se neukládá.' : ' Počítačoví hráči se nepočítají. Přehled zůstává jen v tomhle prohlížeči, na jiný počítač si ho odneste v PDF.'}</p>`;
  }
  /* přehled se otevře místo aplikace, ta pod ním zůstane, jak byla (třeba stupně vítězů) */
  function otevri(h, obr) {
    const app = document.getElementById('app'), m = document.createElement('main'), y = scrollY; m.className = 'rozb'; m.innerHTML = html(h, obr); app.style.display = 'none'; document.body.append(m); scrollTo(0, 0);
    m.querySelector('[data-zpet]').onclick = () => { m.remove(); app.style.display = ''; dispatchEvent(new Event('resize')); scrollTo(0, y); };
    m.querySelector('[data-tisk]').onclick = () => print();
  }
  const seznam = () => nacti().map(h => `<button class="b w s" data-roz="${esc(h.r)}">${new Date(h.kdy).toLocaleString('cs-CZ', {day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit'})}, hráčů ${h.hraci}, správně ${proc(celkem(h))}</button>`).join('');
  return {nova, kolo, otevri, seznam, najdi: r => nacti().find(h => h.r === r)};
})();
