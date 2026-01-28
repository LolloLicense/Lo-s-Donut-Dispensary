<!--     ( - = ej klart )( * = klart) -->

# Produkter

* products = [ { name, price, rating, category, images[] }, ... ]
* Hämta DOM+referens
* productsEl = querySelector('#products')
* skapa li
* skapa bild: 'asset/.....'
* skapa titel: product.name
* skapa meta: price, rating, category
* addera rating system

<!-- FILTER -->

* skapa filerknappar i html
* koppla dem med variablar & queryselcetor i js
* lägg på klick event på filetbtns
* koppla ihop filtering med #products
* skapa funktionen för filtrering

<!-- INPUT FÖR ADDERA PRODUKT -->

* skapa number input
* skapa buttons som räknar upp / ner i input*number
* skapa funktion för mina buttons i input

* se till att en span bage intill cart ikon räknar upp vid add klick samt animeras

# Varukorg

* skapa en <dialog> som täcker hela skärmen där varukorgen ska ligga
  * innehåll i cart med rubrik,logga,ruta med: subtotal, shipping, discount, total. samt en rabattkods input
  * clear my cart knapp
  * checkout knapp
    * kopplad till ett kundformulär (dialog)
    - koppla kunformlär till en pop-up där köpsammanställning & ATA räknas ner
* koppla add knappen till varukorgen
* Översikt av tillagda produkter
  * Plus - och minus knappar vid varje tillagd produkt
  * remove all ikon + funktionen

* Summera alla munkar från objekt-arrayen som man har beställt av
* animera varukorgsikoner

* Skriv ut texten i varukorgen

* Alla Gottfrid-reglerna (måndagsrabatt, helgpåslag, 10+ samma sort, fraktregler, faktura-spärr > 800 kr, 15-min timer)

# Beställningsformulär

* Dialog med form

* se till att använda Regex för att säkerställa att email, personuppgifter osv är ifyllda korrekt - om inte lägg in ett ex i labeln -namn för & efter ? /^\p{L}[\p{L}' \-]*$/u
 
* timer på beställningsformulär 15 min

* rabattkodsfält
* nyhetsbrev radio-button - iklickat by default
* kortuppgifter / faktura uppgifter (ska togglas genom en radioknapp)

## Övrigt

* order confirm 
- meny knappen + nav?

* scroll to to knapp (funktion)

- search funktionen -- BYT --Darkmode
- bildspel?
- alignments i sektionerna
