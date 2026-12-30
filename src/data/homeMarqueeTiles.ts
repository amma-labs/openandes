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
  {"src":"/images/home/11.webp","alt":"Open Andes galería 1"},
  {"src":"/images/home/12.webp","alt":"Open Andes galería 2"},
  {"src":"/images/home/13.webp","alt":"Open Andes galería 3"},
  {"src":"/images/home/24669322472_924863d6bf_k.webp","alt":"Open Andes galería 4"},
  {"src":"/images/home/alejandro-barba-dcecvVBsqTE-unsplash.webp","alt":"Open Andes galería 5"},
  {"src":"/images/home/andres-medina-WhB714oKZ7I-unsplash.webp","alt":"Open Andes galería 6"},
  {"src":"/images/home/caio-silva-5W8fDb8f89s-unsplash.webp","alt":"Open Andes galería 7"},
  {"src":"/images/home/e-mens-hpC8h942zhk-unsplash.webp","alt":"Open Andes galería 8"},
  {"src":"/images/home/eli-prater-mefe1-pQ6E4-unsplash.webp","alt":"Open Andes galería 9"},
  {"src":"/images/home/hari-nandakumar-NufU-EbDJHg-unsplash.webp","alt":"Open Andes galería 10"},
  {"src":"/images/home/ian-talmacs-CFDkbpQiP7M-unsplash.webp","alt":"Open Andes galería 11"},
  {"src":"/images/home/israel-caballero-TH6YmxEsv24-unsplash.webp","alt":"Open Andes galería 12"},
  {"src":"/images/home/jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp","alt":"Open Andes galería 13"},
  {"src":"/images/home/kaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp","alt":"Open Andes galería 14"},
  {"src":"/images/home/melanie-silberberg-ySlQmRe4Whg-unsplash.webp","alt":"Open Andes galería 15"},
  {"src":"/images/home/nadine-marfurt-6l2S5R4TUnc-unsplash.webp","alt":"Open Andes galería 16"},
  {"src":"/images/home/samuel-reyes-cBUNvxfMShI-unsplash.webp","alt":"Open Andes galería 17"},
  {"src":"/images/home/simon-qOmxP7W8svM-unsplash.webp","alt":"Open Andes galería 18"},
  {"src":"/images/home/ygor-sad-ExF9oiRsPBE-unsplash.webp","alt":"Open Andes galería 19"},
];
