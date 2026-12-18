// Páginas HTML de artículos y episodios con metadatos visibles sin JavaScript.
// Usan el mismo diseño que el resto de páginas estáticas (scripts/lib/layout.js).
const fs = require('fs');
const path = require('path');
const posts = require('../blog-data');
const episodes = require('../episodios-data');
const { page, crumbs, esc } = require('./lib/layout');
const ROOT = path.join(__dirname, '..');

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function fecha(value) {
  const m = String(value || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} de ${MONTHS[Number(m[2]) - 1]} de ${m[1]}` : esc(value);
}
const abs = src => !src ? '' : /^https?:/.test(src) ? src : '/' + String(src).replace(/^\//, '');

function related(post) {
  if (/16-semanas|pensamiento-computacional/.test(post.slug)) return ['/colegios/robotica/', 'Talleres de robótica para colegios', 'Llevamos este tipo de experiencia a tu institución.'];
  if (/sol-te-sorprendió|sol-te-sorprendio/.test(post.slug)) return ['/colegios/astronomia/', 'Talleres de astronomía escolar', 'Retos de astronomía diurna para tu colegio.'];
  if (/accion-reaccion/.test(post.slug)) return ['/colegios/', 'Programas STEM para colegios', 'Talleres, cursos y proyectos por retos.'];
  if (/aprendizaje-por-retos/.test(post.slug)) return ['/metodologia/', 'El método PhyMaC', 'El ciclo de tres fases, explicado con un ejemplo.'];
  if (/alegoria/.test(post.slug)) return ['/publicaciones.html', 'Publicaciones de la fundación', 'Los libros del profesor Paco H. Talero L.'];
  return ['/experiencias/', 'Experiencias documentadas', 'Lo que pasa cuando un grupo acepta el reto.'];
}

function relatedBox([href, title, text], button = 'Conocer más') {
  return `<aside class="related-box"><p>${esc(title)}<span>${esc(text)}</span></p><a class="button" href="${href}">${esc(button)}</a></aside>`;
}

function renderPost(post) {
  const url = `/articulos/${encodeURIComponent(post.slug)}/`;
  const cover = abs(post.image);
  // Evitar repetir la portada si el cuerpo ya abre con la misma imagen.
  const body = String(post.content || '');
  const pdf = post.pdf_url ? `<p><a class="button" href="${esc(post.pdf_url)}" target="_blank" rel="noopener noreferrer">Descargar el documento (PDF)</a></p>` : '';
  const html = `<section class="article-hero"><div class="wrap">${crumbs([['Blog', '/blog.html'], [post.title, url]])}
<span class="eyebrow">${esc(post.category || 'Blog')}</span><h1>${esc(post.title)}</h1><p class="summary">${esc(post.summary)}</p>
<p class="byline"><span>Por <strong>${esc(post.author || 'Equipo PhyMaC')}</strong></span><span>${fecha(post.date)}</span></p></div>
${cover ? `<div class="wrap"><div class="article-cover"><img src="${esc(cover)}" alt="" width="1600" height="800" fetchpriority="high"></div></div>` : ''}</section>
<section class="prose-section"><div class="wrap"><article class="prose">${body}${pdf}</article>${relatedBox(related(post))}</div></section>`;
  return page({ title: post.title, description: post.summary, path: url, body: html, image: cover && !/^https?:/.test(cover) ? cover : undefined,
    crumbs: [['Blog', '/blog.html'], [post.title, url]],
    schema: { '@type': 'Article', headline: post.title, datePublished: String(post.date || '').slice(0, 10), author: { '@type': 'Person', name: post.author || 'Equipo PhyMaC' }, publisher: { '@id': 'https://phymac.com/#org' } } });
}

function renderEpisode(ep) {
  const url = `/episodios/${encodeURIComponent(ep.slug)}/`;
  const intro = String(ep.resumen || '').split(/\n\s*\n/)[0].slice(0, 400);
  const label = ep.numero ? 'Episodio ' + ep.numero : 'Tráiler';
  const guest = String(ep.invitado || '').split('|')[0].trim();
  const guide = ep.guia && ep.guia.publica && ep.guia.archivo
    ? relatedBox([`/recursos/${encodeURIComponent(ep.slug)}/`, 'Guía docente de este episodio', 'Ideas clave y actividades para adaptar a tu grupo.'], 'Ver la guía')
    : relatedBox(['/profes.html', 'Hablando con profes', 'Todos los episodios de la serie.'], 'Ver la serie');
  const media = ep.youtube_id
    ? `<div class="article-cover video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(ep.youtube_id)}" title="${esc(ep.titulo.trim())}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
    : ep.miniatura ? `<div class="article-cover"><img src="${esc(abs(ep.miniatura))}" alt="" width="1280" height="720"></div>` : '';
  const html = `<section class="article-hero"><div class="wrap">${crumbs([['Hablando con profes', '/profes.html'], [label, url]])}
<span class="eyebrow">Hablando con profes · ${esc(label)}</span><h1>${esc(ep.titulo.trim())}</h1><p class="summary">${esc(intro)}</p>
<p class="byline">${guest ? `<span>Con <strong>${esc(guest)}</strong></span>` : ''}<span>${fecha(ep.fecha)}</span></p></div>
${media ? `<div class="wrap">${media}</div>` : ''}</section>
<section class="prose-section"><div class="wrap"><article class="prose">${ep.contenido || ''}</article>${guide}</div></section>`;
  return page({ title: ep.titulo.trim(), description: intro, path: url, body: html, image: ep.miniatura ? abs(ep.miniatura) : undefined,
    crumbs: [['Hablando con profes', '/profes.html'], [label, url]] });
}

function write(section, slug, content) {
  const dir = path.join(ROOT, section, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), content);
}

function build() {
  posts.forEach(post => write('articulos', post.slug, renderPost(post)));
  episodes.forEach(ep => write('episodios', ep.slug, renderEpisode(ep)));
  console.log(`✓ ${posts.length} artículos y ${episodes.length} episodios HTML generados`);
}
if (require.main === module) build();
module.exports = { renderPost, renderEpisode, build };
