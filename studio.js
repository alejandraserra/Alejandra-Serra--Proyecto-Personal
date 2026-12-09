(() => {
  const playlist = document.querySelector('#save-target-playlist');
  if (!playlist) return;
  const list = document.querySelector('#mix-track-list');
  const saveButton = document.querySelector('#save-mix');
  const status = document.querySelector('#mix-status');
  const tracks = [];

  function drawTracks() {
    list.replaceChildren();
    if (!tracks.length) {
      const empty = document.createElement('li');
      empty.className = 'mix-empty'; empty.textContent = 'Esta playlist no tiene pistas disponibles para reordenar.'; list.append(empty);
      saveButton.disabled = true; return;
    }
    tracks.forEach((track, index) => {
      const row = document.createElement('li');
      const number = document.createElement('small'); number.textContent = String(index + 1).padStart(2, '0');
      const art = document.createElement('img'); art.alt = ''; art.src = track.artwork || 'assets/unloop-logo.png';
      const copy = document.createElement('button'); copy.className = 'mix-track-copy'; copy.type = 'button'; copy.setAttribute('aria-label', `Cargar ${track.song} en el reproductor`);
      copy.innerHTML = `<strong></strong><small></small>`; copy.querySelector('strong').textContent = track.song; copy.querySelector('small').textContent = track.artist;
      copy.addEventListener('click', () => selectTrack(index));
      const controls = document.createElement('span'); controls.className = 'move-controls';
      const up = document.createElement('button'); up.type = 'button'; up.textContent = '↑'; up.setAttribute('aria-label', `Mover ${track.song} arriba`); up.disabled = index === 0;
      const down = document.createElement('button'); down.type = 'button'; down.textContent = '↓'; down.setAttribute('aria-label', `Mover ${track.song} abajo`); down.disabled = index === tracks.length - 1;
      up.addEventListener('click', () => move(index, -1)); down.addEventListener('click', () => move(index, 1));
      controls.append(up, down); row.append(number, art, copy, controls); list.append(row);
    });
    saveButton.disabled = !window.UnloopSpotify?.isConnected();
    updateDecks();
  }

  function move(index, offset) {
    const target = index + offset;
    if (target < 0 || target >= tracks.length) return;
    [tracks[index], tracks[target]] = [tracks[target], tracks[index]];
    drawTracks(); list.children[target].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function selectTrack(index) {
    const track = tracks[index];
    if (!track?.id) return;
    const embed = document.querySelector('#mix-preview');
    embed.src = `https://open.spotify.com/embed/track/${encodeURIComponent(track.id)}?utm_source=generator&theme=0`;
    const side = index < Math.ceil(tracks.length / 2) ? 'a' : 'b';
    document.querySelector(`#deck-${side}-title`).textContent = track.song;
    document.querySelector(`#deck-${side}-artist`).textContent = track.artist;
  }

  function updateDecks() {
    const first = tracks[0], second = tracks[tracks.length - 1];
    if (!first) return;
    document.querySelector('#deck-a-title').textContent = first.song;
    document.querySelector('#deck-a-artist').textContent = first.artist;
    document.querySelector('#deck-b-title').textContent = second.song;
    document.querySelector('#deck-b-artist').textContent = second.artist;
    document.querySelector('#deck-a-play').disabled = false;
    document.querySelector('#deck-b-play').disabled = false;
  }

  playlist.addEventListener('change', async () => {
    status.textContent = '';
    if (!playlist.value) { tracks.splice(0); drawTracks(); return; }
    if (!window.UnloopSpotify?.isConnected()) {
      status.textContent = 'Conecta Spotify desde la portada antes de cargar una playlist.'; return;
    }
    list.innerHTML = '<li class="mix-empty">Cargando canciones desde Spotify…</li>';
    try {
      const result = await window.UnloopSpotify.getPlaylistTracks(playlist.value);
      tracks.splice(0, tracks.length, ...result);
      drawTracks();
      status.textContent = tracks.length ? `${tracks.length} pistas listas para ordenar.` : 'No encontramos canciones disponibles en esta playlist.';
    } catch (error) {
      list.innerHTML = '';
      const empty = document.createElement('li'); empty.className = 'mix-empty'; empty.textContent = error.message; list.append(empty);
      saveButton.disabled = true;
    }
  });

  document.querySelector('#crossfader').addEventListener('input', event => {
    const value = Number(event.target.value);
    document.querySelector('#crossfade-label').textContent = value < 42 ? 'DECK A' : value > 58 ? 'DECK B' : 'CENTRO';
    document.querySelector('.crossfade-spectrum i').style.left = `${value}%`;
    document.querySelector('.mixer-console').style.background = `radial-gradient(ellipse at ${value}% 0, #ff3ba533, transparent 56%), #0e0e0f`;
  });

  document.querySelector('#deck-a-play').addEventListener('click', () => tracks[0]?.spotifyUrl && window.open(tracks[0].spotifyUrl, '_blank', 'noopener,noreferrer'));
  document.querySelector('#deck-b-play').addEventListener('click', () => tracks.at(-1)?.spotifyUrl && window.open(tracks.at(-1).spotifyUrl, '_blank', 'noopener,noreferrer'));
  saveButton.addEventListener('click', async () => {
    if (!window.UnloopSpotify?.isConnected()) {
      status.textContent = 'Conecta tu Spotify para crear una playlist privada.'; return;
    }
    saveButton.disabled = true; status.textContent = 'Guardando el orden en Spotify…';
    try {
      const created = await window.UnloopSpotify.createMixPlaylist(document.querySelector('#mix-name').value.trim(), tracks.map(track => track.uri));
      const link = document.querySelector('#open-mix');
      link.href = created.external_urls?.spotify || `https://open.spotify.com/playlist/${created.id}`;
      link.hidden = false;
      status.textContent = 'Playlist creada. Ábrela en Spotify y pulsa «Mix» para personalizar las transiciones.';
    } catch (error) { status.textContent = error.message || 'No se pudo guardar la playlist.'; }
    finally { saveButton.disabled = !tracks.length; }
  });

  setTimeout(() => {
    if (window.UnloopSpotify?.isConnected() && playlist.options.length > 1 && !playlist.value) {
      playlist.value = playlist.options[1].value;
      playlist.dispatchEvent(new Event('change'));
    }
  }, 900);
})();
