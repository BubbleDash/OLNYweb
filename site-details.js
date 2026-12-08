(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const cornerMark = document.querySelector('.corner-mark');
  cornerMark.hidden = false;
  cornerMark.addEventListener('click', () => {
    const small = cornerMark.classList.toggle('is-small');
    cornerMark.setAttribute('aria-pressed', String(small));
  });

  const mouseChibi = document.querySelector('.mouse-chibi');
  window.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    mouseChibi.style.visibility = 'visible';
    mouseChibi.style.transform = `translate(${event.clientX + 6}px, ${event.clientY + 8}px)`;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    mouseChibi.style.visibility = 'hidden';
  });

  const decoFlip = document.querySelector('#deco-flip');
  const stage = decoFlip.querySelector('.deco-flip-stage');
  const inner = stage.querySelector('.deco-flip-inner');
  const image = inner.querySelector('img');
  const faces = ['deco-tea.png', 'deco-snack.png', 'deco-pour.png']
    .map(filename => new URL(filename, image.src).href);
  let face = 0;
  decoFlip.hidden = false;
  decoFlip.querySelector('.deco-flip-close').addEventListener('click', () => {
    decoFlip.hidden = true;
  });
  stage.addEventListener('click', async () => {
    if (stage.getAttribute('aria-busy') === 'true') return;
    stage.setAttribute('aria-busy', 'true');
    const animate = !reducedMotion.matches && typeof inner.animate === 'function';
    if (animate) {
      await inner.animate({ transform: ['rotateY(0deg)', 'rotateY(90deg)'] },
        { duration: 280, easing: 'ease', fill: 'forwards' }).finished;
    }
    face = (face + 1) % faces.length;
    image.src = faces[face];
    if (animate) {
      await inner.animate({ transform: ['rotateY(-90deg)', 'rotateY(0deg)'] },
        { duration: 280, easing: 'ease', fill: 'forwards' }).finished;
      inner.getAnimations().forEach(animation => animation.cancel());
    }
    stage.removeAttribute('aria-busy');
  });

  const pageArt = document.querySelector('.page-art');
  function startDataSnow(ms) {
    const canvas = document.createElement('canvas');
    canvas.className = 'data-snow';
    canvas.setAttribute('aria-hidden', 'true');
    pageArt.appendChild(canvas);
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      canvas.remove();
      return;
    }
    const cell = 14;
    const glyphs = '01010101░▒▓█|/\\*+#';
    let width = 0, height = 0, cols = 0, drops = [], raf = 0;
    function size() {
      width = innerWidth;
      height = innerHeight;
      canvas.width = width;
      canvas.height = height;
      cols = Math.ceil(width / cell);
      drops = Array.from({ length: cols }, () => Math.random() * height);
    }
    size();
    const started = performance.now();
    function tick(now) {
      if (now - started >= ms) {
        cancelAnimationFrame(raf);
        canvas.remove();
        return;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.font = '15px Consolas, "Cascadia Mono", "Courier New", monospace';
      ctx.textBaseline = 'top';
      for (let i = 0; i < cols; i++) {
        if (Math.random() > 0.18) {
          ctx.fillStyle = Math.random() > 0.78
            ? 'rgba(255, 255, 255, 0.9)'
            : 'rgba(67, 83, 62, ' + (0.55 + Math.random() * 0.4) + ')';
          ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], i * cell, drops[i]);
        }
        drops[i] += 22 + Math.random() * 22;
        if (drops[i] > height) drops[i] = Math.random() * -48;
      }
      const specks = Math.min(420, Math.floor(width * height / 1400));
      for (let k = 0; k < specks; k++) {
        ctx.fillStyle = Math.random() > 0.45
          ? 'rgba(255, 255, 255, ' + (0.35 + Math.random() * 0.45) + ')'
          : 'rgba(40, 46, 39, ' + (0.2 + Math.random() * 0.35) + ')';
        const s = Math.random() > 0.65 ? 2 : 1;
        ctx.fillRect(Math.random() * width, Math.random() * height, s, s);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    addEventListener('resize', size, { passive: true });
    setTimeout(() => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      canvas.remove();
    }, ms + 50);
  }
  const easterEggDelays = [60000, 180000, 300000];
  let delayIndex = 0;

  function playBackgroundEasterEgg() {
    if (reducedMotion.matches) {
      setTimeout(playBackgroundEasterEgg, easterEggDelays[delayIndex]);
      return;
    }

    pageArt.classList.add('is-flash');
    document.body.classList.add('is-bg-easter');
    startDataSnow(1500);
    setTimeout(() => {
      pageArt.classList.remove('is-flash');
      document.body.classList.remove('is-bg-easter');
      delayIndex = (delayIndex + 1) % easterEggDelays.length;
      setTimeout(playBackgroundEasterEgg, easterEggDelays[delayIndex]);
    }, 4500);
  }

  setTimeout(playBackgroundEasterEgg, easterEggDelays[0]);
})();
