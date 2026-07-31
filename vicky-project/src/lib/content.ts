// ============================================================
// ARCHIVO DE CONTENIDO CENTRAL
// Aquí puedes modificar todo el texto de la página fácilmente
// ============================================================

export const SITE_CONFIG = {
  // Nombre completo (para metadata)
  fullName: "María Virginia Méndez Reyes",
  // Nombre como aparece en toda la página
  nickname: "Maria, (Vicky) (Cachetona) (Marroncita) mi niña 💜",
  // Tu nombre
  myName: "Dariel jeje", // ← CAMBIA ESTO
  // Título de la pestaña
  pageTitle: "Para mi cachetona 💜",
  pageDescription: "Una página hecha con amor, solo para ti.",
};

// ============================================================
// FECHA DE INICIO - La fecha en que llegó a tu vida
// Formato: "YYYY-MM-DD"
// ============================================================
export const START_DATE = "2026-06-08"; // ← CAMBIA ESTA FECHA

// ============================================================
// SECCIÓN HERO
// ============================================================
export const HERO_CONTENT = {
  title: "Ola te quiero.",
  subtitle: "Esta página es solamente para ti 💜",
  cta: "Comenzar",
};;



// ============================================================
// GALERÍA DE FOTOS
// Coloca tus imágenes en /public/images/
// y actualiza los nombres de archivo aquí
// ============================================================
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: "/images/foto-ella-1.jpg", // ← REEMPLAZA con foto de ella
    alt: "Vicky",
    caption: "Ola me gustas",
    category: "ella",
  },
  {
    id: 2,
    src: "/images/foto-ella-32.jpg", // ← REEMPLAZA con foto de ella
    alt: "Vicky siendo ella misma",
    caption: "Esta foto JAJAJA",
    category: "ella",
  },
  {
    id: 3,
    src: "/images/foto-yo-1.jpg", // ← REEMPLAZA con foto tuya
    alt: "Yo",
    caption: "Esta foto JAJAJA",
    category: "yo",
  },
  {
    id: 4,
    src: "/images/foto-juntos-11.jpg", // ← REEMPLAZA con foto juntos
    alt: "Nosotros",
    caption: "El gordo panzon de Bruno",
    category: "juntos",
  },
  {
    id: 5,
    src: "/images/foto-juntos-2.jpg", // ← REEMPLAZA con foto juntos
    alt: "Un recuerdo",
    caption: "4 ojos los dos XD",
    category: "juntos",
  },
  {
    id: 6,
    src: "/images/foto-ella-4.jpg", // ← REEMPLAZA con foto de ella
    alt: "Vicky",
    caption: "Del lol no se porque JAJAJA",
    category: "ella",
  },
];

// ============================================================
// CHAT - Conversación de WhatsApp
// "yo" = tus mensajes (derecha), "ella" = sus mensajes (izquierda)
// Reemplaza estos mensajes con fragmentos reales de su conversación
// ============================================================


// ============================================================
// CARTA
// Escribe aquí tu carta personal
// ============================================================
export const LETTER_CONTENT = {
  greeting: "Querida cachetona de Vicky,",

  // ↓ REEMPLAZA este contenido con tu carta real
  paragraphs: [
    "Bueno Vicky mi reina, hay personas que entran a tu vida sin avisar, sin pedir permiso, y de repente todo tiene un color diferente (todo esto era para decirte que eres marron, aun asi te quiero) muack.",

    "Ahora si ya, legalmente no se que ponerte asi que voy a escribir lo que pienso, no se en que momento tu y yo empezamos a tener tanta conexion, legalmente empece a querer muchisimo tu forma de ser, y las bromas que hacias, preguntale a henze, cuando tu dijiste algo de los negros la primera vez que jugamos, yo le pregunte a henze por ti y le dije, uy quien es ella JAJAJA y no se me gusto deah",

    "Luego de eso nos quedamos 1 vez en DC me escribiste por discord te envie un GIF y ahi murio, luego me enviaste una foto de tu trabajo que estabas ordenando y empezamos a hablar y pues luego me pediste el whats y asi",

    "Y bueno ya poniendome romantico, legalmente me gustas mucho me gustaria hacer las cosas bien contigo, llevamos mucho tiempo hablando siento que tenemos mucha quimica y me siento muy feliz cuando hablamos, de lo que hablamos y me gustas mucho .",

    "Para que la carta quede bien tuve que meter una linea extra y como no se que poner te voy a hacer leer todo este texto con el unico objetivo de quitarte segundos de tu tiempo, un saludo, pero legalmente te quiero y espero que te guste xd",

    "Te quiero mucho Vicky 💜",
  ],

  signature: "Copito <:v", // ← CAMBIA por tu nombre
  date: "Julio 7, 2026", // ← CAMBIA la fecha
};

// ============================================================
// RAZONES POR LAS QUE LA ADMIRAS
// Agrega o modifica las razones
// ============================================================
export const ADMIRE_REASONS = [
  {
    id: 1,
    emoji: "💜",
    title: "Amo cuando te ries y las bromas que haces",
    description:
      "",
  },
  {
    id: 2,
    emoji: "🌙",
    title: "Me encanta cuando hablamos de cosas de pareja de forma madura",
    description:
     "",
  },  {
    id: 4,
    emoji: "✨",
    title: "Tu sonrisa y personalidad aquel dia que prendiste camara casi muero con tu sonrisa la amo",
    description:
      "",
  },
  {
    id: 5,
    emoji: "❤️",
    title: "Lo mucho que te gustan los animales, es otra cosa que me encanta xd",
    description:
      "",
  },
  {
    id: 6,
    emoji: "🌟",
    title: "En general toda tu personalidad me gusta y amo como eres <:v",
    description:
      "",
  },
  // ← AGREGA MÁS RAZONES AQUÍ siguiendo el mismo formato
  // {
  //   id: 7,
  //   emoji: "🎵",
  //   title: "Tu gusto musical",
  //   description: "Descripción aquí.",
  // },
];

// ============================================================
// FRASES ROMÁNTICAS
// Modifica o agrega las frases que quieras mostrar
// ============================================================
export const ROMANTIC_PHRASES = [
  "",
];

// ============================================================
// CONTADOR
// ============================================================
export const COUNTER_CONFIG = {
  label: "Cantidad de meses y dias que llevamos hablando xd",
  sublabel: "Ola te quiero de nuevo",
};

// ============================================================
// MÚSICA
// Coloca tu archivo MP3 en /public/music/
// y actualiza el nombre aquí
// ============================================================
export const MUSIC_CONFIG = {
  src: "/music/nuestra-cancion.mp3", // ← REEMPLAZA con tu archivo MP3
  title: "00:00 (Primera que me dedicaste)",          // ← CAMBIA el título de la canción
  artist: "Artista",                  // ← CAMBIA el nombre del artista
};

// ============================================================
// LA GRAN PREGUNTA
// ============================================================
export const PROPOSAL_CONTENT = {
  preTitle: "Vicky...",
  title: "Pero bueno vicky ´pase lo que pase,\nquiero intentarlo contigo.",
  question: "¿Quieres ser mi novia?",
  yesButton: "Sí ❤️",
  noButton: "No :/",
  yesResponse: "Prometo hacerte muy feliz ❤️",
  yesSubResponse: "Este es solo el comienzo de algo bonito jeje",
};

// ============================================================
// NAVBAR
// ============================================================
export const NAV_LINKS = [
  { label: "Inicio", href: "#hero" },
  { label: "Galería", href: "#galeria" },
  { label: "Carta", href: "#carta" },
  { label: "La pregunta", href: "#propuesta" },
];
