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
  },
  {
    name: 'Blueberry Confetti',
    price: 1.7,
    rating: 5,
    category: 'Vegan',
    img: './assets/images/image-2.png',
  },
  {
    name: 'Vanilla dots',
    price: 1.4,
    rating: 3,
    category: 'Gluten Free',
    img: './assets/images/image-3.png',
  },
  {
    name: 'Orange Sunset',
    price: 1.5,
    rating: 4,
    category: 'Vegan',
    img: './assets/images/image-4.png',
  },
  {
    name: 'Choco Crunch',
    price: 1.6,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-5.png',
  },
  {
    name: 'Red berry Zebra',
    price: 1.65,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-6.png',
  },
  {
    name: 'Mini Bites Parade',
    price: 11,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-7.png',
  },
  {
    name: 'Big Bites Carnival',
    price: 12,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-8.png',
  },
  {
    name: 'Cookie Dough',
    price: 7,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-9.png',
  },
  {
    name: 'My Little Poppy',
    price: 1.6,
    rating: 4,
    category: 'Gluten Free',
    img: './assets/images/image-10.png',
  },
  {
    name: 'Matcha Mood',
    price: 1.8,
    rating: 5,
    category: 'Vegan',
    img: './assets/images/image-11.png',
  },
  {
    name: 'Vanilla Bean Bites',
    price: 1.5,
    rating: 3,
    category: 'Gluten Free',
    img: './assets/images/image-12.png',
  },
];
//------------------------------------------------------
// Stars template
//------------------------------------------------------
//------------------------------------------------------
const starSVG = ` <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.38796 1.69075C9.68796 0.76975 10.991 0.76975 11.29 1.69075L12.809 6.36475C12.8743 6.56524 13.0014 6.73993 13.172 6.86385C13.3427 6.98778 13.5481 7.0546 13.759 7.05475H18.674C19.643 7.05475 20.045 8.29475 19.262 8.86475L15.286 11.7528C15.1152 11.8769 14.9881 12.052 14.9229 12.2528C14.8576 12.4536 14.8577 12.6699 14.923 12.8708L16.441 17.5448C16.741 18.4668 15.686 19.2328 14.903 18.6628L10.927 15.7747C10.7561 15.6505 10.5502 15.5836 10.339 15.5836C10.1277 15.5836 9.92185 15.6505 9.75096 15.7747L5.77496 18.6628C4.99196 19.2328 3.93696 18.4658 4.23696 17.5448L5.75496 12.8708C5.82024 12.6699 5.82028 12.4536 5.75507 12.2528C5.68986 12.052 5.56276 11.8769 5.39196 11.7528L1.41596 8.86475C0.631963 8.29475 1.03596 7.05475 2.00396 7.05475H6.91796C7.12901 7.05481 7.33466 6.98809 7.50549 6.86415C7.67631 6.74021 7.80354 6.5654 7.86896 6.36475L9.38796 1.69075Z"stroke="currentColor"stroke-width="2"stroke-linecap="round"stroke-linejoin="round"/></svg>`;

// Printing product to specific section in DOM
//------------------------------------------------------
const productsListing = document.querySelector('#products ul');
//------------------------------------------------------
// Filter Buttons
//------------------------------------------------------
const veganFilterbtn = document.querySelector('#veganFilterBtn');
const glutenFreeFilterbtn = document.querySelector('#glutenFreeFilterBtn');
const fullMontyFilterbtn = document.querySelector('#fullMontyFilterBtn');
const showAllFilterbtn = document.querySelector('#showAllFilterBtn');
// Array for filtered products
let filteredProducts = Array.from(products);
//------------------------------------------------------
// Filter Event handler
//------------------------------------------------------
veganFilterbtn.addEventListener('click', handleVeganFilterClick);
glutenFreeFilterbtn.addEventListener('click', handleGlutenFreeFilterClick);
fullMontyFilterbtn.addEventListener('click', handlefullMontyFilterClick);
showAllFilterbtn.addEventListener('click', handleshowAllFilterClick);

//Rating Stars function
function createStarsHTML(raiting) {
  return Array.from({ length: 5 }, (_, starIndex) => {
    const isFilled = starIndex < raiting;
    return `<span class="star ${isFilled ? 'star--filled' : 'star--empty'}">${starSVG}</span>`;
  }).join('');
}

//------------------------------------------------------
// Functions for filter handler
//------------------------------------------------------
function handleshowAllFilterClick() {
  filteredProducts = Array.from(products);
  printProducts();
}
function handleVeganFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Vegan');
  printProducts();
}
function handleGlutenFreeFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Gluten Free');
  printProducts();
}
function handlefullMontyFilterClick() {
  filteredProducts = products.filter(product => product.category === 'Full Monty');
  printProducts();
}
//------------------------------------------------------
// Clears the product container and prints the currently filtered products.
//------------------------------------------------------
function printProducts() {
  // Clear product list befor re-rendering
  productsListing.innerHTML = '';
  // Loop
  for (let i = 0; i < filteredProducts.length; i++) {
    const currentProduct = filteredProducts[i];
    const starsHTML = createStarsHTML(currentProduct.rating);
    // Template for a product card (list-item)
    const html = ` 
      <li class="product-card">
        <figure class="product-media">
          <img src="${currentProduct.img}" alt="${currentProduct.name}">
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
              <button type="button" class="qty__btn qty__btn--minus" aria-label="Decrease quantity">−</button>
              <label class="qty__label">
                <span class="sr-only">Quantity</span>
                  <input
                  class="qty__input"
                  type="number"
                  min="0"
                  max="99"
                  step="1"
                  value="0"
                  inputmode="numeric"/>
              </label>
    
              <button type="button" class="qty__btn qty__btn--plus" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </li>
    `;
    // add the card to the list
    productsListing.innerHTML += html;
  }
}
// Printing all products to DOM
printProducts();
