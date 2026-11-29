// Server-only placement regions. Exact locations are generated once and stored only in SQLite.
import {ARTIFACT_ROUTES,type ArtifactId} from './ancient-artifacts';
import {chapterPoint} from './ancient-geography';
import {ancientMapHeight,blocked} from './ancient-rules';
const regions:Record<ArtifactId,{x:number;z:number}>={
 elements:{x:104,z:313},void:chapterPoint('starfall',-17,190),abyss:{x:-17,z:509},
 hourglass:chapterPoint('dunes',-17,160),crown:chapterPoint('frostcourt',-17,132),
 divinity:chapterPoint('skyreach',17,338),origin:{x:-14,z:548},
};
export function artifactRelicPoint(id:ArtifactId,sql:SqlStorage){
 const map=ARTIFACT_ROUTES[id].clue,saved=sql.exec<{x:number;y:number;z:number}>('SELECT x,y,z FROM ancient_artifact_locations WHERE id=?',id).toArray()[0];if(saved)return {map,...saved};
 const at=regions[id],random=new Uint32Array(256);crypto.getRandomValues(random);
 for(let i=0;i<128;i++){
  const angle=random[i*2]/4294967296*Math.PI*2,radius=3+Math.sqrt(random[i*2+1]/4294967296)*11;
  const x=at.x+Math.cos(angle)*radius,z=at.z+Math.sin(angle)*radius,y=ancientMapHeight(map,x,z);
  if(id==='origin'&&Math.hypot(x,z-555)<16)continue;
  if(!Number.isFinite(y)||blocked(x,z,.9,map,y))continue;
  sql.exec('INSERT OR IGNORE INTO ancient_artifact_locations VALUES(?,?,?,?)',id,x,y,z);
  const point=sql.exec<{x:number;y:number;z:number}>('SELECT x,y,z FROM ancient_artifact_locations WHERE id=?',id).one();return {map,...point};
 }
 throw Error('Hidden relic placement unavailable');
}
