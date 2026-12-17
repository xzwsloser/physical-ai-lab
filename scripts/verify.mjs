import { parse } from 'parse5'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { records } from './check.mjs'
import { route, withBase } from '../src/lib/paths.mjs'

const base=(process.env.BASE_PATH||'').replace(/\/+$/,'')
const origin='https://local.invalid'
const files=new Set(readdirSync('dist',{recursive:true}))
const ids=new Map(), links=[]
const required=['index.html','404.html','search/index.html','notes/index.html','notes/daily/index.html',
  'papers/index.html','experiments/index.html','projects/index.html']
for(const path of required) assert(files.has(path),'Missing '+path)
let index
function inspect(node,file){
  if(node.attrs){
    const attrs=Object.fromEntries(node.attrs.map(a=>[a.name,a.value]))
    if(attrs.id) ids.get(file).add(attrs.id)
    if(node.tagName==='img') assert(attrs.alt?.trim(),'Missing alt in '+file)
    if(file==='search/index.html' && attrs['data-index']) index=JSON.parse(attrs['data-index'])
    for(const attr of ['href','src','poster']){
      const value=attrs[attr]
      if(value && !/^(https?:|mailto:|data:)/.test(value)) links.push([file,value])
    }
  }
  for(const child of node.childNodes||[]) inspect(child,file)
}
for(const file of files){
  if(file.endsWith('.html')){
    ids.set(file,new Set())
    inspect(parse(readFileSync('dist/'+file,'utf8')),file)
  }
  if(file.endsWith('.css')){
    for(const match of readFileSync('dist/'+file,'utf8').matchAll(/url\(['"]?([^'")]+)['"]?\)/g))
      if(!match[1].startsWith('data:')) links.push([file,match[1]])
  }
}
for(const [file,value] of links){
  const url=new URL(value,origin+base+'/'+file)
  const path=decodeURIComponent(url.pathname)
  const info=file+' → '+value
  assert(url.origin===origin && path.startsWith(base+'/'),info)
  let target=path.slice(base.length+1)
  if(!target || target.endsWith('/')) target+='index.html'
  assert(files.has(target) && existsSync('dist/'+target),info)
  if(url.hash && ids.has(target)) assert(ids.get(target).has(decodeURIComponent(url.hash.slice(1))),info)
}
const search=readFileSync('dist/search/index.html','utf8')
assert.equal(index.length,records.filter(e=>!e.draft).length,'Search size')
for(const e of records){
  const path=route(e.key,e.slug)
  const project=e.key==='projects'
  const present=project?ids.get('projects/index.html').has(e.slug):files.has(path.slice(1)+'index.html')
  assert.equal(present,!e.draft,path)
  assert.equal(search.includes(project?'id="'+e.slug+'"':'href="'+withBase(path,base)+'"'),!e.draft,path)
}
console.log('Verified',ids.size,'pages and',links.length,'references under',base||'/')
