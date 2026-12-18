/**
 * ----------------------------------------------------------------------
 * COMPONENTE LEAD-FORM - CAPTURA DE DATOS A CAMBIO DE MATERIAL
 * PhyMaC Web Page
 * ----------------------------------------------------------------------
 * Bloque reutilizable "Descarga la guía": pide nombre, correo y rol con
 * consentimiento obligatorio (Ley 1581 de 2012) y, tras un envío exitoso,
 * revela el enlace de descarga en pantalla.
 *
 * Uso:
 *   contenedor.innerHTML = createLeadForm({ ...opciones });
 *   initLeadForm({ ...las mismas opciones });
 *
 * Depende de: config.js (endpoints y textos legales), analytics.js (trackEvent)
 */

/* --------------------------------------------------------------------
   Utilidades
   -------------------------------------------------------------------- */

/** Escapa HTML para interpolar texto en plantillas sin abrir XSS. */
function leadEscape(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

/**
 * Normaliza la URL del material. Los PDF subidos por el CMS llegan como
 * ruta del repo; los de Google Drive se convierten a descarga directa.
 */
function leadResolveArchivo(url) {
  if (!url) return '';
  if (url.indexOf('drive.google.com') === -1) return url;
  if (url.indexOf('/export') !== -1) return url;
  return url.replace(/\/view.*$/, '/export?format=pdf');
}

/** Endpoint de Formspree para materiales, con respaldo al general. */
function leadEndpoint() {
  if (typeof CONFIG === 'undefined' || !CONFIG.contact || !CONFIG.contact.formspree) return '';
  var fs = CONFIG.contact.formspree;
  return fs.materiales || fs.endpoint || '';
}

/** Lee un parámetro de la URL actual. */
function leadQueryParam(name) {
  try {
    return new URLSearchParams(window.location.search).get(name) || '';
  } catch (e) {
    return '';
  }
}

/** Datos recordados de una descarga anterior, para no repetir la fricción. */
function leadRecordado() {
  try {
    return JSON.parse(window.localStorage.getItem('phymac_lead') || '{}');
  } catch (e) {
    return {};
  }
}

function leadRecordar(datos) {
  try {
    window.localStorage.setItem('phymac_lead', JSON.stringify(datos));
  } catch (e) {
    /* localStorage bloqueado: seguimos sin recordar, no es crítico */
  }
}

/* --------------------------------------------------------------------
   Plantilla
   -------------------------------------------------------------------- */

var LEAD_ROLES = [
  { value: 'docente',     label: 'Docente' },
  { value: 'estudiante',  label: 'Estudiante' },
  { value: 'institucion', label: 'Institución educativa' },
  { value: 'otro',        label: 'Otro' }
];

/**
 * Genera el HTML del bloque de descarga.
 *
 * @param {Object} opts
 * @param {string} opts.id             ID único del bloque (obligatorio)
 * @param {string} opts.guiaTitulo     Título del material
 * @param {string} opts.guiaDescripcion Descripción del material
 * @param {string} opts.guiaPortada    Imagen de portada (opcional)
 * @param {string} opts.guiaArchivo    URL/ruta del archivo (obligatorio)
 * @param {string} opts.episodioSlug   Slug del episodio de origen
 * @param {string} opts.episodioTitulo Título del episodio de origen
 * @returns {string} HTML
 */
function createLeadForm(opts) {
  var o = opts || {};
  var id = o.id || 'lead-form';
  var recordado = leadRecordado();
  var privacidadUrl = '/privacidad.html';
  var consentLabel = 'Autorizo el tratamiento de mis datos personales conforme a la';
  var consentLinkText = 'política de privacidad';
  if (typeof CONFIG !== 'undefined' && CONFIG.legal) {
    privacidadUrl = '/' + String(CONFIG.legal.privacidadUrl || privacidadUrl).replace(/^\//, '');
    consentLabel = CONFIG.legal.consentLabel || consentLabel;
    consentLinkText = CONFIG.legal.consentLinkText || consentLinkText;
  }
  function campo(name, label, input, req, full) {
    return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '-' + name + '">' + label +
      (req ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="help">(opcional)</span>') + '</label>' + input + '</div>';
  }
  var portada = o.guiaPortada
    ? '<div class="lead-cover"><img src="' + leadEscape(o.guiaPortada) + '" alt="" onerror="this.parentNode.style.display=\'none\'"></div>'
    : '';
  return '' +
  '<section class="lead-box" aria-labelledby="' + id + '-titulo">' + portada +
    '<div class="lead-body">' +
      '<span class="eyebrow">Material descargable · gratis</span>' +
      '<h2 id="' + id + '-titulo">' + leadEscape(o.guiaTitulo || 'Descarga la guía de este episodio') + '</h2>' +
      '<p class="lead-desc">' + leadEscape(o.guiaDescripcion || 'Déjanos tus datos y te damos acceso inmediato al material.') + '</p>' +
      '<form id="' + id + '-form" class="lead-form" novalidate>' +
        campo('nombre', 'Tu nombre', '<input type="text" id="' + id + '-nombre" name="nombre" required autocomplete="name" value="' + leadEscape(recordado.nombre || '') + '">', true) +
        campo('email', 'Correo electrónico', '<input type="email" id="' + id + '-email" name="email" required autocomplete="email" value="' + leadEscape(recordado.email || '') + '">', true) +
        campo('rol', '¿Cuál es tu rol?', '<select id="' + id + '-rol" name="rol" required><option value="">Selecciona una opción</option>' +
          LEAD_ROLES.map(function (r) {
            return '<option value="' + r.value + '"' + (recordado.rol === r.value ? ' selected' : '') + '>' + r.label + '</option>';
          }).join('') + '</select>', true) +
        campo('institucion', 'Institución', '<input type="text" id="' + id + '-institucion" name="institucion" autocomplete="organization" value="' + leadEscape(recordado.institucion || '') + '" placeholder="Ej. Colegio San José">', false) +
        '<label class="consent"><input type="checkbox" id="' + id + '-consent" name="consentimiento" value="si" required>' +
          '<span>' + leadEscape(consentLabel) + ' <a href="' + leadEscape(privacidadUrl) + '" target="_blank" rel="noopener noreferrer">' + leadEscape(consentLinkText) + '</a>. <span class="req" aria-hidden="true">*</span></span></label>' +
        '<p id="' + id + '-error" role="alert" aria-live="assertive" class="status err hidden"></p>' +
        '<button type="submit" id="' + id + '-submit" class="button">Quiero la guía</button>' +
        '<p class="help full" style="text-align:center">Usamos tus datos solo para enviarte material educativo. Puedes pedir su eliminación cuando quieras.</p>' +
      '</form>' +
      '<div id="' + id + '-exito" class="hidden" tabindex="-1">' +
        '<p class="status ok"><strong>¡Listo! Tu material está abajo.</strong><br>Gracias por dejarnos tus datos. Descárgalo cuando quieras.</p>' +
        '<p style="margin-top:1rem"><a id="' + id + '-descarga" class="button" href="#" target="_blank" rel="noopener noreferrer">Descargar el material</a></p>' +
      '</div>' +
    '</div>' +
  '</section>';
}

/**
 * Conecta el formulario generado por createLeadForm con Formspree.
 * @param {Object} opts Las mismas opciones que se pasaron a createLeadForm
 */
function initLeadForm(opts) {
  var o = opts || {};
  var id = o.id || 'lead-form';

  var form = document.getElementById(id + '-form');
  if (!form) return;

  var errorEl = document.getElementById(id + '-error');
  var submitEl = document.getElementById(id + '-submit');
  var exitoEl = document.getElementById(id + '-exito');
  var descargaEl = document.getElementById(id + '-descarga');
  var archivoUrl = leadResolveArchivo(o.guiaArchivo);

  function mostrarError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
  }

  function limpiarError() {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }

  function revelarDescarga() {
    form.classList.add('hidden');
    if (!exitoEl) return;
    exitoEl.classList.remove('hidden');
    if (descargaEl && archivoUrl) descargaEl.href = archivoUrl;
    exitoEl.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    limpiarError();

    var nombre = form.querySelector('[name="nombre"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var rol = form.querySelector('[name="rol"]').value;
    var institucion = form.querySelector('[name="institucion"]').value.trim();
    var consent = form.querySelector('[name="consentimiento"]').checked;

    // Validación explícita: mensajes claros en vez del tooltip del navegador
    if (!nombre) { mostrarError('Escribe tu nombre para continuar.'); form.querySelector('[name="nombre"]').focus(); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      mostrarError('Escribe un correo electrónico válido (ej. nombre@correo.com).');
      form.querySelector('[name="email"]').focus();
      return;
    }
    if (!rol) { mostrarError('Cuéntanos cuál es tu rol.'); form.querySelector('[name="rol"]').focus(); return; }
    if (!consent) {
      mostrarError('Necesitamos tu autorización para tratar tus datos antes de entregarte el material.');
      form.querySelector('[name="consentimiento"]').focus();
      return;
    }

    var endpoint = leadEndpoint();
    if (!endpoint || !archivoUrl) {
      mostrarError('Este material no está disponible por ahora. Escríbenos y te lo hacemos llegar.');
      return;
    }

    var datos = new FormData();
    datos.append('nombre', nombre);
    datos.append('email', email);
    datos.append('rol', rol);
    datos.append('institucion', institucion);
    datos.append('consentimiento', 'Sí, autorizó el tratamiento de datos');
    datos.append('episodio', o.episodioTitulo || '');
    datos.append('episodio_slug', o.episodioSlug || '');
    datos.append('material', o.guiaTitulo || '');
    datos.append('origen', window.location.href);
    datos.append('utm_source', leadQueryParam('utm_source'));
    datos.append('_subject', 'Nueva descarga: ' + (o.guiaTitulo || 'material PhyMaC'));

    submitEl.disabled = true;
    submitEl.style.opacity = '0.7';
    var textoOriginal = submitEl.innerHTML;
    submitEl.textContent = 'Enviando...';

    fetch(endpoint, { method: 'POST', body: datos, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('Formspree respondió ' + res.status);
        leadRecordar({ nombre: nombre, email: email, rol: rol, institucion: institucion });

        if (typeof trackEvent === 'function') {
          trackEvent('lead_material', {
            episodio: o.episodioSlug || '',
            material: o.guiaTitulo || '',
            rol: rol
          });
        }
        revelarDescarga();
      })
      .catch(function (err) {
        console.error('Error enviando el lead:', err);
        submitEl.disabled = false;
        submitEl.style.opacity = '1';
        submitEl.innerHTML = textoOriginal;
        mostrarError('No pudimos enviar tus datos. Revisa tu conexión e inténtalo de nuevo.');
      });
  });
}
