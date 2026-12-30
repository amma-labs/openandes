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
      "title": "La Carbonera",
      "scope": "Eje andino"
    },
    "en": {
      "title": "La Carbonera",
      "scope": "Andean axis"
    },
    "zh": {
      "title": "拉卡尔博内拉谷",
      "scope": "安第斯轴"
    }
  },
  "torre-carso-303-cdmx-alejandro-barba-dcecvVBsqTE-unsplash.webp": {
    "es": {
      "title": "Torre Carso 303",
      "scope": "Capital"
    },
    "en": {
      "title": "Carso 303 Tower",
      "scope": "Capital"
    },
    "zh": {
      "title": "卡尔索303大厦",
      "scope": "资本"
    }
  },
  "ecuador-middle-of-the-world-monument.webp": {
    "es": {
      "title": "Mitad del Mundo",
      "scope": "Geografía"
    },
    "en": {
      "title": "Middle of the World",
      "scope": "Geography"
    },
    "zh": {
      "title": "赤道纪念碑",
      "scope": "地理"
    }
  },
  "santiago-chile-caio-silva-5W8fDb8f89s-unsplash.webp": {
    "es": {
      "title": "Santiago de Chile",
      "scope": "Cono Sur"
    },
    "en": {
      "title": "Santiago, Chile",
      "scope": "Southern Cone"
    },
    "zh": {
      "title": "智利圣地亚哥",
      "scope": "南锥体"
    }
  },
  "kukulcan-e-mens-hpC8h942zhk-unsplash.webp": {
    "es": {
      "title": "Kukulkán, Yucatán",
      "scope": "Mesoamérica"
    },
    "en": {
      "title": "Kukulcán, Yucatán",
      "scope": "Mesoamerica"
    },
    "zh": {
      "title": "库库尔坎金字塔",
      "scope": "中美洲"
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
      "title": "Torre Latinoamericana",
      "scope": "Infraestructura"
    },
    "en": {
      "title": "Latinoamericana Tower",
      "scope": "Infrastructure"
    },
    "zh": {
      "title": "拉丁美洲塔",
      "scope": "基础设施"
    }
  },
  "garza-pacific-ocean.webp": {
    "es": {
      "title": "Pacífico",
      "scope": "Rutas marítimas"
    },
    "en": {
      "title": "Pacific",
      "scope": "Maritime routes"
    },
    "zh": {
      "title": "太平洋",
      "scope": "航运走廊"
    }
  },
  "mexican-food-caballero-TH6YmxEsv24-unsplash.webp": {
    "es": {
      "title": "Cocina de México",
      "scope": "Agroindustria"
    },
    "en": {
      "title": "Mexican Cuisine",
      "scope": "Agri-food"
    },
    "zh": {
      "title": "墨西哥美食",
      "scope": "农业供应链"
    }
  },
  "dama-de-la-noche-jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp": {
    "es": {
      "title": "Dama de la noche",
      "scope": "Transición verde"
    },
    "en": {
      "title": "Night Jasmine",
      "scope": "Green transition"
    },
    "zh": {
      "title": "乌拉圭夜来香",
      "scope": "生态转型"
    }
  },
  "sao-paulokaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp": {
    "es": {
      "title": "São Paulo",
      "scope": "Mercados"
    },
    "en": {
      "title": "São Paulo",
      "scope": "Markets"
    },
    "zh": {
      "title": "圣保罗",
      "scope": "金融市场"
    }
  },
  "floralis-generica-buenos-aires.webp": {
    "es": {
      "title": "Floralis Genérica",
      "scope": "Diseño cívico"
    },
    "en": {
      "title": "Floralis Genérica",
      "scope": "Civic design"
    },
    "zh": {
      "title": "金属花雕塑",
      "scope": "公共设计"
    }
  },
  "iguazu-falls-nadine-marfurt-6l2S5R4TUnc-unsplash.webp": {
    "es": {
      "title": "Iguazú",
      "scope": "Energía hídrica"
    },
    "en": {
      "title": "Iguazú",
      "scope": "Hydro energy"
    },
    "zh": {
      "title": "伊瓜苏瀑布",
      "scope": "流域能源"
    }
  },
  "bellas-artes-cdmxsamuel-reyes-cBUNvxfMShI-unsplash.webp": {
    "es": {
      "title": "Bellas Artes, CDMX",
      "scope": "Diplomacia"
    },
    "en": {
      "title": "Bellas Artes, CDMX",
      "scope": "Diplomacy"
    },
    "zh": {
      "title": "墨西哥城艺术宫",
      "scope": "文化外交"
    }
  },
  "iguana-galapagos.webp": {
    "es": {
      "title": "Galápagos",
      "scope": "Ciencia insular"
    },
    "en": {
      "title": "Galápagos",
      "scope": "Insular science"
    },
    "zh": {
      "title": "加拉帕戈斯",
      "scope": "海岛科学"
    }
  },
  "United-Nations-Business-Center-sao-paulo.webp": {
    "es": {
      "title": "Polo corporativo",
      "scope": "Capital Brasil"
    },
    "en": {
      "title": "Corporate Hub",
      "scope": "Brazil capital"
    },
    "zh": {
      "title": "商务走廊",
      "scope": "机构资本"
    }
  },
  "mocorroy-venezuela.webp": {
    "es": {
      "title": "Mocorroy, Venezuela",
      "scope": "Escenarios energía"
    },
    "en": {
      "title": "Mocorroy, Venezuela",
      "scope": "Energy scenarios"
    },
    "zh": {
      "title": "委内瑞拉莫科罗伊",
      "scope": "能源情景"
    }
  },
  "quetzal_bird_zdenek-machacek-yeqt115Xkeg-unsplash.jpg": {
    "es": {
      "title": "Quetzal, Guatemala",
      "scope": "Biodiversidad"
    },
    "en": {
      "title": "Quetzal, Guatemala",
      "scope": "Biodiversity"
    },
    "zh": {
      "title": "危地马拉绿咬鹃",
      "scope": "生物多样性"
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
