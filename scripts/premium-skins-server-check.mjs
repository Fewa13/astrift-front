import assert from 'node:assert/strict';import{balanceFixture}from'./ancient-balance-fixture.mjs';
const f=await balanceFixture();
for(const [name,ids,job]of [['dragonheart',['celestial-eternal-regent'],'timelord'],['龙情问悦',['celestial-astral-sovereign','celestial-azure-dragonblade'],'swordsman']]){
 let p=f.server.read(name);p.level=123;p.xp=234;p.coins=789;p.profession=job;p.ancientSkins=['reed'];f.server.save(name,p);p=f.server.read(name);for(const id of ids)assert(p.ancientSkins.includes(id));assert.equal(p.level,123);assert.equal(p.xp,234);assert.equal(p.coins,789);assert(p.ancientSkins.includes('reed'));const before=JSON.stringify(p.ancientSkins);assert.equal(JSON.stringify(f.server.read(name).ancientSkins),before);const id=ids.find(id=>job==='swordsman'?id.includes('dragonblade'):id.includes('regent'));assert((await f.server.command(name,'equipSkin',{id})).ok);assert.equal(f.server.read(name).ancientSkinByJob[job],id);assert(!(await f.server.command(name,'unlockSkin',{id})).ok);
}
assert(!f.server.read('other-player').ancientSkins?.some(id=>id.startsWith('celestial-')));
assert(!(await f.server.command('dragonheart','equipSkin',{id:'celestial-astral-sovereign'})).ok);console.log('PASS real server targeted grants, existing progress, idempotence, profession restrictions and exclusive unlock rejection');
