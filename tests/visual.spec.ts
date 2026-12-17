import {test,expect} from '@playwright/test'
import {mkdir} from 'node:fs/promises'
const output=process.env.HOUSE_CAPTURE||'test-results/overhaul'
test('capture portfolio rooms',async({page},info)=>{
 test.setTimeout(180000)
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
 }
})
