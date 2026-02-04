//------------------------------------------------------
// Confirm order dialog timer
//------------------------------------------------------

// function for the countdown i order confirm dialog
export function startEtaCount(orderEtaEl, seconds = 20 * 60) {
  if (!orderEtaEl) return null;

  // Math of minuites & seconds
  const format = s => {
    const min = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    // visulas of the countdown
    return `${min}:${sec}`;
  };
  orderEtaEl.textContent = format(seconds);

  let remaining = seconds;

  const timerId = setInterval(() => {
    remaining -= 1;
    orderEtaEl.textContent = format(Math.max(remaining, 0));
    if (remaining <= 0) clearInterval(timerId);
  }, 1000);
  return timerId;
}

//function for slow customerapplication in FORM
export function startCheckoutTimer({ durationSec = 15 * 60, timerEl, timeEl, msgEl, onTimeout }) {
  let remaining = durationSec;

  // countdown
  function format(s) {
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${m}:${sec}`;
  }

  // init
  if (msgEl) msgEl.hidden = true;
  if (timeEl) timeEl.textContent = format(remaining);

  const id = setInterval(() => {
    remaining -= 1;

    if (timeEl) timeEl.textContent = format(Math.max(remaining, 0));

    // gentle reminder that - your slow only 5min left
    if (remaining === 5 * 60 && timerEl) {
      timerEl.classList.add('is-warning');
      if (msgEl) {
        msgEl.hidden = false;
        msgEl.textContent = 'Hurry — 5 minutes left before your order is cleared.';
      }
    }

    // GAME OVER - TO SLOW
    if (remaining <= 0) {
      clearInterval(id);
      if (msgEl) {
        msgEl.hidden = false;
        msgEl.textContent = 'Too slow — your order was cleared. Please try again.';
      }
      if (onTimeout) onTimeout();
    }
  }, 1000);

  
  return id;
}
