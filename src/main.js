import './styles/style.scss';
import products from './products.mjs';
import { createStarsHTML, announceProductCount } from './helpers.mjs';

//----------------------------------------------------------------------------
// -------------------------DOM + STATE---------------------------------------
//----------------------------------------------------------------------------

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

//------------------------------------------------------
// Dialog & Cart
//------------------------------------------------------

const cartDialog = document.querySelector('#cartDialog');
const cartBtn = document.querySelector('.cart-btn');
const closeCartBtn = cartDialog.querySelector('.close-cart-btn');

const cartItemEl = document.querySelector('#cartItems');
const cartEmptyTextEl = document.querySelector('#cartEmptyText');
const cartSubtotalEl = document.querySelector('#cartSubtotal');
const cartShippingEl = document.querySelector('#cartShipping');
const cartTotalEl = document.querySelector('#cartTotal');

const cartBadgeEl = document.querySelectorAll('.cart-badge');
const cartStatusEl = document.querySelector('#cartStatus');
//-------------------------------------------------------------------
// STATE
//--------------------------------------------------------------------

// Array for filtered products
let filteredProducts = Array.from(products);
// Status text
let statusContext = 'Showing All products';
// cart
let cart = [];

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

//------------------------------------------------------
// Event for Dialog & Cart
//------------------------------------------------------
//open modal
cartBtn.addEventListener('click', () => {
  cartDialog.showModal();
  cartBtn.setAttribute('aria-expanded', 'true');
});
//close modal
closeCartBtn.addEventListener('click', () => {
  cartDialog.close();
});
cartDialog.addEventListener('close', () => {
  cartBtn.setAttribute('aria-expanded', 'false');
});

// Event for - adding to cartbadge & listitem to cart
cartItemEl.addEventListener('click', e => {
  const incBtn = e.target.closest('.cart-inc');
  const decBtn = e.target.closest('.cart-dec');
  if (!incBtn && !decBtn) return;

  const id = Number((incBtn || decBtn).dataset.id);
  const index = cart.findIndex(item => Number(item.id) === id);
  if (index === -1) return;

  if (incBtn) cart[index].amount += 1;
  if (decBtn) cart[index].amount -= 1;

  if (cart[index].amount <= 0) cart.splice(index, 1);

  renderCart();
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

  //If product exist - add amout
  const index = cart.findIndex(item => Number(item.id) === id);

  if (index === -1) {
    cart.push({
      id,
      name: product.name,
      price: product.price,
      amount: amountToAdd,
    });
  } else {
    cart[index].amount += amountToAdd;
  }

  //rester input after adding
  input.value = 0;

  renderCart();
}

//------------------------------------------------------
// Functions for CART update
//------------------------------------------------------
function getCartCount() {
  return cart.reduce((sum, item) => sum + item.amount, 0);
}

function calcSubTotal() {
  return cart.reduce((sum, item) => sum + item.amount * item.price, 0);
}
//can adjust w/ discount & shipping (20)
function calcShipping(subtotal, count) {
  if (count === 0) return 0;
  return 20; //
}

function updateCartBadge() {
  const count = getCartCount();

  // badge / badges (if i add more that one cart-icon)
  cartBadgeEl.forEach(badge => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
    badge.setAttribute('aria-hidden', true);
  });

  // SR-only rule
  if (cartStatusEl) {
    cartStatusEl.textContent = count === 0 ? 'Cart is empty' : `Cart has ${count} items`;
  }
}

// Function for cartdialog updates & list
function renderCart() {
  if (cart.length === 0) {
    cartEmptyTextEl.hidden = false;
    cartItemEl.innerHTML = '';
  } else {
    cartEmptyTextEl.hidden = true;

    //HTML in cart list
    cartItemEl.innerHTML = cart
      .map(item => {
        const lineTotal = item.amount * item.price;
        return `
      <li class="cart-item" data-id="${item.id}"> 
        <p class="cart-item-name">${item.name}</p>   
        <div class="cart-item-controls qty" aria-label="Quantity for ${item.name}">
          <button type="button" class="cart-dec qty__btn" data-id="${item.id}" aria-label="Decrease ${item.name}">
            <svg aria-hidden="true" focusable="false" width="14" height="2" viewBox="0 0 14 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2H1C0.734784 2 0.48043 1.89464 0.292893 1.70711C0.105357 1.51957 0 1.26522 0 1C0 0.734784 0.105357 0.48043 0.292893 0.292893C0.48043 0.105357 0.734784 0 1 0H13C13.2652 0 13.5196 0.105357 13.7071 0.292893C13.8946 0.48043 14 0.734784 14 1C14 1.26522 13.8946 1.51957 13.7071 1.70711C13.5196 1.89464 13.2652 2 13 2Z" fill="#508DED"/>
            </svg>
          </button>
          <label class="qty__label" for="cart-qty-${item.id}">
            <span class="sr-only">Quantity for ${item.name}</span>
            <input
              class="qty__input"
              id="cart-qty-${item.id}"
              name="cart-qty-${item.id}"
              type="number"
              value="${item.amount}"
              min="0"
              readonly
              inputmode="numeric"
            />
          </label>
          <button type="button" class="qty__btn cart-inc" data-id="${item.id}" aria-label="Increase ${item.name}">
            <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7 0C7.26522 0 7.51957 0.105357 7.70711 0.292893C7.89464 0.48043 8 0.734784 8 1V6H13C13.2652 6 13.5196 6.10536 13.7071 6.29289C13.8946 6.48043 14 6.73478 14 7C14 7.26522 13.8946 7.51957 13.7071 7.70711C13.5196 7.89464 13.2652 8 13 8H8V13C8 13.2652 7.89464 13.5196 7.70711 13.7071C7.51957 13.8946 7.26522 14 7 14C6.73478 14 6.48043 13.8946 6.29289 13.7071C6.10536 13.5196 6 13.2652 6 13V8H1C0.734784 8 0.48043 7.89464 0.292893 7.70711C0.105357 7.51957 0 7.26522 0 7C0 6.73478 0.105357 6.48043 0.292893 6.29289C0.48043 6.10536 0.734784 6 1 6H6V1C6 0.734784 6.10536 0.48043 6.29289 0.292893C6.48043 0.105357 6.73478 0 7 0Z" fill="#508DED"/>
            </svg>
          </button>
        </div>
        <p class="cart-item-line">$${lineTotal.toFixed(2)}</p>
      </li>`;
      })
      .join('');
  }

  // SUMS / TOTALS
  const subtotal = calcSubTotal();
  const count = getCartCount();
  const shipping = calcShipping(subtotal, count);
  const total = subtotal + shipping;

  cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  cartShippingEl.textContent = `$${shipping.toFixed(2)}`;
  cartTotalEl.textContent = `$${total.toFixed(2)}`;

  updateCartBadge();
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
            <div class="product-rating" aria-label="Rating ${currentProduct.rating} out of 5">
              ${starsHTML}
            </div>
            <p class="product-categories">${currentProduct.category}</p>
        </div>
  
        <div class="product-meta">
          <div class="product-row product-row--middle">
            <h3 class="product-name">${currentProduct.name}</h3>
            <p class="product-price">${currentProduct.price} $</p>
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
printProducts();
