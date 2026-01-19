import './styles/style.scss';

//------------------------------------------------------
// Products objects with name, price, rating, category and image path
//------------------------------------------------------
const products = [
  {
    name: 'Sprinkle Milkshake',
    price: 1.5,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-1.png',
    altText: 'Pink frosted donut with rainbow sprinkles',
  },
  {
    name: 'Blueberry Confetti',
    price: 1.7,
    rating: 5,
    category: 'Vegan',
    img: './assets/images/image-2.png',
    altText: 'White frosted donut with rainbow sprinkles and bluberryflavor',
  },
  {
    name: 'Vanilla dots',
    price: 1.4,
    rating: 3,
    category: 'Gluten Free',
    img: './assets/images/image-3.png',
    altText: 'White frosted donut with colored dot sprinkles',
  },
  {
    name: 'Orange Sunset',
    price: 1.5,
    rating: 4,
    category: 'Vegan',
    img: './assets/images/image-4.png',
    altText: 'White frosted donut with rainbow sprinkles on a orange table',
  },
  {
    name: 'Choco Crunch',
    price: 1.6,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-5.png',
    altText: 'Chocolate-glazed donut with sprinkles on a pink background',
  },
  {
    name: 'Red berry Zebra',
    price: 1.65,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-6.png',
    altText: 'White and red striped frosted donut with a berry bun',
  },
  {
    name: 'Mini Bites Parade',
    price: 11,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-7.png',
    altText: 'Assorted mini donuts scattered on a light background',
  },
  {
    name: 'Big Bites Carnival',
    price: 12,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-8.png',
    altText: 'Assorted frosted donut mixed stack',
  },
  {
    name: 'Cookie Dough',
    price: 7,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-9.png',
    altText: 'Cookie dough donut with cookie pieces hold up by a fork',
  },
  {
    name: 'My Little Poppy',
    price: 1.6,
    rating: 4,
    category: 'Gluten Free',
    img: './assets/images/image-10.png',
    altText: 'Pink frosted donuts with colorful sprinkles',
  },
  {
    name: 'Matcha Mood',
    price: 1.8,
    rating: 5,
    category: 'Vegan',
    img: './assets/images/image-11.png',
    altText: 'Matcha-glazed donut topped with dark crumbs',
  },
  {
    name: 'Vanilla Bean Bites',
    price: 1.5,
    rating: 3,
    category: 'Gluten Free',
    img: './assets/images/image-12.png',
    altText: 'Small vanilla bean donuts scattered on a blue background',
  },
];
//Give each product an ID in the index
products.forEach((p, i) => {
  p.id ??= `p${i + 1}`;
});
//------------------------------------------------------
// Stars template
//------------------------------------------------------
//------------------------------------------------------
const starSVG = ` <svg aria-hidden="true" focusable="false" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.38796 1.69075C9.68796 0.76975 10.991 0.76975 11.29 1.69075L12.809 6.36475C12.8743 6.56524 13.0014 6.73993 13.172 6.86385C13.3427 6.98778 13.5481 7.0546 13.759 7.05475H18.674C19.643 7.05475 20.045 8.29475 19.262 8.86475L15.286 11.7528C15.1152 11.8769 14.9881 12.052 14.9229 12.2528C14.8576 12.4536 14.8577 12.6699 14.923 12.8708L16.441 17.5448C16.741 18.4668 15.686 19.2328 14.903 18.6628L10.927 15.7747C10.7561 15.6505 10.5502 15.5836 10.339 15.5836C10.1277 15.5836 9.92185 15.6505 9.75096 15.7747L5.77496 18.6628C4.99196 19.2328 3.93696 18.4658 4.23696 17.5448L5.75496 12.8708C5.82024 12.6699 5.82028 12.4536 5.75507 12.2528C5.68986 12.052 5.56276 11.8769 5.39196 11.7528L1.41596 8.86475C0.631963 8.29475 1.03596 7.05475 2.00396 7.05475H6.91796C7.12901 7.05481 7.33466 6.98809 7.50549 6.86415C7.67631 6.74021 7.80354 6.5654 7.86896 6.36475L9.38796 1.69075Z"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"/></svg>`;

