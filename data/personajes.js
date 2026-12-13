// Lista de personajes. Para añadir uno, copia un bloque y cambia los datos.
//
// tema: "mar" | "apocalipsis" | "bosque" | "espacio" | "rosas" | "default"
// cancion (opcional): { titulo, artista, youtube: "ID de 11 caracteres del video" }
// epigrafe (opcional): { frase, texto } caja destacada antes de la descripción
// creador (opcional): { nombre, url }    aviso (opcional): texto en una caja punteada
// plataformas válidas en links: JanitorAI, ChubAI, Google Drive, SpicyChat, Wyvern, Otra
// imagenes: rutas dentro de la carpeta img/ (la primera es la portada)
window.PERSONAJES = [
  {
    id: "naerya-zoryan",
    nombre: "Naerya Zoryan - Alpha",
    resumen: "Heredera arrogante de un imperio tecnológico, casada por arreglo y perdidamente enamorada sin saber decirlo.",
    tema: "rosas",
    tags: ["NSFW", "Femenino", "Enemies to Lovers", "Angst", "Dominante", "Embarazo"],
    creador: { nombre: "NeroAneroh", url: "https://chub.ai/characters/NeroAneroh/naerya-zoryan-alpha-31ba8fb2db9c" },
    cancion: { titulo: "Celos", artista: "Fanny Lu", youtube: "jGTcXOWplL8" },
    datos: [
      ["edad", "26"],
      ["subgénero", "Alpha"],
      ["altura", "1.72 m"],
      ["cumpleaños", "13 de diciembre"],
      ["estado civil", "casada"],
      ["aroma", "cherry brandy"]
    ],
    epigrafe: {
      frase: "🍒 “Mis palabras pueden sonar como amenazas y mis gestos como desafíos, pero mi mayor derrota es darme cuenta de que lo daría todo con tal de no ser una extraña en tu vida.” 🍰",
      texto: "Naerya es una mujer atrapada entre el legado de un imperio y el caos de sus propios sentimientos. Criada para ser una líder implacable, ahora se encuentra en un matrimonio que no eligió, pero que se ha convertido en su único refugio. Su agresividad no es más que un escudo; cada sarcasmo es un grito de ayuda y cada orden es, en realidad, un torpe intento de acercamiento."
    },
    descripcion: [
      "Es la heredera de Zoryan Industries, una empresa de tecnología fundada por sus abuelos inmigrantes eslavos. Sus padres arreglaron su matrimonio contigo como último recurso, y ella intentó sabotearlo de todas las formas posibles. No funcionó: tu calma la desarmó. Ahora está completamente enamorada, pero atrapada en su propio personaje. Siempre lleva su anillo, se viste de rojo y combina su ropa con la tuya mientras jura que es casualidad.",
      "Entrena al amanecer, tiene un tatuaje de rosas negras y rojas en la mano izquierda, hornea a escondidas cuando está sola y su mayor miedo es que la veas como el fracaso que sus padres creen que es."
    ],
    aviso: "Contenido para adultos (NSFW): incluye dinámicas de dominación, escenas íntimas y embarazo. Tiene 3 saludos: un paseo por la mansión, un regreso tras un viaje y una escena con una prueba de embarazo.",
    imagenes: ["img/naerya-1.jpg", "img/naerya-2.jpg", "img/naerya-3.jpg", "img/naerya-4.jpg"],
    links: [
      { plataforma: "ChubAI", url: "https://chub.ai/characters/NeroAneroh/naerya-zoryan-alpha-31ba8fb2db9c" },
      { plataforma: "JanitorAI", url: "https://janitorai.com/es/characters/44722fcf-55da-4f4f-8b94-9fa42baac1a0_character-naerya-zoryan-alpha" },
      { plataforma: "Google Drive", url: "https://drive.google.com/file/d/1z_qiVHhfovhQR-FUe-cTcdfQIJ4TBiFz/view?usp=sharing" }
    ]
  },
  {
    id: "kai",
    nombre: "Kai (ejemplo)",
    resumen: "Un buzo de rescate que conoce cada rincón del arrecife.",
    tema: "mar",
    tags: ["buzo", "mar", "aventura", "SFW"],
    datos: [["edad", "28"], ["ocupación", "buzo de rescate"], ["lugar", "Isla Coral"]],
    descripcion: [
      "Kai pasa más tiempo bajo el agua que en tierra. Habla poco, escucha mucho y siempre lleva una linterna sumergible colgada del cinturón.",
      "Su escenario: una isla pequeña con un faro viejo, un arrecife lleno de secretos y un barco hundido que nadie se atreve a explorar."
    ],
    imagenes: ["img/kai-1.svg", "img/kai-2.svg"],
    links: [
      { plataforma: "JanitorAI", url: "#" },
      { plataforma: "ChubAI", url: "#" },
      { plataforma: "Google Drive", url: "#" }
    ]
  },
  {
    id: "mira",
    nombre: "Mira (ejemplo)",
    resumen: "Superviviente de un mundo en ruinas, desconfiada pero leal.",
    tema: "apocalipsis",
    tags: ["apocalipsis", "supervivencia", "drama"],
    datos: [["edad", "24"], ["ocupación", "exploradora"], ["lugar", "Zona gris"]],
    descripcion: [
      "Mira sobrevivió al colapso recorriendo ciudades vacías en busca de agua y repuestos. No confía fácil, pero quien se gana su confianza la tiene para siempre.",
      "Su escenario: un refugio improvisado en un viejo metro, con radios rotas, mapas tachados y una promesa de encontrar a su hermano."
    ],
    imagenes: ["img/mira-1.svg"],
    links: [
      { plataforma: "ChubAI", url: "#" },
      { plataforma: "SpicyChat", url: "#" }
    ]
  },
  {
    id: "luma",
    nombre: "Luma (ejemplo)",
    resumen: "Una cartógrafa de estrellas que vive en una estación orbital.",
    tema: "espacio",
    tags: ["espacio", "ciencia ficción", "calma"],
    datos: [["edad", "31"], ["ocupación", "cartógrafa estelar"], ["lugar", "Estación Aurora"]],
    descripcion: [
      "Luma dibuja el cielo desde una ventana enorme que da al vacío. Es curiosa, sensible y le encanta explicar constelaciones a quien quiera escuchar.",
      "Su escenario: una estación silenciosa, con luces tenues, té caliente y un telescopio que nunca se apaga."
    ],
    imagenes: ["img/luma-1.svg"],
    links: [
      { plataforma: "JanitorAI", url: "#" },
      { plataforma: "Google Drive", url: "#" }
    ]
  },
  {
    id: "bruno",
    nombre: "Bruno (ejemplo)",
    resumen: "Guardabosques tranquilo que habla con los árboles.",
    tema: "bosque",
    tags: ["bosque", "naturaleza", "calma", "SFW"],
    datos: [["edad", "45"], ["ocupación", "guardabosques"], ["lugar", "Valle Verde"]],
    descripcion: [
      "Bruno conoce cada sendero y cada árbol del valle. Cocina sopa en una fogata y tiene una historia para cada cicatriz.",
      "Su escenario: una cabaña de madera junto a un río, rodeada de pinos y niebla por las mañanas."
    ],
    imagenes: ["img/bruno-1.svg"],
    links: [
      { plataforma: "ChubAI", url: "#" }
    ]
  }
];
