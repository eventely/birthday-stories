(() => {
  'use strict';
  const cfg = window.BIRTHDAY_CONFIG || {};
  const galleries = [
    {
      chapter: 'cards',
      items: Array.isArray(cfg.cards) ? cfg.cards : [],
      label: 'THE COLLECTION OF LITTLE NOTES',
      icon: '✉',
      title: 'Open your cards',
      hint: 'Prayers, wishes and heartfelt messages',
    },
    {
      chapter: 'gallery',
      items: Array.isArray(cfg.photos) ? cfg.photos : [],
      label: 'A GALLERY OF MOMENTS',
      icon: '❀',
      title: 'Enter the memory room',
      hint: 'Discover each moment, one at a time',
    },
  ];
  let audioContext = null;
  function pageSound() {
    if (
      cfg.soundEffects === false ||
      cfg.motion === 'calm' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    try {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return;
      audioContext ||= new C();
      if (audioContext.state === 'suspended') audioContext.resume();
      const now = audioContext.currentTime;
      const osc = audioContext.createOscillator(),
        gain = audioContext.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.13);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.018, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
      osc.connect(gain).connect(audioContext.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {}
  }
  const dlg = document.createElement('dialog');
  dlg.id = 'galleryCarousel';
  dlg.setAttribute('aria-label', 'Interactive gallery');
  dlg.innerHTML =
    '<div class="carousel-shell"><button type="button" class="carousel-close" aria-label="Close gallery">×</button><p class="carousel-top"></p><div class="carousel-art"></div><p class="carousel-caption"></p><div class="carousel-controls"><button type="button" class="carousel-prev">← Previous</button><span class="carousel-count" aria-live="polite"></span><button type="button" class="carousel-next">Next →</button></div><p class="carousel-hint">Use the arrows to discover the next surprise</p></div>';
  document.body.append(dlg);
  const art = dlg.querySelector('.carousel-art'),
    caption = dlg.querySelector('.carousel-caption'),
    count = dlg.querySelector('.carousel-count');
  let active = null,
    index = 0;
  function make(tag, cls, text) {
    const e = document.createElement(tag);
    e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function render() {
    if (!active) return;
    const items = active.items;
    const item = items[index] || {};
    art.replaceChildren();
    const wrap = make(
      'div',
      active.chapter === 'cards' ? 'carousel-enter paper-page' : 'carousel-enter album-page',
    );
    if (active.chapter === 'cards') {
      const card = make('div', 'carousel-card');
      card.append(
        make('span', 'big-icon', item.icon || '✦'),
        make('small', 'carousel-top', item.category || 'NOTE'),
        make('h3', '', item.title || 'A little wish'),
        make('p', '', item.text || 'Wishing you a wonderful birthday!'),
      );
      wrap.append(card);
      caption.textContent = '';
    } else {
      if (item.src) {
        const img = make('img', 'carousel-photo');
        img.src = item.src;
        img.alt = item.caption || `Memory ${index + 1}`;
        wrap.append(img);
      } else {
        wrap.append(make('div', 'carousel-placeholder', '❀'));
      }
      caption.textContent = item.caption || 'A beautiful memory worth keeping';
    }
    art.append(wrap);
    count.textContent = `${index + 1} / ${items.length}`;
    dlg.querySelector('.carousel-top').textContent = active.label;
    dlg.querySelector('.carousel-prev').disabled = items.length < 2;
    dlg.querySelector('.carousel-next').disabled = false;
    dlg.querySelector('.carousel-next').textContent =
      index === items.length - 1 ? 'Continue the story →' : 'Next →';
  }
  function open(g) {
    pageSound();
    active = {
      ...g,
      items: g.items.length
        ? g.items
        : [{caption: 'Your memories will appear here once photos are added.'}],
    };
    index = 0;
    render();
    dlg.showModal();
  }
  function move(d) {
    if (!active) return;
    pageSound();
    if (d > 0 && index === active.items.length - 1) {
      const chapter = active.chapter;
      dlg.close();
      document.dispatchEvent(new CustomEvent('story:advance', {detail: {chapter}}));
      return;
    }
    index = (index + d + active.items.length) % active.items.length;
    render();
  }
  dlg.querySelector('.carousel-prev').addEventListener('click', () => move(-1));
  dlg.querySelector('.carousel-next').addEventListener('click', () => move(1));
  dlg.querySelector('.carousel-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      move(1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move(-1);
    }
  });
  for (const g of galleries) {
    const section = document.getElementById(g.chapter);
    const b = make('button', 'gallery-launch');
    b.type = 'button';
    b.append(
      make('span', 'launch-icon', g.icon),
      make('strong', '', g.title),
      make('small', '', g.hint),
    );
    b.addEventListener('click', () => open(g));
    const anchor = section.querySelector('.section-head');
    anchor.insertAdjacentElement('afterend', b);
  }
})();
