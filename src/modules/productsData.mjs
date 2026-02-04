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
    altText: 'White frosted donut with rainbow sprinkles and blueberry flavor',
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
    price: 2,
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
products.forEach((product, index) => {
  product.id ??= String(index + 1);
});

export default products;
