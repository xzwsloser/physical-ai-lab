import { z } from 'zod'

const text = z.string().trim().min(1)
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const day = z.iso.date()
const url = z.url({protocol: /^https?$/, hostname: z.regexes.domain})
  .refine(s => !new URL(s).username && !new URL(s).password && !/\.(local|internal|invalid|test)$/i.test(new URL(s).hostname)).optional()
const common = z.strictObject({
  title: text, slug, date: day, summary: text, tags: z.array(slug),
  updated: day.optional(), draft: z.boolean().default(false)
}).refine(d => !d.updated || d.updated >= d.date, 'updated precedes date')
export const schemas = {
  notes: common.safeExtend({topic: text.optional()}).refine(d => d.slug !== 'daily', 'Reserved route'),
  daily: common.refine(d => d.slug === d.date, 'Daily slug must equal date'),
  papers: common.safeExtend({
    status: z.enum(['reading','completed','revisit']).default('reading'),
    paperUrl: url, codeUrl: url, authors: z.array(text).optional(),
    year: z.number().int().optional(), venue: text.optional()
  }),
  experiments: common.safeExtend({
    experimentId: text, status: z.enum(['planned','running','completed','failed','blocked']),
    method: text.optional(), environment: text.optional(), codeUrl: url
  }),
  projects: common.safeExtend({
    status: z.enum(['planned','active','completed','archived']).default('planned'),
    repoUrl: url, projectUrl: url, paperUrl: url
  })
}
export type Kind = keyof typeof schemas
