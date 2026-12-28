import * as THREE from './assets/vendor/three.module.js';
import {OrbitControls} from './assets/vendor/OrbitControls.js';

function woodTexture(){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle='#b79b6a';x.fillRect(0,0,256,256);x.strokeStyle='#80624133';x.lineWidth=1;for(let i=0;i<45;i++){x.beginPath();const y=i*6;x.moveTo(0,y);x.bezierCurveTo(70,y+8*Math.sin(i),160,y-7*Math.cos(i),256,y+4);x.stroke();}const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;return texture;}
export function createToolView(stage){
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0xeee4cf,0);renderer.domElement.setAttribute('aria-label','可拖动旋转的器具三维结构示意');renderer.domElement.setAttribute('role','img');stage.querySelector('.tool-canvas').append(renderer.domElement);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-3,3,2.6,-2.6,.1,100);camera.position.set(5,3.1,7);camera.lookAt(0,0,0);
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.enablePan=false;controls.minZoom=.65;controls.maxZoom=2.2;controls.rotateSpeed=.65;controls.zoomSpeed=.65;controls.target.set(0,0,0);controls.saveState();
 scene.add(new THREE.HemisphereLight(0xfff6df,0x75654e,2.4));const light=new THREE.DirectionalLight(0xfff8e8,3);light.position.set(4,7,6);scene.add(light);const fill=new THREE.DirectionalLight(0xe4e0cc,1.25);fill.position.set(-5,2,-3);scene.add(fill);
 const grain=woodTexture(),materials={wood:new THREE.MeshStandardMaterial({map:grain,roughness:.86}),iron:new THREE.MeshStandardMaterial({color:0x72766d,roughness:.8,metalness:.22}),rope:new THREE.MeshStandardMaterial({color:0xa58b58,roughness:1}),paper:new THREE.MeshStandardMaterial({color:0xe9dcc0,roughness:1,side:THREE.DoubleSide}),bristle:new THREE.MeshStandardMaterial({color:0xc4ad79,roughness:1}),dark:new THREE.MeshStandardMaterial({color:0x544e3b,roughness:.9})};
 let model=null,parts=[],active=-1,queued=false,tool=null;
 const markers=[...stage.querySelectorAll('[data-model-part]')];
 function render(){queued=false;if(!stage.clientWidth||!stage.clientHeight)return;renderer.render(scene,camera);parts.forEach((p,i)=>{const center=new THREE.Box3().setFromObject(p).getCenter(new THREE.Vector3()).project(camera);const b=markers[i];if(b){b.style.left=`${Math.max(9,Math.min(91,(center.x+1)*50))}%`;b.style.top=`${Math.max(10,Math.min(84,(1-center.y)*50))}%`;}});}
 function requestRender(){if(!queued){queued=true;requestAnimationFrame(render);}}
 function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const a=w/h;camera.left=-2.6*a;camera.right=2.6*a;camera.top=2.6;camera.bottom=-2.6;camera.updateProjectionMatrix();requestRender();}
 const resize=new ResizeObserver(size);resize.observe(stage);controls.addEventListener('change',requestRender);
 function mesh(part,geo,mat,x=0,y=0,z=0,rotation){const m=new THREE.Mesh(geo,(materials[mat]||materials.wood).clone());m.position.set(x,y,z);if(rotation)m.rotation.set(...rotation);parts[part].add(m);return m;}
 const box=(p,w,h,d,x=0,y=0,z=0,mat='wood',rot)=>mesh(p,new THREE.BoxGeometry(w,h,d),mat,x,y,z,rot);
 const cyl=(p,rt,rb,h,x=0,y=0,z=0,mat='wood',rot)=>mesh(p,new THREE.CylinderGeometry(rt,rb,h,24),mat,x,y,z,rot);
 const ring=(p,r,t,x=0,y=0,z=0,mat='rope',rot)=>mesh(p,new THREE.TorusGeometry(r,t,10,64),mat,x,y,z,rot);
 function line(p,points,r=.035,mat='rope'){return mesh(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v))),Math.max(12,points.length*3),r,8,false),mat);}
 function plate(p,points,depth,x=0,y=0,z=0,mat='iron'){const s=new THREE.Shape();points.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));s.closePath();return mesh(p,new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.025,bevelThickness:.02}),mat,x,y,z-depth/2);}
 function clear(){if(!model)return;scene.remove(model);model.traverse(o=>{o.geometry?.dispose();if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])m.dispose();});model=null;}
 function build(item){
  clear();tool=item;active=-1;model=new THREE.Group();const body=new THREE.Group();model.add(body);parts=Array.from({length:3},()=>new THREE.Group());parts.forEach(p=>body.add(p));const k=item.kind;
  if(k==='tamper'){cyl(0,.1,.1,2.2,0,1.05,0,'wood',[0,0,Math.PI/2]);cyl(1,.13,.15,2,0,.15);box(2,1.65,.7,1.15,0,-1.1);}
  else if(k==='shovel'){cyl(0,.08,.095,2.5,0,.9);cyl(1,.13,.13,.35,0,-.37,0,'iron');plate(2,[[-.6,-.45],[.6,-.45],[.5,-1.15],[0,-1.45],[-.5,-1.15]],.06);}
  else if(k==='sieve'){ring(0,1.45,.10,0,0,0,'wood',[Math.PI/2,0,0]);ring(2,1.45,.08,0,-.25,0,'wood',[Math.PI/2,0,0]);for(let i=-6;i<=6;i++){const n=i*.2,len=Math.sqrt(1.35**2-n*n);line(1,[[-len,-.1,n],[len,-.1,n]],.013);line(1,[[n,-.1,-len],[n,-.1,len]],.013);}}
  else if(k==='hammer'){box(0,1.8,.7,.7,0,1);cyl(1,.095,.13,2.8,0,-.45);cyl(2,.18,.18,.38,0,.62,0,'iron');parts[0].children.forEach(m=>{m.material.dispose();m.material=materials.iron.clone();});}
  else if(k==='pointChisel'||k==='flatChisel'){
   cyl(0,.16,.16,.27,0,1.38,0,'iron');
   if(k==='pointChisel'){
    cyl(1,.115,.12,1.94,0,.29,0,'iron');
    cyl(2,.12,.012,.78,0,-1.06,0,'iron');
   }else{
    box(1,.24,1.94,.22,0,.29,0,'iron');
    plate(2,[[-.12,-.68],[.12,-.68],[.43,-1.5],[-.43,-1.5]],.10);
   }
  }
  else if(k==='chisel'||k==='knife'){cyl(0,.16,.13,1.45,0,.9);cyl(1,.07,.09,1.15,0,-.35,0,'iron');plate(2,k==='knife'?[[-.1,-.85],[.34,-.85],[.34,-1.38],[-.1,-1.6]]:[[-.17,-.85],[.17,-.85],[.17,-1.45],[-.17,-1.45]],.06);}
  else if(k==='square'){box(0,.2,2.9,.09,-.8,0);box(1,1.85,.2,.09,0,-1.35);box(2,.42,.42,.095,-.69,-1.23,0,'wood');for(let i=0;i<9;i++)box(0,.13,.012,.012,-.75,-1+i*.26,.054,'dark');}
  else if(k==='ruler'){box(0,3.4,.28,.10);for(let i=0;i<33;i++)box(1,.012,i%5===0?.16:.09,.014,-1.6+i*.1,.04,.06,'dark');box(2,.08,.28,.12,-1.65);}
  else if(k==='saw'){box(0,.17,2.6,.18,-1.1);box(0,.17,2.6,.18,1.1);box(0,2.2,.15,.15,0,.45);box(1,2.2,.30,.035,0,-1.05,0,'iron');for(let i=0;i<30;i++)plate(1,[[i*.07-1.05,-1.18],[i*.07-1.015,-1.28],[i*.07-.98,-1.18]],.035);cyl(2,.1,.1,.70,1.1,1.15);line(2,[[-1.1,1.05,0],[0,1.22,0],[1.1,1.05,0]],.022);}
  else if(k==='plane'){box(0,3,.3,1.05,0,-.35);box(0,3,.45,.16,0,0,.45);box(0,3,.45,.16,0,0,-.45);box(0,.5,.45,.8,-1.25);box(0,.5,.45,.8,1.25);box(1,.55,1,.08,.1,.55,0,'iron',[0,0,-.35]);cyl(2,.075,.075,2.3,0,.45,0,'wood',[0,0,Math.PI/2]);}
  else if(k==='ink'){box(0,1,.38,1,-.85,-.15);cyl(0,.4,.4,.05,-.85,.08,0,'dark');ring(0,.41,.065,-.85,.08,0,'wood',[Math.PI/2,0,0]);box(1,1.4,.25,.62,.4,-.2);cyl(1,.47,.47,.22,.45,.10,0,'wood',[Math.PI/2,0,0]);cyl(1,.16,.16,.3,.45,.10,.05,'dark',[Math.PI/2,0,0]);line(2,[[-1.3,-.15,0],[-1.8,-.15,0],[-2,-.65,0]],.02,'dark');}
  else if(k==='trowel'){cyl(0,.12,.12,1.1,0,.35,.55,'wood',[0,0,Math.PI/2]);box(1,.14,.3,.18,0,.08,.38,'iron');plate(2,[[-1.15,-.7],[0,1.25],[1.15,-.7]],.06,0,-.3,0);}
  else if(k==='mortarScoop'){
   cyl(0,.14,.16,1.28,0,1.03,.14);
   cyl(1,.105,.105,.42,0,.22,.14,'iron');
   plate(2,[[-.8,.06],[.8,.06],[.72,-1.03],[.56,-1.32],[-.56,-1.32],[-.72,-1.03]],.06);
   box(2,.09,1.05,.20,-.76,-.48,.10,'iron',[0,0,-.075]);
   box(2,.09,1.05,.20,.76,-.48,.10,'iron',[0,0,.075]);
  }
  else if(k==='puttyKnife'){cyl(0,.16,.13,1.5,0,.85);plate(1,[[-.14,.15],[.14,.15],[.45,-1.25],[-.45,-1.25]],.055);box(2,.9,.055,.055,0,-1.25,0,'iron');}
  else if(k==='scraper'){box(0,3.1,.28,.32,0,.5);plate(1,[[-1.55,.4],[1.55,.4],[1.55,-.65],[-1.55,-.65]],.065);box(2,3.1,.055,.065,0,-.65,0,'iron');}
  else if(k==='abrasive'){box(0,2.3,.18,1.1,0,.35,0,'iron');box(1,2.3,.6,1.1,0,-.02,0,'iron');box(2,2.3,.1,1.1,0,-.38,0,'dark');}
  else if(k==='rowBrush'){for(let i=0;i<6;i++)cyl(0,.055,.055,1.6,-.5+i*.2,.8);box(1,1.3,.18,.25,0,-.04);for(let i=0;i<24;i++)cyl(2,.026,.034,.82,-.6+i*.052,-.53,0,'bristle');}
  else if(k==='brush'){cyl(0,.13,.17,1.6,0,.9);box(1,1.5,.25,.35,0,0);for(let i=0;i<28;i++)cyl(2,.027,.04,.9,-.68+i*.05,-.55,0,'bristle');}
  else if(k==='pen'){cyl(0,.065,.08,2.6,0,.55);cyl(1,.09,.09,.22,0,-.84,0,'dark');cyl(2,.07,0,.7,0,-1.30,0,'dark');}
  else if(k==='pattern'){box(0,2.3,2.9,.018,0,0,0,'paper');const flower=[];for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,r=.66+.18*Math.sin(a*5);flower.push([Math.cos(a)*r,Math.sin(a)*r,.027]);}line(1,flower,.015,'dark');for(let i=0;i<30;i++){const a=i/30*Math.PI*2;cyl(2,.018,.018,.02,Math.cos(a)*.95,Math.sin(a)*.95,.035,'dark',[Math.PI/2,0,0]);}}
  else if(k==='pouch'){cyl(0,.22,.29,.3,0,.85,0,'paper');mesh(1,new THREE.SphereGeometry(.86,32,24),'paper',0,-.05);parts[1].scale.set(1,.88,1);cyl(2,.58,.63,.13,0,-.65,0,'bristle');line(0,[[-.22,.82,0],[-.55,1,0],[-.74,.81,0]],.025);}
  else {const loops=k==='rope'?5:3;for(let j=0;j<loops;j++){const points=[];for(let i=0;i<=80;i++){const a=i/80*Math.PI*2,r=.75+j*.10;points.push([Math.cos(a)*r,.025*j,Math.sin(a)*r*.72]);}line(j%2,points,k==='rope'?.055:.025);}line(2,[[1,.05,0],[1.3,.02,.2],[1.6,-.04,.6]],k==='rope'?.06:.025);if(k==='string'){cyl(0,.3,.3,.7,-1.1,.3,0,'wood');cyl(0,.4,.4,.08,-1.1,.68);cyl(0,.4,.4,.08,-1.1,-.08);}}
  scene.add(model);const bounds=new THREE.Box3().setFromObject(body),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());body.position.sub(center);model.scale.setScalar(3.5/Math.max(size.x,size.y,size.z));model.updateMatrixWorld(true);markers.forEach(b=>b.hidden=false);stage.classList.add('has-model');selectPart(0);controls.reset();sizeView();
 }
 function sizeView(){size();requestRender();}
 function selectPart(index){active=index;parts.forEach((p,i)=>p.traverse(o=>{if(o.material?.emissive)o.material.emissive.setHex(i===index?0x3d1405:0x000000);}));markers.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));requestRender();}
 function zoom(delta){camera.zoom=Math.max(.65,Math.min(2.2,camera.zoom+delta));camera.updateProjectionMatrix();requestRender();}
 stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();const spherical=new THREE.Spherical().setFromVector3(camera.position);if(e.key==='ArrowLeft')spherical.theta-=.16;if(e.key==='ArrowRight')spherical.theta+=.16;if(e.key==='ArrowUp')spherical.phi=Math.max(.15,spherical.phi-.13);if(e.key==='ArrowDown')spherical.phi=Math.min(Math.PI-.15,spherical.phi+.13);camera.position.setFromSpherical(spherical);camera.lookAt(0,0,0);controls.update();requestRender();}else if(e.key==='+'||e.key==='='){e.preventDefault();zoom(.15);}else if(e.key==='-'){e.preventDefault();zoom(-.15);}else if(e.key==='Home'){e.preventDefault();controls.reset();requestRender();}});
 return {setTool:build,selectPart,zoom,reset(){controls.reset();requestRender();},dispose(){resize.disconnect();controls.dispose();clear();grain.dispose();Object.values(materials).forEach(m=>m.dispose());renderer.dispose();}};
}
