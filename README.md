# Kolaudace

Únikovka pro studenty stavebních oborů: hráč je technický dozor investora a fázi po fázi přebírá stavbu rodinného domu. Hledá vady ve výkresu, odpovídá na otázky z přednášek Pozemního stavitelství a z číslic skládá kód do stavebního deníku.

Prototyp 0.1: místnost 1 Základy a hydroizolace (5 vad), body, čas, nápovědy, zápis do deníku, žebříček na zařízení.

- `index.html` – vstup aplikace (GitHub Pages)
- `src/config.js` – název hry, fáze, ceny nápověd
- `src/core.js` – vyhodnocení otázek (stejný formát jako v Chytrolíncích)
- `rooms/m1.js` – data místnosti: vady, klikací zóny, otázky (k = ID otázky v Chytrolíncích)
- `src/scene-m1.js` – scéna místnosti jako SVG řez
