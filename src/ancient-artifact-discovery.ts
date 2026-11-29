import {ARTIFACTS,ARTIFACT_ROUTES,ARTIFACT_TRACE_COUNT,artifactClueFound,type ArtifactId} from './ancient-artifacts';
import {artifactRelicPoint} from './ancient-artifact-locations';
import {lineClear,type AncientProfile} from './ancient-rules';
export type ArtifactPresence={id:ArtifactId;band:1|2|3|4};
export type ArtifactExplorer={map?:string;x:number;y:number;z:number;hp:number;seen:number};
export function artifactPresence(sql:SqlStorage,p:AncientProfile,a:ArtifactExplorer,now=Date.now()):ArtifactPresence|null{
 if(a.hp<=0||now-a.seen>15000)return null;
 const id=(Object.keys(ARTIFACTS) as ArtifactId[]).find(id=>ARTIFACT_ROUTES[id].clue===a.map&&artifactClueFound(p,id)&&!p.artifacts?.[id]?.stage&&(p.artifacts?.[id]?.trail||0)<ARTIFACT_TRACE_COUNT);
 if(!id)return null;const point=artifactRelicPoint(id,sql);if(!point)return null;
 const d=Math.hypot(a.x-point.x,a.y-1.7-point.y,a.z-point.z);
 if(d>30+1e-6)return null;
 const visible=d<=3+1e-6&&lineClear(a.x,a.y,a.z,point.x,point.y+.6,point.z,point.map);
 return {id,band:visible?4:d<=5+1e-6?3:d<=15+1e-6?2:1};
}
