// Texto de la política de privacidad (ES y EN). Edita aquí y corre: node tools/build-services.js
// Nota: es una base clara y honesta sobre lo que hace el sitio; conviene que la revise un abogado.
const UPDATED = { es: '5 de diciembre de 2026', en: 'December 5, 2026' };

module.exports = {
  es: {
    slug: 'privacidad',
    title: 'Política de privacidad | Hágale Labs',
    desc: 'Cómo trata Hágale Labs la información de las personas que visitan hagalelabs.dev y lo contactan, según la Ley 1581 de 2012 de Colombia.',
    h1: 'Política de privacidad',
    updated: 'Última actualización: ' + UPDATED.es,
    sections: [
      ['Quién es el responsable', ['Hágale Labs es el nombre comercial de Kevin Andrés Gutiérrez, desarrollador de software en Medellín, Antioquia, Colombia. Para cualquier asunto sobre tus datos escribe a contacto@kevgvdevs.com.']],
      ['Qué información recibo', [
        'Formulario de contacto: tus respuestas y tu nombre (si lo escribes) no se guardan en este sitio. Solo se usan en tu navegador para armar el mensaje que tú decides enviar por WhatsApp o por correo.',
        'WhatsApp y correo: si me escribes, recibo tu número o tu correo, tu nombre y lo que me cuentes en la conversación.',
        'Estadísticas de visitas: uso Google Analytics y GoatCounter para saber cuántas personas visitan el sitio, desde qué páginas llegan y qué botones usan. Estas herramientas pueden registrar datos técnicos como tu dirección IP abreviada, el tipo de dispositivo y navegador, y tu país o ciudad aproximados.'
      ]],
      ['Para qué la uso', [
        'Para responderte, preparar el diagnóstico y la propuesta que me pidas y dar seguimiento al proyecto.',
        'Para entender qué partes del sitio funcionan mejor y mejorarlas.',
        'No vendo ni alquilo tu información, y no la uso para enviarte publicidad sin tu permiso.'
      ]],
      ['Cookies', ['Google Analytics usa cookies para distinguir visitas. GoatCounter no usa cookies. Puedes bloquear o borrar las cookies desde la configuración de tu navegador, y el sitio seguirá funcionando.']],
      ['Con quién se comparte', ['Tu información pasa por los servicios que hacen funcionar el sitio y la comunicación: Google (Analytics), GoatCounter (estadísticas), Meta (WhatsApp), GitHub y Cloudflare (alojamiento y seguridad del sitio) y el proveedor de correo. Algunos de ellos guardan datos fuera de Colombia, bajo sus propias políticas de privacidad.']],
      ['Tus derechos', [
        'Según la Ley 1581 de 2012 y sus decretos reglamentarios, puedes conocer, actualizar y rectificar tus datos, pedir prueba de tu autorización, saber cómo se han usado, revocar la autorización o pedir que se eliminen, y presentar quejas ante la Superintendencia de Industria y Comercio.',
        'Para ejercerlos escribe a contacto@kevgvdevs.com. Respondo las consultas en un máximo de 10 días hábiles y los reclamos en un máximo de 15 días hábiles.'
      ]],
      ['Cuánto tiempo la guardo', ['Guardo las conversaciones y datos de contacto mientras exista una relación comercial o sean necesarios para responderte, y los elimino cuando me lo pidas, salvo que la ley obligue a conservarlos.']],
      ['Cambios', ['Si esta política cambia, publicaré la nueva versión en esta página con su fecha de actualización.']]
    ],
    back: 'Volver al inicio', footer: 'Privacidad'
  },
  en: {
    slug: 'privacy',
    title: 'Privacy policy | Hágale Labs',
    desc: 'How Hágale Labs handles the information of people who visit hagalelabs.dev and get in touch, under Colombia’s Law 1581 of 2012.',
    h1: 'Privacy policy',
    updated: 'Last updated: ' + UPDATED.en,
    sections: [
      ['Who is responsible', ['Hágale Labs is the trade name of Kevin Andrés Gutiérrez, a software developer in Medellín, Antioquia, Colombia. For anything about your data, write to contacto@kevgvdevs.com.']],
      ['What information I receive', [
        'Contact form: your answers and your name (if you type it) are not stored on this site. They are only used in your browser to build the message you choose to send by WhatsApp or email.',
        'WhatsApp and email: if you write to me, I receive your number or email address, your name and whatever you share in the conversation.',
        'Visit statistics: I use Google Analytics and GoatCounter to know how many people visit the site, which pages they come from and which buttons they use. These tools may record technical data such as your shortened IP address, device and browser type, and approximate country or city.'
      ]],
      ['What I use it for', [
        'To reply to you, prepare the diagnosis and proposal you ask for, and follow up on the project.',
        'To understand which parts of the site work best and improve them.',
        'I don’t sell or rent your information, and I don’t use it to send you advertising without your permission.'
      ]],
      ['Cookies', ['Google Analytics uses cookies to tell visits apart. GoatCounter does not use cookies. You can block or delete cookies in your browser settings and the site will keep working.']],
      ['Who it is shared with', ['Your information goes through the services that run the site and the communication: Google (Analytics), GoatCounter (statistics), Meta (WhatsApp), GitHub and Cloudflare (site hosting and security) and the email provider. Some of them store data outside Colombia, under their own privacy policies.']],
      ['Your rights', [
        'Under Colombia’s Law 1581 of 2012 and its regulations, you can access, update and correct your data, request proof of your consent, learn how it has been used, revoke your consent or ask for it to be deleted, and file complaints with the Superintendence of Industry and Commerce (SIC).',
        'To exercise them, write to contacto@kevgvdevs.com. I answer inquiries within 10 business days and complaints within 15 business days.'
      ]],
      ['How long I keep it', ['I keep conversations and contact details while there is a business relationship or while they are needed to reply to you, and I delete them when you ask, unless the law requires keeping them.']],
      ['Changes', ['If this policy changes, I will publish the new version on this page with its update date.']]
    ],
    back: 'Back to home', footer: 'Privacy'
  }
};
