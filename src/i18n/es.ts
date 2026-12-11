// src/i18n/es.ts
// Fuente de verdad de todas las cadenas de UI en español.
// EN y ZH se tipan contra este archivo: si falta una clave, `astro check` falla.

export const es = {
  meta: {
    siteName: 'Open Andes',
    siteTitle: 'Análisis de Riesgo y Tendencias Globales — Open Andes',
    siteTagline: 'El primer think tank descentralizado y 100% digital.',
    siteDescription:
      'Investigación independiente dedicada a la inteligencia geopolítica y la prospectiva geoeconómica en el eje América Latina-Asia.',
    ogLocale: 'es_CL',
  },
  nav: {
    about: 'Nosotros',
    whatWeDo: 'Qué hacemos',
    topics: 'Temas',
    experts: 'Quiénes somos',
    advisory: 'Asesoría',
    publications: 'Publicaciones',
    articles: 'Artículos',
    research: 'Investigaciones',
    analysis: 'Análisis',
    commentary: 'Comentarios',
    events: 'Eventos',
    ariaLabel: 'Navegación principal',
  },
  langSwitcher: {
    label: 'Idioma',
    ariaLabel: 'Cambiar idioma',
    es: 'Español',
    en: 'English',
    zh: '简体中文',
  },
  common: {
    readMore: 'Leer más',
    readReport: 'Leer informe',
    downloadPdf: 'Descargar PDF',
    share: 'Compartir',
    relatedPosts: 'Contenido relacionado',
    minRead: 'min de lectura',
    publishedOn: 'Publicado el',
    updatedOn: 'Actualizado el',
    backTo: 'Volver a',
    loading: 'Cargando…',
    skipToContent: 'Saltar al contenido',
    translationPending: 'Traducción próximamente',
    availableIn: 'Disponible en',
  },
  footer: {
    newsletterCta: 'Suscríbete a nuestro newsletter',
    newsletterPlaceholder: 'tu@email.com',
    newsletterButton: 'Enviar',
    newsletterSending: 'Enviando…',
    newsletterNoSpam: 'Sin spam. Puedes darte de baja cuando quieras.',
    newsletterSuccess: '¡Suscripción exitosa!',
    newsletterAlreadySubscribed: 'Este email ya está suscrito.',
    newsletterInvalid: 'Por favor, ingresa un email válido.',
    newsletterError: 'Error al suscribir.',
    newsletterConnectionError: 'Error de conexión. Intenta de nuevo.',
    coordinationLabel: 'Coordinación Regional:',
    coordinationCities: 'Santiago, Chile · Lima, Perú',
    missionStatement:
      'Si miramos el pasado y el futuro, caminaremos con confianza en el presente. Somos un nodo modular de análisis de riesgos, tendencias geoeconómicas, y escenarios prospectivos de toda América. Articulamos conocimiento crítico para anticipar el cambio y tomar decisiones con certidumbre.',
    copyright: '© 2026 OPEN ANDES. Todos los derechos reservados.',
    labCredit: '2050 LAB',
    privacy: 'Privacidad',
    terms: 'Términos',
    cookies: 'Cookies',
    rss: 'RSS',
    contactEmail: 'contacto@openandes.org',
    ariaLinkedIn: 'Open Andes en LinkedIn',
    ariaInstagram: 'Open Andes en Instagram',
  },
  report: {
    typeInforme: 'INFORME',
    typeAnalisis: 'ANÁLISIS',
    typeMirada: 'MIRADA EXPERTA',
    researchLeaders: 'Líderes de investigación',
    associateResearchers: 'Investigadores asociados',
    program: 'Programa',
    author: 'Autor',
    tableOfContents: 'Contenido',
    citeThis: 'Cómo citar este documento',
  },
  about: {
    title: 'Nosotros',
    description: 'Quiénes somos y cómo trabajamos.',
  },
  team: {
    title: 'Equipo',
    description: 'Investigadores y colaboradores de Open Andes.',
  },
  experts: {
    title: 'Expertos',
    description: 'Red de especialistas en geopolítica, geofinanza y logística.',
  },

  // ─── Páginas estáticas ───
  home: {
    metaTitle: 'OPEN ANDES — El primer think tank descentralizado y 100% digital.',
    metaDesc: 'Investigación independiente dedicada a la inteligencia geopolítica y la prospectiva geoeconómica en el eje América Latina-Asia.',
    commentsBriefsTitle: 'Comentarios & Briefs',
    miradas2050: 'Miradas 2050',
    reportBadge: 'INFORME #2',
    researchBadge: 'Investigación',
    analysisBadge: 'Análisis',
    miradasBadge: 'Miradas',
    noTitle: 'Sin título',
    articleFallback: 'Artículo',
    titleFallback: 'Título',
    radarTitle: 'Pulso',
    categoryFallback: 'Análisis',
    readMore: 'Leer más',
    mainAnalysisAlt: 'Análisis Principal',
  },

  pages: {
    monitor: {
      metaDesc: 'Monitor de investigaciones de Open Andes sobre geoeconomía, logística y finanzas LatAm-Asia.',
      metaTitle: 'Investigación LatAm-Asia — OpenAndes',
      tagline: 'Investigación',
      heroTitle: 'LatAm-Asia',
      heroDesc:
        'es una iniciativa de investigación aplicada de Open Andes dedicada al análisis geoeconómico, logístico y financiero de las relaciones entre América Latina y la Cuenca del Indo-Pacífico.',
      previousReports: 'Informes anteriores',
      emptyState: 'No hay publicaciones aún.',
    },
    notFound: {
      metaTitle: 'Error 404',
      sorry: 'Lo sentimos, no encontramos esta página.',
      butDontWorry:
        'Pero no te preocupes, puedes encontrar muchas otras cosas en nuestra página de inicio.',
      backToHome: 'Volver al inicio',
    },
    analisis: {
      metaTitle: 'Análisis — OpenAndes',
      metaDesc: 'Análisis estratégico y geopolítica aplicada bajo la metodología Narrative-Driven Analysis (NDA).',
      heroBadge: 'Open Andes',
      heroTitle: 'Análisis',
      heroDesc: 'Lecturas para la toma de decisiones. Investigaciones y ensayos orientados para exponer las inercias de poder que condicionan el desarrollo regional.',
      emptyState: 'No hay publicaciones aún.',
      categoryFallback: 'Análisis',
      noTitle: 'Sin título',
      articleFallback: 'Artículo',
    },
    topics: {
      indexTitle: 'Temas — Open Andes',
      indexDesc: 'Explora todos los temas que cubrimos: análisis, miradas expertas e investigaciones.',
      indexBadge: 'Open Andes',
      indexHeroTitle: 'Temas',
      indexHeroDesc: 'Explora todos los ejes que cubrimos en nuestros análisis, comentarios de expertos e informes.',
      itemsCountSingular: 'tema',
      itemsCountPlural: 'temas',
      metaTitle: 'Tema — Open Andes',
      metaDesc: 'Análisis y miradas expertas etiquetados con este tema en Open Andes.',
      backToHome: 'Volver al inicio',
      resultsSingular: 'resultado',
      resultsPlural: 'resultados',
      emptyState: 'No hay contenido con este tag.',
      typeAnalisis: 'Análisis',
      typeMiradas: 'Miradas 2050',
      typeInforme: 'Informe',
      topTopics: 'Temas más tratados',
      allTopics: 'Todos los temas',
    },
    comentarios: {
      metaTitle: 'Comentarios — Open Andes',
      metaDesc: 'Perspectivas de coyuntura y columnas sobre los cambios en el poder, el capital y la geopolítica en toda América.',
      heroBadge: 'Open Andes',
      heroTitle: 'Comentarios',
      heroDesc: 'Perspectivas de coyuntura y columnas sobre los cambios en el poder, el capital y la geopolítica en toda América.',
      emptyState: 'No hay publicaciones aún.',
      articleFallback: 'Artículo',
      noTitle: 'Sin título',
      miradasBadge: 'Miradas 2050',
      platformsTitle: 'Plataformas asociadas',
      platformsDesc: 'Espacios editoriales donde Open Andes publica análisis coyuntural y prospectiva de largo plazo.',
    },
    eventos: {
      metaTitle: 'Eventos — OpenAndes',
      tagline: 'Eventos & Encuentros',
      heroTitle: 'Diálogos, Prospectiva y Geopolítica en Acción',
      heroSubtitle:
        'Consolidado de sesiones, mesas ejecutivas y seminarios organizados por Open Andes a través de Luma, integrando las líneas de investigación del think tank y los encuentros de 2050 Futures Lab.',
      ctaAgenda2050Lab: 'Agenda Open Andes',
      statsTitle: 'Cifras del Histórico de Encuentros',
      statsSubtitle:
        'Resultados acumulados del ciclo de eventos 2025-2026. El historial de sesiones articula el análisis estratégico de Open Andes con las vertientes prospectivas de 2050 Futures Lab.',
      statEvents: 'Eventos Realizados',
      statLabs: 'Ejes Analíticos',
      statManagement: 'Gestión en Luma',
      contentGeopoliticsTitle: 'Geopolítica y Sistema Internacional',
      contentGeopoliticsDesc:
        'Análisis crítico de la competencia China-EE.UU., guerra tecnológica, dinámicas en el Sudeste Asiático, Oriente Medio y la política exterior en América Latina.',
      contentTrainingTitle: 'Cultura, Formación y Capacidades',
      contentTrainingDesc:
        'Sesiones de formación continua, aprendizaje de Chino Mandarín, preparación para la carrera diplomática (MRE) y transferencia de capacidades.',
      lab2050Title: '2050 Futures Lab dentro de Open Andes',
      lab2050Desc:
        'Laboratorio de pensamiento prospectivo integrado en el ecosistema de Open Andes, dedicado al diseño de escenarios, mesas privadas y exploración de fronteras tecnológicas.',
      contentForesightTitle: 'Prospectiva y Diseños de Futuro',
      contentForesightDesc:
        'Exploración de tecnologías emergentes, el impacto del Estado frente a la IA, el fin del trabajo, ciudades del futuro y narrativas visuales de poder.',
      contentInnovationTitle: 'Innovación Periférica y Autonomía',
      contentInnovationDesc:
        'Rutas protopianas, análisis de talento regional y marcos conceptuales para fortalecer la presencia colectiva del Sur Global.',
      faqsTitle: 'Preguntas Frecuentes sobre las Sesiones',
      faq1Title: '¿Dónde se gestionan las inscripciones?',
      faq1Desc:
        'Todos los eventos de Open Andes y de 2050 Futures Lab se registran y gestionan de forma centralizada a través de nuestra cuenta oficial en Luma.',
      faq2Title: '¿Las sesiones son abiertas o privadas?',
      faq2Desc:
        'Combinamos seminarios abiertos con resúmenes ejecutivos e insumos de investigación, junto con mesas cerradas y sesiones privadas desarrolladas junto a 2050 Futures Lab.',
      faq3Title: '¿Cómo puedo proponer una sesión o co-organizar un evento?',
      faq3Desc:
        'A través de nuestro formulario de contacto o participando directamente en las dinámicas de la red de Fellows & Strategists de Open Andes.',
      ctaTitle: 'Participa en los Próximos Encuentros',
      ctaSubtitle:
        'Suscríbete a nuestra agenda oficial en Luma para recibir invitaciones a los próximos seminarios, mesas de trabajo y sesiones de Open Andes.',
    },
  },
};


// Convierte recursivamente todos los tipos literales en sus tipos amplios
// (`'Nosotros'` → `string`). Así EN y ZH pueden tener cualquier traducción
// sin que TS exija el mismo literal que en ES.
type DeepWiden<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer U)[]
        ? DeepWiden<U>[]
        : { [K in keyof T]: DeepWiden<T[K]> };

export type UIStrings = DeepWiden<typeof es>;
