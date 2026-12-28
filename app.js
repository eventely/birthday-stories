(() => {
  'use strict';
  const c = window.BIRTHDAY_CONFIG || {},
    $ = (id) => document.getElementById(id);
  const themes = ['moonlight', 'rose', 'ivory', 'aurora'];
  const safeText = (id, value) => {
    $(id).textContent = String(value ?? '');
  };
  const theme = themes.includes(c.theme) ? c.theme : 'moonlight';
  document.body.dataset.theme = theme;
  document.body.dataset.motion = ['calm', 'balanced', 'cinematic'].includes(c.motion)
    ? c.motion
    : 'cinematic';

  safeText('recipientName', c.recipient || 'Someone Wonderful');
  safeText('introText', c.intro);
  safeText('greetingText', c.greeting);
  safeText('letterText', c.finalLetter);
  safeText('senderName', c.sender);
  safeText('footerYear', new Date().getFullYear());
  document.title = `Happy Birthday, ${c.recipient || 'You'} ✨`;
  const visible = c.show || {};
  ['cards', 'gallery', 'stars', 'cake', 'wishes', 'letter'].forEach((k) => {
    if (visible[k] === false) $(k).hidden = true;
  });
  const music = c.music ? new Audio(c.music) : null;
  if (music) {
    document.addEventListener('music:start', async () => {
      try {
        if (music.paused) {
          await music.play();
          $('musicBtn').textContent = '♫ Pause';
        }
      } catch {
        $('musicBtn').textContent = '♫ Music';
      }
    });
    music.loop = true;
    const b = $('musicBtn');
    b.hidden = false;
    b.addEventListener('click', async () => {
      if (music.paused) {
        try {
          await music.play();
          b.textContent = '♫ Pause';
        } catch {
          b.textContent = 'Music unavailable';
        }
      } else {
        music.pause();
        b.textContent = '♫ Music';
      }
    });
  }
  function openEnvelope() {
    $('envelope').classList.add('open');
    $('heroCopy').classList.add('visible');
    $('openHint').textContent = 'Your birthday story awaits ✦';

    // Start music when the visitor opens the envelope
    if (music && music.paused) {
      music.volume = 0.5;

      music
        .play()
        .then(() => {
          $('musicBtn').textContent = '♫ Pause';
        })
        .catch((error) => {
          console.log('Music could not start:', error);
          $('musicBtn').textContent = '♫ Music';
        });
    }
  }
  $('envelope').addEventListener('click', openEnvelope);
  $('beginBtn').addEventListener('click', () => {
    $('welcome').scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  });
  const cards = Array.isArray(c.cards) ? c.cards : [];
  const categories = ['All', ...new Set(cards.map((x) => x.category || 'Note'))];
  let active = 'All';
  function renderCards() {
    const filters = $('cardFilters'),
      grid = $('cardGrid');
    filters.replaceChildren();
    grid.replaceChildren();
    categories.forEach((cat) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'filter' + (active === cat ? ' active' : '');
      b.textContent = cat;
      b.setAttribute('aria-pressed', String(active === cat));
      b.addEventListener('click', () => {
        active = cat;
        renderCards();
      });
      filters.append(b);
    });
    cards
      .filter((x) => active === 'All' || (x.category || 'Note') === active)
      .forEach((card) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'wish-card';
        const icon = document.createElement('span');
        icon.className = 'card-icon';
        icon.textContent = card.icon || '✦';
        const cat = document.createElement('span');
        cat.className = 'card-category';
        cat.textContent = card.category || 'Note';
        const title = document.createElement('h3');
        title.textContent = card.title || 'A little note';
        const cta = document.createElement('span');
        cta.className = 'card-cta';
        cta.textContent = 'TAP TO OPEN ↗';
        b.append(icon, cat, title, cta);
        b.addEventListener('click', () => openCard(card));
        grid.append(b);
      });
  }
  function openCard(card) {
    safeText('modalCategory', card.category || 'Note');
    safeText('modalIcon', card.icon || '✦');
    safeText('modalTitle', card.title);
    safeText('modalText', card.text);
    $('cardDialog').showModal();
  }
  $('closeDialog').addEventListener('click', () => $('cardDialog').close());
  $('cardDialog').addEventListener('click', (e) => {
    if (e.target === $('cardDialog')) $('cardDialog').close();
  });
  renderCards();
  const gallery = $('galleryGrid'),
    photos = Array.isArray(c.photos) ? c.photos : [];
  if (!photos.length) {
    const captions = [
      'Your favorite moments go here',
      'Add a photo in config.js',
      'Every memory tells a story',
    ];
    ['❀', '♡', '✦'].forEach((symbol, i) => {
      const fig = document.createElement('figure');
      fig.className = 'photo';
      fig.style.setProperty('--rotation', `${(i - 1) * 3}deg`);
      const box = document.createElement('div');
      box.className = 'photo-placeholder';
      box.textContent = symbol;
      const cap = document.createElement('figcaption');
      cap.textContent = captions[i];
      fig.append(box, cap);
      gallery.append(fig);
    });
  } else {
    photos.forEach((p, i) => {
      if (!p.src) return;
      const fig = document.createElement('figure');
      fig.className = 'photo';
      fig.style.setProperty('--rotation', `${((i % 3) - 1) * 3}deg`);
      const img = document.createElement('img');
      img.src = p.src;
      img.alt = p.caption || 'Birthday memory';
      img.loading = 'lazy';
      const cap = document.createElement('figcaption');
      cap.textContent = p.caption || 'A special moment';
      fig.append(img, cap);
      gallery.append(fig);
    });
  }
  const stars = Array.isArray(c.stars) ? c.stars : [];
  stars.forEach((message, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'star';
    b.textContent = '✦';
    b.setAttribute('aria-label', `Reveal star wish ${i + 1}`);
    b.style.setProperty('--x', `${9 + ((i * 31) % 83)}%`);
    b.style.setProperty('--y', `${18 + ((i * 19 + Math.floor(i / 5) * 13) % 65)}%`);
    b.style.setProperty('--size', `${22 + (i % 3) * 5}px`);
    b.style.setProperty('--delay', `${i * 0.3}s`);
    b.addEventListener('click', () => safeText('starMessage', message));
    $('starSky').append(b);
  });
  let wishIndex = 0;
  const wishes = Array.isArray(c.wishes) ? c.wishes : [];
  $('jarBtn').addEventListener('click', () => {
    if (!wishes.length) {
      safeText('jarWish', 'Wishing you a beautiful year ahead!');
      return;
    }
    safeText('jarWish', wishes[wishIndex++ % wishes.length]);
  });
  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = $('sparkles');
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti';
      piece.style.setProperty('--x', `${Math.random() * 100}%`);
      piece.style.setProperty('--drift', `${Math.random() * 200 - 100}px`);
      piece.style.setProperty('--color', ['#f3d5a1', '#e7a6b5', '#ffffff', '#b9d8d4'][i % 4]);
      piece.style.animationDelay = `${Math.random() * 0.7}s`;
      box.append(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }
  const candles = [...document.querySelectorAll('.candle')];
  candles.forEach((b) =>
    b.addEventListener('click', () => {
      b.classList.add('out');
      const left = candles.filter((x) => !x.classList.contains('out')).length;
      safeText(
        'cakeStatus',
        left
          ? `${left} candle${left === 1 ? '' : 's'} left. Keep wishing!`
          : 'May every beautiful wish find its way to you! ✨',
      );
      if (!left) confetti();
    }),
  );
  $('relightBtn').addEventListener('click', () => {
    candles.forEach((b) => b.classList.remove('out'));
    safeText('cakeStatus', 'Three little wishes are waiting...');
  });
  $('letterBtn').addEventListener('click', () => {
    $('finalMessage').hidden = false;
    $('letterBtn').hidden = true;
    confetti();
  });
})();
