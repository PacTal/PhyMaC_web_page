// Genera fichas HTML rastreables para las guías públicas de Hablando con profes.
// El listado /recursos/ lo genera scripts/build-institutional.js.
const fs = require('fs');
const path = require('path');
const episodios = require('../episodios-data');
const { page, crumbs, esc } = require('./lib/layout');
const ROOT = path.join(__dirname, '..');

function render(ep) {
  const title = ep.guia.titulo || `Guía: ${ep.titulo}`;
  const description = ep.guia.descripcion || `Material docente asociado a ${ep.titulo}, un episodio de Hablando con profes.`;
  const url = `/recursos/${encodeURIComponent(ep.slug)}/`;
  const guest = String(ep.invitado || '').split('|')[0].trim();
  const themes = (ep.temas || []).map(t => `<li>${esc(t)}</li>`).join('');
  const thumb = ep.miniatura ? '/' + String(ep.miniatura).replace(/^\//, '') : '';
  const body = `<section class="hero"><div class="wrap"><div class="hero-grid" style="min-height:0">
<div data-enter><div>${crumbs([['Recursos', '/recursos/'], [title, url]])}<span class="eyebrow">Guía docente gratuita</span><h1 style="font-size:clamp(1.9rem,3.6vw,2.9rem)">${esc(title)}</h1><p class="lead">${esc(description)}</p>
<div class="actions"><a class="button" href="/biblioteca.html#guia-${encodeURIComponent(ep.slug)}">Descargar la guía</a><a class="button ghost" href="/episodios/${encodeURIComponent(ep.slug)}/">Ver el episodio</a></div></div></div>
${thumb ? `<div class="hero-media" data-enter><div><div class="frame" style="aspect-ratio:16/9"><img src="${esc(thumb)}" alt="" width="1280" height="720" fetchpriority="high"></div></div></div>` : ''}
</div></div></section>
<section class="bg-paper"><div class="wrap"><div class="split" style="align-items:start"><div><span class="eyebrow">Sobre este recurso</span><h2>¿Qué encontrarás en la guía?</h2>
<p>Esta guía acompaña el episodio <a href="/episodios/${encodeURIComponent(ep.slug)}/">${esc(ep.titulo.trim())}</a> de Hablando con profes${guest ? `, con ${esc(guest)}` : ''}. Resume las ideas de la conversación y propone actividades para adaptar a tu grupo y contexto.</p>
<p>La descarga es gratuita: solo te pedimos nombre, correo y rol para saber quién usa nuestros materiales.</p></div>
${themes ? `<div class="card"><h3>Temas de la conversación</h3><ul class="checks">${themes}</ul></div>` : ''}</div></div></section>`;
  return page({ title, description, path: url, body, image: thumb || undefined, suffix: 'Biblioteca PhyMaC', crumbs: [['Recursos', '/recursos/'], [title, url]] });
}

function build() {
  const publicGuides = episodios.filter(ep => ep.guia && ep.guia.archivo && ep.guia.publica);
  for (const ep of publicGuides) {
    const dir = path.join(ROOT, 'recursos', ep.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), render(ep));
  }
  console.log(`✓ ${publicGuides.length} fichas de guías generadas`);
}

if (require.main === module) build();
module.exports = { render, build };
