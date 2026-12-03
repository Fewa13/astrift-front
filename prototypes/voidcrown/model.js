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
 for(let panel=0;panel<3;panel++){
  const offset=vertices.length/3;
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
   const v=j/rows,local=i/columns,gap=short?0:Math.max(0,(v-.35)/.65)*.022;
   const u=(panel+local)/3+(panel===0?-gap*local:panel===2?gap*(1-local):gap*(local*2-1));
   const width=short?.47+.12*v:.38+.20*v;
   const length=short?.40+.065*Math.sin(u*Math.PI):panel===1?1.18:1.05;
   const scallop=Math.pow(v,8)*(short?.025*Math.cos(u*Math.PI*10):.04*Math.cos(local*Math.PI*2));
   vertices.push((u-.5)*width*2,1.49-v*length+scallop,(short?.41:.25)+v*(short?.05:.18)+Math.sin(u*Math.PI)*.09+Math.cos(u*Math.PI*6)*.012);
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
 const breast=[[-.24,.19],[-.12,.25],[0,.20],[.12,.25],[.24,.19],[.19,-.12],[0,-.26],[-.19,-.12]];
 poly(body,breast,0x263f5c,0,1.25,-.195);poly(body,breast,gold,0,1.255,-.22,.91);poly(body,breast,ivory,0,1.26,-.245,.82);
 for(const side of[-1,1]){poly(body,[[-.12,.12],[.13,.09],[.09,-.14],[-.06,-.19]],0x27405a,side*.16,1.12,-.27,.75,side*.18);add(body,box,gold,side*.13,1.37,-.28,.018,.22,.014,0,0,side*-.54);}
 const core=new T.Group();core.position.set(0,1.28,-.31);core.name='voidcrown-rift-core';body.add(core);
 poly(core,[[-.13,.14],[0,.23],[.13,.14],[.08,-.13],[0,-.24],[-.08,-.13]],gold,0,0,0);
 poly(core,[[-.06,.11],[0,.18],[.025,.025],[-.005,-.04],[.04,-.11],[0,-.18],[-.025,-.01]],cyan,0,0,-.03,1,0,glow);
 for(let row=0;row<3;row++)for(const side of[-1,1])poly(body,[[-.13,.05],[.13,.05],[.11,-.03],[-.08,-.09]],row===1?gold:ivory,side*.12,1.01-row*.062,-.19,.82,side*.08);
 for(const[i,side]of[-1,1].entries()){
  const arm=root.userData.arms[i],knee=root.userData.knees[i],leg=root.userData.legs[i];
  for(let layer=0;layer<3;layer++){poly(arm,[[-.12,.10],[.10,.11],[.19,-.03],[.07,-.11],[-.13,-.06]],layer===1?gold:ivory,side*.035,.03-layer*.065,-.015,1-layer*.12,side*-.12);}
  poly(arm,[[-.10,.12],[.09,.11],[.085,-.10],[0,-.18],[-.09,-.10]],ivory,0,-.28,-.101);poly(arm,[[-.075,.06],[.07,.06],[.075,-.045],[.025,-.075],[-.06,-.06]],0x7891a4,0,-.43,-.075,.86);add(arm,box,gold,0,-.25,-.13,.14,.022,.014);add(arm,spark,cyan,0,-.285,-.145,.105,.105,.1,0,0,0,glow);
  poly(knee,[[-.10,.09],[.10,.09],[.12,-.05],[0,-.14],[-.12,-.05]],ivory,0,-.02,-.11);for(let j=0;j<3;j++){add(knee,box,j===1?gold:0x7e9eb7,0,-.11-j*.075,-.115,.16-j*.012,.038,.035);}add(knee,box,cyan,0,-.24,-.14,.026,.17,.012,0,0,0,glow);
  poly(leg,[[-.12,.15],[.12,.15],[.10,-.15],[0,-.22],[-.09,-.14]],navy,side*.025,-.15,-.12,.91);add(leg,box,gold,side*.08,-.14,-.153,.014,.24,.016);
  // Long split tassets are attached to the hips, not the swinging knees.
  poly(body,[[-.12,.15],[.12,.15],[.17,-.40],[0,-.56],[-.14,-.37]],0x19334d,side*.24,.82,.045,1,side*.12);poly(body,[[-.12,.15],[.12,.15],[.17,-.40],[0,-.56],[-.14,-.37]],gold,side*.24,.82,.019,.92,side*.12);poly(body,[[-.12,.15],[.12,.15],[.17,-.40],[0,-.56],[-.14,-.37]],navy,side*.24,.82,-.005,.85,side*.12);
 }
 // A distinct blade-faced helm: broken crown, single diagonal visor, tapered jaw.
 const helm=new T.Group();helm.name='voidcrown-blade-mask';body.add(helm);
 const shell=new T.BoxGeometry(.31,.31,.27);shapes.push(shell);add(helm,shell,navy,0,1.82,.025);
 const mask=[[-.18,.11],[-.10,.23],[.035,.20],[.17,.10],[.13,-.10],[0,-.25],[-.13,-.12]];
 poly(helm,mask,gold,0,1.81,-.14);poly(helm,mask,0x303446,0,1.81,-.17,.92);
 poly(helm,[[-.17,.055],[.14,.105],[.16,.055],[-.15,-.005]],0x080912,0,1.83,-.20);
 poly(helm,[[-.14,.025],[.12,.068],[.13,.048],[-.13,.006]],cyan,0,1.83,-.228,1,0,glow);
 for(const side of[-1,1])poly(helm,[[-.07,.025],[.06,.07],[.08,-.055],[0,-.17],[-.04,-.09]].map(([x,y])=>[x*side,y]),0x4c5265,side*.08,1.75,-.20);
 poly(helm,[[-.022,.12],[.018,.09],[.035,-.06],[0,-.18],[-.025,-.08]],gold,0,1.76,-.24);
 for(let i=0;i<3;i++)poly(helm,[[-.035,-.03],[-.02,.11+i*.03],[.025,.15+i*.03],[.045,-.03]],i===1?gold:ivory,(i-1)*.09,2.01,.005,1,(i-1)*-.24);
 // Soft additive halos supplement geometry without a screen-wide post-processing pass.
 const glowData=new Uint8Array(64*64*4);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,r=Math.hypot((x-31.5)/31.5,(y-31.5)/31.5);glowData[i]=glowData[i+1]=glowData[i+2]=255;glowData[i+3]=Math.round(Math.exp(-r*r*7)*Math.max(0,1-r)*255);}const glowTex=new T.DataTexture(glowData,64,64,T.RGBAFormat);glowTex.needsUpdate=true;glowTex.magFilter=T.LinearFilter;glowTex.minFilter=T.LinearFilter;textures.add(glowTex);
 const glowMat=new T.SpriteMaterial({map:glowTex,color:cyan,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.7,toneMapped:false});materials.add(glowMat);const coreGlow=new T.Sprite(glowMat);coreGlow.position.set(0,0,-.11);coreGlow.scale.set(.72,.72,1);core.add(coreGlow);
 const auraMat=new T.SpriteMaterial({map:glowTex,color:0x983dff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.15,toneMapped:false});materials.add(auraMat);const aura=new T.Sprite(auraMat);aura.position.set(0,1.48,.56);aura.scale.set(3.2,3.8,1);body.add(aura);
 const mantle=cape();mantle.name='celestial-starwoven-mantle';body.add(mantle);owned.add(mantle.geometry);materials.add(mantle.material);
 const shortMantle=cape({short:true});shortMantle.name='celestial-shoulder-mantle';body.add(shortMantle);owned.add(shortMantle.geometry);materials.add(shortMantle.material);
 const backSeal=new T.Group();backSeal.position.set(0,1.13,.59);backSeal.name='celestial-mantle-seal';body.add(backSeal);add(backSeal,spark,gold,0,0,0,.40,.40,.7);add(backSeal,spark,navy,0,0,.025,.29,.29,.8);add(backSeal,spark,cyan,0,0,.05,.13,.13,.5,0,0,0,glow);
 for(const side of[-1,1]){const curve=new T.CatmullRomCurve3([new T.Vector3(side*.35,1.47,.51),new T.Vector3(side*.24,1.37,.56),new T.Vector3(0,1.32,.57)]);const chain=new T.TubeGeometry(curve,18,.006,4,false);shapes.push(chain);add(body,chain,gold,0,0,0);}
 const halo=new T.Group();halo.position.set(0,1.83,.39);halo.name='celestial-armillary';body.add(halo);
 function ring(parent,radius,width,color,arc=Math.PI*2,rx=0,ry=0,rz=0,mat=metal){const g=new T.TorusGeometry(radius,width,5,72,arc);shapes.push(g);add(parent,g,color,0,0,0,1,1,1,rx,ry,rz,mat);}
 // Six broken blades frame an open rift instead of another circular halo.
 const inner=new T.Group(),tilted=new T.Group();halo.add(inner,tilted);
 for(const side of[-1,1])for(let i=0;i<3;i++){
  const shard=new T.Group();shard.position.set(side*(.52+i*.27),1.43+i*.13,.40+i*.055);shard.rotation.z=side*(-.20-i*.31);shard.name='celestial-floating-plate';body.add(shard);moving.push({node:shard,type:'plate',side,index:i,base:shard.position.clone(),angle:shard.rotation.z});
  const blade=[[-.11,-.31],[-.13,.11],[-.045,.12],[-.075,.26],[.02,.60],[.15,.23],[.10,-.12],[.015,-.40]];
  poly(shard,blade,gold,0,0,0);poly(shard,blade,0x252a3c,0,0,-.035,.86);poly(shard,[[-.015,-.23],[.005,.12],[-.025,.18],[.025,.42],[.04,.12],[.018,-.26]],cyan,0,0,-.07,1,0,glow);
 }
 const crest=[[-.035,-.33],[.02,-.08],[-.04,.06],[.045,.48],[.12,.15],[.045,-.08],[.07,-.20],[0,-.49]];
 poly(halo,crest,cyan,0,.10,0,1,0,glow);poly(halo,crest,0x242033,.07,.10,-.025,1.2);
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
