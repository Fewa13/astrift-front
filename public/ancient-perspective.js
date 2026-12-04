// Render-only third-person camera. The gameplay camera remains the authoritative eye.
import * as T from './three.module.js';
export function thirdPersonCameraPoint(eye,direction,blocked,distance=3.8){
 const desired={x:eye.x-direction.x*distance,y:eye.y-direction.y*distance+.65,z:eye.z-direction.z*distance},length=Math.hypot(desired.x-eye.x,desired.y-eye.y,desired.z-eye.z);let safe={...eye};
 for(let step=.2;step<=length+.2;step+=.2){const t=Math.min(1,step/length),p={x:eye.x+(desired.x-eye.x)*t,y:eye.y+(desired.y-eye.y)*t,z:eye.z+(desired.z-eye.z)*t};if(blocked(p))break;safe=p;}return safe;
}
export function createAncientPerspective({scene,eye,enabled,blocked,createAvatar,releaseAvatar,animateAvatar,targets}){
 const camera=new T.PerspectiveCamera(),forward=new T.Vector3(),aimPoint=new T.Vector3(),ray=new T.Raycaster();let avatar=null,identity='',attackAt=0,active=false,lastPosition=new T.Vector3(),moving=false;
 function hide(){active=false;if(avatar)avatar.visible=false;}
 function update(player,time,dt){if(!player||!enabled()||player.hp<=0){hide();return eye;}
  active=true;eye.updateMatrixWorld();eye.getWorldDirection(forward);camera.copy(eye,false);camera.name='ancient-third-person-camera';const dragonInspection=player.skin==='celestial-azure-dragonblade'&&player.skinInspectAt&&Date.now()-player.skinInspectAt<14000;const p=thirdPersonCameraPoint(eye.position,forward,blocked,dragonInspection?9:3.8);camera.position.set(p.x,p.y,p.z);aimPoint.copy(eye.position).addScaledVector(forward,12);if(dragonInspection)aimPoint.y+=1.8;camera.lookAt(aimPoint);camera.updateMatrixWorld();
  const key=[player.profession,player.skin,player.holy,player.advancement,player.form].join(':');if(key!==identity||!avatar){if(avatar){scene.remove(avatar);releaseAvatar?.(avatar);}avatar=createAvatar(player);avatar.name='ancient-local-avatar';scene.add(avatar);identity=key;lastPosition.copy(eye.position);}
  moving=eye.position.distanceToSquared(lastPosition)>.00001;lastPosition.copy(eye.position);avatar.position.copy(eye.position);avatar.position.y-=1.7;avatar.rotation.y=player.yaw;avatar.visible=camera.position.distanceTo(eye.position)>.85;
  animateAvatar?.(avatar,player,time,dt,moving,attackAt);return camera;
 }
 function aim(out){if(!active)return eye.getWorldDirection(out);camera.updateMatrixWorld();ray.setFromCamera({x:0,y:0},camera);ray.near=.05;ray.far=150;let point=ray.ray.at(100,aimPoint);const hit=ray.intersectObjects(targets(),true).find(hit=>{if(!hit.object.isMesh)return false;for(let o=hit.object;o;o=o.parent)if(!o.visible||o.userData.nonBlockingCosmetic)return false;return true});if(hit)point=hit.point;return out.copy(point).sub(eye.position).normalize();}
 function render(renderer,player,time,dt){const view=update(player,time,dt);if(view===eye){renderer.render(scene,eye);return;}const visible=eye.visible;eye.visible=false;try{renderer.render(scene,view)}finally{eye.visible=visible;if(avatar)avatar.visible=false;}}
 return {render,aim,hide,attack(){attackAt=performance.now()},get camera(){return active?camera:eye},get thirdPerson(){return active}};
}
