// Offline practice placements only. Production relic positions are not bundled in Dev.
import {ARTIFACT_ROUTES,type ArtifactId} from '../src/ancient-artifacts';
import {mapSecret} from '../src/ancient-quests';
import {ancientMapHeight,blocked} from '../src/ancient-rules';
export function artifactRelicPoint(id:ArtifactId){
 if(id==='elements')return {map:'forest',x:0,y:ancientMapHeight('forest',0,60),z:60};
 const map=ARTIFACT_ROUTES[id].clue,at=mapSecret(map);if(!at)return null;
 for(let i=0;i<32;i++){const a=i*Math.PI/16,x=at.x+Math.cos(a)*4,z=at.z+Math.sin(a)*4,y=ancientMapHeight(map,x,z);if(!blocked(x,z,.9,map,y))return {map,x,y,z};}return null;
}
