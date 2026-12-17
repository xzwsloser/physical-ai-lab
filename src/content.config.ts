import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { schemas } from './lib/schema'

export const collections = {
  notes: defineCollection({loader: glob({base: './src/content/notes', pattern: '*.md'}), schema: schemas.notes}),
  daily: defineCollection({loader: glob({base: './src/content/daily', pattern: '*.md'}), schema: schemas.daily}),
  papers: defineCollection({loader: glob({base: './src/content/papers', pattern: '*.md'}), schema: schemas.papers}),
  experiments: defineCollection({loader: glob({base: './src/content/experiments', pattern: '*.md'}), schema: schemas.experiments}),
  projects: defineCollection({loader: glob({base: './src/content/projects', pattern: '*.md'}), schema: schemas.projects}),
}
