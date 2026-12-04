// © 2026 Felix — Astrift. Exclusive cosmetic model; acquisition is controlled by the server.
import * as T from '../../public/three.module.js';
import {createAncientSkinModel} from '../../public/ancient-skin-model.js';
export const CELESTIAL_SKIN={id:'celestial-eternal-regent',zh:'永序执政官',en:'Eternal Regent',tier:'Celestial',profession:'timelord',released:true};
const gold=0xcdaa64,ivory=0xc1bba8,navy=0x252131,cyan=0xffdb8a;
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
  c+=vec3(.95,.60,.25)*(stars*1.8+ink*.44+emblem*.25+travelling*(seams+ink)*.65)*strength;
  if(shortLayer>.5)c=mix(c,vec3(.055,.10,.17),.16);
  if(gl_FrontFacing)c=mix(c,vec3(.055,.13,.20),.20);
  gl_FragColor=vec4(c,1.);
 }`});return new T.Mesh(g,m);
}
function particles(count=192){const g=new T.BufferGeometry(),p=[],seed=[];for(let i=0;i<count;i++){const f=Math.sin(i*127.1+13.2)*43758.5453;seed.push(f-Math.floor(f));p.push(0,0,0);}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('seed',new T.Float32BufferAttribute(seed,1));const m=new T.ShaderMaterial({uniforms:{time:{value:0},strength:{value:1},pixelRatio:{value:1}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float seed;uniform float time;uniform float strength;uniform float pixelRatio;varying float alpha;varying float hue;void main(){float t=fract(seed+time*.045);float a=seed*150.+time*.15;float r=.60+.50*seed;vec3 p=vec3(cos(a)*r,.1+t*2.8,sin(a)*r*.55+.2);vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(15.,(2.+3.*seed)*pixelRatio*3./max(1.,-v.z));alpha=sin(t*3.14159)*(.35+.65*seed)*strength;hue=seed;}`,fragmentShader:`varying float alpha;varying float hue;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);float cross=exp(-abs(p.x)*45.)*exp(-abs(p.y)*8.)+exp(-abs(p.y)*45.)*exp(-abs(p.x)*8.);float a=(exp(-d*d*60.)*.45+cross*.28)*alpha;gl_FragColor=vec4(mix(vec3(1.,.57,.22),vec3(1.,.91,.65),step(.8,hue)),a);}`});const mesh=new T.Points(g,m);mesh.frustumCulled=false;return mesh;}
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
 const core=new T.Group();core.position.set(0,1.28,-.31);core.name='celestial-hourglass-core';body.add(core);
 poly(core,[[-.13,.20],[.13,.20],[.045,0],[.13,-.20],[-.13,-.20],[-.045,0]],gold,0,0,0);
 poly(core,[[-.077,.14],[.077,.14],[0,.012]],cyan,0,0,-.026,1,0,glow);poly(core,[[-.077,-.14],[.077,-.14],[0,-.012]],cyan,0,0,-.026,1,0,glow);
 for(const y of[-.21,.21])add(core,box,ivory,0,y,-.025,.34,.045,.08);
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
 // Independent chronometric mask: ivory planes, inset amber eyes and an hourglass keel.
 const helm=new T.Group();helm.name='chronarch-chronometric-mask';body.add(helm);
 const shell=new T.BoxGeometry(.33,.34,.28);shapes.push(shell);add(helm,shell,0x393442,0,1.815,.015,1,1,1);
 const face=[[-.19,.10],[-.15,.20],[-.07,.24],[.07,.24],[.15,.20],[.19,.10],[.16,-.11],[.075,-.22],[0,-.25],[-.075,-.22],[-.16,-.11]];
 poly(helm,face,gold,0,1.81,-.145);poly(helm,face,ivory,0,1.81,-.17,.91);
 // A swept central brow and deep sockets replace the other skin's stacked eyebrows.
 poly(helm,[[-.18,.04],[-.11,.09],[0,.035],[.11,.09],[.18,.04],[.12,-.005],[0,-.025],[-.12,-.005]],0x38323d,0,1.84,-.20);
 for(const side of[-1,1]){
  poly(helm,[[-.067,.014],[.045,.033],[.067,.015],[.005,-.014],[-.05,-.011]].map(([x,y])=>[x*side*.88,y*.28]),cyan,side*.089,1.845,-.23,1,0,glow);
  poly(helm,[[-.045,.03],[.07,.08],[.10,-.055],[.035,-.145],[-.012,-.10]].map(([x,y])=>[x*side,y]),0xaca697,side*.086,1.768,-.21);
  poly(helm,[[-.007,.06],[.007,.06],[.01,-.07],[0,-.10],[-.01,-.07]],gold,side*.122,1.75,-.239);
  const temple=new T.Group();temple.position.set(side*.19,1.855,.005);temple.rotation.y=side*Math.PI/2;helm.add(temple);gear(temple,.078,10);
  // Broad clock-key crest: low and architectural, without the spatial helmet's horns.
  poly(helm,[[-.08,-.04],[-.09,.045],[.05,.08],[.09,.035],[.07,-.04]],gold,side*.105,2.03,.005,.9,side*-.12);
 }
 poly(helm,[[-.032,.13],[.032,.13],[.014,.025],[.037,-.11],[0,-.17],[-.037,-.11],[-.014,.025]],gold,0,1.786,-.25);
 poly(helm,[[-.014,.10],[.014,.10],[0,.033]],cyan,0,1.786,-.276,1,0,glow);
 poly(helm,[[-.013,-.08],[.013,-.08],[0,-.015]],cyan,0,1.786,-.276,1,0,glow);
 poly(helm,[[-.055,.03],[.055,.03],[.07,-.01],[0,-.045],[-.07,-.01]],0x5c5360,0,1.595,-.18);
 // Soft additive halos supplement geometry without a screen-wide post-processing pass.
 const glowData=new Uint8Array(64*64*4);for(let y=0;y<64;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4,r=Math.hypot((x-31.5)/31.5,(y-31.5)/31.5);glowData[i]=glowData[i+1]=glowData[i+2]=255;glowData[i+3]=Math.round(Math.exp(-r*r*7)*Math.max(0,1-r)*255);}const glowTex=new T.DataTexture(glowData,64,64,T.RGBAFormat);glowTex.needsUpdate=true;glowTex.magFilter=T.LinearFilter;glowTex.minFilter=T.LinearFilter;textures.add(glowTex);
 const glowMat=new T.SpriteMaterial({map:glowTex,color:cyan,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.7,toneMapped:false});materials.add(glowMat);const coreGlow=new T.Sprite(glowMat);coreGlow.position.set(0,0,-.11);coreGlow.scale.set(.72,.72,1);core.add(coreGlow);
 const auraMat=new T.SpriteMaterial({map:glowTex,color:0xe5a440,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.15,toneMapped:false});materials.add(auraMat);const aura=new T.Sprite(auraMat);aura.position.set(0,1.48,.56);aura.scale.set(3.2,3.8,1);body.add(aura);
 const mantle=cape();mantle.name='celestial-starwoven-mantle';body.add(mantle);owned.add(mantle.geometry);materials.add(mantle.material);
 const shortMantle=cape({short:true});shortMantle.name='celestial-shoulder-mantle';body.add(shortMantle);owned.add(shortMantle.geometry);materials.add(shortMantle.material);
 const backSeal=new T.Group();backSeal.position.set(0,1.13,.59);backSeal.name='celestial-mantle-seal';body.add(backSeal);add(backSeal,spark,gold,0,0,0,.40,.40,.7);add(backSeal,spark,navy,0,0,.025,.29,.29,.8);add(backSeal,spark,cyan,0,0,.05,.13,.13,.5,0,0,0,glow);
 for(const side of[-1,1]){const curve=new T.CatmullRomCurve3([new T.Vector3(side*.35,1.47,.51),new T.Vector3(side*.24,1.37,.56),new T.Vector3(0,1.32,.57)]);const chain=new T.TubeGeometry(curve,18,.006,4,false);shapes.push(chain);add(body,chain,gold,0,0,0);}
 const halo=new T.Group();halo.position.set(0,1.83,.39);halo.name='celestial-armillary';body.add(halo);
 function ring(parent,radius,width,color,arc=Math.PI*2,rx=0,ry=0,rz=0,mat=metal){const g=new T.TorusGeometry(radius,width,5,72,arc);shapes.push(g);add(parent,g,color,0,0,0,1,1,1,rx,ry,rz,mat);}
 // A stationary clock case with independent hands, escapements and broad pendulum blades.
 function gear(parent,r,teeth){ring(parent,r,.025,gold);ring(parent,r*.70,.012,ivory);for(let i=0;i<teeth;i++){const a=i*Math.PI*2/teeth;add(parent,box,gold,Math.sin(a)*r,Math.cos(a)*r,0,.075,.085,.07,0,0,-a);}for(let i=0;i<4;i++)add(parent,box,ivory,0,0,0,r*1.5,.025,.04,0,0,i*Math.PI/4);}
 ring(halo,.88,.035,gold);ring(halo,.93,.018,ivory);ring(halo,.80,.008,cyan,Math.PI*2,0,0,0,glow);
 const inner=new T.Group(),tilted=new T.Group();halo.add(inner,tilted);
 for(let i=0;i<60;i++){const a=i*Math.PI/30;add(halo,box,i%5?gold:ivory,Math.sin(a)*.85,Math.cos(a)*.85,-.035,i%5?.009:.022,i%5?.035:.09,.025,0,0,-a);}
 const shoulderClock=new T.Group();shoulderClock.position.set(0,.015,-.15);root.userData.arms[1].add(shoulderClock);gear(shoulderClock,.105,10);
 const hands=[];for(let i=0;i<2;i++){const hand=new T.Group();hand.position.z=-.055-i*.018;halo.add(hand);poly(hand,[[-.024,-.12],[-.025,.44+i*.20],[0,.54+i*.20],[.025,.44+i*.20],[.024,-.12]],i?cyan:gold,0,0,0,1,0,i?glow:metal);hands.push(hand);}
 add(halo,gem,gold,0,0,-.08,.14,.14,.1);
 const gears=[];for(let i=0;i<4;i++){const g=new T.Group(),a=i*Math.PI/2+Math.PI/4;g.position.set(Math.sin(a)*.79,Math.cos(a)*.79,.06);halo.add(g);gear(g,.19,12);gears.push(g);}
 const pendulums=[];for(const side of[-1,1])for(let i=0;i<3;i++){
  const shard=new T.Group();shard.position.set(side*(.57+i*.26),1.56-i*.10,.42+i*.07);shard.rotation.z=side*(.18+i*.18);shard.name='celestial-floating-plate';body.add(shard);moving.push({node:shard,type:'plate',side,index:i,base:shard.position.clone(),angle:shard.rotation.z});pendulums.push(shard);
  const p=[[-.16,.36],[.12,.30],[.16,-.25],[.09,-.53],[0,-.65],[-.12,-.43]];poly(shard,p,gold,0,0,0);poly(shard,p,ivory,0,0,-.045,.84);poly(shard,[[-.08,.22],[.06,.18],[.08,-.26],[0,-.46],[-.06,-.30]],navy,0,0,-.075);poly(shard,[[-.012,.19],[.012,.19],[.012,-.38],[0,-.47],[-.012,-.38]],cyan,0,0,-.10,1,0,glow);
  const bob=new T.Group();bob.position.set(0,-.43,-.10);shard.add(bob);gear(bob,.105,10);
 }
 // Inspection dial is drawn across the body, never carried in the palm.
 const inspection=new T.Group();inspection.name='chronarch-inspection';inspection.position.set(0,1.45,-.69);body.add(inspection);ring(inspection,.51,.012,gold);ring(inspection,.46,.005,cyan,Math.PI*2,0,0,0,glow);
 for(let i=0;i<24;i++){const a=i*Math.PI/12;add(inspection,box,cyan,Math.sin(a)*.49,Math.cos(a)*.49,0,.012,i%2?.04:.075,.012,0,0,-a,glow);}
 const inspectHand=new T.Group();inspectHand.name='chronarch-inspection-hand';inspection.add(inspectHand);poly(inspectHand,[[-.014,-.09],[-.018,.36],[0,.43],[.018,.36],[.014,-.09]],cyan,0,0,-.02,1,0,glow);
 const fragments=[];for(let i=0;i<12;i++){const f=new T.Group();f.name='chronarch-time-fragment';inspection.add(f);add(f,gem,i%2?gold:cyan,0,0,0,.045,.075,.025,0,0,0,i%2?metal:glow);fragments.push(f);}
 const dust=particles();dust.name='celestial-stardust';body.add(dust);owned.add(dust.geometry);materials.add(dust.material);
 for(const[parent,groups]of batches)for(const[mat,parts]of groups){const g=mergeParts(parts),mesh=new T.Mesh(g,mat);owned.add(g);parent.add(mesh);}shapes.forEach(g=>g.dispose());
 root.name=CELESTIAL_SKIN.id;root.userData.height=2.95;let disposed=false;
 function update(seconds,{motion='idle',effects='full',pixelRatio=1,inspect=-1}={}){if(disposed)return;const t=seconds;const walk=motion==='walk',attack=motion==='attack';body.position.y=Math.sin(t*(walk?7:1.6))*(walk?.018:.008);for(let i=0;i<2;i++){const sign=i?1:-1;root.userData.legs[i].rotation.x=walk?Math.sin(t*7+Math.PI*i)*.40:0;root.userData.knees[i].rotation.x=walk?Math.max(0,Math.sin(t*7+Math.PI*i))*.36:0;root.userData.arms[i].rotation.x=walk?-Math.sin(t*7+Math.PI*i)*.24:attack?Math.sin(t*3)*.45-.7:Math.sin(t*1.4+sign)*.035;}
  halo.rotation.z=Math.sin(t*.16)*.035;for(const item of moving){if(item.type==='ring')item.node.rotation.z=t*item.speed;else if(item.type==='orbit'){item.node.rotation.z=t*item.speed;item.node.rotation.y=Math.sin(t*.2)*.25;}else{item.node.position.y=item.base.y+Math.sin(t*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(t*.8+item.index)*.025;}}
  const active=inspect>=0&&inspect<5.6;
  const smooth=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  const sweep=active?smooth(0,.75,inspect)*(1-smooth(4.6,5.6,inspect)):0;
  const clockTime=active?(inspect<2?inspect:inspect<3?2:Math.max(0,2-(inspect-3)*1.25)):t;
  body.rotation.y=active?Math.sin(inspect*1.3)*sweep*.16:0;
  for(const arm of root.userData.arms)arm.rotation.z=0;
  if(active){const right=root.userData.arms[0];right.rotation.x=sweep*1.15;right.rotation.z=sweep*(-.65+smooth(.75,1.75,inspect)*1.25);}
  inspection.visible=active&&inspect>.35&&inspect<5.1;
  inspection.scale.setScalar(active?smooth(.35,.8,inspect)*(1-smooth(4.7,5.1,inspect)):0);
  inspectHand.rotation.z=-clockTime*3.2;
  for(let i=0;i<fragments.length;i++){const a=i*Math.PI/6+clockTime*.65,f=fragments[i];f.position.set(Math.sin(a)*.58,Math.cos(a)*.58,Math.sin(a*2)*.10);f.rotation.z=clockTime*(i%2?1:-1);}
  hands[0].rotation.z=-clockTime*.25;hands[1].rotation.z=-clockTime*1.2;
  gears.forEach((g,i)=>g.rotation.z=clockTime*(i%2?-.55:.55));
  for(const item of moving)if(item.type==='plate'){item.node.position.y=item.base.y+Math.sin(clockTime*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(clockTime*.8+item.index)*.025;}
  halo.rotation.z=0;
  core.rotation.z=Math.sin(t*.8)*.04;const strength=effects==='off'?0:effects==='reduced'?.38:1;dust.visible=effects!=='off';dust.geometry.setDrawRange(0,effects==='full'?192:effects==='reduced'?64:0);coreGlow.visible=effects!=='off';aura.visible=effects!=='off';glowMat.opacity=(.58+Math.sin(t*1.5)*.12)*strength;auraMat.opacity=.15*strength;dust.material.uniforms.time.value=clockTime;dust.material.uniforms.strength.value=strength;dust.material.uniforms.pixelRatio.value=Math.min(2,pixelRatio);mantle.material.uniforms.time.value=clockTime;mantle.material.uniforms.strength.value=strength;shortMantle.material.uniforms.time.value=clockTime;shortMantle.material.uniforms.strength.value=strength;halo.visible=effects!=='off';for(const item of moving)if(item.type==='plate')item.node.visible=effects!=='off';
 }
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();owned.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 return{model:root,update,dispose,definition:CELESTIAL_SKIN};
}
