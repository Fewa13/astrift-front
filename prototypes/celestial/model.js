// © 2026 Felix — Astrift. Exclusive cosmetic model; acquisition is controlled by the server.
import * as T from '../../public/three.module.js';
import {createAncientSkinModel} from '../../public/ancient-skin-model.js';
export const CELESTIAL_SKIN={id:'celestial-astral-sovereign',zh:'星穹执政官',en:'Astral Sovereign',tier:'Celestial',profession:'spacelord',released:true};
const gold=0xc5a76f,ivory=0x9bafbf,navy=0x10233e,cyan=0x85eeff;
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
   const length=short?.40+.065*Math.sin(u*Math.PI):panel===1?1.45:1.25;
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
  vec2 uv=vUv;vec3 c=mix(vec3(.025,.055,.105),vec3(.055,.135,.23),uv.y);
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
  c+=vec3(.25,.65,.95)*(stars*1.8+ink*.44+emblem*.25+travelling*(seams+ink)*.65)*strength;
  if(shortLayer>.5)c=mix(c,vec3(.055,.10,.17),.16);
  if(gl_FrontFacing)c=mix(c,vec3(.055,.13,.20),.20);
  gl_FragColor=vec4(c,1.);
 }`});return new T.Mesh(g,m);
}
function particles(count=192){const g=new T.BufferGeometry(),p=[],seed=[];for(let i=0;i<count;i++){const f=Math.sin(i*127.1+13.2)*43758.5453;seed.push(f-Math.floor(f));p.push(0,0,0);}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(seed,1));const m=new T.ShaderMaterial({uniforms:{time:{value:0},strength:{value:1},pixelRatio:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float seed;uniform float time;uniform float strength;uniform float pixelRatio;varying float alpha;varying float hue;void main(){float t=fract(seed+time*.045);float a=seed*150.+time*.15;float r=.60+.50*seed;vec3 p=vec3(cos(a)*r,.1+t*2.8,sin(a)*r*.55+.2);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(15.,(2.+3.*seed)*pixelRatio*3./max(1.,-v.z));alpha=sin(t*3.14159)*(.35+.65*seed)*strength;hue=seed;}`,fragmentShader:`varying float alpha;varying float hue;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float cross=exp(-abs(p.x)*45.)*exp(-abs(p.y)*8.)+exp(-abs(p.y)*45.)*exp(-abs(p.x)*8.);float a=(exp(-d*d*60.)*.45+cross*.28)*alpha;gl_FragColor=vec4(mix(vec3(.35,.75,1.),vec3(1.,.85,.5),step(.8,hue)),a);}`});const mesh=new T.Points(g,m);mesh.frustumCulled=false;return mesh;}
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
 const core=new T.Group();core.position.set(0,1.28,-.31);core.name='celestial-star-core';body.add(core);add(core,spark,gold,0,0,0,.40,.40,.55);add(core,spark,cyan,0,0,-.025,.265,.265,.45,0,0,0,glow);add(core,gem,0xefffff,0,0,-.07,.10,.14,.11,0,0,0,glow);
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
 // Hard-edged steel command helm: planar brow, segmented cheeks and an angular jaw.
 const helm=new T.Group();helm.name='celestial-integrated-helm';body.add(helm);
 const rings=[[1.57,.065,.075,.075],[1.65,.135,.135,.12],[1.79,.19,.18,.16],[1.90,.19,.175,.16],[2.01,.145,.12,.115],[2.055,.055,.045,.045]],verts=[],indices=[];
 for(const[y,w,f,b]of rings)for(const[x,z]of[[0,-f],[w*.68,-f*.85],[w,-f*.18],[w*.85,b*.70],[0,b],[-w*.85,b*.70],[-w,-f*.18],[-w*.68,-f*.85]])verts.push(x,y,z);
 for(let row=0;row<rings.length-1;row++)for(let col=0;col<8;col++){const a=row*8+col,b=row*8+(col+1)%8,c=a+8,d=b+8;indices.push(a,c,b,b,c,d);}
 for(let i=1;i<7;i++){indices.push(0,i,i+1);const top=(rings.length-1)*8;indices.push(top,top+i+1,top+i);}
 const indexed=new T.BufferGeometry();indexed.setAttribute('position',new T.Float32BufferAttribute(verts,3));indexed.setIndex(indices);const shell=indexed.toNonIndexed();shell.computeVertexNormals();indexed.dispose();shapes.push(shell);add(helm,shell,0x8fA4b3,0,0,0,1,1,1,0,0,0,metal);
 // The forehead is a riveted plate with a recessed command insignia.
 poly(helm,[[-.12,.085],[0,.14],[.12,.085],[.10,-.025],[0,-.06],[-.10,-.025]],0x5d7486,0,1.93,-.136,.87);
 add(helm,spark,gold,0,1.958,-.166,.065,.075,.07);add(helm,gem,cyan,0,1.958,-.182,.018,.03,.012,0,0,0,glow);
 for(const side of[-1,1]){
  // Separate wedged brow plates give the eye line a firm inward cant.
  const brow=[[-.088,.025],[-.02,.055],[.095,.024],[.09,-.005],[-.02,.022],[-.085,-.002]].map(([x,y])=>[x*side,y]);poly(helm,brow,0x657d90,side*.075,1.855,-.163,.86);
  const shape=new T.Shape(),points=[[-.050,.004],[-.034,.014],[.047,.004],[.040,-.008],[-.033,-.006]];shape.moveTo(points[0][0]*side,points[0][1]);for(const[x,y]of points.slice(1))shape.lineTo(x*side,y);shape.closePath();const eye=new T.ShapeGeometry(shape);eye.rotateY(Math.PI);shapes.push(eye);add(helm,eye,0x071929,side*.073,1.827,-.170,1,1,1,0,-side*.20,0,shadow);add(helm,eye,0x9decff,side*.073,1.827,-.173,.80,.35,1,0,-side*.20,0,glow);
  const cheek=[[-.035,.055],[.055,.105],[.085,.025],[.043,-.115],[-.018,-.075]].map(([x,y])=>[x*side,y]);poly(helm,cheek,0x718b9e,side*.105,1.737,-.133,.82);
  add(helm,box,gold,side*.16,1.751,-.105,.012,.15,.014,0,0,-side*.27);
  for(let n=0;n<3;n++)add(helm,box,0x263e50,side*.086,1.716-n*.019,-.157,.042-n*.004,.005,.010,0,-side*.22,side*-.18);
  // Short swept steel vanes extend the helmet rather than reading as soft ears.
  poly(helm,[[-.032,-.075],[.01,.13],[.055,.18],[.04,-.05]],0x9eb2c1,side*.173,1.987,.037,.76,side*-.18);poly(helm,[[-.004,-.06],[.006,.12],[.018,.15],[.01,-.04]],gold,side*.173,1.987,.012,.76,side*-.18);
 }
 poly(helm,[[-.045,.09],[0,.11],[.045,.09],[.032,-.06],[0,-.11],[-.032,-.06]],0x7c94a6,0,1.746,-.174,.78);
 poly(helm,[[-.073,.025],[.073,.025],[.054,-.015],[0,-.045],[-.054,-.015]],0x496478,0,1.64,-.135,.80);
 // Soft additive halos supplement geometry without a screen-wide post-processing pass.
 const glowData=new Uint8Array(64*64*4);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,r=Math.hypot((x-31.5)/31.5,(y-31.5)/31.5);glowData[i]=glowData[i+1]=glowData[i+2]=255;glowData[i+3]=Math.round(Math.exp(-r*r*7)*Math.max(0,1-r)*255);}const glowTex=new T.DataTexture(glowData,64,64,T.RGBAFormat);glowTex.needsUpdate=true;glowTex.magFilter=T.LinearFilter;glowTex.minFilter=T.LinearFilter;textures.add(glowTex);
 const glowMat=new T.SpriteMaterial({map:glowTex,color:cyan,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.7,toneMapped:false});materials.add(glowMat);const coreGlow=new T.Sprite(glowMat);coreGlow.position.set(0,0,-.11);coreGlow.scale.set(.72,.72,1);core.add(coreGlow);
 const auraMat=new T.SpriteMaterial({map:glowTex,color:0x3b91ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.15,toneMapped:false});materials.add(auraMat);const aura=new T.Sprite(auraMat);aura.position.set(0,1.48,.56);aura.scale.set(3.2,3.8,1);body.add(aura);
 const mantle=cape();mantle.name='celestial-starwoven-mantle';body.add(mantle);owned.add(mantle.geometry);materials.add(mantle.material);
 const shortMantle=cape({short:true});shortMantle.name='celestial-shoulder-mantle';body.add(shortMantle);owned.add(shortMantle.geometry);materials.add(shortMantle.material);
 const backSeal=new T.Group();backSeal.position.set(0,1.13,.59);backSeal.name='celestial-mantle-seal';body.add(backSeal);add(backSeal,spark,gold,0,0,0,.40,.40,.7);add(backSeal,spark,navy,0,0,.025,.29,.29,.8);add(backSeal,spark,cyan,0,0,.05,.13,.13,.5,0,0,0,glow);
 for(const side of[-1,1]){const curve=new T.CatmullRomCurve3([new T.Vector3(side*.35,1.47,.51),new T.Vector3(side*.24,1.37,.56),new T.Vector3(0,1.32,.57)]);const chain=new T.TubeGeometry(curve,18,.006,4,false);shapes.push(chain);add(body,chain,gold,0,0,0);}
 const halo=new T.Group();halo.position.set(0,1.83,.39);halo.name='celestial-armillary';body.add(halo);
 function ring(parent,radius,width,color,arc=Math.PI*2,rx=0,ry=0,rz=0,mat=metal){const g=new T.TorusGeometry(radius,width,5,72,arc);shapes.push(g);add(parent,g,color,0,0,0,1,1,1,rx,ry,rz,mat);}
 ring(halo,.91,.013,0x5f819a);ring(halo,.85,.008,gold,Math.PI*1.73,0,0,.18);ring(halo,.98,.009,cyan,Math.PI*.55,0,0,.9,glow);
 const inner=new T.Group();halo.add(inner);moving.push({node:inner,type:'ring',speed:-.16});ring(inner,.72,.018,gold,Math.PI*1.63,0,.20,.7);ring(inner,.67,.004,cyan,Math.PI*1.3,0,.2,0,glow);
 const tilted=new T.Group();halo.add(tilted);moving.push({node:tilted,type:'orbit',speed:.21});ring(tilted,.81,.007,ivory,Math.PI*1.7,.55,.58,.2);
 // Three small astronomical instruments sit in the armillary rather than replacing it with a disk.
 const sphere=new T.SphereGeometry(.065,12,8);shapes.push(sphere);for(let i=0;i<3;i++){const a=i*Math.PI*2/3+.5,orbit=new T.Group();orbit.position.set(Math.sin(a)*.78,Math.cos(a)*.78,.035);halo.add(orbit);moving.push({node:orbit,type:'orbit',speed:(i%2?-.25:.22)});add(orbit,sphere,i===1?0x26405d:ivory,0,0,0);add(orbit,spark,cyan,0,0,-.065,.035,.035,.04,0,0,0,glow);ring(orbit,.09,.004,gold,Math.PI*1.6,.6,.3,.2);}
 for(let i=0;i<12;i++){const a=i*Math.PI/6,x=Math.sin(a)*.91,y=Math.cos(a)*.91;add(halo,box,i%3?gold:ivory,x,y,0,.015,i%3?.055:.10,.015,0,0,-a);if(i%3===0)add(halo,spark,cyan,x,y,-.025,.065,.065,.08,0,0,-a,glow);}
 for(const side of[-1,1])for(let i=0;i<3;i++){
  const shard=new T.Group();shard.position.set(side*(.58+i*.29),1.43+i*.18,.40+i*.08);shard.rotation.z=side*(-.25-i*.20);shard.name='celestial-floating-plate';body.add(shard);moving.push({node:shard,type:'plate',side,index:i,base:shard.position.clone(),angle:shard.rotation.z});
  const p=[[-.17,-.24],[-.13,.25],[.025,.55],[.21,.17],[.19,-.30],[.035,-.46]];poly(shard,p,gold,0,0,0);poly(shard,p,ivory,0,0,-.045,.85);poly(shard,[[-.13,-.20],[-.09,.18],[.025,.42],[.05,-.30]],0x496478,0,0,-.073,.90);poly(shard,[[-.018,-.28],[-.012,.26],[.025,.37],[.032,-.27],[0,-.36]],cyan,0,0,-.10,1,0,glow);for(let rib=0;rib<3;rib++)add(shard,box,gold,.045,-.12+rib*.13,-.085,.20,.025,.035,0,0,.18);
 }
 // Left-hand inspection prop: articulated steel fingers surround a rotating mechanical orb.
 const leftArm=root.userData.arms[1],inspection=new T.Group();inspection.name='celestial-inspection';leftArm.add(inspection);
 const orb=new T.Group();orb.name='celestial-inspection-orb';orb.position.set(0,-.69,-.025);inspection.add(orb);
 add(orb,sphere,0x233b50,0,0,0,2.0,2.0,2.0);add(orb,gem,cyan,0,0,0,.15,.15,.15,0,0,0,glow);
 for(let i=0;i<3;i++)ring(orb,.145,.012,i===1?gold:ivory,Math.PI*1.8,i*Math.PI/3,i*.65,.3);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;add(orb,box,gold,Math.cos(a)*.135,Math.sin(a)*.135,0,.04,.035,.045,0,0,a);}
 const fingers=[];for(let i=0;i<4;i++){const f=new T.Group();f.position.set(-.065+i*.042,-.46,-.055);inspection.add(f);add(f,box,ivory,0,-.055,0,.031,.11,.035);add(f,box,gold,0,-.105,-.005,.034,.025,.04);fingers.push(f);}
 const debris=[];for(let i=0;i<14;i++){const shard=new T.Group();shard.name='celestial-inspection-fragment';inspection.add(shard);add(shard,gem,i%3?ivory:cyan,0,0,0,.035,.055,.025,0,0,0,i%3?metal:glow);debris.push(shard);}
 const dust=particles();dust.name='celestial-stardust';body.add(dust);owned.add(dust.geometry);materials.add(dust.material);
 for(const[parent,groups]of batches)for(const[mat,parts]of groups){const g=mergeParts(parts),mesh=new T.Mesh(g,mat);owned.add(g);parent.add(mesh);}shapes.forEach(g=>g.dispose());
 root.name=CELESTIAL_SKIN.id;root.userData.height=2.95;let disposed=false;
 function update(seconds,{motion='idle',effects='full',pixelRatio=1,inspect=-1}={}){if(disposed)return;const t=seconds;const walk=motion==='walk',attack=motion==='attack';body.position.y=Math.sin(t*(walk?7:1.6))*(walk?.018:.008);for(let i=0;i<2;i++){const sign=i?1:-1;root.userData.legs[i].rotation.x=walk?Math.sin(t*7+Math.PI*i)*.40:0;root.userData.knees[i].rotation.x=walk?Math.max(0,Math.sin(t*7+Math.PI*i))*.36:0;root.userData.arms[i].rotation.x=walk?-Math.sin(t*7+Math.PI*i)*.24:attack?Math.sin(t*3)*.45-.7:Math.sin(t*1.4+sign)*.035;}
  halo.rotation.z=Math.sin(t*.16)*.035;for(const item of moving){if(item.type==='ring')item.node.rotation.z=t*item.speed;else if(item.type==='orbit'){item.node.rotation.z=t*item.speed;item.node.rotation.y=Math.sin(t*.2)*.25;}else{item.node.position.y=item.base.y+Math.sin(t*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(t*.8+item.index)*.025;}}
  const active=inspect>=0&&inspect<5.6;
  const smooth=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  const lift=active?smooth(0,.9,inspect)*(1-smooth(4.7,5.6,inspect)):0;
  const crush=active?smooth(3.35,3.65,inspect):0,burst=active?Math.max(0,inspect-3.65):0;
  body.rotation.y=-lift*.12;
  for(const arm of root.userData.arms)arm.rotation.z=0;
  if(active){leftArm.rotation.x=lift*2.05;leftArm.rotation.z=-lift*.18;}
  inspection.visible=active&&inspect>.55&&inspect<4.8;
  orb.visible=active&&inspect>.75&&inspect<3.7;
  orb.rotation.set(inspect*.85,inspect*1.45,inspect*.5);orb.position.y=-.69+crush*.16;
  orb.scale.setScalar(active?smooth(.75,1.15,inspect)*(1-crush*.92):0);
  for(const f of fingers)f.rotation.x=-crush*1.75;
  for(let i=0;i<debris.length;i++){const d=debris[i],a=i*2.399;d.visible=burst>0&&burst<1.05;d.position.set(Math.cos(a)*burst*.30,-.53+Math.sin(a)*burst*.26+burst*burst*.18,-.025+Math.sin(i*4.1)*burst*.30);d.rotation.set(burst*(i+1),burst*3,a);d.scale.setScalar(Math.max(0,1-burst/1.05));}
  inner.rotation.x=0;tilted.rotation.x=0;halo.rotation.y=0;halo.scale.setScalar(1);
  core.rotation.z=Math.sin(t*.8)*.04;const strength=effects==='off'?0:effects==='reduced'?.38:1;dust.visible=effects!=='off';dust.geometry.setDrawRange(0,effects==='full'?192:effects==='reduced'?64:0);coreGlow.visible=effects!=='off';aura.visible=effects!=='off';glowMat.opacity=(.58+Math.sin(t*1.5)*.12)*strength;auraMat.opacity=.15*strength;dust.material.uniforms.time.value=t;dust.material.uniforms.strength.value=strength;dust.material.uniforms.pixelRatio.value=Math.min(2,pixelRatio);mantle.material.uniforms.time.value=t;mantle.material.uniforms.strength.value=strength;shortMantle.material.uniforms.time.value=t;shortMantle.material.uniforms.strength.value=strength;halo.visible=effects!=='off';for(const item of moving)if(item.type==='plate')item.node.visible=effects!=='off';
 }
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();owned.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 return{model:root,update,dispose,definition:CELESTIAL_SKIN};
}
