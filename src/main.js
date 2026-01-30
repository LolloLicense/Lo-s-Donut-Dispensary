import './styles/style.scss';
import products from './modules/productsData.mjs';
import { initScrollToTop, initThemeToggle, getFullDate } from './modules/uiHelpers.mjs';
import { initCart } from './modules/cart.mjs';
import { initProductsUi } from './modules/productsUi.mjs';

//fetching from /moduels/files
const cartApi = initCart(products);
// ✅ TEST: force Friday 15:30 to verify weekend surcharge logic
// const now = new Date('2026-02-06T15:30:00');
const now = new Date(); // live mode

getFullDate();
initThemeToggle();
initScrollToTop();
initProductsUi({ products, cartApi, now });
