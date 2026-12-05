import * as T from './three.module.js';
import {chapterPoint,chapterHeight,CHAPTER_ROUTES} from './ancient-geography.js';
import {mergeEnvironment} from './ancient-environment-detail.js';
// Non-blocking set dressing is placed outside the combat corridor. Shared geometry
// is merged once; no per-frame work or extra server synchronization is introduced.
export function enrichAncientMap(world,map){
 if(world.userData.handcraftedLandmarks||map==='origin')return;world.userData.handcraftedLandmarks=true;
 const root=new T.Group();root.name='regional-history';world.add(root);
 const stone=new T.MeshStandardMaterial({color:({tribe:0x75614b,forest:0x56725e,city:0x817569,blight:0x554f62,sanctum:0xc8cebf,starfall:0x537e7c,frostcourt:0x7b8791,skyreach:0x989db5,dunes:0xb08b61,terminus:0x6c6272})[map],roughness:.87});
 const wood=new T.MeshStandardMaterial({color:0x594b39,roughness:.95}),metal=new T.MeshStandardMaterial({color:0xa38a5c,roughness:.5,metalness:.55});
 const box=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,8),rock=new T.IcosahedronGeometry(1,0);
 const put=(g,m,x,y,z,w,h,d,rz=0)=>{const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.z=rz;root.add(mesh);return mesh;};
 const p=(x,u)=>CHAPTER_ROUTES[map]?chapterPoint(map,x,u):{x,z:u};
 // Every map gets one authored scene with a readable purpose, not a scatter grid.
 const themes={tribe:[['watch',47,90],['store',-47,220]],forest:[['fallen',-38,65],['camp',38,160]],city:[['gate',-28,130],['store',29,280]],blight:[['fallen',-47,130],['gate',47,320]],sanctum:[['gate',-45,110],['store',45,330]],starfall:[['wreck',-47,110],['fallen',47,250]],frostcourt:[['store',-48,120],['gate',48,250]],skyreach:[['wreck',-46,130],['gate',46,290]],dunes:[['camp',-47,145],['store',47,240]],terminus:[['fallen',-58,95],['wreck',58,230]]};
 for(const [theme,x,u]of themes[map]||[]){const a=p(x,u),X=a.x,Z=a.z,Y=CHAPTER_ROUTES[map]?chapterHeight(map,X,Z):0;
 if(theme==='watch'||theme==='gate'){for(const s of [-1,1]){put(box,stone,X+s*5,Y+5,Z,3,10,4);put(box,metal,X+s*5,Y+10,Z,4,.5,5);}put(box,wood,X,Y+11,Z,14,1,5,.04);if(theme==='watch'){put(box,wood,X,Y+12,Z,9,.3,7);for(const s of [-1,1])put(box,wood,X+s*4,Y+14,Z, .25,4,.25);put(box,wood,X,Y+16,Z,11,.4,8);}}
 if(theme==='store'||theme==='camp'){for(let i=0;i<4;i++){put(box,wood,X+i*2.1-3,Y+.8,Z+(i%2)*2,1.8,1.6,1.8);put(box,metal,X+i*2.1-3,Y+.85,Z+(i%2)*2,1.85,.14,1.85);}for(const s of [-1,1])put(cyl,wood,X+s*5,Y+3,Z+3,.2,6,.2);put(box,wood,X,Y+5.8,Z+3,11,.2,6,.1);put(cyl,wood,X+7,Y+1,Z,1,2,1);}
 if(theme==='fallen'){put(box,stone,X,Y+1.8,Z,4,3.6,17,.13);put(rock,stone,X-1,Y+3,Z-7,3,3,3);for(const s of [-1,1]){put(box,stone,X+s*3,Y+1.5,Z+2,2,2.5,8,s*.22);put(box,metal,X+s*2,Y+3.4,Z-2,.3,.2,5);}for(let i=0;i<8;i++)put(rock,stone,X+Math.sin(i*2.4)*7,Y+.5,Z+Math.cos(i*2.4)*9,.5+i%3*.3,.8,.9);}
 if(theme==='wreck'){for(let i=0;i<7;i++){const w=Math.sin((i+1)/8*Math.PI)*5;for(const s of [-1,1])put(box,stone,X+s*w,Y+2,Z-10+i*3,.5,4,1,s*.35);}put(box,wood,X,Y+.5,Z,2,1,22);put(box,metal,X,Y+8,Z, .4,16,.4,.25);}
 }
 mergeEnvironment(root);
}
