// Genera las páginas de servicio en español (/<slug>/) e inglés (/en/<slug>/)
// a partir de tools/services-data.js, y actualiza sitemap.xml.
// Uso (desde la raíz, DESPUÉS de node tools/build-en.js):  node tools/build-services.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const SITE = 'https://hagalelabs.dev';
const PHONE = '573057414408';
const SERVICES = require('./services-data');
const TODAY = new Date().toISOString().slice(0, 10);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const attr = s => esc(s).replace(/"/g, '&quot;');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const between = (s, a, b, label) => {
  const i = s.indexOf(a); if (i < 0) throw new Error('No encontré ' + label);
  const j = s.indexOf(b, i); if (j < 0) throw new Error('No encontré el cierre de ' + label);
  return s.slice(i, j + b.length);
};

const HOME = { es: read('index.html'), en: read('en/index.html') };
const SHARED = {};
for (const L of ['es', 'en']) {
  const h = HOME[L];
  SHARED[L] = {
    head: between(h, '<meta http-equiv="Content-Security-Policy"', '<meta name="referrer" content="strict-origin-when-cross-origin">', 'CSP'),
    goat: between(h, '<script data-goatcounter=', '</script>', 'GoatCounter'),
    brand: between(h, '<svg class="brand-mark"', '</a>', 'marca').replace(/<\/a>$/, ''),
    footer: between(h, '<footer id="contacto"', '</footer>', 'footer'),
    waBar: between(h, '<a class="wa-bar', '</a>', 'barra WhatsApp')
  };
}

const T = {
  es: {
    home: '/', nav: [['/#servicios', 'Servicios'], ['/#proyectos', 'Proyectos'], ['/#trayectoria', 'Trayectoria']],
    crumbHome: 'Inicio', crumbSvc: 'Servicios', lang: 'Idioma / Language',
    direct: 'o escríbeme directo por WhatsApp', note: 'Diagnóstico gratuito · Sin compromiso',
    related: 'Otros servicios', relatedLead: 'Muchos proyectos combinan varios. Te ayudo a elegir.',
    see: 'Ver servicio', locale: 'es_CO', altLocale: 'en_US', ogAlt: 'Hágale Labs — Kevin Gutiérrez, desarrollador de software en Medellín',
    waLabel: 'WhatsApp', provider: 'Hágale Labs', area: 'Colombia y Latinoamérica'
  },
  en: {
    home: '/en/', nav: [['/en/#servicios', 'Services'], ['/en/#proyectos', 'Work'], ['/en/#trayectoria', 'Experience']],
    crumbHome: 'Home', crumbSvc: 'Services', lang: 'Idioma / Language',
    direct: 'or message me directly on WhatsApp', note: 'Free diagnosis · No commitment',
    related: 'Other services', relatedLead: 'Many projects combine several. I’ll help you choose.',
    see: 'See service', locale: 'en_US', altLocale: 'es_CO', ogAlt: 'Hágale Labs — Kevin Gutiérrez, software developer in Medellín',
    waLabel: 'WhatsApp', provider: 'Hágale Labs', area: 'Colombia and Latin America'
  }
};

const url = (L, s) => SITE + (L === 'en' ? '/en/' : '/') + s[L].slug + '/';
const rel = (L, s) => (L === 'en' ? '/en/' : '/') + s[L].slug + '/';
const svg = (inner, size = 28, sw = 2) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const ARROW = svg('<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>', 18, 2.4);
const CHEVRON = '<svg class="pillar-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
const CHECK = svg('<path d="M20 6 9 17l-5-5"/>', 18, 2.6);
const OUT = svg('<path d="M7 17 17 7"/><path d="M7 7h10v10"/>', 16, 2.4);

function jsonLd(L, s) {
  const d = s[L], t = T[L];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', '@id': url(L, s) + '#service', name: d.name, description: d.desc, url: url(L, s),
        serviceType: d.name, inLanguage: L,
        provider: { '@type': 'ProfessionalService', '@id': SITE + '/#service', name: 'Hágale Labs', url: SITE + '/', telephone: '+57 305 741 4408' },
        areaServed: [{ '@type': 'Country', name: 'Colombia' }, t.area.split(' ').pop()],
        availableLanguage: ['es', 'en']
      },
      {
        '@type': 'FAQPage', '@id': url(L, s) + '#faq', inLanguage: L,
        mainEntity: d.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.crumbHome, item: SITE + t.home },
          { '@type': 'ListItem', position: 2, name: t.crumbSvc, item: SITE + t.home + '#servicios' },
          { '@type': 'ListItem', position: 3, name: d.name, item: url(L, s) }
        ]
      }
    ]
  };
}

