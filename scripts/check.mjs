import { readdirSync, readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { schemas } from '../src/lib/schema.ts'

const ids = new Set()
export const records = []
for (const [key, schema] of Object.entries(schemas)) {
  const root = 'src/content/' + key
  for (const name of readdirSync(root, {recursive:true}).filter(n => n.endsWith('.md'))) {
    const file = root + '/' + name
    try {
      const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(readFileSync(file,'utf8'))
      if (!match) throw Error('Missing frontmatter')
      const data = schema.parse(parse(match[1]))
      if (name !== data.slug + '.md') throw Error('Filename must match slug')
      if (data.experimentId && ids.has(data.experimentId)) throw Error('Duplicate experiment ID')
      if (data.experimentId) ids.add(data.experimentId)
      records.push({key, ...data})
    } catch (e) { throw Error(file + ': ' + e.message) }
  }
}
console.log('Validated',records.length,'records')
