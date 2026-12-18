/**
 * contacto.html: selector de canal, formulario de correo y formulario de
 * agenda con calificación (CONFIG.agenda.reglas) que abre Cal.com solo a
 * los prospectos calificados. El HTML lo genera scripts/build-pages.js.
 * Depende de config.js, components/analytics.js (trackEvent) y main.js
 * (getWhatsAppLink).
 */
document.addEventListener('DOMContentLoaded', function () {
      var form = document.getElementById('form-agenda');
      if (!form) return;

      var errorEl = document.getElementById('ag-error');
      var submitEl = document.getElementById('ag-submit');
      var pasoForm = document.getElementById('paso-formulario');
      var pasoCal = document.getElementById('paso-calendario');
      var pasoAlt = document.getElementById('paso-alternativa');

      var agendaCfg = (typeof CONFIG !== 'undefined' && CONFIG.agenda) ? CONFIG.agenda : {};
      var reglas = agendaCfg.reglas || {
        rolesValidos: ['decido', 'recomiendo'],
        plazosExcluidos: ['explorando'],
        presupuestosValidos: ['si', 'gestion']
      };
      var puntajes = agendaCfg.puntajes || {};

      // --- Canal de WhatsApp (los otros dos no salen del sitio) ---
      var canalWa = document.getElementById('canal-whatsapp');
      if (canalWa && typeof window.getWhatsAppLink === 'function') {
        canalWa.href = window.getWhatsAppLink();
      }

      // --- Textos legales desde config (aplican a los dos formularios) ---
      if (typeof CONFIG !== 'undefined' && CONFIG.legal) {
        if (CONFIG.legal.consentLabel) {
          document.querySelectorAll('.consent-label').forEach(function (el) {
            el.textContent = CONFIG.legal.consentLabel;
          });
        }
        document.querySelectorAll('.consent-link').forEach(function (el) {
          if (CONFIG.legal.privacidadUrl) el.href = CONFIG.legal.privacidadUrl;
          if (CONFIG.legal.consentLinkText) el.textContent = CONFIG.legal.consentLinkText;
        });
      }

      // ------------------------------------------------------------------
      // SELECTOR DE CANAL: las tarjetas intercambian el formulario de abajo
      // ------------------------------------------------------------------
      var panelCorreo = document.getElementById('panel-correo');
      var panelAgenda = document.getElementById('panel-agenda');
      var seccionForms = document.getElementById('formularios');

      var COPYS = {
        correo: {
          eyebrow: 'Correo',
          titulo: 'Escríbenos un mensaje',
          bajada: 'Cuéntanos tu duda y te respondemos al correo que nos dejes.'
        },
        agenda: {
          eyebrow: 'Agenda',
          titulo: 'Hablemos de tu proyecto',
          bajada: 'Cuéntanos qué necesitas en dos minutos. Con eso preparamos la conversación y no te hacemos perder el tiempo.'
        }
      };

      function cambiarModo(modo, hacerScroll) {
        panelCorreo.classList.toggle('hidden', modo !== 'correo');
        panelAgenda.classList.toggle('hidden', modo !== 'agenda');

        var copy = COPYS[modo];
        document.getElementById('form-eyebrow').textContent = copy.eyebrow;
        document.getElementById('form-titulo').textContent = copy.titulo;
        document.getElementById('form-bajada').textContent = copy.bajada;

        document.querySelectorAll('.canal-selector').forEach(function (btn) {
          var suyo = btn.getAttribute('data-modo');
          var activo = suyo === modo;
            btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
        });

        if (hacerScroll && seccionForms) {
          seccionForms.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      document.querySelectorAll('.canal-selector').forEach(function (btn) {
        btn.addEventListener('click', function () {
          cambiarModo(btn.getAttribute('data-modo'), true);
        });
      });

      cambiarModo('agenda', false);

      // ------------------------------------------------------------------
      // FORMULARIO DE CORREO
      // ------------------------------------------------------------------
      var formCorreo = document.getElementById('form-correo');
      var coError = document.getElementById('co-error');
      var coSubmit = document.getElementById('co-submit');
      var coExito = document.getElementById('co-exito');

      var correoDirecto = document.getElementById('correo-directo');
      if (correoDirecto && typeof CONFIG !== 'undefined' && CONFIG.contact && CONFIG.contact.email) {
        correoDirecto.href = 'mailto:' + CONFIG.contact.email;
        correoDirecto.textContent = CONFIG.contact.email;
      }

      formCorreo.addEventListener('submit', function (e) {
        e.preventDefault();
        coError.classList.add('hidden');

        var nombre = document.getElementById('co-nombre').value.trim();
        var email = document.getElementById('co-email').value.trim();
        var asunto = document.getElementById('co-asunto').value.trim();
        var mensaje = document.getElementById('co-mensaje').value.trim();
        var consent = document.getElementById('co-consent').checked;

        function errorCorreo(msg, id) {
          coError.textContent = msg;
          coError.classList.remove('hidden');
          var campo = document.getElementById(id);
          if (campo) campo.focus();
        }

        if (!nombre) return errorCorreo('Escribe tu nombre para continuar.', 'co-nombre');
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          return errorCorreo('Escribe un correo electrónico válido (ej. nombre@correo.com).', 'co-email');
        }
        if (!mensaje) return errorCorreo('Cuéntanos en qué podemos ayudarte.', 'co-mensaje');
        if (!consent) return errorCorreo('Necesitamos tu autorización para tratar tus datos antes de enviar.', 'co-consent');

        var endpointGeneral = (typeof CONFIG !== 'undefined' && CONFIG.contact && CONFIG.contact.formspree)
          ? CONFIG.contact.formspree.endpoint
          : '';

        if (!endpointGeneral) {
          return errorCorreo('El formulario no está disponible. Escríbenos por WhatsApp mientras lo arreglamos.', 'co-nombre');
        }

        var cuerpo = new FormData();
        cuerpo.append('nombre', nombre);
        cuerpo.append('email', email);
        cuerpo.append('asunto', asunto);
        cuerpo.append('mensaje', mensaje);
        cuerpo.append('consentimiento', 'Sí, autorizó el tratamiento de datos');
        cuerpo.append('origen', window.location.href);
        cuerpo.append('_subject', asunto ? ('Contacto: ' + asunto) : ('Contacto web de ' + nombre));

        coSubmit.disabled = true;
        coSubmit.style.opacity = '0.7';
        coSubmit.textContent = 'Enviando...';

        fetch(endpointGeneral, { method: 'POST', body: cuerpo, headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (!res.ok) throw new Error('Formspree respondió ' + res.status);
            formCorreo.classList.add('hidden');
            coExito.classList.remove('hidden');
            coExito.focus();
            if (typeof trackEvent === 'function') trackEvent('contacto_mensaje', { asunto: asunto });
          })
          .catch(function (err) {
            console.error('Error enviando el mensaje de contacto:', err);
            coSubmit.disabled = false;
            coSubmit.style.opacity = '1';
            coSubmit.textContent = 'Enviar mensaje';
            errorCorreo('No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.', 'co-nombre');
          });
      });

      /** Endpoint dedicado de agenda, con respaldo al general. */
      function endpointAgenda() {
        if (typeof CONFIG === 'undefined' || !CONFIG.contact || !CONFIG.contact.formspree) return '';
        var fs = CONFIG.contact.formspree;
        return fs.agenda || fs.endpoint || '';
      }

      /**
       * Decide si el prospecto califica para ocupar la agenda.
       * Las tres condiciones deben cumplirse (ver CONFIG.agenda.reglas).
       */
      function califica(datos) {
        return reglas.rolesValidos.indexOf(datos.rol) !== -1
          && reglas.plazosExcluidos.indexOf(datos.plazo) === -1
          && reglas.presupuestosValidos.indexOf(datos.presupuesto) !== -1;
      }

      /** Puntaje informativo 0-13 para priorizar el seguimiento comercial. */
      function calcularPuntaje(datos) {
        function p(tabla, valor) {
          return (puntajes[tabla] && puntajes[tabla][valor]) || 0;
        }
        return p('rol', datos.rol)
          + p('plazo', datos.plazo)
          + p('presupuesto', datos.presupuesto)
          + p('participantes', datos.participantes)
          + p('organizacion', datos.organizacion);
      }

      function mostrarError(msg, campoId) {
        errorEl.textContent = msg;
        errorEl.classList.remove('hidden');
        var campo = campoId ? document.getElementById(campoId) : null;
        if (campo) campo.focus();
      }

      function limpiarError() {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }

      /** Carga el embed de Cal.com y monta el calendario con datos prellenados. */
      function montarCalendario(datos) {
        var calLink = agendaCfg.calLink;
        var contenedor = document.getElementById('cal-inline');
        var respaldo = document.getElementById('cal-sin-configurar');

        if (!calLink) {
          // Sin calendario configurado: no dejamos al usuario en el vacío
          if (contenedor) contenedor.classList.add('hidden');
          if (respaldo) {
            respaldo.classList.remove('hidden');
            var wa = document.getElementById('cal-wa-fallback');
            if (wa && typeof window.getWhatsAppLink === 'function') {
              wa.href = window.getWhatsAppLink('Hola, acabo de llenar el formulario de agenda. Soy ' + datos.nombre + '.');
            }
          }
          console.warn('[agenda] CONFIG.agenda.calLink está vacío. Crea tu evento en cal.com y pégalo ahí (ej: "phymac/30min").');
          return;
        }

        /* Snippet oficial de Cal.com para embeds inline */
        (function (C, A, L) {
          var p = function (a, ar) { a.q.push(ar); };
          var d = C.document;
          C.Cal = C.Cal || function () {
            var cal = C.Cal;
            var ar = arguments;
            if (!cal.loaded) {
              cal.ns = {};
              cal.q = cal.q || [];
              d.head.appendChild(d.createElement('script')).src = A;
              cal.loaded = true;
            }
            if (ar[0] === L) {
              var api = function () { p(api, arguments); };
              var namespace = ar[1];
              api.q = api.q || [];
              if (typeof namespace === 'string') {
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ['initNamespace', namespace]);
              } else {
                p(cal, ar);
              }
              return;
            }
            p(cal, ar);
          };
        })(window, 'https://app.cal.com/embed/embed.js', 'init');

        window.Cal('init', { origin: agendaCfg.calOrigin || 'https://cal.com' });

        window.Cal('inline', {
          elementOrSelector: '#cal-inline',
          calLink: calLink,
          config: {
            layout: 'month_view',
            name: datos.nombre,
            email: datos.email
          }
        });

        // Evento de conversión final
        window.Cal('on', {
          action: 'bookingSuccessful',
          callback: function () {
            if (typeof trackEvent === 'function') {
              trackEvent('reunion_reservada', {
                necesidad: datos.necesidad,
                organizacion: datos.organizacion,
                puntaje: datos.puntaje
              });
            }
          }
        });
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        limpiarError();

        var datos = {
          nombre: document.getElementById('ag-nombre').value.trim(),
          email: document.getElementById('ag-email').value.trim(),
          whatsapp: document.getElementById('ag-whatsapp').value.trim(),
          organizacion: document.getElementById('ag-organizacion').value,
          rol: document.getElementById('ag-rol').value,
          necesidad: document.getElementById('ag-necesidad').value,
          participantes: document.getElementById('ag-participantes').value,
          plazo: document.getElementById('ag-plazo').value,
          presupuesto: document.getElementById('ag-presupuesto').value,
          mensaje: document.getElementById('ag-mensaje').value.trim(),
          consent: document.getElementById('ag-consent').checked
        };

        // --- Validación con mensajes claros ---
        // WhatsApp y participantes quedaron opcionales a propósito: con el
        // correo basta para responder, y exigir un número de personas antes
        // de haber hablado hacía el formulario más duro de lo necesario.
        if (!datos.nombre) return mostrarError('Escribe tu nombre para continuar.', 'ag-nombre');
        if (!datos.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.email)) {
          return mostrarError('Escribe un correo electrónico válido (ej. nombre@correo.com).', 'ag-email');
        }
        if (!datos.organizacion) return mostrarError('Cuéntanos desde dónde nos escribes.', 'ag-organizacion');
        if (!datos.rol) return mostrarError('Cuéntanos cómo participas en esta decisión.', 'ag-rol');
        if (!datos.necesidad) return mostrarError('Cuéntanos en qué te gustaría que trabajemos.', 'ag-necesidad');
        if (!datos.plazo) return mostrarError('Cuéntanos para cuándo lo tienes en mente.', 'ag-plazo');
        if (!datos.presupuesto) return mostrarError('Cuéntanos si ya tienen presupuesto para esto.', 'ag-presupuesto');
        if (!datos.consent) {
          return mostrarError('Necesitamos tu autorización para tratar tus datos antes de continuar.', 'ag-consent');
        }

        datos.califica = califica(datos);
        datos.puntaje = calcularPuntaje(datos);

        // --- Envío del lead (calificado o no: todo se guarda) ---
        var payload = new FormData();
        payload.append('nombre', datos.nombre);
        payload.append('email', datos.email);
        payload.append('whatsapp', datos.whatsapp);
        payload.append('organizacion', datos.organizacion);
        payload.append('rol', datos.rol);
        payload.append('necesidad', datos.necesidad);
        payload.append('participantes', datos.participantes);
        payload.append('plazo', datos.plazo);
        payload.append('presupuesto', datos.presupuesto);
        payload.append('mensaje', datos.mensaje);
        payload.append('consentimiento', 'Sí, autorizó el tratamiento de datos');
        payload.append('calificado', datos.califica ? 'SÍ' : 'NO');
        payload.append('puntaje', String(datos.puntaje) + '/13');
        payload.append('origen', window.location.href);
        payload.append('_subject', (datos.califica ? '[CALIFICADO] ' : '[Seguimiento] ') +
                                    'Solicitud de reunión: ' + datos.nombre);

        submitEl.disabled = true;
        submitEl.style.opacity = '0.7';
        submitEl.textContent = 'Enviando...';

        var endpoint = endpointAgenda();
        var envio = endpoint
          ? fetch(endpoint, { method: 'POST', body: payload, headers: { Accept: 'application/json' } })
          : Promise.reject(new Error('Sin endpoint de Formspree configurado'));

        envio
          .then(function (res) {
            if (!res.ok) throw new Error('Formspree respondió ' + res.status);
            avanzar(datos);
          })
          .catch(function (err) {
            console.error('Error enviando la solicitud de agenda:', err);
            submitEl.disabled = false;
            submitEl.style.opacity = '1';
            submitEl.textContent = 'Continuar';
            mostrarError('No pudimos enviar tus datos. Revisa tu conexión e inténtalo de nuevo.');
          });
      });

      /** Ramifica según el resultado de la calificación. */
      function avanzar(datos) {
        pasoForm.classList.add('hidden');

        if (datos.califica) {
          pasoCal.classList.remove('hidden');
          pasoCal.focus();
          if (typeof trackEvent === 'function') {
            trackEvent('agenda_calificado', {
              necesidad: datos.necesidad,
              organizacion: datos.organizacion,
              plazo: datos.plazo,
              puntaje: datos.puntaje
            });
          }
          montarCalendario(datos);
        } else {
          pasoAlt.classList.remove('hidden');
          pasoAlt.focus();
          var wa = document.getElementById('alt-wa');
          if (wa && typeof window.getWhatsAppLink === 'function') {
            wa.href = window.getWhatsAppLink('Hola, me interesa saber más sobre los programas de PhyMaC.');
          }
          if (typeof trackEvent === 'function') {
            trackEvent('agenda_no_calificado', {
              necesidad: datos.necesidad,
              organizacion: datos.organizacion,
              plazo: datos.plazo,
              puntaje: datos.puntaje
            });
          }
        }

        // Subimos hasta el encabezado del formulario, no al tope de la
        // página: el resultado queda justo debajo y no se pierde de vista.
        var seccion = document.getElementById('formularios');
        if (seccion) seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
