/* Zvuky na plátně při vyřazovačce. Všechny se počítají v prohlížeči, žádné nahrávky ani stahování.
   Zapnuto/vypnuto si pamatuje prohlížeč v sichta.zvuk. Prohlížeč pustí zvuk až po prvním kliknutí nebo klávese. */
const Zvuk = (() => {
  let AC, cil, sum, zap = true; try { zap = localStorage.getItem('sichta.zvuk') !== '0'; } catch (e) {}
  function priprav() {
    if (AC) return; AC = new (window.AudioContext || window.webkitAudioContext)();
    cil = AC.createDynamicsCompressor(); cil.connect(AC.destination);     // drží hlasitost, když se zvuky sejdou
    sum = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = sum.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const odemkni = () => { if (zap) try { priprav(); if (AC.state !== 'running') AC.resume().catch(() => {}); } catch (e) {} };
  ['pointerdown', 'keydown', 'click'].forEach(u => addEventListener(u, odemkni, true));
  const obal = (zdroj, kdy, delka, hl) => { const g = AC.createGain(), t = AC.currentTime + kdy; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(hl, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + delka); zdroj.connect(g).connect(cil); return t; };
  /* tón z výšky f1 do f2 */
  function ton(f1, f2, kdy, delka, hl, typ = 'sine') { const o = AC.createOscillator(), t = obal(o, kdy, delka, hl); o.type = typ; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + delka); o.start(t); o.stop(t + delka); }
  /* rána a praskot: šum propuštěný filtrem */
  function ruch(f1, f2, kdy, delka, hl) { const s = AC.createBufferSource(), f = AC.createBiquadFilter(); s.buffer = sum; f.type = 'lowpass'; s.connect(f); const t = obal(f, kdy, delka, hl); f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + delka); s.start(t, Math.random() * .3, delka); }
  /* dokud prohlížeč zvuk nepovolí, nehraje se nic; jinak by se všechno ozvalo najednou po prvním kliknutí */
  const hraj = f => (...a) => { if (!zap || !AC || AC.state !== 'running') return false; try { f(...a); } catch (e) { return false; } Z.log && Z.log.push(a); return true; };
  /* střední složka u ran je schválně: malé reproduktory notebooku hluboké tóny nezahrají */
  const rana = (s, kdy = 0, h = 1) => { ton(190, 48, kdy, .28 + s * .25, h * (.5 + s * .4)); ton(420, 110, kdy, .12 + s * .08, h * (.25 + s * .2), 'triangle'); ruch(1800 + s * 3000, 200, kdy, .1 + s * .16, h * (.35 + s * .4)); };
  const Z = {
    get zapnuto() { return zap; },
    prepni() { zap = !zap; try { localStorage.setItem('sichta.zvuk', zap ? '1' : '0'); } catch (e) {} if (zap) odemkni(); return zap; },
    /* sila 0 až 1 podle toho, jak velká část lidí se trefila */
    uder: hraj(sila => rana(Math.max(0, Math.min(1, sila)), 0, 1.7)),
    /* poslední život: tři rány a sesypání */
    ko: hraj(() => { rana(.6); rana(.8, .22); rana(1, .5); ton(500, 60, .6, 1.1, .3, 'sawtooth'); ruch(2600, 120, .75, 1.3, .5); }),
    /* deset až pět vteřin před koncem: tlukot srdce */
    srdce: hraj(() => { ton(120, 62, 0, .16, .42); ton(240, 120, 0, .07, .12, 'triangle'); ton(105, 55, .2, .2, .32); }),
    /* poslední vteřiny: tikání, které stoupá */
    tik: hraj(zbyva => { const f = 620 * 2 ** ((5 - zbyva) / 6); ton(f, f * .97, 0, .09, .3, 'square'); ton(110, 60, 0, .16, .4); }),
    gong: hraj(() => { ton(196, 190, 0, 1.1, .4, 'triangle'); ton(294, 288, 0, .8, .2); ton(147, 98, 0, .9, .3, 'sawtooth'); }),
    fanfara: hraj(() => [[392, 0, .16], [392, .17, .16], [392, .34, .16], [523, .51, .45], [466, .97, .2], [523, 1.18, .9]].forEach(([f, k, d]) => { ton(f, f, k, d, .26, 'sawtooth'); ton(f * 1.5, f * 1.5, k, d, .14, 'triangle'); }))
  };
  return Z;
})();
