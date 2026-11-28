// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import assert from 'node:assert/strict';import {createAncientConnection} from '../public/ancient-connection.js';import fs from 'node:fs/promises';import vm from 'node:vm';
const flush=async()=>{for(let i=0;i<20;i++)await Promise.resolve()};
function harness({throwState=false}={}){let clock=0,next=0,current=null,disconnects=0,network=true;const timers=new Map(),sockets=[],statuses=[],ready=[],messages=[];const c=createAncientConnection({now:()=>clock,online:()=>network,session:()=>({name:'qa',device:'device',token:'token'}),map:()=> 'tribe',origin:()=> 'https://play.astrift.com',onSocket:ws=>current=ws,onReady:r=>ready.push(r),onStatus:s=>statuses.push(s),onDisconnect:()=>disconnects++,onMessage:d=>{if(throwState&&d.type==='state')throw Error('cannot apply state');messages.push(d)},setTimer:(fn,ms)=>{timers.set(++next,{fn,at:clock+ms});return next},clearTimer:id=>timers.delete(id),fetchImpl:async()=>({ok:true,status:200,json:async()=>({ok:true,ticket:'ticket'})}),socketFactory:()=>{const ws={readyState:1,close(){this.closed=true;this.readyState=3},message(d){if(d.you)d={...d,you:{hp:100,maxHp:100,x:0,y:1.7,z:0,...d.you}};this.onmessage?.({data:JSON.stringify(d)})}};sockets.push(ws);return ws}});return {c,timers,sockets,statuses,ready,messages,setOnline(value){network=value;c.networkChanged()},get current(){return current},get disconnects(){return disconnects},skip(ms){clock+=ms},async advance(ms){const end=clock+ms;while(true){const t=[...timers].filter(([,v])=>v.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!t)break;clock=t[1].at;timers.delete(t[0]);t[1].fn();await flush()}clock=end;await flush()}}}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});const old=h.current;for(let i=0;i<19;i++){await h.advance(1000);old.message({type:'playerMove'})}assert(!h.c.isReady());assert(h.statuses.includes('recovering'));await h.advance(1000);assert(old.closed,'side-channel messages cannot conceal stalled world updates');await h.advance(2000);assert.equal(h.sockets.length,2);h.current.message({type:'welcome'});assert(!h.c.isReady());h.current.message({type:'state',time:1});assert(h.c.isReady());h.c.stop();assert.equal(h.timers.size,0);
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.c.sentMove(1);const old=h.current;for(let i=1;i<=30;i++){await h.advance(500);old.message({type:'state',time:i,you:{moveSeq:0}})}assert(old.closed,'fresh states without movement acknowledgments must recover the ghost player');h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});for(let i=1;i<=30;i++){h.c.sentMove(i);await h.advance(500);h.current.message({type:'state',time:i,you:{moveSeq:i}})}assert(h.c.isReady());assert.equal(h.sockets.length,1,'healthy acknowledgments must not reconnect');h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.current.message({type:'state',time:100});const old=h.current;h.skip(25000);h.c.retryNow();await flush();assert(old.closed);assert.equal(h.sockets.length,2,'foreground wake replaces a stale OPEN socket immediately');const replacement=h.current;old.message({type:'state',time:999});assert(!h.c.isReady(),'old socket cannot restore readiness');replacement.message({type:'welcome'});assert(!h.c.isReady());h.current.message({type:'state',time:1});assert(h.c.isReady());replacement.readyState=3;assert(!h.c.isReady());h.c.retryNow();await flush();assert.equal(h.sockets.length,3);h.c.stop();
}
{
 const h=harness({throwState:true});await h.c.start();h.current.message({type:'welcome'});h.current.message({type:'state'});assert.equal(h.current,null,'an unapplied state cannot keep gameplay falsely healthy');h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.current.message({type:'state',time:10});const old=h.current;for(let i=0;i<20;i++){await h.advance(1000);old.message({type:'state',time:10})}assert(old.closed,'replayed snapshots cannot renew synchronization health');h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});const old=h.current;h.setOnline(false);assert(old.closed);assert(!h.c.isReady());assert(h.statuses.includes('offline'));await h.advance(60000);assert.equal(h.sockets.length,1,'no requests while browser is offline');h.setOnline(true);await flush();assert.equal(h.sockets.length,2);h.current.message({type:'welcome'});assert(!h.c.isReady());h.current.message({type:'state',time:1});assert(h.c.isReady());h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.c.sentMove(1);for(let i=1;i<=18;i++){await h.advance(500);h.current.message({type:'state',time:i,you:{moveSeq:0}})}assert(!h.c.isReady(),'fresh snapshots do not conceal missing movement acknowledgements');assert(h.statuses.includes('recovering'));h.current.message({type:'state',time:19,you:{moveSeq:1}});assert(h.c.isReady(),'acknowledgement permits recovery without unnecessary reconnect');h.c.retryNow(true);await flush();assert.equal(h.sockets.length,2,'manual retry replaces the socket immediately');h.c.stop();
}
{
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.c.sentMove(1);
 await h.advance(10000);assert(!h.c.isReady(),'pause input while authoritative updates are stale');
 h.current.message({type:'state',time:1,you:{moveSeq:1}});
 assert(h.c.isReady());assert.equal(h.sockets.length,1,'recover a temporary stall without reconnecting');h.c.stop();
}
for(const invalid of [{hp:null},{hp:101,maxHp:100},{maxHp:0},{x:null}]){
 const h=harness();await h.c.start();h.current.message({type:'welcome'});h.current.message({type:'state',time:1,you:invalid});assert.equal(h.current,null);assert(!h.c.isReady(),'malformed health or position must not replace the last character state');h.c.stop();
}
const source=await fs.readFile('public/ancient-client.js','utf8'),start=source.indexOf('onReady:ready=>')+'onReady:'.length,end=source.indexOf(',onDisconnect:',start);const camera={position:{set(x,y,z){this.x=x;this.y=y;this.z=z}}},context={syncGameplayControls(){},worldReady:false,me:{x:2,y:1.7,z:3,moveSeq:77},camera,vy:4,forcedMotion:{},fire:true,aim:true,keys:new Set(['KeyW']),stick:{x:1,y:1},resetMoves(seq){context.seq=seq},leisureUI:{cancel(){}}};vm.createContext(context);vm.runInContext('globalThis.readyHandler='+source.slice(start,end),context);context.readyHandler(true);assert.equal(camera.position.x,2);assert.equal(camera.position.z,3);assert.equal(context.vy,0);context.readyHandler(false);assert.equal(context.worldReady,false);assert.equal(context.forcedMotion,null);assert.equal(context.keys.size,0);assert.equal(context.fire,false);assert(source.includes('if(gameplayInputReady()&&!forcedMotion'));assert(source.includes('worldConnection.sentMove(d.seq)'));
console.log('PASS synchronization health: stalled world despite chat/move traffic, missing move acknowledgments, healthy lag, foreground wake, closed sockets, unapplied/replayed states, stale generations, authoritative recovery and frozen offline movement.');
