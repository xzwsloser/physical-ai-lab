import { getCollection } from 'astro:content'
import { withBase, route } from './paths.mjs'
import { labels } from '../config/site'
import { type Kind } from './schema'

export const keys = Object.keys(labels) as Kind[]
export const href = (path: string) => withBase(path, import.meta.env.BASE_URL)
export async function archive() {
  const groups = await Promise.all(keys.map(key => getCollection(key)))
  return groups.flat().filter(e => !e.data.draft).sort((a,b) =>
    b.data.date.localeCompare(a.data.date) || a.collection.localeCompare(b.collection)
    || a.data.slug.localeCompare(b.data.slug))
}
export type Entry = Awaited<ReturnType<typeof archive>>[number]
export const link = (e: Entry) => href(route(e.collection,e.data.slug))
