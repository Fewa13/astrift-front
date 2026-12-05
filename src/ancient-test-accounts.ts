// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
const TEST_ACCOUNTS=new Set(['admintest','admintest2']);
export function isAncientTestAccount(name:string){return TEST_ACCOUNTS.has(name.toLowerCase());}
export function isLeaderboardExcludedAccount(name:string){const id=name.toLowerCase();return TEST_ACCOUNTS.has(id)||id==='maptest_e673e6';}

export function isAncientSandboxAccount(name:string){return ['admin2','admintest','龙情问悦','synb666','eno'].includes(name.normalize('NFKC').toLowerCase());}
