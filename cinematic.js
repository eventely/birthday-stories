(() => {
  'use strict';
  const cfg = window.BIRTHDAY_CONFIG || {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const field = document.getElementById('petalField');
  function petals(n = 24) {
    if (reduce.matches || cfg.motion === 'calm') return;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      p.style.setProperty('--x', `${Math.random() * 100}%`);
      p.style.setProperty('--size', `${10 + Math.random() * 15}px`);
      p.style.setProperty('--time', `${4 + Math.random() * 4}s`);
      p.style.setProperty('--drift', `${Math.random() * 240 - 120}px`);
      p.style.animationDelay = `${Math.random() * 1.3}s`;
      field.append(p);
      setTimeout(() => p.remove(), 10000);
    }
  }
  document.getElementById('envelope').addEventListener('click', () => petals(32));
  document.getElementById('beginBtn').addEventListener('click', () => petals(20));
  document.getElementById('letterBtn').addEventListener('click', () => petals(40));
  document.getElementById('cardGrid').addEventListener('click', (e) => {
    if (e.target.closest('.wish-card')) petals(8);
  });
})();
