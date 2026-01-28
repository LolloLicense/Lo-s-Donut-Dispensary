//----------------------------------------------------------------------------
// -------------------------Pricing Ruels & discount--------------------------
//----------------------------------------------------------------------------

// DAYS definition
export function isWeekendPriceActive(date = new Date()) {
  const day = date.getDay();
  const hour = date.getHours();

  //friday after 15.00
  const friAfter15 = day === 5 && hour >= 15;
  // Sat & Sun all day
  const SAT = day === 6;
  const SUN = day === 0;
  const MonBefore3 = day === 1 && hour < 3;

  return friAfter15 || SAT || SUN || MonBefore3;
}
// prices for dif days
export function getUnitPrice(basePrice, date = new Date()) {
  return isWeekendPriceActive(date) ? basePrice * 1.15 : basePrice;
}
// Monday discounts
export function calcMondayDiscount(subtotal, date = new Date()) {
  const MONDAY = 1;
  const isMondayMorning = date.getDay() === MONDAY && date.getHours() < 10;

  if (!isMondayMorning) return 0;
  return subtotal * 0.1;
}

//BULK

// 10% discount for 10+ of same donut + weekend surcharge
export function calcLineTotal(item, date = new Date()) {
  const basePrice = getUnitPrice(item.price, date); // 15% ev.
  const unitPrice = item.amount >= 10 ? basePrice * 0.9 : basePrice; // 10% bulk
  return unitPrice * item.amount;
}
// Free shipping if total amout donuts > 15
// Otherwise €2.50 + 10% of subtotal
export function calcShipping(subtotal, count) {
  if (count === 0) return 0;
  if (count >= 15) return 0;

  return 2.5 + subtotal * 0.1;
}
// calc for subtotal after bulk discount
export function calcSubTotal(cart, date = new Date()) {
  return cart.reduce((sum, item) => sum + calcLineTotal(item, date), 0);
}
// calc for subtotal before bulk discount
export function calcRawSubTotal(cart, date = new Date()) {
  return cart.reduce((sum, item) => {
    const baseUnitPrice = getUnitPrice(item.price, date);
    return sum + baseUnitPrice * item.amount;
  }, 0);
}
// The discount by it self / the dif
export function calcDiscount(cart, date = new Date()) {
  const raw = calcRawSubTotal(cart, date);
  const discounted = calcSubTotal(cart, date);
  return raw - discounted;
}
