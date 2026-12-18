/**
 * Contenido de las páginas de la raíz que se arman con bloques
 * (portada, servicios, publicaciones). Los mismos tipos de bloque de
 * content/institucional.js, más:
 *   posts          → últimos artículos del blog (limit)
 *   latestEpisodes → últimos episodios de Hablando con profes (limit)
 *
 * Las páginas con lógica propia (blog, serie, biblioteca, contacto,
 * privacidad y los enlaces antiguos post.html / episodio.html) se arman
 * en scripts/build-pages.js.
 *
 * Mismas reglas de contenido: solo hechos documentados.
 */
const CONFIG = require('../config');
const EPISODIOS = require('../episodios-data');
// Se cuenta solo lo publicado con número (el 0 es el tráiler de la serie).
const N_EPISODIOS = String(EPISODIOS.filter(e => e.numero > 0 && e.estado === 'publicado').length);

const IMG = '/imagenes/web/';
const SERVICE_ICONS = { users: 'users', wrench: 'ruler', brain: 'spark', layers: 'layers' };

module.exports = [
  // ================================================================
  // PORTADA
  // ================================================================
  {
    file: 'index.html',
    path: '/',
    fullTitle: 'Talleres STEM y consultoría educativa para colegios en Bogotá | Fundación PhyMaC',
    description: 'Robótica, astronomía y proyectos STEM por retos para colegios de Bogotá y la Sabana de Occidente, y consultoría educativa para equipos docentes.',
    image: IMG + 'robotica-mesa.jpg',
    identity: true,
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Fundación PhyMaC · Educación STEM',
        h1: 'Talleres STEM y consultoría educativa para colegios en [[Bogotá]]',
        // El lema de siempre de PhyMaC (se edita en config.js → content.hero.subtitle).
        tagline: CONFIG.content.hero.subtitle,
        lead: 'Tus estudiantes resuelven retos reales construyendo, midiendo y programando. Y tu equipo docente cuenta con acompañamiento para llevar la ciencia experimental al currículo.',
        chips: ['Robótica', 'Astronomía', 'Proyectos STEM', 'Formación docente'],
        img: IMG + 'robotica-ninas.jpg',
        alt: 'Dos estudiantes sonríen mientras sostienen sus montajes electrónicos',
        badge: { n: '16', t: 'Semanas de robótica PhyMaC para la Fundación CreSiendo (2026)' },
        primary: { t: 'Solicitar propuesta', h: '/solicitar-propuesta/' },
        secondary: { t: 'Ver programas', h: '/colegios/' }
      },
      {
        type: 'cards',
        cols: 2,
        eyebrow: 'Dos rutas',
        h2: 'Para tus estudiantes y para tu equipo docente',
        intro: 'Trabajamos con el colegio completo: los retos en el aula y el acompañamiento a quienes enseñan.',
        items: [
          { img: IMG + 'programacion-logro.jpg', alt: 'Dos estudiantes sonríen frente al portátil donde programaron una figura', tag: 'Estudiantes', h3: 'Programas para colegios', p: 'Talleres, cursos y proyectos de robótica, astronomía y ciencia por retos, de 1 a 32 sesiones.', href: '/colegios/', link: 'Ver programas' },
          { img: IMG + 'upn-astronomia.jpg', alt: 'Grupo de futuros docentes reunidos en un aula después de un taller de astronomía', tag: 'Docentes y directivos', h3: 'Consultoría educativa', p: 'Diseño curricular, formación docente y evaluación de iniciativas STEM, ajustados a cada institución.', href: '/consultoria-educativa/', link: 'Ver consultoría' }
        ]
      },
      {
        type: 'steps',
        bg: 'blue',
        id: 'metodo',
        eyebrow: 'Aprendizaje por retos',
        h2: 'Un ciclo de tres fases en cada reto',
        intro: CONFIG.content.metodo.description,
        items: [
          { h3: 'Lo que haré', p: 'El grupo define el reto, imagina posibles respuestas y traza el camino antes de construir.' },
          { h3: 'Lo que necesito', p: 'Identifica conocimientos, materiales y habilidades: investiga, pregunta y prepara.' },
          { h3: 'Lo que aplico', p: 'Construye, experimenta y ajusta un artefacto que resuelva el reto.' }
        ]
      },
      {
        type: 'stats',
        eyebrow: 'En 2026',
        h2: 'Lo que llevamos hecho',
        items: [
          ['16', 'Semanas de robótica PhyMaC para la Fundación CreSiendo'],
          ['60+', 'Futuros docentes en el taller de astronomía de la Universidad Pedagógica Nacional'],
          [N_EPISODIOS, 'Conversaciones con docentes en Hablando con profes'],
          [String(CONFIG.publicaciones.length), 'Libros de física del profesor Paco H. Talero L.']
        ]
      },
      {
        type: 'posts',
        bg: 'paper',
        limit: 3,
        eyebrow: 'Blog',
        h2: 'Lo último desde el laboratorio',
        intro: 'Crónicas de los talleres, reflexiones de método y materiales para el aula.',
        more: { t: 'Ver todos los artículos', h: '/blog.html' }
      },
      {
        type: 'latestEpisodes',
        limit: 3,
        eyebrow: 'Hablando con profes',
        h2: 'La serie en video con docentes',
        intro: 'Conversaciones francas sobre lo que de verdad pasa en el aula. Muchas traen una guía descargable.',
        more: { t: 'Ver la serie completa', h: '/profes.html' }
      },
      {
        type: 'cta',
        h2: 'Llevemos un reto a tu institución',
        p: 'Cuéntanos los grados, el número de estudiantes y la época del año. Te respondemos con una primera propuesta.',
        primary: { t: 'Solicitar propuesta', h: '/solicitar-propuesta/' },
        secondary: { t: 'Agendar una reunión', h: '/contacto.html' }
      }
    ]
  },

  // ================================================================
  // SERVICIOS
  // ================================================================
  {
    file: 'servicios.html',
    path: '/servicios.html',
    title: 'Servicios',
    description: 'Talleres para estudiantes, capacitación docente, programas para adultos mayores y consultoría educativa con aprendizaje por retos.',
    crumbs: [['Servicios', '/servicios.html']],
    blocks: [
      {
        type: 'hero-simple',
        eyebrow: 'Servicios',
        h1: '¿Qué hacemos?',
        lead: 'Programas prácticos para estudiantes, docentes e instituciones que quieren enseñar ciencia y tecnología a partir de retos reales.',
        primary: { t: 'Solicitar propuesta', h: '/solicitar-propuesta/' }
      },
      {
        type: 'cards',
        cols: 4,
        eyebrow: 'Programas',
        h2: 'Cuatro formas de trabajar con nosotros',
        intro: 'Todos parten del mismo enfoque: retos que el grupo resuelve con las manos y con preguntas.',
        items: CONFIG.servicios.map(s => ({ icon: SERVICE_ICONS[s.icon] || 'spark', h3: s.title.charAt(0) + s.title.slice(1).toLowerCase(), p: s.description, href: s.href, link: s.href === '/contacto.html' ? 'Conversemos' : 'Ver detalles' }))
      },
      {
        type: 'cta',
        h2: '¿Listo para llevar la ciencia al aula?',
        p: 'Cuéntanos qué necesitas y te ayudamos a escoger el formato. La primera conversación no tiene costo.',
        primary: { t: 'Solicitar propuesta', h: '/solicitar-propuesta/' },
        secondary: { t: 'Contáctanos', h: '/contacto.html' }
      }
    ]
  },

  // ================================================================
  // PUBLICACIONES
  // ================================================================
  {
    file: 'publicaciones.html',
    path: '/publicaciones.html',
    title: 'Publicaciones',
    description: 'Libros del profesor Paco H. Talero L. publicados por la Fundación PhyMaC: La alegoría del mono y El infinito físico de Zenón.',
    crumbs: [['Publicaciones', '/publicaciones.html']],
    image: IMG + 'libro-ElMonoCH.jpg',
    blocks: [
      {
        type: 'hero-simple',
        eyebrow: 'Publicaciones',
        h1: 'Libros para pensar la física',
        lead: CONFIG.content.publicaciones.description
      },
      ...CONFIG.publicaciones.map((b, i) => ({
        type: 'split',
        bg: i % 2 ? 'paper' : undefined,
        flip: i % 2 === 1,
        contain: true,
        img: IMG + 'libro-' + b.image.replace(/^.*\//, '').replace(/\.png$/, '.jpg'),
        alt: 'Portada del libro ' + b.title,
        eyebrow: b.author,
        h2: b.fullTitle,
        p: [b.description],
        link: { t: 'Consultar disponibilidad', h: 'WHATSAPP' }
      })),
      {
        type: 'cta',
        h2: '¿Te interesan nuestros libros?',
        p: 'Escríbenos para conocer la disponibilidad o para invitar al autor a tu institución.',
        primary: { t: 'Consultar disponibilidad', h: 'WHATSAPP' },
        secondary: { t: 'Ir a contacto', h: '/contacto.html' }
      }
    ]
  }
];
