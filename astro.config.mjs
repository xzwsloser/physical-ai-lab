import { defineConfig } from 'astro/config'
import math from 'remark-math'
import katex from 'rehype-katex'
import { markdown } from './scripts/markdown.mjs'

const base = process.env.BASE_PATH || '/'
export default defineConfig({
  output: 'static', base, site: process.env.SITE_URL || undefined,
  devToolbar: {enabled:false},
  markdown: {
    gfm:true,
    remarkPlugins: [math, [markdown, {base}]],
    rehypePlugins: [[katex, {trust:false}]],
    shikiConfig: {theme:'github-dark'}
  }
})
