import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), skills: z.array(z.string()).default([]), tag: z.string(), summary: z.string(), order: z.number(),
    photos: z.array(z.string()).default([]),
  }),
});
export const collections = { projects };
