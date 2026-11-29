import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {balanceFixture} from './ancient-balance-fixture.mjs';
let clock=Date.now();class Time extends Date{static now(){return clock}}
const f=await balanceFixture({Date:Time}),{server,ctx,db}=f;
let reads=0;const peers=[];
for(let i=0;i<20;i++){
 const p=f.player('routing-'+i,'swordsman',50);Object.assign(p.actor,{connectionId:'routing-'+i,map:i%2?'forest':'tribe',seen:clock,lastMove:clock,moveCredit:30,tribeLayout:2,x:0,y:1.7,z:10});
 // Valid bounded Time Lord payload: routing must not deserialize anyone else's
 // combat history merely to check their name, map or connection precedence.
 p.actor.skillRuntime={cooldowns:{},effects:{},mode:1,lastAux:0,authority:{version:2,map:p.actor.map,history:[],lastHistory:clock,attacks:Array.from({length:512},(_,n)=>({at:clock,target:'monster-'+n,life:0,x:0,z:10,fromX:0,fromZ:10,amount:100,attack:'timeflow'})),echoQueue:[]}};
 let saved=structuredClone(p.actor);p.ws.deserializeAttachment=()=>{reads++;return structuredClone(saved)};p.ws.serializeAttachment=value=>{saved=structuredClone(value)};peers.push(p);
}
assert.equal(server.connections().length,20);reads=0;
const times=[];for(let n=1;n<=100;n++){clock+=50;const start=performance.now();await server.webSocketMessage(peers[0].ws,JSON.stringify({type:'move',x:n%2*.1,y:1.7,z:10,yaw:0,seq:n}));times.push(performance.now()-start)}
assert.equal(reads,200,'each movement reads only its own attachment twice, independent of peer count/history size');
assert.equal(peers[2].messages.filter(v=>v.type==='playerMove').length,100);
assert.equal(peers[1].messages.filter(v=>v.type==='playerMove').length,0,'other maps never receive movement');
const before=peers[0].ws.deserializeAttachment().skillRuntime.authority.attacks;
assert.equal(before.length,512,'routing optimization cannot trim or alter combat history');
// Explicit authoritative writes immediately replace the metadata, never combat snapshots.
server.writeSocket(peers[2].ws,{...peers[2].actor,map:'forest',seen:clock});
await server.webSocketMessage(peers[0].ws,JSON.stringify({type:'move',x:0,y:1.7,z:10,yaw:0,seq:101}));
assert.equal(peers[2].messages.filter(v=>v.type==='playerMove').length,100,'map changes invalidate routing immediately');
server.writeSocket(peers[2].ws,{...peers[2].actor,name:peers[0].actor.name,seen:clock+1});
assert(!server.connections().includes(peers[0].ws),'newest same-account connection remains authoritative');
server.writeSocket(peers[2].ws,null);assert(server.connections().includes(peers[0].ws),'retired sockets cannot retain identity');
// Hibernation discards this in-memory index; the persisted attachments restore it.
const restored=new server.constructor(ctx,{});assert.equal(restored.connections().length,19);
let attachment=null;const overflow={readyState:1,deserializeAttachment:()=>structuredClone(attachment),serializeAttachment(value){if(JSON.stringify(value).length>16384)throw Error('attachment exceeds 16384');attachment=structuredClone(value)},send(){}};
ctx.getWebSockets().push(overflow);
server.writeSocket(overflow,{...peers[0].actor,name:'overflow-fixture',connectionId:'overflow-fixture'});
assert.equal(attachment.overflow,'overflow-fixture');assert(server.connections().includes(overflow));
assert.equal(new server.constructor(ctx,{}).readSocket(overflow).skillRuntime.authority.attacks.length,512);
server.writeSocket(overflow,null);assert(!server.connections().includes(overflow));
assert.equal(f.sql.exec('SELECT id FROM ancient_socket_state WHERE id=?','overflow-fixture').toArray().length,0);
f.sql.exec('INSERT INTO ancient_http_sessions VALUES(?,?)','http-fixture','null');
const http=server.httpSocket('http-fixture');server.writeSocket(http,{...peers[0].actor,name:'http-fixture',map:'forest'});
assert(server.connections().includes(http));assert.equal(server.socketIdentity(http).map,'forest');
server.writeSocket(http,null);assert(!server.connections().includes(http),'HTTP retirement also invalidates identity');
times.sort((a,b)=>a-b);console.log(JSON.stringify({peers:20,historyEntriesPerPeer:512,messages:100,attachmentReadsPerMove:2,p50Ms:+times[50].toFixed(2),p95Ms:+times[95].toFixed(2),maxMs:+times.at(-1).toFixed(2)}));
db.close();console.log('PASS routing load, map isolation, unchanged combat history, replacement/retirement, hibernation, overflow and HTTP identities.');
