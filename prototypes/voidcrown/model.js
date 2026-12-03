// © 2026 Felix — Astrift. Unreleased visual prototype; no inventory/payment hooks.
import * as T from '../../public/three.module.js';
import {createAncientSkinModel} from '../../public/ancient-skin-model.js';
export const CELESTIAL_SKIN={id:'celestial-rift-crown',zh:'裂界剑冕',en:'Rift Crown',tier:'Celestial',profession:'voidsword',released:false};
const gold=0x9e8ec6,ivory=0x657184,navy=0x151323,cyan=0xd7a8ff;
function mergeParts(parts){const position=[],normal=[],color=[];for(const{geo,matrix,tint}of parts){const g=geo.index?geo.toNonIndexed():geo.clone();g.applyMatrix4(matrix);position.push(...g.attributes.position.array);normal.push(...g.attributes.normal.array);const c=new T.Color(tint);for(let i=0;i<g.attributes.position.count;i++)color.push(c.r,c.g,c.b);g.dispose();}const g=new T.BufferGeometry();for(const[key,a]of Object.entries({position,normal,color}))g.setAttribute(key,new T.Float32BufferAttribute(a,3));g.computeBoundingSphere();return g;}
function plate(points,depth=.04){const s=new T.Shape();s.moveTo(...points[0]);for(const p of points.slice(1))s.lineTo(...p);s.closePath();const g=new T.ExtrudeGeometry(s,{depth,steps:1,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:1});g.translate(0,0,-depth/2);return g;}
function star(radius=.12,points=8){const p=[];for(let i=0;i<points*2;i++){const a=i*Math.PI/points,r=i%2?radius*.34:radius;p.push([Math.sin(a)*r,Math.cos(a)*r]);}return plate(p,.025);}
function cape({short=false}={}){
 const vertices=[],uv=[],idx=[],columns=12,rows=26;
 for(let panel=0;panel<2;panel++){
  const offset=vertices.length/3;
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
   const v=j/rows,local=i/columns,gap=short?0:Math.max(0,(v-.35)/.65)*.022;
   const u=(panel+local)/2+(panel===0?-gap*local:panel===2?gap*(1-local):gap*(local*2-1));
   const width=short?.24+.025*v:.115-.025*v;
   const length=short?.32+.055*Math.sin(u*Math.PI):panel===1?1.40:1.15;
   const scallop=Math.pow(v,8)*(short?.025*Math.cos(u*Math.PI*10):.04*Math.cos(local*Math.PI*2));
   vertices.push(.26+(u-.5)*width*2,1.49-v*length+scallop,(short?.41:.25)+v*(short?.05:.18)+Math.sin(u*Math.PI)*.09+Math.cos(u*Math.PI*6)*.012);
   uv.push(u,1-v);
  }
  for(let j=0;j<rows;j++)for(let i=0;i<columns;i++){const a=offset+j*(columns+1)+i,b=a+columns+1;idx.push(a,a+1,b,a+1,b+1,b);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new T.ShaderMaterial({uniforms:{time:{value:0},strength:{value:1},shortLayer:{value:short?1:0}},side:T.DoubleSide,vertexShader:`uniform float time;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;float hem=pow(1.-uv.y,2.);p.z+=sin(time*1.35+uv.x*6.+uv.y*3.)*.065*hem;p.x+=sin(time*.85+uv.y*4.)*.025*hem;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
 uniform float time;uniform float strength;uniform float shortLayer;varying vec2 vUv;
 float line(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec2 uv=vUv;vec3 c=mix(vec3(.055,.025,.08),vec3(.16,.08,.16),uv.y);
  float weave=(sin(uv.x*900.)*sin(uv.y*1100.)+sin((uv.x+uv.y)*800.))*.003;c+=weave;
  float side=1.-smoothstep(.007,.016,min(uv.x,1.-uv.x));float hem=1.-smoothstep(.014,.026,uv.y);
  float seamDistance=min(abs(uv.x-1./3.),abs(uv.x-2./3.));float seams=(1.-smoothstep(.006,.013,seamDistance))*(1.-smoothstep(.60,.86,uv.y));
  vec2 p=(uv-vec2(.5,.69))*vec2(1.75,1.);float radius=length(p),angle=atan(p.y,p.x);
  float circle=exp(-abs(radius-.17)*620.)+exp(-abs(radius-.195)*600.);
  float ray=pow(abs(cos(angle*4.)),24.)*smoothstep(.07,.12,radius)*(1.-smoothstep(.23,.25,radius));
  float glyphs=pow(max(0.,cos(angle*24.)),12.)*exp(-abs(radius-.183)*430.);
  float emblem=(circle+ray*.75+glyphs)* (1.-shortLayer);
  float hemwork=pow(max(0.,cos(uv.x*75.4)),4.)*exp(-abs(uv.y-.058)*140.);
  float quilting=pow(max(0.,cos((uv.x+.13*uv.y)*75.4)),32.)*exp(-abs(uv.y-.20)*90.);
  float trim=clamp(max(max(side,hem),seams)+hemwork*.7+quilting*.45+emblem,0.,1.);
  c=mix(c,vec3(.61,.46,.24),trim*.85);
  vec2 cell=floor(uv*vec2(14.,24.)),f=fract(uv*vec2(14.,24.))-.5;float h=hash(cell);
  float stars=step(.94,h)*exp(-dot(f,f)*80.)*(.65+.35*sin(time+15.*h));
  float lines=min(min(line(uv,vec2(.25,.47),vec2(.48,.55)),line(uv,vec2(.48,.55),vec2(.72,.45))),min(line(uv,vec2(.72,.45),vec2(.50,.32)),line(uv,vec2(.50,.32),vec2(.25,.47))));
  lines=min(lines,line(uv,vec2(.50,.32),vec2(.37,.20)));lines=min(lines,line(uv,vec2(.37,.20),vec2(.64,.11)));
  float ink=exp(-lines*390.)*(1.-shortLayer);float travelling=exp(-pow(fract(uv.y*1.2-time*.10)-.5,2.)*230.);
  c+=vec3(.65,.30,1.)*(stars*1.8+ink*.44+emblem*.25+travelling*(seams+ink)*.65)*strength;
  if(shortLayer>.5)c=mix(c,vec3(.055,.10,.17),.16);
  if(gl_FrontFacing)c=mix(c,vec3(.055,.13,.20),.20);
  gl_FragColor=vec4(c,1.);
 }`});return new T.Mesh(g,m);
}
function particles(count=192){const g=new T.BufferGeometry(),p=[],seed=[];for(let i=0;i<count;i++){const f=Math.sin(i*127.1+13.2)*43758.5453;seed.push(f-Math.floor(f));p.push(0,0,0);}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(seed,1));const m=new T.ShaderMaterial({uniforms:{time:{value:0},strength:{value:1},pixelRatio:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float seed;uniform float time;uniform float strength;uniform float pixelRatio;varying float alpha;varying float hue;void main(){float t=fract(seed+time*.045);float a=seed*150.+time*.15;float r=.60+.50*seed;vec3 p=vec3(cos(a)*r,.1+t*2.8,sin(a)*r*.55+.2);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(15.,(2.+3.*seed)*pixelRatio*3./max(1.,-v.z));alpha=sin(t*3.14159)*(.35+.65*seed)*strength;hue=seed;}`,fragmentShader:`varying float alpha;varying float hue;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float cross=exp(-abs(p.x)*45.)*exp(-abs(p.y)*8.)+exp(-abs(p.y)*45.)*exp(-abs(p.x)*8.);float a=(exp(-d*d*60.)*.45+cross*.28)*alpha;gl_FragColor=vec4(mix(vec3(.55,.24,1.),vec3(.92,.82,1.),step(.8,hue)),a);}`});const mesh=new T.Points(g,m);mesh.frustumCulled=false;return mesh;}
export function createCelestialSkin(){
 const root=createAncientSkinModel('wanderer'),body=root.userData.body,owned=new Set(),materials=new Set(),textures=new Set(),batches=new Map(),shapes=[],moving=[];
 const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t).getHex(),basePalette=new Map([[0x615547,navy],[0xc4a479,gold],[0x45484a,0x152b41],[mix(0x45484a,0x5b3828,.35),0x26384e],[mix(0xc4a479,0x615547,.6),0x8da7be],[mix(0xc4a479,0x4c5960,.65),0x9bb7c8],[mix(0x615547,0xc8c1ac,.13),0x263c59]]);root.traverse(o=>{if(!o.isMesh)return;const geo=o.geometry.clone();o.geometry=geo;owned.add(geo);const c=geo.attributes.color;for(let i=0;i<c.count;i++){const current=new T.Color(c.getX(i),c.getY(i),c.getZ(i));for(const[from,to]of basePalette){if(Math.abs(current.r-new T.Color(from).r)+Math.abs(current.g-new T.Color(from).g)+Math.abs(current.b-new T.Color(from).b)<.00001){const n=new T.Color(to);c.setXYZ(i,n.r,n.g,n.b);break;}}}if(o.parent===body&&geo.index){const keep=[],pos=geo.attributes.position;for(let n=0;n<geo.index.count;n+=3){const a=geo.index.getX(n),b=geo.index.getX(n+1),d=geo.index.getX(n+2);if(pos.getY(a)>1.56&&pos.getY(b)>1.56&&pos.getY(d)>1.56)continue;keep.push(a,b,d);}geo.setIndex(keep);geo.computeBoundingSphere();}c.needsUpdate=true;});
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.30}),glow=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),shadow=new T.MeshStandardMaterial({vertexColors:true,metalness:.45,roughness:.48});materials.add(metal);materials.add(glow);materials.add(shadow);const matrix=new T.Object3D();
 const box=new T.BoxGeometry(1,1,1),gem=new T.OctahedronGeometry(.5),spark=star(.5);shapes.push(box,gem,spark);
 function add(parent,geo,tint,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0,mat=metal){matrix.position.set(x,y,z);matrix.scale.set(w,h,d);matrix.rotation.set(rx,ry,rz);matrix.updateMatrix();if(!batches.has(parent))batches.set(parent,new Map());const list=batches.get(parent);if(!list.has(mat))list.set(mat,[]);list.get(mat).push({geo,matrix:matrix.matrix.clone(),tint});}
 function poly(parent,points,color,x,y,z,scale=1,rz=0,mat=metal){const geo=plate(points);shapes.push(geo);add(parent,geo,color,x,y,z,scale,scale,scale,0,0,rz,mat);}
 // Lightweight asymmetric sword robes, with no breastplate, armored skirt or large core.
 poly(body,[[-.21,.22],[.17,.18],[.15,-.16],[.03,-.25],[-.18,-.19]],0x514563,0,1.25,-.18,1,0,shadow);
 poly(body,[[-.19,.20],[-.10,.22],[.16,-.17],[.10,-.23]],0xaea5c8,0,1.25,-.205,.85,0,shadow);
 poly(body,[[-.12,.17],[-.09,.19],[.15,-.18],[.12,-.21]],gold,0,1.25,-.225);
 for(let i=0;i<3;i++)add(body,box,navy,0,.99-i*.034,-.20,.42,.025,.045);
 const core=new T.Group();core.position.set(-.17,1.04,-.235);core.name='voidcrown-rift-seal';body.add(core);add(core,gem,cyan,0,0,0,.04,.075,.035,0,0,0,glow);
 for(const[i,side]of[-1,1].entries()){
  const arm=root.userData.arms[i],knee=root.userData.knees[i],leg=root.userData.legs[i];
  if(i===1)poly(arm,[[-.11,.075],[.09,.07],[.145,-.025],[.05,-.07],[-.10,-.035]],0x79748d,0,.025,-.02,.85,side*-.12);
  for(let j=0;j<3;j++)add(arm,box,i?navy:0x5e526e,0,-.23-j*.055,-.105,.16,.025,.02);
  poly(arm,[[-.065,.07],[.055,.05],[.045,-.11],[0,-.15],[-.05,-.08]],0x6a617d,0,-.28,-.115,.78);add(arm,box,cyan,0,-.28,-.137,.009,.12,.01,0,0,0,glow);
  add(knee,box,navy,0,-.045,-.115,.17,.075,.025);add(knee,box,gold,side*.055,-.23,-.12,.012,.19,.012);
  // Cloth coat tails remain close to the legs and split for movement.
  poly(body,[[-.105,.10],[.10,.10],[.08,-.35],[0,-.46],[-.08,-.34]],0x211c32,side*.15,.78,-.075,.88,side*.07);
  poly(body,[[-.005,.06],[.005,.06],[.005,-.32],[-.005,-.35]],gold,side*.15,.78,-.098,.88,side*.07);
 }
 poly(body,[[-.12,.13],[.15,.16],[.21,-.03],[.13,-.24],[-.04,-.16]],0x867997,.25,1.40,-.14,.85,-.15,shadow);
 // Open head, swept hair and a thin one-eye porcelain shard: no steel helmet.
 const helm=new T.Group();helm.name='voidcrown-shard-halfmask';body.add(helm);
 const face=new T.SphereGeometry(.5,12,10),hair=new T.SphereGeometry(.5,10,6,0,Math.PI*2,0,Math.PI*.52);shapes.push(face,hair);
 add(helm,face,0xc5aa9e,0,1.77,.012,.275,.36,.25,0,0,0,shadow);add(helm,hair,0x373047,0,1.855,.025,.30,.235,.285,0,0,-.12,shadow);
 poly(helm,[[-.12,.025],[-.075,.075],[.045,.07],[.115,.01],[.045,-.018],[-.005,-.05],[-.08,-.065]],0x393044,-.025,1.895,-.10,.90,-.12,shadow);
 // Flat matte facial marks keep eyelids fine at this stylized scale.
 const inkMaterial=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});materials.add(inkMaterial);
 function ink(points,tint,x,y,z){const shape=new T.Shape();shape.moveTo(...points[0]);for(const q of points.slice(1))shape.lineTo(...q);shape.closePath();const g=new T.ShapeGeometry(shape);shapes.push(g);add(helm,g,tint,x,y,z,1,1,1,0,0,0,inkMaterial);}
 for(const side of[-1,1]){
  const eye=[[-.025,0],[-.011,.009],[.009,.008],[.025,0],[.010,-.006],[-.010,-.006]].map(([x,y])=>[x*side,y]);
  ink(eye,0xc1b8b2,side*.059,1.813,-.138);
  const iris=[];for(let n=0;n<12;n++){const a=n*Math.PI/6;iris.push([Math.cos(a)*.0065,Math.sin(a)*.008]);}ink(iris,0x62536c,side*.059,1.813,-.14);
  ink([[-.0025,-.005],[.0025,-.005],[.0025,.005],[-.0025,.005]],0x29232f,side*.059,1.813,-.142);
  ink([[-.026,0],[-.012,.010],[.010,.009],[.026,-.001],[.010,.006],[-.012,.007]].map(([x,y])=>[x*side,y]),0x41313d,side*.059,1.813,-.144);
  ink([[-.026,0],[.023,.004],[.023,.007],[-.022,.004]].map(([x,y])=>[x*side,y]),0x4b3947,side*.060,1.848,-.12);
 }
 add(helm,gem,0xb79a8d,0,1.762,-.115,.016,.035,.017,0,0,0,shadow);
 ink([[-.019,0],[0,-.002],[.019,.001],[.012,-.001],[-.011,-.003]],0x936b6b,0,1.708,-.111);
 add(helm,box,0xc5aa9e,0,1.565,.015,.11,.10,.10,0,0,0,shadow);
 const maskShape=new T.Shape();maskShape.moveTo(-.015,.13);for(const q of[[.07,.19],[.145,.10],[.15,-.025],[.09,-.105],[.045,-.04],[-.015,.02]])maskShape.lineTo(...q);maskShape.closePath();const eyeHole=new T.Path();eyeHole.absellipse(.061,.023,.031,.015,0,Math.PI*2,true);maskShape.holes.push(eyeHole);
 const mask=new T.ExtrudeGeometry(maskShape,{depth:.012,steps:1,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:1});shapes.push(mask);add(helm,mask,0xc8c2dc,0,1.79,-.145);
 poly(helm,[[.10,.13],[.07,.07],[.09,.025],[.065,-.035],[.071,.025],[.05,.07]],cyan,0,1.79,-.153,1,0,glow);
 for(let i=0;i<2;i++)poly(helm,[[-.018,-.055],[.018,.07],[.035,.12],[.025,-.035]],gold,.155+i*.035,1.94+i*.06,.02,.7,-.3);
 // Soft additive halos supplement geometry without a screen-wide post-processing pass.
 const glowData=new Uint8Array(64*64*4);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,r=Math.hypot((x-31.5)/31.5,(y-31.5)/31.5);glowData[i]=glowData[i+1]=glowData[i+2]=255;glowData[i+3]=Math.round(Math.exp(-r*r*7)*Math.max(0,1-r)*255);}const glowTex=new T.DataTexture(glowData,64,64,T.RGBAFormat);glowTex.needsUpdate=true;glowTex.magFilter=T.LinearFilter;glowTex.minFilter=T.LinearFilter;textures.add(glowTex);
 const glowMat=new T.SpriteMaterial({map:glowTex,color:cyan,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.7,toneMapped:false});materials.add(glowMat);const coreGlow=new T.Sprite(glowMat);coreGlow.position.set(0,0,-.11);coreGlow.scale.set(.72,.72,1);core.add(coreGlow);
 const auraMat=new T.SpriteMaterial({map:glowTex,color:0x983dff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.15,toneMapped:false});materials.add(auraMat);const aura=new T.Sprite(auraMat);aura.position.set(0,1.48,.56);aura.scale.set(3.2,3.8,1);body.add(aura);
 const mantle=cape();mantle.name='celestial-starwoven-mantle';body.add(mantle);owned.add(mantle.geometry);materials.add(mantle.material);
 const shortMantle=cape({short:true});shortMantle.name='celestial-shoulder-mantle';body.add(shortMantle);owned.add(shortMantle.geometry);materials.add(shortMantle.material);
 const halo=new T.Group();halo.position.set(0,1.83,.39);halo.name='celestial-armillary';body.add(halo);
 function ring(parent,radius,width,color,arc=Math.PI*2,rx=0,ry=0,rz=0,mat=metal){const g=new T.TorusGeometry(radius,width,5,72,arc);shapes.push(g);add(parent,g,color,0,0,0,1,1,1,rx,ry,rz,mat);}
 // Six broken blades frame an open rift instead of another circular halo.
 const inner=new T.Group(),tilted=new T.Group();halo.add(inner,tilted);
 for(const side of[-1,1])for(let i=0;i<3;i++){
  const shard=new T.Group();shard.position.set(side*(.40+i*.14),.87+i*.21,.48+i*.08);shard.rotation.z=side*(.12+i*.11);shard.name='celestial-floating-plate';body.add(shard);moving.push({node:shard,type:'plate',side,index:i,base:shard.position.clone(),angle:shard.rotation.z});
  const blade=[[-.11,-.31],[-.13,.11],[-.045,.12],[-.075,.26],[.02,.60],[.15,.23],[.10,-.12],[.015,-.40]];
  shard.scale.setScalar(.76);poly(shard,blade,gold,0,0,0);poly(shard,blade,0x252a3c,0,0,-.035,.86);poly(shard,[[-.015,-.23],[.005,.12],[-.025,.18],[.025,.42],[.04,.12],[.018,-.26]],cyan,0,0,-.07,1,0,glow);
 }
 // Sword and sheath are cosmetic props, never combat entities.
 const sheath=new T.Group();sheath.position.set(.29,.80,.04);sheath.rotation.z=-.38;body.add(sheath);poly(sheath,[[-.065,.14],[.065,.14],[.05,-.66],[0,-.78],[-.05,-.66]],0x101321,0,0,0);add(sheath,box,gold,0,.10,-.04,.16,.055,.09);
 const sword=new T.Group();sword.name='voidcrown-inspection-sword';root.userData.arms[0].add(sword);sword.position.set(0,-.45,-.08);sword.rotation.z=Math.PI;
 add(sword,box,navy,0,-.10,0,.055,.22,.06);add(sword,box,gold,0,0,0,.31,.045,.08);
 poly(sword,[[-.06,.025],[-.07,.60],[-.035,.67],[0,.92],[.065,.64],[.05,.025]],ivory,0,0,0);
 poly(sword,[[-.013,.05],[-.012,.59],[.012,.77],[.025,.59],[.013,.05]],cyan,0,0,-.035,1,0,glow);
 const inspection=new T.Group();inspection.name='voidcrown-inspection-rift';inspection.position.set(.65,1.30,-.85);body.add(inspection);
 poly(inspection,[[-.04,-.72],[.055,-.25],[-.03,-.10],[.075,.34],[.025,.71],[.13,.28],[.035,-.12],[.11,-.32],[.02,-.77]],cyan,0,0,0,1,0,glow);
 poly(inspection,[[-.02,-.62],[.07,-.24],[.015,-.09],[.095,.33],[.04,.60],[.10,.27],[.04,-.10],[.08,-.32],[.025,-.66]],0x080511,0,0,-.03);
 const fragments=[];for(let i=0;i<10;i++){const f=new T.Group();inspection.add(f);add(f,gem,i%2?ivory:cyan,0,0,0,.03,.07,.025,0,0,0,i%2?metal:glow);fragments.push(f);}
 const dust=particles();dust.name='celestial-stardust';body.add(dust);owned.add(dust.geometry);materials.add(dust.material);
 for(const[parent,groups]of batches)for(const[mat,parts]of groups){const g=mergeParts(parts),mesh=new T.Mesh(g,mat);owned.add(g);parent.add(mesh);}shapes.forEach(g=>g.dispose());
 root.name=CELESTIAL_SKIN.id;root.userData.height=2.95;let disposed=false;
 function update(seconds,{motion='idle',effects='full',pixelRatio=1,inspect=-1}={}){if(disposed)return;const t=seconds;const walk=motion==='walk',attack=motion==='attack';body.position.y=Math.sin(t*(walk?7:1.6))*(walk?.018:.008);for(let i=0;i<2;i++){const sign=i?1:-1;root.userData.legs[i].rotation.x=walk?Math.sin(t*7+Math.PI*i)*.40:0;root.userData.knees[i].rotation.x=walk?Math.max(0,Math.sin(t*7+Math.PI*i))*.36:0;root.userData.arms[i].rotation.x=walk?-Math.sin(t*7+Math.PI*i)*.24:attack?Math.sin(t*3)*.45-.7:Math.sin(t*1.4+sign)*.035;}
  halo.rotation.z=Math.sin(t*.16)*.035;for(const item of moving){if(item.type==='ring')item.node.rotation.z=t*item.speed;else if(item.type==='orbit'){item.node.rotation.z=t*item.speed;item.node.rotation.y=Math.sin(t*.2)*.25;}else{item.node.position.y=item.base.y+Math.sin(t*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(t*.8+item.index)*.025;}}
  const active=inspect>=0&&inspect<5.6;
  const smooth=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  const draw=active?smooth(.1,1.1,inspect):0,cut=active?smooth(1.35,1.75,inspect):0,returning=active?smooth(3.7,4.7,inspect):0;
  const pose=active?(1-smooth(4.7,5.6,inspect)):0;
  body.rotation.y=active?(-.42*draw+.7*cut)*pose:0;
  for(const arm of root.userData.arms)arm.rotation.z=0;
  if(active){const right=root.userData.arms[0];right.rotation.x=(draw*1.55-cut*.50-returning*.60)*pose;right.rotation.z=(-.7*draw+1.55*cut-returning*.85)*pose;root.userData.arms[1].rotation.x=.22*draw*pose;}
  sword.visible=active&&inspect>.5&&inspect<4.65;
  sword.rotation.z=Math.PI-(cut-returning)*1.55;
  inspection.visible=active&&inspect>1.5&&inspect<4.7&&effects!=='off';
  const openness=active?smooth(1.5,1.9,inspect)*(1-smooth(3.9,4.7,inspect)):0;inspection.scale.set(openness,1,1);
  for(let i=0;i<fragments.length;i++){const a=i*2.399;fragments[i].position.set(Math.sin(a)*(.12+openness*.2),-.6+i*.13,Math.cos(a)*.14);fragments[i].rotation.z=t*.3+i;}
  inner.rotation.x=0;tilted.rotation.x=0;halo.rotation.z=Math.sin(t*.18)*.025;
  core.rotation.z=Math.sin(t*.8)*.04;const strength=effects==='off'?0:effects==='reduced'?.38:1;dust.visible=effects!=='off';dust.geometry.setDrawRange(0,effects==='full'?192:effects==='reduced'?64:0);coreGlow.visible=effects!=='off';aura.visible=effects!=='off';glowMat.opacity=(.58+Math.sin(t*1.5)*.12)*strength;auraMat.opacity=.15*strength;dust.material.uniforms.time.value=t;dust.material.uniforms.strength.value=strength;dust.material.uniforms.pixelRatio.value=Math.min(2,pixelRatio);mantle.material.uniforms.time.value=t;mantle.material.uniforms.strength.value=strength;shortMantle.material.uniforms.time.value=t;shortMantle.material.uniforms.strength.value=strength;halo.visible=effects!=='off';for(const item of moving)if(item.type==='plate')item.node.visible=effects!=='off';
 }
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();owned.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 return{model:root,update,dispose,definition:CELESTIAL_SKIN};
}
