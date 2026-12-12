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
      metaTitle: 'Eventos — Open Andes',
      tagline: 'Sesiones Ejecutivas',
      heroTitle: 'Mesas Ejecutivas e Inteligencia Estratégica',
      heroSubtitle:
        'Sesiones cerradas y análisis aplicado sobre riesgo geopolítico, cadenas de suministro y disrupciones tecnológicas para tomadores de decisión.',
      ctaAgenda2050Lab: 'Agenda de Sesiones',
      statsTitle: 'Trayectoria en Sesiones Ejecutivas',
      statsSubtitle:
        'Ciclo 2025-2026 de mesas cerradas, briefings estratégicos y sesiones de trabajo de Open Andes.',
      statEvents: 'Sesiones Ejecutivas',
      statLabs: 'Ejes Estratégicos',
      statManagement: 'Gestión Centralizada',
      contentGeopoliticsTitle: 'Gobernanza de Largo Plazo y Riesgo Estratégico',
      contentGeopoliticsDesc:
        'Anticipación de marcos regulatorios, tensiones geoeconómicas y puntos ciegos corporativos para la toma de decisiones.',
      contentTrainingTitle: 'Infraestructura, Espacio Cercano y Corredores',
      contentTrainingDesc:
        'Resiliencia logística, conectividad orbital, minerales críticos y continuidad de activos estratégicos.',
      lab2050Title: 'Ejes de Trabajo',
      lab2050Desc:
        'Fronteras de Beyond the Future traducidas a exposición estratégica, regulación y continuidad de negocio.',
      contentForesightTitle: 'IA, Datos Cerebrales y Frontera Tecnológica',
      contentForesightDesc:
        'Implicancias operativas, de privacidad y de competencia de los sistemas autónomos y la neurotecnología.',
      contentInnovationTitle: 'Biología Sintética, Longevidad y Cadenas Productivas',
      contentInnovationDesc:
        'Transformación de insumos, salud, agroindustria y modelos de negocio frente a nuevas capacidades biotecnológicas.',
      faqsTitle: 'Preguntas Frecuentes',
      faq1Title: '¿Cómo se gestiona el acceso y la agenda?',
      faq1Desc:
        'Todas las invitaciones, confirmaciones y calendarios de sesiones se administran de forma centralizada en Luma.',
      faq2Title: '¿Cuál es el formato de los encuentros?',
      faq2Desc:
        'Priorizamos mesas redondas cerradas para directivos y tomadores de decisión, complementadas con briefings estratégicos sobre riesgo y tendencias.',
      faq3Title: '¿Cómo solicitar una sesión privada o alianza?',
      faq3Desc:
        'Puedes escribirnos a través del formulario de contacto para coordinar un briefing a medida o co-organizar una mesa sectorial.',
      ctaTitle: 'Agenda Ejecutiva',
      ctaSubtitle:
        'Consulta las próximas sesiones y solicita acceso a nuestras mesas cerradas de análisis estratégico.',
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
