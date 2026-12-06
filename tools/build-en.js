// Genera /en/index.html a partir de index.html y del diccionario I18N.en de script.js.
// Uso (desde la raíz del proyecto):  node tools/build-en.js
// Vuelve a correrlo cada vez que cambies textos en index.html o en script.js.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const SITE = 'https://hagalelabs.dev';
const js = fs.readFileSync(path.join(root, 'script.js'), 'utf8');

function grab(name) {
  const start = js.indexOf('var ' + name + ' = ');
  if (start < 0) throw new Error('No encontré ' + name + ' en script.js');
  let i = js.indexOf('{', start), depth = 0, inStr = false, q = '';
  for (let k = i; k < js.length; k++) {
    const ch = js[k];
    if (inStr) { if (ch === '\\') { k++; continue; } if (ch === q) inStr = false; continue; }
    if (ch === '"' || ch === "'") { inStr = true; q = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return JSON.parse(js.slice(i, k + 1));
  }
  throw new Error('No pude leer ' + name);
}
const I18N = grab('I18N');
const EXTRA = grab('EXTRA');
const en = I18N.en, enx = EXTRA.en;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => esc(s).replace(/"/g, '&quot;');
let h = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let missing = [];

// Textos con data-i18n (solo texto plano dentro del elemento)
h = h.replace(/(<[a-z0-9]+\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<)/gi, (m, open, key, text, lt) => {
  if (en[key] == null) { missing.push(key); return m; }
  return open + esc(en[key]) + lt;
});
// aria-label traducidos
h = h.replace(/(<[^>]*\bdata-i18n-aria="([^"]+)"[^>]*>)/g, (tag, _o, key) => {
  if (en[key] == null) { missing.push(key); return tag; }
  return tag.replace(/aria-label="[^"]*"/, 'aria-label="' + escAttr(en[key]) + '"');
});

const swap = (a, b) => { if (!h.includes(a)) throw new Error('No encontré: ' + a.slice(0, 80)); h = h.split(a).join(b); };
swap('<html lang="es">', '<html lang="en">');
h = h.replace(/<title>[^<]*<\/title>/, '<title>' + esc(enx.title) + '</title>');
h = h.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + escAttr(enx.desc) + '">');
swap('<link rel="canonical" href="' + SITE + '/">', '<link rel="canonical" href="' + SITE + '/en/">');
swap('<meta property="og:locale" content="es_CO">\n<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="es_CO">');
swap('<meta property="og:url" content="' + SITE + '/">', '<meta property="og:url" content="' + SITE + '/en/">');
h = h.replace(/(<meta property="og:title" content=")[^"]*(">)/, '$1' + escAttr(enx.ogTitle) + '$2');
h = h.replace(/(<meta property="og:description" content=")[^"]*(">)/, '$1' + escAttr(enx.ogDesc) + '$2');
h = h.replace(/(<meta name="twitter:title" content=")[^"]*(">)/, '$1' + escAttr(enx.ogTitle) + '$2');
h = h.replace(/(<meta name="twitter:description" content=")[^"]*(">)/, '$1' + escAttr(enx.ogDesc) + '$2');
h = h.replace(/(<meta property="og:image:alt" content=")[^"]*(">)/, '$1' + escAttr(enx.ogAlt) + '$2');

// Textos alternativos de imágenes
h = h.replace(/(<img[^>]*data-i18n-alt="([^"]+)"[^>]*>)/g, (tag, _o, key) => {
  if (en[key] == null) { missing.push(key); return tag; }
  return tag.replace(/ alt="[^"]*"/, ' alt="' + escAttr(en[key]) + '"');
});

// Rutas relativas: la página vive un nivel más abajo
h = h.replace(/(\s(?:href|src)=")(?!https?:|\/|#|mailto:|\.\.\/|data:)([^"]+)"/g, (m, pre, url) => {
  if (url === './' ) return m;            // el propio selector EN
  if (url === 'en/') return pre + './"';  // EN -> esta misma página
  return pre + '../' + url + '"';
});
// selector de idioma: ES apunta a la raíz y EN queda activo
swap('<a href="./" hreflang="es" lang="es" data-lang="es" class="is-active" aria-current="page">', '<a href="../" hreflang="es" lang="es" data-lang="es">');
swap('<a href="./" hreflang="en" lang="en" data-lang="en">', '<a href="./" hreflang="en" lang="en" data-lang="en" class="is-active" aria-current="page">');

// Páginas de servicio: en inglés tienen su propia ruta
for (const s of require('./services-data')) h = h.split('href="../' + s.es.slug + '/"').join('href="' + s.en.slug + '/"');

h = h.split('href="/privacidad/"').join('href="/en/privacy/"');

// Enlaces de WhatsApp con el mensaje en inglés
const waEn = 'https://wa.me/573057414408?text=' + encodeURIComponent(enx.wa);
h = h.replace(/https:\/\/wa\.me\/573057414408\?text=[^"]*/g, waEn);

// Datos estructurados: idioma de la página
h = h.replace('"inLanguage": ["es", "en"]', '"inLanguage": ["en", "es"]');
h = h.replace('<!-- Generado -->', '');
h = h.replace('<head>', '<head>\n<!-- Generado por tools/build-en.js a partir de index.html. No lo edites a mano. -->');

if (missing.length) { console.error('Faltan traducciones en I18N.en: ' + [...new Set(missing)].join(', ')); process.exit(1); }
fs.mkdirSync(path.join(root, 'en'), { recursive: true });
fs.writeFileSync(path.join(root, 'en', 'index.html'), h);
console.log('en/index.html generado');
