/**
 * Contenido de las páginas institucionales (colegios, consultoría,
 * experiencias, metodología, recursos, nosotros y solicitud de propuesta).
 *
 * scripts/build-institutional.js convierte cada página en HTML estático.
 * Cada página es una lista de bloques; el tipo de bloque decide el diseño:
 *   hero · cards · steps · formats · split · cases · stats · gallery ·
 *   episodes · faq · cta
 *
 * Reglas de contenido (plan digital 2027):
 *   - Solo hechos documentados en el blog, los episodios o las publicaciones.
 *   - Formatos y duraciones son la oferta propuesta: validarlos con la dirección.
 *   - Nada de testimonios, cifras de impacto ni certificaciones sin evidencia.
 *
 * En los textos, [[palabra]] se resalta en azul dentro del h1.
 */

const IMG = '/imagenes/web/';

const PROPUESTA = (servicio) => ({ t: 'Solicitar propuesta', h: `/solicitar-propuesta/?servicio=${servicio}` });

const CTA_COLEGIOS = {
  type: 'cta',
  h2: 'Llevemos un reto a tu colegio',
  p: 'Cuéntanos los grados, el número de estudiantes y la época del año. Te respondemos en dos días hábiles con una primera propuesta de formato y alcance.',
  primary: PROPUESTA('colegios'),
  secondary: { t: 'Ver experiencias', h: '/experiencias/' }
};

const CTA_CONSULTORIA = {
  type: 'cta',
  h2: 'Agenda una reunión de diagnóstico',
  p: 'Una conversación de 30 minutos con la dirección académica para entender qué quieren mejorar y si somos el equipo indicado para ayudar.',
  primary: { t: 'Agendar reunión', h: '/solicitar-propuesta/?servicio=consultoria-educativa' },
  secondary: { t: 'Ver la serie con docentes', h: '/profes.html' }
};

const FORMATOS = {
  type: 'formats',
  id: 'formatos',
  bg: 'paper',
  eyebrow: 'Formatos',
  h2: 'Tres formatos según el tiempo del colegio',
  intro: 'Empezar con un taller piloto permite conocer al grupo antes de comprometer un semestre. La duración final se acuerda en la propuesta.',
  items: [
    { count: '1–2', unit: 'sesiones', h3: 'Taller piloto', p: 'Un reto completo en una jornada: pregunta, construcción, prueba y cierre.', list: ['Reto y actividad guiada', 'Artefacto o registro de observación', 'Conversación de cierre con el grupo'] },
    { count: '8–12', unit: 'sesiones', h3: 'Curso', p: 'Una secuencia de retos que avanza en dificultad durante un periodo académico.', list: ['Secuencia y objetivos por sesión', 'Materiales y proyectos', 'Rúbrica para valorar el proceso'], featured: true },
    { count: '16–32', unit: 'sesiones', h3: 'Proyecto', p: 'Un grupo estable que trabaja todo el semestre o el año en un reto propio.', list: ['Trayectoria y seguimiento', 'Portafolio de cada equipo', 'Muestra final abierta a la comunidad'] }
  ]
};

const PROCESO_COLEGIOS = {
  type: 'steps',
  id: 'proceso',
  eyebrow: '¿Cómo trabajamos?',
  h2: 'De la primera conversación a la muestra final',
  intro: 'El colegio sabe desde el principio qué se hará, quién lo hace y cómo se va a documentar.',
  items: [
    { h3: 'Conversación', p: 'Grados, número de estudiantes, horarios, espacios y lo que el colegio quiere lograr.' },
    { h3: 'Propuesta', p: 'Formato, retos, materiales, responsabilidades de cada parte y forma de documentar.' },
    { h3: 'Implementación', p: 'Facilitamos las sesiones con el docente del colegio y ajustamos según el grupo.' },
    { h3: 'Cierre', p: 'Muestra de los artefactos, registro de lo observado y recomendaciones para seguir.' }
  ]
};

