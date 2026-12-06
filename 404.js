/* Hágale Labs — redirecciones para rutas que no existen.
   GitHub Pages sirve 404.html para cualquier ruta desconocida; este script
   manda las direcciones conocidas (o viejas) a su sección y deja el 404
   solo para lo que de verdad no existe. */
(function () {
  var path = decodeURIComponent(location.pathname).toLowerCase().replace(/\/index\.html?$/, '/').replace(/\/+$/, '');
  var isEn = /^\/en(\/|$)/.test(path);
  var base = isEn ? '/en/' : '/';
  var slug = path.replace(/^\/(en|es)(?=\/|$)/, '').replace(/^\//, '').split('/')[0];

  var MAP = {
    '': '',
    'inicio': '', 'home': '', 'index': '',
    'servicios': '#servicios', 'services': '#servicios', 'service': '#servicios',
    'proyectos': '#proyectos', 'portafolio': '#proyectos', 'portfolio': '#proyectos', 'work': '#proyectos', 'trabajos': '#proyectos',
    'toctoc': '#proyectos', 'credique': '#proyectos', 'apnea': '#proyectos',
    'trayectoria': '#trayectoria', 'experiencia': '#trayectoria', 'experience': '#trayectoria', 'stack': '#trayectoria', 'about': '#trayectoria', 'sobre-mi': '#trayectoria',
    'contacto': '#cotizar', 'contact': '#cotizar', 'cotizar': '#cotizar', 'cotizacion': '#cotizar', 'quote': '#cotizar', 'whatsapp': '#cotizar'
  };

  if (Object.prototype.hasOwnProperty.call(MAP, slug)) {
    location.replace(base + MAP[slug] + location.search);
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var shown = isEn ? 'en' : 'es';
    document.documentElement.lang = shown;
    if (isEn) document.title = "Page not found | Hágale Labs";
    document.querySelectorAll('[data-nf]').forEach(function (el) { el.hidden = el.getAttribute('data-nf') !== shown; });
    var label = location.pathname.replace(/^\//, '') || '/';
    document.querySelectorAll('.nf-path').forEach(function (el) { el.textContent = label.length > 40 ? label.slice(0, 40) + '…' : label; });
  });
})();
