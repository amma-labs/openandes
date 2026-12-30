export interface MarqueeTile {
  src: string;
  alt: string;
  tag?: string;
  title?: string;
  scope?: string;
  metric?: string;
  cta?: string;
  bg?: string;
  tone?: "light" | "dark";
  fit?: "cover" | "contain";
  frame?: "hero" | "square";
}

export const getHeroTiles = (_lang = "es"): MarqueeTile[] => [
  {"src":"/images/index/6.webp","alt":"Minerales y corredores andinos","tag":"Corredores","title":"Minerales y corredores andinos","scope":"Pacífico Sur","cta":"Ver análisis"},
  {"src":"/images/index/1.webp","alt":"Capital soberano y entrada","tag":"Geopolítica","title":"Capital soberano y entrada","scope":"América","cta":"Consultar"},
  {"src":"/images/index/2.webp","alt":"Riesgo en arbitrajes y activos","tag":"Riesgo","title":"Riesgo en arbitrajes y activos","scope":"Regional","cta":"Explorar"},
  {"src":"/images/index/3.webp","alt":"Escenarios para directorios","tag":"Prospectiva","title":"Escenarios para directorios","scope":"2035+","cta":"Briefing"},
  {"src":"/images/index/4.webp","alt":"Coordinación regional","tag":"Operaciones","title":"Coordinación regional","scope":"Andes","cta":"Briefing"},
];

