(() => {
  'use strict';
  const $ = (id) => document.getElementById(id),
    cfg = window.BIRTHDAY_CONFIG || {};
  const chapters = [
    'home',
    'welcome',
    'cake',
    'cards',
    'gallery',
    'stars',
    'wishes',
    'letter',
  ].filter((id) => id === 'home' || id === 'welcome' || cfg.show?.[id] !== false);
  let current = 0;
  const completed = new Set(['welcome']);
  const prompts = {
    cards: 'Open a card to discover its message.',
    gallery: 'Choose a memory to carry with you.',
    stars: 'Touch a star to reveal a wish.',
    wishes: 'Tap the wish jar to draw a blessing.',
    cake: 'Blow out all three candles to continue.',
    letter: 'Open your final letter.',
  };
  document.addEventListener('story:advance', (e) => {
    if (['cards', 'gallery'].includes(chapters[current])) {
      unlock(chapters[current]);
      go(current + 1);
    }
  });
  document.addEventListener('story:unlock', (e) => {
    if (e.detail && e.detail.chapter) unlock(e.detail.chapter);
  });
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'story-back';
  back.textContent = '← Previous chapter';
  back.addEventListener('click', () => go(current - 1));
  document.body.append(back);
  const nextButtons = new Map();
  chapters.forEach((id, i) => {
    if (id === 'home' || id === 'letter' || id === 'cards' || id === 'gallery') return;
    const scene = $(id);
    const prompt = document.createElement('p');
    prompt.className = 'story-prompt';
    prompt.id = `prompt-${id}`;
    prompt.textContent = prompts[id] || 'Your story continues.';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'story-next';
    next.textContent =
      i === chapters.length - 2 ? 'Discover the final chapter →' : 'Continue the story →';
    next.addEventListener('click', () => go(i + 1));
    scene.append(prompt, next);
    nextButtons.set(id, next);
  });
  function unlock(id) {
    completed.add(id);
    const p = $(`prompt-${id}`);
    if (p) p.textContent = '✦ Beautiful. Your next chapter is ready.';
    refresh();
  }
  function refresh() {
    const id = chapters[current];
    $('progressFill').style.width = `${((current + 1) / chapters.length) * 100}%`;
    $('chapterBadge').textContent =
      `${String(current + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')} · ${id === 'home' ? 'A little surprise' : id === 'welcome' ? 'A celebration' : id}`;
    back.hidden = current === 0;
    for (const [key, btn] of nextButtons) {
      btn.disabled = !completed.has(key);
      btn.setAttribute('aria-disabled', String(btn.disabled));
    }
  }
  let transitioning = false;
  function go(i) {
    if (i < 0 || i >= chapters.length || transitioning || i === current) return;
    const from = $(chapters[current]),
      to = $(chapters[i]);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mode = cfg.motion || 'cinematic';
    const duration = reduced || mode === 'calm' ? 0 : mode === 'balanced' ? 350 : 850;
    const layer = $('cinemaLayer');
    transitioning = true;
    layer.classList.add('cinema-show');
    const swap = () => {
      from.classList.remove('story-active');
      from.setAttribute('aria-hidden', 'true');
      current = i;
      to.classList.add('story-active');
      to.removeAttribute('aria-hidden');
      document.body.dataset.chapter = chapters[current];
      window.scrollTo({top: 0, behavior: 'instant'});
      refresh();
      const heading = to.querySelector('h1,h2,button');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({preventScroll: true});
      }
    };
    setTimeout(() => {
      swap();
      layer.classList.remove('cinema-show');
      setTimeout(
        () => {
          transitioning = false;
        },
        duration ? duration / 2 : 0,
      );
    }, duration / 2);
  }
  // Enter the next chapter only after the envelope is opened and the visitor chooses to proceed.
  $('beginBtn').addEventListener('click', () => go(1));
  $('cardGrid').addEventListener('click', (e) => {
    if (e.target.closest('.wish-card')) unlock('cards');
  });
  $('galleryGrid').addEventListener('click', (e) => {
    const photo = e.target.closest('.photo');
    if (photo) {
      photo.classList.add('chosen');
      unlock('gallery');
    }
  });
  $('galleryGrid').addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('photo')) {
      e.preventDefault();
      e.target.click();
    }
  });
  for (const fig of $('galleryGrid').querySelectorAll('.photo')) {
    fig.tabIndex = 0;
    fig.setAttribute('role', 'button');
    fig.setAttribute('aria-label', 'Choose this memory');
  }
  $('starSky').addEventListener('click', (e) => {
    if (e.target.closest('.star')) unlock('stars');
  });
  $('jarBtn').addEventListener('click', () => unlock('wishes'));
  $('cakeVisual').addEventListener('click', () => {
    if ([...document.querySelectorAll('.candle')].every((x) => x.classList.contains('out'))) {
      unlock('cake');
      document.dispatchEvent(new Event('music:start'));
    }
  });
  $('letterBtn').addEventListener('click', () => {
    $('chapterBadge').textContent = '✦ A birthday wish, made just for you';
  });
  // First screen is the only visible scene until the visitor opens the story.
  for (const id of chapters) {
    $(id).classList.remove('story-active');
    $(id).setAttribute('aria-hidden', 'true');
  }
  document.body.dataset.chapter = 'home';
  $('home').classList.add('story-active');
  $('home').removeAttribute('aria-hidden');
  refresh();
})();
