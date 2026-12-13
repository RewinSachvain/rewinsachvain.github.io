// Utilidades y estructura común (cabecera, barra, cinta, decoración).
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v; // solo para SVG propios, nunca para datos del usuario
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
    return n;
  };

  // minúsculas y sin tildes, para que "ocean" encuentre "océano"
  const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // solo permite http(s) y rutas relativas en los links
  const urlSegura = (u) => (/^(https?:\/\/|#|\.?\/?[\w\-./]+$)/i.test(u || '') && !/^javascript:/i.test(u) ? u : '#');

  function ventana(titulo, ...contenido) {
    return el('section', { class: 'win' },
      el('div', { class: 'win-t' }, el('span', { text: '◈ ' + titulo }), el('span', { text: '_ ▢ ✕', 'aria-hidden': 'true' })),
      el('div', { class: 'win-b' }, ...contenido));
  }

  function filas(pares) {
    return el('ul', { class: 'filas' }, ...pares.map(([a, b]) => el('li', {}, el('span', { text: a }), el('span', { text: b }))));
  }

  function pegatina(nombre, pos) {
    return el('div', { class: 'sticker ' + pos, html: window.SPRITES[nombre] || '' });
  }

  // modo oscuro (por defecto) / claro, recordado en este navegador
  function botonModo() {
    const root = document.documentElement;
    const b = el('button', { class: 'btn3d btn-modo', type: 'button' });
    const pintar = () => {
      const claro = root.dataset.modo === 'claro';
      b.textContent = claro ? '☾ oscuro' : '☀ claro';
      b.setAttribute('aria-label', claro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
    };
    b.addEventListener('click', () => {
      const claro = root.dataset.modo !== 'claro';
      if (claro) root.dataset.modo = 'claro'; else delete root.dataset.modo;
      try { localStorage.setItem('modo', claro ? 'claro' : 'oscuro'); } catch (e) {}
      pintar();
    });
    pintar();
    return b;
  }

  function iniciar(temaId) {
    const tema = window.TEMAS[temaId] ? temaId : 'default';
    const def = window.TEMAS[tema];
    document.body.dataset.tema = tema;
    const page = $('#page');
    const S = window.SITIO;

    const fecha = el('span', { class: 'chip claro' });
    const tick = () => {
      const d = new Date();
      fecha.textContent = d.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }) +
        ' • ' + d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
    };
    tick(); setInterval(tick, 30000);

    const cinta = el('div', { class: 'cinta', 'aria-hidden': 'true' },
      el('div', { class: 'cinta-in', text: (def.glifos + '   ').repeat(24) }));

    const cabecera = [
      el('header', { class: 'top' },
        el('a', { class: 'chip', href: 'index.html', text: S.nombre }),
        fecha,
        el('span', { class: 'chip claro', text: 'tema: ' + def.nombre })),
      el('div', { class: 'bar' },
        el('div', { class: 'urlbar' }, el('span', { text: '⌂ ' + S.url }), el('span', { text: '★', 'aria-hidden': 'true' })),
        el('nav', { class: 'nav', 'aria-label': 'principal' },
          ...S.nav.map((n, i) => el('a', { class: 'btn3d' + (i % 2 ? ' sky' : ''), href: n.href, text: n.texto })),
          botonModo())),
      cinta
    ];
    page.prepend(...cabecera);

    // sprites flotantes a los lados (pantallas anchas)
    ['izq', 'der'].forEach((lado, li) => {
      const col = el('div', { class: 'lateral ' + lado, 'aria-hidden': 'true' });
      for (let i = 0; i < 5; i++) {
        const nombre = def.sprites[(i + li) % def.sprites.length];
        const s = el('div', { html: window.SPRITES[nombre] }).firstChild;
        s.style.top = `calc(${12 + i * 18}% + ${li * 40}px)`;
        s.style[lado === 'izq' ? 'left' : 'right'] = (i % 2 ? 8 : 0) + 'px';
        col.append(s);
      }
      document.body.append(col);
    });

    return def;
  }

  window.Comun = { $, el, norm, urlSegura, ventana, filas, pegatina, iniciar };
})();
