(() => {
  const playlist = document.querySelector('#save-target-playlist');
  if (!playlist) return;
  const list = document.querySelector('#mix-track-list');
  const saveButton = document.querySelector('#save-mix');
  const status = document.querySelector('#mix-status');
  const searchStatus = document.querySelector('#mix-search-status');
  const tracks = [];
  let surveyPicks = [];

  const isConnected = () => window.UnloopSpotify?.isConnected?.() === true;
  const normalizeTrack = track => ({
    ...track,
    id: track.id || track.uri?.split(':').pop() || '',
    uri: track.uri || (track.id ? `spotify:track:${track.id}` : ''),
    song: track.song || track.name || 'Canción',
    artist: track.artist || track.artists?.map(person => person.name).join(', ') || 'Artista',
    artwork: track.artwork || track.album?.images?.[1]?.url || track.album?.images?.[0]?.url || '',
    spotifyUrl: track.spotifyUrl || track.catalogUrl || track.external_urls?.spotify || (track.id ? `https://open.spotify.com/track/${track.id}` : '')
  });

  function setEmpty(container, message) {
    const note = document.createElement('p'); note.className = 'mix-empty'; note.textContent = message;
    container.replaceChildren(note);
  }

  function queueTrack(track) {
    const normalized = normalizeTrack(track);
    if (!normalized.uri || tracks.some(item => item.uri === normalized.uri)) {
      status.textContent = normalized.uri ? 'Esa canción ya está en tu mezcla.' : 'No encontramos una pista compatible para añadir.';
      return;
    }
    tracks.push(normalized); status.textContent = `Añadida: ${normalized.song}.`;
    drawTracks();
  }

  function renderSourcePicks(items, container, actionLabel = 'AÑADIR +') {
    container.replaceChildren();
    if (!items.length) { setEmpty(container, 'No hay canciones disponibles en esta fuente.'); return; }
    items.forEach((sourceTrack, index) => {
      const track = normalizeTrack(sourceTrack);
      const card = document.createElement('article'); card.className = 'source-track-card';
      const cover = document.createElement('img'); cover.src = track.artwork || 'assets/unloop-logo.png'; cover.alt = '';
      const copy = document.createElement('div'); copy.className = 'source-track-copy';
      const title = document.createElement('strong'); title.textContent = track.song;
      const artist = document.createElement('span'); artist.textContent = track.artist;
      const album = document.createElement('small'); album.textContent = track.album || `PISTA ${String(index + 1).padStart(2, '0')}`;
      copy.append(title, artist, album);
      const add = document.createElement('button'); add.type = 'button'; add.className = 'source-add'; add.textContent = actionLabel; add.setAttribute('aria-label', `Añadir ${track.song} a la mezcla`);
      add.addEventListener('click', () => queueTrack(track));
      card.append(cover, copy, add); container.append(card);
    });
  }

  function selectTrack(index, autoplay = false) {
    const track = tracks[index]; if (!track?.id) return;
    const embed = document.querySelector('#mix-preview');
    embed.src = `https://open.spotify.com/embed/track/${encodeURIComponent(track.id)}?utm_source=generator&theme=0${autoplay ? '&autoplay=1' : ''}`;
    const deckIndex = index % 3;
    const deck = document.querySelector(`[data-deck="${['a', 'b', 'c'][deckIndex]}"]`);
    deck?.classList.add('is-cueing');
    window.setTimeout(() => deck?.classList.remove('is-cueing'), 900);
  }

  function updateDecks() {
    const keys = ['a', 'b', 'c'];
    keys.forEach((key, index) => {
      const track = tracks[index];
      const unit = document.querySelector(`[data-deck="${key}"]`);
      unit?.classList.toggle('has-track', Boolean(track));
      document.querySelector(`#deck-${key}-count`).textContent = String(index + 1).padStart(2, '0');
      document.querySelector(`#deck-${key}-title`).textContent = track?.song || ['Tu punto de partida', 'El siguiente giro', 'Una sorpresa'][index];
      document.querySelector(`#deck-${key}-artist`).textContent = track?.artist || ['Añade una canción', 'Añade otra canción', 'Sigue sumando'][index];
      const artwork = document.querySelector(`#deck-${key}-art`);
      artwork.hidden = !track?.artwork;
      artwork.src = track?.artwork || '';
      document.querySelector(`#deck-${key}-play`).disabled = !track;
    });
  }

  function drawTracks() {
    list.replaceChildren();
    if (!tracks.length) setEmpty(list, 'Añade canciones desde una encuesta, una playlist o la búsqueda.');
    tracks.forEach((track, index) => {
      const row = document.createElement('li'); row.className = 'mix-queue-row';
      const number = document.createElement('small'); number.className = 'queue-number'; number.textContent = String(index + 1).padStart(2, '0');
      const art = document.createElement('img'); art.alt = ''; art.src = track.artwork || 'assets/unloop-logo.png';
      const listen = document.createElement('button'); listen.className = 'mix-track-copy'; listen.type = 'button'; listen.setAttribute('aria-label', `Preescuchar ${track.song}`);
      const title = document.createElement('strong'); title.textContent = track.song;
      const artist = document.createElement('small'); artist.textContent = track.artist;
      listen.append(title, artist); listen.addEventListener('click', () => selectTrack(index));
      const controls = document.createElement('span'); controls.className = 'move-controls';
      const up = document.createElement('button'); up.type = 'button'; up.textContent = '↑'; up.setAttribute('aria-label', `Mover ${track.song} arriba`); up.disabled = index === 0;
      const down = document.createElement('button'); down.type = 'button'; down.textContent = '↓'; down.setAttribute('aria-label', `Mover ${track.song} abajo`); down.disabled = index === tracks.length - 1;
      const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Quitar ${track.song}`); remove.className = 'queue-remove';
      up.addEventListener('click', () => move(index, -1)); down.addEventListener('click', () => move(index, 1));
      remove.addEventListener('click', () => { tracks.splice(index, 1); drawTracks(); });
      controls.append(up, down, remove); row.append(number, art, listen, controls); list.append(row);
    });
    saveButton.disabled = tracks.length === 0;
    updateDecks();
  }

  function move(index, offset) {
    const target = index + offset;
    if (target < 0 || target >= tracks.length) return;
    [tracks[index], tracks[target]] = [tracks[target], tracks[index]];
    drawTracks(); list.children[target].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.querySelectorAll('[data-mix-source-tab]').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('[data-mix-source-tab]').forEach(item => item.setAttribute('aria-selected', String(item === tab)));
    document.querySelectorAll('[data-mix-source-panel]').forEach(panel => { panel.hidden = panel.dataset.mixSourcePanel !== tab.dataset.mixSourceTab; });
  }));

  document.querySelector('#load-survey-suggestions').addEventListener('click', () => {
    try { surveyPicks = JSON.parse(localStorage.getItem('unloop_latest_recommendations') || '[]').map(normalizeTrack); }
    catch { surveyPicks = []; }
    const cards = document.querySelector('#survey-track-picks');
    if (!surveyPicks.length) {
      cards.innerHTML = '<p class="mix-empty">Aún no hay resultados guardados. <a href="index.html#encuesta">Haz una encuesta para empezar ↗</a></p>';
      return;
    }
    renderSourcePicks(surveyPicks, cards);
    status.textContent = `${surveyPicks.length} canciones listas para elegir.`;
  });

  playlist.addEventListener('change', async () => {
    if (!playlist.value) return;
    status.textContent = '';
    if (!isConnected()) { status.textContent = 'Conecta Spotify para importar canciones de tus playlists.'; return; }
    status.textContent = 'Cargando canciones desde Spotify…';
    try {
      const imported = await window.UnloopSpotify.getPlaylistTracks(playlist.value);
      imported.forEach(track => { const normalized = normalizeTrack(track); if (normalized.uri && !tracks.some(item => item.uri === normalized.uri)) tracks.push(normalized); });
      drawTracks(); status.textContent = `${imported.length} canciones revisadas; añadimos las que aún no estaban en tu mezcla.`;
    } catch (error) { status.textContent = error.message || 'No pudimos cargar esa playlist.'; }
  });

  document.querySelector('#mix-search-form').addEventListener('submit', async event => {
    event.preventDefault();
    const query = document.querySelector('#mix-search-query').value.trim();
    const results = document.querySelector('#mix-search-results');
    if (!isConnected()) { searchStatus.innerHTML = 'Conecta Spotify para buscar en su catálogo. <a href="index.html?login=1#encuesta">Conectar Spotify ↗</a>'; return; }
    searchStatus.textContent = 'Buscando en Spotify…'; results.replaceChildren();
    try {
      const found = await window.UnloopSpotify.searchTracks(query);
      renderSourcePicks(found, results);
      searchStatus.textContent = found.length ? `${found.length} resultados. Añade a la mezcla los que te apetezcan.` : 'No encontramos resultados. Prueba con otro nombre.';
    } catch (error) { searchStatus.textContent = error.message || 'No se pudo buscar en Spotify.'; }
  });

  document.querySelector('#crossfader').addEventListener('input', event => {
    const value = Number(event.target.value);
    document.querySelector('#crossfade-label').textContent = value < 42 ? 'PLATO A' : value > 58 ? 'PLATO B' : 'CENTRO';
    document.querySelector('.crossfade-spectrum i').style.left = `${value}%`;
    document.querySelector('#dj-console').style.setProperty('--mix-focus', `${value}%`);
  });

  document.querySelectorAll('[data-mix-vibe]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-mix-vibe]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelector('#dj-console').dataset.vibe = button.dataset.mixVibe;
  }));

  ['a', 'b', 'c'].forEach((key, index) => document.querySelector(`#deck-${key}-play`).addEventListener('click', () => selectTrack(index, true)));
  saveButton.addEventListener('click', async () => {
    if (!isConnected()) { status.innerHTML = 'Conecta Spotify para crear tu playlist privada. <a href="index.html?login=1#encuesta">Conectar Spotify ↗</a>'; return; }
    saveButton.disabled = true; status.textContent = 'Guardando las canciones en el orden que has elegido…';
    try {
      const created = await window.UnloopSpotify.createMixPlaylist(document.querySelector('#mix-name').value.trim(), tracks.map(track => track.uri));
      const link = document.querySelector('#open-mix');
      link.href = created.external_urls?.spotify || `https://open.spotify.com/playlist/${created.id}`;
      link.hidden = false;
      status.textContent = 'Playlist creada. Ábrela en Spotify y usa Mix para ajustar las transiciones de audio.';
    } catch (error) { status.textContent = error.message || 'No se pudo crear la playlist.'; }
    finally { saveButton.disabled = tracks.length === 0; }
  });

  drawTracks();
})();
