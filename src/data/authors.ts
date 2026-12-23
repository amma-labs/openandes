export interface Author {
  name: string;
  bio: string;
  bio_en?: string;
  bio_zh?: string;
  slug?: string;
  role?: string;
}

export const authors: Record<string, Author> = {
  'valentina-cid-avello': {
    name: 'Valentina Cid A.',
    bio: 'es Trabajadora Social y candidata a Magíster en Seguridad, Defensa y Relaciones Internacionales (ANEPE) y en Prevención, Seguridad Urbana y Política Criminal (UAH). Cuenta con diplomados en Investigación del Crimen Organizado, Criminología y Análisis del Comportamiento Delictivo. Se ha desempeñado en la Subsecretaría de Prevención del Delito y en direcciones de seguridad pública municipal (Iquique, Peñalolén, Alto Hospicio), especializándose en análisis territorial, inteligencia vecinal y gestión de crisis. En Open Andes investiga sobre crimen organizado transnacional, seguridad fronteriza y políticas de prevención.',
  },
  'bernardo-munoz-aguilar': {
    name: 'Bernardo Muñoz Aguilar',
    bio: 'es Doctor en Antropología de la Universidad de Tübingen, Alemania. Es director de 2050 Lab Chile, Desarrollo Sostenible & Territorio.',
    bio_en: "holds a PhD in Anthropology from the University of Tübingen, Germany, and is director of 2050 Lab Chile, Sustainable Development & Territory.",
    bio_zh: "德国图宾根大学人类学博士，2050 Lab Chile（可持续发展与领土）主任。",
  },
  'nicolas-pinzon': {
    name: 'Nicolás H. Pinzón',
    bio: 'es Senior Manager en Strategy& y Strategic Advisor en 2050 Futures Lab. Graduado del London School of Economics (LSE), con formación en estudios asiáticos en City University of Hong Kong y experiencia internacional en Europa, Asia y América Latina. Su trabajo analiza la economía política de los minerales críticos y las cadenas de procesamiento en el Sudeste Asiático. Es colaborador de Open Andes.',
    bio_en: "is a Senior Manager at Strategy& and Strategic Advisor at 2050 Futures Lab, researching the political economy of critical minerals and processing chains in Southeast Asia. He is a collaborator of Open Andes.",
    bio_zh: "Strategy& 高级经理、2050 Futures Lab 战略顾问，研究东南亚关键矿产与加工链的政治经济学，为 Open Andes 合作者。",
  },
  'renzo-juipa': {
    name: 'Renzo Aldair Juipa Peña',
    bio: 'es egresado de Derecho en la Universidad Nacional Mayor de San Marcos. Actualmente realiza prácticas en el Organismo supervisor de la inversión privada en Telecomunicaciones (OSIPTEL). Sus intereses de investigación se centran en la geopolítica, el Derecho regulatorio y la Gestión Pública.',
    bio_en: "is a Law graduate from the National University of San Marcos and an intern at OSIPTEL. His research interests focus on geopolitics, regulatory law, and public management.",
    bio_zh: "圣马科斯国立大学法学毕业生，现于秘鲁电信私营投资监管机构（OSIPTEL）实习，研究方向为地缘政治、监管法与公共管理。",
  },
  'joaquin-vigueras': {
    name: 'Joaquín Vigueras',
    bio: 'es Coordinador de Operaciones & Estrategia en Open Andes. Analista de riesgo político y geofinanciero con foco en mercados emergentes, América Latina y dinámicas BRICS+. Su trabajo traduce señales políticas, regulatorias y macroeconómicas en riesgo cuantificado y evaluación de escenarios para decisiones de inversión y planificación estratégica.',
    bio_en: "is Coordinator of Operations & Strategy at Open Andes and a political and geoeconomic risk analyst focused on emerging markets, Latin America, and BRICS+ dynamics.",
    bio_zh: "Open Andes 运营与战略协调员，政治与地缘金融风险分析师，聚焦新兴市场、拉丁美洲及金砖国家（BRICS+）动态。",
  },
  'george-arwa': {
    name: 'George Arwa',
    bio: 'es fundador y líder ejecutivo de Shaber Slums Dream Team en Nairobi, Kenia, con experiencia comunitaria en asentamientos informales como Korogocho y Dandora.',
    bio_en: 'is founder and executive director of Shaber Slums Dream Team in Nairobi, Kenya, with community experience in informal settlements including Korogocho and Dandora.',
    bio_zh: '肯尼亚内罗毕 Shaber Slums Dream Team 创始人兼执行主任，在科罗戈乔（Korogocho）和丹多拉（Dandora）等非正规聚居区拥有社区工作经验。',
  },
  'francisco-covarrubias': {
    name: 'Francisco Covarrubias Rojas',
    bio: 'es Líder de Investigación en Open Andes. Cientista político y magíster en Desarrollo y Cooperación Internacional, con foco en seguridad internacional, defensa y crimen organizado transnacional.',
  },
  'jimena-valenzuela': {
    name: 'Jimena Valenzuela G.',
    bio: 'es Líder de Investigación en Open Andes. Cientista política especializada en Relaciones Internacionales y Asuntos Estratégicos, con experiencia en el Ministerio de Relaciones Exteriores de Chile y en entornos académicos. Su trabajo se centra en seguridad internacional, negociaciones multilaterales y planificación estratégica de largo plazo.',
    bio_en: "is Research Leader at Open Andes. A political scientist specializing in International Relations and Strategic Affairs, her work centers on international security, multilateral negotiations, and long-term strategic planning.",
    bio_zh: "Open Andes 研究负责人，专注于国际关系与战略事务的政治学者，研究国际安全、多边谈判与长期战略规划。",
  },
  'mauricio-bravo-melendez': {
    name: 'Mauricio Aaron Bravo Melendez',
    bio: 'es politólogo por la Universidad Antonio Ruiz de Montoya (Perú). Miembro del Policy Team de YOUNGO, el constituency oficial de juventud ante la UNFCCC, donde co-diseña documentos de política y materiales técnicos para los procesos de negociación climática. Su trabajo se centra en gobernanza climática, financiamiento climático y participación juvenil en espacios multilaterales.',
  },
  'tyge-helms': {
    name: 'Tyge Helms',
    bio: 'es un analista y consultor especializado en la economía de infraestructuras, la regulación de redes de servicios públicos y distribución eléctrica, y los incentivos estructurales de la transición energética.',
  },
  'sabrina-langer': {
    name: 'Sabrina Langer',
    bio: 'es Lead Futurist en 2050 Futures Lab y Senior Policy Analyst en la OCDE. Socióloga graduada de la Universidad de Buenos Aires (UBA) con una maestría en Ciencias Políticas y de Gobierno de Sciences Po, cuenta con una sólida trayectoria internacional en investigación estratégica y políticas sociales, habiendo trabajado en instituciones como la FAO y la OCDE. Actualmente es colaboradora de Open Andes.',
  },
  'robert-hale': {
    name: 'Robert A. Hale',
    bio: 'es Lead AI Systems Architect en IBM y Foresight Data Scientist en 2050 Futures Lab. Graduado de Stanford University y de la University of Utah, Robert se especializa en arquitecturas de sistemas de IA a escala empresarial, modelado predictivo y gobernanza tecnológica.',
  },
  'danna-mena': {
    name: 'Danna Mena',
    bio: 'es magíster en Derecho Constitucional y Derechos Humanos, con formación como abogada e internacionalista. Desde 2019 representa a colectivos en foros nacionales e internacionales, con trayectoria de colaboración junto a organizaciones como USAID, FMCN y Sureste Sostenible. Su trabajo analiza la justicia climática, los derechos humanos y la geopolítica. Es cofundadora de Hackers por Nuestro Futuro A.C. y actualmente es investigadora asociada en Open Andes.',
    bio_en: "is a researcher in Mesa C at Open Andes and co-host of the Open Andes podcast, focusing on regional political economy and foresight.",
    bio_zh: "Open Andes Mesa C 研究员及播客联合主持人，关注区域政治经济学与前瞻研究。",
  },

  'lautaro-pittier': {
    name: 'Lautaro Ezequiel Pittier',
    bio: 'es Abogado. Profesor Adjunto de Derechos Humanos y Derecho Constitucional en la Universidad Nacional de Lomas de Zamora (UNLZ) y Director de Asuntos Jurídicos de su Facultad de Derecho. Director del Instituto de Derechos Humanos del Colegio de Abogados de Lomas de Zamora. Docente también en la UAI y en la ECAE. Ex relator del fuero Contencioso Administrativo Federal de la Ciudad Autónoma de Buenos Aires.',
    bio_en: "is a researcher at Open Andes (Mesa C) focusing on territorial dynamics, investments, and regional political economy.",
    bio_zh: "Open Andes（Mesa C）研究员，关注领土动态、投资与区域政治经济学。",
  },
  'nahuel-bento': {
    name: 'Nahuel Agustín Bento',
    bio: 'es Abogado y Procurador, Universidad de Mendoza. Especialista y Magister en "Justicia Constitucional y Derechos Humanos", Universidad Alma Mater de Bolonia, Italia. Magister en "Derecho Procesal Penal y Oratoria Forense", Universidad Latinoamericana de Ciencias Jurídicas de Miami, EEUU. Especialista en "Docencia en Entornos Virtuales", Universidad Champagnat de Mendoza, Argentina. Doctorando Universidad de Mendoza.',
  },
  'dina-fazlizhanova': {
    name: 'Dina Fazlizhanova',
    bio: 'es doctora en ciencias por la Skoltech y física graduada con honores de la Universidad Estatal de Moscú (MSU). Ha publicado en Scientific Reports y colaborado con institutos de investigación internacionales. Aporta una perspectiva única respecto a las cadenas de suministro global, recursos estratégicos y dependencias tecnológicas.',
  },
  'tamara-gonzalez': {
    name: 'Tamara González',
    bio: 'es licenciada en Relaciones Internacionales y estudiante de Derecho en la UNAM (Ciudad de México), con experiencia en Corporate Affairs y análisis político.',
  },
  'alvaro-recabal-cervantes': {
    name: 'Álvaro E. Recabal Cervantes',
    bio: 'es Investigador Senior en Open Andes. Oficial de artillería en retiro del Ejército de Chile con más de dos décadas de experiencia en planificación estratégica, gestión operativa y misiones internacionales EUFOR, además de magíster en Ciencia Política por la Universidad de Chile y en Liderazgo y Gestión de Organizaciones por la Universidad de Tarapacá. Su trabajo aborda la geopolítica de los corredores logísticos, la estrategia militar y las dinámicas de poder.',
    bio_en: "is a researcher and collaborator at Open Andes focusing on territorial governance, infrastructure, and regional political economy.",
    bio_zh: "Open Andes 研究员与合作者，关注领土治理、基础设施与区域政治经济学。",
  },
  'micaela-rios': {
    name: 'Micaela Ríos',
    bio: 'es estudiante de Relaciones Internacionales en la Universidad Empresarial Siglo 21 (Córdoba, Argentina).',
  },
  'alessia-caruso': {
    name: 'Alessia Caruso Clerico',
    bio: 'es graduada en Relaciones Internacionales por la Universidad Europea (Madrid, España), con experiencia en gestión de alianzas institucionales y B2B, coordinación de proyectos y apoyo directivo. Analiza política exterior, geopolítica internacional y relaciones internacionales, con interés en Corporate Affairs y Public Affairs.',
  },
  'maria-jose-aguilar': {
    name: 'María José Aguilar',
    bio: 'es Licenciada en Relaciones Internacionales con especialización en Técnicas de Comercio Internacional por la Universidad de El Salvador y diplomado en Derecho Migratorio. Cuenta con experiencia en operaciones de importación y exportación, logística y gestión de proyectos en El Salvador.',
  },
  "anastasia-sokunina": {
    name: "Anastasia Sokunina",
    slug: "anastasia-sokunina",
    role: "Curadora de contenidos y de arte",
    bio: 'es curadora de contenidos y de arte. Es colaboradora en Open Andes.',
    bio_en: "is a content and art curator. She is a contributor at Open Andes.",
    bio_zh: "是内容与艺术策展人，Open Andes 合作撰稿人。"
  },

};
