import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const walks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/walks' }),
  schema: z.object({
    title: z.string(),
    number: z.number(),
    series: z.string().default('Forest Walks'),
    date: z.string().optional(),
    atom: z.string(), // provenance: the library atom this page projects
    sourceFile: z.string().optional(),
  }),
});

export const collections = { walks };
