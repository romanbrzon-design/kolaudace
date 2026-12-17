/* Název hry je jen tady – změna názvu = změna jedné konstanty (a <title> v index.html). */
const GAME = {
  nazev: 'Kolaudace',
  podtitul: 'Únikovka pro technický dozor investora',
  verze: '0.4 prototyp',
  // styl scén: 'csn' (výkres podle ČSN 01 3420), 'ilustrace' (barevná), 'plan' (tmavý plán), 'vykres' (zjednodušený výkres)
  styl: 'csn',
  // kolorovaný výkres: barvy hmot podle ČSN 01 3406 (RAL); false = černobílý výkres
  barvy: true
};

/* Fáze stavby = místnosti. Odemčené jsou ty, které mají data v rooms/. */
const FAZE = [
  {id: 'm1', nazev: 'Základy a hydroizolace'},
  {id: 'm2', nazev: 'Zdivo'},
  {id: 'm3', nazev: 'Překlady a stropy'},
  {id: 'm4', nazev: 'Krov, střecha a komín'},
  {id: 'm5', nazev: 'Okna a dveře'},
  {id: 'm6', nazev: 'Příčky, podlahy a schodiště'},
  {id: 'm7', nazev: 'Koupelna a instalace'},
  {id: 'm8', nazev: 'Fasáda'},
  {id: 'finale', nazev: 'Kolaudace'}
];

/* Ceny a penalizace v reklamačních bodech */
const PRAVIDLA = {
  minuti: 1,        // klik mimo vadu („planá reklamace“)
  spatne: 1,        // špatná odpověď
  lupa: 1,          // nápověda: zvýrazní čtvrtinu scény
  ukazovatko: 2,    // nápověda: ukáže přesné místo vady
  casBonusMax: 300  // bodů za čas, klesá do limitu místnosti
};
