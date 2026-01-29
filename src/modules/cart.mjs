import { initValidation } from './validation.mjs';
import { wiggleCart } from './uiHelpers.mjs';
import { startEtaCount, startCheckoutTimer } from './timers.mjs';

import { calcRawSubTotal, calcMondayDiscount, calcShipping, calcLineTotal, calcDiscount } from './pricingRules.mjs';
//------------------------------------------------------
// Dialog & Cart
//------------------------------------------------------
export function initCart(products) {
  const cartDialog = document.querySelector('#cartDialog');
  const cartBtn = document.querySelector('.cart-btn');
  const closeCartBtn = cartDialog.querySelector('.close-cart-btn');

  const cartItemEl = document.querySelector('#cartItems');
  const cartEmptyTextEl = document.querySelector('#cartEmptyText');
  const cartSubtotalEl = document.querySelector('#cartSubtotal');
  const cartShippingEl = document.querySelector('#cartShipping');
  const cartTotalEl = document.querySelector('#cartTotal');
  const cartDiscountEl = document.querySelector('#cartDiscount');
  const discountRowLabel = document.querySelector('#discountRow .summary-row');

  const cartBadgeEl = document.querySelectorAll('.cart-badge');
  const cartStatusEl = document.querySelector('#cartStatus');

  // Form stuff
  // countdown checkout
  const checkoutTimerEl = document.querySelector('#checkoutTimer');
  const checkoutTimeLeft = document.querySelector('#checkoutTimeLeft');
  const checkoutTimerMsgEl = document.querySelector('#checkoutTimerMsg');
  const checkoutBtn = document.querySelector('#checkoutBtn');
  const checkoutSection = document.querySelector('#checkoutSection');

  const checkoutForm = document.querySelector('#checkoutForm');
  const cardNumberEl = document.querySelector('#cardNumber');
  const sameAsDelivery = document.querySelector('#billingSameAsDelivery');
  const billingAddressFields = document.querySelector('#billingAddressFields');
  const invoiceIdEl = document.querySelector('#invoiceId');
  // Limit for invocie option
  const INVOICE_LIMIT = 80;
  //Guards
  if (!cartDialog || !cartBtn || !closeCartBtn) return;
  if (!checkoutBtn || !checkoutSection || !checkoutForm) return;
  //Radio input for invoice elements
  const invoiceRadio = checkoutForm.querySelector('input[name="payment"][value="invoice"]');
  const cardRadio = checkoutForm.querySelector('input[name="payment"][value="card"]');
  const invoiceLabel = invoiceRadio?.closest('label');
  const invoiceLimitHint = document.querySelector('#invoiceLimitHint');
  //Payment toggle
  const paymentRadios = checkoutForm.querySelectorAll('input[name="payment"]');
  const cardFields = document.querySelector('#cardFields');
  const invoiceFields = document.querySelector('#invoiceFields');
  // Order confirm dialog
  const orderDialog = document.querySelector('#orderConfirmDialog');
  const orderEtaEl = document.querySelector('#orderConfirmEta');
  const orderCloseBtn = document.querySelector('#orderConfirmClose');

  // cartstate
  let cart = [];
  // rester timers to null
  let etaTimerId = null;
  let checkoutTimerId = null;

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
    const delBtn = e.target.closest('.cart-delete');
    if (!incBtn && !decBtn && !delBtn) return;

    const id = Number((incBtn || decBtn || delBtn).dataset.id);
    const index = cart.findIndex(item => Number(item.id) === id);
    if (index === -1) return;

    if (delBtn) {
      cart.splice(index, 1);
    } else if (incBtn) {
      cart[index].amount += 1;
    } else if (decBtn) {
      cart[index].amount -= 1;
    }
    if (cart[index] && cart[index].amount <= 0) cart.splice(index, 1);

    renderCart();
  });

  //------------------------------------------------------
  // Event for FORM
  //------------------------------------------------------
  // Event for checkout form expanding
  checkoutBtn.addEventListener('click', () => {
    checkoutSection.hidden = false;
    checkoutBtn.setAttribute('aria-expanded', 'true');

    // show timer UI and reset warning/message
    if (checkoutTimerEl) checkoutTimerEl.hidden = false;
    if (checkoutTimerMsgEl) checkoutTimerMsgEl.hidden = true;
    if (checkoutTimerEl) checkoutTimerEl.classList.remove('is-warning');

    if (checkoutTimerId) clearInterval(checkoutTimerId);
    checkoutTimerId = startCheckoutTimer({
      durationSec: 15 * 60,
      timerEl: checkoutTimerEl,
      timeEl: checkoutTimeLeft,
      msgEl: checkoutTimerMsgEl,
      onTimeout: () => {
        checkoutForm.reset();
        checkoutSection.hidden = true;
        checkoutBtn.setAttribute('aria-expanded', 'false');
        checkoutBtn.focus();
      },
    });
    updatePaymentFields();
    checkoutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Checkout form reset
  checkoutForm.addEventListener('reset', () => {
    requestAnimationFrame(() => {
      //empty cart
      cart = [];
      renderCart();

      // aria expanded false on click reset button
      checkoutSection.hidden = true;
      checkoutBtn.setAttribute('aria-expanded', 'false');

      //focus on close button
      closeCartBtn.focus();
    });
  });

  //cardnumber formatting & regEX
  cardNumberEl.addEventListener('input', () => {
    let digits = cardNumberEl.value.replace(/\D/g, '');
    //max lenght of digits
    digits = digits.slice(0, 16);

    cardNumberEl.value = digits.replace(/(.{4})/g, '$1 ').trim();
  });

  //Event for update billing and same address
  sameAsDelivery.addEventListener('change', updateBillingAddressFields);

  // Event for closing order confirm om button
  orderCloseBtn?.addEventListener('click', () => {
    orderDialog.close();
  });

  //------------------------------------------------------
  // Functions for Invoice select
  //------------------------------------------------------

  function updateBillingAddressFields() {
    if (!billingAddressFields || !sameAsDelivery) return;
    const show = !sameAsDelivery.checked;
    billingAddressFields.hidden = !show;

    billingAddressFields.querySelectorAll('input, select, textarea, button').forEach(el => (el.disabled = !show));
  }

  function setFieldEnabled(container, isEnabled) {
    if (!container) return;
    container.querySelectorAll('input, select, textarea, button').forEach(el => {
      el.disabled = !isEnabled;
    });
  }
  //enable / disable payment method
  function updatePaymentFields() {
    const chosen = checkoutForm.querySelector('input[name="payment"]:checked')?.value;

    const isCard = chosen === 'card';
    const isInvoice = chosen === 'invoice';

    // show / hide payment method
    cardFields.hidden = !isCard;
    invoiceFields.hidden = !isInvoice;

    //disable inputfields in hidden method
    setFieldEnabled(cardFields, isCard);
    setFieldEnabled(invoiceFields, isInvoice);

    // making sure hidden dont effect validation
    if (invoiceIdEl) invoiceIdEl.required = isInvoice;

    if (!isInvoice) {
      if (billingAddressFields) {
        billingAddressFields.hidden = true;
        setFieldEnabled(billingAddressFields, false);
      }
    } else {
      //if invoice is choosen account for checked radio
      updateBillingAddressFields();
    }
  }
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', updatePaymentFields);
  });

  //------------------------------------------------------
  // Functions for invoice LIMIT
  //------------------------------------------------------
  function updateInvoiceOptions(total) {
    // lifewest - not found - do nothing
    if (!invoiceRadio) return;

    //blocker
    const blockInvoice = total > INVOICE_LIMIT;
    // disable radio button for invoice
    invoiceRadio.disabled = blockInvoice;
    invoiceRadio.setAttribute('aria-disabled', String(blockInvoice));
    //toggle for css style disabled
    invoiceLabel?.classList.toggle('is-disabled', blockInvoice);
    // a11y text when disabled
    if (invoiceLimitHint) invoiceLimitHint.hidden = !blockInvoice;

    //if user already has checked invoice and after up the total sum - change
    if (blockInvoice && invoiceRadio.checked && cardRadio) {
      cardRadio.checked = true;
      updatePaymentFields();
    }
  }

  //------------------------------------------------------
  // Functions for CART update
  //------------------------------------------------------

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.amount, 0);
  }
  // checkout btn not click-able if no items in cart
  function updateCheckoutBtnState() {
    const hasItems = getCartCount() > 0;

    checkoutBtn.disabled = !hasItems;
    checkoutBtn.setAttribute('aria-disabled', String(!hasItems));
    checkoutBtn.classList.toggle('is-disabled', !hasItems);
  }

  function updateCartBadge() {
    const count = getCartCount();

    // badge / badges (if i add more that one cart-icon)
    cartBadgeEl.forEach(badge => {
      badge.textContent = String(count);
      badge.hidden = false;
      badge.setAttribute('aria-hidden', 'true');
    });

    // SR-only rule
    if (cartStatusEl) {
      cartStatusEl.textContent = count === 0 ? 'Cart is empty' : `Cart has ${count} items`;
    }
  }

  // Function for cartdialog updates & list
  function renderCart() {
    const now = new Date();

    if (cart.length === 0) {
      cartEmptyTextEl.hidden = false;
      cartItemEl.innerHTML = '';
    } else {
      cartEmptyTextEl.hidden = true;

      //HTML in cart list
      cartItemEl.innerHTML = cart
        .map(item => {
          const lineTotal = calcLineTotal(item);
          return `
      <li class="cart-item" data-id="${item.id}"> 
        <p class="cart-item-name">${item.name}</p>
        <button type="button" class="cart-delete" data-id="${item.id}" aria-label="Remove ${item.name} from cart">
          <svg aria-hidden="true" focusable="false" width="18" height="20" viewBox="0 0 18 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 5L15.133 17.142C15.0971 17.6466 14.8713 18.1188 14.5011 18.4636C14.1309 18.8083 13.6439 19 13.138 19H4.862C4.35614 19 3.86907 18.8083 3.49889 18.4636C3.1287 18.1188 2.90292 17.6466 2.867 17.142L2 5M7 9V15M11 9V15M12 5V2C12 1.73478 11.8946 1.48043 11.7071 1.29289C11.5196 1.10536 11.2652 1 11 1H7C6.73478 1 6.48043 1.10536 6.29289 1.29289C6.10536 1.48043 6 1.73478 6 2V5M1 5H17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>   
        <div class="cart-item-controls qty" aria-label="Quantity for ${item.name}">
          <button type="button" class="cart-dec qty__btn" data-id="${item.id}" aria-label="Decrease ${item.name}">
            <svg aria-hidden="true" focusable="false" width="14" height="2" viewBox="0 0 14 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2H1C0.734784 2 0.48043 1.89464 0.292893 1.70711C0.105357 1.51957 0 1.26522 0 1C0 0.734784 0.105357 0.48043 0.292893 0.292893C0.48043 0.105357 0.734784 0 1 0H13C13.2652 0 13.5196 0.105357 13.7071 0.292893C13.8946 0.48043 14 0.734784 14 1C14 1.26522 13.8946 1.51957 13.7071 1.70711C13.5196 1.89464 13.2652 2 13 2Z" fill="currentColor"/>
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
              <path fill-rule="evenodd" clip-rule="evenodd" d="M7 0C7.26522 0 7.51957 0.105357 7.70711 0.292893C7.89464 0.48043 8 0.734784 8 1V6H13C13.2652 6 13.5196 6.10536 13.7071 6.29289C13.8946 6.48043 14 6.73478 14 7C14 7.26522 13.8946 7.51957 13.7071 7.70711C13.5196 7.89464 13.2652 8 13 8H8V13C8 13.2652 7.89464 13.5196 7.70711 13.7071C7.51957 13.8946 7.26522 14 7 14C6.73478 14 6.48043 13.8946 6.29289 13.7071C6.10536 13.5196 6 13.2652 6 13V8H1C0.734784 8 0.48043 7.89464 0.292893 7.70711C0.105357 7.51957 0 7.26522 0 7C0 6.73478 0.105357 6.48043 0.292893 6.29289C0.48043 6.10536 0.734784 6 1 6H6V1C6 0.734784 6.10536 0.48043 6.29289 0.292893C6.48043 0.105357 6.73478 0 7 0Z" fill="currentColor"/>
            </svg>
          </button>
          </div>
          <p class="cart-item-line">$${lineTotal.toFixed(2)}</p>
      </li>`;
        })
        .join('');
    }

    // Discounts / sums / shipping / text in my cart
    const count = getCartCount();

    const bulkDiscount = calcDiscount(cart, now);
    const rawSubtotal = calcRawSubTotal(cart, now);
    const subtotalAfterBulk = rawSubtotal - bulkDiscount;

    // //  ✅ TEST: force fake Monday 09:30
    // const fakeNow = new Date('2026-02-02T09:30:00');
    const mondayDiscount = calcMondayDiscount(subtotalAfterBulk, now);

    const totalDiscount = bulkDiscount + mondayDiscount;
    const subtotalAfterDiscount = rawSubtotal - totalDiscount;

    const shipping = calcShipping(subtotalAfterDiscount, count);
    const total = subtotalAfterDiscount + shipping;

    updateInvoiceOptions(total);

    cartSubtotalEl.textContent = `$${rawSubtotal.toFixed(2)}`;
    cartDiscountEl.textContent = `-$${totalDiscount.toFixed(2)}`;
    cartShippingEl.textContent = `$${shipping.toFixed(2)}`;
    cartTotalEl.textContent = `$${total.toFixed(2)}`;

    const hasBulk = bulkDiscount > 0;
    const hasMonday = mondayDiscount > 0;
    const hasFreeShipping = shipping === 0 && count >= 15;

    if (hasBulk && hasMonday && hasFreeShipping) {
      discountRowLabel.textContent = 'BINGO! You unlocked ALL deals 🎉';
    } else if (hasFreeShipping && (hasBulk || hasMonday)) {
      discountRowLabel.textContent = 'Nice! Free shipping + extra discount ✨';
    } else if (hasFreeShipping) {
      discountRowLabel.textContent = 'Perk: 15+ donuts — Free shipping';
    } else if (hasMonday && hasBulk) {
      discountRowLabel.textContent = 'Discount: Monday -10% & 10+ of one flavor -10%';
    } else if (hasMonday) {
      discountRowLabel.textContent = 'Discount: Monday morning -10%';
    } else if (hasBulk) {
      discountRowLabel.textContent = 'Discount: 10+ of one flavor -10%';
    } else {
      discountRowLabel.textContent = 'Discount';
    }

    updateCartBadge();
    updateCheckoutBtnState();
  }

  //------------------------------------------------------
  // Confirm order dialog
  //------------------------------------------------------

  orderCloseBtn?.addEventListener('click', () => {
    orderDialog.close(); // triggar 'close'-eventet
  });

  orderDialog?.addEventListener('close', () => {
    resetOrderFlow();
  });

  //reseting the orderflow when closing orderConfirm dialog
  function resetOrderFlow() {
    //1 stopping timer
    if (etaTimerId !== null) {
      clearInterval(etaTimerId);
      etaTimerId = null;

      // emptying the cart updating the rendering of it
      cart = [];
      renderCart();

      // reseting the form & hides checkoutform
      checkoutForm.reset();
      checkoutSection.hidden = true;
      checkoutBtn.setAttribute('aria-expanded', 'false');

      //resets paymendField
      updatePaymentFields();
      // closing cart dialog so you return to landingpage
      if (cartDialog.open) cartDialog.close();

      // lets focus be on cartbutton
      cartBtn.focus();
    }
  }

  //function to display the confirmation dialog and render all content that showed
  function showOrderConfirm() {
    if (!orderDialog || !orderEtaEl) return;

    if (cartDialog.open) cartDialog.close();

    if (etaTimerId) clearInterval(etaTimerId);
    etaTimerId = startEtaCount(orderEtaEl, 20 * 60);

    orderDialog.showModal();
  }

  //------------------------------------------------------
  // Inits
  //------------------------------------------------------
  initValidation(checkoutForm, {
    onValidSubmit: () => {
      showOrderConfirm();
    },
  });
  updateBillingAddressFields();
  updateCheckoutBtnState();
  renderCart();
  updatePaymentFields();

  return {
    addItem(product, amount) {
      const id = Number(product.id);
      const index = cart.findIndex(item => Number(item.id) === id);

      if (index == -1) {
        cart.push({ id, name: product.name, price: product.price, amount });
      } else {
        cart[index].amount += amount;
      }
      renderCart();
      wiggleCart();
    },
  };
}