module.exports = [
  // ================================================================
  // COLEGIOS
  // ================================================================
  {
    path: '/colegios/',
    title: 'Programas STEM para colegios en Bogotá',
    description: 'Talleres, cursos y proyectos de robótica, astronomía y ciencia por retos para colegios de Bogotá y la Sabana de Occidente. Formatos de 1 a 32 sesiones.',
    crumbs: [['Programas para colegios', '/colegios/']],
    image: IMG + 'robotica-mesa.jpg',
    service: { name: 'Programas STEM para colegios', type: 'Programa educativo' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Programas para colegios',
        h1: 'Talleres y proyectos [[STEM]] para colegios',
        lead: 'Tus estudiantes construyen un cohete, programan un robot o miden una sombra para responder una pregunta de ciencia. Diseñamos cada programa con el colegio: grados, duración, espacios y materiales.',
        chips: ['Robótica', 'Astronomía', 'Proyectos STEM', 'Bogotá y Sabana de Occidente'],
        img: IMG + 'programacion-celebracion.jpg',
        alt: 'Dos estudiantes celebran en el taller de programación mientras un facilitador acompaña al grupo',
        badge: { n: '16', t: 'Semanas de robótica PhyMaC para la Fundación CreSiendo (2026)' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Ver los formatos', h: '#formatos' }
      },
      {
        type: 'cards',
        id: 'lineas',
        eyebrow: 'Líneas de trabajo',
        h2: 'Tres puertas de entrada a la ciencia',
        intro: 'Cada línea parte de una pregunta que el grupo puede investigar con las manos. Se pueden combinar dentro de un mismo proyecto.',
        items: [
          { img: IMG + 'robotica-ninas.jpg', alt: 'Dos estudiantes sonríen mientras sostienen sus montajes electrónicos', tag: 'Robótica', h3: 'Robótica educativa', p: 'Instrucciones, sensores y motores para entender cómo se mueve una máquina y por qué falla.', href: '/colegios/robotica/', link: 'Conocer robótica' },
          { img: IMG + 'upn-astronomia.jpg', alt: 'Grupo de futuros docentes reunidos en un aula después de un taller de astronomía', tag: 'Astronomía', h3: 'Astronomía escolar', p: 'Sombras, el paso cenital y el movimiento del Sol: el cielo como laboratorio a plena luz del día.', href: '/colegios/astronomia/', link: 'Conocer astronomía' },
          { img: IMG + 'robotica-facilitadora.jpg', alt: 'Una facilitadora acompaña a un equipo que prueba su carro robot sobre la cuadrícula', tag: 'Proyectos', h3: 'Proyectos STEM', p: 'Un grupo estable que trabaja un semestre o un año en un reto propio y lo muestra al final.', href: '/colegios/proyectos-stem/', link: 'Conocer proyectos' }
        ]
      },
      FORMATOS,
      PROCESO_COLEGIOS,
      {
        type: 'split',
        bg: 'paper',
        eyebrow: 'Responsabilidades',
        h2: 'Lo que pone cada parte',
        p: ['Un reto funciona cuando el colegio y el equipo facilitador saben qué le toca a cada uno. Lo dejamos por escrito en la propuesta.'],
        columns: [
          { h3: 'PhyMaC', list: ['Diseño de los retos y las sesiones', 'Facilitación en el aula', 'Guías para el docente acompañante', 'Registro fotográfico y de observación', 'Informe de cierre'] },
          { h3: 'El colegio', list: ['Un espacio con mesas y conexión eléctrica', 'Un docente que acompaña las sesiones', 'Horarios fijos para el grupo', 'Autorizaciones de familias para fotografías', 'Materiales o kits, según se acuerde'] }
        ],
        img: IMG + 'robotica-docente.jpg',
        alt: 'Un facilitador revisa con un estudiante las piezas de un robot sobre la mesa'
      },
      {
        type: 'cases',
        eyebrow: 'Experiencias',
        h2: 'Lo que ya hicimos con niños y jóvenes',
        items: [
          { img: IMG + 'cresiendo-cierre.jpg', alt: 'Participantes del taller muestran sus carros robot en el cierre', tag: 'Robótica · 16 semanas', h3: 'Pensamiento computacional y robótica para la Fundación CreSiendo', p: 'Niños, niñas y adolescentes construyeron y programaron carros robot, y se preguntaron qué instrucciones sigue una máquina y qué física interviene en su movimiento.', facts: [['Para', 'Fundación CreSiendo'], ['Diseñado y dictado por', 'PhyMaC'], ['Duración', '16 semanas, 2026']], post: '16-semanas', link: 'Leer la experiencia' },
          { img: IMG + 'rosal-cohetes.jpg', alt: 'Niños prueban cohetes impulsados por globos en un espacio al aire libre', tag: 'Física · 1 jornada', h3: 'Cohetes de aire en la vereda El Rosal', p: 'Con globos, pitillos y cinta, el grupo comprobó la tercera ley de Newton. Dos jóvenes de 15 años guiaron a los más pequeños.', facts: [['Edades', '8 a 15 años'], ['Formato', 'Taller piloto']], post: 'accion-reaccion', link: 'Leer la experiencia' }
        ]
      },
      {
        type: 'faq',
        h2: 'Preguntas de los colegios',
        items: [
          ['¿Para qué grados son los programas?', 'Hemos trabajado con niños desde los 8 años, con adolescentes y con estudiantes universitarios. Ajustamos el reto y el lenguaje a cada grupo; en la conversación inicial definimos los grados.'],
          ['¿Necesitamos comprar kits de robótica?', 'No necesariamente. Podemos trabajar con materiales sencillos o con los kits que ya tenga el colegio. Si hacen falta equipos, la propuesta incluye la lista y las opciones.'],
          ['¿Las sesiones son dentro de la jornada o extracurriculares?', 'Las dos opciones funcionan. Un proyecto suele ser extracurricular; un curso puede integrarse a una asignatura de ciencias o tecnología.'],
          ['¿Dónde trabajan?', 'Trabajamos de forma presencial en Bogotá y la Sabana de Occidente (Mosquera, Funza, Madrid). Para otras ciudades, escríbenos y revisamos la logística.'],
          ['¿Cómo sabemos qué aprendieron los estudiantes?', 'Cada formato incluye una forma de documentar: registros de observación, portafolio o rúbrica. Distinguimos entre participación, satisfacción y aprendizaje en el informe de cierre.']
        ]
      },
      CTA_COLEGIOS
    ]
  },

  // ---------------------------------------------------------------- ROBÓTICA
  {
    path: '/colegios/robotica/',
    title: 'Talleres de robótica educativa para colegios',
    description: 'Talleres, cursos y proyectos de robótica educativa y pensamiento computacional para colegios en Bogotá. Construir, programar y entender por qué se mueve un robot.',
    crumbs: [['Programas para colegios', '/colegios/'], ['Robótica educativa', '/colegios/robotica/']],
    image: IMG + 'robotica-ninas.jpg',
    service: { name: 'Talleres de robótica educativa', type: 'Taller educativo' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Robótica educativa',
        h1: 'Talleres de [[robótica]] para colegios',
        lead: 'Más que ensamblar un robot: entender qué instrucciones sigue, qué lo hace moverse y cómo se corrige cuando falla. Pensamiento computacional que no depende de la herramienta de moda.',
        chips: ['Desde 8 años', 'Kits del colegio o materiales sencillos', 'Taller, curso o proyecto'],
        img: IMG + 'robotica-ninas.jpg',
        alt: 'Dos estudiantes sonríen mientras sostienen sus montajes electrónicos',
        badge: { n: '16', t: 'Semanas de robótica PhyMaC para la Fundación CreSiendo' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Ver la experiencia', h: '#experiencia' }
      },
      {
        type: 'cards',
        eyebrow: '¿Qué se aprende?',
        h2: 'Cuatro habilidades que se quedan',
        intro: 'La programación cambia cada año. Descomponer un problema, reconocer patrones y probar una solución siguen siendo la base.',
        cols: 4,
        items: [
          { icon: 'puzzle', h3: 'Descomponer problemas', p: 'Dividir un reto grande en pasos que el robot puede ejecutar uno por uno.' },
          { icon: 'code', h3: 'Escribir instrucciones', p: 'Secuencias, repeticiones y condiciones, primero en papel y luego en código.' },
          { icon: 'bolt', h3: 'Entender los componentes', p: 'Motores, sensores y baterías: qué hace cada pieza y cómo se conectan.' },
          { icon: 'target', h3: 'Probar y corregir', p: 'El robot no gira donde debía. ¿Por qué? Medir, ajustar y volver a intentar.' }
        ]
      },
      {
        type: 'steps',
        bg: 'blue',
        eyebrow: 'Una sesión',
        h2: 'Así se ve una sesión de robótica',
        n: 5,
        items: [
          { h3: 'La pregunta', p: '¿Cómo hacemos que el carro llegue a la meta sin salirse del camino?' },
          { h3: 'El plan', p: 'Cada equipo dibuja la ruta y escribe las instrucciones.' },
          { h3: 'El montaje', p: 'Se conectan motores y sensores, y se carga el programa.' },
          { h3: 'La prueba', p: 'El robot recorre la cuadrícula. Casi nunca sale bien la primera vez.' },
          { h3: 'La conversación', p: 'Qué falló, qué cambiamos y qué física explica el movimiento.' }
        ]
      },
      {
        type: 'gallery',
        id: 'experiencia',
        eyebrow: 'Experiencia',
        h2: '16 semanas de robótica PhyMaC para la Fundación CreSiendo',
        intro: 'En 2026 acompañamos durante 16 semanas a niños, niñas y adolescentes de la Fundación CreSiendo. Construyeron carros robot, los programaron y se preguntaron qué principios físicos y lógicos los hacen funcionar.',
        imgs: [
          { src: IMG + 'cuadricula-robot.jpg', alt: 'Dos estudiantes trazan en una cuadrícula el recorrido de su robot', cls: 'big' },
          { src: IMG + 'robots-fila.jpg', alt: 'Fila de carros robot terminados junto a un portátil', cls: 'tall' },
          { src: IMG + 'kits-electronica.jpg', alt: 'Kits de electrónica organizados por equipo, listos para la sesión' },
          { src: IMG + 'robotica-carro.jpg', alt: 'Una facilitadora muestra un carro robot a un grupo de niños' },
          { src: IMG + 'cresiendo-cierre.jpg', alt: 'Participantes y facilitadores en el cierre del taller', cls: 'wide' }
        ],
        post: '16-semanas',
        link: 'Leer la experiencia completa'
      },
      FORMATOS,
      {
        type: 'episodes',
        eyebrow: 'Hablando con profes',
        h2: 'Docentes que enseñan con robots',
        intro: 'Conversaciones de nuestra serie con profesores que llevan la robótica y el pensamiento computacional al aula.',
        slugs: ['ep-03-stem-robotica', 'ep-04-ai-estudiantes-piense', 'ep-01-juego-estategia-cudris']
      },
      {
        type: 'faq',
        h2: 'Preguntas sobre robótica',
        items: [
          ['¿Qué kits usan?', 'Trabajamos con carros robot de bajo costo basados en placas programables, y también con los kits que ya tenga el colegio. La propuesta indica qué equipo se necesita por equipo de estudiantes.'],
          ['¿Hace falta saber programar?', 'No. Empezamos con instrucciones en papel y bloques visuales. Los grupos con experiencia avanzan a código escrito.'],
          ['¿Cuántos estudiantes por grupo?', 'Depende del espacio y de los equipos disponibles. Trabajamos en equipos pequeños para que todos manipulen el robot; el número exacto se acuerda en la propuesta.'],
          ['¿Qué pasa con la inteligencia artificial?', 'Hablamos de ella en el aula. Nuestra apuesta es que entender cómo se descompone un problema sigue siendo necesario aunque una IA escriba el código.']
        ]
      },
      CTA_COLEGIOS
    ]
  },

  // ---------------------------------------------------------------- ASTRONOMÍA
  {
    path: '/colegios/astronomia/',
    title: 'Talleres de astronomía escolar para colegios',
    description: 'Talleres, clubes y proyectos de astronomía escolar en Bogotá: sombras, paso cenital y movimiento del Sol con protocolos de observación segura.',
    crumbs: [['Programas para colegios', '/colegios/'], ['Astronomía escolar', '/colegios/astronomia/']],
    image: IMG + 'upn-astronomia.jpg',
    service: { name: 'Talleres de astronomía escolar', type: 'Taller educativo' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Astronomía escolar',
        h1: 'Talleres de [[astronomía]] para colegios',
        lead: 'El cielo se puede estudiar a plena luz del día. Con una sombra, un palo y un reloj, los estudiantes descubren el paso cenital, el movimiento aparente del Sol y por qué Bogotá vive dos días al año sin sombras.',
        chips: ['Astronomía diurna', 'Observación segura', 'Taller, club o proyecto'],
        img: IMG + 'upn-astronomia.jpg',
        alt: 'Grupo de más de 60 futuros docentes después del taller de astronomía en la Universidad Pedagógica Nacional',
        badge: { n: '60+', t: 'Futuros docentes en el taller de la Universidad Pedagógica Nacional' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Ver la experiencia', h: '#experiencia' }
      },
      {
        type: 'cards',
        eyebrow: 'Retos',
        h2: 'Preguntas que el grupo responde observando',
        intro: 'Cada reto se puede hacer en el patio del colegio. Ninguno requiere telescopio para empezar.',
        items: [
          { icon: 'sun', h3: 'La sombra que desaparece', p: 'Dos veces al año, al mediodía, el Sol queda justo encima de Bogotá. Lo predecimos y lo medimos.' },
          { icon: 'compass', h3: 'El reloj de sombra', p: 'Seguir la sombra de un gnomon durante el día para encontrar el norte y el mediodía solar.' },
          { icon: 'moon', h3: '¿La Luna rota o no?', p: 'Un modelo con el propio cuerpo para entender por qué siempre vemos la misma cara de la Luna.' },
          { icon: 'globe', h3: 'El Sol que no se oculta', p: 'Por qué en los polos hay sol de medianoche, explicado con una lámpara y un globo terráqueo.' },
          { icon: 'ruler', h3: 'Medir la Tierra', p: 'Repetir el experimento de Eratóstenes comparando sombras con otro colegio.' },
          { icon: 'star', h3: 'Mapa del cielo nocturno', p: 'Para clubes y proyectos: reconocer constelaciones y planear una noche de observación.' }
        ]
      },
      {
        type: 'split',
        bg: 'paper',
        eyebrow: 'Seguridad',
        h2: 'Protocolo de observación segura',
        p: ['Observar el Sol sin protección causa daños permanentes en los ojos. Todas nuestras actividades siguen un protocolo que se comparte con el colegio antes de empezar.'],
        list: ['<strong>Nunca se mira el Sol directamente</strong>, ni con gafas de sol comunes ni a través de un celular.', '<strong>Observación indirecta</strong>: proyección sobre papel, sombras y cámaras estenopeicas.', '<strong>Filtros certificados</strong> solo cuando la actividad los requiera y bajo supervisión del facilitador.', '<strong>Un adulto responsable</strong> por cada grupo pequeño durante las observaciones al aire libre.'],
        img: IMG + 'taller-aire-libre.jpg',
        alt: 'Niños y un monitor trabajan en una mesa durante una actividad al aire libre'
      },
      {
        type: 'cases',
        id: 'experiencia',
        eyebrow: 'Experiencia',
        h2: 'Astronomía de día con futuros docentes',
        items: [
          { img: IMG + 'upn-astronomia.jpg', alt: 'Asistentes al taller de astronomía en un salón de la Universidad Pedagógica Nacional', tag: 'Universidad · 1 jornada', h3: '«La sombra que desaparece y el Sol que no se oculta»', p: 'El 27 de marzo de 2026, por invitación de la profesora Nidia Lugo, trabajamos con estudiantes de licenciatura de áreas no científicas. Días después, el 2 de abril, Bogotá vivió el paso cenital del Sol.', facts: [['Lugar', 'Universidad Pedagógica Nacional'], ['Participantes', 'Más de 60 futuros docentes']], post: 'sol-te-sorprend', link: 'Leer la experiencia' }
        ]
      },
      {
        type: 'episodes',
        eyebrow: 'Hablando con profes',
        h2: 'Del planetario al aula',
        intro: 'José Efraín Guataquira, licenciado en Física, cuenta cómo lleva la astronomía a sus clases.',
        slugs: ['ep-08-ensenar-astronomia-planetario-aula', 'ep-02-evaluar-puede-ser-crear', 'ep-07-poder-contradiccion-aula']
      },
      FORMATOS,
      CTA_COLEGIOS
    ]
  },

  // ---------------------------------------------------------------- PROYECTOS
  {
    path: '/colegios/proyectos-stem/',
    title: 'Proyectos STEM para colegios',
    description: 'Proyectos STEM de 16 a 32 sesiones para colegios: un grupo estable, retos propios, portafolio por equipo y una muestra final abierta a la comunidad.',
    crumbs: [['Programas para colegios', '/colegios/'], ['Proyectos STEM', '/colegios/proyectos-stem/']],
    image: IMG + 'cresiendo-grupo.jpg',
    service: { name: 'Proyectos STEM', type: 'Programa educativo' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Proyectos STEM',
        h1: 'Proyectos [[STEM]] que terminan en una muestra',
        lead: 'Un grupo estable de estudiantes que se reúne cada semana durante un semestre o un año, elige un problema de su entorno y construye una solución que presenta ante su comunidad.',
        chips: ['16 a 32 sesiones', 'Portafolio por equipo', 'Muestra final'],
        img: IMG + 'cresiendo-grupo.jpg',
        alt: 'Niños, niñas y facilitadores posan junto a los robots que construyeron en el proyecto',
        badge: { n: '16–32', t: 'Sesiones de trabajo con el mismo grupo' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Ver la trayectoria', h: '#trayectoria' }
      },
      {
        type: 'steps',
        id: 'trayectoria',
        eyebrow: 'Trayectoria',
        h2: 'Cuatro etapas a lo largo del año',
        intro: 'Las primeras semanas son retos cortos; las últimas, la solución a un problema que el grupo elige.',
        items: [
          { h3: 'Exploración', p: 'Retos cortos de robótica, física y astronomía para conocer herramientas y descubrir intereses.' },
          { h3: 'Pregunta propia', p: 'Cada equipo identifica un problema de su colegio o su barrio que quiere resolver.' },
          { h3: 'Construcción', p: 'Diseño, prototipos y pruebas, con registro en el portafolio del equipo.' },
          { h3: 'Muestra final', p: 'Los equipos presentan su artefacto a familias, docentes y otros estudiantes.' }
        ]
      },
      {
        type: 'split',
        bg: 'paper',
        flip: true,
        eyebrow: 'Evaluación',
        h2: 'Un portafolio en vez de un examen',
        p: ['Cada equipo documenta lo que intentó, lo que falló y lo que cambió. Ese portafolio es la evidencia del aprendizaje y la base del informe para el colegio.'],
        list: ['<strong>Bitácora</strong>: lo que haré, lo que necesito, lo que aplico.', '<strong>Rúbrica</strong> que los estudiantes conocen desde el inicio.', '<strong>Informe de cierre</strong> que distingue participación, satisfacción y aprendizaje.'],
        imgs: [
          { src: IMG + 'electronica-medicion.jpg', alt: 'Un estudiante mide con un multímetro el circuito que armó' },
          { src: IMG + 'taller-invernadero.jpg', alt: 'Un grupo trabaja en una mesa larga con hojas de registro durante el taller' },
          { src: IMG + 'electronica-ninos.jpg', alt: 'Una facilitadora muestra un montaje electrónico a un grupo de niños' }
        ]
      },
      {
        type: 'cards',
        eyebrow: 'Para el colegio',
        h2: '¿Qué recibe la institución?',
        items: [
          { icon: 'clipboard', h3: 'Plan del proyecto', p: 'Calendario, objetivos por etapa y materiales necesarios, aprobados antes de empezar.' },
          { icon: 'users', h3: 'Acompañamiento docente', p: 'El docente del colegio participa en las sesiones y recibe las guías para continuar.' },
          { icon: 'chart', h3: 'Informe de resultados', p: 'Lo observado en el grupo, los productos de cada equipo y recomendaciones para el siguiente año.' }
        ]
      },
      {
        type: 'cases',
        eyebrow: 'Experiencia',
        h2: 'Un proyecto de robótica en 2026',
        items: [
          { img: IMG + 'cresiendo-cierre.jpg', alt: 'Participantes muestran sus carros robot el día del cierre', tag: 'Robótica · 16 semanas', h3: 'Proyecto PhyMaC para la Fundación CreSiendo', p: 'Durante 16 semanas, el mismo grupo de niños, niñas y adolescentes avanzó de sus primeras instrucciones a carros robot programados. Algunos descubrieron estos lenguajes por primera vez; otros profundizaron lo que ya sabían.', facts: [['Duración', '16 semanas'], ['Línea', 'Pensamiento computacional y robótica']], post: '16-semanas', link: 'Leer la experiencia' }
        ]
      },
      {
        type: 'faq',
        h2: 'Preguntas sobre proyectos',
        items: [
          ['¿Cada cuánto se reúne el grupo?', 'Lo usual es una sesión semanal de dos horas. Un proyecto de 16 sesiones cubre un semestre; uno de 32, el año escolar.'],
          ['¿Pueden mezclarse grados?', 'Sí, y suele funcionar bien: en El Rosal, dos jóvenes de 15 años guiaron a los participantes de 8 a 10. Lo acordamos según el grupo.'],
          ['¿Qué pasa con el proyecto cuando termina el programa?', 'Entregamos las guías y el plan al docente acompañante para que el colegio pueda continuar con su propio equipo.']
        ]
      },
      CTA_COLEGIOS
    ]
  },

  // ================================================================
  // CONSULTORÍA
  // ================================================================
  {
    path: '/consultoria-educativa/',
    title: 'Consultoría educativa en Bogotá',
    description: 'Consultoría pedagógica e innovación educativa para colegios e instituciones: diagnóstico, diseño curricular STEM, formación docente y evaluación de programas.',
    crumbs: [['Consultoría educativa', '/consultoria-educativa/']],
    image: IMG + 'facilitador-tablero.jpg',
    service: { name: 'Consultoría educativa', type: 'Consultoría pedagógica' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Consultoría educativa',
        h1: 'Consultoría pedagógica para [[instituciones]] educativas',
        lead: 'Acompañamos a directivos y equipos docentes que quieren pasar de actividades STEM aisladas a un programa con progresión, docentes preparados y evidencia de lo que funciona.',
        chips: ['Diagnóstico', 'Currículo STEM', 'Formación docente', 'Evaluación'],
        img: IMG + 'facilitador-tablero.jpg',
        alt: 'Un facilitador escribe en el tablero los pasos de la sesión',
        badge: { n: '10', t: 'Conversaciones con docentes en la serie Hablando con profes' },
        primary: { t: 'Agendar reunión de diagnóstico', h: '/solicitar-propuesta/?servicio=consultoria-educativa' },
        secondary: { t: 'Ver los servicios', h: '#servicios' }
      },
      {
        type: 'table',
        id: 'servicios',
        eyebrow: 'Servicios',
        h2: 'Un problema, un entregable',
        intro: 'Cada servicio responde a una situación concreta de la institución y termina en un producto que se puede revisar.',
        head: ['Servicio', 'Cuando la institución…', 'Entregable'],
        rows: [
          ['Diagnóstico pedagógico', 'no sabe qué mejorar ni por dónde empezar.', 'Informe de línea base y hoja de ruta priorizada.'],
          ['<a href="/consultoria-educativa/curriculo/">Diseño curricular STEM</a>', 'tiene actividades sueltas sin progresión entre grados.', 'Mapa curricular, secuencias de retos y rúbricas.'],
          ['<a href="/consultoria-educativa/formacion-docente/">Formación docente</a>', 'quiere aplicar metodologías activas pero no sabe cómo llevarlas al aula.', 'Talleres, guías y plan de aplicación.'],
          ['Acompañamiento a la implementación', 'arrancó un programa y está perdiendo continuidad.', 'Observaciones de aula, retroalimentación y ajustes.'],
          ['<a href="/consultoria-educativa/evaluacion/">Evaluación de programas</a>', 'no tiene evidencia de los resultados de su programa.', 'Indicadores, instrumentos e informe de hallazgos.']
        ]
      },
      {
        type: 'steps',
        bg: 'blue',
        eyebrow: 'Proceso',
        h2: '¿Cómo empieza una consultoría?',
        n: 5,
        items: [
          { h3: 'Descubrimiento', p: 'Reunión con la dirección académica para entender la necesidad.' },
          { h3: 'Diagnóstico', p: 'Revisión de documentos acordados y conversaciones con docentes.' },
          { h3: 'Propuesta', p: 'Alcance, entregables, tiempos y valor, por escrito.' },
          { h3: 'Implementación', p: 'Trabajo con el equipo docente en las fechas acordadas.' },
          { h3: 'Evaluación', p: 'Separamos lo observado de lo esperado y proponemos ajustes.' }
        ]
      },
      {
        type: 'cards',
        eyebrow: 'Líneas',
        h2: 'Tres líneas de consultoría',
        items: [
          { img: IMG + 'cuadricula-portatil.jpg', alt: 'Tarjetas de instrucciones, una cuadrícula y un portátil: un reto de programación preparado por grados', tag: 'Currículo', h3: 'Diseño curricular STEM', p: 'Secuencias de retos que avanzan de grado en grado y se conectan con las áreas del plan de estudios.', href: '/consultoria-educativa/curriculo/', link: 'Conocer currículo' },
          { img: IMG + 'upn-astronomia.jpg', alt: 'Futuros docentes después de un taller de PhyMaC en la Universidad Pedagógica Nacional', tag: 'Docentes', h3: 'Formación docente', p: 'Talleres prácticos de aprendizaje por retos y acompañamiento en el aula para el equipo de profesores.', href: '/consultoria-educativa/formacion-docente/', link: 'Conocer formación' },
          { img: IMG + 'electronica-mesa.jpg', alt: 'Estudiantes trabajan con kits y hojas de registro durante una sesión', tag: 'Evaluación', h3: 'Evaluación de programas', p: 'Indicadores e instrumentos para saber si un programa STEM está logrando lo que promete.', href: '/consultoria-educativa/evaluacion/', link: 'Conocer evaluación' }
        ]
      },
      {
        type: 'split',
        bg: 'paper',
        eyebrow: '¿Por qué nosotros?',
        h2: 'Una fundación que también está en el aula',
        p: ['No hablamos de metodologías activas desde afuera: las usamos cada semana con niños, jóvenes y futuros docentes. Y conversamos con profesores de física, matemáticas y tecnología en nuestra serie Hablando con profes, de donde salen las guías que compartimos.'],
        list: ['Experiencias documentadas con fundaciones y universidades.', 'Diez guías docentes publicadas a partir de la serie.', 'Dos libros de física conceptual del profesor Paco H. Talero L.'],
        img: IMG + 'programacion-aula.jpg',
        alt: 'Estudiantes trabajan en portátiles durante un taller de programación',
        link: { t: 'Conocer al equipo', h: '/equipo/' }
      },
      {
        type: 'faq',
        h2: 'Preguntas sobre la consultoría',
        items: [
          ['¿El diagnóstico tiene costo?', 'La primera reunión de 30 minutos no tiene costo. El diagnóstico completo tiene un alcance acotado y su valor depende de los documentos y conversaciones que incluya; lo definimos en la propuesta.'],
          ['¿Trabajan con colegios públicos?', 'Sí. También con colegios privados, universidades y fundaciones. Ajustamos el alcance a los recursos de cada institución.'],
          ['¿Ofrecen asesoría para acreditación o trámites ante el Ministerio?', 'No. Nuestra consultoría es pedagógica: currículo, formación docente y evaluación de programas.'],
          ['¿Cuánto dura una consultoría?', 'Un diagnóstico puede resolverse en pocas semanas; un acompañamiento a la implementación suele cubrir un semestre o un año escolar.']
        ]
      },
      CTA_CONSULTORIA
    ]
  },

  // ---------------------------------------------------------------- CURRÍCULO
  {
    path: '/consultoria-educativa/curriculo/',
    title: 'Diseño curricular STEM y aprendizaje por retos',
    description: 'Diseño curricular STEM para colegios: mapa curricular por grados, secuencias de retos y rúbricas basadas en el aprendizaje por retos.',
    crumbs: [['Consultoría educativa', '/consultoria-educativa/'], ['Diseño curricular STEM', '/consultoria-educativa/curriculo/']],
    image: IMG + 'programacion-hoja.jpg',
    service: { name: 'Diseño curricular STEM', type: 'Consultoría pedagógica' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Diseño curricular STEM',
        h1: 'Un currículo [[STEM]] con progresión entre grados',
        lead: 'Muchos colegios tienen una feria de ciencias, un club de robótica y algún proyecto suelto. Te ayudamos a convertirlos en una secuencia que avanza de grado en grado y se conecta con las áreas del plan de estudios.',
        chips: ['Mapa curricular', 'Secuencias de retos', 'Rúbricas'],
        img: IMG + 'cuadricula-robot.jpg',
        alt: 'Dos estudiantes planean en una cuadrícula el recorrido de su robot',
        badge: { n: '3', t: 'Entregables: mapa, secuencias y rúbricas' },
        primary: { t: 'Agendar reunión', h: '/solicitar-propuesta/?servicio=consultoria-educativa' },
        secondary: { t: 'Ver entregables', h: '#entregables' }
      },
      {
        type: 'cards',
        id: 'entregables',
        eyebrow: 'Entregables',
        h2: 'Lo que recibe la institución',
        items: [
          { icon: 'layers', h3: 'Mapa curricular', p: 'Qué retos se trabajan en cada grado, qué conceptos de ciencia y matemáticas cubren y cómo se encadenan.' },
          { icon: 'clipboard', h3: 'Secuencias de retos', p: 'Para cada reto: pregunta, materiales, sesiones, preguntas para el docente y producto esperado.' },
          { icon: 'chart', h3: 'Rúbricas', p: 'Criterios compartidos para valorar el proceso y el artefacto, no solo la respuesta correcta.' }
        ]
      },
      {
        type: 'steps',
        bg: 'paper',
        eyebrow: 'Proceso',
        h2: '¿Cómo construimos el currículo?',
        items: [
          { h3: 'Inventario', p: 'Revisamos el plan de estudios y las actividades STEM que ya existen.' },
          { h3: 'Mapa', p: 'Proponemos la progresión por grados con el equipo de área.' },
          { h3: 'Secuencias', p: 'Diseñamos y probamos los retos con un grupo piloto.' },
          { h3: 'Ajuste', p: 'Corregimos según lo observado y entregamos la versión final.' }
        ]
      },
      {
        type: 'split',
        eyebrow: 'Ejemplo',
        h2: 'Matemáticas que se ven',
        p: ['En Hablando con profes, Margarita María Zuluaga cuenta cómo usa las pinturas de Mondrian para enseñar cálculo diferencial. Ella no forma parte de nuestro equipo, pero su idea nos sirve de referencia: ese tipo de conexión entre áreas es lo que buscamos en un currículo STEM: que el concepto aparezca porque el problema lo necesita.'],
        img: IMG + 'programacion-hoja.jpg',
        alt: 'Un estudiante compara su hoja de diseño con el programa que escribió en el portátil',
        link: { t: 'Ver el episodio', h: '/episodios/ep-06-mondrian-calculo-diferencial/' }
      },
      {
        type: 'episodes',
        bg: 'paper',
        eyebrow: 'Recursos',
        h2: 'Guías que pueden inspirar tu currículo',
        slugs: ['ep-06-mondrian-calculo-diferencial', 'ep-03-stem-robotica', 'ep-07-poder-contradiccion-aula']
      },
      CTA_CONSULTORIA
    ]
  },

  // ---------------------------------------------------------------- FORMACIÓN DOCENTE
  {
    path: '/consultoria-educativa/formacion-docente/',
    title: 'Formación docente en aprendizaje por retos',
    description: 'Capacitación docente en aprendizaje por retos y metodologías activas, con talleres prácticos, guías y acompañamiento en el aula.',
    crumbs: [['Consultoría educativa', '/consultoria-educativa/'], ['Formación docente', '/consultoria-educativa/formacion-docente/']],
    image: IMG + 'upn-astronomia.jpg',
    service: { name: 'Formación docente en aprendizaje por retos', type: 'Capacitación docente' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Formación docente',
        h1: 'Formación docente en [[aprendizaje por retos]]',
        lead: 'Talleres donde los profesores resuelven primero el reto que luego llevarán al aula. Así entienden qué se siente equivocarse, qué preguntas ayudan y cuándo no dar la respuesta.',
        chips: ['Talleres prácticos', 'Guías listas para usar', 'Acompañamiento en el aula'],
        img: IMG + 'upn-astronomia.jpg',
        alt: 'Futuros docentes de la Universidad Pedagógica Nacional después de un taller',
        badge: { n: '60+', t: 'Futuros docentes en un solo taller de astronomía' },
        primary: { t: 'Agendar reunión', h: '/solicitar-propuesta/?servicio=consultoria-educativa' },
        secondary: { t: 'Ver el programa', h: '#programa' }
      },
      {
        type: 'steps',
        id: 'programa',
        eyebrow: 'Programa',
        h2: 'Del taller al aula en cuatro momentos',
        items: [
          { h3: 'Vivir el reto', p: 'Los docentes resuelven un reto como si fueran estudiantes.' },
          { h3: 'Desarmarlo', p: 'Analizamos las tres fases del ciclo y las decisiones del facilitador.' },
          { h3: 'Adaptarlo', p: 'Cada docente ajusta el reto a su grupo, área y tiempo.' },
          { h3: 'Aplicarlo', p: 'Acompañamos una clase y conversamos sobre lo observado.' }
        ]
      },
      {
        type: 'cards',
        bg: 'paper',
        eyebrow: 'Temas',
        h2: 'Temas que podemos trabajar con tu equipo',
        items: [
          { icon: 'target', h3: 'Aprendizaje por retos', p: 'El ciclo de tres fases: lo que haré, lo que necesito y lo que aplico.' },
          { icon: 'chat', h3: 'Preguntar en vez de responder', p: 'Cómo sostener la duda del grupo sin dar la respuesta demasiado pronto.' },
          { icon: 'bolt', h3: 'Experimentos que contradicen', p: 'Usar resultados no intuitivos para que los estudiantes revisen sus ideas.' },
          { icon: 'code', h3: 'Pensamiento computacional', p: 'Robótica y programación sin depender de una herramienta específica.' },
          { icon: 'chart', h3: 'Evaluar creando', p: 'Portafolios, rúbricas y estudiantes que diseñan su propia evaluación.' },
          { icon: 'spark', h3: 'IA en el aula', p: 'Cómo evitar que la inteligencia artificial piense por los estudiantes.' }
        ]
      },
      {
        type: 'episodes',
        eyebrow: 'Hablando con profes',
        h2: 'Las ideas vienen del aula',
        intro: 'Cada tema sale de una conversación con un docente en ejercicio. Los episodios y sus guías sirven como material de los talleres.',
        slugs: ['ep-10-el-profesor-que-no-da-la-respuesta', 'ep-07-poder-contradiccion-aula', 'ep-04-ai-estudiantes-piense', 'ep-05-olvidar-lo-que-se-aprende', 'ep-01-juego-estategia-cudris', 'ep-02-evaluar-puede-ser-crear']
      },
      {
        type: 'faq',
        h2: 'Preguntas sobre la formación',
        items: [
          ['¿Cuántos docentes pueden participar?', 'Desde un equipo de área hasta todo el cuerpo docente. Para grupos grandes dividimos el taller en grupos de trabajo.'],
          ['¿Es solo para profesores de ciencias?', 'No. En la Universidad Pedagógica Nacional trabajamos con estudiantes de licenciaturas de áreas no científicas. El ciclo de retos sirve en cualquier área.'],
          ['¿Entregan certificado?', 'Entregamos constancia de participación emitida por la fundación. No es un título ni un certificado oficial.']
        ]
      },
      CTA_CONSULTORIA
    ]
  },

  // ---------------------------------------------------------------- EVALUACIÓN
  {
    path: '/consultoria-educativa/evaluacion/',
    title: 'Evaluación de programas educativos STEM',
    description: 'Evaluación de programas STEM: diseño de indicadores, instrumentos y rúbricas, e informe de hallazgos que separa participación, satisfacción y aprendizaje.',
    crumbs: [['Consultoría educativa', '/consultoria-educativa/'], ['Evaluación de programas', '/consultoria-educativa/evaluacion/']],
    image: IMG + 'estudiantes-registro.jpg',
    service: { name: 'Evaluación de programas educativos', type: 'Consultoría pedagógica' },
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Evaluación de programas',
        h1: 'Evaluación de programas [[STEM]] con evidencia',
        lead: '«Los estudiantes se divirtieron» no es un resultado. Te ayudamos a definir qué quieres saber de tu programa, cómo medirlo y qué hacer con lo que encuentres.',
        chips: ['Indicadores', 'Instrumentos', 'Informe de hallazgos'],
        img: IMG + 'estudiantes-registro.jpg',
        alt: 'Estudiantes registran en papel lo que observaron durante un reto',
        badge: { n: '3', t: 'Niveles que separamos: participación, satisfacción y aprendizaje' },
        primary: { t: 'Agendar reunión', h: '/solicitar-propuesta/?servicio=consultoria-educativa' },
        secondary: { t: 'Ver el enfoque', h: '#enfoque' }
      },
      {
        type: 'cards',
        id: 'enfoque',
        eyebrow: 'Enfoque',
        h2: 'Tres preguntas distintas, tres medidas distintas',
        intro: 'Mezclarlas es el error más común en los informes de programas educativos.',
        items: [
          { icon: 'users', h3: '¿Quién participó?', p: 'Asistencia, permanencia y alcance. Es lo más fácil de medir y lo que menos dice sobre el aprendizaje.' },
          { icon: 'chat', h3: '¿Cómo lo vivieron?', p: 'Satisfacción de estudiantes, docentes y familias. Importa, pero no prueba que alguien aprendió.' },
          { icon: 'target', h3: '¿Qué aprendieron?', p: 'Cambios observables en lo que los estudiantes saben hacer, con instrumentos y rúbricas diseñados para eso.' }
        ]
      },
      {
        type: 'steps',
        bg: 'blue',
        eyebrow: 'Proceso',
        h2: '¿Cómo evaluamos un programa?',
        items: [
          { h3: 'Preguntas', p: 'Qué quiere saber la institución y para qué decisión.' },
          { h3: 'Indicadores', p: 'Qué evidencia respondería cada pregunta.' },
          { h3: 'Instrumentos', p: 'Rúbricas, observaciones, portafolios y encuestas.' },
          { h3: 'Hallazgos', p: 'Informe con resultados, limitaciones y recomendaciones.' }
        ]
      },
      {
        type: 'split',
        eyebrow: 'Inspiración',
        h2: 'Siete años sin un examen',
        p: ['César Herreño, profesor de física, evalúa a sus estudiantes sin exámenes desde hace siete años. En Hablando con profes cuenta cómo lo hace y qué ha aprendido. No forma parte de nuestro equipo; su experiencia nos inspira y muestra que evaluar bien no es evaluar más.'],
        img: IMG + 'programacion-pantalla.jpg',
        alt: 'El programa de un estudiante en pantalla: el carro robot que diseñó, listo para revisar',
        link: { t: 'Ver el episodio', h: '/episodios/ep-09-7-sin-examen-profe-fisica/' }
      },
      {
        type: 'episodes',
        bg: 'paper',
        eyebrow: 'Recursos',
        h2: 'Guías sobre evaluación',
        slugs: ['ep-09-7-sin-examen-profe-fisica', 'ep-02-evaluar-puede-ser-crear', 'ep-05-olvidar-lo-que-se-aprende']
      },
      CTA_CONSULTORIA
    ]
  },

  // ================================================================
  // EXPERIENCIAS
  // ================================================================
  {
    path: '/experiencias/',
    title: 'Experiencias documentadas de aprendizaje STEM',
    description: 'Casos documentados de la Fundación PhyMaC con fundaciones y universidades: robótica, cohetes de aire y astronomía diurna. Contexto, método y lo que observamos.',
    crumbs: [['Experiencias', '/experiencias/']],
    image: IMG + 'cresiendo-cierre.jpg',
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Experiencias',
        h1: 'Lo que pasa cuando un grupo acepta el [[reto]]',
        lead: 'Cada experiencia está documentada con su contexto, el método y lo que observamos. Cuando no medimos aprendizaje, lo decimos.',
        chips: ['Fundación CreSiendo', 'Universidad Pedagógica Nacional', 'Vereda El Rosal'],
        img: IMG + 'cresiendo-cierre.jpg',
        alt: 'Participantes y facilitadores en el cierre del taller de robótica',
        badge: { n: '3', t: 'Experiencias documentadas en 2026' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Leer los casos', h: '#casos' }
      },
      {
        type: 'cases',
        id: 'casos',
        eyebrow: 'Casos',
        h2: 'Experiencias 2026',
        items: [
          { img: IMG + 'cresiendo-cierre.jpg', alt: 'Niños y facilitadores muestran sus carros robot en el cierre', tag: 'Robótica · Proyecto', h3: 'Pensamiento computacional y robótica', p: 'La Fundación CreSiendo nos pidió un taller justo cuando discutíamos qué sentido tiene aprender a programar si la IA escribe el código. Durante 16 semanas, el grupo construyó y programó carros robot y se preguntó qué principios físicos y lógicos los hacen funcionar.', facts: [['Para', 'Fundación CreSiendo'], ['Diseñado y dictado por', 'PhyMaC'], ['Población', 'Niños, niñas y adolescentes'], ['Duración', '16 semanas en 2026'], ['Producto', 'Carros robot programados']], note: 'Lo observado: participantes que se acercaron por primera vez a lenguajes de programación y otros que profundizaron conocimientos previos. No aplicamos una medición formal de aprendizaje.', post: '16-semanas', link: 'Leer la experiencia' },
          { img: IMG + 'upn-astronomia.jpg', alt: 'Futuros docentes reunidos después del taller de astronomía', tag: 'Astronomía · Formación docente', h3: 'La sombra que desaparece y el Sol que no se oculta', p: 'Un taller de astronomía diurna para estudiantes de licenciatura de áreas no científicas: el sol de medianoche, el paso cenital y la geometría del movimiento celeste, explicados para quienes van a enseñar.', facts: [['Para', 'Universidad Pedagógica Nacional'], ['Diseñado y dictado por', 'PhyMaC'], ['Población', 'Más de 60 futuros docentes'], ['Fecha', '27 de marzo de 2026'], ['Formato', 'Taller de una jornada']], note: 'Fue posible por la invitación de la profesora Nidia Lugo, invitada también del episodio 2 de Hablando con profes.', post: 'sol-te-sorprend', link: 'Leer la experiencia' },
          { img: IMG + 'rosal-cohetes.jpg', alt: 'Niños prueban sus cohetes de globo bajo una carpa', tag: 'Física · Taller piloto', h3: 'Acción y reacción en El Rosal', p: 'Con globos, pitillos y cinta, niños y jóvenes construyeron cohetes impulsados por aire para ver funcionar la tercera ley de Newton. Los más pequeños encontraron el reto exigente; dos jóvenes de 15 años asumieron el rol de monitores.', facts: [['Para', 'Fundación CreSiendo'], ['Diseñado y dictado por', 'PhyMaC'], ['Población', 'Niños y jóvenes de 8 a 15 años'], ['Lugar', 'Vereda El Rosal'], ['Formato', 'Una jornada']], note: 'Observamos preguntas, ajustes a los prototipos y explicaciones iniciales del fenómeno. No medimos cambios de aprendizaje atribuibles a la actividad.', post: 'accion-reaccion', link: 'Leer la experiencia' }
        ]
      },
      {
        type: 'gallery',
        bg: 'paper',
        eyebrow: 'En imágenes',
        h2: 'Así se ven los retos',
        imgs: [
          { src: IMG + 'rosal-globo.jpg', alt: 'Un niño infla un globo para su cohete', cls: 'tall' },
          { src: IMG + 'robotica-ninas.jpg', alt: 'Dos estudiantes sonríen con sus montajes', cls: 'big' },
          { src: IMG + 'robotica-carro.jpg', alt: 'Una facilitadora muestra un carro robot a varios niños', cls: 'tall' },
          { src: IMG + 'programacion-logro.jpg', alt: 'Dos estudiantes celebran frente al portátil con su programa terminado' },
          { src: IMG + 'taller-aire-libre.jpg', alt: 'Niños y un joven monitor trabajan en una mesa durante un taller al aire libre' }
        ]
      },
      {
        type: 'split',
        eyebrow: '¿Cómo documentamos?',
        h2: '¿Qué incluye cada caso?',
        p: ['Publicamos una experiencia solo con permiso del aliado y sin datos que identifiquen a menores. Cada caso sigue la misma estructura para que una institución pueda compararlo con su propio contexto.'],
        list: ['Aliado, fecha, población y duración', 'El reto y el método', 'Los productos y la evidencia recogida', 'Lo que observamos y sus limitaciones'],
        img: IMG + 'circuito-multimetro.jpg',
        alt: 'Un circuito con pilas y un multímetro sobre la mesa de trabajo',
        link: { t: 'Conocer la metodología', h: '/metodologia/' }
      },
      CTA_COLEGIOS
    ]
  },

  // ================================================================
  // METODOLOGÍA
  // ================================================================
  {
    path: '/metodologia/',
    title: 'Metodología: aprendizaje por retos STEM',
    description: 'El método PhyMaC de aprendizaje por retos: un ciclo STEM de tres fases —lo que haré, lo que necesito, lo que aplico— explicado con un ejemplo real.',
    crumbs: [['Metodología', '/metodologia/']],
    image: IMG + 'experimento-globos.jpg',
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Metodología',
        h1: 'Aprendizaje por retos en [[tres fases]]',
        lead: 'Primero un problema que importa, después la ciencia que hace falta para resolverlo. Cada reto termina en un artefacto que funciona, o que falla y enseña por qué.',
        chips: ['Lo que haré', 'Lo que necesito', 'Lo que aplico'],
        img: IMG + 'experimento-globos.jpg',
        alt: 'Niños prueban al aire libre un experimento con globos',
        badge: { n: '3', t: 'Fases que se repiten en cada reto' },
        primary: PROPUESTA('colegios'),
        secondary: { t: 'Ver el ciclo', h: '#ciclo' }
      },
      {
        type: 'steps',
        id: 'ciclo',
        bg: 'blue',
        eyebrow: 'El ciclo',
        h2: 'El ciclo STEM de tres fases',
        n: 3,
        items: [
          { h3: 'Lo que haré', p: 'Diseñar y planificar. El grupo define el reto, imagina posibles respuestas y traza el camino antes de construir.' },
          { h3: 'Lo que necesito', p: 'Identificar conocimientos, materiales y habilidades. Investigar, preguntar y preparar lo necesario para actuar.' },
          { h3: 'Lo que aplico', p: 'Construir, experimentar y ajustar. Poner en práctica lo aprendido creando un artefacto que resuelva el reto.' }
        ]
      },
      {
        type: 'split',
        eyebrow: 'Un ejemplo',
        h2: 'El cohete de aire, fase por fase',
        p: ['En la vereda El Rosal, el reto fue mover un objeto usando solo aire.'],
        list: ['<strong>Lo que haré</strong>: ¿cómo hacemos que un globo empuje un cohete en línea recta?', '<strong>Lo que necesito</strong>: globos, pitillos, cinta, un hilo tenso y entender que el aire que sale empuja en sentido contrario.', '<strong>Lo que aplico</strong>: armar el cohete, soltarlo, ver que se desvía, ajustar la boquilla y volver a probar.'],
        imgs: [
          { src: IMG + 'rosal-cohetes.jpg', alt: 'Niños prueban sus cohetes de globo' },
          { src: IMG + 'rosal-globo.jpg', alt: 'Un niño infla el globo del cohete' },
          { src: IMG + 'kits-electronica.jpg', alt: 'Kits de materiales listos para la fase de preparación del reto' }
        ],
        link: { t: 'Leer la experiencia', post: 'accion-reaccion' }
      },
      {
        type: 'cards',
        bg: 'paper',
        eyebrow: 'Principios',
        h2: 'Cuatro principios del facilitador',
        cols: 4,
        items: [
          { icon: 'target', h3: 'El reto va primero', p: 'La teoría aparece cuando el problema la necesita, no antes.' },
          { icon: 'chat', h3: 'No dar la respuesta', p: 'Preguntar lo suficiente para que el grupo encuentre el siguiente paso.' },
          { icon: 'bolt', h3: 'El error es dato', p: 'Un prototipo que falla muestra qué idea hay que revisar.' },
          { icon: 'users', h3: 'Aprender entre pares', p: 'Los mayores guían a los menores; los equipos se explican entre sí.' }
        ]
      },
      {
        type: 'split',
        flip: true,
        eyebrow: 'Fundamento',
        h2: 'Física conceptual antes que fórmulas',
        p: ['El método nace del trabajo del profesor Paco H. Talero L., autor de dos libros que proponen entender la física a partir de reflexiones conceptuales: <em>La alegoría del mono</em>, sobre el movimiento de proyectiles, y <em>El infinito físico de Zenón</em>, sobre las paradojas del movimiento.'],
        img: '/imagenes/ElMonoCH.png',
        alt: 'Portada del libro La alegoría del mono',
        contain: true,
        link: { t: 'Ver las publicaciones', h: '/publicaciones.html' }
      },
      CTA_COLEGIOS
    ]
  },

  // ================================================================
  // RECURSOS
  // ================================================================
  {
    path: '/recursos/',
    title: 'Recursos para docentes: guías y episodios',
    description: 'Guías gratuitas para docentes basadas en la serie Hablando con profes, artículos y publicaciones de la Fundación PhyMaC.',
    crumbs: [['Recursos', '/recursos/']],
    image: IMG + 'ep-miniatura_b_cocreacion.jpg',
    blocks: [
      {
        type: 'hero-simple',
        eyebrow: 'Recursos para docentes',
        h1: 'Guías y conversaciones para llevar al aula',
        lead: 'Cada episodio de Hablando con profes tiene una guía con las ideas clave y actividades para adaptar a tu grupo. Descárgalas gratis desde la biblioteca.',
        primary: { t: 'Abrir la biblioteca', h: '/biblioteca.html' },
        secondary: { t: 'Ver la serie', h: '/profes.html' }
      },
      {
        type: 'guides',
        eyebrow: 'Guías',
        h2: 'Guías de Hablando con profes',
        intro: 'Material docente que acompaña cada episodio de la serie.'
      },
      {
        type: 'cards',
        bg: 'paper',
        eyebrow: 'Más recursos',
        h2: 'Para seguir aprendiendo',
        items: [
          { icon: 'book', h3: 'Publicaciones', p: 'Dos libros de física conceptual del profesor Paco H. Talero L.', href: '/publicaciones.html', link: 'Ver los libros' },
          { icon: 'chat', h3: 'Blog', p: 'Experiencias, reflexiones sobre IA y programación, y notas de cada taller.', href: '/blog.html', link: 'Leer el blog' },
          { icon: 'target', h3: 'Metodología', p: 'El ciclo de tres fases explicado con un ejemplo, listo para usar en tu clase.', href: '/metodologia/', link: 'Conocer el método' }
        ]
      },
      CTA_CONSULTORIA
    ]
  },

  // ================================================================
  // NOSOTROS
  // ================================================================
  {
    path: '/equipo/',
    title: 'Nosotros',
    description: 'La Fundación PhyMaC hace educación STEM por retos en Bogotá y la Sabana de Occidente: talleres con niños y jóvenes, formación docente, la serie Hablando con profes y publicaciones.',
    crumbs: [['Nosotros', '/equipo/']],
    image: IMG + 'cresiendo-grupo.jpg',
    blocks: [
      {
        type: 'hero',
        eyebrow: 'Nosotros',
        h1: 'Física, matemáticas y computación para [[entender el mundo]]',
        lead: 'PhyMaC es una fundación de educación STEM. Llevamos retos de ciencia y tecnología a niños, jóvenes y docentes, y conversamos con profesores sobre lo que de verdad pasa en el aula.',
        chips: ['Bogotá', 'Sabana de Occidente', 'Desde el aula'],
        img: IMG + 'cresiendo-grupo.jpg',
        alt: 'El equipo de PhyMaC con niños y niñas del taller de robótica',
        badge: { n: 'Phy·Ma·C', t: 'Física, Matemáticas y Computación' },
        primary: { t: 'Escribirnos', h: '/contacto.html' },
        secondary: { t: 'Ver lo que hacemos', h: '#hacemos' }
      },
      {
        type: 'stats',
        bg: 'blue',
        eyebrow: 'En números',
        h2: 'Lo que hemos construido',
        items: [['10', 'Episodios de Hablando con profes con docentes de física, matemáticas y tecnología'], ['10', 'Guías docentes publicadas y de descarga gratuita'], ['3', 'Experiencias documentadas con fundaciones y universidades en 2026'], ['2', 'Libros de física conceptual publicados']]
      },
      {
        type: 'cards',
        id: 'hacemos',
        eyebrow: '¿Qué hacemos?',
        h2: 'Cuatro frentes de trabajo',
        cols: 4,
        items: [
          { icon: 'robot', h3: 'Programas para colegios', p: 'Robótica, astronomía y proyectos STEM.', href: '/colegios/', link: 'Ver programas' },
          { icon: 'layers', h3: 'Consultoría educativa', p: 'Currículo, formación docente y evaluación.', href: '/consultoria-educativa/', link: 'Ver consultoría' },
          { icon: 'chat', h3: 'Hablando con profes', p: 'Una serie en video con docentes en ejercicio.', href: '/profes.html', link: 'Ver la serie' },
          { icon: 'book', h3: 'Publicaciones', p: 'Libros y artículos sobre enseñanza de la física.', href: '/publicaciones.html', link: 'Ver publicaciones' }
        ]
      },
      {
        type: 'split',
        bg: 'paper',
        eyebrow: 'Autor',
        h2: 'Prof. Paco H. Talero L.',
        p: ['Autor de <em>La alegoría del mono: un curioso modo de escudriñar el movimiento de proyectiles</em> y de <em>El infinito físico de Zenón: paradoja y sofisma en tres movimientos insólitos</em>. Sus libros proponen una física que empieza por las preguntas conceptuales antes que por las ecuaciones, la misma idea que guía nuestros retos.'],
        img: '/imagenes/Ch_Libro_Verde.png',
        alt: 'Portada del libro El infinito físico de Zenón',
        contain: true,
        link: { t: 'Ver los libros', h: '/publicaciones.html' }
      },
      {
        type: 'team',
        id: 'equipo',
        eyebrow: 'Equipo',
        h2: '¿Quiénes diseñamos y facilitamos los programas?',
        intro: 'Somos docentes de física, matemáticas y computación. Nosotros preparamos cada reto, lo llevamos al aula y escribimos el informe para el colegio.',
        people: [
          { name: 'Paco H. Talero L.', photo: IMG + 'equipo-paco-talero.jpg', role: 'Física educativa', p: 'Profesor de física, doctor en ciencias en física educativa del IPN y autor de libros de física.' },
          { name: 'Angela Liliana Talero', photo: IMG + 'equipo-angela-talero.jpg', role: 'Educación', p: 'Docente formada en la Universidad Pedagógica Nacional.' },
          { name: 'Johannes Talero', photo: IMG + 'equipo-johannes-talero.jpg', role: 'Matemáticas e IA', p: 'Matemático e ingeniero de inteligencia artificial formado en la Universidad de los Andes.' },
          { name: 'Inés Delgado Rodríguez', photo: IMG + 'equipo-innes-delgado.jpg', role: 'Educación', p: 'Doctora en didáctica de la física, Université de Paris.' },
          { name: 'Andrés Felipe González Cáceres', photo: IMG + 'equipo-andres-gonzalez.jpg', role: 'Física', p: 'Licenciado en Física de la Universidad Pedagógica Nacional y docente de física y matemáticas.' },
          { name: 'Estefanía Barragán', photo: IMG + 'equipo-estefania-barragan.jpg', role: 'Administración', p: 'Administradora de empresas de la Universidad del Rosario.' }
        ]
      },
      {
        type: 'episodes',
        eyebrow: 'Voces invitadas',
        h2: 'Docentes invitados a Hablando con profes',
        intro: 'Profesores de colegios y universidades que compartieron su práctica en nuestra serie.',
        slugs: ['ep-01-juego-estategia-cudris', 'ep-02-evaluar-puede-ser-crear', 'ep-03-stem-robotica', 'ep-06-mondrian-calculo-diferencial', 'ep-08-ensenar-astronomia-planetario-aula', 'ep-10-el-profesor-que-no-da-la-respuesta']
      },
      {
        type: 'cta',
        h2: '¿Quieres trabajar con nosotros?',
        p: 'Colegios, universidades, fundaciones y empresas: cuéntanos, ¿qué tienes en mente?',
        primary: { t: 'Solicitar propuesta', h: '/solicitar-propuesta/?servicio=otro' },
        secondary: { t: 'Escribir por WhatsApp', h: 'WHATSAPP' }
      }
    ]
  }
];
