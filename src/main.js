import './styles/style.scss';
import products from './modules/products.mjs';
import { createStarsHTML, announceProductCount } from './helpers.mjs';
import { scrollToTop } from './modules/scrollToTop.mjs';
import { initCart } from './modules/cart.mjs';
import { getUnitPrice } from './modules/pricingRules.mjs';

scrollToTop();

//----------------------------------------------------------------------------
// -------------------------DOM + STATE---------------------------------------
//----------------------------------------------------------------------------
//fetching from /moduels/files
const cartApi = initCart(products);
// ✅ TEST: force Friday 15:30 to verify weekend surcharge logic
// const now = new Date('2026-02-06T15:30:00');
const now = new Date(); // live mode
//------------------------------------------------------
// DOM
//------------------------------------------------------
//------------------------------------------------------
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
//------------------------------------------------------
// Sort BTN ( the one iconbtn för sort-list)
//------------------------------------------------------
const sortBtn = document.querySelector('#sortBtn');
const sortMenu = document.querySelector('.sort-menu');
//------------------------------------------------------
// Sort BY Buttons
//------------------------------------------------------
const sortByNameBtn = document.querySelector('#sortByNameBtn');
const sortByPriceBtn = document.querySelector('#sortByPriceBtn');
const sortByRatingBtn = document.querySelector('#sortByRatingBtn');
const sortByCategoryBtn = document.querySelector('#sortByCategoryBtn');
const sortResetBtn = document.querySelector('#sortResetBtn');
//------------------------------------------------------
// SORT titel-label
//------------------------------------------------------
const sortLabel = document.querySelector('#sortLabel');
sortLabel.textContent = ''; // empty by default
//------------------------------------------------------
// Result staus (quantity of products in sort/filter & cart)
//------------------------------------------------------
const resultStatus = document.querySelector('#resultStatus');

//-------------------------------------------------------------------
// STATE
//--------------------------------------------------------------------

// Array for filtered products
let filteredProducts = Array.from(products);
// Status text
let statusContext = 'Showing All products';

//----------------------------------------------------------------------------
// ---------------------------EVENTHANDLERS-----------------------------------
//----------------------------------------------------------------------------

//------------------------------------------------------
// Filter Event handler
//------------------------------------------------------
veganFilterBtn.addEventListener('click', handleVeganFilterClick);
glutenFreeFilterBtn.addEventListener('click', handleGlutenFreeFilterClick);
fullMontyFilterBtn.addEventListener('click', handlefullMontyFilterClick);
showAllFilterBtn.addEventListener('click', handleshowAllFilterClick);
//------------------------------------------------------
// Sort btn click event
//------------------------------------------------------
sortBtn.addEventListener('click', () => {
  sortMenu.hidden = !sortMenu.hidden;
  sortBtn.setAttribute('aria-expanded', String(!sortMenu.hidden));
});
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

//----------------------------------------------------------------------------
// ------------------------------FUNCTIONS------------------------------------
//----------------------------------------------------------------------------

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
// Functions for SORT meny CLOSE
//------------------------------------------------------
function closeSortMenu() {
  sortMenu.hidden = true;
  sortBtn.setAttribute('aria-expanded', 'false');
}
//------------------------------------------------------
// Functions for increase & decrease buttons ( + - )
//------------------------------------------------------
function increaseProductCount(e) {
  const id = e.currentTarget.dataset.id;
  const input = document.querySelector(`#qty-${id}`);
  if (!input) return;

  input.value = Number(input.value) + 1;
}

function decreaseProductCount(e) {
  const id = e.currentTarget.dataset.id;
  const input = document.querySelector(`#qty-${id}`);
  if (!input) return;

  const currentValue = Number(input.value);
  if (currentValue <= 0) return;

  input.value = currentValue - 1;
}

//------------------------------------------------------
// Functions for Add to cart button
//------------------------------------------------------
function addProductToCart(e) {
  const id = Number(e.currentTarget.dataset.id);

  const input = document.querySelector(`#qty-${id}`);
  if (!input) return;

  const amountToAdd = Number(input.value);
  // if input has 0 - do nothing
  if (amountToAdd <= 0) return;

  const product = products.find(p => Number(p.id) === id);
  if (!product) return;
  //goes to variabel that goes to another module
  cartApi.addItem(product, amountToAdd);

  //rester input after adding
  input.value = 0;
}

