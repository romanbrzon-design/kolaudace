# Kolaudace

Únikovka pro studenty stavebních oborů: hráč je technický dozor investora a fázi po fázi přebírá stavbu rodinného domu. Hledá vady ve výkresu, odpovídá na otázky z přednášek Pozemního stavitelství a z číslic skládá kód do stavebního deníku.

Prototyp 0.1: místnost 1 Základy a hydroizolace (5 vad), body, čas, nápovědy, zápis do deníku, žebříček na zařízení.

- `index.html` – vstup aplikace (GitHub Pages)
- `src/config.js` – název hry, fáze, ceny nápověd
- `src/core.js` – vyhodnocení otázek (stejný formát jako v Chytrolíncích)
- `rooms/m1.js` – data místnosti: vady, klikací zóny, otázky (k = ID otázky v Chytrolíncích)
- `src/scene-m1.js` – scéna místnosti jako SVG řez

## Šichta (varianta s postavou, domem a souboji)

Složka `sichta/`, na webu `/kolaudace/sichta/`. Krátké lekce ve stylu Duolinga nad stejnou bankou otázek (`src/banka.js`). Únikovka v kořeni zůstává beze změny.

- `sichta/hra.js` – lekce, opakování s odstupem, reklamace, obludy, obchod, souboje
- `sichta/dum.js` – dům v řezu, 45 kroků stavby
- `sichta/postava.js` – vzhled postavy, výbava a obludy (SVG)
- Souboj na dálku nepotřebuje server: odkaz `#s=…` nese otázky, odpovědi a časy vyzyvatele. Postup se ukládá jen v prohlížeči hráče.
- **Trénink podle předmětu** je přístupný od začátku (předměty a témata z `sichta/prednasky.js`), režim „Jsem profík“ míchá těžší otázky ze všech předmětů na čas. Obtížnost odhaduje funkce `narocnost` v `sichta/hra.js`.
- **Vyřazovačka na přednášce:** `sichta/prednaska.html` je na plátno (nastavení, výběr probraných přednášek, QR kód, otázky, vítězové), `sichta/hraj.html` do telefonu. Kdo odpoví špatně nebo nestihne limit (15 až 25 s podle složitosti), vypadává. „Zkouška nanečisto“ funguje bez serveru.
- **Postava a přehled ve vyřazovačce:** telefon si postavu a přezdívku pamatuje (`sichta.v1`, stejná jako v Šichtě), přehledy posledních deseti her s chybami a vysvětlením drží v `sichta.prednasky`. Seznam hráčů posílá plátno všem telefonům ve `stav.h`. Chyby se dají procvičit přes `sichta/#chyby`. V čekárně jde doplnit počítačové hráče do 40, takže se dá hrát i ve dvou; do 2× počtu vítězů se hraje na jednoho.
- **Výkresy s vadami:** `sichta/vykresy.js` bere místnosti únikovky (`rooms/m1–m8.js`) a vyhodnocuje klepnutí. Ve vyřazovačce je to kolo „Najdi vadu“: telefon posílá `{o: 0, x, y, t}`, vyučující před vyřazením vidí klepnutí a může uznat další místo. V Šichtě je „Kontrola stavby“ na konci fáze a všech osm výkresů v tréninku.
- **Síň slávy:** `sichta/sin.html` (logika `sichta/sin.js`) ukazuje vítěze všech vyřazovaček s postavou a přezdívkou, větev `sin` v databázi. Zapisuje a maže jen počítač, kde vyučující zadal heslo; první zadané heslo platí, změnit nebo zjistit jde v konzoli Firebase (`sprava/heslo`). Počítačoví hráči se nezapisují.
- Připojení telefonů jde přes Firebase Realtime Database: adresa a webový klíč patří do `sichta/server.js`, pravidla z `sichta/pravidla-firebase.json` do konzole Firebase, zapnuté musí být anonymní přihlášení. Místnost se po zavření smaže.
- Otázky: `src/banka.js`, převzetí nové sady popisuje `tools/banka/README.txt`.
- Písmo Barlow (SIL OFL) je přibalené v `sichta/font/`.
