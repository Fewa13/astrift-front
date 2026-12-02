// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import {ancientKeyLabel,ancientBindingVersion} from './ancient-input-settings.js';
import {ANCIENT_POTIONS} from './ancient-rules.js?v=20261022-world-fixes-1';
import {ANCIENT_SUPPLIES,supplyKey} from './ancient-commerce.js?v=20261012-new-player-flow-1';
import {BOSS_CARDS,bossCardKey} from './ancient-boss-cards.js?v=20261012-new-player-flow-1';
import {LEISURE_FOODS} from './ancient-leisure.js?v=20261021-skyreach-market-1';
export const QUICK_KEYS=['Digit5','Digit6','Digit7','Digit8','Digit9','Digit0'];
export function quickItems(profile,en=false,includeEmpty=false){
 if(!profile)return [];
 return [...Object.entries(LEISURE_FOODS).map(([key,d])=>({key,name:en?d.en:d.name,count:profile.materials?.[key]||0,action:'useLeisureFood',data:{key},icon:'♨'})),...Object.entries(ANCIENT_POTIONS).map(([id,d])=>({key:'potion:'+id,name:en?d.en:d.name,count:profile.potions?.[id]||0,action:'usePotion',data:{id},icon:'✚'})),...Object.entries(ANCIENT_SUPPLIES).filter(([,d])=>!['transfer','rollback'].includes(d.kind)).map(([id,d])=>({key:supplyKey(id),name:en?d.en:d.name,count:profile.materials?.[supplyKey(id)]||0,action:'useSupply',data:{id},icon:d.kind==='book'?'▤':'◆'})),...Object.entries(BOSS_CARDS).map(([kind,d])=>({key:bossCardKey(kind),name:en?d.en:d.name,count:profile.materials?.[bossCardKey(kind)]||0,action:'useBossCard',data:{kind},icon:'♜'}))].filter(i=>includeEmpty||i.count>0);
}
export function createAncientQuickbar({getProfile,en,account,canUse,action,visible,saveSlots}){
 let lastTouchUse=-Infinity;let owner='',slots=Array(6).fill(''),last='',version=-1,dirty=false,saving=false,timer=0;
 const normalize=value=>Array.from({length:6},(_,i)=>typeof value?.[i]==='string'?value[i]:'');
 const storageKey=()=> 'astrift.ancient.quickbar.v1:'+owner;
 function cache(){try{localStorage.setItem(storageKey(),JSON.stringify(slots))}catch{}}
 function schedule(delay=150){clearTimeout(timer);timer=setTimeout(flush,delay);}
 async function flush(){
  timer=0;
  if(saving||!dirty||!owner||!saveSlots)return;
  const name=owner,snapshot=[...slots];
  saving=true;
  try{
   const result=await saveSlots(snapshot,name);
   if(owner!==name)return;
   version=Math.max(version,result.version||0);
   dirty=JSON.stringify(snapshot)!==JSON.stringify(slots);
  }catch{if(owner===name)schedule(3000);}
  finally{saving=false;if(dirty&&!timer)schedule();}
 }
 function save(){dirty=true;cache();schedule();}
 function sync(p){
  const name=account().toLowerCase();
  if(owner!==name){
   clearTimeout(timer);timer=0;owner=name;version=-1;dirty=false;slots=Array(6).fill('');last='';
   if(p.quickbar){slots=normalize(p.quickbar);version=p.quickbarVersion||0;}
   else{
    try{slots=normalize(JSON.parse(localStorage.getItem(storageKey())||localStorage.getItem('astrift.ancient.quickbar.v1:'+account())||'null'));}catch{}
    if(slots.some(Boolean))save();
   }
  }
  if(!dirty&&p.quickbar&&(p.quickbarVersion||0)>=version){slots=normalize(p.quickbar);version=p.quickbarVersion||0;cache();}
 }
 const bar=document.createElement('div');bar.id='ancientQuickbar';bar.setAttribute('role','group');document.body.append(bar);
 function update(){const p=getProfile();if(!p){bar.hidden=true;return}sync(p);const items=quickItems(p,en(),true),byKey=new Map(items.map(i=>[i.key,i]));bar.hidden=!visible();const signature=JSON.stringify([en(),ancientBindingVersion(),slots,items.map(i=>[i.key,i.count]),canUse()]);if(signature===last)return;last=signature;bar.replaceChildren();slots.forEach((key,index)=>{const item=byKey.get(key),button=document.createElement('button');button.type='button';button.className='ancientQuickSlot';button.dataset.layoutKey='quick-'+index;button.disabled=!item||item.count<=0||!canUse();button.title=item?.name||'';const k=document.createElement('kbd');k.textContent=ancientKeyLabel(QUICK_KEYS[index],en());const icon=document.createElement('i');icon.textContent=item?.icon||'—';const name=document.createElement('span');name.textContent=item?.name||'';const count=document.createElement('b');count.textContent=item?'×'+item.count:'';button.append(k,icon,name,count);button.style.touchAction='none';button.onpointerdown=e=>{if(e.pointerType!=='touch'||button.disabled)return;e.preventDefault();e.stopPropagation();lastTouchUse=performance.now();void use(index)};button.onclick=e=>{if(performance.now()-lastTouchUse<700||e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)return;void use(index)};bar.append(button)})}
 async function use(index){if(!canUse())return;const item=quickItems(getProfile(),en()).find(i=>i.key===slots[index]);if(item)await action(item.action,item.data);update()}
 function renderInventory(parent){update();const title=document.createElement('h3');title.textContent=en()?'Quick Items':'物品快捷栏';parent.append(title);const row=document.createElement('div');row.className='ancientQuickAssign';const items=quickItems(getProfile(),en(),true).filter(item=>item.count>0||slots.includes(item.key));slots.forEach((key,index)=>{const label=document.createElement('label');label.textContent=ancientKeyLabel(QUICK_KEYS[index],en());const select=document.createElement('select');select.setAttribute('aria-label',(en()?'Quick slot ':'快捷栏 ')+label.textContent);const empty=document.createElement('option');empty.value='';empty.textContent=en()?'Empty':'空';select.append(empty);for(const item of items){const option=document.createElement('option');option.value=item.key;option.textContent=item.name+' ×'+item.count;select.append(option)}select.value=key;select.onchange=()=>{slots[index]=select.value;save();update()};label.append(select);row.append(label)});parent.append(row)}
 const renderSlots=renderInventory;
 renderInventory=function(parent){const box=document.createElement('section');box.className='ancientQuickEditor';parent.append(box);renderSlots(box);const help=document.createElement('p');help.textContent=(en()?'Choose a consumable and assign it to a slot. Press its key to use: ':'选择消耗品放入快捷栏，游戏中按对应键使用：')+QUICK_KEYS.map(k=>ancientKeyLabel(k,en())).join(' / ');box.append(help);for(const item of quickItems(getProfile(),en())){const row=document.createElement('div');row.className='ancientQuickItem';const title=document.createElement('strong');title.textContent=item.icon+' '+item.name+' ×'+item.count;const select=document.createElement('select');select.setAttribute('aria-label',en()?'Choose quick slot':'选择快捷栏位置');slots.forEach((key,i)=>{const option=document.createElement('option');option.value=i;option.textContent=(en()?'Slot ':'快捷键 ')+ancientKeyLabel(QUICK_KEYS[i],en())+(key===item.key?' ✓':'');select.append(option)});const current=slots.indexOf(item.key);if(current>=0)select.value=current;const assign=document.createElement('button');assign.type='button';assign.textContent=en()?'Assign to quickbar':'放入快捷栏';assign.onclick=()=>{const index=Number(select.value);slots=slots.map(key=>key===item.key?'':key);slots[index]=item.key;save();last='';update();box.replaceChildren();renderSlots(box);renderConsumablesRefresh()};function renderConsumablesRefresh(){box.remove();renderInventory(parent)}row.append(title,select,assign);box.append(row)}};
 return {update,renderInventory,key(code){const index=QUICK_KEYS.indexOf(code);if(index<0)return false;void use(index);return true}};
}
