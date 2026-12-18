# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running Locally

Content is authored as Markdown and compiled into JS data files, so run the build before serving:

```bash
npm install
npm run build          # data files + every HTML page
python -m http.server 8000
```

Individual builds: `npm run build:<blog|episodios|recursos|editorial|institutional|pages|sitemap>`. The sitemap must run last — it checks which pages exist. Tests: `npm test` (Jest, covers the build scripts).

## Architecture Overview

**Static site generated at build time.** No framework, no backend; a few small browser scripts for forms and filters.

Netlify runs `npm install && npm run build` (see `netlify.toml`), which regenerates the data files from `content/` on every deploy. That is why editing in the CMS is enough to publish — no code changes needed.

### Data Flow

Two sources of truth:

- **`config.js`** — site chrome and settings (menu, contact, brand copy, agenda scoring, analytics IDs, legal links). Changes propagate everywhere.
- **`content/**/*.md`** — editorial content, managed through Decap CMS.

```
content/blog/*.md      → scripts/build-blog.js      → blog-data.js      (const BLOG_POSTS)
content/episodios/*.md → scripts/build-episodios.js → episodios-data.js (const EPISODIOS)
episodios-data.js      → scripts/build-recursos.js  → recursos/<slug>/index.html (guide pages)
both data files        → scripts/build-editorial-pages.js → articulos/<slug>/, episodios/<slug>/
content/institucional.js → scripts/build-institutional.js → colegios/, consultoria-educativa/, experiencias/,
                           metodologia/, recursos/index.html, equipo/, solicitar-propuesta/
content/paginas.js + data → scripts/build-pages.js  → index, blog, profes, biblioteca, contacto, servicios,
                           publicaciones, privacidad, post.html, episodio.html (root .html files)
everything             → scripts/build-sitemap.js   → sitemap.xml
```

### One rendering system

- **Every HTML page is generated.** Root pages (`index.html`, `blog.html`, `contacto.html`, …) and subfolder pages (institutional, articles, episodes, guides) are static HTML built by the scripts above. Never hand-edit a generated `.html`: edit the content file or the builder and run `npm run build`.
- All share `scripts/lib/layout.js` (head, header, footer, JSON-LD, nav from `CONFIG.menu`) and `institutional.css`. The CSS URL carries a content hash (`?v=`), so style changes are picked up without cache problems. There is no Tailwind.
- `content/institucional.js` and `content/paginas.js` pages are lists of typed blocks (`hero`, `hero-simple`, `cards`, `steps`, `formats`, `split`, `cases`, `stats`, `gallery`, `episodes`, `guides`, `posts`, `latestEpisodes`, `table`, `faq`, `cta`); each type has its renderer in `build-institutional.js` (`R`). Pages with their own logic (blog, profes, biblioteca, contacto, privacidad, legacy redirects) are templates in `build-pages.js`.
- Copy must stick to documented facts (blog posts, episodes, publications) — no invented figures, testimonials or certifications. Counts on the homepage are computed from the data.
- The privacy policy text lives in `content/paginas/privacidad.html`.
- Photos are web-sized copies in `imagenes/web/` (made with `sips`, ~1400px). Netlify does not resize images: add new ones there already optimized.

Every page loads, at the end of `<body>`: `config.js` → `components/analytics.js` → `main.js` (`getWhatsAppLink()`, `formatDate()`) → page scripts. Interactive pieces that stay client-side: `contacto.js` (channel switch, message form, qualification form, Cal.com), `components/lead-form.js` + `episodios-data.js` + `episodios.js` (library download modal), and short inline filters on blog and biblioteca.

### Key Files

| File | Role |
|------|------|
| `config.js` | Master config: logo, contact, WhatsApp, menu, publications, services, serie, agenda, analytics, legal |
| `content/institucional.js` | Copy and structure of the institutional pages |
| `content/paginas.js` | Copy and structure of homepage, servicios, publicaciones |
| `scripts/build-pages.js` | Root pages: blocks + blog, profes, biblioteca, contacto, privacidad, legacy redirects |
| `contacto.js` | Contact page logic: qualification rules (`CONFIG.agenda`), Formspree, Cal.com embed |
| `scripts/lib/layout.js` | Shared head/header/footer for every generated page |
| `institutional.css` | Design system of the generated pages (same brand tokens) |
| `main.js` | Smooth scroll, `getWhatsAppLink()`, `formatDate()` |
| `blog-data.js` / `episodios-data.js` / `sitemap.xml` | **Auto-generated — do not edit by hand** |
| `episodios.js` | Browser helpers for the library modal (`epFindBySlug`, `epEscape`) |
| `components/lead-form.js` | Reusable email-gated download block (`createLeadForm` / `initLeadForm`) |
| `components/analytics.js` | GA4 + Meta Pixel loader and `trackEvent()`; inert when no IDs are configured |
| `admin/config.yml` | Decap CMS: collections, drafts (editorial workflow), Spanish UI, ASCII slugs |
| `admin/index.html` | Branded entry screen, Decap (pinned version, `CMS_MANUAL_INIT`), site-styled previews, and a tagger that copies Decap's component names to `dc-*` classes |
| `admin/admin.css` | PhyMaC theme for the Decap UI, keyed on `#nc-root .dc-<Component>`. After a Decap upgrade, recheck the panel: a renamed component just loses its styling |

