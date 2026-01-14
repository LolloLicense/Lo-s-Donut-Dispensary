# Produkter

- products = [ { name, price, rating, category, images[] }, ... ]
- Hämta DOM-referens
- productsEl = querySelector('#products')
- Render-funktion
- renderProducts(list)
- clear productsEl
- for each product in list
- card = createProductCard(product)
- append card to productsEl
- Skapa produktkort
- createProductCard(product)
- skapa li (eller article)
- skapa bild: img.src = product.images[0]
- skapa titel: product.name
- skapa meta: price, rating, category
- skapa knapp: "Add" (lägg data-id product.id)
- returnera noden
- Init
- renderProducts(products)

# Varukorg

- Översikta av tillagda produkter
- Plus - och minus knappar
- Slutsumma / totalsumma
- Fraktkostad
- Tömma hela varukorgen

# Beställningsformulär
