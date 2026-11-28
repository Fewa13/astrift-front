// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import assert from 'node:assert/strict';import fs from 'node:fs';import {createRequire} from 'node:module';
const {chromium}=createRequire('/Users/jingfeng/Documents/astrift-promo/record-worlds-v7.mjs')('playwright'),browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--use-gl=angle','--use-angle=swiftshader']});
try{
 const page=await browser.newPage(),errors=[];page.setDefaultTimeout(90000);page.on('pageerror',error=>errors.push(error.message));page.on('dialog',dialog=>dialog.accept());
 await page.goto('file:///Users/jingfeng/Documents/astrift-html/ancient-only.html',{waitUntil:'domcontentloaded'});await page.locator('#astriftWorldFrame').waitFor();const frame=page.frames().find(frame=>frame.parentFrame());await frame.locator('#ancientStartup').waitFor({state:'hidden',timeout:30000}).catch(async error=>{console.log('Guest startup diagnostic',await frame.evaluate(()=>({text:document.getElementById('ancientStartup').innerText,rows:window.ancientEntryPerformance?.()})),errors);throw error});
 const panel=frame.locator('.astriftAccountPanel');await panel.locator('form').waitFor();assert.equal(await panel.locator('input[type=password]').getAttribute('autocomplete'),'current-password');
 await panel.locator('.astriftAccountTabs button').nth(1).click();assert.equal(await panel.locator('input[type=password]').getAttribute('autocomplete'),'new-password');
 await panel.locator('.astriftAccountTabs button').nth(0).click();assert.equal(await panel.locator('input[type=password]').getAttribute('autocomplete'),'current-password');
 assert((await frame.evaluate(()=>ancientEntryPerformance())).some(row=>row.stage==='lobby.paint'),'Anonymous entry paints the original lobby before readiness');assert(await page.locator('#bootStatus').isHidden());assert.deepEqual(errors,[]);assert(fs.readFileSync('../astrift-html/ancient-only.html').equals(fs.readFileSync('../astrift-html/ancient-only-source.txt')));
 await page.screenshot({path:'/var/tmp/astrift-p1-ancient-only-guest.png'});console.log('PASS compressed Ancient-only: real guest lobby paint, current login/register tabs, exact text source and zero JS errors; no credentials submitted');
}finally{await browser.close();}
