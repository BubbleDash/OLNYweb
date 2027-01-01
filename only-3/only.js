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

const countdown = document.getElementById('event-countdown');
const eventDate = document.querySelector('.when time').dateTime;
const eventDay = Date.parse(`${eventDate}T00:00:00+08:00`);
const units = countdown.querySelector('.countdown-units');
const numbers = [...units.querySelectorAll('[data-unit]')];

function updateCountdown() {
  const remaining = Math.ceil((eventDay - Date.now()) / 1000);
  if (remaining <= 0) {
    clearInterval(countdownTimer);
    units.hidden = true;
    countdown.querySelector('.countdown-ended').hidden = false;
    return;
  }

  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60,
    remaining % 60,
  ];
  numbers.forEach((element, index) => {
    element.textContent = String(values[index]).padStart(2, '0');
  });
}

const countdownTimer = setInterval(updateCountdown, 1000);
updateCountdown();
countdown.hidden = false;

// The host closes the CPP application at midnight China time; mirror that deadline here.
const boothCutoff = Date.parse('2027-01-02T00:00:00+08:00');
const boothOpenElements = document.querySelectorAll('[data-booth-open]');
const boothClosedElements = document.querySelectorAll('[data-booth-closed]');
function updateBoothCutoff() {
  const closed = Date.now() >= boothCutoff;
  boothOpenElements.forEach(el => { el.hidden = closed; });
  boothClosedElements.forEach(el => { el.hidden = !closed; });
  if (closed) clearInterval(boothCutoffTimer);
}
const boothCutoffTimer = setInterval(updateBoothCutoff, 1000);
updateBoothCutoff();
