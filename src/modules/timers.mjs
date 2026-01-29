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
