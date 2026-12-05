// Sandbox-only experimental active abilities. All damage returns to the world's authoritative entry.
import type {ArtifactId} from './ancient-artifacts';
export type ArtifactCast={id:ArtifactId;stage:number;map:string;started:number;next:number;step:number;base:number;x:number;y:number;z:number;direction:number[];victims:string[];amplified?:string[];echoes?:{x:number;y:number;z:number;next:number;step:number}[]};
export type ArtifactTarget={id:string;hp:number;maxHp:number;x:number;y?:number;z:number;air?:number;weakUntil?:number;slowUntil?:number;vulnerableUntil?:number;artifactHoldUntil?:number;artifactSandMarks?:Record<string,number>;artifactElements?:Record<string,number>};
export const ARTIFACT_ACTIVE_SECONDS:Record<ArtifactId,number>={hourglass:15,elements:10,void:15,abyss:13,crown:11,divinity:8,origin:9};
export function tickArtifactCast(c:ArtifactCast,targets:ArtifactTarget[],now:number,owner:string,hit:(m:ArtifactTarget,n:number)=>void,random=Math.random){
 const t=(now-c.started)/1000;
 const near=(r:number)=>targets.filter(m=>m.hp>0&&Math.hypot(m.x-c.x,(m.y||0)+(m.air||0)+1-c.y,m.z-c.z)<=r);
 const strike=(m:ArtifactTarget,mult:number)=>{let bonus=1;if(c.id==='hourglass'){if(m.artifactSandMarks?.[owner]&&m.artifactSandMarks[owner]<c.started&&!(c.amplified||[]).includes(m.id))(c.amplified??=[]).push(m.id);if(c.amplified?.includes(m.id))bonus=1.5;}const alive=m.hp>0;hit(m,c.base*mult*bonus);if(c.id==='elements'&&c.stage>=3&&alive&&m.hp<=0&&!c.victims.includes(m.id)&&(c.echoes?.length||0)<8){c.victims.push(m.id);(c.echoes??=[]).push({x:m.x,y:m.y||0,z:m.z,next:now+400,step:0});}};
 if(c.id==='hourglass'&&t<10)for(const m of near(16))m.artifactHoldUntil=Math.max(m.artifactHoldUntil||0,c.started+10000);
 while(now>=c.next&&c.step<40){const i=c.step++,at=(c.next-c.started)/1000;c.next+=1000;if(c.id==='elements'){const times=[0,1,2,3,4,5,...Array.from({length:10},(_,n)=>5.45+n*.4)];c.next=c.started+(times[c.step]??20)*1000;}
 if(c.id==='hourglass'){if(i>=10&&i<15&&c.stage>=2)for(const m of near(16)){strike(m,3+.5*(i-9)**1.3);if(c.stage>=3&&m.hp>0){(m.artifactSandMarks??={})[owner]=c.started;}if(c.stage>=4&&random()<.5)m.artifactHoldUntil=Math.max(m.artifactHoldUntil||0,c.next);}}
 if(c.id==='elements'){
 if(i<5)for(const m of near(22)){strike(m,4);if(random()<.5){(m.artifactElements??={})[['fire','water','wood','metal','earth'][i]]=c.started+15000;if(i===1)m.slowUntil=c.started+12000;if(i===3)m.weakUntil=c.started+12000;}}
 if(i===5&&c.stage>=2)for(const m of near(24)){const count=Object.values(m.artifactElements||{}).filter(until=>until>now).length;strike(m,5+count*2)}
 if(i>=6&&i<16&&c.stage>=4)for(const m of near(22))strike(m,2)
 }
 if(c.id==='void'&&[0,3,8,9,11,12,14].includes(i)&&(i<3||c.stage>=2&&i===3||c.stage>=3&&i<=9||c.stage>=4))for(const m of near(i>=11?18:12)){strike(m,i===14?10:i===3?8:4);if(i===3)m.artifactHoldUntil=now+500;}
 if(c.id==='abyss'&&(i===5||i===6&&c.stage>=2||i>=7&&i<13&&c.stage>=3))for(const m of near(c.stage===4?20:14)){strike(m,i===5?8:i===6?5:1.5);m.weakUntil=Math.max(m.weakUntil||0,now+3000);}
 if(c.id==='crown'&&(i===1||i===6&&c.stage>=3||i===8&&c.stage>=4))for(const m of near(18)){strike(m,i===8?12:i===6?8:4);if(c.stage>=2)m.artifactHoldUntil=now+1500;}
 if(c.id==='divinity'&&i===5){const len=Math.hypot(...c.direction)||1,d=c.direction.map(v=>v/len);for(const m of near(35)){const dx=m.x-c.x,dy=(m.y||0)+1-c.y,dz=m.z-c.z,along=dx*d[0]+dy*d[1]+dz*d[2];if(along>=0&&along<=32&&Math.hypot(dx-along*d[0],dy-along*d[1],dz-along*d[2])<3+c.stage)strike(m,6+c.stage*2);}}
 if(c.id==='origin'&&(i===0||i===6)){for(const m of near(i===6?25:16))strike(m,i===6?6+c.stage*2:4);}
 if(at>=ARTIFACT_ACTIVE_SECONDS[c.id])break;
 }
 for(const echo of c.echoes||[])while(echo.step<5&&echo.next<=now){for(const m of targets)if(m.hp>0&&Math.hypot(m.x-echo.x,(m.y||0)-echo.y,m.z-echo.z)<7)hit(m,c.base*4);echo.step++;echo.next+=400;}
 return t>=ARTIFACT_ACTIVE_SECONDS[c.id]&&(c.echoes||[]).every(v=>v.step>=5);
}
