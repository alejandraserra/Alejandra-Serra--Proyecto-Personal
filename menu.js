// Navegación · menú desplegable y accesos rápidos, accesible por teclado y tacto.
(() => {
  const trigger = document.querySelector('#menu-button');
  const panel = document.querySelector('#menu-panel');
  const closeButton = document.querySelector('#menu-close');
  if (!trigger || !panel || !closeButton) return;

  const isHome = location.pathname.endsWith('/') || location.pathname.endsWith('/index.html');
  const home = isHome ? '#' : 'index.html#';
  const quickNav = document.createElement('nav');
  quickNav.className = 'bottom-nav';
  quickNav.setAttribute('aria-label', 'Accesos rápidos');
  quickNav.innerHTML = `
    <a href="${home}inicio"><span aria-hidden="true">⌂</span><small>INICIO</small></a>
    <a href="${home}encuesta"><span aria-hidden="true">↘</span><small>ENCUESTA</small></a>
    <a href="descubre.html"><span aria-hidden="true">✳</span><small>DESCUBRE</small></a>
    <a href="novedades.html"><span aria-hidden="true">◌</span><small>NOVEDADES</small></a>
    <a href="estudio.html"><span aria-hidden="true">◉</span><small>MEZCLA</small></a>`;
  document.body.append(quickNav);

  const menuDescriptions = {
    'Encuesta': 'Cuéntanos qué escuchas y encuentra un nuevo loop.',
    'Descubre': 'Tres rutas, géneros y mini encuestas para explorar.',
    'Cómo funciona': 'Conoce el recorrido desde tus gustos hasta el play.',
    'Sobre el proyecto': 'La pregunta, los datos y el origen de UNLOOP.'
  };
  panel.querySelectorAll('.menu-panel-links a').forEach(link => {
    const label = link.querySelector('span')?.textContent.trim();
    if (menuDescriptions[label] && !link.querySelector('small')) {
      const description = document.createElement('small');
      description.textContent = menuDescriptions[label];
      link.append(description);
    }
  });

  function syncMenu(returnFocus = false) {
    const open = panel.classList.contains('open');
    document.body.classList.toggle('menu-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    trigger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (open) closeButton.focus();
    else if (returnFocus) trigger.focus();
  }

  trigger.addEventListener('click', () => {
    panel.classList.toggle('open');
    syncMenu();
  });
  closeButton.addEventListener('click', () => {
    panel.classList.remove('open');
    syncMenu(true);
  });
  panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    panel.classList.remove('open');
    syncMenu();
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && panel.classList.contains('open')) {
      panel.classList.remove('open');
      syncMenu(true);
    }
  });
})();
