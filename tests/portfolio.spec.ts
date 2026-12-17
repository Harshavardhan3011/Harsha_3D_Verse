import {expect,test} from '@playwright/test'

test('Quick View exposes project, certificate, résumé and contact content',async ({page,request},info)=>{
 await page.goto('/#portfolio')
 await expect(page.getByRole('heading',{name:'Harsha Vardhan.'})).toBeVisible()
 await expect(page.getByRole('heading',{name:'RESEARCHMIND',exact:true})).toBeVisible()
 const cert=page.getByRole('img',{name:'Open full-resolution certificate: Introduction to Databases'})
 await page.getByRole('navigation',{name:'Portfolio sections'}).getByRole('link',{name:'Certificate Gallery'}).click()
 await cert.scrollIntoViewIfNeeded()
 await expect(cert).toBeVisible()
 expect((await request.get(await cert.getAttribute('src') || '')).ok()).toBeTruthy()
 const resume=page.getByRole('link',{name:'Download résumé'})
 await expect(resume).toHaveAttribute('download','')
 const pdf=await request.get(await resume.getAttribute('href') || '')
 expect((await pdf.body()).subarray(0,4).toString()).toBe('%PDF')
 await expect(page.getByRole('link',{name:'Email Harsha'})).toHaveAttribute('href',/^mailto:/)
 await page.screenshot({path:info.outputPath('quick-view.png')})
})

test('enter the mansion, inspect the living room and tour every room',async ({page},info)=>{
 page.on('pageerror',err=>console.error(err.message))
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto('/')
 await expect(page.locator('canvas')).toBeVisible({timeout:30000})
 await expect(page.locator('body')).not.toContainText('Preparing the mansion')
 await page.screenshot({path:info.outputPath('courtyard.png')})
 await page.getByRole('button',{name:'Enter the mansion'}).click()
 await expect(page.locator('.location')).toHaveText(/Living Room/)
 if(info.project.name==='desktop'){
  await page.keyboard.press('e')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
 }
 for(const name of ['The Study','Projects Lab','Skills Lab','Certificate Gallery','Journey Gallery','Game Room','Meeting Room']){
  await page.getByRole('button',{name:'Room map'}).click()
  await page.getByRole('navigation',{name:'Room map'}).getByRole('button',{name}).click()
  await expect(page.locator('.location')).toHaveText(new RegExp(name))
 }
 await page.getByRole('button',{name:'Reset position'}).click()
 await expect(page.locator('.location')).toHaveText(/Living Room/)
 await page.screenshot({path:info.outputPath('living-room.png')})
})

test('guided walking crosses the front door with motion enabled',async ({page})=>{
 await page.goto('/')
 await expect(page.locator('canvas')).toBeVisible({timeout:30000})
 await expect(page.locator('body')).not.toContainText('Preparing the mansion')
 await page.getByRole('button',{name:'Enter the mansion'}).click()
 await page.getByRole('combobox',{name:'Graphics quality'}).selectOption('Low')
 await expect(page.locator('.location')).toHaveText(/Living Room/,{timeout:30000})
 await page.getByRole('button',{name:'Room map'}).click()
 await page.getByRole('button',{name:'The Study'}).click()
 await expect(page.locator('.location')).toHaveText(/The Study/,{timeout:30000})
})

test('Quick View remains accessible when WebGL is disabled',async ({page})=>{
 await page.addInitScript(()=>{
  const getContext=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(kind:string,...args:unknown[]){
   if(kind.startsWith('webgl'))return null
   return Reflect.apply(getContext,this,[kind,...args])
  } as typeof getContext
 })
 await page.goto('/')
 await expect(page.getByRole('status')).toContainText('The 3D mansion is unavailable',{timeout:30000})
 await expect(page.getByRole('heading',{name:'Harsha Vardhan.'})).toBeVisible()
})
