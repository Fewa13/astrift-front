// Exercise the actual world constructor against persisted SQLite accounts.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {balanceFixture} from './ancient-balance-fixture.mjs';
const f=await balanceFixture(),{server,sql,ctx,db,M}=f;
const p=M.newAncientProfile();p.advancements={swordsman:{route:'blademaster',skills:{}}};
// Large offline account population must not be revisited on each wake.
p.materials=Object.fromEntries(Array.from({length:500},(_,i)=>['fixture:'+i,i]));
const raw=JSON.stringify(p);
db.exec('BEGIN');for(let i=0;i<1000;i++)sql.exec('INSERT INTO ancient_profiles VALUES(?,?)','offline-'+i,raw);db.exec('COMMIT');
sql.exec('DELETE FROM ancient_startup_migrations');
const run=()=>{const start=performance.now();new server.constructor(ctx,{});return performance.now()-start;};
const first=run(),queries=[],exec=sql.exec.bind(sql);sql.exec=(q,...args)=>{queries.push(q);return exec(q,...args)};
const wakes=Array.from({length:5},run);
assert(!queries.some(q=>/FROM ancient_profiles/.test(q)),'warm constructors cannot scan or count offline accounts');
assert.equal(sql.exec('SELECT data FROM ancient_profiles WHERE name=?','offline-0').toArray()[0].data,raw,'ordinary advancement/save must be byte-for-byte unchanged');
assert.equal(sql.exec('SELECT count(*) n FROM ancient_startup_migrations').toArray()[0].n,2);
// Existing per-account migration remains active for an imported legacy save.
const imported=M.newAncientProfile();imported.advancements={voidsword:{route:'riftlord',skills:{X:{level:6,points:0}}}};
sql.exec('INSERT INTO ancient_profiles VALUES(?,?)','imported',JSON.stringify(imported));
assert(!server.read('imported').advancements.voidsword);
assert.equal(server.read('imported').mastery.voidslash.level,6);
// SQL transaction rollback must leave a failed migration eligible for retry.
const {build}=await import('esbuild');const b=await build({entryPoints:['src/ancient-startup-migrations.ts'],bundle:true,write:false,format:'esm',platform:'node'});
const {runAncientStartupMigration}=await import('data:text/javascript;base64,'+Buffer.from(b.outputFiles[0].text).toString('base64'));
assert.throws(()=>ctx.storage.transactionSync(()=>runAncientStartupMigration(sql,'failure-test',()=>{sql.exec('DELETE FROM ancient_profiles WHERE name=?','offline-0');throw Error('interrupted')})));
assert(sql.exec('SELECT name FROM ancient_profiles WHERE name=?','offline-0').toArray().length);
assert(!sql.exec('SELECT id FROM ancient_startup_migrations WHERE id=?','failure-test').toArray().length);
let retried=false;ctx.storage.transactionSync(()=>runAncientStartupMigration(sql,'failure-test',()=>retried=true));assert(retried);
console.log(JSON.stringify({accounts:1000,fixtureBytes:raw.length,firstMigrationMs:+first.toFixed(2),warmWakeMs:wakes.map(x=>+x.toFixed(2)),warmAccountScans:0}));
db.close();console.log('PASS real world wake skips completed global scans; saves/mastery preserved; failed migration rolls back and retries.');
