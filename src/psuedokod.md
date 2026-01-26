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
* skapa buttons som räknar upp / ner i input-number
* skapa funktion för mina buttons i input

* se till att en span bage intill cart ikon räknar upp vid add klick

# Varukorg

* skapa en dialog som täcker hela skärmen där varukorgen ska ligga
  * innehåll i cart med rubrik,logga,ruta med: subtotal, shipping, discount, total. samt en rabattkods input
  - clear my cart knapp
  - checkout knapp
    - kopplad till ett kundformulär (dialog)
    
* koppla add knappen till varukorgen
* Översikt av tillagda produkter
  * Plus - och minus knappar vid varje tillagd produkt
  -  remove all ikon + funktionen 
- Summera alla munkar från objekt-arrayen som man har beställt av
- Om det är måndag och klockan är mindre än 10, gångra med 0,9 för att applicera 10 % rabatt.
- Skriv ut texten i varukorgen

# Beställningsformulär

* Dialog med form
- se till att använda Regex för att säkerställa att email, personuppgifter osv är ifyllda korrekt - om inte lägg in ett ex i labeln
- Beställ knapp där det ska komma upp en typ av popup - tack och dina varor kommer om ( om tid finns lägg in en minutnedräkning)
* rabattkodsfält
* nyhetsbrev radio-button - iklickat by default 
* kortuppgifter / faktura uppgifter (ska togglas genom en radioknapp)
- Alla Gottfrid-reglerna (måndagsrabatt, helgpåslag, 10+ samma sort, fraktregler, faktura-spärr > 800 kr, 15-min timer)

## Övrigt
- meny knappen + nav? 
* scroll to to knapp (funktion)
- search funktionen? 
- bildspel? 

