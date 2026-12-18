/**
 * ----------------------------------------------------------------------
 * MAIN.JS - SCRIPT PRINCIPAL
 * PhyMaC Web Page
 * ----------------------------------------------------------------------
 * Carga la configuración e inicializa componentes modulares
 */

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Verificar que CONFIG esté disponible
  if (typeof CONFIG === 'undefined') {
    console.error('CONFIG no está definido. Asegúrate de cargar config.js antes de main.js');
    return;
  }

  // Inicializar header
  initHeader();
  
  // Inicializar footer
  initFooter();
  
  // Inicializar scroll suave
  initSmoothScroll();
  
  // Inicializar animaciones al hacer scroll
  initScrollAnimations();
});

/**
 * Inicializar el header
 */
function initHeader() {
  const headerContainer = document.getElementById('header-container');
  if (headerContainer && typeof createHeader === 'function') {
    headerContainer.innerHTML = createHeader();
    // Inicializar comportamiento del header (menú móvil)
    if (typeof initHeaderBehavior === 'function') {
      initHeaderBehavior();
    }
  }
}

/**
 * Inicializar el footer
 */
function initFooter() {
  const footerContainer = document.getElementById('footer-container');
  if (footerContainer && typeof createFooter === 'function') {
    footerContainer.innerHTML = createFooter();
    // Inicializar comportamiento del footer (formulario)
    if (typeof initFooterBehavior === 'function') {
      initFooterBehavior();
    }
  }
}

/**
 * Inicializar scroll suave para enlaces internos
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80; // Altura del navbar
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
      }
    });
  });
}

/**
 * Inicializar animaciones al hacer scroll
 */
function initScrollAnimations() {
  const items = document.querySelectorAll('.scroll-animate');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach(el => { el.style.opacity = '1'; });
    return;
  }
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observar elementos con clase 'scroll-animate'
  items.forEach(el => {
    observer.observe(el);
  });
}

/**
 * Función auxiliar para generar enlace de WhatsApp con mensaje personalizado
 * Disponible globalmente
 */
window.getWhatsAppLink = function(message = null) {
  if (typeof CONFIG === 'undefined') {
    console.error('CONFIG no está definido');
    return '#';
  }
  const defaultMessage = message || CONFIG.contact.whatsapp.defaultMessage;
  return `https://wa.me/${CONFIG.contact.whatsapp.number}?text=${encodeURIComponent(defaultMessage)}`;
};

/**
 * Función auxiliar para formatear fechas
 * Disponible globalmente
 * Si el día es 1, solo muestra mes y año
 */
window.formatDate = function(dateString) {
  const date = new Date(dateString);
  const day = date.getDate();
  if (day === 1) {
    const options = { year: 'numeric', month: 'long' };
    return date.toLocaleDateString('es-ES', options);
  } else {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-ES', options);
  }
};


/* Fotos sin recortar: si el marco de una foto le corta más de ~15 % (caras, cabezas),
   la foto se muestra completa y el espacio que sobra se llena con la misma foto desenfocada. */
(function () {
  const KEEP = 0.85;
  const check = (im) => {
    if (!im.naturalWidth || im.closest('.team-photo, .brand, header, footer')) return;
    const r = im.getBoundingClientRect(); if (r.width < 80 || r.height < 60) return;
    if (getComputedStyle(im).objectFit !== 'cover' && !im.classList.contains('img-fit')) return;
    const nr = im.naturalWidth / im.naturalHeight, br = r.width / r.height;
    const keep = Math.min(nr, br) / Math.max(nr, br), host = im.parentElement;
    const fit = keep < KEEP;
    im.classList.toggle('img-fit', fit); host.classList.toggle('fit-host', fit);
    if (fit) host.style.setProperty('--fit', `url("${im.currentSrc || im.src}")`);
  };
  const all = () => document.querySelectorAll('main img').forEach(check);
  document.querySelectorAll('main img').forEach((im) => { if (im.complete) check(im); });
  // también las fotos que llegan después (lazy o tarjetas que arma otro script)
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG' && e.target.closest('main')) check(e.target); }, true);
  let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(all, 150); });
})();
