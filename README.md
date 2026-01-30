
# Hej & välkommen till Lo's Donut Dispensary :doughnut:

Mitt första projekt i min JavaScript-kurs: en liten onepage-webbshop där du kan beställa donuts och få dem levererade till din dörr. Produktlista med produktnamn, pris, filtrering, sortering och rating. En fungerande varukorg, specialregler gällande bland annat rabatter/påslag. 

🔗 Live demo: [Lo's Donut Dispensary](https://lollolicense.github.io/Lo-s-Donut-Dispensary/)
📦 Repo : [LolloLicense] (https://github.com/LolloLicense/Lo-s-Donut-Dispensary)

![Desktop view - header & hero](/screenshots/desktop-hero.png)

![Desktop view - product list](/screenshots/desktop-products.png)

## Planering  :scroll:

- Design, bildredigering i Figma
- Ikoner Heroicons & Iconify
- Flödeschema i FigJam
- Logotyp Adobe Illustrator
- Pseudokod i VSC (löpande)

![Figjam flödeschema](/screenshots/figjam-flow.png)

## Funktioner :calling:

- Bläddra bland minst 10 produkter (namn, pris, rating, kategori)
- Filtrering på 3 kategorier
- Sortera på namn, pris, rating och kategori
- Öka/minska antal per produkt både i produktlistan och varukorgen
- Lägg till i varukorg och se totalsumman uppdateras sömlöst
- Projektet följer uppgiftens specialregler (måndagsrabatt, helgpåslag, fraktregler, faktura-limit och 15 min checkout-timer
- Checka ut via ett formulär med tidsfrist (validering + tydliga felmeddelanden)
- Få en orderbekräftelse-dialog med ETA
- Växla mellan dark/light mode
- Scroll to top button
- Visuell feedback: varukorgs-”wiggle” när antal uppdateras + loggan “bounce” i orderbekräftelsen (med prefers-reduced-motion)

![Mobile view](/screenshots/mobile-cart-checkout.png) 


## Tillgänglighet :duck: 

Jag har löpande kollat Firefox och Lighthouse för att följa a11y-riktlinjer. Firefox har ett klagomål på mina `<dialog>` "Fokuserbara element bör ha interaktiv semantik" - dessa varningar ligger på `<h2>` och `<li>`, dock anser jag att navigeringen med tangentbord fungerar fint.
Jag körde även en check på https://www.accessibilitychecker.org/ - hade svårt att tyda exakt vad som krävdes för 100%

![accessibilitychecker](/screenshots/accessibilitychecker.png)

- Allt går att använda med hjälp av tangentbordsnavigering
- Form-fel markeras tydligt med både statusmeddelanden där det behövs samt focus på input
- Dialoger har tydliga knappar och fokusflöde (close/reset)
- Kontrollerade kontraster i färgpaletten:  https://www.aremycolorsaccessible.com/

![Lighthouse analys](/screenshots/lighthouse.png)
![HTML validation analys](/screenshots/validation-html.png)
![CSS validation analys](/screenshots/validation-css.png)

## Stack :dollar:

- HTML
- SCSS (Sass)
- Vanilla JavaScript (ES Modules)
- Vite
- prettier

### Kör lokalt: `npm install` → `npm run dev`

## Credits :love_letter: 

  - Ikoner: Heroicons & Iconify
  - Typsnitt: Dazzle Unicase | Poppins | Cherry Bomb One
  - Bilder:
    - [Pexels – Tima Miroshnichenko](https://www.pexels.com/sv-se/@tima-miroshnichenko/)
    - [Pexels – Simeon Mihaylov](https://www.pexels.com/sv-se/@simeon-mihaylov/)
    - [Pexels – Planka](https://www.pexels.com/sv-se/@planka/)
    - [Pexels – Jakub Zerdzicki](https://www.pexels.com/sv-se/@jakubzerdzicki/)
    - [Pexels – Frostroomhead](https://www.pexels.com/sv-se/@frostroomhead/)
    - [Pexels – Electra Studio](https://www.pexels.com/sv-se/@electra-studio-32883186/)
    - [Pexels – Deeana Creates](https://www.pexels.com/sv-se/@deeanacreates/)
    - [Unsplash – Yoganovad](https://unsplash.com/@yoganovad) 


## Utmaningar :rocket: 

Det fanns såklart många utmaningar i det här projektet, JavaScript är otroligt knövligt och fantastiskt. Att jobba med templates i JS var helt nytt för mig, samma gäller att koppla ihop kedjor av händelser. Tidigare har jag bara arbetat med enklare funktioner t.ex. att lägga på addEventListener på knappar och dark mode så detta var verkligen en utmaning. Jag upplevde också att planeringen inte var lika straightforward som med en enklare sida. Att måla upp ett flöde var svårt när man inte riktigt har grepp på JavaScript och dess logik. 
Mappstruktur och DRY är något jag vill bli bättre på.

## Lärdomar :boom:

- Att skriva pseudokod och att klura ut flöden och händelsekedjor är verkligen något jag kommer anamma i framtida projekt.
- Leta i dokumentation och forum efter tips och information
- Lägg mycket mer tid på planeringen, sätt färger och design tidigt i skedet och bestäm hur ett dark mode skulle se ut och sätt dess variabler redan från början. 
- JavaScript är otroligt kraftfullt, allt är möjligt, bara man lär sig. 

### Resurser 
MDN, dokumentation, olika forumtrådar samt AI som bollplank vid felsökning och struktur.

#### Projekt av: Louise Sverkström :octocat:

Tack för att du kikade förbi! 

![Order confirm view](/screenshots/mobile-orderconfirm.png)