const STRIP_I18N: Record<string, Record<"es" | "en" | "zh", { title: string; scope: string }>> = {
  "valle-la-carbonera-24669322472_924863d6bf_k.webp": {
    "es": {
      "title": "Valle La Carbonera, Ecuador",
      "scope": "Eje andino y ecosistemas"
    },
    "en": {
      "title": "La Carbonera Valley, Ecuador",
      "scope": "Andean & ecosystems axis"
    },
    "zh": {
      "title": "厄瓜多尔拉卡尔博内拉谷",
      "scope": "安第斯与生态轴"
    }
  },
  "torre-carso-303-cdmx-alejandro-barba-dcecvVBsqTE-unsplash.webp": {
    "es": {
      "title": "Torre Carso 303, Ciudad de México",
      "scope": "Capital y arquitectura corporativa"
    },
    "en": {
      "title": "Carso 303 Tower, Mexico City",
      "scope": "Capital & corporate architecture"
    },
    "zh": {
      "title": "墨西哥城卡尔索303大厦",
      "scope": "首都与商务建筑"
    }
  },
  "ecuador-middle-of-the-world-monument.webp": {
    "es": {
      "title": "Monumento Mitad del Mundo, Ecuador",
      "scope": "Geografía y proyección andina"
    },
    "en": {
      "title": "Middle of the World Monument, Ecuador",
      "scope": "Geography & Andean projection"
    },
    "zh": {
      "title": "厄瓜多尔赤道纪念碑",
      "scope": "地理与安第斯投射"
    }
  },
  "santiago-chile-caio-silva-5W8fDb8f89s-unsplash.webp": {
    "es": {
      "title": "Santiago de Chile",
      "scope": "Cono Sur y gobernanza"
    },
    "en": {
      "title": "Santiago, Chile",
      "scope": "Southern Cone & governance"
    },
    "zh": {
      "title": "智利圣地亚哥",
      "scope": "南锥体与治理"
    }
  },
  "kukulcan-e-mens-hpC8h942zhk-unsplash.webp": {
    "es": {
      "title": "Pirámide de Kukulkán, Yucatán",
      "scope": "Mesoamérica y memoria estatal"
    },
    "en": {
      "title": "Temple of Kukulcán, Yucatán",
      "scope": "Mesoamerica & state memory"
    },
    "zh": {
      "title": "尤卡坦库库尔坎金字塔",
      "scope": "中美洲与历史记忆"
    }
  },
  "quetzal_bird_zdenek-machacek-yeqt115Xkeg-unsplash.webp": {
    "es": {
      "title": "Quetzal, Mesoamérica",
      "scope": "Biodiversidad y corredor verde"
    },
    "en": {
      "title": "Resplendent Quetzal, Mesoamerica",
      "scope": "Biodiversity & green corridor"
    },
    "zh": {
      "title": "中美洲凤尾绿咬鹃",
      "scope": "生物多样性与生态走廊"
    }
  },
  "torre-latinoamerica-cdmx.webp": {
    "es": {
      "title": "Torre Latinoamericana, Ciudad de México",
      "scope": "Infraestructura urbana histórica"
    },
    "en": {
      "title": "Torre Latinoamericana, Mexico City",
      "scope": "Historic urban infrastructure"
    },
    "zh": {
      "title": "墨西哥城拉丁美洲塔",
      "scope": "历史城市基础设施"
    }
  },
  "garza-pacific-ocean.webp": {
    "es": {
      "title": "Pacífico centroamericano",
      "scope": "Rutas marítimas del Pacífico"
    },
    "en": {
      "title": "Central American Pacific",
      "scope": "Pacific maritime corridors"
    },
    "zh": {
      "title": "中美洲太平洋沿岸",
      "scope": "太平洋航运走廊"
    }
  },
  "mexican-food-caballero-TH6YmxEsv24-unsplash.webp": {
    "es": {
      "title": "Gastronomía de México",
      "scope": "Cadenas agroalimentarias y cultura"
    },
    "en": {
      "title": "Mexican Gastronomy",
      "scope": "Agri-food chains & culture"
    },
    "zh": {
      "title": "墨西哥美食",
      "scope": "农业供应链与文化"
    }
  },
  "dama-de-la-noche-jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp": {
    "es": {
      "title": "Dama de la noche, Uruguay",
      "scope": "Plata y transición ecológica"
    },
    "en": {
      "title": "Night-Blooming Jasmine, Uruguay",
      "scope": "Río de la Plata & ecology"
    },
    "zh": {
      "title": "乌拉圭夜来香",
      "scope": "拉普拉塔与生态转型"
    }
  },
  "sao-paulokaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp": {
    "es": {
      "title": "São Paulo, Brasil",
      "scope": "Mercados y escala financiera"
    },
    "en": {
      "title": "São Paulo, Brazil",
      "scope": "Markets & financial scale"
    },
    "zh": {
      "title": "巴西圣保罗",
      "scope": "市场与金融体量"
    }
  },
  "floralis-generica-buenos-aires.webp": {
    "es": {
      "title": "Floralis Genérica, Buenos Aires",
      "scope": "Diseño cívico del Cono Sur"
    },
    "en": {
      "title": "Floralis Genérica, Buenos Aires",
      "scope": "Southern Cone civic design"
    },
    "zh": {
      "title": "布宜诺斯艾利斯金属花雕塑",
      "scope": "南锥体公共设计"
    }
  },
  "iguazu-falls-nadine-marfurt-6l2S5R4TUnc-unsplash.webp": {
    "es": {
      "title": "Cataratas del Iguazú",
      "scope": "Cuencas transfronterizas y energía"
    },
    "en": {
      "title": "Iguazú Falls",
      "scope": "Transboundary basins & energy"
    },
    "zh": {
      "title": "伊瓜苏瀑布",
      "scope": "跨境流域与能源"
    }
  },
  "bellas-artes-cdmxsamuel-reyes-cBUNvxfMShI-unsplash.webp": {
    "es": {
      "title": "Palacio de Bellas Artes, Ciudad de México",
      "scope": "Diplomacia cultural y Estado"
    },
    "en": {
      "title": "Palacio de Bellas Artes, Mexico City",
      "scope": "Cultural diplomacy & statecraft"
    },
    "zh": {
      "title": "墨西哥城艺术宫",
      "scope": "文化外交与国家叙事"
    }
  },
  "iguana-galapagos.webp": {
    "es": {
      "title": "Iguana de las Galápagos, Ecuador",
      "scope": "Soberanía insular y ciencia"
    },
    "en": {
      "title": "Galápagos Iguana, Ecuador",
      "scope": "Insular sovereignty & science"
    },
    "zh": {
      "title": "厄瓜多尔加拉帕戈斯鬣蜥",
      "scope": "海岛主权与科学"
    }
  },
  "United-Nations-Business-Center-sao-paulo.webp": {
    "es": {
      "title": "Corredor corporativo, São Paulo",
      "scope": "Capital institucional en Brasil"
    },
    "en": {
      "title": "Corporate Corridor, São Paulo",
      "scope": "Institutional capital in Brazil"
    },
    "zh": {
      "title": "圣保罗商务走廊",
      "scope": "巴西机构资本"
    }
  },
  "mocorroy-venezuela.webp": {
    "es": {
      "title": "Mocorroy, Venezuela",
      "scope": "Caribe y escenarios energéticos"
    },
    "en": {
      "title": "Mocorroy, Venezuela",
      "scope": "Caribbean & energy scenarios"
    },
    "zh": {
      "title": "委内瑞拉莫科罗伊",
      "scope": "加勒比与能源情景"
    }
  }
};

