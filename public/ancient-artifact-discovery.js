// Only categorical presence comes from the server. No source position, bearing or distance.
import * as THREE from './three.module.js';
import {ARTIFACTS} from './ancient-artifacts.js';
import {playAncientSound,stopAncientSound} from './ancient-audio.js';
import {formatAncientHints} from './ancient-input-settings.js';
export function createArtifactDiscovery({scene,camera,en,canUse,inspect,mobile=false}){
 const root=document.createElement('div');root.id='ancientArtifactResonance';root.hidden=true;root.setAttribute('role','status');const text=document.createElement('span'),button=document.createElement('button');button.type='button';button.hidden=true;root.append(text,button);document.body.append(root);
 const positions=new Float32Array(48*3);for(let i=0;i<48;i++){const angle=i*2.3999632297,radius=1.7+(i%7)*.31;positions[i*3]=Math.cos(angle)*radius;positions[i*3+1]=-.5+(i%11)*.22;positions[i*3+2]=Math.sin(angle)*radius;}
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));const material=new THREE.PointsMaterial({color:0xffdc8d,size:.045,transparent:true,opacity:.48,depthWrite:false,blending:THREE.AdditiveBlending});const motes=new THREE.Points(geometry,material);motes.name='Nearby relic atmosphere';motes.visible=false;scene.add(motes);
 let presence=null,received=0,lastSound=-Infinity,soundKey='',pending=false,generation=0,uiKey='';
 const L=(zh,english)=>formatAncientHints(en()?english:zh,en());
 function clear(){generation++;presence=null;received=0;pending=false;uiKey='';if(!root.hidden)root.hidden=true;if(!button.hidden)button.hidden=true;motes.visible=false;if(soundKey)stopAncientSound(soundKey);soundKey='';lastSound=-Infinity;}
 function eligible(allowed){if(!allowed&&(presence||soundKey||!root.hidden||motes.visible))clear();}
 function state(value){if(!canUse()||!value||!Object.hasOwn(ARTIFACTS,value.id)||![1,2,3,4].includes(value.band)){clear();return;}if(presence?.id!==value.id){clear();material.color.set(ARTIFACTS[value.id].color);}presence={id:value.id,band:value.band,fragment:value.fragment};received=performance.now();}
 function interact(){if(!canUse()||presence?.band!==4||performance.now()-received>2000)return false;if(pending)return true;pending=true;const ticket=generation,id=presence.id;void (async()=>{try{await inspect(id,presence.fragment);if(ticket===generation)clear();}catch{}finally{if(ticket===generation)pending=false;}})();return true;}

 button.onclick=()=>void interact();
 function update(now){if(!canUse()||!presence||now-received>2000){eligible(false);return;}const spec=ARTIFACTS[presence.id];motes.visible=presence.band>=2;if(motes.visible){motes.position.copy(camera.position);motes.rotation.y=now*.00012;material.opacity=.32+.1*Math.sin(now*.0015);}
 const nextKey=presence.id+':'+presence.fragment+':'+presence.band+':'+en()+':'+pending;if(nextKey!==uiKey){uiKey=nextKey;root.hidden=presence.band<3;text.textContent=L(spec.zh+'的共鸣在附近回应。',spec.en+' resonates nearby.');button.hidden=presence.band!==4;button.disabled=pending;button.textContent=presence.fragment?L('收集神器碎片','Collect artifact fragment'):mobile?L('发现遗物','Discover relic'):L('按 F 发现遗物','Press F to discover relic');}

 if(now-lastSound>=5500){lastSound=now;soundKey='artifact-ambience-'+presence.id;const frequency={elements:528,void:196,abyss:146,hourglass:396,crown:264,divinity:432,origin:660}[presence.id];void playAncientSound(soundKey,1.3,audio=>{const t=audio.currentTime,gain=audio.createGain();gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.018,t+.35);gain.gain.exponentialRampToValueAtTime(.0001,t+1.2);gain.connect(audio.destination);for(const ratio of [1,1.5]){const tone=audio.createOscillator();tone.type='sine';tone.frequency.value=frequency*ratio;tone.connect(gain);tone.start(t);tone.stop(t+1.25);}},.4);}
 }
 const hide=()=>clear();document.addEventListener('visibilitychange',hide);window.addEventListener('pagehide',hide);
 return {state,eligible,update,interact,clear,dispose(){clear();document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',hide);root.remove();motes.removeFromParent();geometry.dispose();material.dispose();}};
}
