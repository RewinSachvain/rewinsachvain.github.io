# Mi web de personajes

Web estática (HTML + CSS + JS), lista para GitHub Pages. No necesita instalar nada.

## Archivos que se editan
- `data/personajes.js` — la lista de personajes (nombre, tema, tags, descripción, links, imágenes).
- `data/sitio.js` — tu nombre, bio, novedades y "actualmente".
- `img/` — las imágenes (las actuales son de ejemplo).

## Temas de decoración
`mar`, `apocalipsis`, `bosque`, `espacio` y `default`. Se eligen con `tema:` en cada personaje.
Para crear uno nuevo: bloque en `css/temas.css` + entrada en `js/temas.js`.

## Publicar en GitHub Pages
Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)`.
