(function () {
  const { $, el, norm, ventana, filas, urlSegura } = Comun;
  const LISTA = window.PERSONAJES || [];
  const id = new URLSearchParams(location.search).get('id');
  const idx = LISTA.findIndex((p) => p.id === id);
  const p = LISTA[idx];
  const main = $('#contenido');

  if (!p) {
    Comun.iniciar('default');
    document.title = 'No encontrado';
    main.append(ventana('NO ENCONTRADO',
      el('p', { text: 'No encontré ese personaje.' }),
      el('a', { class: 'btn3d', href: 'index.html', text: '← volver al inicio' })));
    return;
  }

  const def = Comun.iniciar(p.tema);
  document.title = p.nombre + ' · ' + window.SITIO.nombre;
  const sprites = def.sprites;

  // ---- migas / navegación entre personajes ----
  const migas = el('div', { class: 'migas' },
    el('a', { class: 'btn3d', href: 'index.html#personajes', text: '← todos' }));
  const ant = LISTA[idx - 1], sig = LISTA[idx + 1];
  if (ant) migas.append(el('a', { class: 'btn3d sky', href: 'personaje.html?id=' + encodeURIComponent(ant.id), text: '‹ ' + ant.nombre }));
  if (sig) migas.append(el('a', { class: 'btn3d sky', href: 'personaje.html?id=' + encodeURIComponent(sig.id), text: sig.nombre + ' ›' }));

  // ---- lightbox ----
  function abrir(src, alt) {
    const lb = el('div', { class: 'lightbox', role: 'dialog', 'aria-label': 'Imagen ampliada' }, el('img', { src, alt }));
    const cerrar = () => { lb.remove(); document.removeEventListener('keydown', tecla); };
    const tecla = (e) => e.key === 'Escape' && cerrar();
    lb.addEventListener('click', cerrar);
    document.addEventListener('keydown', tecla);
    document.body.append(lb);
  }

  const imgs = p.imagenes || [];

  // ---- columna izquierda ----
  const portada = imgs[0]
    ? el('button', { class: 'marco', type: 'button', style: 'padding:0;display:block;width:100%;cursor:zoom-in', 'aria-label': 'Ampliar imagen', onclick: () => abrir(imgs[0], 'Imagen de ' + p.nombre) },
        el('img', { src: imgs[0], alt: 'Imagen de ' + p.nombre }))
    : null;
  const izqFoto = ventana('FOTO', portada, el('p', { class: 'sub', text: imgs.length > 1 ? 'Más fotos en la galería.' : '' }));
  izqFoto.append(Comun.pegatina(sprites[0], 'tr'));
  izqFoto.classList.add('o2');
  const datos = ventana('DATOS', filas(p.datos || []));
  datos.append(Comun.pegatina(sprites[1 % sprites.length], 'bl'));
  datos.classList.add('o4');

  // ---- canción (YouTube, se carga solo al pulsar play) ----
  let musica = null;
  const c = p.cancion;
  if (c && /^[\w-]{11}$/.test(c.youtube || '')) {
    const player = el('div', { class: 'player' });
    const btn = el('button', { class: 'player-btn', type: 'button', 'aria-label': 'Reproducir ' + c.titulo }, el('b', { text: '▶' }), el('span', { text: 'Reproducir' }));
    btn.addEventListener('click', () => {
      player.replaceChildren(el('iframe', {
        src: 'https://www.youtube-nocookie.com/embed/' + c.youtube + '?autoplay=1&rel=0&playsinline=1',
        title: c.titulo + ' — ' + c.artista,
        allow: 'autoplay; encrypted-media; picture-in-picture',
        allowfullscreen: '',
        referrerpolicy: 'strict-origin-when-cross-origin'
      }));
    });
    player.append(btn);
    musica = ventana('CANCIÓN', player,
      el('p', { class: 'cancion', text: '♪ ' + c.titulo + ' — ' + c.artista }),
      el('p', { class: 'creditos' }, 'Si no suena aquí, ',
        el('a', { href: 'https://www.youtube.com/watch?v=' + c.youtube, target: '_blank', rel: 'noopener noreferrer', text: 'ábrela en YouTube ↗' })));
    musica.classList.add('o6');
  }

  // ---- columna derecha ----
  const cabeza = ventana('PERSONAJE',
    el('h1', { class: 'nombre-grande', text: p.nombre }),
    el('p', { class: 'sub', text: p.resumen }),
    p.creador ? creditos(p.creador) : null,
    el('div', { class: 'tags' }, ...p.tags.map((t) => el('span', { class: 'tag', text: t }))));

  const desc = ventana('DESCRIPCIÓN',
    p.epigrafe ? el('blockquote', { class: 'epigrafe' },
      el('p', { class: 'frase', text: p.epigrafe.frase }),
      p.epigrafe.texto ? el('p', { text: p.epigrafe.texto }) : null) : null,
    ...(p.descripcion || []).map((t) => el('p', { text: t })),
    p.aviso ? el('div', { class: 'dash' }, el('p', { text: p.aviso })) : null);
  desc.append(Comun.pegatina(sprites[2 % sprites.length], 'tr'));
  desc.classList.add('o3');
  cabeza.classList.add('o1');

  const links = ventana('DISPONIBLE EN',
    el('p', { class: 'sub', text: 'Descarga o chatea con este personaje en:' }),
    el('div', { class: 'links' }, ...(p.links || []).map((l) => {
      const u = urlSegura(l.url);
      const pendiente = u === '#';
      return pendiente
        ? el('span', { class: 'btn3d grande off', title: 'Link pendiente', text: l.plataforma + ' (pronto)' })
        : el('a', { class: 'btn3d grande', href: u, target: '_blank', rel: 'noopener noreferrer', text: l.plataforma + ' ↗' });
    })));

  links.classList.add('o5');
  const col = [cabeza, desc, links];
  if (imgs.length) {
    const gal = ventana('GALERÍA', el('div', { class: 'galeria' }, ...imgs.map((src, i) =>
      el('button', { type: 'button', 'aria-label': 'Ampliar imagen ' + (i + 1), onclick: () => abrir(src, 'Imagen ' + (i + 1) + ' de ' + p.nombre) },
        el('img', { src, alt: 'Imagen ' + (i + 1) + ' de ' + p.nombre, loading: 'lazy' })))));
    gal.classList.add('o7');
    col.push(gal);
  }

  main.append(migas, el('div', { class: 'cols reordena' },
    el('div', { class: 'col' }, izqFoto, datos, musica),
    el('div', { class: 'col' }, ...col)));

  function creditos(cr) {
    const u = urlSegura(cr.url);
    return el('p', { class: 'creditos' }, 'Creado por ',
      u !== '#' ? el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', text: cr.nombre }) : cr.nombre);
  }

  function puertaAdultos() {
    try { if (sessionStorage.getItem('ok18') === '1') return; } catch (e) {}
    const page = $('#page');
    page.inert = true;
    const aceptar = el('button', { class: 'btn3d grande', type: 'button', text: 'Soy mayor de 18' });
    const salir = el('a', { class: 'btn3d grande sky', href: 'index.html', text: 'Salir' });
    const gate = el('div', { class: 'gate', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'gate-t' },
      ventana('CONTENIDO +18',
        el('p', { id: 'gate-t', text: 'Este personaje es NSFW y trata temas para adultos. Continúa solo si tienes 18 años o más.' }),
        el('div', { class: 'links' }, aceptar, salir)));
    aceptar.addEventListener('click', () => {
      try { sessionStorage.setItem('ok18', '1'); } catch (e) {}
      page.inert = false;
      gate.remove();
    });
    document.body.append(gate);
    aceptar.focus();
  }

  if ((p.tags || []).some((t) => norm(t) === 'nsfw')) puertaAdultos();
})();
