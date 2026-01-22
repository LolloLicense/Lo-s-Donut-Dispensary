export function scrollToTop(selector = '.arrow-btn') {
  const arrowBtn = document.querySelector(selector);
  if (!arrowBtn) return;

  arrowBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
