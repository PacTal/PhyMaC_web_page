// Cabecera, pie y <head> compartidos por todas las páginas HTML generadas.
// Mantiene un solo sistema visual (institutional.css) y la misma navegación
// que components/header.js, ambos leyendo CONFIG.menu.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const CONFIG = require('../../config');

// Huella del CSS en la URL: cada cambio de estilos obliga al navegador a
// bajar la versión nueva en vez de usar la guardada en caché.
function assetVersion(file) {
  try { return crypto.createHash('md5').update(fs.readFileSync(path.join(__dirname, '../..', file))).digest('hex').slice(0, 8); } catch (e) { return '1'; }
}
const CSS_HREF = '/institutional.css?v=' + assetVersion('institutional.css');

const SITE = CONFIG.site.url;
const esc = value => String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const ICONS = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none"/></svg>'
};

function header(current) {
  const items = CONFIG.menu.items.map(item => {
    const active = current && (current === item.href || current.startsWith(item.href.replace(/index\.html$/, '')) && item.href !== '/');
    return `<a href="${esc(item.href)}"${active ? ' aria-current="page"' : ''}>${esc(item.text)}</a>`;
  }).join('');
  return `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/" aria-label="PhyMaC, inicio"><img src="/imagenes/logo.svg" alt="" width="44" height="44"><span>PhyMaC</span></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-principal">${ICONS.menu}<span>Menú</span></button>
<nav class="main-nav" id="menu-principal" aria-label="Navegación principal">${items}<a class="button" href="/solicitar-propuesta/">${esc(CONFIG.menu.cta || 'Solicitar propuesta')}</a></nav>
</div></header>`;
}

function footer() {
  const s = CONFIG.social;
  const social = [['instagram', 'Instagram'], ['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['tiktok', 'TikTok']]
    .filter(([k]) => s[k]).map(([k, n]) => `<a href="${esc(s[k])}" target="_blank" rel="noopener noreferrer" aria-label="${n}">${ICONS[k]}</a>`);
  if (CONFIG.serie && CONFIG.serie.youtube) social.push(`<a href="${esc(CONFIG.serie.youtube)}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">${ICONS.youtube}</a>`);
  const col = (title, links) => `<div><h2>${title}</h2><ul>${links.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer"><div class="wrap">
<div class="footer-grid">
<div><a class="brand" href="/"><img src="/imagenes/logo.svg" alt="" width="44" height="44"><span>PhyMaC</span></a>
<p class="tagline">Fundación de educación STEM. Siempre hay algo por descubrir: tú pones el ingenio, nosotros, la lúdica y los retos.</p>
<div class="social">${social.join('')}</div></div>
${col('Programas', [['Programas para colegios', '/colegios/'], ['Robótica educativa', '/colegios/robotica/'], ['Astronomía escolar', '/colegios/astronomia/'], ['Proyectos STEM', '/colegios/proyectos-stem/'], ['Consultoría educativa', '/consultoria-educativa/']])}
${col('Aprende con nosotros', [['Metodología', '/metodologia/'], ['Experiencias', '/experiencias/'], ['Hablando con profes', '/profes.html'], ['Recursos y guías', '/recursos/'], ['Blog', '/blog.html'], ['Publicaciones', '/publicaciones.html']])}
${col('Fundación', [['Nosotros', '/equipo/'], ['Servicios', '/servicios.html'], ['Contacto y agenda', '/contacto.html'], ['Solicitar propuesta', '/solicitar-propuesta/'], ['Política de privacidad', '/privacidad.html']])}
</div>
<div class="footer-bottom"><span>© ${new Date().getFullYear()} Fundación PhyMaC · ${esc(CONFIG.location.region)}</span><a href="mailto:${esc(CONFIG.contact.email)}">${esc(CONFIG.contact.email)}</a></div>
</div></footer>`;
}

const MENU_SCRIPT = `<script>(function(){var b=document.querySelector('.menu-toggle'),n=document.getElementById('menu-principal');if(!b||!n)return;function set(o){n.classList.toggle('open',o);document.body.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',String(o));b.querySelector('span').textContent=o?'Cerrar':'Menú'}b.addEventListener('click',function(){set(!n.classList.contains('open'))});n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}})})();</script>`;

// config.js da CONFIG; analytics.js carga GA4/Meta según CONFIG.analytics y
// expone trackEvent(); main.js aporta getWhatsAppLink() y formatDate().
const SITE_SCRIPTS = '<script src="/config.js"></script>\n<script src="/components/analytics.js"></script>\n<script src="/main.js?v=' + assetVersion('main.js') + '"></script>';

/**
 * @param {object} o
 * @param {string} o.title       Título sin el sufijo de marca
 * @param {string} o.description Meta descripción
 * @param {string} o.path        Ruta canónica, empezando y terminando en "/"
 * @param {string} o.body        HTML de <main>
 * @param {string} [o.image]     Imagen para compartir (ruta absoluta del sitio)
 * @param {Array}  [o.crumbs]    [[texto, ruta], ...] para BreadcrumbList
 * @param {object} [o.schema]    JSON-LD adicional
 * @param {string} [o.suffix]    Sufijo del <title>
 * @param {string} [o.scripts]   HTML al final del <body>, después de config.js y main.js
 * @param {boolean} [o.identity] Carga el widget de Netlify Identity (portada: enlaces de invitación del CMS)
 * @param {boolean} [o.noindex]  Pide a los buscadores no indexar la página
 */
function page(o) {
  const url = SITE + o.path;
  const desc = String(o.description || '').replace(/\s+/g, ' ').trim().slice(0, 158);
  const image = SITE + (o.image || '/imagenes/web/robotica-mesa.jpg');
  const graph = [{ '@type': 'Organization', '@id': SITE + '/#org', name: 'Fundación PhyMaC', url: SITE + '/', logo: SITE + '/imagenes/logo.svg', email: CONFIG.contact.email, areaServed: 'Bogotá y Sabana de Occidente, Colombia', sameAs: Object.values(CONFIG.social).filter(Boolean) }];
  if (o.crumbs && o.crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Inicio', '/'], ...o.crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + p })) });
  if (o.schema) graph.push(o.schema);
  const title = o.fullTitle || `${o.title} | ${o.suffix || 'Fundación PhyMaC'}`;
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta name="theme-color" content="#2962ff">
<link rel="icon" type="image/svg+xml" href="/imagenes/logo.svg">
<meta property="og:type" content="website"><meta property="og:locale" content="es_CO"><meta property="og:site_name" content="Fundación PhyMaC">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${CSS_HREF}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
${o.identity ? '<script src="https://identity.netlify.com/v1/netlify-identity-widget.js"></script>\n' : ''}${o.noindex ? '<meta name="robots" content="noindex">\n' : ''}</head>
<body>
${header(o.path)}
<main id="contenido">
${o.body}
</main>
${footer()}
${MENU_SCRIPT}
${SITE_SCRIPTS}
${o.scripts || ''}
</body>
</html>
`;
}

function crumbs(list) {
  if (!list || !list.length) return '';
  return `<ol class="crumbs" aria-label="Ruta de navegación"><li><a href="/">Inicio</a></li>${list.map(([t, h], i) =>
    i === list.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ol>`;
}

module.exports = { page, crumbs, esc, ICONS, CONFIG, assetVersion };
