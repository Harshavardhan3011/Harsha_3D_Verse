import {expect,test} from '@playwright/test'
import {mkdir,copyFile,writeFile} from 'node:fs/promises'
const path='blender/renders'
test('Phase 1 navigation, interaction and review capture',async({browser},info)=>{
 test.setTimeout(120000)
 const mobile=info.project.name==='mobile'
 const recording=!mobile&&process.env.NEXUS_RECORD==='1'
 const context=await browser.newContext({
  viewport:mobile?{width:390,height:844}:{width:960,height:540},isMobile:mobile,hasTouch:mobile,
  reducedMotion:mobile?'reduce':'no-preference',
  ...(recording?{recordVideo:{dir:info.outputDir,size:{width:960,height:540}}}:{}),
 })
 const page=await context.newPage()
 const errors:string[]=[]
 page.on('pageerror',error=>errors.push(error.message))
 const start=Date.now()
 await page.goto('/')
 const entry=page.getByRole('button',{name:'Enter the Nexus'})
 await expect(entry).toBeEnabled({timeout:60000})
 const readyMs=Date.now()-start
 if(recording){await mkdir(path,{recursive:true});await page.screenshot({path:path+'/browser-exterior.png'})}
 const enterTime=Date.now()
 const frameSample=page.evaluate(()=>new Promise<number[]>(resolve=>{
  const frames:number[]=[]
  let start=0,last=0
  const sample=(now:number)=>{
   if(!start)start=now
   if(last)frames.push(now-last)
   last=now
   if(now-start<4800)requestAnimationFrame(sample)
   else resolve(frames)
  }
  requestAnimationFrame(sample)
 }))
 if(mobile)await entry.tap()
 else await entry.click()
 const nav=page.getByRole('navigation',{name:'Grand hall destinations'})
 await expect(nav.getByRole('button')).toHaveCount(7,{timeout:35000})
 const entranceMs=Date.now()-enterTime
 const intervals=(await frameSample).sort((a,b)=>a-b)
 const floating=page.getByLabel('Holographic navigation').getByRole('button',{name:'About Me',exact:true})
 if(mobile)await floating.tap()
 else {await floating.hover();await floating.click()}
 await expect(floating).toHaveAttribute('aria-pressed','true')
 for(const label of ['About Me','Projects','Skills','Certificates','Journey','Gaming','Contact']){
  const item=nav.getByRole('button',{name:label,exact:true})
  if(mobile)await item.tap()
  else {await item.hover();await item.click()}
  await expect(item).toHaveAttribute('aria-pressed','true')
  await expect(page.getByRole('status')).toContainText(label+' doorway highlighted')
 }
 if(recording)await page.screenshot({path:path+'/browser-hall.png'})
 if(!mobile){
  await page.locator('canvas').focus()
  await page.keyboard.down('w')
  await page.waitForTimeout(420)
  await page.keyboard.up('w')
 }
 if(recording)await page.waitForTimeout(1000)
 if(!recording){
  await page.getByRole('button',{name:'Quick View Portfolio'}).click()
  await expect(page.getByRole('heading',{name:'RESEARCHMIND',exact:true})).toBeVisible()
  await expect(page.getByRole('link',{name:'Download résumé'})).toBeAttached()
 }
 expect(errors).toEqual([])
 const video=page.video()
 await context.close()
 if(recording&&video){await copyFile(await video.path(),path+'/entrance.webm')}
 const metrics={renderer:'Chrome / SwiftShader',readyMs,entranceMs,selectedDoorways:7,reducedMotion:mobile,
  frameSamples:intervals.length,medianFrameMs:Math.round(intervals[Math.floor(intervals.length*.5)]),p95FrameMs:Math.round(intervals[Math.floor(intervals.length*.95)])}
 if(process.env.NEXUS_RECORD==='1')await writeFile('docs/browser-'+info.project.name+'.json',JSON.stringify(metrics,null,2)+'\n')
 console.log(JSON.stringify(metrics))
})

test('WebGL fallback opens the portfolio',async({page})=>{
 await page.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(type:string,...args:unknown[]){
   return type.startsWith('webgl')?null:Reflect.apply(get,this,[type,...args])
  } as typeof get
 })
 await page.goto('/')
 await expect(page.getByRole('status')).toContainText('3D mansion is unavailable',{timeout:35000})
})
