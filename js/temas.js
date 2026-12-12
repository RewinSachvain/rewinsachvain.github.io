// Sprites decorativos (SVG simples) y definición de cada tema.
(function () {
  const K = '#111', Y = '#ffd60a', S = '#8fd3ff', W = '#fff';
  const st = `stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  const wrap = (inner) => `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

  const SPRITES = {
    star: wrap(`<path d="M24 4 L29 19 L44 24 L29 29 L24 44 L19 29 L4 24 L19 19Z" fill="${Y}" ${st}/>`),
    diamond: wrap(`<path d="M24 4 L42 24 L24 44 L6 24Z" fill="${S}" ${st}/><path d="M24 4 V44 M6 24 H42" fill="none" ${st}/>`),
    smile: wrap(`<circle cx="24" cy="24" r="19" fill="${Y}" ${st}/><circle cx="17" cy="20" r="2.5" fill="${K}"/><circle cx="31" cy="20" r="2.5" fill="${K}"/><path d="M15 29 Q24 38 33 29" fill="none" ${st}/>`),
    fish: wrap(`<path d="M5 24 Q20 6 36 24 Q20 42 5 24Z" fill="${Y}" ${st}/><path d="M36 24 L45 14 V34Z" fill="${S}" ${st}/><circle cx="14" cy="21" r="2.3" fill="${K}"/><path d="M22 14 Q26 24 22 34" fill="none" ${st}/>`),
    shell: wrap(`<path d="M24 42 L5 17 Q24 -1 43 17Z" fill="${S}" ${st}/><path d="M24 42 V8 M24 42 L12 12 M24 42 L36 12" fill="none" ${st}/>`),
    bubble: wrap(`<circle cx="20" cy="28" r="14" fill="${W}" ${st}/><circle cx="36" cy="12" r="6" fill="${W}" ${st}/><path d="M13 24 Q15 19 20 18" fill="none" ${st}/>`),
    warn: wrap(`<path d="M24 5 L45 41 H3Z" fill="${Y}" ${st}/><path d="M24 18 V29" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="35" r="2.6" fill="${K}"/>`),
    crack: wrap(`<path d="M6 6 L20 18 L14 24 L28 32 L22 38 L40 44" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 18 L36 12" fill="none" ${st}/>`),
    cloud: wrap(`<path d="M12 36 Q2 36 4 27 Q6 19 15 20 Q17 9 29 11 Q39 12 38 22 Q46 24 44 31 Q42 37 34 36Z" fill="${W}" ${st}/><path d="M16 41 L14 46 M24 41 L22 46 M32 41 L30 46" fill="none" ${st}/>`),
    pine: wrap(`<path d="M24 4 L36 22 H29 L40 36 H8 L19 22 H12Z" fill="${S}" ${st}/><rect x="21" y="36" width="6" height="9" fill="${Y}" ${st}/>`),
    leaf: wrap(`<path d="M8 40 Q6 12 38 8 Q42 38 8 40Z" fill="${Y}" ${st}/><path d="M8 40 L30 18" fill="none" ${st}/>`),
    mushroom: wrap(`<path d="M6 26 Q6 6 24 6 Q42 6 42 26Z" fill="${W}" ${st}/><rect x="17" y="26" width="14" height="16" fill="${Y}" ${st}/><circle cx="16" cy="17" r="3" fill="${S}" stroke="${K}" stroke-width="2"/><circle cx="30" cy="14" r="3" fill="${S}" stroke="${K}" stroke-width="2"/>`),
    planet: wrap(`<circle cx="24" cy="24" r="12" fill="${S}" ${st}/><ellipse cx="24" cy="24" rx="21" ry="6" fill="none" ${st} transform="rotate(-20 24 24)"/>`)
  };

  const TEMAS = {
    default:     { nombre: 'clásico',     glifos: '★ ✦ ★ ✦ ★ ✦', sprites: ['star', 'diamond', 'smile'] },
    mar:         { nombre: 'mar',         glifos: '~ ≈ ~ ≈ ○ ◦ ≈ ~', sprites: ['fish', 'shell', 'bubble'] },
    apocalipsis: { nombre: 'apocalipsis', glifos: '⚠ ✕ ⚠ ✕ ▲ ✕', sprites: ['warn', 'crack', 'cloud'] },
    bosque:      { nombre: 'bosque',      glifos: '▲ ♣ ▲ ♣ ❀ ▲', sprites: ['pine', 'leaf', 'mushroom'] },
    espacio:     { nombre: 'espacio',     glifos: '✦ · ✧ · ✦ · ✧', sprites: ['star', 'planet', 'star'] }
  };

  window.TEMAS = TEMAS;
  window.SPRITES = SPRITES;
})();
