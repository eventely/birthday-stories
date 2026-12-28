(() => {
  'use strict';
  const $ = (id) => document.getElementById(id),
    original = structuredClone(window.BIRTHDAY_CONFIG),
    themes = ['moonlight', 'rose', 'ivory', 'aurora'];
  let state = structuredClone(original);
  const presets = {
    friend: {
      greeting: 'A beautiful day for a beautiful soul',
      intro: 'Some days deserve more than a message. This one deserves a little magic.',
      finalLetter:
        'Wishing you a year of laughter, meaningful friendships, unexpected joys, and dreams that grow brighter. Happy Birthday!',
    },
    family: {
      greeting: 'Celebrating someone truly precious',
      intro: 'The best celebrations are for the people who make life feel like home.',
      finalLetter:
        'May your days be filled with good health, happiness, love, and countless blessings. Thank you for being such a special part of our lives.',
    },
    love: {
      greeting: 'To the one who makes my world brighter',
      intro: 'If I could wrap every beautiful moment in a little gift, I would begin right here.',
      finalLetter:
        'You make the ordinary feel extraordinary. May your birthday be as wonderful as the happiness you bring into my life.',
    },
    custom: {},
  };
  const fieldIds = [
    'recipient',
    'sender',
    'relationship',
    'greeting',
    'intro',
    'finalLetter',
    'music',
    'motion',
  ];
  function lines(v) {
    return v
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], {type}));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function input(label, value, update, tag = 'input') {
    const wrap = document.createElement('label');
    wrap.textContent = label;
    const el = document.createElement(tag);
    if (tag === 'textarea') el.rows = 3;
    el.value = value || '';
    el.addEventListener('input', () => {
      update(el.value);
      preview();
    });
    wrap.append(el);
    return wrap;
  }
  function renderItems(type) {
    const host = $(type === 'cards' ? 'cardsEditor' : 'photosEditor');
    host.replaceChildren();
    state[type].forEach((item, i) => {
      const box = document.createElement('div');
      box.className = 'edit-item';
      const head = document.createElement('div');
      head.className = 'item-heading';
      head.textContent = `${type === 'cards' ? 'Card' : 'Photo'} ${i + 1}`;
      const del = document.createElement('button');
      del.className = 'remove';
      del.type = 'button';
      del.textContent = 'Remove ×';
      del.addEventListener('click', () => {
        state[type].splice(i, 1);
        renderItems(type);
        preview();
      });
      head.append(del);
      box.append(head);
      const fields =
        type === 'cards'
          ? [
              ['Icon', 'icon'],
              ['Category (Prayer, Wish, Note...)', 'category'],
              ['Title', 'title'],
              ['Message', 'text', 'textarea'],
            ]
          : [
              ['Image path (assets/photo1.jpg)', 'src'],
              ['Caption', 'caption'],
            ];
      fields.forEach(([label, key, tag]) =>
        box.append(
          input(
            label,
            item[key],
            (v) => {
              item[key] = v;
            },
            tag,
          ),
        ),
      );
      host.append(box);
    });
  }
  function renderChapters() {
    const host = $('chapters');
    host.replaceChildren();
    Object.keys(state.show).forEach((k) => {
      const label = document.createElement('label');
      label.className = 'toggle';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = state.show[k] !== false;
      box.addEventListener('change', () => {
        state.show[k] = box.checked;
        preview();
      });
      label.append(box, document.createTextNode(k[0].toUpperCase() + k.slice(1)));
      host.append(label);
    });
  }
  function preview() {
    const p = $('preview');
    p.dataset.theme = themes.includes(state.theme) ? state.theme : 'moonlight';
    $('previewName').textContent = state.recipient || 'Someone Wonderful';
    $('previewIntro').textContent = state.intro || '';
    $('previewCardCount').textContent = `${state.cards.length} cards`;
    $('previewPhotoCount').textContent = `${state.photos.length} photos`;
    document.querySelectorAll('[data-theme]').forEach((b) => {
      if (b.tagName === 'BUTTON') {
        b.classList.toggle('selected', b.dataset.theme === state.theme);
        b.setAttribute('aria-pressed', String(b.dataset.theme === state.theme));
      }
    });
  }
  function hydrate() {
    $('soundEffects').checked = state.soundEffects !== false;
    fieldIds.forEach((id) => ($(id).value = state[id] || ''));
    $('wishes').value = (state.wishes || []).join('\n');
    $('stars').value = (state.stars || []).join('\n');
    $('starCount').value = state.starCount || 600;
    renderItems('cards');
    renderItems('photos');
    renderChapters();
    preview();
  }
  fieldIds.forEach((id) =>
    $(id).addEventListener('input', () => {
      state[id] = $(id).value;
      if (id === 'relationship' && presets[state.relationship] && state.relationship !== 'custom') {
        Object.assign(state, presets[state.relationship]);
        ['greeting', 'intro', 'finalLetter'].forEach((k) => ($(k).value = state[k]));
      }
      preview();
    }),
  );
  $('starCount').addEventListener('input', () => {
    state.starCount = Math.max(100, Math.min(1000, Number($('starCount').value) || 600));
  });
  $('soundEffects').addEventListener('change', () => {
    state.soundEffects = $('soundEffects').checked;
  });
  $('wishes').addEventListener('input', () => (state.wishes = lines($('wishes').value)));
  $('stars').addEventListener('input', () => (state.stars = lines($('stars').value)));
  document.querySelectorAll('#themeChoices button').forEach((b) =>
    b.addEventListener('click', () => {
      state.theme = b.dataset.theme;
      preview();
    }),
  );
  $('addCard').addEventListener('click', () => {
    state.cards.push({
      icon: '✦',
      category: 'Wish',
      title: 'A new wish',
      text: 'Write something meaningful here.',
    });
    renderItems('cards');
    preview();
  });
  $('addPhoto').addEventListener('click', () => {
    state.photos.push({src: 'assets/photo.jpg', caption: 'A special memory'});
    renderItems('photos');
    preview();
  });
  function exportConfig() {
    const data = JSON.stringify(state, null, 2).replace(/</g, '\\u003c');
    download(
      'config.js',
      '/* Generated by Birthday Stories Creator Studio */\nwindow.BIRTHDAY_CONFIG = ' +
        data +
        ';\n',
      'text/javascript',
    );
    $('status').textContent =
      'Your config.js has been exported. Replace the existing config.js in the website folder.';
  }
  $('export').addEventListener('click', exportConfig);
  $('exportBottom').addEventListener('click', exportConfig);
  $('jsonExport').addEventListener('click', () =>
    download('birthday-story-backup.json', JSON.stringify(state, null, 2), 'application/json'),
  );
  $('importJson').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (
        !parsed ||
        !Array.isArray(parsed.cards) ||
        !Array.isArray(parsed.photos) ||
        !parsed.show ||
        typeof parsed.recipient !== 'string'
      )
        throw Error('Invalid configuration');
      state = parsed;
      hydrate();
      $('status').textContent = 'Backup restored successfully.';
    } catch {
      $('status').textContent =
        'Could not read this backup. Please choose a valid Birthday Stories JSON file.';
    }
    e.target.value = '';
  });
  $('reset').addEventListener('click', () => {
    if (!confirm('Reset all unsaved changes to the original configuration?')) return;
    state = structuredClone(original);
    hydrate();
    $('status').textContent = 'Original configuration restored.';
  });
  hydrate();
})();
