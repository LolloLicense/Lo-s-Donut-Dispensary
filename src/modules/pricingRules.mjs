//----------------------------------------------------------------------------
// -------------------------Pricing Ruels & discount--------------------------
//----------------------------------------------------------------------------

// Monday discounts
export function calcMondayDiscount(subtotal, date = new Date()) {
  const MONDAY = 1;
  const isMondayMorning = date.getDay() === MONDAY && date.getHours() < 10;

  if (!isMondayMorning) return 0;
  return subtotal * 0.1;
}
// Weekend discounts

// 10 % discount for 10 donuts
export function calcLineTotal(item) {
  const hasBulkDisc = item.amount >= 10;
  const unitPrice = hasBulkDisc ? item.price * 0.9 : item.price;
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
export function calcSubTotal(cart) {
  return cart.reduce((sum, item) => sum + calcLineTotal(item), 0);
}
// calc for subtotal before bulk discount
export function calcRawSubTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.amount, 0);
}
// The discount by it self
export function calcDiscount(cart) {
  const raw = calcRawSubTotal(cart);
  const discounted = calcSubTotal(cart);
  return raw - discounted;
}