//------------------------------------------------------
// product container and prints the currently filtered products.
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
        <figure class="product-media" aria-label="${currentProduct.name}">
          <img src="${currentProduct.img}" alt="${currentProduct.altText}" loading="lazy" width="297" height="400">
        </figure>
  
        <div class="product-row product-row--top">
            <div class="product-rating">
              ${starsHTML}
            </div>
            <span class="sr-only" aria-hidden="true" aria-label="Rating ${currentProduct.rating} out of 5" ></span>
            <p class="product-categories">${currentProduct.category}</p>
        </div>
  
        <div class="product-meta">
          <div class="product-row product-row--middle">
            <h3 class="product-name">${currentProduct.name}</h3>
            <p class="product-price"> ${getUnitPrice(currentProduct.price, now).toFixed(2)} $</p>
          </div>
          
          <div class="product-row product-row--bottom">
            <div class="qty" aria-label="Quantity">
              <button type="button" class="qty__btn decrease" aria-label="Decrease ${currentProduct.name} quantity" data-id="${currentProduct.id}">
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
                  disabled
                  readonly
                  inputmode="numeric"/>
              </label>
              <button type="button" class="qty__btn increase" aria-label="Increase ${currentProduct.name} quantity" data-id="${currentProduct.id}">
                <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M7 0C7.26522 0 7.51957 0.105357 7.70711 0.292893C7.89464 0.48043 8 0.734784 8 1V6H13C13.2652 6 13.5196 6.10536 13.7071 6.29289C13.8946 6.48043 14 6.73478 14 7C14 7.26522 13.8946 7.51957 13.7071 7.70711C13.5196 7.89464 13.2652 8 13 8H8V13C8 13.2652 7.89464 13.5196 7.70711 13.7071C7.51957 13.8946 7.26522 14 7 14C6.73478 14 6.48043 13.8946 6.29289 13.7071C6.10536 13.5196 6 13.2652 6 13V8H1C0.734784 8 0.48043 7.89464 0.292893 7.70711C0.105357 7.51957 0 7.26522 0 7C0 6.73478 0.105357 6.48043 0.292893 6.29289C0.48043 6.10536 0.734784 6 1 6H6V1C6 0.734784 6.10536 0.48043 6.29289 0.292893C6.48043 0.105357 6.73478 0 7 0Z" fill="#508DED"/>
                </svg>
              </button>
              </div>
              <button type="button" class="buy-btn" data-id="${currentProduct.id}" aria-label="Add ${currentProduct.name} to cart">
                Add 
                <svg width="21" height="21" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.5 1.5H4.83333L5.5 4.83333M5.5 4.83333H31.5L24.8333 18.1667H8.16667M5.5 4.83333L8.16667 18.1667M8.16667 18.1667L4.345 21.9883C3.295 23.0383 4.03833 24.8333 5.52333 24.8333H24.8333M24.8333 24.8333C23.9493 24.8333 23.1014 25.1845 22.4763 25.8096C21.8512 26.4348 21.5 27.2826 21.5 28.1667C21.5 29.0507 21.8512 29.8986 22.4763 30.5237C23.1014 31.1488 23.9493 31.5 24.8333 31.5C25.7174 31.5 26.5652 31.1488 27.1904 30.5237C27.8155 29.8986 28.1667 29.0507 28.1667 28.1667C28.1667 27.2826 27.8155 26.4348 27.1904 25.8096C26.5652 25.1845 25.7174 24.8333 24.8333 24.8333ZM11.5 28.1667C11.5 29.0507 11.1488 29.8986 10.5237 30.5237C9.89857 31.1488 9.05072 31.5 8.16667 31.5C7.28261 31.5 6.43477 31.1488 5.80964 30.5237C5.18452 29.8986 4.83333 29.0507 4.83333 28.1667C4.83333 27.2826 5.18452 26.4348 5.80964 25.8096C6.43477 25.1845 7.28261 24.8333 8.16667 24.8333C9.05072 24.8333 9.89857 25.1845 10.5237 25.8096C11.1488 26.4348 11.5 27.2826 11.5 28.1667Z" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
          </div>
        </div>
      </li>
    `;
    // add the card to the list
    productsListing.innerHTML += html;
  }

  // decrease & increase buttons AND Add to cart

  const buyButtons = document.querySelectorAll('#products .buy-btn');
  buyButtons.forEach(btn => btn.addEventListener('click', addProductToCart));

  const increaseButtons = document.querySelectorAll('#products button.increase');
  increaseButtons.forEach(btn => btn.addEventListener('click', increaseProductCount));

  const decreaseButtons = document.querySelectorAll('#products button.decrease');
  decreaseButtons.forEach(btn => btn.addEventListener('click', decreaseProductCount));

  // SR-only for quantity of showed products
  announceProductCount({
    resultEl: resultStatus,
    listLength: filteredProducts.length,
    context: statusContext,
    sortLabel: sortLabel.textContent.trim(),
  });
}

// Printing all products to DOM
requestAnimationFrame(() => {
  printProducts();
});
