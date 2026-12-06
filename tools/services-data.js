// Contenido de las páginas de servicio (ES y EN).
// Edita aquí y luego corre:  node tools/build-services.js
// "need" es el valor que queda marcado en el formulario de la página.
const ICON = {
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  flow: '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  phone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'
};

module.exports = [
  {
    id: 'wa', need: 'wa', icon: ICON.chat,
    es: {
      slug: 'asistente-whatsapp',
      name: 'Asistente de WhatsApp 24/7',
      short: 'Responde y agenda a tus clientes',
      title: 'Asistente de WhatsApp con IA para tu negocio | Hágale Labs',
      desc: 'Un asistente con inteligencia artificial que atiende a tus clientes por WhatsApp las 24 horas: responde preguntas, agenda citas y toma pedidos. Hecho en Medellín para pymes de Colombia y Latinoamérica.',
      h1: 'Tu negocio responde en WhatsApp, incluso mientras duermes.',
      lead: 'Un asistente con IA que contesta las preguntas de siempre, agenda citas y toma pedidos con el tono de tu marca. Cuando algo necesita a una persona, te lo pasa.',
      includesTitle: 'Qué incluye',
      includes: [
        'Respuestas entrenadas con la información de tu negocio',
        'Agenda de citas y toma de pedidos',
        'Paso a una persona cuando hace falta',
        'Funciona en WhatsApp y en tu sitio web',
        'Conexión con tus herramientas (calendario, hojas de cálculo, CRM)',
        'Ajustes y soporte después del lanzamiento'
      ],
      forTitle: '¿Para qué negocios sirve?',
      forLead: 'Para cualquier negocio que recibe las mismas preguntas por WhatsApp todos los días.',
      forWho: [
        { t: 'Restaurantes y domicilios', b: 'Comparte el menú, toma pedidos y confirma direcciones sin que nadie esté pegado al celular.' },
        { t: 'Clínicas, consultorios y belleza', b: 'Agenda, reprograma y recuerda citas, y responde dudas sobre servicios y horarios.' },
        { t: 'Inmobiliarias', b: 'Filtra interesados, comparte opciones disponibles y agenda visitas con el asesor correcto.' },
        { t: 'Tiendas y servicios', b: 'Precios, disponibilidad, medios de pago y estado de pedidos, a cualquier hora.' }
      ],
      howTitle: 'Cómo funciona',
      how: [
        { t: 'Conversamos', b: 'Me cuentas qué te preguntan tus clientes y qué quieres que el asistente resuelva solo.' },
        { t: 'Lo entreno y lo conecto', b: 'Lo preparo con la información de tu negocio, lo conecto a tu WhatsApp y lo pruebas antes de salir.' },
        { t: 'Sale al aire y lo afinamos', b: 'Revisamos las conversaciones reales y ajustamos las respuestas para que cada vez lo haga mejor.' }
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Necesito cambiar mi número de WhatsApp?', a: 'No necesariamente. En el diagnóstico revisamos tu número actual y te explico las opciones para conectarlo a la plataforma oficial de WhatsApp Business.' },
        { q: '¿El asistente puede equivocarse?', a: 'Lo limito a la información de tu negocio y le defino qué hacer cuando no sabe una respuesta: en ese caso le pasa la conversación a una persona de tu equipo.' },
        { q: '¿Puedo ver las conversaciones?', a: 'Sí. Tienes acceso a las conversaciones y a las solicitudes que el asistente atendió, para revisar y mejorar las respuestas.' },
        { q: '¿Cuánto cuesta?', a: 'Depende de lo que deba resolver y de las herramientas a conectar. Después del diagnóstico gratuito te envío una propuesta con alcance, tiempos y precio claros.' },
        { q: '¿Qué pasa después del lanzamiento?', a: 'Sigo disponible para ajustes, mejoras y soporte. Además, recibes los accesos y la documentación de lo que construimos.' }
      ],
      cta: 'Quiero mi asistente',
      wa: 'Hola Kevin, vi la página del asistente de WhatsApp de Hágale Labs y quiero uno para mi negocio.'
    },
    en: {
      slug: 'whatsapp-assistant',
      name: '24/7 WhatsApp assistant',
      short: 'Answers and books your customers',
      title: 'AI WhatsApp assistant for your business | Hágale Labs',
      desc: 'An AI assistant that serves your customers on WhatsApp around the clock: answers questions, books appointments and takes orders. Built in Medellín, Colombia, for small businesses.',
      h1: 'Your business answers on WhatsApp, even while you sleep.',
      lead: 'An AI assistant that handles the everyday questions, books appointments and takes orders in your brand’s voice. When something needs a person, it hands it over.',
      includesTitle: 'What’s included',
      includes: [
        'Answers trained on your business information',
        'Appointment booking and order taking',
        'Hand-off to a person when needed',
        'Works on WhatsApp and on your website',
        'Connected to your tools (calendar, spreadsheets, CRM)',
        'Tweaks and support after launch'
      ],
      forTitle: 'Which businesses is it for?',
      forLead: 'Any business that gets the same questions on WhatsApp every day.',
      forWho: [
        { t: 'Restaurants and delivery', b: 'Shares the menu, takes orders and confirms addresses without anyone glued to the phone.' },
        { t: 'Clinics, practices and beauty', b: 'Books, reschedules and reminds appointments, and answers questions about services and hours.' },
        { t: 'Real estate', b: 'Qualifies leads, shares available listings and books visits with the right agent.' },
        { t: 'Shops and services', b: 'Prices, availability, payment methods and order status, at any hour.' }
      ],
      howTitle: 'How it works',
      how: [
        { t: 'We talk', b: 'You tell me what your customers ask and what you want the assistant to handle on its own.' },
        { t: 'I train and connect it', b: 'I set it up with your business information, connect it to your WhatsApp and you test it before launch.' },
        { t: 'It goes live and we fine-tune', b: 'We review real conversations and adjust the answers so it keeps getting better.' }
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Do I need to change my WhatsApp number?', a: 'Not necessarily. During the diagnosis we review your current number and I explain the options to connect it to the official WhatsApp Business platform.' },
        { q: 'Can the assistant make mistakes?', a: 'I limit it to your business information and define what to do when it doesn’t know an answer: in that case it hands the conversation to someone on your team.' },
        { q: 'Can I see the conversations?', a: 'Yes. You get access to the conversations and requests the assistant handled, so you can review and improve the answers.' },
        { q: 'How much does it cost?', a: 'It depends on what it needs to handle and which tools it connects to. After the free diagnosis I send you a proposal with clear scope, timeline and price.' },
        { q: 'What happens after launch?', a: 'I stay available for tweaks, improvements and support. You also get the access and documentation for everything we built.' }
      ],
      cta: 'I want my assistant',
      wa: 'Hi Kevin, I saw the WhatsApp assistant page on Hágale Labs and I want one for my business.'
    }
  },
  {
    id: 'bot', need: 'bot', icon: ICON.bot,
    es: {
      slug: 'bots-ia',
      name: 'Bots con IA para tu negocio',
      short: 'Leen documentos, cotizan y reportan por ti',
      title: 'Bots con IA para tareas internas de tu negocio | Hágale Labs',
      desc: 'Bots con inteligencia artificial que trabajan para ti y tu equipo: leen documentos, resumen información, preparan cotizaciones y redactan reportes. Desarrollo a la medida desde Medellín, Colombia.',
      h1: 'Un bot con IA que hace el trabajo de oficina que nadie quiere hacer.',
      lead: 'Lee facturas y contratos, resume información, arma cotizaciones y redacta reportes. Tu equipo deja de copiar y pegar y se dedica a lo que sí genera dinero.',
      includesTitle: 'Qué incluye',
      includes: [
        'Lectura de PDF, correos, facturas y formularios',
        'Resúmenes y reportes redactados automáticamente',
        'Cotizaciones y documentos a partir de tus plantillas',
        'Conexión con tus sistemas y hojas de cálculo',
        'Revisión humana donde importa',
        'Documentación y soporte'
      ],
      forTitle: '¿Qué tareas puede hacer?',
      forLead: 'Si una tarea es repetitiva, se basa en documentos y sigue reglas claras, probablemente un bot la puede hacer.',
      forWho: [
        { t: 'Cotizaciones', b: 'Toma la solicitud del cliente, consulta tus precios y arma la cotización lista para revisar y enviar.' },
        { t: 'Lectura de documentos', b: 'Extrae datos de facturas, contratos u hojas de vida y los organiza donde los necesitas.' },
        { t: 'Reportes', b: 'Junta información de varias fuentes y redacta el resumen semanal o mensual por ti.' },
        { t: 'Correos y solicitudes', b: 'Clasifica, prioriza y prepara borradores de respuesta para que tu equipo solo revise.' }
      ],
      howTitle: 'Cómo funciona',
      how: [
        { t: 'Elegimos la tarea', b: 'Revisamos tu operación y escogemos la tarea que más tiempo le quita a tu equipo.' },
        { t: 'Construyo el bot', b: 'Lo conecto a tus documentos y herramientas y defino dónde debe revisar una persona.' },
        { t: 'Lo usas y lo mejoramos', b: 'Medimos el tiempo que ahorra y lo ajustamos con casos reales.' }
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿En qué se diferencia del asistente de WhatsApp?', a: 'El asistente de WhatsApp atiende a tus clientes. El bot con IA trabaja hacia adentro: ayuda a ti y a tu equipo con documentos, cotizaciones y reportes.' },
        { q: '¿Mi información está segura?', a: 'Diseño cada bot para que acceda solo a lo que necesita, con tus propias cuentas y accesos. Al terminar recibes las credenciales y la documentación.' },
        { q: '¿Qué inteligencia artificial usan?', a: 'Trabajo principalmente con Claude, de Anthropic, y elijo el modelo según la tarea, el volumen y el costo.' },
        { q: '¿Cuánto cuesta?', a: 'Depende de la tarea y de los sistemas a conectar. Después del diagnóstico gratuito recibes una propuesta con alcance, tiempos y precio claros.' },
        { q: '¿Reemplaza a mi equipo?', a: 'No. Le quita las tareas repetitivas para que tu equipo se dedique a atender clientes, vender y decidir.' }
      ],
      cta: 'Quiero un bot para mi negocio',
      wa: 'Hola Kevin, vi la página de bots con IA de Hágale Labs y quiero automatizar una tarea interna de mi negocio.'
    },
    en: {
      slug: 'ai-bots',
      name: 'AI bots for your business',
      short: 'They read documents, quote and report for you',
      title: 'AI bots for your business’s internal tasks | Hágale Labs',
      desc: 'AI bots that work for you and your team: they read documents, summarize information, prepare quotes and write reports. Custom development from Medellín, Colombia.',
      h1: 'An AI bot that does the office work nobody wants to do.',
      lead: 'It reads invoices and contracts, summarizes information, builds quotes and writes reports. Your team stops copy-pasting and focuses on what actually makes money.',
      includesTitle: 'What’s included',
      includes: [
        'Reads PDFs, emails, invoices and forms',
        'Summaries and reports written automatically',
        'Quotes and documents from your templates',
        'Connected to your systems and spreadsheets',
        'Human review where it matters',
        'Documentation and support'
      ],
      forTitle: 'What tasks can it handle?',
      forLead: 'If a task is repetitive, document-based and follows clear rules, a bot can probably do it.',
      forWho: [
        { t: 'Quotes', b: 'Takes the customer’s request, checks your prices and builds a quote ready to review and send.' },
        { t: 'Reading documents', b: 'Pulls data from invoices, contracts or résumés and organizes it where you need it.' },
        { t: 'Reports', b: 'Gathers information from several sources and writes the weekly or monthly summary for you.' },
        { t: 'Emails and requests', b: 'Sorts, prioritizes and drafts replies so your team only has to review.' }
      ],
      howTitle: 'How it works',
      how: [
        { t: 'We pick the task', b: 'We review your operation and choose the task that takes up most of your team’s time.' },
        { t: 'I build the bot', b: 'I connect it to your documents and tools and define where a person should review.' },
        { t: 'You use it and we improve it', b: 'We measure the time it saves and tune it with real cases.' }
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'How is it different from the WhatsApp assistant?', a: 'The WhatsApp assistant serves your customers. The AI bot works inward: it helps you and your team with documents, quotes and reports.' },
        { q: 'Is my information safe?', a: 'I design each bot to access only what it needs, using your own accounts and access. At the end you get the credentials and documentation.' },
        { q: 'Which AI do you use?', a: 'I mainly work with Claude, by Anthropic, and choose the model based on the task, volume and cost.' },
        { q: 'How much does it cost?', a: 'It depends on the task and the systems to connect. After the free diagnosis you get a proposal with clear scope, timeline and price.' },
        { q: 'Does it replace my team?', a: 'No. It takes the repetitive work off their plate so they can focus on serving customers, selling and making decisions.' }
      ],
      cta: 'I want a bot for my business',
      wa: 'Hi Kevin, I saw the AI bots page on Hágale Labs and I want to automate an internal task in my business.'
    }
  },
  {
    id: 'auto', need: 'auto', icon: ICON.flow,
    es: {
      slug: 'automatizacion',
      name: 'Automatización',
      short: 'Tareas repetitivas que se hacen solas',
      title: 'Automatización de procesos con n8n para pymes | Hágale Labs',
      desc: 'Conecto las herramientas que ya usas (WhatsApp, correo, hojas de cálculo, CRM, facturación) para que las tareas repetitivas se hagan solas. Automatización con n8n desde Medellín, Colombia.',
      h1: 'Las tareas que repites cada día, hechas solas.',
      lead: 'Conecto las herramientas que ya usas para que la información pase de un lado a otro sin que nadie la copie: pedidos, registros, avisos y reportes.',
      includesTitle: 'Qué incluye',
      includes: [
        'Mapa de tu proceso actual y qué automatizar primero',
        'Flujos en n8n entre tus herramientas',
        'Avisos por WhatsApp, correo o Slack',
        'Manejo de errores y alertas',
        'Documentación para que entiendas cada flujo',
        'Soporte y nuevas automatizaciones cuando las necesites'
      ],
      forTitle: 'Ejemplos de lo que se puede automatizar',
      forLead: 'Si alguien de tu equipo pasa datos de un sistema a otro a mano, ahí hay una automatización.',
      forWho: [
        { t: 'Ventas', b: 'Cada cliente nuevo del formulario o de WhatsApp queda registrado en tu CRM o en tu hoja de cálculo.' },
        { t: 'Pedidos y facturación', b: 'Cuando entra un pedido se genera la factura, se avisa a bodega y se le confirma al cliente.' },
        { t: 'Avisos y recordatorios', b: 'Recordatorios de pago, de citas o de renovación que se envían solos en el momento justo.' },
        { t: 'Reportes', b: 'Los números del día o de la semana llegan a tu correo sin que nadie los arme.' }
      ],
      howTitle: 'Cómo funciona',
      how: [
        { t: 'Mapeamos el proceso', b: 'Revisamos paso a paso cómo trabaja tu equipo y dónde se pierde tiempo.' },
        { t: 'Construyo los flujos', b: 'Conecto tus herramientas con n8n y los probamos con datos reales.' },
        { t: 'Lo dejamos corriendo', b: 'Monitoreo los flujos, te aviso si algo falla y seguimos sumando automatizaciones.' }
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Qué es n8n?', a: 'Es una plataforma para conectar aplicaciones y crear flujos automáticos. Se puede instalar en tus propios servidores, así que tus datos se quedan contigo.' },
        { q: '¿Tengo que cambiar mis herramientas?', a: 'No. La idea es conectar lo que ya usas. Solo te recomiendo cambiar algo si de verdad te ahorra trabajo.' },
        { q: '¿Qué pasa si un flujo falla?', a: 'Cada flujo tiene manejo de errores y alertas, para enterarnos y corregirlo antes de que afecte a tus clientes.' },
        { q: '¿Cuánto cuesta?', a: 'Depende de cuántos procesos y herramientas conectemos. Después del diagnóstico gratuito recibes una propuesta con alcance, tiempos y precio claros.' },
        { q: '¿Puedo combinarlo con IA?', a: 'Sí. Muchas automatizaciones mejoran con un paso de IA, por ejemplo para leer un documento o clasificar un mensaje antes de seguir el flujo.' }
      ],
      cta: 'Quiero automatizar',
      wa: 'Hola Kevin, vi la página de automatización de Hágale Labs y quiero automatizar tareas de mi negocio.'
    },
    en: {
      slug: 'automation',
      name: 'Automation',
      short: 'Repetitive tasks that run themselves',
      title: 'Process automation with n8n for small businesses | Hágale Labs',
      desc: 'I connect the tools you already use (WhatsApp, email, spreadsheets, CRM, invoicing) so repetitive tasks run themselves. n8n automation from Medellín, Colombia.',
      h1: 'The tasks you repeat every day, done on their own.',
      lead: 'I connect the tools you already use so information flows between them without anyone copying it: orders, records, notifications and reports.',
      includesTitle: 'What’s included',
      includes: [
        'A map of your current process and what to automate first',
        'n8n workflows between your tools',
        'Notifications via WhatsApp, email or Slack',
        'Error handling and alerts',
        'Documentation so you understand every workflow',
        'Support and new automations when you need them'
      ],
      forTitle: 'Examples of what can be automated',
      forLead: 'If someone on your team moves data from one system to another by hand, there’s an automation waiting.',
      forWho: [
        { t: 'Sales', b: 'Every new lead from your form or WhatsApp is logged in your CRM or spreadsheet.' },
        { t: 'Orders and invoicing', b: 'When an order comes in, the invoice is generated, the warehouse is notified and the customer gets a confirmation.' },
        { t: 'Notifications and reminders', b: 'Payment, appointment or renewal reminders sent automatically at the right moment.' },
        { t: 'Reports', b: 'The day’s or week’s numbers land in your inbox without anyone putting them together.' }
      ],
      howTitle: 'How it works',
      how: [
        { t: 'We map the process', b: 'We go step by step through how your team works and where time gets lost.' },
        { t: 'I build the workflows', b: 'I connect your tools with n8n and we test them with real data.' },
        { t: 'We leave it running', b: 'I monitor the workflows, let you know if something fails and we keep adding automations.' }
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'What is n8n?', a: 'It’s a platform to connect apps and build automatic workflows. It can run on your own servers, so your data stays with you.' },
        { q: 'Do I have to change my tools?', a: 'No. The idea is to connect what you already use. I only recommend changing something if it truly saves you work.' },
        { q: 'What if a workflow fails?', a: 'Every workflow has error handling and alerts, so we find out and fix it before it affects your customers.' },
        { q: 'How much does it cost?', a: 'It depends on how many processes and tools we connect. After the free diagnosis you get a proposal with clear scope, timeline and price.' },
        { q: 'Can I combine it with AI?', a: 'Yes. Many automations get better with an AI step, for example to read a document or classify a message before the workflow continues.' }
      ],
      cta: 'I want to automate',
      wa: 'Hi Kevin, I saw the automation page on Hágale Labs and I want to automate tasks in my business.'
    }
  },
  {
    id: 'app', need: 'app', icon: ICON.phone,
    es: {
      slug: 'apps-moviles',
      name: 'Apps para celular',
      short: 'Tu app en iPhone y Android',
      title: 'Desarrollo de apps móviles para iPhone y Android en Colombia | Hágale Labs',
      desc: 'Tu aplicación para iPhone y Android, desde la idea hasta publicarla en App Store y Google Play. Desarrollo de apps móviles a la medida desde Medellín, Colombia.',
      h1: 'Tu app en iPhone y Android, de la idea a las tiendas.',
      lead: 'Diseño y construyo tu aplicación: un solo desarrollo para los dos sistemas, avances que puedes probar en tu celular y acompañamiento hasta publicarla.',
      includesTitle: 'Qué incluye',
      includes: [
        'Definición de funciones y prioridades',
        'Diseño de pantallas fácil de usar',
        'Una sola app para iPhone y Android',
        'Backend, base de datos y notificaciones',
        'Publicación en App Store y Google Play',
        'Código, accesos y documentación son tuyos'
      ],
      forTitle: '¿Para quién es?',
      forLead: 'Para negocios que quieren estar en el celular de sus clientes y para emprendedores con una idea por lanzar.',
      forWho: [
        { t: 'Emprendedores', b: 'Convertimos tu idea en una primera versión que puedas mostrar a clientes e inversionistas.' },
        { t: 'Comunidades y conjuntos', b: 'Como TocToc!: pases de visita con QR, avisos, paquetes y reservas en una sola app.' },
        { t: 'Negocios con clientes frecuentes', b: 'Pedidos, reservas, puntos o membresías directamente en el celular de tu cliente.' },
        { t: 'Equipos en campo', b: 'Apps internas para registrar visitas, inventarios o entregas desde cualquier lugar.' }
      ],
      howTitle: 'Cómo funciona',
      how: [
        { t: 'Definimos la primera versión', b: 'Elegimos las funciones que de verdad necesitas para salir al mercado.' },
        { t: 'Construimos por etapas', b: 'Cada avance lo instalas en tu celular, lo pruebas y me das tu opinión.' },
        { t: 'Publicamos', b: 'Preparo todo para App Store y Google Play y te acompaño en la revisión de las tiendas.' }
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Tengo que hacer una app para iPhone y otra para Android?', a: 'No. Construyo una sola app que funciona en iPhone y en Android, lo que reduce tiempo y costo sin sacrificar una experiencia fluida.' },
        { q: '¿Puedo probar la app antes de publicarla?', a: 'Sí. Durante el desarrollo te comparto versiones de prueba para que la instales en tu celular.' },
        { q: '¿Quién publica la app en las tiendas?', a: 'Yo preparo y subo la app, idealmente con tus propias cuentas de desarrollador, para que la app quede a tu nombre.' },
        { q: '¿Cuánto cuesta?', a: 'Depende de las funciones de la primera versión. Después del diagnóstico gratuito recibes una propuesta con alcance, tiempos y precio claros.' },
        { q: '¿Y después del lanzamiento?', a: 'Sigo disponible para mejoras, actualizaciones de los sistemas operativos y soporte.' }
      ],
      cta: 'Quiero mi app',
      wa: 'Hola Kevin, vi la página de apps móviles de Hágale Labs y quiero hablar de una app.'
    },
    en: {
      slug: 'mobile-apps',
      name: 'Mobile apps',
      short: 'Your app on iPhone and Android',
      title: 'iPhone and Android app development in Colombia | Hágale Labs',
      desc: 'Your iPhone and Android app, from idea to App Store and Google Play. Custom mobile app development from Medellín, Colombia.',
      h1: 'Your app on iPhone and Android, from idea to the stores.',
      lead: 'I design and build your app: one codebase for both platforms, progress you can test on your phone and support all the way to launch.',
      includesTitle: 'What’s included',
      includes: [
        'Defining features and priorities',
        'Easy-to-use screen design',
        'One app for iPhone and Android',
        'Backend, database and notifications',
        'Publishing on the App Store and Google Play',
        'The code, access and documentation are yours'
      ],
      forTitle: 'Who is it for?',
      forLead: 'For businesses that want to be on their customers’ phones and for founders with an idea to launch.',
      forWho: [
        { t: 'Founders', b: 'We turn your idea into a first version you can show to customers and investors.' },
        { t: 'Communities and residential complexes', b: 'Like TocToc!: QR visitor passes, notices, packages and bookings in a single app.' },
        { t: 'Businesses with repeat customers', b: 'Orders, bookings, points or memberships right on your customer’s phone.' },
        { t: 'Field teams', b: 'Internal apps to log visits, inventory or deliveries from anywhere.' }
      ],
      howTitle: 'How it works',
      how: [
        { t: 'We define the first version', b: 'We choose the features you really need to get to market.' },
        { t: 'We build in stages', b: 'You install each milestone on your phone, test it and give me feedback.' },
        { t: 'We publish', b: 'I prepare everything for the App Store and Google Play and support you through store review.' }
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Do I need one app for iPhone and another for Android?', a: 'No. I build a single app that runs on iPhone and Android, which cuts time and cost without sacrificing a smooth experience.' },
        { q: 'Can I test the app before it’s published?', a: 'Yes. During development I share test builds so you can install them on your phone.' },
        { q: 'Who publishes the app to the stores?', a: 'I prepare and upload the app, ideally with your own developer accounts, so the app is in your name.' },
        { q: 'How much does it cost?', a: 'It depends on the features of the first version. After the free diagnosis you get a proposal with clear scope, timeline and price.' },
        { q: 'And after launch?', a: 'I stay available for improvements, operating system updates and support.' }
      ],
      cta: 'I want my app',
      wa: 'Hi Kevin, I saw the mobile apps page on Hágale Labs and I’d like to talk about an app.'
    }
  },
  {
    id: 'custom', need: 'custom', icon: ICON.code,
    es: {
      slug: 'desarrollo-a-la-medida',
      name: 'Desarrollo a la medida',
      short: 'Software hecho para tu proceso',
      title: 'Desarrollo de software a la medida en Colombia | Hágale Labs',
      desc: 'Plataformas web, sistemas internos e integraciones hechos para la forma en que trabaja tu negocio. Desarrollo de software a la medida desde Medellín, Colombia.',
      h1: 'Software hecho para cómo trabaja tu negocio, no al revés.',
      lead: 'Cuando ninguna herramienta del mercado se ajusta, construyo la tuya: plataformas web, sistemas internos e integraciones, con más de 5 años de experiencia en equipos de producto.',
      includesTitle: 'Qué incluye',
      includes: [
        'Análisis de tu proceso y propuesta técnica',
        'Plataformas web y paneles de administración',
        'Backend, bases de datos e integraciones con APIs',
        'Infraestructura en la nube (AWS)',
        'Pruebas y entregas por etapas',
        'Código, accesos y documentación son tuyos'
      ],
      forTitle: '¿Cuándo tiene sentido?',
      forLead: 'Cuando tu operación depende de hojas de cálculo, procesos manuales o varias herramientas que no se hablan.',
      forWho: [
        { t: 'Paneles de administración', b: 'Una vista en tiempo real de pedidos, inventario, clientes o turnos, como el panel de TocToc!.' },
        { t: 'Plataformas web', b: 'Sitios y plataformas para atraer clientes y afiliados, como el de Credique.' },
        { t: 'Sistemas internos', b: 'Reemplaza las hojas de cálculo críticas por un sistema con permisos, historial y reportes.' },
        { t: 'Integraciones', b: 'Conecta tu software con pasarelas de pago, facturación electrónica u otros sistemas.' }
      ],
      howTitle: 'Cómo funciona',
      how: [
        { t: 'Entiendo tu operación', b: 'Revisamos el proceso completo y definimos qué debe resolver el sistema primero.' },
        { t: 'Construyo por etapas', b: 'Entregas frecuentes que puedes ver y probar, con prioridades claras.' },
        { t: 'Lanzamos y acompaño', b: 'Lo publico, capacito a tu equipo y sigo disponible para soporte y mejoras.' }
      ],
      faqTitle: 'Preguntas frecuentes',
      faq: [
        { q: '¿Con qué tecnologías trabajas?', a: 'React, Angular, TypeScript, Node.js, .NET Core, GraphQL, MongoDB, SQL y AWS, entre otras. Elijo según el proyecto, no por moda.' },
        { q: '¿El código es mío?', a: 'Sí. Al terminar recibes el código, los accesos y la documentación del proyecto.' },
        { q: '¿Puedes mejorar un sistema que ya tengo?', a: 'Sí. Primero reviso el estado actual y te digo con honestidad si conviene mejorarlo o rehacer alguna parte.' },
        { q: '¿Cuánto cuesta?', a: 'Depende del alcance. Después del diagnóstico gratuito recibes una propuesta con alcance, tiempos y precio claros, y podemos dividirla en etapas.' },
        { q: '¿Trabajas solo?', a: 'Soy la persona responsable del proyecto de principio a fin, así hablas siempre con quien construye tu sistema.' }
      ],
      cta: 'Quiero mi sistema',
      wa: 'Hola Kevin, vi la página de desarrollo a la medida de Hágale Labs y quiero hablar de un proyecto.'
    },
    en: {
      slug: 'custom-software',
      name: 'Custom development',
      short: 'Software built around your process',
      title: 'Custom software development in Colombia | Hágale Labs',
      desc: 'Web platforms, internal systems and integrations built around the way your business works. Custom software development from Medellín, Colombia.',
      h1: 'Software built around how your business works, not the other way around.',
      lead: 'When no off-the-shelf tool fits, I build yours: web platforms, internal systems and integrations, backed by 5+ years on product teams.',
      includesTitle: 'What’s included',
      includes: [
        'Process analysis and technical proposal',
        'Web platforms and admin dashboards',
        'Backend, databases and API integrations',
        'Cloud infrastructure (AWS)',
        'Testing and staged deliveries',
        'The code, access and documentation are yours'
      ],
      forTitle: 'When does it make sense?',
      forLead: 'When your operation runs on spreadsheets, manual processes or several tools that don’t talk to each other.',
      forWho: [
        { t: 'Admin dashboards', b: 'A real-time view of orders, inventory, customers or shifts, like the TocToc! dashboard.' },
        { t: 'Web platforms', b: 'Websites and platforms that attract customers and affiliates, like Credique’s.' },
        { t: 'Internal systems', b: 'Replace critical spreadsheets with a system that has permissions, history and reports.' },
        { t: 'Integrations', b: 'Connect your software with payment gateways, e-invoicing or other systems.' }
      ],
      howTitle: 'How it works',
      how: [
        { t: 'I learn your operation', b: 'We review the whole process and define what the system must solve first.' },
        { t: 'I build in stages', b: 'Frequent deliveries you can see and test, with clear priorities.' },
        { t: 'We launch and I stay on', b: 'I deploy it, train your team and stay available for support and improvements.' }
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'Which technologies do you use?', a: 'React, Angular, TypeScript, Node.js, .NET Core, GraphQL, MongoDB, SQL and AWS, among others. I choose for the project, not the trend.' },
        { q: 'Is the code mine?', a: 'Yes. At the end you get the code, access and documentation for the project.' },
        { q: 'Can you improve a system I already have?', a: 'Yes. I first review its current state and tell you honestly whether to improve it or rebuild some parts.' },
        { q: 'How much does it cost?', a: 'It depends on the scope. After the free diagnosis you get a proposal with clear scope, timeline and price, and we can split it into stages.' },
        { q: 'Do you work alone?', a: 'I’m the person responsible for the project from start to finish, so you always talk to the one building your system.' }
      ],
      cta: 'I want my system',
      wa: 'Hi Kevin, I saw the custom development page on Hágale Labs and I’d like to talk about a project.'
    }
  }
];