// Printing product to specific section in DOM
//------------------------------------------------------
const productsListing = document.querySelector('#products ul');
//------------------------------------------------------
// Filter Buttons
//------------------------------------------------------
const veganFilterBtn = document.querySelector('#veganFilterBtn');
const glutenFreeFilterBtn = document.querySelector('#glutenFreeFilterBtn');
const fullMontyFilterBtn = document.querySelector('#fullMontyFilterBtn');
const showAllFilterBtn = document.querySelector('#showAllFilterBtn');
// Array for filtered products
let filteredProducts = Array.from(products);
// Status text
let statusContext = 'Showing All products';
//------------------------------------------------------
// Filter Event handler
//------------------------------------------------------
veganFilterBtn.addEventListener('click', handleVeganFilterClick);
glutenFreeFilterBtn.addEventListener('click', handleGlutenFreeFilterClick);
fullMontyFilterBtn.addEventListener('click', handlefullMontyFilterClick);
showAllFilterBtn.addEventListener('click', handleshowAllFilterClick);
//------------------------------------------------------
// Sort BTN ( the one iconbtn för sort-list)
//------------------------------------------------------
const sortBtn = document.querySelector('#sortBtn');
const sortMenu = document.querySelector('.sort-menu');
//------------------------------------------------------
// Sort btn click event
//------------------------------------------------------
sortBtn.addEventListener('click', () => {
  sortMenu.hidden = !sortMenu.hidden;
  sortBtn.setAttribute('aria-expanded', String(!sortMenu.hidden));
});
//------------------------------------------------------
// SORT titel-label
//------------------------------------------------------
const sortLabel = document.querySelector('#sortLabel');
sortLabel.textContent = ''; // empty by default
//------------------------------------------------------
// Result staus (quantity of products in sort/filter & cart)
//------------------------------------------------------
const resultStatus = document.querySelector('#resultStatus');

//------------------------------------------------------
// Sort BY Buttons
//------------------------------------------------------
const sortByNameBtn = document.querySelector('#sortByNameBtn');
const sortByPriceBtn = document.querySelector('#sortByPriceBtn');
const sortByRatingBtn = document.querySelector('#sortByRatingBtn');
const sortByCategoryBtn = document.querySelector('#sortByCategoryBtn');
const sortResetBtn = document.querySelector('#sortResetBtn');
//------------------------------------------------------
// Sort Event handler
//------------------------------------------------------
sortByNameBtn.addEventListener('click', () => {
  handleSortByName();
  setSortLabel('A-Z');
  closeSortMenu();
});
sortByPriceBtn.addEventListener('click', () => {
  handleSortByPrice();
  setSortLabel('Price');
  closeSortMenu();
});
sortByRatingBtn.addEventListener('click', () => {
  handleSortByRating();
  setSortLabel('Rating');
  closeSortMenu();
});
sortByCategoryBtn.addEventListener('click', () => {
  handleSortByCategory();
  setSortLabel('Category');
  closeSortMenu();
});
sortResetBtn.addEventListener('click', () => {
  filteredProducts = Array.from(products);
  printProducts();
  setSortLabel('');
  closeSortMenu();
  statusContext = 'Showing All products';
});

