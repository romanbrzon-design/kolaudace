/* Co říká obluda (vyučující) v bublině na plátně při vyřazovačce.
   Výměna = přepsat text v uvozovkách, přidání = další řádek zakončený čárkou. Délka nejvýš asi 45 znaků, ať bublina zůstane malá.
   Z každého seznamu se vybírá náhodně a nic se neopakuje, dokud se nevystřídají všechny. Prázdný seznam [] = v té chvíli mlčí.
   Texty jsou zatím vymyšlené, vlastní věty vyučujícího sem teprve přijdou. */
const HLASKY_OBLUDY = {
  /* první kolo */
  nastup: ['Tak se ukažte.', 'Vidím tu samé neviňátko.', 'Kdo se učil, ten se nebojí.', 'Mobily ven. Dneska výjimečně.'],
  /* začátek některých dalších otázek */
  otazka: ['Tohle jsme říkali. Dvakrát.', 'Čtěte celé zadání.', 'Neopisovat, vidím vás.', 'Na tuhle se těším.', 'Tohle bylo na tabuli.', 'Ticho v lavicích. To je podezřelé.', 'Soused to taky neví.', 'Přemýšlet se smí.'],
  /* kolo Najdi vadu */
  vykres: ['Kdo to takhle nakreslil?', 'Něco tu nesedí. Co?', 'Tohle bych nepodepsal.', 'Dívejte se. Pořádně.'],
  /* posledních pět vteřin */
  cas: ['Tik, tak.', 'Čas běží!', 'Už to bude?', 'Beton tuhne!', 'Odevzdávat!'],
  /* zásah: čím méně životů, tím nižší řádek */
  zasah0: ['Na tohle jste se učili?', 'To jen zašimralo.', 'Náhoda.', 'Lehká otázka, no.'],
  zasah1: ['Au. Kdo vám poradil?', 'Hm. Někdo dával pozor.', 'Tohle mě trochu štíplo.', 'Dobře, přitvrdíme.'],
  zasah2: ['Počkat, tohle nebylo v plánu.', 'Kdo vám dal moje poznámky?', 'Začínám vás brát vážně.', 'Moje kravata!'],
  zasah3: ['Dost! Zkoušku dáme jindy.', 'Nešla by přestávka?', 'Tohle má praskliny. Já taky.', 'Ještě stojím!'],
  /* v kole vypadla aspoň čtvrtina lidí, co ještě hráli */
  vypadli: ['A lavice řídnou.', 'Na shledanou v opravném termínu.', 'Tuhle si zopakujeme.', 'Kdo chybí, ať se přihlásí.'],
  /* nikdo netrefil, obluda nepřišla o nic */
  mimo: ['Ani škrábnutí.', 'Tak tohle dáme znovu.', 'Ticho. Krásné ticho.', 'To mi udělalo radost. Bohužel.'],
  /* právě přišel o poslední život a závěrečná obrazovka po prohře */
  porazen: ['Dobře. Umíte to.', 'Vzdávám se. Zapsáno.', 'Nemám, co bych vás naučil.'],
  /* závěrečná obrazovka, když přežil */
  odolal: ['Příště si vezměte víc lidí.', 'Stojím. Jako dobře založený dům.', 'Uvidíme se u zkoušky.']
};
