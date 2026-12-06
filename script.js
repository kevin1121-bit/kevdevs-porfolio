/* Hágale Labs — interacciones */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var I18N = {
  "es": {
    "nav.services": "Servicios",
    "nav.work": "Proyectos",
    "nav.stack": "Stack",
    "nav.path": "Trayectoria",
    "hero.badge": "Disponible para nuevos proyectos",
    "hero.kicker": "Inteligencia artificial · Automatización · Web · Apps",
    "hero.h1a": "Tú pones la visión.",
    "hero.h1c": "Yo pongo el código.",
    "hero.h1b": "¿Hágale?",
    "hero.typerLabel": "construyo",
    "hero.lead": "Que tu negocio atienda solo y tu idea salga al mundo: asistentes y bots con IA, automatizaciones y apps a tu medida, sin tecnicismos.",
    "cta.primary": "Escríbeme por WhatsApp",
    "cta.secondary": "Ver servicios",
    "pillar.0": "Asistente de WhatsApp 24/7",
    "pillar.1": "Automatización",
    "pillar.2": "Bots con IA para tu negocio",
    "pillar.3": "Apps para celular",
    "trust.0.title": "Todo es tuyo",
    "trust.0.body": "Al terminar recibes el código, los accesos y la documentación de tu proyecto.",
    "trust.1.title": "Comunicación clara",
    "trust.1.body": "Te explico cada paso sin tecnicismos y ves avances durante el proceso.",
    "trust.2.title": "Acompañamiento",
    "trust.2.body": "Sigo disponible después del lanzamiento para ajustes y soporte.",
    "services.title": "Lo que construyo para tu negocio.",
    "services.lead": "De asistentes con IA a páginas web y apps. Una sola persona responsable del proyecto, de principio a fin.",
    "svc.0.title": "Asistente de WhatsApp 24/7",
    "svc.0.body": "Atiende a tus clientes en WhatsApp y en tu web: responde preguntas, agenda citas y toma pedidos, las 24 horas.",
    "svc.1.title": "Bots con IA para tu negocio",
    "svc.1.body": "Trabajan para ti y tu equipo: leen documentos, resumen información, preparan cotizaciones y redactan reportes.",
    "svc.2.title": "Automatización con n8n",
    "svc.2.body": "Conecto las herramientas que ya usas para que las tareas repetitivas se hagan solas.",
    "svc.3.title": "Desarrollo web a la medida",
    "svc.3.body": "Páginas y plataformas rápidas, fáciles de usar y pensadas para que tus visitantes se conviertan en clientes.",
    "svc.4.title": "Apps móviles",
    "svc.4.body": "Tu aplicación para iPhone y Android, desde la idea hasta publicarla en las tiendas.",
    "svc.5.title": "Sistemas y bases de datos",
    "svc.5.body": "El motor que hace funcionar tu web o app: guarda tu información de forma segura y conecta tus sistemas.",
    "svc.6.title": "Mantenimiento y soporte",
    "svc.6.body": "Actualizaciones, mejoras y monitoreo para que tu producto siga funcionando sin sorpresas.",
    "svc.other.title": "¿Tienes otra idea?",
    "svc.other.body": "Respóndeme 3 preguntas rápidas y vemos cómo hacerla realidad.",
    "process.kicker": "Proceso",
    "process.title": "Cuatro pasos, cero rodeos.",
    "step.0.n": "PASO 01",
    "step.0.title": "Diagnóstico",
    "step.0.body": "Entiendo tu negocio y defino qué problema vamos a resolver.",
    "step.1.n": "PASO 02",
    "step.1.title": "Propuesta",
    "step.1.body": "Alcance, tiempos y entregables claros antes de escribir código.",
    "step.2.n": "PASO 03",
    "step.2.title": "Construcción",
    "step.2.body": "Avances frecuentes que puedes ver y probar.",
    "step.3.n": "PASO 04",
    "step.3.title": "Lanzamiento",
    "step.3.body": "Publicación, entrega y soporte después de salir al aire.",
    "work.title": "En producción y en camino.",
    "p.app": "App móvil",
    "p.web": "Sitio web",
    "p.dev": "En desarrollo",
    "p.live": "En producción",
    "p.visit": "Visitar credique.com",
    "p.soon": "Próximamente",
    "p.toctoc.name": "TocToc!",
    "p.toctoc.body": "Digitaliza los procesos de las unidades residenciales cerradas en una sola app.",
    "p.apnea.name": "Apnea: respiración consciente",
    "p.apnea.body": "Entrenamientos de respiración para mejorar la apnea, la meditación y la respiración consciente.",
    "p.credique.name": "Credique",
    "p.credique.body": "Credique es una fintech que no tenía presencia en internet. Le creamos su sitio web para atraer afiliados y clientes a sus productos financieros, con un objetivo claro: vender más y retener mejor.",
    "mq.0": "Consultoría tecnológica",
    "mq.1": "Análisis de procesos",
    "mq.2": "Automatización de tareas repetitivas",
    "mq.3": "Comunicación clara",
    "mq.4": "Acompañamiento cercano",
    "mq.5": "Soporte y mantenimiento",
    "mq.6": "Entregas a tiempo",
    "mq.7": "Diagnóstico gratuito",
    "stack.title": "Herramientas que domino.",
    "stack.0.g": "IA y automatización",
    "stack.0.i": "Claude · n8n · Asistentes con IA",
    "stack.1.g": "Frontend",
    "stack.1.i": "React · Angular · TypeScript · JavaScript · Redux",
    "stack.2.g": "Móvil",
    "stack.2.i": "Flutter · iOS · Android",
    "stack.3.g": "Backend",
    "stack.3.i": "Node.js · .NET Core · GraphQL",
    "stack.4.g": "Datos",
    "stack.4.i": "MongoDB · SQL",
    "stack.5.g": "Nube y herramientas",
    "stack.5.i": "AWS · Git",
    "path.title": "Experiencia real en equipos reales.",
    "job.0.when": "2022 — Actual",
    "job.0.org": "Sigma Studios",
    "job.0.role": "Desarrollo full-stack",
    "job.0.body": "Proyectos con AWS, .NET Core, Angular, Node.js, TypeScript y MongoDB, en equipos multidisciplinarios y con plazos de entrega.",
    "job.1.when": "2022 — 2023",
    "job.1.org": "Indra Colombia",
    "job.1.role": "Desarrollo full-stack",
    "job.1.body": "Aplicaciones con bases de datos NoSQL, Polymer, LitElement y Cells, el framework interno de BBVA.",
    "job.2.when": "2020 — 2022",
    "job.2.org": "Hounsou International",
    "job.2.role": "Desarrollo full-stack",
    "job.2.body": "Frontend y backend con React, Redux, TypeScript, Node.js, MongoDB y GraphQL.",
    "contact.kicker": "Contacto",
    "contact.title": "¿Tienes el negocio o la idea? Hágale.",
    "contact.lead": "Respóndeme 3 preguntas y te abro WhatsApp con el mensaje listo. Así llego a la conversación sabiendo cómo ayudarte.",
    "a11y.prev": "Anterior",
    "a11y.next": "Siguiente",
    "footer.privacy": "Privacidad",
    "svc.more": "Ver servicio",
    "pillar.4.sub": "Software hecho para tu proceso",
    "pillar.3.sub": "Tu app en iPhone y Android",
    "pillar.2.sub": "Leen documentos, cotizan y reportan por ti",
    "pillar.1.sub": "Tareas repetitivas que se hacen solas",
    "pillar.0.sub": "Responde y agenda a tus clientes",
    "pillar.4": "Desarrollo a la medida",
    "q.need.bot": "Bot con IA para tareas internas",
    "q.need.custom": "Desarrollo a la medida",
    "p.credique.chip": "Afiliados y clientes",
    "alt.credique": "Página de inicio del sitio web de Credique, fintech de productos financieros",
    "alt.toctoc.1": "Banner de TocToc!: visitas, paquetes, reservas y noticias del conjunto en una sola app",
    "alt.toctoc.2": "TocToc!: el residente crea el pase con QR, la portería lo escanea y la visita puede pasar",
    "alt.toctoc.3": "TocToc!: avisos al instante, paquetes ordenados y entregas registradas por el guarda",
    "alt.toctoc.4": "TocToc!: reserva de la cancha, revisión de zonas sociales y panel de turnos de guardas",
    "alt.toctoc.5": "Panel de administración de TocToc! con ingresos, paquetes y reservas del conjunto en tiempo real",
    "alt.apnea.1": "Pantalla 1 de la app Apnea: respiración consciente",
    "alt.apnea.2": "Pantalla 2 de la app Apnea: respiración consciente",
    "alt.apnea.3": "Pantalla 3 de la app Apnea: respiración consciente",
    "alt.apnea.4": "Pantalla 4 de la app Apnea: respiración consciente",
    "alt.apnea.5": "Pantalla 5 de la app Apnea: respiración consciente",
    "hero.panel": "Elige por dónde empezar:",
    "tools.label": "Herramientas con las que trabajo",
    "tools.list": "Claude · n8n · React · Angular · TypeScript · Flutter · Node.js · .NET Core · GraphQL · MongoDB · SQL · AWS",
    "hero.byline": "Soy Kevin Gutiérrez, desarrollador en Medellín con más de 5 años de experiencia.",
    "hero.ask": "¿Con qué arrancamos?",
    "hero.pickBiz": "Tengo un negocio",
    "hero.pickIdea": "Tengo una idea",
    "hero.direct": "o escríbeme directo por WhatsApp",
    "cta.note": "Diagnóstico gratuito · Sin compromiso",
    "contact.p0": "Diagnóstico gratuito y sin compromiso",
    "contact.p1": "Te respondo con una propuesta clara",
    "contact.p2": "Hablamos en español o en inglés",
    "q.have": "¿Qué tienes hoy?",
    "q.have.biz": "Un negocio funcionando",
    "q.have.idea": "Una idea por construir",
    "q.need": "¿Qué necesitas?",
    "q.need.wa": "Asistente de WhatsApp para clientes",
    "q.need.auto": "Automatizar tareas",
    "q.need.web": "Página web",
    "q.need.app": "App para celular",
    "q.need.unsure": "Aún no sé",
    "q.when": "¿Para cuándo?",
    "q.when.now": "Este mes",
    "q.when.soon": "En 1 a 3 meses",
    "q.when.explore": "Estoy explorando",
    "q.name": "Tu nombre (opcional)",
    "q.preview": "Tu mensaje",
    "q.send": "Enviar por WhatsApp",
    "q.mail": "¿Prefieres correo? Envíalo por email"
  },
  "en": {
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.stack": "Stack",
    "nav.path": "Experience",
    "hero.badge": "Available for new projects",
    "hero.kicker": "Artificial intelligence · Automation · Web · Apps",
    "hero.h1a": "You bring the vision.",
    "hero.h1c": "I bring the code.",
    "hero.h1b": "Hágale?",
    "hero.typerLabel": "building",
    "hero.lead": "So your business runs on its own and your idea goes live: AI assistants and bots, automations and apps built to fit, no jargon.",
    "cta.primary": "Message me on WhatsApp",
    "cta.secondary": "See services",
    "pillar.0": "24/7 WhatsApp assistant",
    "pillar.1": "Automation",
    "pillar.2": "AI bots for your business",
    "pillar.3": "Mobile apps",
    "trust.0.title": "You own everything",
    "trust.0.body": "At the end you receive the code, access and documentation for your project.",
    "trust.1.title": "Clear communication",
    "trust.1.body": "I explain each step in plain language and you see progress along the way.",
    "trust.2.title": "Ongoing support",
    "trust.2.body": "I stay available after launch for adjustments and support.",
    "services.title": "What I build for your business.",
    "services.lead": "From AI assistants to websites and apps. One person accountable for your project, start to finish.",
    "svc.0.title": "24/7 WhatsApp assistant",
    "svc.0.body": "Serves your customers on WhatsApp and your website: answers questions, books appointments and takes orders, around the clock.",
    "svc.1.title": "AI bots for your business",
    "svc.1.body": "They work for you and your team: read documents, summarize information, prepare quotes and write reports.",
    "svc.2.title": "Automation with n8n",
    "svc.2.body": "I connect the tools you already use so repetitive tasks run on their own.",
    "svc.3.title": "Custom web development",
    "svc.3.body": "Fast, easy-to-use sites and platforms designed to turn visitors into customers.",
    "svc.4.title": "Mobile apps",
    "svc.4.body": "Your app for iPhone and Android, from the idea to the app stores.",
    "svc.5.title": "Systems and databases",
    "svc.5.body": "The engine behind your site or app: it stores your information securely and connects your systems.",
    "svc.6.title": "Maintenance and support",
    "svc.6.body": "Updates, improvements and monitoring so your product keeps running without surprises.",
    "svc.other.title": "Have another idea?",
    "svc.other.body": "Answer 3 quick questions and let's see how to make it real.",
    "process.kicker": "Process",
    "process.title": "Four steps, no detours.",
    "step.0.n": "STEP 01",
    "step.0.title": "Discovery",
    "step.0.body": "I learn how your business works and define the problem to solve.",
    "step.1.n": "STEP 02",
    "step.1.title": "Proposal",
    "step.1.body": "Clear scope, timeline and deliverables before any code is written.",
    "step.2.n": "STEP 03",
    "step.2.title": "Build",
    "step.2.body": "Frequent progress you can see and test.",
    "step.3.n": "STEP 04",
    "step.3.title": "Launch",
    "step.3.body": "Release, handover and support after going live.",
    "work.title": "Live and on the way.",
    "p.app": "Mobile app",
    "p.web": "Website",
    "p.dev": "In development",
    "p.live": "Live",
    "p.visit": "Visit credique.com",
    "p.soon": "Coming soon",
    "p.toctoc.name": "TocToc!",
    "p.toctoc.body": "Digitizes the processes of gated residential communities in a single app.",
    "p.apnea.name": "Apnea: conscious breathing",
    "p.apnea.body": "Breathing training to improve breath-hold, meditation and conscious breathing.",
    "p.credique.name": "Credique",
    "p.credique.body": "Credique is a fintech that had no web presence. We built its website to attract affiliates and customers to its financial products, with one clear goal: more sales and better retention.",
    "mq.0": "Tech consulting",
    "mq.1": "Process analysis",
    "mq.2": "Automating repetitive tasks",
    "mq.3": "Clear communication",
    "mq.4": "Hands-on guidance",
    "mq.5": "Support and maintenance",
    "mq.6": "On-time delivery",
    "mq.7": "Free assessment",
    "stack.title": "Tools I master.",
    "stack.0.g": "AI and automation",
    "stack.0.i": "Claude · n8n · AI assistants",
    "stack.1.g": "Frontend",
    "stack.1.i": "React · Angular · TypeScript · JavaScript · Redux",
    "stack.2.g": "Mobile",
    "stack.2.i": "Flutter · iOS · Android",
    "stack.3.g": "Backend",
    "stack.3.i": "Node.js · .NET Core · GraphQL",
    "stack.4.g": "Data",
    "stack.4.i": "MongoDB · SQL",
    "stack.5.g": "Cloud and tools",
    "stack.5.i": "AWS · Git",
    "path.title": "Real experience on real teams.",
    "job.0.when": "2022 — Present",
    "job.0.org": "Sigma Studios",
    "job.0.role": "Full-stack development",
    "job.0.body": "Projects with AWS, .NET Core, Angular, Node.js, TypeScript and MongoDB, on multidisciplinary teams with delivery deadlines.",
    "job.1.when": "2022 — 2023",
    "job.1.org": "Indra Colombia",
    "job.1.role": "Full-stack development",
    "job.1.body": "Applications on NoSQL databases, Polymer, LitElement and Cells, BBVA's internal framework.",
    "job.2.when": "2020 — 2022",
    "job.2.org": "Hounsou International",
    "job.2.role": "Full-stack development",
    "job.2.body": "Frontend and backend with React, Redux, TypeScript, Node.js, MongoDB and GraphQL.",
    "contact.kicker": "Contact",
    "contact.title": "Got the business or the idea? Hágale.",
    "contact.lead": "Answer 3 quick questions and I'll open WhatsApp with your message ready, so I come to the chat already knowing how to help.",
    "a11y.prev": "Previous",
    "a11y.next": "Next",
    "footer.privacy": "Privacy",
    "svc.more": "See service",
    "pillar.4.sub": "Software built around your process",
    "pillar.3.sub": "Your app on iPhone and Android",
    "pillar.2.sub": "They read documents, quote and report for you",
    "pillar.1.sub": "Repetitive tasks that run themselves",
    "pillar.0.sub": "Answers and books your customers",
    "pillar.4": "Custom development",
    "q.need.bot": "AI bot for internal tasks",
    "q.need.custom": "Custom development",
    "p.credique.chip": "Affiliates and customers",
    "alt.credique": "Home page of the Credique website, a fintech offering financial products",
    "alt.toctoc.1": "TocToc! banner: visitors, packages, bookings and building news in one app",
    "alt.toctoc.2": "TocToc!: the resident creates a QR pass, the front desk scans it and the visitor gets in",
    "alt.toctoc.3": "TocToc!: instant notices, organized packages and deliveries logged by the guard",
    "alt.toctoc.4": "TocToc!: booking the sports court, common-area checks and the guard shift panel",
    "alt.toctoc.5": "TocToc! admin panel with the building's entries, packages and bookings in real time",
    "alt.apnea.1": "Screen 1 of the Apnea: conscious breathing app",
    "alt.apnea.2": "Screen 2 of the Apnea: conscious breathing app",
    "alt.apnea.3": "Screen 3 of the Apnea: conscious breathing app",
    "alt.apnea.4": "Screen 4 of the Apnea: conscious breathing app",
    "alt.apnea.5": "Screen 5 of the Apnea: conscious breathing app",
    "hero.panel": "Pick where to start:",
    "tools.label": "Tools I work with",
    "tools.list": "Claude · n8n · React · Angular · TypeScript · Flutter · Node.js · .NET Core · GraphQL · MongoDB · SQL · AWS",
    "hero.byline": "I'm Kevin Gutiérrez, a developer in Medellín with more than 5 years of experience.",
    "hero.ask": "Where do we start?",
    "hero.pickBiz": "I have a business",
    "hero.pickIdea": "I have an idea",
    "hero.direct": "or message me on WhatsApp",
    "cta.note": "Free diagnosis · No commitment",
    "contact.p0": "Free diagnosis, no commitment",
    "contact.p1": "I reply with a clear proposal",
    "contact.p2": "We can talk in Spanish or English",
    "q.have": "What do you have today?",
    "q.have.biz": "A running business",
    "q.have.idea": "An idea to build",
    "q.need": "What do you need?",
    "q.need.wa": "WhatsApp assistant for customers",
    "q.need.auto": "Automate tasks",
    "q.need.web": "Website",
    "q.need.app": "Mobile app",
    "q.need.unsure": "Not sure yet",
    "q.when": "When for?",
    "q.when.now": "This month",
    "q.when.soon": "In 1 to 3 months",
    "q.when.explore": "Just exploring",
    "q.name": "Your name (optional)",
    "q.preview": "Your message",
    "q.send": "Send on WhatsApp",
    "q.mail": "Prefer email? Send it by email"
  }
};
  var EXTRA = {
  "es": {
    "typer": [
      "asistentes con IA",
      "automatizaciones",
      "bots con IA",
      "apps para celular",
      "software a la medida"
    ],
    "wa": "Hola Kevin, vi Hágale Labs y quiero hablar de un proyecto.",
    "title": "Hágale Labs | Webs, apps y automatización con IA en Colombia",
    "ogTitle": "Hágale Labs | Webs, apps y automatización con IA",
    "ogDesc": "¿Tienes el negocio o la idea? Hágale. Asistentes con IA, automatización con n8n, páginas web y apps móviles.",
    "ogAlt": "Hágale Labs — Kevin Gutiérrez, desarrollador de software en Medellín",
    "desc": "Hágale Labs, el laboratorio de Kevin Gutiérrez, desarrollador full-stack en Medellín, Colombia. Creo asistentes con IA para WhatsApp, automatizaciones con n8n, páginas web y apps móviles para pymes y emprendedores."
  },
  "en": {
    "typer": [
      "AI assistants",
      "automations",
      "AI bots",
      "mobile apps",
      "custom software"
    ],
    "wa": "Hi Kevin, I saw Hágale Labs and I'd like to talk about a project.",
    "title": "Hágale Labs | Web, mobile apps and AI automation in Colombia",
    "ogTitle": "Hágale Labs | Websites, apps and AI automation",
    "ogDesc": "Got the business or the idea? Hágale. AI assistants, n8n automation, websites and mobile apps from Medellín, Colombia.",
    "ogAlt": "Hágale Labs — Kevin Gutiérrez, software developer in Medellín",
    "desc": "Hágale Labs, the lab of Kevin Gutiérrez, full-stack developer in Medellín, Colombia. I build AI assistants for WhatsApp, n8n automations, websites and mobile apps for small businesses and entrepreneurs."
  }
};
  var PHONE = '573057414408';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Idioma ---------- */
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  var typer = null;

  function applyLang(l) {
    lang = I18N[l] ? l : 'es';
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    // Las páginas de servicio traen su propio título, descripción y mensaje de WhatsApp
    var svcPage = document.body.hasAttribute('data-svc');
    if (!svcPage) {
      document.title = EXTRA[lang].title;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', EXTRA[lang].desc);
    }
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    var href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(document.body.dataset.wa || EXTRA[lang].wa);
    document.querySelectorAll('.js-wa').forEach(function (a) { a.href = href; });
    if (typer) typer.setWords(EXTRA[lang].typer);
    runBlurText();
    if (typeof refreshMsg === 'function') refreshMsg();
  }

  /* ---------- Texto que se escribe solo ---------- */
  function Typer(el, words) {
    var i = 0, n = 0, del = false, timer;
    function tick() {
      var w = words[i % words.length];
      if (!del && n < w.length) n++;
      else if (!del) del = true;
      else if (n > 0) n--;
      else { del = false; i++; }
      el.textContent = words[i % words.length].slice(0, n);
      timer = setTimeout(tick, !del && n === w.length ? 1600 : del ? 40 : 85);
    }
    this.setWords = function (w) { words = w; i = 0; n = 0; del = false; clearTimeout(timer); tick(); };
    if (reduceMotion) el.textContent = words[0]; else tick();
  }
  var typerEl = document.getElementById('typer');

  /* ---------- Lluvia de código binario ---------- */
  function BinaryRain(canvas, rgb, density) {
    var ctx = canvas.getContext('2d'), fs = 16, cols = [], w = 0, h = 0, last = 0, raf;
    function size() {
      var dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Array.from({ length: Math.ceil(w / fs) }, function () { return Math.random() * -h / fs; });
    }
    function draw(ts) {
      raf = requestAnimationFrame(draw);
      if (ts - last < 55) return;
      last = ts;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '600 ' + fs + 'px ui-monospace, Menlo, monospace';
      for (var i = 0; i < cols.length; i++) {
        if (i % density) continue;
        var y = cols[i], x = i * fs;
        for (var k = 0; k < 14; k++) {
          var yy = (y - k) * fs;
          if (yy < -fs || yy > h) continue;
          ctx.fillStyle = k === 0 ? 'rgba(230,240,248,0.95)' : 'rgba(' + rgb + ',' + (0.55 * (1 - k / 14)) + ')';
          ctx.fillText(((i * 7 + Math.floor(y) - k) & 1) ? '1' : '0', x, yy);
        }
        cols[i] = y > h / fs + 14 && Math.random() > 0.97 ? Math.random() * -10 : y + 0.5;
      }
    }
    size();
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(canvas);
    else window.addEventListener('resize', size);
    if (reduceMotion) { draw(1000); cancelAnimationFrame(raf); } else raf = requestAnimationFrame(draw);
  }
  document.querySelectorAll('canvas[data-rain]').forEach(function (c) {
    new BinaryRain(c, '130,171,203', c.dataset.rain === 'hero' ? 2 : 4);
  });

  /* ---------- Carruseles ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel-track');
    var slides = root.querySelectorAll('.slide');
    var dots = root.querySelectorAll('.car-dots button');
    var cur = 0;
    function go(i) {
      cur = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * cur) + '%)';
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === cur); });
    }
    root.querySelector('.car-prev').addEventListener('click', function () { go(cur - 1); });
    root.querySelector('.car-next').addEventListener('click', function () { go(cur + 1); });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { go(k); }); });
    var x0 = null;
    root.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    go(0);
  });
  // Si una imagen no existe, se quita y queda visible "Próximamente"
  document.querySelectorAll('.slide img').forEach(function (img) {
    function fail() {
      var car = img.closest('[data-carousel]');
      img.remove();
      if (car && !car.querySelector('.slide img')) car.classList.add('is-empty');
    }
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
  });

  /* ---------- Aparición al hacer scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Header: transparente arriba, blanco al hacer scroll ---------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- BlurText (portado de React Bits, sin React) ----------
     Cada palabra entra desenfocada y cae a su sitio, en cascada. */
  function blurText(el) {
    var text = el.textContent.trim();
    el.textContent = '';
    var words = text.split(/\s+/);
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'bt-word';
      s.textContent = w;
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      s.style.animationDelay = (blurText.delay + i * 70) + 'ms';
    });
    blurText.delay += words.length * 70 + 120;
  }
  blurText.delay = 0;
  function runBlurText() {
    blurText.delay = 80;
    document.querySelectorAll('[data-blur]').forEach(blurText);
  }

  /* ---------- SpotlightCard (portado de React Bits, sin React) ----------
     Una luz suave sigue al cursor dentro de la tarjeta y enciende su borde. */
  function spotlight(card) {
    var light = document.createElement('span'), edge = document.createElement('span');
    light.className = 'spot-light'; edge.className = 'spot-edge';
    light.setAttribute('aria-hidden', 'true'); edge.setAttribute('aria-hidden', 'true');
    card.prepend(light); card.appendChild(edge);
    var color = getComputedStyle(card).getPropertyValue('--spot').trim() || '#3f78a6';
    var size = 260, prox = 80, smooth = 0.3;
    var st = { x: 0, y: 0, p: 0 }, ptr = { x: 0, y: 0, on: false }, raf = 0, last = 0;
    function grad(x, y, r, a) {
      return 'radial-gradient(circle ' + r + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px, ' +
        'color-mix(in srgb, ' + color + ' ' + (a * 100).toFixed(1) + '%, transparent) 0%, ' +
        'color-mix(in srgb, ' + color + ' ' + (a * 45).toFixed(1) + '%, transparent) 45%, transparent 100%)';
    }
    function frame(ts) {
      var dt = Math.min(64, ts - (last || ts)); last = ts;
      var k = 1 - Math.pow(1 - (1 - smooth * 0.9), dt / 16.7);
      st.x += (ptr.x - st.x) * k; st.y += (ptr.y - st.y) * k;
      st.p += ((ptr.on ? 1 : 0) - st.p) * Math.min(1, dt / 160);
      light.style.background = grad(st.x, st.y, size, 0.22);
      light.style.opacity = st.p.toFixed(3);
      edge.style.background = grad(st.x, st.y, size * 0.9, 0.9);
      edge.style.opacity = (st.p * 0.8).toFixed(3);
      if (ptr.on || st.p > 0.01) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
    }
    function wake() { if (!raf) raf = requestAnimationFrame(frame); }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var near = x > -prox && y > -prox && x < r.width + prox && y < r.height + prox;
      if (!near && !ptr.on) return;
      if (!ptr.on && near) { st.x = x; st.y = y; }
      ptr.x = x; ptr.y = y; ptr.on = near;
      wake();
    }, { passive: true });
    document.addEventListener('pointerleave', function () { ptr.on = false; wake(); });
  }
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('[data-spotlight]').forEach(spotlight);
  }

  /* ---------- Medición: funciona con GoatCounter, Plausible o GA4 si están instalados ---------- */
  function track(name, props) {
    props = props || {};
    try {
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: 'evento/' + name + (props.where ? '/' + props.where : ''), title: name, event: true });
      }
      if (window.plausible) window.plausible(name, { props: props });
      if (window.gtag) window.gtag('event', name, props);
    } catch (e) { /* la medición nunca debe romper la página */ }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.js-wa, [data-track]');
    if (!a) return;
    if (a.classList.contains('js-wa')) track('whatsapp_click', { where: a.dataset.where || 'otro' });
    else track('cta_click', { where: a.dataset.track });
  });

  /* ---------- Formulario calificador -> mensaje de WhatsApp ---------- */
  var MSG = {
    es: {
      hi: 'Hola Kevin, vi Hágale Labs.', name: 'Soy {n}.',
      have: { negocio: 'Tengo un negocio funcionando', idea: 'Tengo una idea por construir' },
      needJoin: { negocio: ' y necesito ', idea: ' y necesito ', none: 'Necesito ' },
      need: { wa: 'un asistente de WhatsApp con IA que atienda a mis clientes', bot: 'un bot con IA que haga tareas internas de mi negocio', custom: 'un desarrollo a la medida', auto: 'automatizar tareas', web: 'una página web', app: 'una app para celular', unsure: 'ayuda para saber qué necesito' },
      haveOnly: '.',
      when: { now: 'Lo quiero para este mes.', soon: 'Lo quiero en 1 a 3 meses.', explore: 'Por ahora estoy explorando opciones.' },
      bye: '¿Hablamos?', generic: 'Quiero hablar de un proyecto.', subject: 'Proyecto desde Hágale Labs'
    },
    en: {
      hi: 'Hi Kevin, I saw Hágale Labs.', name: "I'm {n}.",
      have: { negocio: 'I have a running business', idea: 'I have an idea to build' },
      needJoin: { negocio: ' and I need ', idea: ' and I need ', none: 'I need ' },
      need: { wa: 'an AI WhatsApp assistant to serve my customers', bot: 'an AI bot to handle internal tasks in my business', custom: 'custom software', auto: 'to automate tasks', web: 'a website', app: 'a mobile app', unsure: 'help figuring out what I need' },
      haveOnly: '.',
      when: { now: 'I want it this month.', soon: 'I want it in 1 to 3 months.', explore: "For now I'm exploring options." },
      bye: 'Can we talk?', generic: "I'd like to talk about a project.", subject: 'Project from Hágale Labs'
    }
  };
  var form = document.getElementById('cotizar');
  var msgEl = document.getElementById('q-msg');
  var mailEl = document.getElementById('q-mail');
  function val(name) { var c = form && form.querySelector('input[name="' + name + '"]:checked'); return c ? c.value : ''; }
  function buildMsg() {
    var m = MSG[lang] || MSG.es, parts = [m.hi];
    var n = form.elements.name.value.trim();
    if (n) parts.push(m.name.replace('{n}', n));
    var have = val('have'), need = val('need'), when = val('when'), s = '';
    if (have) s = m.have[have];
    if (need) s += (have ? m.needJoin[have] : m.needJoin.none) + m.need[need];
    if (s) parts.push(s + '.');
    if (when) parts.push(m.when[when]);
    parts.push(have || need || when ? m.bye : m.generic);
    return parts.join(' ').replace('..', '.');
  }
  function refreshMsg() {
    if (!form) return;
    var text = buildMsg();
    msgEl.textContent = text;
    mailEl.href = 'mailto:contacto@kevgvdevs.com?subject=' + encodeURIComponent((MSG[lang] || MSG.es).subject) + '&body=' + encodeURIComponent(text);
  }
  if (form) {
    form.addEventListener('change', function (e) {
      refreshMsg();
      if (e.target.type === 'radio') track('form_step', { step: e.target.name, value: e.target.value });
    });
    form.addEventListener('input', refreshMsg);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = buildMsg();
      track('form_submit', { have: val('have') || '-', need: val('need') || '-', when: val('when') || '-' });
      window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
    mailEl.addEventListener('click', function () { track('form_email', {}); });
  }
  // Botones del hero, pilares y tarjeta "¿Tienes otra idea?": llevan al formulario con la respuesta marcada
  document.querySelectorAll('a[href="#cotizar"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!form) return;
      e.preventDefault();
      var pick = (a.dataset.pick || '').split(':');
      if (pick.length === 2) {
        var input = form.querySelector('input[name="' + pick[0] + '"][value="' + pick[1] + '"]');
        if (input) input.checked = true;
        refreshMsg();
      }
      form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('is-pinged'); void form.offsetWidth; form.classList.add('is-pinged');
      var next = null;
      form.querySelectorAll('fieldset').forEach(function (fs) { if (!next && !fs.querySelector('input:checked')) next = fs.querySelector('input'); });
      next = next || form.elements.name;
      if (next) setTimeout(function () { next.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
    });
  });

  /* ---------- Barra de WhatsApp fija en celular (después del hero, oculta en el contacto) ---------- */
  var waBar = document.querySelector('.wa-bar');
  var heroEl = document.querySelector('.hero'), contactEl = document.getElementById('contacto');
  if (waBar && heroEl && contactEl && 'IntersectionObserver' in window) {
    var heroVisible = true, contactVisible = false;
    var setBar = function () {
      var on = !heroVisible && !contactVisible;
      waBar.classList.toggle('is-on', on);
      waBar.setAttribute('aria-hidden', on ? 'false' : 'true');
      waBar.tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; setBar(); }).observe(heroEl);
    new IntersectionObserver(function (es) { contactVisible = es[0].isIntersecting; setBar(); }).observe(contactEl);
  }

  // Página de servicio: el formulario llega con el servicio ya marcado
  if (form && form.dataset.preselect) {
    var pre = form.dataset.preselect.split(':');
    var preInput = form.querySelector('input[name="' + pre[0] + '"][value="' + pre[1] + '"]');
    if (preInput) preInput.checked = true;
  }

  /* ---------- Inicio ---------- */
  if (typerEl) typer = new Typer(typerEl, EXTRA[lang].typer);
  applyLang(lang);
})();
