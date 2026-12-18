// Genera las páginas institucionales (colegios, consultoría, experiencias,
// metodología, recursos, nosotros y solicitar propuesta) a partir de
// content/institucional.js. Cada bloque del contenido tiene un diseño propio.
const fs = require('fs');
const path = require('path');
const { page, crumbs, esc, ICONS, CONFIG } = require('./lib/layout');
const PAGES = require('../content/institucional');
const posts = require('../blog-data');
const episodes = require('../episodios-data');

const ROOT = path.join(__dirname, '..');
const WEB = '/imagenes/web/';

// Íconos de línea, 2px, en el estilo de identidad-grafica.md.
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GLYPHS = {
  robot: I('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M8 14h.01M16 14h.01M9 18h6"/>'),
  puzzle: I('<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h7z"/>'),
  code: I('<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>'),
  bolt: I('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  target: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  compass: I('<circle cx="12" cy="12" r="9"/><path d="M16 8l-2.5 5.5L8 16l2.5-5.5z"/>'),
  moon: I('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  globe: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  ruler: I('<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'),
  star: I('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'),
  clipboard: I('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>'),
  users: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
  chart: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  layers: I('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),
  chat: I('<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  spark: I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),
  book: I('<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>')
};

const whatsapp = () => `https://wa.me/${CONFIG.contact.whatsapp.number}?text=${encodeURIComponent('Hola, quiero conversar con la Fundación PhyMaC sobre un proyecto.')}`;
const postUrl = (needle) => {
  const p = posts.find(x => x.slug.includes(needle));
  if (!p) throw new Error(`No hay artículo con slug que contenga "${needle}"`);
  return `/articulos/${encodeURIComponent(p.slug)}/`;
};
const href = (h) => h === 'WHATSAPP' ? whatsapp() : h;
const ext = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener noreferrer"' : '';
const btn = (b, cls = '') => b ? `<a class="button${cls}" href="${esc(href(b.h))}"${ext(href(b.h))}>${esc(b.t)}${cls ? '' : ICONS.arrow}</a>` : '';
const actions = (a, b) => (a || b) ? `<div class="actions">${btn(a)}${btn(b, ' ghost')}</div>` : '';
// Tamaño real de una imagen local (JPEG o PNG), para el width/height del <img>
// y para acomodar fotos verticales y horizontales en galerías y collages.
const SIZE_CACHE = new Map();
function imgSize(src) {
  if (!src || /^https?:/.test(src)) return null;
  if (SIZE_CACHE.has(src)) return SIZE_CACHE.get(src);
  let size = null;
  try {
    const b = fs.readFileSync(path.join(ROOT, decodeURIComponent(src.split('?')[0])));
    if (b[0] === 0x89 && b[1] === 0x50) size = { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    else if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i < b.length - 9;) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1], len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { size = { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; break; }
        i += 2 + len;
      }
    }
  } catch (e) { size = null; }
  SIZE_CACHE.set(src, size);
  return size;
}
const ratio = (src) => { const s = imgSize(src); return s ? s.w / s.h : 4 / 3; };
// Versión del archivo en la URL: si una foto cambia, el navegador no muestra la copia vieja.
const bust = (src) => {
  if (!src || /^https?:/.test(src) || src.includes('?')) return src;
  try { return src + '?v=' + require('crypto').createHash('md5').update(fs.readFileSync(path.join(ROOT, decodeURIComponent(src)))).digest('hex').slice(0, 8); } catch { return src; }
};
const img = (src, alt, { eager = false, w, h } = {}) => {
  const s = (!w || !h) && imgSize(src);
  w = w || (s ? s.w : 1200); h = h || (s ? s.h : 900);
  return `<img src="${esc(bust(src))}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
const bgClass = (b) => b.bg === 'paper' ? ' class="bg-paper"' : b.bg === 'blue' ? ' class="bg-blue on-blue"' : '';
const idAttr = (b) => b.id ? ` id="${esc(b.id)}"` : '';
const head = (b) => `<div class="section-head">${b.eyebrow ? `<span class="eyebrow">${esc(b.eyebrow)}</span>` : ''}<h2>${esc(b.h2)}</h2>${b.intro ? `<p>${esc(b.intro)}</p>` : ''}</div>`;
const section = (b, inner) => `<section${idAttr(b)}${bgClass(b)}><div class="wrap">${inner}</div></section>`;
const hl = (t) => esc(t).replace(/\[\[(.+?)\]\]/g, '<span class="hl">$1</span>');

// Miniatura de un episodio: la versión optimizada en imagenes/web.
const EP_FALLBACK = { 'ep-07-poder-contradiccion-aula': 'miniatura_b_luish', 'ep-09-7-sin-examen-profe-fisica': 'miniatura_b_herreno' };
function epThumb(ep) {
  const name = (ep.miniatura || '').split('/').pop().replace(/\.\w+$/, '') || EP_FALLBACK[ep.slug];
  const file = name && path.join(ROOT, 'imagenes', 'web', `ep-${name}.jpg`);
  if (file && fs.existsSync(file)) return `${WEB}ep-${name}.jpg`;
  return ep.miniatura || `${WEB}robotica-mesa.jpg`;
}
const epGuest = (ep) => {
  const g = String(ep.invitado || '').split('|')[0].trim();
  const known = { 'ep-07-poder-contradiccion-aula': 'Luis Hernando Barbosa', 'ep-09-7-sin-examen-profe-fisica': 'César Herreño' };
  return g || known[ep.slug] || '';
};
// Título limpio para tarjetas: sin la cola de YouTube (« | Invitado | Hablando con Profes 10»).
const epTitle = (ep) => String(ep.titulo || '').split(/\s+\|\s+/)[0].trim();
const epCard = (ep, target) => `<article class="media-card"><div class="pic">${img(epThumb(ep), `Miniatura del episodio: ${epTitle(ep)}`, { w: 960, h: 540 })}</div>
<div class="body"><span class="meta">${ep.numero ? 'Episodio ' + esc(ep.numero) : 'Tráiler'}${epGuest(ep) ? ' · ' + esc(epGuest(ep)) : ''}</span><h3><a class="cover" href="${target}">${esc(epTitle(ep))}</a></h3>${(() => { const d = String((ep.guia && ep.guia.descripcion) || ep.resumen || '').replace(/[#*_>\[\]]/g, '').replace(/\s+/g, ' ').trim(); return d ? `<p>${esc(d.slice(0, 120))}${d.length > 120 ? '…' : ''}</p>` : ''; })()}</div></article>`;

const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fecha = (v) => { const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${Number(m[3])} de ${MONTHS[Number(m[2]) - 1]} de ${m[1]}` : ''; };
const absSrc = (src) => !src ? '' : /^https?:/.test(src) ? src : '/' + String(src).replace(/^\//, '');
const postCard = (post) => `<article class="media-card post-card" data-cat="${esc(post.category || '')}"><div class="pic">${img(absSrc(post.image) || WEB + 'robotica-mesa.jpg', '', { w: 1200, h: 750 })}</div>
<div class="body"><span class="meta">${esc(post.category || 'Blog')} · ${fecha(post.date)}</span><h3><a class="cover" href="/articulos/${encodeURIComponent(post.slug)}/">${esc(post.title)}</a></h3><p>${esc(post.summary || '')}</p></div></article>`;
const sortedPosts = () => [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

const R = {
  posts(b) {
    const list = sortedPosts().slice(0, b.limit || 3);
    const more = b.more ? `<p style="margin-top:2rem"><a class="link-arrow" href="${esc(b.more.h)}">${esc(b.more.t)}</a></p>` : '';
    return section(b, `${head(b)}<div class="grid">${list.map(postCard).join('')}</div>${more}`);
  },
  latestEpisodes(b) {
    const list = episodes.filter(e => e.numero).sort((a, z) => z.numero - a.numero).slice(0, b.limit || 3);
    const more = b.more ? `<p style="margin-top:2rem"><a class="link-arrow" href="${esc(b.more.h)}">${esc(b.more.t)}</a></p>` : '';
    return section(b, `${head(b)}<div class="grid">${list.map(ep => epCard(ep, `/episodios/${encodeURIComponent(ep.slug)}/`)).join('')}</div>${more}`);
  },
  hero(b, p) {
    return `<section class="hero"><div class="wrap"><div class="hero-grid">
<div data-enter><div>${crumbs(p.crumbs)}<span class="eyebrow">${esc(b.eyebrow)}</span><h1>${hl(b.h1)}</h1>${b.tagline ? `<p class="motto">${esc(b.tagline)}</p>` : ''}<p class="lead">${esc(b.lead)}</p>
${actions(b.primary, b.secondary)}${b.chips ? `<ul class="chips">${b.chips.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}</div></div>
<div class="hero-media" data-enter><div><div class="frame">${img(b.img, b.alt, { eager: true })}</div>
${b.badge ? `<div class="hero-badge"><strong>${esc(b.badge.n)}</strong><span>${esc(b.badge.t)}</span></div>` : ''}</div></div>
</div></div></section>`;
  },
  'hero-simple'(b, p) {
    return `<section class="hero-simple on-blue"><div class="wrap" data-enter><div>${crumbs(p.crumbs)}<span class="eyebrow">${esc(b.eyebrow)}</span><h1>${hl(b.h1)}</h1><p>${esc(b.lead)}</p>${actions(b.primary, b.secondary)}</div></div></section>`;
  },
  cards(b) {
    const cols = b.cols === 4 ? ' c4' : b.cols === 2 ? ' c2' : '';
    const items = b.items.map(c => {
      const linked = c.href ? ' linked' : '';
      if (c.img) {
        return `<article class="card photo${linked}"><div class="pic">${img(c.img, c.alt)}</div><div class="body">${c.tag ? `<span class="tag">${esc(c.tag)}</span>` : ''}<h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p>${c.href ? `<a class="link-arrow cover" href="${esc(c.href)}">${esc(c.link)}</a>` : ''}</div></article>`;
      }
      return `<article class="card${linked}">${c.icon ? `<div class="icon">${GLYPHS[c.icon] || ''}</div>` : ''}<h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p>${c.href ? `<a class="link-arrow cover" href="${esc(c.href)}">${esc(c.link)}</a>` : ''}</article>`;
    }).join('');
    return section(b, `${head(b)}<div class="grid${cols}">${items}</div>`);
  },
  steps(b) {
    const n = b.n || b.items.length;
    return section(b, `${head(b)}<ol class="steps" style="--n:${n}">${b.items.map(s => `<li><h3>${esc(s.h3)}</h3><p>${esc(s.p)}</p></li>`).join('')}</ol>`);
  },
  formats(b) {
    return section(b, `${head(b)}<div class="formats">${b.items.map(f => `<article class="format${f.featured ? ' featured' : ''}"><div class="count">${esc(f.count)}</div><div class="unit">${esc(f.unit)}</div><h3>${esc(f.h3)}</h3><p>${esc(f.p)}</p><ul class="checks">${f.list.map(l => `<li>${esc(l)}</li>`).join('')}</ul></article>`).join('')}</div>`);
  },
  split(b) {
    let media;
    // La foto más vertical ocupa la columna alta del collage.
    if (b.imgs) media = `<div class="split-media duo">${[...b.imgs].sort((x, y) => ratio(x.src) - ratio(y.src)).map(i => `<figure>${img(i.src, i.alt)}</figure>`).join('')}</div>`;
    else media = `<div class="split-media"${b.contain ? ' style="background:var(--paper);display:grid;place-items:center;padding:2rem"' : ''}>${b.contain ? img(b.img, b.alt).replace('<img ', '<img style="width:auto;height:100%;max-height:420px;object-fit:contain;box-shadow:var(--shadow-up);border-radius:6px" ') : img(b.img, b.alt)}</div>`;
    const cols = b.columns ? `<div class="grid c2" style="margin-top:1.5rem">${b.columns.map(c => `<div><h3>${esc(c.h3)}</h3><ul class="checks">${c.list.map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>`).join('')}</div>` : '';
    const linkHref = b.link ? (b.link.post ? postUrl(b.link.post) : href(b.link.h)) : '';
    const link = b.link ? `<p style="margin-top:1.5rem"><a class="link-arrow" href="${esc(linkHref)}"${ext(linkHref)}>${esc(b.link.t)}</a></p>` : '';
    return section(b, `<div class="split${b.flip ? ' flip' : ''}">${media}<div>${b.eyebrow ? `<span class="eyebrow">${esc(b.eyebrow)}</span>` : ''}<h2>${esc(b.h2)}</h2>${(b.p || []).map(t => `<p>${t}</p>`).join('')}${b.list ? `<ul class="checks">${b.list.map(l => `<li>${l}</li>`).join('')}</ul>` : ''}${cols}${link}</div></div>`);
  },
  cases(b) {
    return section(b, `${head(b)}${b.items.map(c => `<article class="case"><div class="case-media">${img(c.img, c.alt)}</div><div class="case-body"><span class="eyebrow">${esc(c.tag)}</span><h3>${esc(c.h3)}</h3><p>${esc(c.p)}</p>
<dl class="facts">${c.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}<a class="link-arrow" href="${esc(postUrl(c.post))}">${esc(c.link)}</a></div></article>`).join('')}`);
  },
  stats(b) {
    return section(b, `${head(b)}<ul class="stats">${b.items.map(([n, t]) => `<li><strong>${esc(n)}</strong><span>${esc(t)}</span></li>`).join('')}</ul>`);
  },
  gallery(b) {
    // 'big' se respeta; las fotos verticales van siempre en una celda alta y las
    // horizontales nunca, para que ninguna quede recortada a la mitad.
    const cls = (i) => i.cls === 'big' || i.cls === 'wide' ? 'big' : ratio(i.src) < 0.95 ? 'tall' : '';
    const link = b.post ? `<p style="margin-top:2rem"><a class="link-arrow" href="${esc(postUrl(b.post))}">${esc(b.link)}</a></p>` : '';
    return section(b, `${head(b)}<div class="gallery">${b.imgs.map(i => `<figure${cls(i) ? ` class="${cls(i)}"` : ''}>${img(i.src, i.alt)}</figure>`).join('')}</div>${link}`);
  },
  episodes(b) {
    const list = b.slugs.map(s => episodes.find(e => e.slug === s)).filter(Boolean);
    // Los invitados de la serie no son el equipo de PhyMaC: la nota los presenta como invitados donde aparezcan.
    const note = `<p class="guest-note">Las experiencias de los profesores invitados a nuestra serie <a href="/profes.html">Hablando con profes</a> nos inspiran, enriquecen nuestra comunidad y nos invitan a reflexionar sobre la educación.</p>`;
    return section(b, `${head(b)}<div class="grid">${list.map(ep => epCard(ep, `/episodios/${encodeURIComponent(ep.slug)}/`)).join('')}</div>${note}`);
  },
  team(b) {
    // Tarjetas con la foto arriba; sin foto, un bloque azul con las iniciales.
    const initials = (n) => n.split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map(w => w[0]).join('');
    return section(b, `${head(b)}<div class="team-grid">${b.people.map(m => `<article class="team-card"><div class="team-photo">${m.photo ? img(m.photo, m.name, { w: 640, h: 480 }) : `<span aria-hidden="true">${esc(m.initials || initials(m.name))}</span>`}</div><div class="team-body"><p class="team-role">${esc(m.role)}</p><h3>${esc(m.name)}</h3>${m.p ? `<p>${esc(m.p)}</p>` : ''}</div></article>`).join('')}</div>`);
  },
  guides(b) {
    const list = episodes.filter(ep => ep.guia && ep.guia.archivo && ep.guia.publica);
    return section(b, `${head(b)}<div class="grid">${list.map(ep => epCard(ep, `/recursos/${encodeURIComponent(ep.slug)}/`)).join('')}</div>`);
  },
  table(b) {
    return section(b, `${head(b)}<div class="table-wrap"><table class="service-table"><thead><tr>${b.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr><th scope="row">${r[0]}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>`);
  },
  faq(b) {
    return section(Object.assign({ bg: 'paper' }, b), `<div class="faq">${head(b)}${b.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`);
  },
  cta(b) {
    return `<section class="cta bg-blue on-blue"><div class="wrap"><div class="cta-grid"><div><h2>${esc(b.h2)}</h2><p>${esc(b.p)}</p></div>${actions(b.primary, b.secondary)}</div></div></section>`;
  }
};

function serviceSchema(p) {
  if (!p.service) return null;
  return { '@type': 'Service', name: p.service.name, serviceType: p.service.type, description: p.description,
    provider: { '@id': CONFIG.site.url + '/#org' }, areaServed: { '@type': 'Place', name: 'Bogotá y Sabana de Occidente, Colombia' }, url: CONFIG.site.url + p.path };
}

function renderPage(p) {
  const body = p.blocks.map(b => {
    const fn = R[b.type];
    if (!fn) throw new Error(`Bloque desconocido "${b.type}" en ${p.path}`);
    return fn(b, p);
  }).join('\n');
  return page({ title: p.title, description: p.description, path: p.path, body, image: p.image, crumbs: p.crumbs, schema: serviceSchema(p) });
}

// ------------------------------------------------------------------
// Solicitar propuesta: formulario institucional (plan digital, p. 7).
// ------------------------------------------------------------------
function renderProposal() {
  const endpoint = CONFIG.contact.formspree.agenda || CONFIG.contact.formspree.endpoint;
  const f = (name, label, input, { full = false, req = true, help = '' } = {}) =>
    `<div class="field${full ? ' full' : ''}"><label for="f-${name}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>${input}${help ? `<span class="help" id="h-${name}">${help}</span>` : ''}</div>`;
  const body = `<section class="hero" style="padding-bottom:clamp(3rem,6vw,5rem)"><div class="wrap">
${crumbs([['Solicitar propuesta', '/solicitar-propuesta/']])}
<div class="form-layout">
<div class="form-card" data-enter><div>
<span class="eyebrow">Solicitud institucional</span>
<h1 style="font-size:clamp(1.9rem,3.4vw,2.7rem)">Cuéntanos sobre tu institución</h1>
<p class="lead" style="margin-bottom:1.75rem">Con estos datos preparamos una primera propuesta. Los campos con <span style="color:var(--orange-dark)">*</span> son obligatorios. No incluyas datos personales de estudiantes.</p>
<form id="proposal-form" action="${esc(endpoint)}" method="POST" novalidate>
${f('institucion', 'Institución', '<input id="f-institucion" name="institucion" required autocomplete="organization">')}
${f('ciudad', 'Ciudad', '<input id="f-ciudad" name="ciudad" required autocomplete="address-level2">')}
${f('nombre', 'Nombre del contacto', '<input id="f-nombre" name="nombre" required autocomplete="name">')}
${f('cargo', 'Cargo', '<input id="f-cargo" name="cargo" required autocomplete="organization-title" placeholder="Rector, coordinadora académica…">')}
${f('email', 'Correo institucional', '<input id="f-email" type="email" name="email" required autocomplete="email">')}
${f('servicio', 'Servicio de interés', `<select id="f-servicio" name="servicio" required><option value="">Seleccionar</option><option value="colegios">Programas para colegios</option><option value="consultoria-educativa">Consultoría educativa</option><option value="otro">Otro</option></select>`)}
${f('poblacion', 'Grados o población', '<input id="f-poblacion" name="poblacion" placeholder="Ej.: 40 estudiantes de 6.º y 7.º">', { req: false })}
${f('fecha', 'Fecha tentativa', '<input id="f-fecha" name="fecha_tentativa" placeholder="Ej.: primer semestre de 2027">', { req: false })}
${f('mensaje', '¿Qué quieren lograr?', '<textarea id="f-mensaje" name="mensaje" rows="5" required></textarea>', { full: true })}
<label class="consent"><input type="checkbox" name="consentimiento" value="si" required><span>${esc(CONFIG.legal.consentLabel)} <a href="/privacidad.html">${esc(CONFIG.legal.consentLinkText)}</a>.</span></label>
<input type="hidden" name="origen" id="origen">
<button class="button" type="submit">Enviar solicitud ${ICONS.arrow}</button>
<p id="status" class="status" role="status" aria-live="polite" tabindex="-1"></p>
</form></div></div>
<aside>
<span class="eyebrow">Qué pasa después</span>
<h2 style="font-size:1.6rem">Tres pasos hasta la propuesta</h2>
<ol class="aside-steps">
<li><strong>Revisamos tu solicitud</strong><span>Te escribimos en un plazo de dos días hábiles.</span></li>
<li><strong>Conversamos 30 minutos</strong><span>Entendemos el grupo, los tiempos y lo que quieren lograr.</span></li>
<li><strong>Te enviamos la propuesta</strong><span>Formato, alcance, responsabilidades y valor, por escrito.</span></li>
</ol>
<div class="contact-box"><p><strong>¿Prefieres otro canal?</strong></p>
<p>Correo: <a href="mailto:${esc(CONFIG.contact.email)}">${esc(CONFIG.contact.email)}</a></p>
<p><a href="${esc(whatsapp())}" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a> · <a href="/contacto.html">Agenda una reunión</a></p></div>
</aside>
</div></div></section>`;
  const script = `<script>(function(){var q=new URLSearchParams(location.search),s=q.get('servicio'),sel=document.getElementById('f-servicio');if(['colegios','consultoria-educativa','otro'].indexOf(s)>-1)sel.value=s;document.getElementById('origen').value=JSON.stringify({referrer:document.referrer,utm_source:q.get('utm_source'),utm_medium:q.get('utm_medium'),utm_campaign:q.get('utm_campaign')});
var form=document.getElementById('proposal-form'),st=document.getElementById('status');
function clear(){form.querySelectorAll('.err-msg').forEach(function(e){e.remove()});form.querySelectorAll('[aria-invalid]').forEach(function(e){e.removeAttribute('aria-invalid')})}
form.addEventListener('submit',async function(e){e.preventDefault();clear();var bad=[].filter.call(form.elements,function(el){return el.willValidate&&!el.checkValidity()});
if(bad.length){bad.forEach(function(el){el.setAttribute('aria-invalid','true');var m=document.createElement('span');m.className='help err-msg';m.style.color='#9b1c1c';m.textContent=el.type==='checkbox'?'Necesitamos tu autorización para responderte.':el.type==='email'&&el.value?'Revisa el formato del correo.':'Este campo es obligatorio.';(el.closest('.field')||el.closest('.consent')).appendChild(m)});bad[0].focus();return}
var b=form.querySelector('button');b.disabled=true;st.className='status';st.textContent='Enviando…';
try{var r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!r.ok)throw Error();form.reset();st.className='status ok';st.textContent='Solicitud enviada. Te escribiremos en un plazo de dos días hábiles.';st.focus();if(typeof gtag==='function')gtag('event','generate_lead',{form_id:'proposal-form'})}
catch(_){st.className='status err';st.setAttribute('role','alert');st.innerHTML='No se pudo enviar la solicitud. Inténtalo de nuevo o escribe a <a href="mailto:${esc(CONFIG.contact.email)}">${esc(CONFIG.contact.email)}</a>.';st.focus()}finally{b.disabled=false}})})();</script>`;
  return page({ title: 'Solicitar propuesta institucional', description: 'Cuéntanos qué necesita tu institución y te enviamos una propuesta de programa STEM o consultoría educativa. Respuesta en dos días hábiles.', path: '/solicitar-propuesta/', body, crumbs: [['Solicitar propuesta', '/solicitar-propuesta/']], scripts: script });
}

function write(urlPath, html) {
  const dir = path.join(ROOT, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

function build() {
  PAGES.forEach(p => write(p.path, renderPage(p)));
  write('/solicitar-propuesta/', renderProposal());
  console.log(`✓ ${PAGES.length + 1} páginas institucionales generadas`);
}

if (require.main === module) build();
module.exports = { epTitle, serviceSchema, renderPage, renderProposal, build, R, epCard, epThumb, epGuest, postCard, sortedPosts, img, btn, actions, section, head, hl, whatsapp, GLYPHS, fecha, absSrc };
