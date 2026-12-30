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
  {"src":"/images/home/6.webp","alt":"Minerales y corredores andinos","tag":"Corredores","title":"Minerales y corredores andinos","scope":"Pacífico Sur","cta":"Ver análisis"},
  {"src":"/images/home/1.webp","alt":"Capital soberano y entrada","tag":"Geopolítica","title":"Capital soberano y entrada","scope":"América","cta":"Consultar"},
  {"src":"/images/home/2.webp","alt":"Riesgo en arbitrajes y activos","tag":"Riesgo","title":"Riesgo en arbitrajes y activos","scope":"Regional","cta":"Explorar"},
  {"src":"/images/home/3.webp","alt":"Escenarios para directorios","tag":"Prospectiva","title":"Escenarios para directorios","scope":"2035+","cta":"Briefing"},
  {"src":"/images/home/4.webp","alt":"Coordinación regional","tag":"Operaciones","title":"Coordinación regional","scope":"Andes","cta":"Briefing"},
];

export const getStripTiles = (_lang = "es"): MarqueeTile[] => [
  {"src":"/images/home/bellas-artes-cdmxsamuel-reyes-cBUNvxfMShI-unsplash.webp","alt":"Palacio de Bellas Artes, Ciudad de México"},
  {"src":"/images/home/dama-de-la-noche-jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp","alt":"Dama de la noche, Uruguay"},
  {"src":"/images/home/ecuador-middle-of-the-world-monument.webp","alt":"Monumento Mitad del Mundo, Ecuador"},
  {"src":"/images/home/floralis-generica-buenos-aires.webp","alt":"Floralis Genérica, Buenos Aires"},
  {"src":"/images/home/garza-pacific-ocean.webp","alt":"Ave sobre el Pacífico, Centroamérica"},
  {"src":"/images/home/iguana-galapagos.webp","alt":"Iguana de las Galápagos, Ecuador"},
  {"src":"/images/home/iguazu-falls-nadine-marfurt-6l2S5R4TUnc-unsplash.webp","alt":"Cataratas del Iguazú"},
  {"src":"/images/home/kukulcan-e-mens-hpC8h942zhk-unsplash.webp","alt":"Pirámide de Kukulkán, Yucatán, México"},
  {"src":"/images/home/mexican-food-caballero-TH6YmxEsv24-unsplash.webp","alt":"Gastronomía de México"},
  {"src":"/images/home/mocorroy-venezuela.webp","alt":"Mocorroy, Venezuela"},
  {"src":"/images/home/quetzal_bird_zdenek-machacek-yeqt115Xkeg-unsplash.jpg","alt":"Quetzal, Mesoamérica"},
  {"src":"/images/home/santiago-chile-caio-silva-5W8fDb8f89s-unsplash.webp","alt":"Santiago de Chile"},
  {"src":"/images/home/sao-paulokaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp","alt":"São Paulo, Brasil"},
  {"src":"/images/home/torre-carso-303-cdmx-alejandro-barba-dcecvVBsqTE-unsplash.webp","alt":"Torre Carso 303, Ciudad de México"},
  {"src":"/images/home/torre-latinoamerica-cdmx.webp","alt":"Torre Latinoamericana, Ciudad de México"},
  {"src":"/images/home/United-Nations-Business-Center-sao-paulo.webp","alt":"São Paulo, Brasil"},
  {"src":"/images/home/valle-la-carbonera-24669322472_924863d6bf_k.webp","alt":"Valle La Carbonera, Ecuador"},
];
