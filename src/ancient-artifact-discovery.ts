import {artifactFragmentPlan,ARTIFACTS,ARTIFACT_ROUTES,ARTIFACT_TRACE_COUNT,artifactClueFound,type ArtifactId} from './ancient-artifacts';
import {artifactRelicPoint} from './ancient-artifact-locations';
import {blocked,ancientMapHeight,lineClear,type AncientProfile} from './ancient-rules';
export type ArtifactPresence={id:ArtifactId;fragment?:string;band:1|2|3|4};
export type ArtifactExplorer={map?:string;x:number;y:number;z:number;hp:number;seen:number};
export function artifactPresence(sql:SqlStorage,p:AncientProfile,a:ArtifactExplorer,now=Date.now()):ArtifactPresence|null{
 if(a.hp<=0||now-a.seen>15000)return null;
 const fragment=fragmentPresence(sql,p,a);if(fragment)return fragment;
 const id=(Object.keys(ARTIFACTS) as ArtifactId[]).find(id=>ARTIFACT_ROUTES[id].clue===a.map&&artifactClueFound(p,id)&&!p.artifacts?.[id]?.stage&&(p.artifacts?.[id]?.trail||0)<ARTIFACT_TRACE_COUNT);
 if(!id)return fragmentPresence(sql,p,a);const point=artifactRelicPoint(id,sql);if(!point)return null;
 const d=Math.hypot(a.x-point.x,a.y-1.7-point.y,a.z-point.z);
 if(d>30+1e-6)return fragmentPresence(sql,p,a);
 const visible=d<=3+1e-6&&lineClear(a.x,a.y,a.z,point.x,point.y+.6,point.z,point.map);
 return {id,band:visible?4:d<=5+1e-6?3:d<=15+1e-6?2:1};
}

export function fragmentPoint(sql:SqlStorage,fragment:ReturnType<typeof artifactFragmentPlan>[number]){
 const base=artifactRelicPoint(fragment.relic,sql);if(!fragment.second)return base;
 for(const [dx,dz] of Array.from({length:96},(_,i)=>{const a=i*Math.PI/16,r=6+Math.floor(i/32)*3;return [Math.cos(a)*r,Math.sin(a)*r]})){const x=base.x+dx,z=base.z+dz,y=ancientMapHeight(base.map,x,z);if(Number.isFinite(y)&&Math.abs(y-base.y)<2&&!blocked(x,z,.9,base.map,y)&&lineClear(base.x,base.y+1.7,base.z,x,y+1.7,z,base.map))return {map:base.map,x,y,z};}return null;
}
export function fragmentPresence(sql:SqlStorage,p:AncientProfile,a:ArtifactExplorer):ArtifactPresence|null{
 const candidates=[];for(const id of Object.keys(ARTIFACTS) as ArtifactId[]){const record=p.artifacts?.[id];for(const f of artifactFragmentPlan(id,record?.stage||0)){if(f.map!==a.map||record?.fragments?.[f.key])continue;const point=fragmentPoint(sql,f);if(!point)continue;const distance=Math.hypot(a.x-point.x,a.y-1.7-point.y,a.z-point.z);if(distance>30)continue;const reachable=distance<=3&&lineClear(a.x,a.y,a.z,point.x,point.y+.6,point.z,point.map);candidates.push({id,fragment:f.key,band:(reachable?4:distance<=5?3:distance<=15?2:1) as 1|2|3|4,distance});}}
 candidates.sort((a,b)=>a.distance-b.distance);const first=candidates[0];return first?{id:first.id,fragment:first.fragment,band:first.band}:null;
}
