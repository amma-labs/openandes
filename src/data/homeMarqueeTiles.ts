export interface MarqueeTile {
  src: string;
  alt: string;
  tag?: string;
  title?: string;
  scope?: string;
  cta?: string;
  href?: string;
  bg?: string;
}

export const getHeroTiles = (lang = "es"): MarqueeTile[] => [];

export const getStripTiles = (lang = "es"): MarqueeTile[] => [
        { src: "/images/home/24669322472_924863d6bf_k.webp", alt: "Open Andes galería 1", href: lang === "es" ? "/analisis" : `/${lang}/analisis` },
        { src: "/images/home/caio-silva-5W8fDb8f89s-unsplash.webp", alt: "Open Andes galería 4", href: lang === "es" ? "/what-we-do" : `/${lang}/what-we-do` },
        { src: "/images/home/e-mens-hpC8h942zhk-unsplash.webp", alt: "Open Andes galería 5", href: lang === "es" ? "/analisis" : `/${lang}/analisis` },
        { src: "/images/home/eli-prater-mefe1-pQ6E4-unsplash.webp", alt: "Open Andes galería 6", href: lang === "es" ? "/research" : `/${lang}/research` },
        { src: "/images/home/hari-nandakumar-NufU-EbDJHg-unsplash.webp", alt: "Open Andes galería 7", href: lang === "es" ? "/expertos" : `/${lang}/expertos` },
        { src: "/images/home/ian-talmacs-CFDkbpQiP7M-unsplash.webp", alt: "Open Andes galería 8", href: lang === "es" ? "/what-we-do" : `/${lang}/what-we-do` },
        { src: "/images/home/jose-ignacio-gonzalez-pansiera-y8ii1w5DfC4-unsplash.webp", alt: "Open Andes galería 10", href: lang === "es" ? "/research" : `/${lang}/research` },
        { src: "/images/home/kaue-martins-bergamasco-Ztor7WQEnZI-unsplash.webp", alt: "Open Andes galería 11", href: lang === "es" ? "/expertos" : `/${lang}/expertos` },
        { src: "/images/home/melanie-silberberg-ySlQmRe4Whg-unsplash.webp", alt: "Open Andes galería 12", href: lang === "es" ? "/what-we-do" : `/${lang}/what-we-do` },
        { src: "/images/home/nadine-marfurt-6l2S5R4TUnc-unsplash.webp", alt: "Open Andes galería 13", href: lang === "es" ? "/analisis" : `/${lang}/analisis` },
        { src: "/images/home/samuel-reyes-cBUNvxfMShI-unsplash.webp", alt: "Open Andes galería 14", href: lang === "es" ? "/research" : `/${lang}/research` },
        { src: "/images/home/simon-qOmxP7W8svM-unsplash.webp", alt: "Open Andes galería 15", href: lang === "es" ? "/expertos" : `/${lang}/expertos` },
        { src: "/images/home/ygor-sad-ExF9oiRsPBE-unsplash.webp", alt: "Open Andes galería 16", href: lang === "es" ? "/what-we-do" : `/${lang}/what-we-do` },
      ];