### Pages

- `index.html` — Homepage: hero, STEM method, window onto the 3 latest blog posts
- `blog.html` — Blog listing with category filter; articles live at `/articulos/<slug>/`
- `post.html?slug=` / `episodio.html?slug=` — legacy links only: redirect to the new URL, or show "not found"
- `profes.html` — "Hablando con profes" series landing; episodes live at `/episodios/<slug>/`
- `biblioteca.html` — Library of downloadable materials, built from the episodes collection
- `contacto.html` — Contact channels + qualification form gating a Cal.com calendar
- `servicios.html` — Services page
- `publicaciones.html` — Publications/books page
- `privacidad.html` — Privacy policy (Ley 1581 de 2012)

`robots.txt` is static and hardcodes the domain; `sitemap.xml` is generated from `CONFIG.site.url`. Change the domain and both need updating.

Both `post.html` and `episodio.html` must render "not found" for an unknown slug — never fall back to other content (tested in `scripts/__tests__/build-pages.test.js`).

### Brand Identity

- Electric Blue: `#2962FF` (primary, links, borders)
- Safety Orange: `#FF6D00` (CTAs, accents)
- Carbon Grey: `#212121` (body text)
- Lab White: `#F5F5F5` (backgrounds)
- Fonts: Montserrat 800 (display) + Open Sans (body) via Google Fonts CDN

Styling is `institutional.css` only (tokens in `:root`). The nav switches to the full-screen mobile menu below 1100px. Keep the nav to page-level destinations; secondary links live in the footer.

### Content Systems

**Blog** — `content/blog/*.md`. Frontmatter: `title`, `slug`, `author`, `date`, `category`, `image`, `summary`, `pdf_url`; body is the article. New posts get ASCII file names (Decap `slug.encoding: ascii`); the file name, or the `slug` field when present, is the URL.

**Episodes** — `content/episodios/*.md`. Frontmatter carries everything, including the body (`contenido`, a markdown widget). Notable build rules in `scripts/build-episodios.js`: `youtube_id` accepts a bare ID or any YouTube URL; an episode marked `publicado` without a video is downgraded to `proximamente`; `guia` is `null` unless `guia_archivo` is set.

**Library** — not a separate content type. `biblioteca.html` lists every episode whose guide is present and `guia_publica`. Adding an episode with a guide makes it appear automatically.

### Lead Capture

Downloads are email-gated: `components/lead-form.js` requires name, email, role and an explicit consent checkbox, POSTs to Formspree, then reveals the download link on screen. The same component powers the episode page block and the library modal.

`CONFIG.contact.formspree` has one endpoint per submission type — `endpoint` (messages), `materiales` (guide downloads) and `agenda` (meeting requests) — so each inbox answers a different question. An empty one falls back to `endpoint`.

Forms: the message and meeting forms on `contacto.html`, and the institutional proposal form on `/solicitar-propuesta/`. The footer carries no call to action — just social links, site links and the copyright line.

Every capture point must keep the consent checkbox and the link to `privacidad.html` — this is a legal requirement (Ley 1581 de 2012), not a UX choice.

### External Integrations

- **Decap CMS**: `/admin/`, backend `git-gateway` on `PacTal/PhyMaC_web_page`. `publish_mode: editorial_workflow`: saving creates a draft branch + PR and a Netlify Deploy Preview; only "Publicar" merges to main. `local_backend: true` lets `npx decap-server` edit local files at `localhost:8000/admin/`. Note: `media_folder` is deliberately global-only — Decap resolves collection-level `media_folder` relative to the entry file, which silently breaks upload paths.
- **Formspree**: endpoints in `CONFIG.contact.formspree`
- **Cal.com**: `CONFIG.agenda.calLink` (e.g. `"phymac/30min"`); the embed loads only for qualified prospects, and `contacto.html` falls back to WhatsApp when the link is empty
- **WhatsApp**: `CONFIG.contact.whatsapp`; use `getWhatsAppLink()` from `main.js`
- **Analytics**: `CONFIG.analytics.ga4Id` / `metaPixelId`. Events: `lead_material`, `agenda_calificado`, `agenda_no_calificado`, `reunion_reservada`
