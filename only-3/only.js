const editions = [...document.querySelectorAll('[data-edition]')];

function showEdition(id) {
  for (const link of editions) {
    const selected = link.dataset.edition === id;
    link.setAttribute('aria-current', String(selected));
    document.getElementById(link.dataset.edition).hidden = !selected;
  }
}

function syncEdition() {
  const target = document.getElementById(location.hash.slice(1));
  showEdition(target?.id === 'image-edition' ? 'image-edition' : 'text-edition');
}

for (const link of editions) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showEdition(link.dataset.edition);
    history.replaceState(null, '', link.hash);
  });
}
window.addEventListener('hashchange', syncEdition);
syncEdition();

const orbit = document.getElementById('cursor-orbit');
let timer;
let x = 0;
let y = 0;

function hideOrbit() {
  clearTimeout(timer);
  orbit.hidden = true;
}

window.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse') return;
  if (!orbit.hidden && Math.hypot(event.clientX - x, event.clientY - y) < 2) return;

  hideOrbit();
  x = event.clientX;
  y = event.clientY;
  timer = setTimeout(() => {
    orbit.style.setProperty('--cursor-x', `${x - 16}px`);
    orbit.style.setProperty('--cursor-y', `${y - 16}px`);
    orbit.hidden = false;
  }, 180);
}, { passive: true });

document.documentElement.addEventListener('pointerleave', hideOrbit);
window.addEventListener('blur', hideOrbit);
window.addEventListener('scroll', hideOrbit, { passive: true });
