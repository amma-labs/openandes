import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { feedLoader } from '@ascorbic/feed-loader';
import { insMediasLoader } from 'astro-loader-ins-medias';

function safeDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (typeof value === 'string') {
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d;
  }
  if (typeof value === 'number') {
    const d = new Date(value);
    if (!isNaN(d.getTime())) return d;
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const candidate = obj.pubDate || obj.published || obj.date || obj['#text'] || obj._text;
    if (candidate) return safeDate(candidate);
    try {
      const d = new Date(String(value));
      if (!isNaN(d.getTime())) return d;
    } catch {}
  }
  return new Date();
}

const post = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/data/post' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const reports = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/reports' }),
  schema: z.object({
    translationKey: z.string(),
    lang: z.enum(['es', 'en', 'zh']),
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    type: z.string().optional(),
    program: z.string().optional(),
    author: z.string().optional(),
    researchLeaders: z.array(z.string()).default([]),
    associateResearchers: z.array(z.string()).default([]),
    pdfUrl: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    image: z.string().optional(),
    toc: z.boolean().default(true),
    draft: z.boolean().default(false),

    // ─── Campos usados por ReportLayout.astro ───
    keyTakeaways: z.array(z.string()).default([]),
    stats: z
      .array(z.object({ value: z.string(), label: z.string() }))
      .default([]),
    acknowledgment: z.string().optional(),
  }),
});

const instagramLoader = process.env.INSTAGRAM_TOKEN
  ? insMediasLoader({
      fields: 'id,permalink,caption,media_url,media_type',
      mediaTypes: ['IMAGE', 'CAROUSEL_ALBUM'],
      limit: 6,
      apiVersion: 'v25.0',
    })
  : {
      name: 'ins-medias-noop',
      load: async ({ store }: { store: { clear: () => void } }) => {
        store.clear();
      },
    };

const instagram = defineCollection({
  loader: instagramLoader as ReturnType<typeof insMediasLoader>,
  schema: z.object({
    id: z.string(),
    permalink: z.string(),
    caption: z.string().optional(),
    media_url: z.string(),
    media_type: z.string(),
  }),
});

export const collections = {
  post: post,
  reports: reports,
  instagram: instagram,
};
