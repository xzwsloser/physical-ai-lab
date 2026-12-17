import { visit } from 'unist-util-visit'
import { withBase } from '../src/lib/paths.mjs'

export function markdown({base}) {
  return tree => visit(tree, node => {
    if (node.type === 'html') throw Error('Raw HTML is disabled')
    if (node.type === 'code' && node.lang === 'mermaid') {
      if (/%%\s*\{|^\s*---/m.test(node.value)) throw Error('Diagram configuration is disabled')
      node.type = 'paragraph'
      node.children = [{type:'text', value:node.value}]
      node.data = {hName:"pre", hProperties:{className:['diagram-source']}}
    }
    if (['image','imageReference'].includes(node.type) && !node.alt?.trim()) throw Error('Missing image alt')
    if (!['link','image','definition'].includes(node.type)) return
    if (!/^(?:\/(?!\/)|#|\?|https?:\/\/|mailto:)/i.test(node.url) || /[\\\x00-\x1f]/.test(node.url))
      throw Error('Invalid link: ' + node.url)
    if (node.type === 'image' && !node.url.startsWith('/media/')) throw Error('Use /media/ images')
    node.url = withBase(node.url,base)
  })
}
