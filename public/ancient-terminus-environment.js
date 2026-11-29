// © 2026 Felix — Astrift / ASTRIFT FRONT. All rights reserved.
import * as T from './three.module.js';
import {chapterPoint,chapterHeight,chapterProjection,chapterDistance} from './ancient-geography.js';
import {mergeEnvironment} from './ancient-environment-detail.js';
// Visual-only additions. Solid landmarks stand outside the authored walkable
// route; overhead ornaments leave combat headroom. No server geometry changes.
export function extendTerminusEnvironment(b){
 const {world,add,rod,materials}=b,orbiters=[],coreLights=[],floaters=[];
 const point=(side,u)=>chapterPoint('terminus',side,u);
 const footprints=[];const outside=(side,u,clearance=20)=>{let p=point(side,u);for(let n=0;n<64&&chapterDistance('terminus',p.x,p.z)>-clearance;n++){side+=Math.sign(side)*12;p=point(side,u);}footprints.push({...p,clearance});return p;};
 const group=(name,p={x:0,z:0},y=0)=>{const g=new T.Group();g.name=name;g.position.set(p.x,y,p.z);world.add(g);return g};
 const finish=g=>{mergeEnvironment(g);return g};
 materials.goldLight=new T.MeshBasicMaterial({color:0xe9c572});
 materials.bone=new T.MeshStandardMaterial({color:0xb6ac9e,roughness:.95});
 // Two enormous leaning chronicles announce the scale at the entrance.
 for(let i=0;i<2;i++){
  const g=group('Terminus / inclined chronicle '+i,outside(i?-76:76,40+i*42,24));g.rotation.z=i?.16:-.2;
  add('box','dark',0,26,0,15,52,7,0,0,0,g);add('box','stone',0,53,0,17,2,9,0,0,.06,g);
  for(const x of [-6.6,6.6])add('box','metal',x,27,-3.6,.5,49,.25,0,0,0,g);
  for(let row=0;row<14;row++)for(let col=0;col<5;col++)add('box',(row+col)%3?'goldLight':'metal',-4.8+col*2.4,6+row*3.1,-3.56,.22,1.15+(col%2)*.7,.12,0,0,(row+col)%2?.28:-.18,g);
  finish(g);
 }
 const entrance=point(0,108),span=chapterProjection('terminus',entrance.x,entrance.z).width+28,gateway=group('Terminus / broken processional arch',entrance);
 const before=point(0,107),after=point(0,109);gateway.rotation.y=Math.atan2(after.x-before.x,after.z-before.z);
 for(const side of [-1,1]){add('box','stone',side*span,19,0,7,38,9,0,0,side*.04,gateway);add('box','metal',side*span,38.5,0,9,1.2,11,0,0,0,gateway);add('box','stone',side*(span-9),43,0,20,5,8,0,0,side*.16,gateway);}
 add('arch','metal',0,40,0,span,26,1.4,0,0,0,gateway);finish(gateway);
 // Eight faceless monuments, including one toppled giant. Bases are off-route.
 for(let i=0;i<8;i++){
  const p=outside(i%2?-86:86,[32,115,185,260,325,410,505,590][i],i===2?36:18);
  add('box','dark',p.x,1,p.z,14,2,14);const g=group('Terminus / ancestral statue '+i,p,i===2?4:2);if(i===2)g.rotation.z=1.22;
  add('box','stone',0,11,0,7,16,5,0,0,0,g);add('box','stone',0,19,0,12,4,6,0,0,0,g);add('box','bone',0,25,0,5,7,5,0,0,0,g);add('cone','dark',0,29,0,5,9,5,0,0,0,g);
  for(const side of [-1,1]){rod([side*5,19,0],[side*8,9,2],1.6,'stone',g);add('box','metal',side*8,7,2,4,9,1,0,side*.2,0,g);add('box','dark',side*2.2,2,0,3,8,4,0,0,0,g);}
  add('box','goldLight',0,19,-3.1,.35,7,.15,0,0,0,g);finish(g);
 }
 // Battlefield silhouettes: a buried colossal sword, a ribbed leviathan and a
 // shattered war engine, rather than another row of ordinary columns.
 const sword=group('Terminus / titan broken sword',outside(80,190,30),-2);sword.rotation.z=-.27;
 add('box','stone',0,22,0,8,44,2.8,0,0,0,sword);add('box','metal',0,45,0,28,3,5,0,0,.08,sword);add('cyl','dark',0,53,0,2.1,14,2.1,0,0,0,sword);add('rock','metal',0,61,0,4,3,4,0,0,0,sword);
 rod([0,3,-1.5],[1,24,-1.5],.16,'glow',sword);rod([1,24,-1.5],[-1,39,-1.5],.16,'glow',sword);finish(sword);
 const bones=group('Terminus / ancient leviathan remains',outside(-85,225,70));
 rod([0,3,-36],[0,3,36],1.3,'bone',bones);for(let i=0;i<10;i++){const z=-30+i*6.5;add('arch','bone',0,2,z,15-i*.3,17-i*.2,.8,0,0,0,bones);add('rock','bone',0,3,z,2.5,2,2,0,i*.3,0,bones);}
 add('rock','bone',0,6,45,10,7,14,0,0,.12,bones);for(const side of [-1,1]){add('rock','dark',side*5,8,53,2.4,2.4,3,0,0,0,bones);rod([side*6,6,48],[side*12,11,58],.8,'bone',bones);}finish(bones);
 const engine=group('Terminus / broken war machine',outside(82,263,30));engine.rotation.y=-.4;
 add('box','dark',0,6,0,22,9,28,0,0,.08,engine);add('box','metal',0,13,0,17,5,18,0,.12,.18,engine);
 for(const side of [-1,1])for(const z of [-9,9]){add('ring','metal',side*12,5,z,5,5,5,0,Math.PI/2,0,engine);add('cyl','stone',side*12,5,z,3.5,2,3.5,0,0,Math.PI/2,engine);}
 rod([0,15,0],[12,29,11],2.1,'stone',engine);add('box','dark',14,30,13,12,6,7,0,-.3,.3,engine);add('brokenRing','metal',0,18,0,10,10,10,Math.PI/2,.2,.6,engine);finish(engine);
 // Thirty-six medium ruins, plus the eight pre-existing outer halls.
 for(let i=0;i<36;i++){
  const p=outside((i%2?1:-1)*(68+i%3*8),22+i*15.6,10),h=4+i%5;
  add('box','stone',p.x,h/2,p.z,7,h,2,0,i*.7,(i%3-1)*.09);add('box','dark',p.x+3,1,p.z+3,6,2,5,0,i*.3,.12);
  if(i%3===0)add('arch','metal',p.x,6,p.z,5,4,.6,0,i*.7,.1);
 }
 // Shallow violet fractures are paint/effect geometry, never new obstacles.
 for(let i=0;i<12;i++){const p=point((i%2?1:-1)*(12+i%4*4),165+i*8.5);add('box','dark',p.x,.025,p.z,1,.02,9,0,.25);rod([p.x-.3,.07,p.z-4],[p.x+.7,.07,p.z-1],.045,'glow');rod([p.x+.7,.07,p.z-1],[p.x-.5,.07,p.z+1.5],.045,'glow');rod([p.x-.5,.07,p.z+1.5],[p.x+.25,.07,p.z+4],.045,'glow');}
 // Three independent archive towers light up individually with their real core.
 const archive=point(0,355);
 for(let i=0;i<3;i++){
  const p=outside(i===1?76:-76,[320,365,410][i],20),g=group('Terminus / archive tower '+(i+1),p);
  add('cyl','dark',0,1,0,15,2,15,0,0,0,g);add('box','stone',0,24,0,15,46,15,0,i*.3,0,g);
  for(let floor=0;floor<6;floor++){add('box','metal',0,5+floor*7,0,17,.6,17,0,i*.3,0,g);for(const side of [-1,1])add('box','dark',side*5,7+floor*6,-7.6,2,3,.2,0,0,0,g);}
  add('brokenRing','metal',0,48,0,16,16,16,Math.PI/2,.12,i*.6,g);add('crystal','accent',0,48,0,5,10,5,0,0,0,g);finish(g);
  const lit=group('Terminus / activated archive core '+(i+1));add('crystal','glow',p.x,48,p.z,4.1,9,4.1,0,0,0,lit);rod([p.x,43,p.z],[archive.x,32,archive.z],.18,'glow',lit);finish(lit);lit.visible=false;coreLights.push(lit);
 }
 // A monumental throne beyond the back edge of the arena leaves its original
 // boss spawns and fighting space intact. Fractured terraces frame the abyss.
 const throne=group('Terminus / the empty witness throne',{x:0,z:676});
 for(let i=0;i<5;i++)add('box','dark',0,i*1.4,-i*4,46-i*4,1.4,36-i*3,0,0,0,throne);
 add('box','stone',0,9,0,25,8,16,0,0,0,throne);add('box','dark',0,29,7,27,40,5,0,0,0,throne);
 for(const side of [-1,1]){add('box','metal',side*14,15,0,4,10,22,0,0,0,throne);add('cone','stone',side*13,51,7,4,14,4,0,0,0,throne);}
 for(let i=0;i<3;i++)add('brokenRing','metal',0,36,10,35+i*7,35+i*7,35+i*7,.08*i,.1*i,i*.65,throne);
 add('ring','goldLight',0,36,10,34,34,34,0,0,0,throne);finish(throne);
 // Two hundred small fragments and twenty-four fields of gold inscriptions.
 for(let i=0;i<200;i++){const p=point((i%2?1:-1)*(32+i%11),12+i*2.94),y=chapterHeight('terminus',p.x,p.z);add('rock',i%5?'stone':'metal',p.x,y+.12,p.z,.25+i%4*.16,.12+i%3*.05,.3+i%5*.12,0,i*2.399,.12);}
 for(let i=0;i<24;i++){const p=point(i%2?-19:19,22+i*24);for(let j=0;j<8;j++){const x=p.x+(j%4-1.5)*.65,z=p.z+Math.floor(j/4)*1.1;add('box','goldLight',x,chapterHeight('terminus',x,z)+.035,z,.16,.025,.65,0,(j%3-1)*.3);}}
 // Forty-eight suspended fragments use four instanced batches. Their authored
 // matrices stay unchanged; only each batch's slow group drift is animated.
 const debrisGeometry=new T.IcosahedronGeometry(1,0),matrix=new T.Object3D();
 for(let region=0;region<4;region++){
  const root=group('Terminus / floating fragments '+region),mesh=new T.InstancedMesh(debrisGeometry,materials.stone,12);root.add(mesh);
  for(let i=0;i<12;i++){const p=point((i%2?1:-1)*(28+i%5*5),30+region*145+i*8);matrix.position.set(p.x,18+i%5*4,p.z);matrix.rotation.set(i*.4,i*2.399,.2);matrix.scale.set(1.3+i%3,1+i%2,1.4);matrix.updateMatrix();mesh.setMatrixAt(i,matrix.matrix);}mesh.computeBoundingSphere();floaters.push(root);
 }
 const pulse=materials.glow.clone();pulse.transparent=true;pulse.opacity=.52;pulse.depthWrite=false;
 for(let i=0;i<12;i++){const p=outside(i%2?-61:61,35+i*48,5),g=group('Terminus / resonance device '+i,p);add('cyl','dark',0,.5,0,3,1,3,0,0,0,g);add('ring','metal',0,2,0,3.5,3.5,3.5,Math.PI/2,0,0,g);const crystal=add('crystal','glow',0,5,0,1.4,3.2,1.4,0,0,.2,g);const beam=add('cyl','glow',0,16,0,.15,24,.15,0,0,0,g);beam.material=pulse;orbiters.push(crystal);}
 // Four regional particle treatments: gold memories, violet war echoes,
 // archive light and the throne's rising ash. Each is a single draw call.
 const particleColors=[0xe3be70,0xab77dd,0xbcd9ef,0xbe89e5],particles=[];
 for(let region=0;region<4;region++){const pos=[];for(let i=0;i<96;i++){const p=point(Math.sin(i*2.399)*28,14+region*147+i*1.35);pos.push(p.x,.5+(i%13)*.32,p.z);}const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));const cloud=new T.Points(geometry,new T.PointsMaterial({color:particleColors[region],size:region===1?.16:.09,transparent:true,opacity:.55,depthWrite:false}));world.add(cloud);particles.push(cloud);}
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const paint=canvas.getContext('2d'),gradient=paint.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'rgba(167,133,220,.8)');gradient.addColorStop(.35,'rgba(90,53,143,.35)');gradient.addColorStop(1,'rgba(25,10,44,0)');paint.fillStyle=gradient;paint.fillRect(0,0,128,128);const haze=new T.CanvasTexture(canvas),mist=[];
 for(let i=0;i<4;i++){const p=point(0,65+i*145),m=new T.Sprite(new T.SpriteMaterial({map:haze,color:0xc9c1da,transparent:true,opacity:.085,depthWrite:false}));m.position.set(p.x,1.5,p.z);m.scale.set(75,8,1);world.add(m);mist.push(m);}
 // Camera-relative translation keeps the celestial backdrop distant. It never
 // follows camera rotation and never participates in collisions or networking.
 const sky=group('Terminus / exclusive celestial sky');sky.renderOrder=-20;
 const skyDark=new T.MeshBasicMaterial({color:0x05040b,fog:false,depthWrite:false,side:T.DoubleSide}),skyGold=new T.MeshBasicMaterial({color:0xb89b64,fog:false,depthWrite:false});
 const sun=new T.Mesh(new T.SphereGeometry(34,24,16),skyDark);sun.position.set(-45,103,205);sky.add(sun);
 const skyRings=[];for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(40+i*7,.55,5,64,Math.PI*(1.25+i*.12)),skyGold);ring.position.copy(sun.position);ring.rotation.set(.15+i*.22,.25+i*.24,i*.8);sky.add(ring);skyRings.push(ring);}
 for(let i=0;i<3;i++){const nebula=new T.Sprite(new T.SpriteMaterial({map:haze,color:i===1?0x8860bf:0x65408b,opacity:.6,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));nebula.position.set([-110,110,0][i],[90,140,170][i],[170,120,-140][i]);nebula.scale.set(230,125,1);nebula.renderOrder=-30;sky.add(nebula);}
 const skyStone=new T.MeshBasicMaterial({color:0x81788d,fog:false,depthWrite:false});const distant=new T.Group();sky.add(distant);for(let i=0;i<9;i++){const rock=new T.Mesh(debrisGeometry,skyStone);rock.position.set(-130+i*32,42+i%3*14,230-i%2*25);rock.scale.set(8+i%3*2,1.2,5);rock.rotation.set(.1,i*.7,.2);distant.add(rock);for(const side of [-1,1]){const ruin=new T.Mesh(new T.BoxGeometry(1,1,1),skyStone);ruin.position.set(rock.position.x+side*5,rock.position.y+7,rock.position.z);ruin.scale.set(2,12+i%3*3,3);distant.add(ruin);}}mergeEnvironment(distant);
 const starPositions=[];for(let i=0;i<320;i++){const angle=i*2.399,elevation=.25+(i%29)/29*1.15;starPositions.push(Math.sin(angle)*Math.cos(elevation)*270,Math.sin(elevation)*270,Math.cos(angle)*Math.cos(elevation)*270);}const starsGeometry=new T.BufferGeometry();starsGeometry.setAttribute('position',new T.Float32BufferAttribute(starPositions,3));sky.add(new T.Points(starsGeometry,new T.PointsMaterial({color:0xc5b0df,size:.48,transparent:true,opacity:.8,depthWrite:false,fog:false})));
 const streaks=[];for(let i=0;i<3;i++){const streak=new T.Mesh(new T.OctahedronGeometry(1),skyGold);streak.scale.set(.3,.3,5);sky.add(streak);streaks.push(streak);}
 world.userData.terminusSceneryFootprints=footprints;
 world.userData.terminusDetails={landmarks:11,mediumRuins:36,smallFragments:200,floatingFragments:48,energyDevices:15,statues:8,groundInscriptions:24,regionalParticles:4,sky:'black sun / fractured orbits / floating ruins / nebula / energy streaks'};
 return {syncFeatures(state){for(let i=0;i<3;i++)coreLights[i].visible=!!((state.terminusCores||0)&(1<<i));},update(time,camera){
  const t=time*.001;for(let i=0;i<4;i++){floaters[i].position.y=Math.sin(t*.3+i)*.65;particles[i].position.y=Math.sin(t*.2+i)*.22;mist[i].position.x=Math.sin(t*.07+i)*3;}
  for(let i=0;i<orbiters.length;i++)orbiters[i].rotation.y=t*.25+i;pulse.opacity=.48+Math.sin(t*1.4)*.12;
  if(camera)sky.position.copy(camera.position);for(let i=0;i<3;i++){skyRings[i].rotation.z=t*.012*(i%2?-1:1)+i*.8;const phase=(t+i*7)%23;streaks[i].visible=phase<1.2;if(streaks[i].visible)streaks[i].position.set(-140+phase*150,145-phase*32,180);}
 }};
}
