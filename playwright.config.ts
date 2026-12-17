import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
 testDir:'./tests',
 testMatch:'nexus.spec.ts',
 timeout:120000,
 workers:1,
 use:{baseURL:'http://127.0.0.1:4173',channel:'chrome',launchOptions:{
   args:['--enable-webgl','--use-angle=swiftshader','--enable-unsafe-swiftshader'],
 }},
 projects:[{name:'desktop',use:{viewport:{width:1360,height:850}}},{name:'mobile',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}}],
 webServer:{command:'node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4173 --strictPort',url:'http://127.0.0.1:4173'},
})
