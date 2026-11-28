// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
// Browser fixtures only. No production credentials or account writes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {newAncientProfile} from '../public/ancient-rules.js';
const {chromium,devices}=createRequire('/Users/jingfeng/Documents/astrift-promo/record-worlds-v7.mjs')('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader']});
try{
 const page=await browser.newPage({...devices['iPhone 13 landscape'],deviceScaleFactor:1});page.setDefaultTimeout(90000);const errors=[],requests=[];
 page.on('pageerror',error=>errors.push(error.message));page.on('dialog',dialog=>dialog.accept());
 await page.route('https://fixture.canvacode.com/**',route=>route.fulfill({contentType:'text/html',body:fs.readFileSync('../astrift-html/Astrift-Canva.html')}));
 await page.route('https://play.astrift.com/api/**',route=>{const request=route.request();requests.push(request.url());return route.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'https://fixture.canvacode.com','Access-Control-Allow-Headers':'content-type','Access-Control-Allow-Methods':'POST, GET, OPTIONS'},body:JSON.stringify(request.url().endsWith('/account/login')?{ok:true,token:'a'.repeat(64),profile:{name:'CanvaFixture',snapshot:{},rankPoints:1500,season:{level:1,xp:0},stats:{}}}:{ok:true,profile:newAncientProfile()})});});
 await page.goto('https://fixture.canvacode.com/',{waitUntil:'domcontentloaded'});await page.locator('#ancientStartup').waitFor({state:'hidden'});
 assert(await page.locator('#ancientMobile').isHidden());let rows=await page.evaluate(()=>ancientEntryPerformance());assert(rows.some(row=>row.stage==='lobby.paint'),'Anonymous entry must paint the tribal lobby before readiness');assert.equal(requests.filter(url=>url.endsWith('/ancient/profile')).length,0,'Guest entry does not request an account or dungeon cleanup');
 await page.screenshot({path:'/var/tmp/astrift-p1-canva-guest.png'});
 await page.locator('.astriftAccountPanel input[autocomplete=username]').fill('CanvaFixture');await page.locator('.astriftAccountPanel input[type=password]').fill('fixture-password');await page.locator('.astriftAccountSubmit').click();await page.locator('.ancientHomeEnter').waitFor();await page.locator('#ancientStartup').waitFor({state:'hidden'});assert(await page.locator('#ancientMobile').isHidden());
 await page.locator('.ancientHomeEnter').click();await page.locator('[data-region=tribe]').waitFor();await page.waitForTimeout(100);rows=await page.evaluate(()=>ancientEntryPerformance());assert.equal(rows.filter(row=>row.stage==='lobby.build').length,1,'Login reuses the guest lobby scene');assert(rows.findLast(row=>row.stage==='entry.pointerToPaint')?.ms<1000);assert.deepEqual(errors,[]);
 console.log('PASS Canva standalone HTML: real guest lobby paint, hidden mobile HUD, login/CORS fixture, cached scene reuse and responsive map selection');
}finally{await browser.close();}
