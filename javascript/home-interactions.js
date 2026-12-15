// Interacciones de la web final según los frames de Figma.
(() => {
  const entry = document.querySelector('#entry-screen');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (entry && !reducedMotion) {
    const orbitField = entry.querySelector('.entry-orbits');
    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 800;
    const columns = width >= height ? Math.max(5, Math.ceil(width / height * 5)) : 5;
    const rows = width >= height ? 5 : Math.max(5, Math.ceil(height / width * 5));
    const spectrum = [['#2037dc','#2037dc'],['#2037dc','#a43bf1'],['#a43bf1','#d722da'],['#ff0eb8','#ff0eb8'],['#ff0eb8','#ff7d00'],['#ff7d00','#ff8a00'],['#ff8a00','#eec800']];
    const rowOffsets = [0,2,0,1,1];
    orbitField.style.setProperty('--orbit-columns', columns);
    orbitField.style.setProperty('--orbit-rows', rows);
    orbitField.style.setProperty('--bubble-size', `${Math.max(width / columns, height / rows)}px`);
    orbitField.replaceChildren();
    for (let row = 0; row < rows; row++) for (let column = 0; column < columns; column++) {
      const base = Math.round(column / Math.max(1, columns - 1) * 6);
      const color = spectrum[Math.min(6, base + rowOffsets[row % rowOffsets.length])];
      const bubble = document.createElement('i');
      bubble.style.setProperty('--bubble-start', color[0]);
      bubble.style.setProperty('--bubble-end', color[1]);
      bubble.style.animationDelay = `${((row * columns + column) % 11) * .012}s`;
      orbitField.append(bubble);
    }
    document.body.classList.add('is-entering');
    window.setTimeout(() => {
      entry.classList.add('entry-screen-out');
      document.body.classList.remove('is-entering');
      document.body.classList.add('entrance-complete');
      window.setTimeout(() => entry.remove(), 460);
    }, 1550);
  } else {
    entry?.remove();
    document.body.classList.add('entrance-complete');
  }

  const query = document.querySelector('#artist-query');
  const artistField = document.querySelector('#artists');
  const chips = document.querySelector('#artist-chip-list');
  const addArtist = document.querySelector('#artist-add');
  let chosenArtists = [];
  try { chosenArtists = JSON.parse(localStorage.getItem('unloop_artist_seeds') || '[]'); } catch { chosenArtists = []; }
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

  function renderArtistChips() {
    artistField.value = chosenArtists.join(', ');
    chips.innerHTML = chosenArtists.map((name, index) => `<button type="button" class="artist-chip" data-remove-artist="${index}" aria-label="Quitar ${escape(name)}">${escape(name)} <span>×</span></button>`).join('');
    try { localStorage.setItem('unloop_artist_seeds', JSON.stringify(chosenArtists)); } catch { /* La encuesta sigue activa durante esta visita. */ }
  }
  function addArtistNames(names) {
    const additions = names.map(name => name.trim()).filter(Boolean);
    for (const name of additions) {
      if (chosenArtists.length >= 3) break;
      if (!chosenArtists.some(current => current.toLocaleLowerCase() === name.toLocaleLowerCase())) chosenArtists.push(name);
    }
    renderArtistChips();
  }
  addArtist?.addEventListener('click', () => {
    const names = window.UnloopArtists?.readNames(query.value) || [query.value];
    if (!names.filter(Boolean).length) { query.focus(); return; }
    addArtistNames(names); query.value = ''; query.focus();
  });
  chips?.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-artist]');
    if (!button) return;
    chosenArtists.splice(Number(button.dataset.removeArtist), 1); renderArtistChips();
  });
  if (chosenArtists.length) renderArtistChips();

  const distanceSlider = document.querySelector('#discovery-distance-slider');
  const distanceRadios = [...document.querySelectorAll('input[name="distance"]')];
  const distanceNames = ['Familiar Territory', 'Crossover', 'Out of Comfort'];
  const paintDistanceSlider = slider => {
    const percent = Number(slider.value) / (Number(slider.max) - Number(slider.min)) * 100;
    slider.style.setProperty('--range-progress', `${percent}%`);
  };
  if (distanceSlider) paintDistanceSlider(distanceSlider);
  distanceSlider?.addEventListener('input', () => {
    const selected = Number(distanceSlider.value);
    const radio = distanceRadios.find(item => item.value === distanceNames[selected]);
    if (radio) radio.checked = true;
    distanceSlider.dataset.distance = distanceNames[selected];
    paintDistanceSlider(distanceSlider);
  });
  distanceRadios.forEach(radio => radio.addEventListener('change', () => {
    if (!radio.checked || !distanceSlider) return;
    distanceSlider.value = String(distanceNames.indexOf(radio.value));
    distanceSlider.dataset.distance = radio.value;
    paintDistanceSlider(distanceSlider);
  }));

  const fileInput = document.querySelector('#history-import-file');
  const importStatus = document.querySelector('#history-import-status');
  document.querySelectorAll('[data-history-source]').forEach(button => button.addEventListener('click', () => {
    fileInput.dataset.source = button.dataset.historySource;
    fileInput.click();
  }));
  function csvRows(text) {
    return text.split(/\r?\n/).filter(Boolean).map(line => {
      const cells = []; let cell = ''; let quoted = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"' && line[i + 1] === '"' && quoted) { cell += '"'; i++; }
        else if (char === '"') quoted = !quoted;
        else if (char === ',' && !quoted) { cells.push(cell); cell = ''; }
        else cell += char;
      }
      cells.push(cell); return cells;
    });
  }
  function artistsFromFile(text) {
    const counts = new Map();
    const add = name => { if (typeof name === 'string' && name.trim() && name.length < 100) { const artist = name.trim(); counts.set(artist, (counts.get(artist) || 0) + 1); } };
    const normalized = key => key.toLowerCase().replace(/[^a-z]/g, '');
    const visit = value => {
      if (Array.isArray(value)) { value.forEach(visit); return; }
      if (!value || typeof value !== 'object') return;
      for (const [key, item] of Object.entries(value)) {
        const name = normalized(key);
        if (typeof item === 'string' && (name === 'artist' || name === 'artistname' || name === 'trackartist' || name === 'trackartists' || name === 'artistnames')) add(item);
        else if (Array.isArray(item) && /artist/.test(name)) item.forEach(entry => typeof entry === 'string' ? add(entry) : visit(entry));
        else if (item && typeof item === 'object') visit(item);
      }
    };
    try { visit(JSON.parse(text)); } catch {
      const rows = csvRows(text);
      if (rows.length > 1) {
        const headers = rows[0].map(normalized);
        const artistColumns = headers.map((header, index) => /artist/.test(header) ? index : -1).filter(index => index >= 0);
        for (const row of rows.slice(1)) artistColumns.forEach(index => add(row[index] || ''));
      }
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([name]) => name);
  }
  fileInput?.addEventListener('change', async () => {
    const file = fileInput.files?.[0]; if (!file) return;
    importStatus.textContent = `Leyendo tu archivo de ${fileInput.dataset.source || 'escucha'} en este navegador…`;
    try {
      const artists = artistsFromFile(await file.text());
      if (!artists.length) throw new Error('No encontramos nombres de artistas en ese archivo. Prueba con un CSV o JSON de tu historial.');
      chosenArtists = []; addArtistNames(artists);
      importStatus.textContent = `Listo. Hemos añadido ${artists.join(', ')} a la encuesta. El archivo no se ha enviado.`;
      document.querySelector('#encuesta').scrollIntoView({ behavior: 'smooth' });
    } catch (error) { importStatus.textContent = error.message; }
    finally { fileInput.value = ''; }
  });

  const listKey = 'unloop_my_list';
  function getSaved() { try { return JSON.parse(localStorage.getItem(listKey) || '[]'); } catch { return []; } }
  function setSaved(items) { try { localStorage.setItem(listKey, JSON.stringify(items)); } catch { /* Se conserva en memoria durante esta visita. */ } }
  const list = document.querySelector('#my-list-items');
  function renderSaved() {
    const items = getSaved();
    if (!items.length) { list.innerHTML = '<p class="empty-list">Todavía no has guardado ninguna canción. Empieza por la encuesta y guarda las que quieras volver a escuchar.</p>'; return; }
    list.innerHTML = items.map((item, index) => `<article class="saved-track"><span class="saved-orb" aria-hidden="true"></span><div><strong>${escape(item.artist)}</strong><small>“${escape(item.song)}”</small></div><a href="${escape(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="Escuchar ${escape(item.song)} en Spotify">↗</a><button type="button" data-remove-saved="${index}" aria-label="Quitar ${escape(item.song)}">Quitar</button></article>`).join('');
  }
  document.addEventListener('click', event => {
    const saveButton = event.target.closest('[data-save-pick]');
    if (saveButton) {
      const pick = window.unloopPending?.picks?.[Number(saveButton.dataset.savePick)];
      if (!pick) return;
      const items = getSaved();
      if (!items.some(item => item.song === pick.song && item.artist === pick.artist)) items.push({ song: pick.song, artist: pick.artist, url: pick.catalogUrl || `https://open.spotify.com/search/${encodeURIComponent(`${pick.artist} ${pick.song}`)}` });
      setSaved(items); renderSaved(); saveButton.innerHTML = '♥ Guardado'; saveButton.setAttribute('aria-pressed', 'true');
    }
    const removeButton = event.target.closest('[data-remove-saved]');
    if (removeButton) { const items = getSaved(); items.splice(Number(removeButton.dataset.removeSaved), 1); setSaved(items); renderSaved(); }
    const knownButton = event.target.closest('[data-known-pick]');
    if (knownButton) { knownButton.closest('.cover-card')?.remove(); }
  });
  document.querySelector('#copy-list-button')?.addEventListener('click', async () => {
    const items = getSaved();
    const text = items.map((item, index) => `${index + 1}. ${item.song} — ${item.artist}`).join('\n');
    if (!text) { document.querySelector('#copy-list-status').textContent = 'Tu lista está vacía.'; return; }
    try { await navigator.clipboard.writeText(text); document.querySelector('#copy-list-status').textContent = 'Lista copiada.'; }
    catch { document.querySelector('#copy-list-status').textContent = text; }
  });
  renderSaved();

  // Movimiento suave de lectura y respuesta directa al cursor, sin bloquear navegación.
  if (!reducedMotion && 'IntersectionObserver' in window) {
    document.body.classList.add('motion-ready');
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in-view');
      revealObserver.unobserve(entry.target);
    }), { threshold:0.14, rootMargin:'0px 0px -35px 0px' });
    const seenMotionElements = new WeakSet();
    const pointerBoundElements = new WeakSet();
    const watchMotion = root => {
      const motionSelector = '.survey-choice-card,.survey-metrics>div,.results-preview-heading,.preview-result-card,.how-steps article,.studio-card,.path-card,.mini-music-card,.cover-card';
      const elements = [...(root.matches?.(motionSelector) ? [root] : []), ...(root.querySelectorAll?.(motionSelector) || [])];
      elements.forEach(element => {
        if (!seenMotionElements.has(element)) {
          seenMotionElements.add(element);
          element.classList.add('motion-reveal');
          revealObserver.observe(element);
        }
        if (!pointerBoundElements.has(element) && element.matches('.survey-choice-card,.preview-result-card,.studio-card,.path-card,.cover-card')) {
          pointerBoundElements.add(element);
          element.addEventListener('pointermove', event => {
            if (event.pointerType === 'touch') return;
            const bounds = element.getBoundingClientRect();
            element.style.setProperty('--pointer-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`);
            element.style.setProperty('--pointer-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`);
          });
          element.addEventListener('pointerleave', () => {
            element.style.removeProperty('--pointer-x');
            element.style.removeProperty('--pointer-y');
          });
        }
      });
    };
    watchMotion(document);
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) watchMotion(node);
    }))).observe(document.body, { childList:true, subtree:true });

    const hero = document.querySelector('.hero');
    const wave = hero?.querySelector('.wave-art svg');
    let waveFrame = 0;
    hero?.addEventListener('pointermove', event => {
      if (!wave || event.pointerType === 'touch' || waveFrame) return;
      waveFrame = requestAnimationFrame(() => {
        const bounds = hero.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - .5;
        const y = (event.clientY - bounds.top) / bounds.height - .5;
        wave.style.setProperty('--wave-x', `${x * 16}px`);
        wave.style.setProperty('--wave-y', `${y * 9}px`);
        waveFrame = 0;
      });
    });
    hero?.addEventListener('pointerleave', () => {
      wave?.style.setProperty('--wave-x', '0px');
      wave?.style.setProperty('--wave-y', '0px');
    });
  }
})();
