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
    publications: 'Publicaciones',
    articles: 'Artículos',
    research: 'Informes',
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
      metaDesc: 'Informes de Open Andes sobre geoeconomía, logística y finanzas LatAm-Asia.',
      metaTitle: 'Informes — Open Andes',
      heroTitle: 'Informes',
      heroDesc:
        'Mesas de investigación aplicada de Open Andes sobre geoeconomía, logística y finanzas en el corredor LatAm-Asia.',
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
      tagline: 'Agenda institucional',
      heroTitle: 'Mesas y encuentros',
      heroSubtitle:
        'Instancias de trabajo sobre riesgo geopolítico, cadenas de suministro y cambios tecnológicos para comités directivos.',
      ctaAgenda2050Lab: 'Ver agenda',
      statsTitle: 'Registro de convocatorias',
      statsSubtitle:
        'Ciclo 2025-2026 de encuentros, briefings y mesas de trabajo convocadas por Open Andes.',
      statEvents: 'Convocatorias',
      statLabs: 'Ejes transversales',
      statManagement: 'Acceso centralizado',
      contentGeopoliticsTitle: 'Gobernanza de largo plazo y riesgo estratégico',
      contentGeopoliticsDesc:
        'Lectura de cambios regulatorios, reacomodos de poder y puntos ciegos para decisiones de directorio.',
      contentTrainingTitle: 'Infraestructura, espacio cercano y corredores',
      contentTrainingDesc:
        'Resiliencia logística, conectividad orbital, minerales críticos y continuidad de activos.',
      lab2050Title: 'Ejes de trabajo',
      lab2050Desc:
        'Marco transversal de Open Andes aplicado a exposición de capital, regulación y continuidad operativa en todos los ciclos.',
      contentForesightTitle: 'IA, datos cerebrales y fronteras tecnológicas',
      contentForesightDesc:
        'Implicancias operativas, de privacidad y competitivas de sistemas autónomos y neurotecnología.',
      contentInnovationTitle: 'Biología sintética, longevidad y cadenas de suministro',
      contentInnovationDesc:
        'Cambios en insumos, salud, agroindustria y modelos operativos impulsados por biotecnología.',
      faqsTitle: 'Preguntas frecuentes',
      faq1Title: '¿Cómo se gestionan el acceso y la agenda?',
      faq1Desc:
        'Las invitaciones, confirmaciones y fechas se administran de forma centralizada en Luma.',
      faq2Title: '¿Qué formato tienen estas instancias?',
      faq2Desc:
        'Mesas de trabajo y briefings enfocados en riesgo estructural, continuidad y lectura de entorno.',
      faq3Title: '¿Cómo solicitar una sesión privada o alianza?',
      faq3Desc:
        'Escríbenos a contacto@openandes.org para coordinar un briefing a medida o una mesa sectorial.',
      ctaTitle: 'Próximas fechas',
      ctaSubtitle:
        'Consulta el calendario vigente y solicita cupo para las próximas convocatorias.',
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
