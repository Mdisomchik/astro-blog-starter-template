import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Short write-ups. Set `draft: false` in a post's front matter to publish it.
const notes = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		draft: z.boolean().default(true),
	}),
});

export const collections = { notes };
