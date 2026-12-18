// Genera las páginas de la raíz (portada, blog, serie, biblioteca, contacto,
// servicios, publicaciones, privacidad y los enlaces antiguos post.html /
// episodio.html) con el mismo layout y diseño de las páginas institucionales.
//
// - Portada, servicios y publicaciones: bloques en content/paginas.js.
// - El resto: plantillas de este archivo. Las piezas interactivas siguen en
//   JS del navegador: contacto.js (agenda + Cal.com), components/lead-form.js
//   (descargas con correo) y un filtro corto en blog y biblioteca.
const fs = require('fs');
const path = require('path');
const { page, crumbs, esc, ICONS, CONFIG } = require('./lib/layout');
const B = require('./build-institutional');
const PAGES = require('../content/paginas');
const posts = require('../blog-data');
const episodes = require('../episodios-data');

const ROOT = path.join(__dirname, '..');
const WEB = '/imagenes/web/';
const wa = (msg) => `https://wa.me/${CONFIG.contact.whatsapp.number}?text=${encodeURIComponent(msg || CONFIG.contact.whatsapp.defaultMessage)}`;
const blank = ' target="_blank" rel="noopener noreferrer"';

// Netlify Identity: los enlaces de invitación y recuperación del CMS llegan a
// la portada; al iniciar sesión se lleva a la persona a /admin/.
const IDENTITY_SCRIPT = `<script>if(window.netlifyIdentity){window.netlifyIdentity.on('init',function(u){if(!u){window.netlifyIdentity.on('login',function(){document.location.href='/admin/'})}})}</script>`;

const hero = (o) => `<section class="hero-simple on-blue"><div class="wrap" data-enter><div>${crumbs(o.crumbs)}${o.eyebrow ? `<span class="eyebrow">${esc(o.eyebrow)}</span>` : ''}<h1>${o.h1}</h1>${o.lead ? `<p>${o.lead}</p>` : ''}${o.actions ? `<div class="actions">${o.actions}</div>` : ''}</div></div></section>`;
const button = (t, h, ghost, extra = '') => `<a class="button${ghost ? ' ghost' : ''}" href="${esc(h)}"${/^https?:/.test(h) ? blank : ''}${extra}>${esc(t)}${ghost ? '' : ICONS.arrow}</a>`;
const cta = (h2, p, a, b) => B.R.cta({ h2, p, primary: a, secondary: b });

// ------------------------------------------------------------------
// Páginas armadas con bloques
// ------------------------------------------------------------------
function renderBlocks(p) {
  const body = p.blocks.map(b => {
    const fn = B.R[b.type];
    if (!fn) throw new Error(`Bloque desconocido "${b.type}" en ${p.file}`);
    return fn(b, p);
  }).join('\n');
  return page({
    title: p.title, fullTitle: p.fullTitle, description: p.description, path: p.path, body,
    image: p.image, crumbs: p.crumbs, identity: p.identity, scripts: p.identity ? IDENTITY_SCRIPT : ''
  });
}

