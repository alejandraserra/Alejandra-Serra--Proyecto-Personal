// Artistas de la encuesta: lectura de nombres y sugerencias al escribir.
// Con Spotify conectado busca en su catálogo; sin conexión usa una lista breve local.
(() => {
  const FALLBACK = [
    'Rosalía', 'Bad Bunny', 'Arctic Monkeys', 'Taylor Swift', 'Billie Eilish', 'Frank Ocean', 'SZA',
    'The Weeknd', 'Dua Lipa', 'Harry Styles', 'Tame Impala', 'Radiohead', 'Kendrick Lamar', 'Beyoncé',
    'C. Tangana', 'Bad Gyal', 'Quevedo', 'Aitana', 'Lana Del Rey', 'Charli XCX', 'Daft Punk',
    'Fred again..', 'Bon Iver', 'Phoebe Bridgers', 'Mitski', 'Clairo', 'Rels B', 'Karol G',
    'Peso Pluma', 'Natalia Lafourcade', 'Mon Laferte', 'Los Planetas', 'Vetusta Morla', 'Zahara',
    'Amaia', 'Hens', 'Ojete Calor', 'Silvana Estrada', 'Little Simz', 'Kali Uchis', 'Tyler, The Creator',
    'Coldplay', 'Olivia Rodrigo', 'Sabrina Carpenter', 'Doja Cat', 'Travis Scott', 'Drake', 'Rauw Alejandro'
  ];

  // Separa por comas, punto y coma o saltos de línea; quita repetidos sin distinguir mayúsculas.
  function readNames(text) {
    const seen = new Set();
    return String(text || '').split(/[,;\n]+/).map(name => name.trim()).filter(name => {
      const key = name.toLocaleLowerCase();
      if (!name || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  const normalize = value => value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLocaleLowerCase();
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

  function localMatches(text) {
    const needle = normalize(text);
    const starts = FALLBACK.filter(name => normalize(name).startsWith(needle));
    const contains = FALLBACK.filter(name => !starts.includes(name) && normalize(name).includes(needle));
    return [...starts, ...contains].slice(0, 6).map(name => ({ name }));
  }

  async function findArtists(text) {
    const spotify = window.UnloopSpotify;
    if (spotify?.isConnected?.() && spotify.searchArtists) {
      try {
        const found = await spotify.searchArtists(text);
        if (found.length) return found;
      } catch { /* Si Spotify no responde, se usa la lista local. */ }
    }
    return localMatches(text);
  }

  function setup() {
    const input = document.querySelector('#artist-query');
    const list = document.querySelector('#artist-options');
    const add = document.querySelector('#artist-add');
    const status = document.querySelector('#artist-lookup-status');
    if (!input || !list || !add) return;

    let options = [];
    let active = -1;
    let timer = 0;
    let request = 0;

    function close() {
      list.hidden = true;
      list.innerHTML = '';
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      options = [];
      active = -1;
    }

    function paint() {
      list.querySelectorAll('[role="option"]').forEach((item, index) => {
        const on = index === active;
        item.setAttribute('aria-selected', String(on));
        item.classList.toggle('is-active', on);
        if (on) input.setAttribute('aria-activedescendant', item.id);
      });
      if (active < 0) input.removeAttribute('aria-activedescendant');
    }

    function render(items) {
      options = items;
      active = -1;
      if (!items.length) { close(); return; }
      list.innerHTML = items.map((item, index) => `<li id="artist-option-${index}" role="option" aria-selected="false">${item.image ? `<img src="${escape(item.image)}" alt="">` : '<span class="artist-option-dot" aria-hidden="true"></span>'}<span>${escape(item.name)}</span></li>`).join('');
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (status) status.textContent = `${items.length} sugerencias.`;
    }

    function choose(index) {
      const item = options[index];
      if (!item) return;
      input.value = item.name;
      close();
      add.click();
    }

    input.addEventListener('input', () => {
      window.clearTimeout(timer);
      const text = input.value.trim();
      if (text.length < 2) { close(); return; }
      const ticket = ++request;
      timer = window.setTimeout(async () => {
        const items = await findArtists(text);
        if (ticket === request && input.value.trim() === text) render(items);
      }, 220);
    });

    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' && options.length) {
        event.preventDefault(); active = (active + 1) % options.length; paint();
      } else if (event.key === 'ArrowUp' && options.length) {
        event.preventDefault(); active = (active - 1 + options.length) % options.length; paint();
      } else if (event.key === 'Escape' && !list.hidden) {
        event.preventDefault(); close();
      } else if (event.key === 'Enter' && !event.isComposing && input.value.trim()) {
        // Enter añade el artista escrito; con el campo vacío, Enter pasa a la siguiente pregunta.
        event.preventDefault();
        if (active >= 0) choose(active);
        else { close(); add.click(); }
      }
    });

    list.addEventListener('mousedown', event => event.preventDefault());
    list.addEventListener('click', event => {
      const item = event.target.closest('[role="option"]');
      if (item) choose([...list.children].indexOf(item));
    });
    input.addEventListener('blur', () => window.setTimeout(close, 120));
    add.addEventListener('click', close);
  }

  window.UnloopArtists = { readNames, findArtists };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
