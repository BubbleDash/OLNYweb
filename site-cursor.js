(() => {
  const companion = document.querySelector('.mouse-chibi');
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    companion.style.transform = `translate(${event.clientX + 6}px, ${event.clientY + 8}px)`;
    companion.style.visibility = 'visible';
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => {
    companion.style.visibility = 'hidden';
  });
})();
