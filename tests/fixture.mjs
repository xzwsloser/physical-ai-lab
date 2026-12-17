import { writeFileSync, unlinkSync } from 'node:fs'
import { stringify } from 'yaml'
const remove=process.argv.includes('--clean')
function fixture(path,content){
  if(remove) unlinkSync(path)
  else writeFileSync(path,content,{flag:'wx'})
}
const date='2024-02-29'
for (const key of ['notes','daily','papers','experiments','projects','draft']) {
  const slug=key==='daily'?date:'fixture-'+key
  const data={title:'测试 '+key,slug,date,tags:[key],summary:'仅供验收',draft:key==='draft'}
  if(key==='experiments') Object.assign(data,{experimentId:'FIXTURE-001',status:'failed'})
  fixture('src/content/'+(data.draft?'notes':key)+'/'+slug+'.md',
    '---\n'+stringify(data,{defaultStringType:'QUOTE_DOUBLE',defaultKeyType:'PLAIN'})+'---\n'+(key==='notes'?body():'测试正文'))
}
fixture('public/media/fixture.svg','<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"><circle cx="10" cy="10" r="9"/></svg>')
function body(){
  return [
    '## 运动学','', '中文关键词 $x^2$','', '$$', 'y=x+1','$$','',
    '### 图表','', '[日志](/notes/daily/2024-02-29/?a=1#main)','',
    '![测试圆形](/media/fixture.svg)','',
    '| 参数 | 数值 |','| --- | --- |','| 长度 | '+ 'a'.repeat(120)+' |','',
    '```python','print("'+ 'a'.repeat(120)+'")','```','',
    '```mermaid','graph LR','A --> B','```'
  ].join('\n')
}
