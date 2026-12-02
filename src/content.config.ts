import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: z.object({
    articleId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(['hu', 'en']),
    title: z.string().min(1),
    deck: z.string().default(''),
    seoDescription: z.string().optional(),
    disclaimer: z.string().optional(),
    date: z.string().regex(datePattern).optional(),
    dateAdded: z.string().regex(datePattern).optional(),
    author: z.string().optional(),
    source: z.string().optional(),
    tags: z.array(z.string()).default([]),
    leadImage: z.string().optional(),
    leadImageAlt: z.string().optional(),
    previewText: z.string().default(''),
    readingMinutes: z.number().int().min(1).optional()
  })
});

export const collections = { articles };
