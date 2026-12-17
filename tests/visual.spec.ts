import {test,expect} from '@playwright/test'
import {mkdir} from 'node:fs/promises'
const output=process.env.HOUSE_CAPTURE||'test-results/overhaul'
test('capture portfolio rooms',async({page},info)=>{
 test.setTimeout(240000)
 await mkdir(output,{recursive:true})
 await page.emulateMedia({reducedMotion:'reduce'})
 async function capture(name:string){
  await page.waitForTimeout(400)
  await page.screenshot({path:output+'/'+info.project.name+'-'+name+'.png'})
 }
 await page.goto('/')
 await expect(page.getByRole('button',{name:'Enter the mansion'})).toBeEnabled({timeout:30000})
 await capture('exterior')
 await page.getByRole('button',{name:'Enter the mansion'}).click()
 await expect(page.locator('.location')).toHaveText(/Living Room/)
 await capture('living-room')
 if(info.project.name==='mobile')return
 await page.getByRole('combobox',{name:'Graphics quality'}).selectOption('Low')
 await page.mouse.move(700,440)
 await page.mouse.down()
 await page.mouse.move(420,440,{steps:5})
 await page.mouse.up()
 await capture('corridor')
 for(const name of ['The Study','Projects Lab','Skills Lab','Certificate Gallery','Journey Gallery','Game Room','Meeting Room']){
  await page.getByRole('button',{name:'Room map'}).click()
  await page.getByRole('navigation',{name:'Room map'}).getByRole('button',{name,exact:false}).click()
  await expect(page.locator('.location')).toHaveText(new RegExp(name),{timeout:20000})
  await capture(name.toLowerCase().replaceAll(' ','-'))
  if(name==='Projects Lab'||name==='Certificate Gallery'){
   const point=name==='Projects Lab'?{x:395,y:550}:{x:387,y:602}
   await page.mouse.click(point.x,point.y)
   await expect(page.getByRole('dialog')).toBeVisible()
   await expect(page.getByRole('dialog').getByRole('heading',{name:name==='Projects Lab'?'Student Placement Prediction':'Introduction to Databases',exact:true})).toBeVisible()
   await capture(name==='Projects Lab'?'project-monitor-detail':'certificate-detail')
   await page.keyboard.press('Escape')
  }
 }
})
