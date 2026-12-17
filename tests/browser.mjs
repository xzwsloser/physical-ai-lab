import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { resolve, sep } from 'node:path'
import { existsSync } from 'node:fs'

const browser=await chromium.launch()
const base=(process.env.BASE_PATH||'').replace(/\/$/,'')
const prefix='https://lab.invalid'+base
try {
  for(const width of [1440,390]){
    const page=await browser.newPage({viewport:{width,height:width===390?844:900},colorScheme:'light'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.route('**/*',async req=>{
      const path=decodeURIComponent(new URL(req.request().url()).pathname)
      if(!path.startsWith(base+'/')) return req.abort()
      const file=resolve('dist',path.slice(base.length+1)+(path.endsWith('/')?'index.html':''))
      if(!file.startsWith(resolve('dist')+sep)||!existsSync(file))
        return req.fulfill({status:404,path:'dist/404.html',contentType:'text/html'})
      return req.fulfill({path:file})
    })
    await page.goto(prefix+'/')
    if(width===390){
      await page.locator('.menu').press('Enter')
      assert(await page.locator('#nav').isVisible())
      await page.keyboard.press('Escape')
    }
    await page.locator('.tools select').selectOption('dark')
    await page.locator('.tools a').first().click()
    await page.waitForURL(prefix+'/search/')
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark')
    await page.locator('input').fill('中文关键词')
    await page.locator('.filters select').selectOption('papers')
    assert(await page.locator('#empty').isVisible())
    await page.locator('#clear').click()
    await page.locator('input').fill('中文关键词')
    await page.locator('a[href$="/notes/fixture-notes/"]').click()
    await page.waitForSelector('.diagram svg')
    for(const selector of ['.toc a','.katex-display','pre.astro-code','table','img','details button'])
      assert(await page.locator(selector).first().isVisible(),selector)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    assert.equal((await page.goto(prefix+'/missing/')).status(),404)
    assert.deepEqual(errors,[])
    await page.close()
  }
} finally { await browser.close() }
