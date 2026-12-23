import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.url() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      tab: z.string(),
      /** What it is, in one short headline. */
      claim: z.string(),
      summary: z.string(),
      stack: z.array(z.string()),
      platform: z.string(),
      links: z.array(link).min(1),
      flow: z.array(z.object({ step: z.string(), note: z.string() })),
      shots: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).min(1),
      /** Phone screenshots stand side by side; wide ones stack. */
      phone: z.boolean().default(false),
      demo: z.enum(['scan', 'notices', 'sectors', 'embed']),
      embed: z.url().optional(),
    }),
});

export const collections = { projects };