function page(L, s) {
  const d = s[L], t = T[L], sh = SHARED[L], other = L === 'es' ? 'en' : 'es';
  const wa = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(d.wa);
  const where = 'svc_' + s.id;
  let footer = sh.footer.replace('<form class="qualify" id="cotizar" novalidate>', `<form class="qualify" id="cotizar" novalidate data-preselect="need:${s.need}">`);
  if (footer === sh.footer) throw new Error('No pude marcar el formulario');
  const waBar = sh.waBar.replace(/data-where="[^"]*"/, `data-where="${where}_barra"`).replace(/href="https:\/\/wa\.me\/[^"]*"/, `href="${attr(wa)}"`);
  const related = SERVICES.filter(o => o !== s).map(o =>
    `<a class="pillar related-link" href="${rel(L, o)}" data-track="${where}_rel"><span class="pillar-icon">${svg(o.icon)}</span><span class="pillar-text"><span class="pillar-label">${esc(o[L].name)}</span><span class="pillar-sub">${esc(o[L].short)}</span></span>${CHEVRON}</a>`).join('\n        ');

  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<!-- Generado por tools/build-services.js a partir de tools/services-data.js. No lo edites a mano. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sh.head}
<title>${esc(d.title)}</title>
<meta name="description" content="${attr(d.desc)}">
<meta name="author" content="Kevin Andrés Gutiérrez">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url(L, s)}">
<link rel="alternate" hreflang="es" href="${url('es', s)}">
<link rel="alternate" hreflang="en" href="${url('en', s)}">
<link rel="alternate" hreflang="x-default" href="${url('es', s)}">
<meta name="theme-color" content="#0e2638">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hágale Labs">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${t.altLocale}">
<meta property="og:url" content="${url(L, s)}">
<meta property="og:title" content="${attr(d.title)}">
<meta property="og:description" content="${attr(d.desc)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(d.title)}">
<meta name="twitter:description" content="${attr(d.desc)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script type="application/ld+json">
${JSON.stringify(jsonLd(L, s), null, 2)}
</script>
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
${sh.goat}
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JTTG1E0RCR"></script>
<script src="/ga.js"></script>
</head>
<body class="svc-page" data-svc="${s.id}" data-wa="${attr(d.wa)}">

<header class="header">
  <div class="container header-inner">
    <a href="${t.home}" class="brand">${sh.brand}</a>
    <nav class="nav">
      ${t.nav.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('\n      ')}
    </nav>
    <nav class="lang" aria-label="${t.lang}">
      ${L === 'es'
        ? `<a href="${rel('es', s)}" hreflang="es" lang="es" class="is-active" aria-current="page">ES</a><a href="${rel('en', s)}" hreflang="en" lang="en">EN</a>`
        : `<a href="${rel('es', s)}" hreflang="es" lang="es">ES</a><a href="${rel('en', s)}" hreflang="en" lang="en" class="is-active" aria-current="page">EN</a>`}
    </nav>
    <a class="btn btn-primary js-wa" data-where="${where}_header" href="${attr(wa)}" target="_blank" rel="noopener">${t.waLabel} ${OUT}</a>
  </div>
</header>

