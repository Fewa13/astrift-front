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
 const animatedDragonParts=[],dragonEyes=[];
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
  // A continuous gilded-and-enamel dragon illustration, clipped to the actual blade silhouette.
  const engraving=new T.Group();engraving.name='azure-coiling-dragon-engraving';parent.add(engraving);
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=1024;const ctx=canvas.getContext('2d');
  const X=x=>(x+.29)/.74*512,Y=y=>(-.07-y)/1.72*1024;
  ctx.save();ctx.beginPath();[[ -.095,-.12],[-.11,-1.26],[-.07,-1.51],[.09,-1.74],[.28,-1.52],[.31,-1.21],[.24,-.73],[.18,-.12]].forEach(([x,y],i)=>i?ctx.lineTo(X(x),Y(y)):ctx.moveTo(X(x),Y(y)));ctx.closePath();ctx.clip();
  const strokeDragon=(draw,width,color)=>{ctx.beginPath();draw();ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();};
  const spine=()=>{ctx.moveTo(X(.17),Y(-.43));ctx.bezierCurveTo(X(.02),Y(-.55),X(-.04),Y(-.62),X(-.035),Y(-.78));ctx.bezierCurveTo(X(-.03),Y(-.96),X(.22),Y(-.98),X(.205),Y(-1.12));ctx.bezierCurveTo(X(.19),Y(-1.28),X(-.08),Y(-1.29),X(-.055),Y(-1.43));ctx.bezierCurveTo(X(-.045),Y(-1.51),X(.005),Y(-1.56),X(.07),Y(-1.63));};
  strokeDragon(spine,88,'#4a3018');strokeDragon(spine,72,'#e5bd68');strokeDragon(spine,52,'#167eb2');strokeDragon(spine,25,'#82e9ff');
  // Gold filigree scales sit on the body centerline; the silhouette stays inside the blade.
  const scales=[[-.015,-.75],[.005,-.80],[.035,-.85],[.08,-.91],[.13,-.97],[.18,-1.03],[.20,-1.09],[.18,-1.14],[.13,-1.18],[.075,-1.21],[.02,-1.24],[-.025,-1.28],[-.045,-1.33],[-.045,-1.38],[-.03,-1.43]];
  for(let i=0;i<scales.length;i++){const [x,y]=scales[i],prev=scales[Math.max(0,i-1)],next=scales[Math.min(scales.length-1,i+1)],angle=Math.atan2(Y(next[1])-Y(prev[1]),X(next[0])-X(prev[0]));for(const lane of[-1,0,1]){ctx.save();ctx.translate(X(x)+Math.cos(angle+Math.PI/2)*lane*20,Y(y)+Math.sin(angle+Math.PI/2)*lane*20);ctx.rotate(angle);ctx.beginPath();ctx.moveTo(0,-9);ctx.quadraticCurveTo(7,-5,7,0);ctx.quadraticCurveTo(5,8,0,10);ctx.quadraticCurveTo(-5,8,-7,0);ctx.quadraticCurveTo(-7,-5,0,-9);ctx.closePath();const enamel=ctx.createLinearGradient(-12,-12,12,14);enamel.addColorStop(0,lane===0?'#fff0bd':'#c8f8ff');enamel.addColorStop(.48,lane===0?'#d8ad61':'#67d8f4');enamel.addColorStop(1,lane===0?'#a86635':'#1776a8');ctx.fillStyle=enamel;ctx.strokeStyle=lane===0?'#ffe5a1':'#d7fbff';ctx.lineWidth=1.7;ctx.shadowColor=lane===0?'#ffc967':'#78eaff';ctx.shadowBlur=6;ctx.fill();ctx.stroke();ctx.restore();}}
  // Four compact legs and three-point claws, tucked within the dao edge.
  for(const [x,y,dir] of [[-.025,-.83,1],[.12,-.98,-1],[.19,-1.11,-1],[.10,-1.25,1],[-.035,-1.38,1]]){strokeDragon(()=>{ctx.moveTo(X(x),Y(y));ctx.quadraticCurveTo(X(x+dir*.055),Y(y+.02),X(x+dir*.09),Y(y+.055));ctx.lineTo(X(x+dir*.073),Y(y+.022));ctx.moveTo(X(x+dir*.09),Y(y+.055));ctx.lineTo(X(x+dir*.115),Y(y+.03));ctx.moveTo(X(x+dir*.09),Y(y+.055));ctx.lineTo(X(x+dir*.11),Y(y+.075));},9,'#f0cf85');strokeDragon(()=>{ctx.moveTo(X(x),Y(y));ctx.quadraticCurveTo(X(x+dir*.055),Y(y+.02),X(x+dir*.09),Y(y+.055));},3,'#95eaff');}
  ctx.restore();
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;textures.add(texture);
  const geometry=new T.PlaneGeometry(.74,1.72,24,56);shapes.push(geometry);const mat=new T.ShaderMaterial({uniforms:{map:{value:texture},time:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform sampler2D map;uniform float time;varying vec2 vUv;void main(){vec2 uv=vUv;uv.x+=sin(uv.y*17.0-time*1.8)*0.006;vec4 c=texture2D(map,uv);gl_FragColor=c;}'});materials.add(mat);const image=new T.Mesh(geometry,mat);image.name='azure-dragon-artwork';image.position.set(.08,-.93,-.214);engraving.add(image);animatedDragonParts.push({material:mat});
  // A small sculpted head catches light above the moving enamel body.
  const face=new T.Group();face.name='azure-dragon-sculpted-head';face.position.set(.045,-.515,-.238);engraving.add(face);
  const orb=new T.SphereGeometry(1,20,14);shapes.push(orb);
  const eyeGlow=new T.MeshBasicMaterial({color:0x6beaff,toneMapped:false});materials.add(eyeGlow);dragonEyes.push(eyeGlow);const eyeLens=new T.Mesh(new T.SphereGeometry(1,16,12),eyeGlow);eyeLens.name='azure-reactive-eye';eyeLens.position.set(.043,.027,-.081);eyeLens.scale.set(.022,.018,.008);face.add(eyeLens);owned.add(eyeLens.geometry);
  add(face,orb,0x153b60,-.012,0,0,.096,.067,.026,0,0,0,metal);add(face,orb,0x328bb5,.025,.008,-.025,.072,.047,.018,0,0,-.16,glow);
  poly(face,[[-.005,-.01],[.045,.025],[.105,.028],[.155,.005],[.19,-.012],[.155,-.03],[.09,-.032],[.035,-.025]],0xe2bd72,0,0,-.036,.95,0,metal);
  poly(face,[[.005,-.018],[.055,-.035],[.12,-.039],[.17,-.025],[.145,-.045],[.075,-.05],[.025,-.04]],0x8bdcf0,0,0,-.043,.9,0,glow);
  poly(face,[[-.045,-.012],[-.015,-.045],[.035,-.05],[.065,-.025],[.025,-.006]],0x58a6ce,-.015,-.005,-.047,.78,0,glow);
  add(face,orb,0x0d2034,.157,.006,-.05,.008,.006,.004,0,0,0,metal);
  add(face,orb,0xf0ce83,.037,.027,-.047,.034,.025,.012,0,0,0,metal);add(face,orb,0x38d9fa,.042,.027,-.060,.023,.018,.008,0,0,0,glow);add(face,orb,0x102238,.048,.027,-.068,.007,.015,.005,0,0,0,metal);add(face,orb,0xffffff,.047,.034,-.074,.004,.004,.003,0,0,0,glow);
  function horn(points,color,radius){const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z))),geo=new T.TubeGeometry(path,24,radius,7,false);shapes.push(geo);add(face,geo,color,0,0,0,1,1,1,0,0,0,metal);}
  // Two full, swept-back dragon horns. Smooth unbranched curves avoid a deer-antler silhouette.
  horn([[-.045,.035,-.008],[-.085,.085,-.004],[-.15,.125,-.002],[-.22,.13,-.002]],0xefd08b,.014);
  horn([[.006,.045,-.006],[-.005,.105,-.004],[-.065,.155,-.002],[-.145,.17,-.002]],0xffe3a0,.011);
  horn([[-.045,.035,-.018],[-.085,.085,-.014],[-.15,.125,-.012],[-.22,.13,-.012]],0x8feaff,.0045);
  horn([[-.045,-.005,-.02],[-.092,-.026,-.018],[-.15,-.025,-.015],[-.19,-.004,-.012]],0xe7c77d,.005);horn([[-.04,-.025,-.018],[-.10,-.055,-.015],[-.16,-.07,-.013]],0x83e6fb,.004);
  for(let i=0;i<5;i++)poly(face,[[-.012,.012],[.012,.02],[.018,0],[0,-.012],[-.016,0]],i%2?0x9eeaff:0xffdfa0,-.038+i*.021,.058,-.055,.68,0,i%2?glow:metal);
  poly(face,[[-.07,.01],[-.03,.065],[.005,.09],[-.015,.045]],0x78cbe6,-.01,.01,-.034,.8,0,glow);poly(face,[[-.08,-.005],[-.045,.034],[-.015,.048],[-.04,.005]],0xc9a667,-.005,-.018,-.035,.8,0,metal);
 }
 const inner=new T.Group(),tilted=new T.Group();halo.add(inner,tilted);
 const backSword=new T.Group();backSword.name='azure-back-dao';backSword.position.set(-.33,1.69,.56);backSword.rotation.set(0,Math.PI,-.35);body.add(backSword);dragonDao(backSword);
 const sword=new T.Group();sword.name='azure-inspection-dao';body.add(sword);dragonDao(sword);
 for(const y of[.98,1.015])add(body,box,ivory,0,y,-.225,.40,.014,.018);add(body,gem,gold,.02,1.0,-.25,.09,.09,.03);add(body,gem,cyan,.02,1.0,-.27,.04,.055,.018,0,0,0,glow);
 const gripPoint=new T.Vector3(0,-.45,-.075);
 const dust=particles();dust.name='celestial-stardust';body.add(dust);owned.add(dust.geometry);materials.add(dust.material);
 for(const[parent,groups]of batches)for(const[mat,parts]of groups){const g=mergeParts(parts),mesh=new T.Mesh(g,mat);owned.add(g);parent.add(mesh);}shapes.forEach(g=>g.dispose());
 const slashEffects=[];
 function makeSlash(points,y){const group=new T.Group();group.position.set(0,y,-1.2);group.name='azure-blue-slash-'+(slashEffects.length+1);body.add(group);const curve=new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,0))),glowGeo=new T.TubeGeometry(curve,52,.20,12,false),geo=new T.TubeGeometry(curve,52,.13,12,false),coreGeo=new T.TubeGeometry(curve,52,.043,10,false);owned.add(glowGeo);owned.add(geo);owned.add(coreGeo);const glowMat=new T.MeshBasicMaterial({color:0x087fff,transparent:true,opacity:0,depthWrite:false,toneMapped:false}),material=new T.MeshBasicMaterial({color:0x36caff,transparent:true,opacity:0,depthWrite:false,toneMapped:false}),coreMat=new T.MeshBasicMaterial({color:0xe4fbff,transparent:true,opacity:0,depthWrite:false,toneMapped:false});materials.add(glowMat);materials.add(material);materials.add(coreMat);group.add(new T.Mesh(glowGeo,glowMat),new T.Mesh(geo,material),new T.Mesh(coreGeo,coreMat));group.visible=false;slashEffects.push({group,glowMat,material,coreMat});}
 makeSlash([[-.86,-.30],[-.48,-.03],[.02,.22],[.48,.43],[.82,.52]],2.02);makeSlash([[.86,-.25],[.43,-.02],[-.03,.22],[-.48,.42],[-.82,.50]],2.28);
 const dragonFlight=new T.Group();dragonFlight.name='azure-flight-dragon';body.add(dragonFlight);dragonFlight.visible=false;
 const flightPath=new T.CatmullRomCurve3([new T.Vector3(-.48,-.22,0),new T.Vector3(-.44,.12,.02),new T.Vector3(-.35,.36,.05),new T.Vector3(-.10,.42,.06),new T.Vector3(.18,.30,.03),new T.Vector3(.38,.05,-.01),new T.Vector3(.27,-.18,-.05),new T.Vector3(.02,-.31,-.04),new T.Vector3(.25,-.42,-.02),new T.Vector3(.47,-.28,0)],false,'catmullrom',.45);
 const flightGoldGeo=new T.TubeGeometry(flightPath,128,.052,12,false),flightBlueGeo=new T.TubeGeometry(flightPath,128,.066,12,false),flightCoreGeo=new T.TubeGeometry(flightPath,128,.032,8,false);owned.add(flightGoldGeo);owned.add(flightBlueGeo);owned.add(flightCoreGeo);const flightGoldMat=new T.MeshStandardMaterial({color:0xe8c274,metalness:.64,roughness:.27,emissive:0x6b3b08,emissiveIntensity:.8});const flightBlueMat=new T.MeshStandardMaterial({color:0x42c9f3,metalness:.4,roughness:.22,emissive:0x0876a8,emissiveIntensity:1.2});materials.add(flightGoldMat);materials.add(flightBlueMat);const flightCoreMat=new T.MeshBasicMaterial({color:0x9bf3ff,toneMapped:false});materials.add(flightCoreMat);dragonFlight.add(new T.Mesh(flightGoldGeo,flightGoldMat),new T.Mesh(flightBlueGeo,flightBlueMat),new T.Mesh(flightCoreGeo,flightCoreMat));
 const flyingHead=sword.getObjectByName('azure-dragon-sculpted-head').clone(true);flyingHead.position.set(.47,-.28,0);flyingHead.scale.setScalar(2.8);dragonFlight.add(flyingHead);
 const flightScales=[];for(let i=1;i<31;i++){const u=i/32,p=flightPath.getPoint(u),normal=new T.Vector3(p.x,p.y,0).normalize(),gemMesh=new T.Mesh(new T.OctahedronGeometry(.042,1),i%2?flightBlueMat:flightGoldMat);gemMesh.position.copy(p).addScaledVector(normal,.045);gemMesh.position.z+=.025;gemMesh.scale.set(1.15,1.45,.7);dragonFlight.add(gemMesh);flightScales.push(gemMesh);}
 const swordArtwork=sword.getObjectByName('azure-coiling-dragon-engraving'),backArtwork=backSword.getObjectByName('azure-coiling-dragon-engraving');
 root.name=CELESTIAL_SKIN.id;root.userData.height=2.95;let disposed=false;
 function update(seconds,{motion='idle',effects='full',pixelRatio=1,inspect=-1}={}){if(disposed)return;const t=seconds;const walk=motion==='walk',attack=motion==='attack';body.position.y=Math.sin(t*(walk?7:1.6))*(walk?.018:.008);for(let i=0;i<2;i++){const sign=i?1:-1;root.userData.legs[i].rotation.x=walk?Math.sin(t*7+Math.PI*i)*.40:0;root.userData.knees[i].rotation.x=walk?Math.max(0,Math.sin(t*7+Math.PI*i))*.36:0;root.userData.arms[i].rotation.x=walk?-Math.sin(t*7+Math.PI*i)*.24:attack?Math.sin(t*3)*.45-.7:Math.sin(t*1.4+sign)*.035;}
  halo.rotation.z=Math.sin(t*.16)*.035;for(const item of moving){if(item.type==='ring')item.node.rotation.z=t*item.speed;else if(item.type==='orbit'){item.node.rotation.z=t*item.speed;item.node.rotation.y=Math.sin(t*.2)*.25;}else{item.node.position.y=item.base.y+Math.sin(t*1.4+item.index*.85+item.side)*.035;item.node.rotation.z=item.angle+Math.sin(t*.8+item.index)*.025;}}
  const active=inspect>=0&&inspect<12.8;
  const smooth=(a,b,x)=>{const k=Math.max(0,Math.min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  const reach=active?smooth(0,.75,inspect):0,draw=active?smooth(.75,1.65,inspect):0,returning=active?smooth(11.05,11.85,inspect):0,settle=active?smooth(11.85,12.8,inspect):0;
  const hold=draw*(1-returning),slashOne=active?Math.sin(Math.PI*Math.max(0,Math.min(1,(inspect-4.65)/.55))):0,slashTwo=active?Math.sin(Math.PI*Math.max(0,Math.min(1,(inspect-5.35)/.55))):0,caress=active?smooth(5.95,6.4,inspect)*(1-smooth(6.85,7.35,inspect)):0;
  body.rotation.y=active?(-.18*reach+.34*draw)*(1-settle):0;
  for(let i=0;i<root.userData.arms.length;i++){const arm=root.userData.arms[i];arm.rotation.set(0,0,0);arm.position.x=i===0?-.33:.33;arm.position.y=1.41;arm.position.z=0;}
  const weaponArm=root.userData.arms[1],caressArm=root.userData.arms[0];
  if(active){weaponArm.position.x=.33+.25*hold;weaponArm.position.z=-.18*hold;weaponArm.rotation.x=(-2.0*reach*(1-draw)+1.0*hold)+(slashOne+slashTwo)*.2;weaponArm.rotation.z=0;caressArm.position.x=-.33+.58*caress;caressArm.position.y=1.41-.043*caress;caressArm.rotation.x=.88*caress;caressArm.rotation.z=.58*caress;caressArm.position.z=-.40*caress;}
  sword.visible=active&&inspect>.73&&inspect<11.9;backSword.visible=!sword.visible;
  body.updateMatrixWorld(true);
  const startGrip=body.worldToLocal(backSword.localToWorld(gripPoint.clone())),endGrip=body.worldToLocal(weaponArm.localToWorld(gripPoint.clone()));
  const u=hold,v=1-u,control1=new T.Vector3(-.70,1.9,.20),control2=new T.Vector3(.92,1.92,-.56),gripTarget=new T.Vector3(v*v*v*startGrip.x+3*v*v*u*control1.x+3*v*u*u*control2.x+u*u*u*endGrip.x,v*v*v*startGrip.y+3*v*v*u*control1.y+3*v*u*u*control2.y+u*u*u*endGrip.y,v*v*v*startGrip.z+3*v*v*u*control1.z+3*v*u*u*control2.z+u*u*u*endGrip.z);
  const swing=slashOne*.54-slashTwo*.58;sword.rotation.set(0,Math.PI*(1-hold),-.35*(1-hold)-Math.PI/2*hold+swing);const gripOffset=gripPoint.clone().applyEuler(sword.rotation);sword.position.copy(gripTarget.sub(gripOffset));sword.scale.setScalar(1);
  headRig.rotation.set(-.20*hold,-.22*hold,0);
  for(let i=0;i<slashEffects.length;i++){const effect=slashEffects[i],energy=i===0?slashOne:slashTwo;effect.group.visible=energy>.015;effect.group.scale.set(1,Math.max(.15,energy),1);effect.glowMat.opacity=energy*.34;effect.material.opacity=energy*.95;effect.coreMat.opacity=energy*.9;}
  const redEye=active?smooth(6.25,6.65,inspect)*(1-smooth(7.35,7.9,inspect)):0;for(const eye of dragonEyes)eye.color.setRGB(.42+.58*redEye,.88-.72*redEye,1-.78*redEye);
  const flightOut=active?smooth(7.2,8.05,inspect):0,flightReturn=active?smooth(10.9,11.75,inspect):0,flightVisible=flightOut>.005&&flightReturn<.995;dragonFlight.visible=flightVisible;swordArtwork.visible=!flightVisible;backArtwork.visible=!sword.visible;
  const bladePoint=body.worldToLocal(sword.localToWorld(new T.Vector3(.045,-.515,-.238))),orbitT=Math.max(0,Math.min(1,(inspect-8.05)/2.85)),orbitAngle=orbitT*Math.PI*5.2;
  const orbitPoint=new T.Vector3(Math.cos(orbitAngle)*.48,2.16+Math.sin(orbitAngle*2)*.12,Math.sin(orbitAngle)*.42);
  if(flightVisible){let position;if(flightOut<1)position=bladePoint.clone().lerp(orbitPoint,flightOut);else position=orbitPoint.clone();if(flightReturn>0){const returnPoint=body.worldToLocal(sword.localToWorld(new T.Vector3(.045,-.515,-.238)));position.lerp(returnPoint,flightReturn);}dragonFlight.position.copy(position);dragonFlight.rotation.set(Math.sin(orbitAngle)*.16, -orbitAngle*.45, Math.sin(orbitAngle*1.4)*.12);dragonFlight.scale.setScalar(flightReturn>.8?1-.78*smooth(.8,1,flightReturn):1);}
  inner.rotation.x=0;tilted.rotation.x=0;halo.rotation.z=Math.sin(t*.18)*.025;
  for(const item of animatedDragonParts)item.material.uniforms.time.value=t;
  core.rotation.z=Math.sin(t*.8)*.04;const strength=effects==='off'?0:effects==='reduced'?.38:1;dust.visible=effects!=='off';dust.geometry.setDrawRange(0,effects==='full'?192:effects==='reduced'?64:0);coreGlow.visible=effects!=='off';aura.visible=effects!=='off';glowMat.opacity=(.58+Math.sin(t*1.5)*.12)*strength;auraMat.opacity=.15*strength;dust.material.uniforms.time.value=t;dust.material.uniforms.strength.value=strength;dust.material.uniforms.pixelRatio.value=Math.min(2,pixelRatio);mantle.material.uniforms.time.value=t;mantle.material.uniforms.strength.value=strength;shortMantle.material.uniforms.time.value=t;shortMantle.material.uniforms.strength.value=strength;halo.visible=effects!=='off';for(const item of moving)if(item.type==='plate')item.node.visible=effects!=='off';
 }
 function dispose(){if(disposed)return;disposed=true;root.removeFromParent();owned.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());}
 return{model:root,update,dispose,definition:CELESTIAL_SKIN};
}