const STRIP_BASE_TILES: MarqueeTile[] = [
  { src: "/images/homeMarqueeTiles/United-Nations-Business-Center-sao-paulo.webp", alt: "United-Nations-Business-Center-sao-paulo.webp" },
  { src: "/images/homeMarqueeTiles/bellas-artes-cdmxsamuel-reyes-cBUNvxfMShI-unsplash.webp", alt: "bellas-artes-cdmxsamuel-reyes-cBUNvxfMShI-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/dama-de-la-noche-jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp", alt: "dama-de-la-noche-jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/ecuador-middle-of-the-world-monument.webp", alt: "ecuador-middle-of-the-world-monument.webp" },
  { src: "/images/homeMarqueeTiles/floralis-generica-buenos-aires.webp", alt: "floralis-generica-buenos-aires.webp" },
  { src: "/images/homeMarqueeTiles/garza-pacific-ocean.webp", alt: "garza-pacific-ocean.webp" },
  { src: "/images/homeMarqueeTiles/iguana-galapagos.webp", alt: "iguana-galapagos.webp" },
  { src: "/images/homeMarqueeTiles/iguazu-falls-nadine-marfurt-6l2S5R4TUnc-unsplash.webp", alt: "iguazu-falls-nadine-marfurt-6l2S5R4TUnc-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/kukulcan-e-mens-hpC8h942zhk-unsplash.webp", alt: "kukulcan-e-mens-hpC8h942zhk-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/mexican-food-caballero-TH6YmxEsv24-unsplash.webp", alt: "mexican-food-caballero-TH6YmxEsv24-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/mocorroy-venezuela.webp", alt: "mocorroy-venezuela.webp" },
  { src: "/images/homeMarqueeTiles/quetzal_bird_zdenek-machacek-yeqt115Xkeg-unsplash.jpg", alt: "quetzal_bird_zdenek-machacek-yeqt115Xkeg-unsplash.jpg" },
  { src: "/images/homeMarqueeTiles/santiago-chile-caio-silva-5W8fDb8f89s-unsplash.webp", alt: "santiago-chile-caio-silva-5W8fDb8f89s-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/sao-paulokaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp", alt: "sao-paulokaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/torre-carso-303-cdmx-alejandro-barba-dcecvVBsqTE-unsplash.webp", alt: "torre-carso-303-cdmx-alejandro-barba-dcecvVBsqTE-unsplash.webp" },
  { src: "/images/homeMarqueeTiles/torre-latinoamerica-cdmx.webp", alt: "torre-latinoamerica-cdmx.webp" },
  { src: "/images/homeMarqueeTiles/valle-la-carbonera-24669322472_924863d6bf_k.webp", alt: "valle-la-carbonera-24669322472_924863d6bf_k.webp" },
];

export const getStripTiles = (lang: "es" | "en" | "zh" = "es"): MarqueeTile[] =>
  STRIP_BASE_TILES.map((tile: MarqueeTile): MarqueeTile => {
    const file = tile.src.split("/").pop() ?? "";
    const entry = STRIP_I18N[file]?.[lang] ?? STRIP_I18N[file]?.es;
    return entry ? { ...tile, alt: entry.title, title: entry.title, scope: entry.scope } : tile;
  });
