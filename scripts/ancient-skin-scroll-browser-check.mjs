import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire('/Users/jingfeng/Documents/astrift-promo/record-worlds-v7.mjs')('playwright');
const html=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="stylesheet" href="/ancient.css"><link rel="stylesheet" href="/ancient-skins.css"><body class="ancientPage"><header id="ancientHeader"><div>ASTRIFT // ANCIENT</div><nav id="ancientNav">Navigation</nav></header><main id="ancientPanel" class="ancientSkinOpen"><section class="ancientCard"></section></main><script type="module">
import{createAncientSkinUI}from'/ancient-skin-ui.js';
const card=document.querySelector('.ancientCard'),ui=createAncientSkinUI(),profile={profession:'swordsman',ancientSkins:['celestial-azure-dragonblade']};
window.equipped='';ui.render(card,{profile,english:true,account:'scroll-check',action:async(name,args)=>{if(name==='equipSkin'){window.equipped=args.id;return{ok:true}}}});window.uiReady=true;
</script>`;
const server=http.createServer((req,res)=>{const path=new URL(req.url,'http://local').pathname;try{res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html');res.end(path==='/'?html:fs.readFileSync('public'+path));}catch{res.statusCode=404;res.end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--use-gl=angle','--use-angle=swiftshader']});
try{
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},isMobile:mobile,hasTouch:mobile});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);await page.waitForFunction(()=>window.uiReady);await page.locator('.ancientSkinStage canvas').waitFor();
  const list=page.locator('.ancientSkinList'),last=page.getByRole('button',{name:'Azure Dragonblade'});
  const before=await list.evaluate(el=>({height:el.clientHeight,scroll:el.scrollHeight}));assert(before.scroll>before.height,`${mobile?'mobile':'desktop'} list should overflow`);
  if(mobile){const box=await list.boundingBox(),x=box.x+box.width/2,y=box.y+box.height-24,cdp=await page.context().newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=8;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-(box.height-60)*i/8}]});await page.waitForTimeout(20)}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await page.waitForTimeout(100);}
  else{const box=await list.boundingBox();await page.mouse.move(box.x+35,box.y+100);await page.mouse.wheel(0,1200);await page.waitForTimeout(100);}
  const gestureTop=await list.evaluate(el=>el.scrollTop);assert(gestureTop>0,`${mobile?'mobile touch':'desktop wheel'} gesture did not scroll the rarity list`);await last.scrollIntoViewIfNeeded();await last.click();await page.getByRole('button',{name:'Equip',exact:true}).click();await page.waitForFunction(()=>window.equipped==='celestial-azure-dragonblade');
  const state=await list.evaluate(el=>({top:el.scrollTop,max:el.scrollHeight-el.clientHeight}));assert(state.top>0,`${mobile?'mobile':'desktop'} list did not scroll`);assert.equal(await page.locator('.ancientSkinCaption').innerText().then(t=>t.includes('Azure Dragonblade')),true);assert.deepEqual(errors,[]);console.log(`PASS ${mobile?'mobile':'desktop'} scroll to Celestial and equip; list scroll ${state.top}/${state.max}`);await page.close();
 }
}finally{await browser.close();server.closeAllConnections();server.close();}
