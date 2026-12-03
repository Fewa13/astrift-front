// © 2026 Felix — Astrift. Unreleased visual prototype; no inventory/payment hooks.
import * as T from '../../public/three.module.js';
import {createAncientSkinModel} from '../../public/ancient-skin-model.js';
export const CELESTIAL_SKIN={id:'celestial-azure-dragonblade',zh:'苍龙御刃',en:'Azure Dragonblade',tier:'Celestial',profession:'swordsman',released:false};
const gold=0xc9b681,ivory=0x9fbfd9,navy=0x112b50,cyan=0x8be9ff;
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
   const width=short?.43+.025*v:.40+.10*v;
   const length=short?.32+.055*Math.sin(u*Math.PI):1.40;
   const scallop=Math.pow(v,8)*(short?.025*Math.cos(u*Math.PI*10):.04*Math.cos(local*Math.PI*2));
   vertices.push((u-.5)*width*2,1.49-v*length+scallop,(short?.24:.14)+v*(short?.03:.11)+Math.sin(u*Math.PI)*.07+Math.cos(u*Math.PI*6)*.012);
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
  vec2 uv=vUv;vec3 c=mix(vec3(.02,.04,.11),vec3(.04,.15,.35),uv.y);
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
  float ridge=abs(uv.x-(.50+.16*sin((uv.y-.12)*9.)));
  float ink=exp(-ridge*170.)*smoothstep(.12,.2,uv.y)*(1.-smoothstep(.72,.78,uv.y))*(1.-shortLayer);
  float scales=pow(max(0.,cos(uv.y*145.+uv.x*28.)),8.)*exp(-ridge*45.)*(1.-shortLayer);
  float dragonHead=exp(-length((uv-vec2(.56,.76))*vec2(1.,1.4))*95.)*(1.-shortLayer);
  ink+=scales*.4+dragonHead;float travelling=exp(-pow(fract(uv.y*1.2-time*.10)-.5,2.)*230.);
  c+=vec3(.28,.65,1.)*(stars*1.8+ink*.44+emblem*.25+travelling*(seams+ink)*.65)*strength;
  if(shortLayer>.5)c=mix(c,vec3(.055,.10,.17),.16);
  if(gl_FrontFacing)c=mix(c,vec3(.055,.13,.20),.20);
  gl_FragColor=vec4(c,1.);
 }`});return new T.Mesh(g,m);
}
function particles(count=192){const g=new T.BufferGeometry(),p=[],seed=[];for(let i=0;i<count;i++){const f=Math.sin(i*127.1+13.2)*43758.5453;seed.push(f-Math.floor(f));p.push(0,0,0);}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(seed,1));const m=new T.ShaderMaterial({uniforms:{time:{value:0},strength:{value:1},pixelRatio:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float seed;uniform float time;uniform float strength;uniform float pixelRatio;varying float alpha;varying float hue;void main(){float t=fract(seed+time*.045);float a=seed*150.+time*.15;float r=.60+.50*seed;vec3 p=vec3(cos(a)*r,.1+t*2.8,sin(a)*r*.55+.2);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(15.,(2.+3.*seed)*pixelRatio*3./max(1.,-v.z));alpha=sin(t*3.14159)*(.35+.65*seed)*strength;hue=seed;}`,fragmentShader:`varying float alpha;varying float hue;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float cross=exp(-abs(p.x)*45.)*exp(-abs(p.y)*8.)+exp(-abs(p.y)*45.)*exp(-abs(p.x)*8.);float a=(exp(-d*d*60.)*.45+cross*.28)*alpha;gl_FragColor=vec4(mix(vec3(.25,.55,1.),vec3(.75,.95,1.),step(.8,hue)),a);}`});const mesh=new T.Points(g,m);mesh.frustumCulled=false;return mesh;}
export function createCelestialSkin(){
 const root=createAncientSkinModel('wanderer'),body=root.userData.body,owned=new Set(),materials=new Set(),textures=new Set(),batches=new Map(),shapes=[],moving=[];
 const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),t).getHex(),basePalette=new Map([[0x615547,navy],[0xc4a479,gold],[0x45484a,0x152b41],[mix(0x45484a,0x5b3828,.35),0x26384e],[mix(0xc4a479,0x615547,.6),0x8da7be],[mix(0xc4a479,0x4c5960,.65),0x9bb7c8],[mix(0x615547,0xc8c1ac,.13),0x263c59]]);root.traverse(o=>{if(!o.isMesh)return;const geo=o.geometry.clone();o.geometry=geo;owned.add(geo);const c=geo.attributes.color;for(let i=0;i<c.count;i++){const current=new T.Color(c.getX(i),c.getY(i),c.getZ(i));for(const[from,to]of basePalette){if(Math.abs(current.r-new T.Color(from).r)+Math.abs(current.g-new T.Color(from).g)+Math.abs(current.b-new T.Color(from).b)<.00001){const n=new T.Color(to);c.setXYZ(i,n.r,n.g,n.b);break;}}}c.needsUpdate=true;});
 // Separate the cloned head into its own pivot so the character can actually look at the dao.
 const headRig=new T.Group();headRig.name='azure-inspection-head';headRig.position.y=1.56;
 for(const mesh of [...body.children].filter(n=>n.isMesh&&n.geometry.index)){
  const g=mesh.geometry,pos=g.attributes.position,headIndices=[],bodyIndices=[];
  for(let i=0;i<g.index.count;i+=3){const tri=[g.index.getX(i),g.index.getX(i+1),g.index.getX(i+2)];(tri.every(n=>pos.getY(n)>1.56)?headIndices:bodyIndices).push(...tri);}
  if(headIndices.length){const h=g.clone();h.setIndex(headIndices);h.translate(0,-1.56,0);h.computeBoundingSphere();owned.add(h);headRig.add(new T.Mesh(h,mesh.material));g.setIndex(bodyIndices);g.computeBoundingSphere();}
 }body.add(headRig);
 const metal=new T.MeshStandardMaterial({vertexColors:true,metalness:.72,roughness:.30}),glow=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}),shadow=new T.MeshStandardMaterial({vertexColors:true,metalness:.45,roughness:.48});materials.add(metal);materials.add(glow);materials.add(shadow);const matrix=new T.Object3D();
 const box=new T.BoxGeometry(1,1,1),gem=new T.OctahedronGeometry(.5),spark=star(.5);shapes.push(box,gem,spark);
 function add(parent,geo,tint,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0,mat=metal){matrix.position.set(x,y,z);matrix.scale.set(w,h,d);matrix.rotation.set(rx,ry,rz);matrix.updateMatrix();if(!batches.has(parent))batches.set(parent,new Map());const list=batches.get(parent);if(!list.has(mat))list.set(mat,[]);list.get(mat).push({geo,matrix:matrix.matrix.clone(),tint});}
 function poly(parent,points,color,x,y,z,scale=1,rz=0,mat=metal){const geo=plate(points);shapes.push(geo);add(parent,geo,color,x,y,z,scale,scale,scale,0,0,rz,mat);}
 // Lightweight asymmetric sword robes, with no breastplate, armored skirt or large core.
 poly(body,[[-.21,.22],[.17,.18],[.15,-.16],[.03,-.25],[-.18,-.19]],0x214f83,0,1.25,-.18,1,0,shadow);
 poly(body,[[-.19,.20],[-.10,.22],[.16,-.17],[.10,-.23]],0xb2cbe3,0,1.25,-.205,.85,0,shadow);
 poly(body,[[-.12,.17],[-.09,.19],[.15,-.18],[.12,-.21]],gold,0,1.25,-.225);
 for(let i=0;i<3;i++)add(body,box,navy,0,.99-i*.034,-.20,.42,.025,.045);
 const core=new T.Group();core.position.set(-.17,1.04,-.235);core.name='voidcrown-rift-seal';body.add(core);add(core,gem,cyan,0,0,0,.04,.075,.035,0,0,0,glow);
 for(const[i,side]of[-1,1].entries()){
  const arm=root.userData.arms[i],knee=root.userData.knees[i],leg=root.userData.legs[i];
  if(i===1)poly(arm,[[-.11,.075],[.09,.07],[.145,-.025],[.05,-.07],[-.10,-.035]],0x5286b5,0,.025,-.02,.85,side*-.12);
  for(let j=0;j<3;j++)add(arm,box,i?navy:0x5e526e,0,-.23-j*.055,-.105,.16,.025,.02);
  poly(arm,[[-.065,.07],[.055,.05],[.045,-.11],[0,-.15],[-.05,-.08]],0x456f98,0,-.28,-.115,.78);add(arm,box,cyan,0,-.28,-.137,.009,.12,.01,0,0,0,glow);
  add(knee,box,navy,0,-.045,-.115,.17,.075,.025);add(knee,box,gold,side*.055,-.23,-.12,.012,.19,.012);
  // Cloth coat tails remain close to the legs and split for movement.
  poly(body,[[-.105,.10],[.10,.10],[.08,-.35],[0,-.46],[-.08,-.34]],0x132f57,side*.15,.78,-.075,.88,side*.07);
  poly(body,[[-.005,.06],[.005,.06],[.005,-.32],[-.005,-.35]],gold,side*.15,.78,-.098,.88,side*.07);
 }
 poly(body,[[-.12,.13],[.15,.16],[.21,-.03],[.13,-.24],[-.04,-.16]],0x4476a7,.25,1.40,-.14,.85,-.15,shadow);
 // Keep the game's established sculpted head, hair, eyes, brows, nose and mouth.
 // The inherited base geometry is cloned above, so ordinary skins remain untouched.
 const helm=new T.Group();helm.name='azure-dragon-brow';helm.position.y=-1.56;headRig.add(helm);
 const facialMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.86});materials.add(facialMaterial);
 for(const x of[-.069,.069])add(helm,box,0xe4dbc5,x-.006,1.792,-.180,.005,.005,.002,0,0,0,facialMaterial);
 // Subtle lower lip supports the existing clearly defined mouth line.
 add(helm,box,0x865b4a,0,1.681,-.180,.058,.009,.004,0,0,0,facialMaterial);
 add(helm,box,0xad785e,0,1.674,-.179,.041,.005,.004,0,0,0,facialMaterial);
 for(const side of[-1,1]){
  poly(helm,[[-.06,.018],[.035,.05],[.075,.015],[.035,-.018],[-.04,-.022]].map(([x,y])=>[x*side,y]),ivory,side*.10,1.87,-.14,.8,side*.15);
  poly(helm,[[-.012,-.045],[.014,.025],[.065,.105],[.05,.015]],gold,side*.17,1.94,.035,1,side*-.12);
  poly(helm,[[-.04,.07],[.025,.09],[.045,-.045],[0,-.09]],0x416d9c,side*.157,1.75,-.09,.8,side*-.1);
 }
 add(helm,gem,cyan,0,1.9,-.15,.045,.055,.025,0,0,0,glow);
 // Layered dragon-scale shoulder cape and slim gilded collar.
 for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)poly(body,[[-.055,.04],[.055,.04],[.045,-.01],[0,-.055],[-.045,-.01]],i%2?ivory:0x4276a6,.18+j*.08,1.43-i*.052,-.17,.72,-.12);
 // Soft additive halos supplement geometry without a screen-wide post-processing pass.
 const glowData=new Uint8Array(64*64*4);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,r=Math.hypot((x-31.5)/31.5,(y-31.5)/31.5);glowData[i]=glowData[i+1]=glowData[i+2]=255;glowData[i+3]=Math.round(Math.exp(-r*r*7)*Math.max(0,1-r)*255);}const glowTex=new T.DataTexture(glowData,64,64,T.RGBAFormat);glowTex.needsUpdate=true;glowTex.magFilter=T.LinearFilter;glowTex.minFilter=T.LinearFilter;textures.add(glowTex);
 const glowMat=new T.SpriteMaterial({map:glowTex,color:cyan,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.7,toneMapped:false});materials.add(glowMat);const coreGlow=new T.Sprite(glowMat);coreGlow.position.set(0,0,-.11);coreGlow.scale.set(.72,.72,1);core.add(coreGlow);
 const auraMat=new T.SpriteMaterial({map:glowTex,color:0x397fff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.15,toneMapped:false});materials.add(auraMat);const aura=new T.Sprite(auraMat);aura.position.set(0,1.48,.56);aura.scale.set(3.2,3.8,1);body.add(aura);
 const mantle=cape();mantle.name='celestial-starwoven-mantle';body.add(mantle);owned.add(mantle.geometry);materials.add(mantle.material);
 const shortMantle=cape({short:true});shortMantle.name='celestial-shoulder-mantle';body.add(shortMantle);owned.add(shortMantle.geometry);materials.add(shortMantle.material);
 const halo=new T.Group();halo.position.set(0,1.83,.39);halo.name='celestial-armillary';body.add(halo);
 function ring(parent,radius,width,color,arc=Math.PI*2,rx=0,ry=0,rz=0,mat=metal){const g=new T.TorusGeometry(radius,width,5,72,arc);shapes.push(g);add(parent,g,color,0,0,0,1,1,1,rx,ry,rz,mat);}
 // A single broad, curved dragon dao. Its blade bears raised scale-shaped inlays.
 function dragonDao(parent){
  add(parent,box,navy,0,.10,0,.075,.34,.09);for(let i=0;i<6;i++)add(parent,box,gold,0,-.025+i*.05,-.05,.08,.012,.015);
  add(parent,gem,cyan,0,.32,0,.12,.13,.09,0,0,0,glow);
  poly(parent,[[-.24,-.08],[-.15,.02],[0,-.045],[.15,.02],[.29,-.10],[.18,-.16],[0,-.10],[-.18,-.15]],gold,0,0,0);
  const blade=[[-.095,-.12],[-.11,-1.26],[-.07,-1.51],[.09,-1.74],[.28,-1.52],[.31,-1.21],[.24,-.73],[.18,-.12]];
  poly(parent,blade,ivory,0,0,0);poly(parent,blade,0x224e85,.014,0,-.035,.89);
  poly(parent,[[.11,-.20],[.16,-.69],[.24,-1.20],[.20,-1.48],[.09,-1.65],[.16,-1.44],[.17,-1.20],[.11,-.70]],cyan,0,0,-.065,1,0,glow);
  for(let i=0;i<10;i++){const y=-.28-i*.108,x=.025+Math.sin(i*.75)*.05;poly(parent,[[-.04,.035],[.045,.015],[.022,-.035],[-.025,-.018]],i%3?gold:cyan,x,y,-.075,.7,Math.sin(i)*.3,i%3?metal:glow);}
  const scrollCurve=new T.CatmullRomCurve3(Array.from({length:16},(_,i)=>new T.Vector3(.045+Math.sin(i*.6)*.055,-.30-i*.068,.055))),scroll=new T.TubeGeometry(scrollCurve,40,.006,4,false);shapes.push(scroll);add(parent,scroll,gold,0,0,0);poly(parent,[[-.04,-.03],[-.05,.04],[-.02,.07],[0,.035],[.035,.065],[.05,.03],[.025,-.04]],gold,.045,-.30,.065,.7);add(parent,gem,cyan,.045,-.30,.085,.025,.035,.015,0,0,0,glow);
 }
 const inner=new T.Group(),tilted=new T.Group();halo.add(inner,tilted);
 const backSword=new T.Group();backSword.name='azure-back-dao';backSword.position.set(-.33,1.69,.56);backSword.rotation.z=.35;body.add(backSword);dragonDao(backSword);
 const sword=new T.Group();sword.name='azure-inspection-dao';body.add(sword);dragonDao(sword);
 // One continuous articulated dragon, with a sinuous body, dorsal spines, antlers,
 // whiskers and four claws; no downloaded model or per-frame geometry allocation.
 const dragon=new T.Group();dragon.name='azure-coiling-dragon';sword.add(dragon);
 const rings=48,sides=8,positions=new Float32Array((rings+1)*sides*3),colors=new Float32Array(positions.length),indices=[];
 for(let i=0;i<=rings;i++)for(let j=0;j<sides;j++){const col=new T.Color(j<4?0x398ac9:0xa7d9ec),k=(i*sides+j)*3;colors.set([col.r,col.g,col.b],k);if(i<rings){const a=i*sides+j,b=i*sides+(j+1)%sides;indices.push(a,a+sides,b,b,a+sides,b+sides);}}
 const dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));dg.setAttribute('color',new T.BufferAttribute(colors,3));dg.setIndex(indices);owned.add(dg);const dm=new T.MeshStandardMaterial({vertexColors:true,metalness:.32,roughness:.38});materials.add(dm);const dragonBody=new T.Mesh(dg,dm);dragonBody.frustumCulled=false;dragon.add(dragonBody);
 const head=new T.Group();head.name='azure-dragon-head';head.scale.setScalar(1.65);dragon.add(head);
 const sphere=new T.SphereGeometry(.5,12,8);shapes.push(sphere);
 function headCurve(points,tint,radius=.006){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(curve,18,radius,6,false);shapes.push(g);add(head,g,tint,0,0,0);}
 // Sculpted elongated dragon skull and stepped muzzle, with an open jaw silhouette.
 add(head,sphere,0x438fc6,0,.008,.014,.145,.125,.205);
 add(head,sphere,0x73b9dd,0,-.003,-.097,.115,.072,.19);
 add(head,sphere,0x102c4a,0,-.047,-.145,.103,.035,.14);
 add(head,sphere,0xa9d4e5,0,-.073,-.135,.105,.032,.16);
 add(head,sphere,0x91cfe6,0,.005,-.197,.105,.041,.049);
 const fang=new T.ConeGeometry(.007,.033,7);shapes.push(fang);
 for(const side of[-1,1]){
  add(head,sphere,0x132c43,side*.033,.021,-.211,.018,.011,.009);
  add(head,sphere,0x153552,side*.062,.029,-.062,.053,.041,.057);
  add(head,gem,cyan,side*.077,.031,-.076,.026,.019,.029,0,0,0,glow);
  add(head,box,0x112334,side*.085,.031,-.083,.004,.013,.013);
  headCurve([[side*.041,.049,-.105],[side*.067,.061,-.071],[side*.083,.049,-.03]],gold,.007);
  // Branching swept antlers extend in three dimensions, not flat polygon fins.
  headCurve([[side*.048,.054,.027],[side*.064,.102,.045],[side*.094,.163,.092],[side*.075,.222,.157]],gold,.009);
  headCurve([[side*.076,.129,.069],[side*.119,.161,.074],[side*.151,.188,.106]],ivory,.0055);
  headCurve([[side*.088,.173,.106],[side*.121,.20,.149],[side*.135,.226,.178]],ivory,.0045);
  // Long paired whiskers and a smaller jaw tendril.
  headCurve([[side*.044,-.010,-.184],[side*.092,.002,-.226],[side*.161,.045,-.238],[side*.224,.075,-.204]],ivory,.0035);
  headCurve([[side*.049,-.065,-.147],[side*.084,-.102,-.17],[side*.135,-.11,-.202]],gold,.003);
  for(let j=0;j<3;j++)add(head,fang,0xe1e6da,side*.038,-.044,-.105-j*.033,1,1,1,0,0,Math.PI);
  for(let j=0;j<3;j++)add(head,gem,j%2?ivory:0x29669e,side*(.074+j*.01),-.010-j*.014,.034+j*.025,.043,.045,.09,0,side*.3,side*-.3);
 }
 headCurve([[0,-.078,-.11],[0,-.12,-.12],[0,-.162,-.16]],ivory,.004);
 const fins=[],claws=[];
 for(let i=0;i<18;i++){const fin=new T.Group();dragon.add(fin);poly(fin,[[-.008,0],[0,.075],[.028,.025],[.04,.005]],gold,0,0,0,.7);fins.push(fin);}
 for(let i=0;i<4;i++){const claw=new T.Group();dragon.add(claw);add(claw,box,0x5ba7d5,0,-.035,0,.027,.08,.035,0,0,.5);for(let j=0;j<3;j++)add(claw,gem,ivory,(j-1)*.018,-.08,-.018,.012,.035,.045,0,0,(j-1)*.2);claws.push(claw);}
 const point=new T.Vector3(),ahead=new T.Vector3(),tangent=new T.Vector3(),normal=new T.Vector3(),binormal=new T.Vector3(),up=new T.Vector3(0,1,0);
 function dragonPoint(u,t,flight,out){const a=u*Math.PI*4-t*1.3,r=.13+flight*.13;return out.set(.035+Math.cos(a)*r+Math.sin(t*.7+u*4)*flight*.05,-1.50+u*1.30+Math.sin(u*7+t)*.025,Math.sin(a)*r-.06);}
 function animateDragon(t,flight){
  for(let i=0;i<=rings;i++){const u=i/rings;dragonPoint(u,t,flight,point);dragonPoint(u+.005,t,flight,ahead);tangent.subVectors(ahead,point).normalize();normal.crossVectors(tangent,up).normalize();binormal.crossVectors(tangent,normal).normalize();const r=.010+.048*Math.sin(Math.PI*u*.85);for(let j=0;j<sides;j++){const a=j*Math.PI*2/sides,k=(i*sides+j)*3;positions[k]=point.x+r*(normal.x*Math.cos(a)+binormal.x*Math.sin(a));positions[k+1]=point.y+r*(normal.y*Math.cos(a)+binormal.y*Math.sin(a));positions[k+2]=point.z+r*(normal.z*Math.cos(a)+binormal.z*Math.sin(a));}}
  dg.attributes.position.needsUpdate=true;dg.computeVertexNormals();
  dragonPoint(1,t,flight,head.position);dragonPoint(1.06,t,flight,ahead);head.lookAt(dragon.localToWorld(ahead.clone()));head.rotateY(Math.PI);
  fins.forEach((n,i)=>{dragonPoint(.12+i*.045,t,flight,n.position);n.rotation.z=Math.sin(i*.55+t)*.3;});
  claws.forEach((n,i)=>{const side=i%2?1:-1;dragonPoint(i<2?.42:.77,t,flight,n.position);n.position.x+=side*.05;n.rotation.z=side*.8+Math.sin(t*2+i)*.18;});
 }
 for(const y of[.98,1.015])add(body,box,ivory,0,y,-.225,.40,.014,.018);add(body,gem,gold,.02,1.0,-.25,.09,.09,.03);add(body,gem,cyan,.02,1.0,-.27,.04,.055,.018,0,0,0,glow);
 const gripPoint=new T.Vector3(0,-.45,-.075);
 const dust=particles();dust.name='celestial-stardust';body.add(dust);owned.add(dust.geometry);materials.add(dust.material);
 for(const[parent,groups]of batches)for(const[mat,parts]of groups){const g=mergeParts(parts),mesh=new T.Mesh(g,mat);owned.add(g);parent.add(mesh);}shapes.forEach(g=>g.dispose());
 root.name=CELESTIAL_SKIN.id;root.userData.height=2.95;let disposed=false;
 function update(seconds,{motion='idle',effects='full',pixelRatio=1,inspect=-1}={}){if(disposed)return;const t=seconds;const walk=motion==='walk',attack=motion==='attack';body.position.y=Math.sin(t*(walk?7:1.6))*(walk?.018:.008);for(let i=0;i<2;i++){const sign=i?1:-1;root.userData.legs[i].rotation.x=walk?Math.sin(t*7+Math.PI*i)*.40:0;root.userData.knees[i].rotation.x=walk?Math.max(0,Math.sin(t*7+Math.PI*i))*.36:0;root.userData.arms[i].rotation.x=walk?-Math.sin(t*7+Math.PI*i)*.24:attack?Math.sin(t*3)*.45-.7:Math.sin(t*1.4+sign)*.035;}
  halo.rotation.z=Math.sin(t*.16)*.035;for(const item of moving){if(item.type==='ring')item.node.rotation.z=t*item.speed;else if(item.type==='orbit'){item.node.rotation.z=t*item.speed;item.node.rotation.y=Math.sin(t*.2)*.25;}else{item.node.position.y=item.base.y+Math.sin(t*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(t*.8+item.index)*.025;}}
  const active=inspect>=0&&inspect<7.4;
  const smooth=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  const reach=active?smooth(0,.75,inspect):0,draw=active?smooth(.75,1.65,inspect):0,returning=active?smooth(5.6,6.7,inspect):0,settle=active?smooth(6.7,7.4,inspect):0;
  body.rotation.y=active?(-.18*reach+.34*draw)*(1-settle):0;
  for(const arm of root.userData.arms){arm.rotation.z=0;arm.position.z=0;}
  if(active){const right=root.userData.arms[0];right.position.z=.17*reach*(1-draw+returning)*(1-settle);right.rotation.x=(-2.3*reach+3.85*draw-3.85*returning)*(1-settle);right.rotation.z=(-.10*reach-.05*draw+.05*returning)*(1-settle);root.userData.arms[1].rotation.x=1.16*draw*(1-returning);root.userData.arms[1].position.z=-.07*draw*(1-returning);}
  sword.visible=active&&inspect>.73&&inspect<6.75;backSword.visible=!sword.visible;
  body.updateMatrixWorld(true);sword.position.copy(body.worldToLocal(root.userData.arms[0].localToWorld(gripPoint.clone())));
  const viewing=draw*(1-returning);headRig.rotation.set(-.24*viewing,-.25*viewing,0);sword.rotation.set(.45*viewing,.10*viewing,.35+1.0*viewing);sword.scale.setScalar(1);
  const flight=active?smooth(1.8,2.8,inspect)*(1-smooth(5.0,5.8,inspect)):0;dragon.visible=active&&inspect>1.5&&inspect<6.0&&effects!=='off';
  if(dragon.visible)animateDragon(t,flight);
  inner.rotation.x=0;tilted.rotation.x=0;halo.rotation.z=Math.sin(t*.18)*.025;
  core.rotation.z=Math.sin(t*.8)*.04;const strength=effects==='off'?0:effects==='reduced'?.38:1;dust.visible=effects!=='off';dust.geometry.setDrawRange(0,effects==='full'?192:effects==='reduced'?64:0);coreGlow.visible=effects!=='off';aura.visible=effects!=='off';glowMat.opacity=(.58+Math.sin(t*1.5)*.12)*strength;auraMat.opacity=.15*strength;dust.material.uniforms.time.value=t;dust.material.uniforms.strength.value=strength;dust.material.uniforms.pixelRatio.value=Math.min(2,pixelRatio);mantle.material.uniforms.time.value=t;mantle.material.uniforms.strength.value=strength;shortMantle.material.uniforms.time.value=t;shortMantle.material.uniforms.strength.value=strength;halo.visible=effects!=='off';for(const item of moving)if(item.type==='plate')item.node.visible=effects!=='off';
 }
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();owned.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 return{model:root,update,dispose,definition:CELESTIAL_SKIN};
}