<main>
<section class="hero svc-hero">
  <canvas class="rain" data-rain="hero" aria-hidden="true"></canvas>
  <div class="hero-scrim"></div>
  <div class="container hero-inner">
    <div class="hero-main">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="${t.home}">${esc(t.crumbHome)}</a><span aria-hidden="true">/</span><a href="${t.home}#servicios">${esc(t.crumbSvc)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(d.name)}</span></nav>
      <h1>${esc(d.h1)}</h1>
      <p class="hero-lead">${esc(d.lead)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg btn-wide" href="#cotizar" data-pick="need:${s.need}" data-track="${where}_hero"><span>${esc(d.cta)}</span> ${ARROW}</a>
      </div>
      <p class="hero-note"><span>${esc(t.note)}</span> · <a class="js-wa" data-where="${where}_hero" href="${attr(wa)}" target="_blank" rel="noopener">${esc(t.direct)}</a></p>
    </div>
    <div class="hero-panel">
      <div class="panel-bar" aria-hidden="true"><i></i><i></i><i></i><span>~/hagale-labs/${esc(d.slug)}</span></div>
      <h2 class="panel-label">${esc(d.includesTitle)}</h2>
      <ul class="includes">
        ${d.includes.map(x => `<li><span class="inc-check">${CHECK}</span>${esc(x)}</li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<section class="container section">
  <div class="section-head split">
    <div><h2 class="reveal">${esc(d.forTitle)}</h2></div>
    <p class="section-lead">${esc(d.forLead)}</p>
  </div>
  <div class="services svc-uses">
    ${d.forWho.map((x, i) => `<div class="service reveal" data-spotlight><div class="service-num">0${i + 1}</div><h3>${esc(x.t)}</h3><p>${esc(x.b)}</p></div>`).join('\n    ')}
  </div>
</section>

<section class="container section">
  <h2 class="reveal">${esc(d.howTitle)}</h2>
  <div class="steps">
    ${d.how.map((x, i) => `<div class="step"><h3><span class="step-num" aria-hidden="true">0${i + 1}</span><span>${esc(x.t)}</span></h3><p>${esc(x.b)}</p></div>`).join('\n    ')}
  </div>
</section>

<section class="container section">
  <h2 class="reveal">${esc(d.faqTitle)}</h2>
  <div class="faq">
    ${d.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
  </div>
</section>

<section class="container section section-last">
  <div class="section-head split">
    <div><h2 class="reveal">${esc(t.related)}</h2></div>
    <p class="section-lead">${esc(t.relatedLead)}</p>
  </div>
  <nav class="related" aria-label="${attr(t.related)}">
        ${related}
  </nav>
</section>
</main>

${footer}

${waBar}

<script src="/script.js" defer></script>
</body>
</html>
`;
}

// ---------- Política de privacidad (/privacidad/ y /en/privacy/) ----------
const PRIV = require('./privacy-data');
const privUrl = L => SITE + (L === 'en' ? '/en/' : '/') + PRIV[L].slug + '/';
const privRel = L => (L === 'en' ? '/en/' : '/') + PRIV[L].slug + '/';
function legalPage(L) {
  const d = PRIV[L], t = T[L], sh = SHARED[L];
  const row = between(sh.footer, '<div class="footer-row">', '</div>', 'pie');
  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<!-- Generado por tools/build-services.js a partir de tools/privacy-data.js. No lo edites a mano. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${sh.head}
<title>${esc(d.title)}</title>
<meta name="description" content="${attr(d.desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${privUrl(L)}">
<link rel="alternate" hreflang="es" href="${privUrl('es')}">
<link rel="alternate" hreflang="en" href="${privUrl('en')}">
<link rel="alternate" hreflang="x-default" href="${privUrl('es')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hágale Labs">
<meta property="og:title" content="${attr(d.title)}">
<meta property="og:description" content="${attr(d.desc)}">
<meta property="og:url" content="${privUrl(L)}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og-image.png">
<meta name="theme-color" content="#0e2638">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
${sh.goat}
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JTTG1E0RCR"></script>
<script src="/ga.js"></script>
</head>
<body class="legal-page" data-svc="privacy">

<header class="header">
  <div class="container header-inner">
    <a href="${t.home}" class="brand">${sh.brand}</a>
    <nav class="nav">
      ${t.nav.map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join('\n      ')}
    </nav>
    <nav class="lang" aria-label="${t.lang}">
      ${L === 'es'
        ? `<a href="${privRel('es')}" hreflang="es" lang="es" class="is-active" aria-current="page">ES</a><a href="${privRel('en')}" hreflang="en" lang="en">EN</a>`
        : `<a href="${privRel('es')}" hreflang="es" lang="es">ES</a><a href="${privRel('en')}" hreflang="en" lang="en" class="is-active" aria-current="page">EN</a>`}
    </nav>
  </div>
</header>

<main>
<section class="hero legal-hero">
  <div class="container legal-hero-inner">
    <h1>${esc(d.h1)}</h1>
    <p class="legal-updated">${esc(d.updated)}</p>
  </div>
</section>
<section class="container legal">
  ${d.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>\n  ${ps.map(p => `<p>${esc(p)}</p>`).join('\n  ')}`).join('\n  ')}
  <p class="legal-back"><a class="btn btn-primary" href="${t.home}">${esc(d.back)}</a></p>
</section>
</main>

<footer class="contact legal-foot">
  <div class="container contact-inner">
    ${row}
  </div>
</footer>

<script src="/script.js" defer></script>
</body>
</html>
`;
}
for (const L of ['es', 'en']) {
  const dir = path.join(root, ...(L === 'en' ? ['en', PRIV.en.slug] : [PRIV.es.slug]));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), legalPage(L));
}

let count = 0;
for (const s of SERVICES) {
  for (const L of ['es', 'en']) {
    const dir = path.join(root, ...(L === 'en' ? ['en', s.en.slug] : [s.es.slug]));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(L, s));
    count++;
  }
}

// Sitemap: inicio + servicios, cada uno con sus versiones de idioma
const entry = (loc, es, en, prio) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${es}"/>
    <lastmod>${TODAY}</lastmod>
    <priority>${prio}</priority>
  </url>`;
const urls = [entry(SITE + '/', SITE + '/', SITE + '/en/', '1.0'), entry(SITE + '/en/', SITE + '/', SITE + '/en/', '0.9')];
for (const s of SERVICES) for (const L of ['es', 'en']) urls.push(entry(url(L, s), url('es', s), url('en', s), '0.8'));
for (const L of ['es', 'en']) urls.push(entry(privUrl(L), privUrl('es'), privUrl('en'), '0.3'));
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
console.log(count + ' páginas de servicio generadas y sitemap.xml actualizado (' + urls.length + ' URLs)');