//------------------------------------------------------
// Functions for FILTER handler
//------------------------------------------------------
function handleshowAllFilterClick() {
  filteredProducts = Array.from(products);
  statusContext = 'Filter: Showing All Products';
  printProducts();
}
function handleVeganFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Vegan');
  statusContext = 'Filter: Vegan';
  printProducts();
}
function handleGlutenFreeFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Gluten Free');
  statusContext = 'Filter: Gluten Free';
  printProducts();
}
function handlefullMontyFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Full Monty');
  statusContext = 'Filter: Full Monty';
  printProducts();
}
//------------------------------------------------------
// Functions for SORT titel-label
//------------------------------------------------------
function setSortLabel(text) {
  sortLabel.textContent = text;
}
//------------------------------------------------------
// Functions for SORT handler
//------------------------------------------------------
function handleSortByName() {
  filteredProducts.sort((product1, product2) => {
    const product1Name = product1.name.toLocaleUpperCase();
    const product2Name = product2.name.toLocaleUpperCase();

    if (product1Name < product2Name) return -1;
    if (product1Name > product2Name) return 1;

    return 0;
  });
  statusContext = '';
  printProducts();
}
//Price High 2 Low
function handleSortByPrice() {
  filteredProducts.sort((product1, product2) => product2.price - product1.price);
  statusContext = '';
  printProducts();
}
//Ratings High 2 low
function handleSortByRating() {
  filteredProducts.sort((product1, product2) => product2.rating - product1.rating);
  statusContext = '';
  printProducts();
}
//Category - Alfabeticly
function handleSortByCategory() {
  filteredProducts.sort((a, b) => {
    const aCat = a.category.toLocaleUpperCase();
    const bCat = b.category.toLocaleUpperCase();
    if (aCat < bCat) return -1;
    if (aCat > bCat) return 1;

    const aName = a.name.toLocaleUpperCase();
    const bName = b.name.toLocaleUpperCase();
    if (aName < bName) return -1;
    if (aName > bName) return 1;
    return 0;
  });
  statusContext = '';
  printProducts();
}
//------------------------------------------------------
// Functions for annoucing quantity of choosen product
//------------------------------------------------------
function announceProductCount(context = '') {
  const sort = sortLabel.textContent.trim();

  updateStatus(
    `${filteredProducts.length} products shown` +
      `${context ? ` (${context})` : ''}` +
      `${sort ? ` (Sort: ${sort})` : ''}.`
  );
}
//------------------------------------------------------
// Functions for RESULT staus
//------------------------------------------------------
function updateStatus(message) {
  resultStatus.textContent = message;
}
//------------------------------------------------------
// Functions for SORT meny CLOSE
//------------------------------------------------------
function closeSortMenu() {
  sortMenu.hidden = true;
  sortBtn.setAttribute('aria-expanded', 'false');
}
//------------------------------------------------------
//Rating Stars function
//------------------------------------------------------
function createStarsHTML(rating) {
  return Array.from({ length: 5 }, (_, starIndex) => {
    const isFilled = starIndex < rating;
    return `<span class="star ${isFilled ? 'star--filled' : 'star--empty'}">${starSVG}</span>`;
  }).join('');
}
//------------------------------------------------------
// Clears the product container and prints the currently filtered products.
//------------------------------------------------------
function printProducts() {
  // Clear product list before re-rendering
  productsListing.innerHTML = '';

  for (let i = 0; i < filteredProducts.length; i++) {
    const currentProduct = filteredProducts[i];
    const starsHTML = createStarsHTML(currentProduct.rating);
    const qtyId = `qty-${currentProduct.id}`;
    // Template for a product card (list-item)
    const html = ` 
      <li class="product-card">
        <figure class="product-media" aria-label="${products.name}">
          <img src="${currentProduct.img}" alt="${currentProduct.altText}">
        </figure>
  
        <div class="product-row product-row--top">
            <div class="product-rating" aria-label="Rating ${currentProduct.rating} out of 5">
              ${starsHTML}
            </div>
        </div>
  
        <div class="product-meta">
          <div class="product-row product-row--middle">
            <h3 class="product-name">${currentProduct.name}</h3>
            <p class="product-price">${currentProduct.price} $</p>
          </div>
  
          <div class="product-row product-row--bottom">
            <p class="product-categories">${currentProduct.category}</p>
            <div class="qty" aria-label="Quantity">
              <button type="button" class="qty__btn qty__btn--minus" aria-label="Decrease ${currentProduct.name} quantity">
              <svg aria-hidden="true" focusable="false" width="14" height="2" viewBox="0 0 14 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2H1C0.734784 2 0.48043 1.89464 0.292893 1.70711C0.105357 1.51957 0 1.26522 0 1C0 0.734784 0.105357 0.48043 0.292893 0.292893C0.48043 0.105357 0.734784 0 1 0H13C13.2652 0 13.5196 0.105357 13.7071 0.292893C13.8946 0.48043 14 0.734784 14 1C14 1.26522 13.8946 1.51957 13.7071 1.70711C13.5196 1.89464 13.2652 2 13 2Z" fill="#508DED"/>
              </svg>
              </button>
              <label class="qty__label" for="${qtyId}">
                <span class="sr-only">Quantity for ${currentProduct.name}</span>
                  <input
                  class="qty__input"
                  type="number"
                  id="${qtyId}"
                  name="${qtyId}"
                  min="0"
                  max="99"
                  step="1"
                  value="0"
                  inputmode="numeric"/>
              </label>
              <button type="button" class="qty__btn qty__btn--plus" aria-label="Increase quantity">
                <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M7 0C7.26522 0 7.51957 0.105357 7.70711 0.292893C7.89464 0.48043 8 0.734784 8 1V6H13C13.2652 6 13.5196 6.10536 13.7071 6.29289C13.8946 6.48043 14 6.73478 14 7C14 7.26522 13.8946 7.51957 13.7071 7.70711C13.5196 7.89464 13.2652 8 13 8H8V13C8 13.2652 7.89464 13.5196 7.70711 13.7071C7.51957 13.8946 7.26522 14 7 14C6.73478 14 6.48043 13.8946 6.29289 13.7071C6.10536 13.5196 6 13.2652 6 13V8H1C0.734784 8 0.48043 7.89464 0.292893 7.70711C0.105357 7.51957 0 7.26522 0 7C0 6.73478 0.105357 6.48043 0.292893 6.29289C0.48043 6.10536 0.734784 6 1 6H6V1C6 0.734784 6.10536 0.48043 6.29289 0.292893C6.48043 0.105357 6.73478 0 7 0Z" fill="#508DED"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </li>
    `;
    // add the card to the list
    productsListing.innerHTML += html;
  }
  // SR-only for quantity of showed products
  announceProductCount(statusContext);
}
// Printing all products to DOM
printProducts();
