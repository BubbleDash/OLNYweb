(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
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
    startDataSnow(1500);
    setTimeout(() => {
      pageArt.classList.remove('is-flash');
      delayIndex = (delayIndex + 1) % easterEggDelays.length;
      setTimeout(playBackgroundEasterEgg, easterEggDelays[delayIndex]);
    }, 4500);
  }

  setTimeout(playBackgroundEasterEgg, easterEggDelays[0]);
})();