// ------------------------------------------------------------------
// Blog
// ------------------------------------------------------------------
function renderBlog() {
  const list = B.sortedPosts();
  const cats = [...new Set(list.map(p => p.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
  const chips = [['all', 'Todos'], ...cats.map(c => [c, c])]
    .map(([v, t], i) => `<button type="button" class="chip" data-cat="${esc(v)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
  const body = `${hero({ crumbs: [['Blog', '/blog.html']], eyebrow: 'Blog', h1: 'Desde el laboratorio', lead: 'Crónicas de los talleres, reflexiones sobre aprendizaje por retos y materiales para llevar la ciencia al aula.' })}
<section><div class="wrap">
${cats.length > 1 ? `<div class="filters" role="group" aria-label="Filtrar artículos por categoría">${chips}</div>` : ''}
${list.length ? `<div class="grid" id="blog-grid">${list.map(B.postCard).join('')}</div>` : '<p class="empty">Pronto publicaremos el primer artículo.</p>'}
<p class="empty hidden" id="blog-vacio" role="status">No hay artículos en esa categoría todavía.</p>
</div></section>
${cta('¿Quieres llevar uno de estos retos a tu colegio?', 'Cuéntanos qué tienes en mente y te respondemos con una primera propuesta.', { t: 'Solicitar propuesta', h: '/solicitar-propuesta/' }, { t: 'Escribirnos', h: '/contacto.html' })}`;
  const script = `<script>(function(){var f=document.querySelector('.filters');if(!f)return;var cards=[].slice.call(document.querySelectorAll('#blog-grid .post-card')),empty=document.getElementById('blog-vacio');
f.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;var c=b.getAttribute('data-cat'),n=0;
f.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
cards.forEach(function(k){var ok=c==='all'||k.getAttribute('data-cat')===c;k.hidden=!ok;if(ok)n++});empty.classList.toggle('hidden',n>0)})})();</script>`;
  return page({ title: 'Blog', description: 'Artículos de la Fundación PhyMaC sobre educación STEM, aprendizaje por retos, robótica, astronomía y formación docente.', path: '/blog.html', body, crumbs: [['Blog', '/blog.html']], scripts: script });
}

// ------------------------------------------------------------------
// Hablando con profes
// ------------------------------------------------------------------
const TEMA_ICONS = { '🤖': 'robot', '🧭': 'compass', '🌱': 'users', '🔧': 'ruler', '💬': 'chat', '⭐': 'star' };

function renderProfes() {
  const s = CONFIG.serie;
  // Tráiler primero (es la puerta de entrada) y luego del más nuevo al más antiguo.
  const list = episodes.slice().sort((a, b) => (!a.numero !== !b.numero ? (a.numero ? 1 : -1) : (b.numero - a.numero) || (new Date(b.fecha) - new Date(a.fecha))));
  const actions = button('Ver los episodios', '#episodios') + (s.youtube ? button('Ver en YouTube', s.youtube, true) : '') + button('Quiero participar', '#participa', true);
  const body = `${hero({ crumbs: [['Hablando con profes', '/profes.html']], eyebrow: 'Serie en video', h1: 'Hablando con <span class="hl">profes</span>', lead: esc(s.tagline), actions })}
<section><div class="wrap"><div class="split">
<div class="split-media">${B.img(WEB + 'facilitador-tablero.jpg', 'Un facilitador explica en el tablero los pasos de una sesión')}</div>
<div><span class="eyebrow">De qué se trata</span><h2>Enseñar ciencia hoy es un deporte de alto riesgo</h2>
<p>Saber de ciencia, pedagogía y didáctica ya no es suficiente. La clase tradicional no aguanta el ritmo de aulas cada vez más diversas, competir con la IA por la atención se siente como una batalla perdida y el currículo parece escrito para otro planeta.</p>
<p>De esa incertidumbre nace <strong>Hablando con profes</strong>: un espacio para contar historias reales del aula y descubrir juntos qué sí está funcionando. Sin fórmulas mágicas, con la honestidad de quienes viven la docencia todos los días.</p>
<p class="muted">Los invitados son docentes de otros colegios y universidades. Comparten su experiencia y nos inspiran, pero no forman parte del equipo de PhyMaC ni dictan nuestros talleres. <a href="/equipo/#equipo">Conoce al equipo</a>.</p></div>
</div></div></section>
<section id="episodios" class="bg-paper"><div class="wrap">${B.head({ eyebrow: 'Episodios', h2: 'Las conversaciones', intro: 'Muchos episodios incluyen una guía descargable para explorar las ideas en tu contexto.' })}
${list.length ? `<div class="grid">${list.map(ep => B.epCard(ep, `/episodios/${encodeURIComponent(ep.slug)}/`)).join('')}</div>` : '<p class="empty">El primer episodio viene en camino.</p>'}
<p style="margin-top:2rem"><a class="link-arrow" href="/biblioteca.html">Ver todas las guías en la Biblioteca</a></p>
</div></section>
<section><div class="wrap">${B.head({ eyebrow: 'La conversación', h2: '¿De qué vamos a hablar?', intro: 'Temas que ponen a prueba la vocación y que rara vez se conversan en voz alta.' })}
<div class="grid">${(s.temas || []).map(t => `<article class="card"><div class="icon">${B.GLYPHS[TEMA_ICONS[t.icono]] || B.GLYPHS.spark}</div><h3>${esc(t.titulo)}</h3><p>${esc(t.texto)}</p></article>`).join('')}</div>
</div></section>
<section id="participa" class="cta bg-blue on-blue"><div class="wrap"><div class="cta-grid"><div><h2>¿Eres profe y quieres contar tu historia?</h2><p>Este espacio está abierto a todas las voces. Cuéntanos tu experiencia y podrías ser parte de un próximo episodio.</p></div>
<div class="actions">${button('Quiero participar', wa('Hola, quiero participar en Hablando con profes'))}${button('Ver la Biblioteca', '/biblioteca.html', true)}</div></div></div></section>`;
  const schema = { '@type': 'CreativeWorkSeries', name: s.nombre, description: s.tagline, publisher: { '@id': CONFIG.site.url + '/#org' }, url: CONFIG.site.url + '/profes.html' };
  return page({ title: 'Hablando con profes, la serie', description: s.tagline, path: '/profes.html', body, crumbs: [['Hablando con profes', '/profes.html']], schema, image: B.epThumb(list[0] || {}) || undefined });
}

// ------------------------------------------------------------------
// Biblioteca
// ------------------------------------------------------------------
// Los temas llegan escritos a mano desde el CMS ("física", "Física",
// "matematica"…): se agrupan sin tildes ni mayúsculas.
const temaKey = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const temaLabel = (t) => { const s = String(t).trim(); return s.charAt(0).toUpperCase() + s.slice(1); };

function materialCard(ep) {
  const g = ep.guia;
  const temas = (ep.temas || []).map(t => `<li>${esc(temaLabel(t))}</li>`).join('');
  return `<article class="media-card material-card" id="guia-${esc(ep.slug)}" data-temas="${esc((ep.temas || []).map(temaKey).join('|'))}">
<div class="pic">${B.img(B.absSrc(g.portada) || B.epThumb(ep), '', { w: 960, h: 540 })}</div>
<div class="body"><span class="meta">${ep.numero ? `Episodio ${ep.numero} · ` : ''}${esc(ep.titulo)}</span><h3>${esc(g.titulo)}</h3>${g.descripcion ? `<p>${esc(g.descripcion)}</p>` : ''}
${temas ? `<ul class="tags">${temas}</ul>` : ''}
<div class="material-actions"><button type="button" class="button btn-descargar" data-slug="${esc(ep.slug)}">Descargar gratis</button><a class="link-arrow" href="/recursos/${encodeURIComponent(ep.slug)}/">Ver ficha</a></div>
<span class="help">Te pediremos tu nombre y tu correo.</span></div></article>`;
}

function renderBiblioteca() {
  const mats = episodes.filter(e => e.guia && e.guia.archivo && e.guia.publica)
    .sort((a, b) => (new Date(b.fecha) - new Date(a.fecha)) || (b.numero - a.numero));
  const temaMap = new Map();
  mats.flatMap(e => e.temas || []).forEach(t => {
    const k = temaKey(t);
    // Entre variantes, se queda la que tiene tilde ("Física" antes que "fisica").
    if (!temaMap.has(k) || /[^\x00-\x7f]/.test(t)) temaMap.set(k, temaLabel(t));
  });
  const temas = [...temaMap.entries()].sort((a, b) => a[1].localeCompare(b[1], 'es'));
  const chips = [['all', 'Todos'], ...temas]
    .map(([v, t], i) => `<button type="button" class="chip filtro-tema" data-tema="${esc(v)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join('');
  const body = `${hero({ crumbs: [['Biblioteca', '/biblioteca.html']], eyebrow: 'Biblioteca', h1: 'Guías para llevar al aula', lead: 'Materiales gratuitos que nacen de las conversaciones de <a href="/profes.html">Hablando con profes</a>: actividades listas para probar con tus estudiantes.' })}
<section><div class="wrap">
${mats.length ? `${temas.length ? `<div class="filters" id="biblioteca-filtros" role="group" aria-label="Filtrar guías por tema">${chips}</div>` : ''}<div class="grid" id="biblioteca-container">${mats.map(materialCard).join('')}</div>`
    : '<div class="empty"><p><strong>La Biblioteca está por abrir.</strong> Cada episodio nuevo suma material aquí.</p><p><a class="button" href="/profes.html">Ver la serie</a></p></div>'}
<p id="biblioteca-vacio" class="empty hidden" role="status">No hay materiales con ese tema todavía.</p>
</div></section>
${cta('¿Quieres trabajar estas ideas con tu equipo docente?', 'Diseñamos espacios de formación a partir de las guías y de lo que pasa en tu institución.', { t: 'Ver formación docente', h: '/consultoria-educativa/formacion-docente/' }, { t: 'Escribirnos', h: '/contacto.html' })}
<div id="modal-descarga" class="modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-titulo"><div class="modal-box">
<button type="button" id="modal-cerrar" class="modal-close" aria-label="Cerrar">&times;</button><div id="modal-contenido"></div></div></div>`;
  const script = `<script src="/components/lead-form.js"></script>
<script src="/episodios-data.js"></script>
<script src="/episodios.js"></script>
<script>
(function () {
  var container = document.getElementById('biblioteca-container');
  if (!container) return;
  var filtros = document.getElementById('biblioteca-filtros');
  var vacio = document.getElementById('biblioteca-vacio');
  var modal = document.getElementById('modal-descarga');
  var contenido = document.getElementById('modal-contenido');
  var ultimoFoco = null;

  if (location.hash.indexOf('#guia-') === 0) {
    var sel = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (sel) { sel.classList.add('is-target'); sel.scrollIntoView(); }
  }

  if (filtros) filtros.addEventListener('click', function (e) {
    var b = e.target.closest('.filtro-tema');
    if (!b) return;
    var tema = b.getAttribute('data-tema'), n = 0;
    filtros.querySelectorAll('.filtro-tema').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    container.querySelectorAll('.material-card').forEach(function (card) {
      var ok = tema === 'all' || (card.getAttribute('data-temas') || '').split('|').indexOf(tema) !== -1;
      card.hidden = !ok;
      if (ok) n++;
    });
    vacio.classList.toggle('hidden', n > 0);
  });

  function abrir(slug) {
    var ep = epFindBySlug(slug);
    if (!ep || !ep.guia || !ep.guia.archivo) return;
    var opts = { id: 'modal-lead-' + ep.slug, guiaTitulo: ep.guia.titulo, guiaDescripcion: ep.guia.descripcion,
      guiaPortada: ep.guia.portada, guiaArchivo: ep.guia.archivo, episodioSlug: ep.slug, episodioTitulo: ep.titulo };
    ultimoFoco = document.activeElement;
    contenido.innerHTML = createLeadForm(opts);
    initLeadForm(opts);
    var t = contenido.querySelector('h2');
    if (t) t.id = 'modal-titulo';
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var campo = contenido.querySelector('input, select');
    if (campo) campo.focus();
  }
  function cerrar() {
    modal.hidden = true;
    contenido.innerHTML = '';
    document.body.style.overflow = '';
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  container.addEventListener('click', function (e) {
    var b = e.target.closest('.btn-descargar');
    if (b) abrir(b.getAttribute('data-slug'));
  });
  document.getElementById('modal-cerrar').addEventListener('click', cerrar);
  modal.addEventListener('click', function (e) { if (e.target === modal) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) cerrar(); });
})();
</script>`;
  return page({ title: 'Biblioteca de guías para docentes', description: 'Guías gratuitas para docentes de ciencias: actividades de aula que nacen de la serie Hablando con profes de la Fundación PhyMaC.', path: '/biblioteca.html', body, crumbs: [['Biblioteca', '/biblioteca.html']], scripts: script });
}

// ------------------------------------------------------------------
// Contacto (la lógica vive en /contacto.js; aquí solo el marcado)
// ------------------------------------------------------------------
function renderContacto() {
  const legal = CONFIG.legal;
  const consent = (id) => `<label class="consent full"><input type="checkbox" id="${id}" name="consentimiento" value="si" required><span><span class="consent-label">${esc(legal.consentLabel)}</span> <a class="consent-link" href="/privacidad.html" target="_blank" rel="noopener noreferrer">${esc(legal.consentLinkText)}</a>. <span class="req" aria-hidden="true">*</span></span></label>`;
  const f = (id, label, input, { req = true, full = false, help = '' } = {}) => `<div class="field${full ? ' full' : ''}"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}${help ? ` <span class="help">${help}</span>` : ''}</label>${input}</div>`;
  const sel = (id, name, opts, req = true) => `<select id="${id}" name="${name}"${req ? ' required' : ''}>${opts.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select>`;
  const ICON = {
    wa: B.GLYPHS.chat,
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  const body = `${hero({ crumbs: [['Contacto', '/contacto.html']], eyebrow: 'Contacto', h1: 'Hablemos', lead: 'Escríbenos si tienes una pregunta rápida, o agenda una reunión si quieres llevar el laboratorio a tu institución.' })}
<section class="contact-channels"><div class="wrap">
${B.head({ eyebrow: 'Contacto directo', h2: 'Elige cómo prefieres hablar', intro: 'Respondemos en horario hábil.' })}
<div class="channels">
<a id="canal-whatsapp" class="channel" href="${esc(wa())}"${blank}><span class="icon">${ICON.wa}</span><strong>WhatsApp</strong><span>La vía más rápida</span></a>
<button type="button" id="canal-correo" class="channel canal-selector" data-modo="correo" aria-pressed="false" aria-controls="panel-correo"><span class="icon">${ICON.mail}</span><strong>Correo</strong><span>Escríbenos un mensaje</span></button>
<button type="button" id="canal-agenda" class="channel canal-selector" data-modo="agenda" aria-pressed="true" aria-controls="panel-agenda"><span class="icon">${ICON.cal}</span><strong>Agendar reunión</strong><span>Para hablar del proyecto</span></button>
</div></div></section>
<section id="formularios" class="bg-paper"><div class="wrap narrow">
<div class="section-head"><span class="eyebrow" id="form-eyebrow">Agenda</span><h2 id="form-titulo">Hablemos de tu proyecto</h2><p id="form-bajada">Cuéntanos qué necesitas en dos minutos. Con eso preparamos la conversación.</p></div>

<div id="panel-correo" class="hidden"><div class="form-card">
<h3>Escríbenos</h3>
<p class="muted">Te respondemos al correo que nos dejes. Si prefieres escribir desde tu propio correo: <a id="correo-directo" href="mailto:${esc(CONFIG.contact.email)}">${esc(CONFIG.contact.email)}</a>.</p>
<form id="form-correo" class="form-grid" novalidate>
${f('co-nombre', 'Tu nombre', '<input type="text" id="co-nombre" name="nombre" required autocomplete="name">')}
${f('co-email', 'Correo electrónico', '<input type="email" id="co-email" name="email" required autocomplete="email">')}
${f('co-asunto', 'Asunto', '<input type="text" id="co-asunto" name="asunto" placeholder="Ej. Taller para grado décimo">', { req: false, full: true, help: '(opcional)' })}
${f('co-mensaje', 'Mensaje', '<textarea id="co-mensaje" name="mensaje" rows="5" required></textarea>', { full: true })}
${consent('co-consent')}
<p id="co-error" role="alert" aria-live="assertive" class="status err hidden full"></p>
<div class="full"><button type="submit" id="co-submit" class="button">Enviar mensaje</button></div>
</form>
<div id="co-exito" class="hidden" tabindex="-1"><p class="status ok"><strong>¡Mensaje enviado!</strong><br>Te respondemos al correo que nos dejaste, en horario hábil. Si es urgente, escríbenos por WhatsApp.</p></div>
</div></div>

<div id="panel-agenda">
<div id="paso-formulario"><div class="form-card">
<span class="step-pill">Paso 1 de 2</span>
<h3>Cuéntanos de ti</h3>
<p class="muted">Te preguntamos esto para llegar a la reunión con algo concreto, no para filtrarte. Si algo no lo tienes claro, responde lo que más se acerque. Los campos con <span class="req">*</span> son los necesarios.</p>
<form id="form-agenda" class="form-grid" novalidate>
${f('ag-nombre', 'Nombre completo', '<input type="text" id="ag-nombre" name="nombre" required autocomplete="name">')}
${f('ag-email', 'Correo electrónico', '<input type="email" id="ag-email" name="email" required autocomplete="email">')}
${f('ag-whatsapp', 'WhatsApp', '<input type="tel" id="ag-whatsapp" name="whatsapp" autocomplete="tel" placeholder="Ej. 300 123 4567">', { req: false, help: '(opcional)' })}
${f('ag-organizacion', '¿Desde dónde nos escribes?', sel('ag-organizacion', 'organizacion', [['', 'Selecciona una opción'], ['colegio_publico', 'Colegio público'], ['colegio_privado', 'Colegio privado'], ['fundacion', 'Fundación / ONG'], ['universidad', 'Universidad'], ['empresa', 'Empresa'], ['independiente', 'A título personal']]))}
${f('ag-rol', '¿Cómo participas en esta decisión?', sel('ag-rol', 'rol', [['', 'Selecciona una opción'], ['decido', 'Yo puedo aprobarlo'], ['recomiendo', 'Lo propongo a quien decide'], ['consulto', 'Estoy explorando ideas por ahora']]))}
${f('ag-necesidad', '¿En qué te gustaría que trabajemos?', sel('ag-necesidad', 'necesidad', [['', 'Selecciona una opción'], ['talleres', 'Talleres para estudiantes'], ['capacitacion', 'Capacitación docente'], ['adultos', 'Programas para adultos mayores'], ['consultoria', 'Consultoría educativa'], ['otro', 'Otra cosa / todavía no lo sé']]))}
${f('ag-participantes', '¿Cuántas personas participarían?', sel('ag-participantes', 'participantes', [['', 'Prefiero no decirlo todavía'], ['1-20', '1 a 20'], ['21-50', '21 a 50'], ['51-150', '51 a 150'], ['mas-150', 'Más de 150']], false), { req: false, help: '(aproximado)' })}
${f('ag-plazo', '¿Para cuándo lo tienes en mente?', sel('ag-plazo', 'plazo', [['', 'Selecciona una opción'], ['este_mes', 'Este mes'], ['1_3_meses', 'En 1 a 3 meses'], ['explorando', 'Sin fecha aún, estoy explorando']]))}
${f('ag-presupuesto', '¿Ya tienen presupuesto para esto?', sel('ag-presupuesto', 'presupuesto', [['', 'Selecciona una opción'], ['si', 'Sí, ya está definido'], ['gestion', 'Lo estamos gestionando'], ['no', 'Aún no, queremos saber costos primero']]), { full: true })}
${f('ag-mensaje', '¿Algo más que nos ayude a entender tu contexto?', '<textarea id="ag-mensaje" name="mensaje" rows="3" placeholder="Qué te gustaría lograr, con qué grupo, qué han intentado antes…"></textarea>', { req: false, full: true, help: '(opcional)' })}
${consent('ag-consent')}
<p id="ag-error" role="alert" aria-live="assertive" class="status err hidden full"></p>
<div class="full"><button type="submit" id="ag-submit" class="button">Continuar</button></div>
</form></div></div>

<div id="paso-calendario" class="hidden" tabindex="-1">
<div class="result-card ok"><span class="step-pill">Paso 2 de 2</span><h3>Perfecto, elige tu horario</h3><p>Recibimos tus datos. Escoge el momento que mejor te sirva y nos vemos ahí.</p></div>
<div id="cal-inline" class="form-card cal-box"></div>
<div id="cal-sin-configurar" class="hidden form-card" style="text-align:center"><h3>Te contactamos para coordinar</h3><p class="muted">Ya tenemos tus datos. Escríbenos por WhatsApp y agendamos de una vez.</p><a id="cal-wa-fallback" class="button" href="#"${blank}>Escribir por WhatsApp</a></div>
</div>

<div id="paso-alternativa" class="hidden" tabindex="-1"><div class="form-card">
<span class="step-pill">Recibido</span><h3>¡Gracias! Ya tenemos tus datos</h3>
<p class="muted">Por lo que nos cuentas, estás explorando posibilidades, y eso está perfecto. Te dejamos material para que veas cómo trabajamos; cuando quieras dar el siguiente paso, escríbenos y coordinamos una reunión.</p>
<div class="grid c2" style="margin:1.5rem 0">
<a class="card linked mini" href="/biblioteca.html"><h3>Biblioteca</h3><p>Guías y materiales descargables gratis.</p></a>
<a class="card linked mini" href="/colegios/"><h3>Programas para colegios</h3><p>Qué hacemos y cómo lo hacemos.</p></a>
</div>
<a id="alt-wa" class="button" href="#"${blank}>Prefiero hablar ahora</a>
</div></div>
</div>
</div></section>`;
  return page({ title: 'Contacto y agenda', description: 'Escríbenos por WhatsApp o correo, o agenda una reunión de 30 minutos para llevar un programa STEM o una consultoría a tu institución.', path: '/contacto.html', body, crumbs: [['Contacto', '/contacto.html']], scripts: '<script src="/contacto.js"></script>' });
}

// ------------------------------------------------------------------
// Privacidad
// ------------------------------------------------------------------
function renderPrivacidad() {
  const legal = fs.readFileSync(path.join(ROOT, 'content/paginas/privacidad.html'), 'utf-8')
    .replace(/<!--[\s\S]*?-->/, '').replace(/<\/?article>/g, '').trim();
  const body = `${hero({ crumbs: [['Política de privacidad', '/privacidad.html']], eyebrow: 'Ley 1581 de 2012', h1: 'Política de tratamiento de datos personales', lead: 'Fundación PhyMaC · Conforme a la Ley 1581 de 2012 y el Decreto 1074 de 2015 (Colombia)' })}
<section class="prose-section"><div class="wrap"><article class="prose">${legal}</article></div></section>`;
  return page({ title: 'Política de privacidad', description: 'Cómo trata la Fundación PhyMaC tus datos personales: finalidades, derechos, conservación y canales de contacto, según la Ley 1581 de 2012.', path: '/privacidad.html', body, crumbs: [['Política de privacidad', '/privacidad.html']] });
}

// ------------------------------------------------------------------
// Enlaces antiguos: post.html?slug= y episodio.html?slug=
// Llevan a la página nueva; con un slug desconocido dicen "no encontrado"
// y nunca muestran otro contenido.
// ------------------------------------------------------------------
function renderLegacy({ file, kind, map, list, listHref }) {
  const body = `<section class="hero-simple on-blue"><div class="wrap"><div>
<span class="eyebrow">${kind === 'post' ? 'Blog' : 'Hablando con profes'}</span>
<h1 id="legacy-title">Buscando ${kind === 'post' ? 'el artículo' : 'el episodio'}…</h1>
<p id="legacy-text">Un momento, te llevamos a la página.</p>
<div class="actions">${button(list, listHref)}</div>
</div></div></section>`;
  const script = `<script>(function(){var m=${JSON.stringify(map).replace(/</g, '\\u003c')},s=new URLSearchParams(location.search).get('slug');
if(s&&Object.prototype.hasOwnProperty.call(m,s)){location.replace(m[s]);return}
document.getElementById('legacy-title').textContent='No encontramos ${kind === 'post' ? 'este artículo' : 'este episodio'}';
document.getElementById('legacy-text').textContent='Puede que el enlace esté incompleto o que ya no esté publicado.';document.title='No encontrado | Fundación PhyMaC'})();</script>`;
  return page({ title: kind === 'post' ? 'Artículo' : 'Episodio', description: 'Redirección a la nueva dirección de la página.', path: '/' + file, body, noindex: true, scripts: script });
}

function build() {
  const out = [];
  const write = (file, html) => { fs.writeFileSync(path.join(ROOT, file), html); out.push(file); };
  PAGES.forEach(p => write(p.file, renderBlocks(p)));
  write('blog.html', renderBlog());
  write('profes.html', renderProfes());
  write('biblioteca.html', renderBiblioteca());
  write('contacto.html', renderContacto());
  write('privacidad.html', renderPrivacidad());
  write('post.html', renderLegacy({ file: 'post.html', kind: 'post', list: 'Ver el blog', listHref: '/blog.html',
    map: Object.fromEntries(posts.map(p => [p.slug, `/articulos/${encodeURIComponent(p.slug)}/`])) }));
  write('episodio.html', renderLegacy({ file: 'episodio.html', kind: 'ep', list: 'Ver la serie', listHref: '/profes.html',
    map: Object.fromEntries(episodes.map(e => [e.slug, `/episodios/${encodeURIComponent(e.slug)}/`])) }));
  console.log(`✓ ${out.length} páginas de la raíz generadas`);
}

if (require.main === module) build();
module.exports = { build, renderLegacy };
