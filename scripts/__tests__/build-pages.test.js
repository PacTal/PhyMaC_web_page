const { renderLegacy } = require('../build-pages');

// post.html y episodio.html solo existen para enlaces antiguos: un slug
// conocido lleva a la página nueva y uno desconocido dice "no encontrado",
// nunca muestra otro contenido.
function run(html, search) {
  const script = html.match(/<script>\(function\(\)\{var m=[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g, '');
  const el = { textContent: '' };
  const els = { 'legacy-title': { textContent: '' }, 'legacy-text': { textContent: '' } };
  const ctx = { replaced: null, title: '' };
  const location = { search, replace: (u) => { ctx.replaced = u; } };
  const document = { getElementById: (id) => els[id] || el, set title(t) { ctx.title = t; } };
  new Function('location', 'document', 'URLSearchParams', script)(location, document, URLSearchParams);
  return { ...ctx, heading: els['legacy-title'].textContent };
}

describe('renderLegacy', () => {
  const html = renderLegacy({ file: 'post.html', kind: 'post', list: 'Ver el blog', listHref: '/blog.html', map: { 'mi-post': '/articulos/mi-post/' } });

  test('un slug conocido redirige a la página nueva', () => {
    expect(run(html, '?slug=mi-post').replaced).toBe('/articulos/mi-post/');
  });

  test('un slug desconocido muestra "no encontrado" sin redirigir', () => {
    const r = run(html, '?slug=otro');
    expect(r.replaced).toBeNull();
    expect(r.heading).toMatch(/No encontramos/);
  });

  test('sin slug, o con un nombre heredado del objeto, también es "no encontrado"', () => {
    expect(run(html, '').replaced).toBeNull();
    expect(run(html, '?slug=constructor').replaced).toBeNull();
  });

  test('la página no se indexa', () => {
    expect(html).toMatch(/<meta name="robots" content="noindex">/);
  });
});
