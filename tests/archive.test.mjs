import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {schemas} from '../src/lib/schema.ts'
import {route,withBase} from '../src/lib/paths.mjs'
import {markdown} from '../scripts/markdown.mjs'

const base='/lab'
test('project and root paths',()=>{
  assert.equal(route('daily','2024-02-29'),'/notes/daily/2024-02-29/')
  assert.equal(route('projects','arm'),'/projects/#arm')
  for(const path of ['/lab/notes/','mailto:a@b.org','#标题','https://example.org']){
    assert.equal(withBase(path,base),path)
  }
  assert.equal(withBase('/notes/','/'),'/notes/')
  assert.equal(withBase('/labor/?a#b',base),'/lab/labor/?a#b')
})
test('calendar, slug, status and public URL rules',()=>{
  const d={date:'2024-02-29',slug:'2024-02-29',title:'示例',tags:[],summary:'摘要'}
  assert.equal(schemas.daily.parse(d).draft,false)
  assert.equal(schemas.papers.parse(d).status,'reading')
  for(const patch of [{date:'2023-02-29'},{updated:'2024-01-01'},{slug:'A B'},{tags:['RL']},
    {paperUrl:'javascript:alert(1)'},{paperUrl:'http://localhost'},{status:'unknown'}])
    assert.throws(()=>schemas.papers.parse({...d,...patch}))
  assert.throws(()=>schemas.daily.parse({...d,slug:'day'}))
  assert.throws(()=>schemas.experiments.parse(d))
})
test('Markdown rewrites URLs and rejects unsafe content',()=>{
  const transform=markdown({base})
  const node={type:'image',alt:'图',url:'/media/a.svg'}
  transform(node)
  assert.equal(node.url,'/lab/media/a.svg')
  for(const bad of [{type:'html'},{type:'link',url:'javascript:a'},{type:'image',url:'/media/a.png'},
    {type:'code',lang:'mermaid',value:'%%{init: {}}%%'}]) assert.throws(()=>transform(bad))
})
test('text contrast in both palettes',()=>{
  const css=readFileSync('src/styles/main.css','utf8')
  const luminance=hex=>hex.match(/../g).reduce((n,c,i)=>{
    const x=parseInt(c,16)/255
    return n+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
  },0)
  const colors=[...css.matchAll(/--\w+:#([0-9a-f]{6})/g)].map(m=>luminance(m[1]))
  assert.equal(colors.length,12)
  for(const i of [0,6]) for(const fg of colors.slice(i+1,i+4)) for(const bg of [colors[i],colors[i+5]])
    assert((Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)>=4.5)
})
