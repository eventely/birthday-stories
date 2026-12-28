(() => {
  'use strict';
  const cfg = window.BIRTHDAY_CONFIG || {};
  const sky = document.getElementById('starSky');
  if (!sky) return;
  sky.classList.add('immersive-sky');
  // Decorative stars are non-interactive. Existing larger stars remain tappable and reveal configured wishes.
  const field = document.createElement('div');
  field.className = 'sky-depth';
  field.setAttribute('aria-hidden', 'true');
  let seed = 24719;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < Math.max(100, Math.min(1000, Number(cfg.starCount) || 600)); i++) {
    const dot = document.createElement('span');
    dot.className = 'sky-dot';
    dot.style.left = `${rand() * 100}%`;
    dot.style.top = `${rand() * 100}%`;
    const size = rand() > 0.92 ? 3 : rand() > 0.6 ? 2 : 1;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.animationDelay = `${rand() * -7}s`;
    dot.style.animationDuration = `${2 + rand() * 5}s`;
    field.append(dot);
  }
  sky.prepend(field);
})();
