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
    img: './assets/images/image-1.png'
  },
  {
    name: 'Blueberry Confetti',
    price: 1.7,
    rating: 5,
    category: 'Vegan',
    img: './assets/images/image-2.png'
  },
  {
    name: 'Vanilla dots',
    price: 1.4,
    rating: 4,
    category: 'Gluten Free',
    img: './assets/images/image-3.png'
  },
  {
    name: 'Orange Sunset',
    price: 1.5,
    rating: 4,
    category: 'Vegan',
    img: './assets/images/image-4.png'
  },
  {
    name: 'Choco Crunch',
    price: 1.6,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-5.png'
  },
  {
    name: 'Red berry Zebra',
    price: 1.65,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-6.png'
  },
  {
    name: 'Mini Bites Parade',
    price: 11,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-7.png'
  },
  {
    name: 'Big Bites Carnival',
    price: 12,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-8.png'
  },
  {
    name: 'Cookie Dough',
    price: 7,
    rating: 4,
    category: 'Full Monty',
    img: './assets/images/image-9.png'
  },
  {
    name: 'My Little Poppy',
    price: 1.6,
    rating: 4,
    category: 'Gluten Free',
    img: './assets/images/image-10.png'
  },
  {
    name: 'Matcha Mood',
    price: 1.8,
    rating: 4,
    category: 'Vegan',
    img: './assets/images/image-11.png'
  },
  {
    name: 'Vanilla Bean Bites',
    price: 1.5,
    rating: 4,
    category: 'Gluten Free',
    img: './assets/images/image-12.png'
  }
];
//------------------------------------------------------
// Printing product to specific section in DOM
//------------------------------------------------------
const productsListing = document.querySelector('#products ul');
// Array for filtered products
let filteredProducts = Array.from(products);
//------------------------------------------------------
// Filter Buttons
//------------------------------------------------------
const veganFilterbtn = document.querySelector('#veganFilterBtn');
const glutenFreeFilterbtn = document.querySelector('#glutenFreeFilterBtn');
const fullMontyFilterbtn = document.querySelector('#fullMontyFilterBtn');
const showAllFilterbtn = document.querySelector('#showAllFilterBtn');
//------------------------------------------------------
// Filter Event handler
//------------------------------------------------------
veganFilterbtn.addEventListener('click', handleVeganFilterClick);
glutenFreeFilterbtn.addEventListener('click', handleGlutenFreeFilterClick);
fullMontyFilterbtn.addEventListener('click', handlefullMontyFilterClick);
showAllFilterbtn.addEventListener('click', handleshowAllFilterClick);

//------------------------------------------------------
// Functions for filter handler
//------------------------------------------------------
function handleshowAllFilterClick() {
  filteredProducts = Array.from(products);
  printProducts();
}
function handleVeganFilterClick() {
  filteredProducts = products.filter((product) => product.category === 'Vegan');
  printProducts();
}
function handleGlutenFreeFilterClick() {
  filteredProducts = products.filter(
    (product) => product.category === 'Gluten Free'
  );
  printProducts();
}
function handlefullMontyFilterClick() {
  filteredProducts = products.filter(
    (product) => product.category === 'Full Monty'
  );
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
    // Template for a product card (list-item)
    const html = ` 
      <li class="product-card">
        <figure class="product-media">
          <img src="${currentProduct.img}" alt="${currentProduct.name}">
        </figure>
  
        <div class="product-row product-row--top">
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
