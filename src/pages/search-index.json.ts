import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  const modules = import.meta.glob('../data/*/*/*.{md,mdx}', { eager: true }) as Record<
    string,
    { frontmatter?: Record<string, any> }
  >;

  const today = new Date().toISOString().slice(0, 10);

  const items = Object.entries(modules)
    .map(([filepath, mod]) => {
      const m = filepath.match(/\/data\/(analisis|comentarios)\/(es|en|zh)\/([^/]+)\.(md|mdx)$/);
      if (!m) return null;
      const [, section, lang, slug] = m;
      const fm = mod.frontmatter || {};
      if (fm.draft) return null;
      if (fm.pubDate && new Date(fm.pubDate).toISOString().slice(0, 10) > today) return null;

      const prefix = lang === 'es' ? '' : `/${lang}`;
      const base = section === 'analisis' ? 'analysis' : 'comments';

      return {
        title: fm.title || slug,
        category: fm.badge || fm.category || section,
        url: `${prefix}/${base}/${slug}`,
        lang,
      };
    })
    .filter(Boolean);

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
