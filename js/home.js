(function () {
  const { $, el, norm, ventana, filas } = Comun;
  const S = window.SITIO;
  const LISTA = window.PERSONAJES || [];
  Comun.iniciar('default');
  const main = $('#contenido');

  // ---- columna izquierda: perfil ----
  const perfil = ventana('PERFIL',
    el('div', { class: 'marco' }, el('img', { src: S.perfil.imagen, alt: 'Foto de perfil' })),
    el('div', { class: 'dash' }, el('p', { text: S.perfil.bio })),
    filas(S.perfil.datos));

  // ---- bienvenida ----
  const bienvenida = ventana(S.bienvenida.titulo,
    el('p', { text: S.bienvenida.texto }),
    el('div', { class: 'dash' }, el('p', { text: S.bienvenida.nota })));

  // ---- personajes con buscador ----
  const input = el('input', { type: 'search', id: 'q', placeholder: 'Buscar por nombre, tag o tema…', 'aria-label': 'Buscar personaje', autocomplete: 'off' });
  const tagsBox = el('div', { class: 'tags', role: 'group', 'aria-label': 'Filtrar por tag' });
  const contador = el('p', { class: 'contador', 'aria-live': 'polite' });
  const grid = el('div', { class: 'grid' });
  const activos = new Set();

  const todosTags = [...new Set(LISTA.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b, 'es'));
  todosTags.forEach((t) => {
    const b = el('button', { class: 'tag', type: 'button', 'aria-pressed': 'false', text: t });
    b.addEventListener('click', () => {
      activos.has(t) ? activos.delete(t) : activos.add(t);
      b.classList.toggle('on', activos.has(t));
      b.setAttribute('aria-pressed', activos.has(t));
      pintar();
    });
    tagsBox.append(b);
  });

  function tarjeta(p) {
    const portada = p.imagenes && p.imagenes[0];
    return el('a', { class: 'card', href: 'personaje.html?id=' + encodeURIComponent(p.id) },
      el('div', { class: 'pic' }, portada ? el('img', { src: portada, alt: 'Imagen de ' + p.nombre, loading: 'lazy' }) : null),
      el('div', { class: 'info' },
        el('h3', { text: p.nombre }),
        el('p', { text: p.resumen }),
        el('div', { class: 'marcas' },
          el('span', { class: 'tema', text: (window.TEMAS[p.tema] || window.TEMAS.default).nombre }),
          p.tags.some((t) => norm(t) === 'nsfw') ? el('span', { class: 'badge18', text: '+18' }) : null)));
  }

  function pintar() {
    const q = norm(input.value).trim();
    const res = LISTA.filter((p) => {
      const texto = norm([p.nombre, p.resumen, p.tema, p.tags.join(' ')].join(' '));
      return (!q || q.split(/\s+/).every((w) => texto.includes(w))) && [...activos].every((t) => p.tags.includes(t));
    });
    grid.replaceChildren(...res.map(tarjeta));
    if (!res.length) grid.replaceChildren(el('div', { class: 'vacio', text: 'No encontré ningún personaje con eso.' }));
    contador.textContent = res.length + (res.length === 1 ? ' personaje' : ' personajes');
  }
  input.addEventListener('input', pintar);

  const personajes = ventana('PERSONAJES',
    el('div', { class: 'buscador' }, input),
    tagsBox, contador, grid);
  personajes.id = 'personajes';

  // ---- novedades y actualmente ----
  const novedades = ventana('NOVEDADES',
    el('dl', { class: 'nov' }, ...S.novedades.flatMap((n) => [el('dt', { text: n.fecha }), el('dd', { text: n.texto })])));
  novedades.id = 'novedades';
  const actual = ventana('ACTUALMENTE', filas(S.actualmente));

  main.append(
    el('div', { class: 'cols' },
      el('div', { class: 'col' }, perfil),
      el('div', { class: 'col' }, bienvenida, personajes, el('div', { class: 'dos' }, novedades, actual))));

  pintar();

  // decoración suave en la bienvenida
  bienvenida.append(Comun.pegatina('star', 'tr'));
})();
