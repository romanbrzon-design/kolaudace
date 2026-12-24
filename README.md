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
- **Výkresy s vadami:** `sichta/vykresy.js` bere místnosti únikovky (`rooms/m1–m8.js`) a dalších šest detailů z `rooms/detaily.js` (výkop, suterén, plochá střecha, provětrávaná fasáda, rampa, kanalizace; mají navíc `volby` a `duvod` pro otázku „Proč je to špatně?“) a vyhodnocuje klepnutí. Ve vyřazovačce je to kolo „Najdi vadu“: telefon posílá `{o: 0, x, y, t}`, vyučující před vyřazením vidí klepnutí a může uznat další místo. V Šichtě je „Kontrola stavby“ na konci fáze a všechny výkresy v tréninku.
- **Najdi chybu na fotce:** `sichta/fotky.js` a obrázky `sichta/foto/`. V tréninku po pěti fotkách: klepnout na vadu, vybrat důvod, přečíst vysvětlení. Fotky jsou jen z Wikimedia Commons pod volnou licencí; u každé musí zůstat autor, licence a odkaz (CC BY-SA platí i pro zmenšené a oříznuté kopie). Zóny jsou v jednotkách 1200 × `vyska`.
- **Přehled pro vyučujícího:** `sichta/rozbor.js`. Po každém kole sečte odpovědi skutečných hráčů (i vyřazených, kteří odpověděli) bez jmen; otevře se z vyhlášení vítězů a z nastavení vyřazovačky. Posledních 20 her drží `sichta.rozbory` v prohlížeči vyučujícího, zkouška nanečisto se neukládá.
- **Síň slávy:** `sichta/sin.html` (logika `sichta/sin.js`) ukazuje vítěze všech vyřazovaček s postavou a přezdívkou, větev `sin` v databázi. Zapisuje a maže jen počítač, kde vyučující zadal heslo; stejným heslem jde zamknout i otevření místnosti pro studenty: `HESLO_MISTNOST` v `sichta/server.js` a pravidla `sichta/pravidla-firebase-heslo.json` místo `pravidla-firebase.json` (teď je to vypnuté kvůli zkoušení, postup je v `server.js`). Rozcestník je v Šichtě pod Souboj → Pro vyučující. Po změně hesla v konzoli ho každý počítač musí zadat znovu; první zadané heslo platí, změnit nebo zjistit jde v konzoli Firebase (`sprava/heslo`). Počítačoví hráči se nezapisují.
- **Souboj party:** `parta()` v `sichta/hra.js`, odkaz `#p=<id>`. Zadání a výsledky drží větev `parta/<id>` v databázi (`z` = otázky, `h` = výsledky hráčů, každý zapisuje jen jednou), žebříček se obnovuje sám. Po 90 dnech se smí smazat. Souboj dvou přes `#s=` jede dál bez databáze.
- **Obluda vyučující:** `vyucujici()` v `sichta/postava.js` je kreslený komiksový záporák s podobou vyučujícího (kresba v kódu, fotka v repozitáři není). Životy = počet hráčů × 7 (v nastavení 5, 7 nebo 10), každá správná odpověď (i od vyřazených) ubere jeden, od třetí v řadě dva. Poničení má čtyři stupně podle zbývajících životů (`skodaZ`). Telefonům jde stav v `stav.b` = `[zbývá, celkem, zásahy v kole, jméno]`.
- **Zvuky a hlášky obludy:** `sichta/zvuky.js` (počítané v prohlížeči, bez nahrávek, hrají jen na plátně, vypínač v liště nebo klávesa M, volba v `sichta.zvuk`) a `sichta/hlasky-obludy.js` (seznamy vět podle situace, stačí přepsat text).
- **Nálepky a tipy vyřazených:** odcházejí s odpovědí jako `e` (pořadí v `NALEPKY`) a `w` (značka hráče), pravidla databáze se kvůli nim neměnila. Platí první tip.
- **Připravenost na zkoušku:** `pripravenost()` v `sichta/hra.js`. Umíš = správně aspoň ve dvou různých dnech a naposledy bez chyby; záznam otázky v `sichta.v1` je `[úroveň, kdy znovu, počet dnů, poslední den]`.
- **Hlášky a sbírka průšvihů:** `sichta/hlasky.js` (vlastní texty, denní se vybírá podle data) a `sichta/prusvihy.js` (skutečné případy, každý se zdrojem; částka jen tam, kde ji zdroj uvádí). Karta je za každých 10 správných odpovědí.
- Připojení telefonů jde přes Firebase Realtime Database: adresa a webový klíč patří do `sichta/server.js`, pravidla z `sichta/pravidla-firebase.json` do konzole Firebase, zapnuté musí být anonymní přihlášení. Místnost se po zavření smaže.
- Otázky: `src/banka.js`, převzetí nové sady popisuje `tools/banka/README.txt`.
- Písmo Barlow (SIL OFL) je přibalené v `sichta/font/`.
