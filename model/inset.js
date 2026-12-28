(()=>{
'use strict';
const src=document.currentScript;
const mount=src.dataset.craft;
const mode=src.dataset.mode;
const fig=document.getElementById('hall-view');
if(!fig||fig.shadowRoot)return;
const base=new URL('.',src.src);
const root=fig.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{font-family:var(--font);color:var(--ink)} *{box-sizing:border-box}
[hidden]{display:none!important}
button,select,input{color:inherit;font:inherit;accent-color:var(--red)}
button,select{cursor:pointer;background:transparent;border:0;padding:4px 0;white-space:nowrap;border-radius:0}
button:hover,select:hover,button[aria-pressed=true]{color:var(--red)}
button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--red);outline-offset:4px}
figure{margin:0;border-top:1px solid var(--line);padding:28px 0 0;font-size:16px;line-height:1.75}
.row,.bar,.tools,#parts,#crafts{display:flex;align-items:center;flex-wrap:wrap;gap:7px 21px}
.row,.bar{justify-content:space-between}
.row{padding-bottom:15px}
small{color:var(--red);font-size:14px;letter-spacing:.16em}
#crafts{gap:4px 19px}#crafts button{font-size:16px}
#crafts button[aria-pressed=true],#parts button[aria-pressed=true]{box-shadow:inset 0 -1px var(--red)}
#stage{position:relative;width:100%;height:clamp(310px,51vh,590px);background:radial-gradient(ellipse,#fffdf578,transparent 72%);isolation:isolate}
#stage img,canvas{width:100%;height:100%;object-fit:contain;position:absolute;inset:0}
canvas{cursor:grab}canvas:active{cursor:grabbing}#stage img{pointer-events:none}
#start{position:absolute;inset:0;margin:auto;width:100%;height:100%;display:flex;align-items:end;justify-content:center}
#start span,#pin{color:var(--paper);background:#4b503f;box-shadow:0 1px 4px #594f3233;padding:6px 17px;font-size:15px;letter-spacing:.07em}
#start:hover span,#pin:hover{background:var(--red)}
#pin{position:absolute;transform:translate(-50%,-110%);z-index:2}
#label{font-size:16px;color:var(--ink)}
#tips{font-size:13px;color:var(--muted);text-align:center;margin:12px auto}
.bar{padding:10px 0;border-block:1px solid var(--line);font-size:15px}
.tools{gap:6px 16px}
#range{width:clamp(90px,12vw,190px);margin:0}
#percent{min-width:3em;color:var(--muted)}
#split,#finish,#context,#reset{color:var(--red)}
#parts{margin:12px 0 5px;gap:5px 22px;font-size:15px}
#note{margin:10px 0 0;color:var(--muted);font-size:15px;line-height:2}
#story{margin:0;font-size:16px;line-height:2;max-width:64em}
#plus,#minus{font-size:21px;line-height:1.4;width:26px}
@media(max-width:700px){figure{padding-top:18px}.row,.bar{gap:10px}.tools{gap:4px 12px}#stage{height:clamp(240px,75vw,360px)}#parts,#crafts{gap:6px 16px}#tips{font-size:12px}#story{font-size:15px}#note{font-size:14px}#range{width:104px}}
#split{background:var(--red);color:#fff9e9;padding:5px 15px;letter-spacing:.07em}
#split:hover{background:#724232}
#crafts button[aria-pressed=true]{color:var(--red);font-weight:600}
#stage{background:radial-gradient(ellipse closest-side at 50% 86%,#8c673222,transparent 88%)}
.model-wide {border:0;padding:0}
.model-wide .row {justify-content:center;flex-direction:column;gap:clamp(12px,2vh,24px);padding-bottom:0}
.model-wide small {color:var(--muted);font-size:15px;letter-spacing:.16em;text-align:center}
.model-wide #crafts {
 width:100%;justify-content:center;gap:0 clamp(17px,2.75vw,42px);padding:0;
 border-block:1px solid #b7ab8d99;
}
.model-wide #crafts button {font-size:17px;line-height:1.6;padding:10px 0;letter-spacing:.05em}
.model-wide #crafts button[aria-pressed=true] {font-weight:400;box-shadow:inset 0 -2px var(--red)}
.model-wide #stage {
 height:clamp(310px,48vh,640px);
 height:clamp(310px,min(49svh,61vw),640px);
 margin:10px auto 0;
 background:radial-gradient(ellipse 32% 10% at 50% 87%,#79502e1c,transparent),
            radial-gradient(ellipse 48% 51% at 50% 48%,#fff8e77a,transparent);
}
.model-wide #tips {font-size:14px;margin:4px auto 16px;letter-spacing:.07em}
.model-wide .bar {justify-content:center;gap:12px clamp(20px,3vw,50px);padding:10px 0;border-color:#b7ab8d99}
.model-wide .tools {gap:6px 17px}
.model-wide #split {border:1px solid var(--red);padding:4px 16px;line-height:1.65;background:transparent;color:var(--red)}
.model-wide #split:hover {background:var(--red);color:var(--paper)}
.model-wide #range {width:clamp(130px,16vw,226px)}
.model-wide #percent {font:14px Georgia,serif;font-variant-numeric:tabular-nums}
.model-wide #label {font-size:15px}
.model-wide #parts {gap:3px clamp(12px,2vw,28px);justify-content:center;margin:13px 0 18px}
.model-wide #parts button {font-size:15px;line-height:1.7}
.model-wide #story,.model-wide #note {line-height:1.95;margin-inline:auto;text-wrap:pretty;max-width:44em}
.model-wide #story {font-size:17px}
.model-wide #note {font-size:15px;color:var(--muted);margin-top:8px}
.model-wide #parts[hidden]+#story {margin-top:23px}
@media(max-width:820px){
 .model-wide #crafts{gap:0 17px}
 .model-wide #crafts button {font-size:15px}
 .model-wide .bar{gap:8px 18px}
 .model-wide #stage{height:clamp(240px,min(46svh,61vw),500px)}
}
@media(max-width:650px){
 .model-wide #crafts {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0}
 .model-wide #crafts button:first-child {grid-row:span 2;align-self:center}
 .model-wide #crafts button {justify-self:center;font-size:15px;padding:6px 0;letter-spacing:0}
 .model-wide small {font-size:14px}
 .model-wide #stage{height:clamp(216px,63vw,355px)}
 .model-wide .bar{gap:6px 12px}
 .model-wide .tools {gap:4px 9px}
 .model-wide #range {width:clamp(72px,21vw,120px)}
 .model-wide #split {padding:5px 8px;letter-spacing:0}
 .model-wide #label,.model-wide #percent {display:none}
 .model-wide .tools:first-child:not(:has(button:not([hidden]))) {display:none}
 .model-wide #parts {gap:1px 16px;margin:10px 0}
 .model-wide #parts button {font-size:14px}
 .model-wide #tips {font-size:12px;letter-spacing:0;margin-bottom:12px}
 .model-wide #story {font-size:16px}
 .model-wide #note {font-size:14px}
}

</style>
<figure class="model-${mode}">
<div class="row"><small>清代 · 五间歇山前后廊</small><div id="crafts" role="group" aria-label="模型图层"></div></div>
<div id="stage"><img id="fallback" loading="${mode==='wide'?'eager':'lazy'}" alt=""><button id="start" type="button"><span>转动模型　↻</span></button><button id="pin" hidden></button></div>
<div id="tips" role="status"></div>
<div class="bar"><div class="tools"><span id="label"></span><button id="context" hidden>整殿定位</button><button id="finish" hidden></button></div>
<div class="tools" id="explode"><button id="split">分层拆解</button><input type="range" id="range" aria-label="整殿分层程度" min="0" max="100" value="0"><output id="percent">0%</output></div>
<div class="tools" id="camera" hidden><button id="minus" aria-label="缩小">−</button><button id="plus" aria-label="放大">＋</button><button id="reset">复位</button></div></div>
<figcaption><div id="parts" role="group" aria-label="单独查看构件"></div><p id="story"></p><p id="note" aria-live="polite"></p></figcaption>
</figure>`;
const $=s=>root.querySelector(s),stage=$('#stage'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const parts=$('#parts'),pin=$('#pin'),buttons={};
let id=mount,part='',ctx=false,plain=false,split=0,ready=false,flat=false,anim=0;
let renderer,camera,controls,scene,meshes=[],lit,wood,ghost,frame=0,loading=false;
const catalog={
 all:['合观','一座殿宇，八种手艺','先数正面的六根檐柱，相邻两柱之间就是一间。再转到侧面，看看上部的山花与下方的斜坡，读出歇山屋顶的形状。','拖动拆解滑杆，沿柱础、柱网、斗栱、梁椽到屋瓦观察承接关系。',''],
 tu:['土作','台明里面是什么？','外面看得见台基包砌，地面以下的基础却被遮住了。逐层摊铺、夯实的土体，给上面的石作和木架提供支承。','下方深浅相间的土层为教学补绘，层数与厚度不代表原建筑实测值。','夯土地基'],
 shi:['石作','一根柱脚下有几层？','顺着柱身往下看。圆形素平柱础承接木柱，下面还有方形柱顶石。前廊的踏跺则把庭院与台面接起来。','点选柱顶石，再看素平柱础，对照两者在同一柱位上的形状。','素平柱础 柱顶石 台明石作 踏跺 墙脚石'],
 da:['搭材作','谁把匠人送上檐口？','搭材匠用杉篙等材料搭起临时架子，给高处作业留出立足和运料的位置。屋瓦和彩画完工后，架子也就拆走了。','前檐的篙架与脚手板为施工情境示意，原模型中没有这组临时设施。','杉篙脚手架 脚手板'],
 mu:['木作','屋顶的重量传到哪里？','瓦下有望板和椽，椽架在桁上，桁与梁架、斗栱和柱相接。与这套承重骨架不同，隔扇主要用来分隔空间。','比较柱头、两柱之间和转角的斗栱，看看同一圈檐下为何出现三种做法。','柱网 额枋与穿插枋 柱头斗栱 补间斗栱 转角斗栱 斗栱层枋板 梁与桁 角梁 椽与连檐 望板与山花 雀替 门窗隔扇 格心'],
 wa:['瓦作','雨水怎样离开屋顶？','从正脊沿瓦垄往下看，雨水顺坡流到檐口，再从滴水处落下。屋脊收住两坡交接处，吻兽和走兽点缀脊端。','转到山面看墙体。按本馆分类，铺瓦、砌墙和台基上的铺砖都归入瓦作。','屋面瓦 屋脊 吻兽与走兽 山墙 台基砖作'],
 you:['油作','木柱为什么披上一层朱红？','木作先把柱和门窗做成形，油作再处理木面、做地仗、施油饰。地仗让底面平整，面层兼顾防护和色泽。','切换素木与设色，观察同一根柱子。这里用表面颜色示意，没有另造一套柱网。','柱网 门窗隔扇'],
 cai:['彩画作','抬头看，颜色落在哪儿？','从两柱之间的额枋看起，沿着雀替、斗栱一路找到檐下。彩画随构件分段布置，横向的枋和层层出挑的斗栱各有节奏。','青绿、朱红和金色按材质分区简化，展示设色部位，不复原具体纹样。','额枋与穿插枋 雀替 柱头斗栱 补间斗栱 转角斗栱 斗栱层枋板 梁与桁'],
 biao:['裱糊作','一扇窗，木与纸怎么配合？','看隔扇上部的格心。木棂分出小格，纸贴在棂格一侧，能透进柔和的光，也能挡风。裱糊作还涉及室内墙面和顶棚。','窗纸按格心位置补绘，棂格简化为示意。原模型没有可单独抽出的纸层。','窗纸 窗棂示意 门窗隔扇']
};
const levels={'夯土地基':-1,'台明石作':0,'台基砖作':0,'踏跺':0,'柱顶石':0,'墙脚石':0,'素平柱础':.35,'柱网':1,'山墙':1,'门窗隔扇':1,'格心':1,'窗纸':1,'窗棂示意':1,'杉篙脚手架':0,'脚手板':0,'额枋与穿插枋':1.5,'雀替':1.5,'斗栱层枋板':2,'柱头斗栱':2,'补间斗栱':2,'转角斗栱':2,'梁与桁':3,'角梁':4,'椽与连檐':4,'望板与山花':5,'屋面瓦':6,'屋脊':7,'吻兽与走兽':7};
function decode(bytes){
 const dv=new DataView(bytes),n=dv.getUint32(12,true),doc=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,n)));
 function array(id){const a=doc.accessors[id],v=doc.bufferViews[a.bufferView],T=({5126:Float32Array,5125:Uint32Array,5121:Uint8Array})[a.componentType];return new T(bytes,n+28+v.byteOffset,v.byteLength/T.BYTES_PER_ELEMENT)}
 return doc.nodes.map(o=>{const p=doc.meshes[o.mesh].primitives[0];return {name:o.name,extra:o.extras.illustration,v:array(p.attributes.POSITION),c:array(p.attributes.COLOR_0),t:array(p.indices)}})
}
function shown(o,id,part=''){
 if(part)return part===o.name;
 if(id==='all')return !o.extra;
 return catalog[id][4].split(' ').includes(o.name)
}
function offset(name,f){return (levels[name]||0)*1.94*f}
function pose(id){return id==='biao'?[.22,.08]:id==='cai'?[.48,-.18]:id==='wa'?[.65,.44]:id==='shi'?[.52,.51]:[.56,.29]}
const layerGroups=['素平柱础','柱网','柱头斗栱','梁与桁','椽与连檐','屋面瓦','吻兽与走兽'];
const trails={柱网:'沿正面数相邻的柱间，六根柱子划出了五间。木柱把上部重量传给柱础。',柱头斗栱:'位于柱头上方。把它与补间斗栱对照，观察它在柱网上的位置。',补间斗栱:'清式又称平身科，排布在相邻两柱之间的平板枋上。',转角斗栱:'清式又称角科，在屋角向不同方向出挑，承接翼角。',素平柱础:'这座模型里有二十四处素平柱础，分别位于二十四根柱脚下。',柱顶石:'柱顶石藏在柱础下方，合起来看时，大部分会被周围的铺地遮住。',望板与山花:'望板铺在椽上，承托屋面基层。山花板封护歇山上部的三角形山面。',吻兽与走兽:'正脊两端立着大吻，沿戗脊还能找到骑凤仙人、龙、凤、狮子、海马和天马。',格心:'位于隔扇上部。原模型用贴图表现细格，这里保留其所在的面。',窗纸:'淡色薄面是新增的窗纸示意，贴着隔扇格心的一侧。',雀替:'额枋下、靠近柱头的一对短木件。转到正面，看看它如何修饰梁柱的转折。'};
function btn(parent,text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;parent.append(b);return b}
const ids=mount==='all'?Object.keys(catalog):[mount,'all'];
for(const key of ids){
 buttons[key]=btn($('#crafts'),key==='all'?'整殿':catalog[key][0],()=>choose(key))
}
const descriptions={
 '夯土地基':'地面以下的夯土在成殿中不可见。这里用深浅相间的土层说明分层夯筑，层数与厚度为示意。',
 '杉篙脚手架':'前檐外侧的篙架为搭材作示意，工程完成后会拆除。',
 '脚手板':'脚手板搭在架上，为屋面和檐下作业提供立足处。',
 '墙脚石':'沿山墙底部观察，石料在这里与墙体相接。',
 '台明石作':'台明高出地面。点「整殿定位」，看石构件如何围在砖铺台面外缘。',
 '踏跺':'石阶接通地面和台明。转到正面，找一找它与入口的对应关系。',
 '门窗隔扇':'隔扇装在柱间，既分隔空间，又能通过开合改变通行方式。',
 '额枋与穿插枋':'顺着两根柱之间的横木观察，枋把柱子联系起来，表面又可施作彩画。',
 '梁与桁':'梁横跨柱间，桁沿屋面逐层排布。隔着上一层的椽，很难把它们看清。',
 '角梁':'顺着屋角斜向外挑的长木，观察翼角的构成。',
 '斗栱层枋板':'横向的枋板把相邻的斗栱联系起来。',
 '椽与连檐':'密排的椽顺着屋坡伸出，连檐沿着檐口横向收边。',
 '屋面瓦':'顺着一垄瓦从上往下看，雨水沿坡流向檐口。',
 '屋脊':'屋面交接处以脊收口。正脊在最高处，斜脊顺屋坡向下延伸。',
 '山墙':'两侧的墙体围合室内。墙脚的石料另归石作。',
 '台基砖作':'台明上有铺地砖，侧面也有砌砖。它们与周围石构件分作展示。',
 '窗棂示意':'依照隔扇格心的位置补绘木棂，说明窗纸依附在哪一面。'
};
function choose(key){
 id=key;part='';ctx=id!=='all';split=0;plain=false;cancelAnimationFrame(anim);
 for(const k of ids)buttons[k].setAttribute('aria-pressed',String(k===key));
 $('#story').textContent=catalog[key][2];
 parts.replaceChildren();
 for(const n of id==='all'?layerGroups:catalog[id][4].split(' ')){
  const b=btn(parts,n,()=>focus(n));b.dataset.part=n
 }
 update(true)
}
function focus(n){
 part=part===n?'':n;ctx=!part&&id!=='all';plain=false;cancelAnimationFrame(anim);update(true)
}
function update(reset=false){
 pin.hidden=true;
 const full=id==='all'&&!part;
 $('#label').textContent=part||catalog[id][0]+(id==='all'?' · 全貌':ctx&&ready?' · 所在部位':' · 分作图');
 $('#note').textContent=part?((trails[part]||descriptions[part]||'')+'　点「复位」回看。'):catalog[id][3];
 for(const b of parts.children)b.setAttribute('aria-pressed',String(b.dataset.part===part));
 parts.hidden=$('#camera').hidden=!ready;
 $('#fallback').src=new URL((split?'split':(!ready&&!flat?'all':id))+'.png',base).href;
 $('#fallback').alt=(split?'整殿拆解':catalog[id][0])+' · 五间歇山前后廊';
 $('#context').hidden=!ready||full;$('#context').textContent=ctx?(part?'只看此件':'只看本作'):'整殿定位';
 $('#finish').textContent=id==='biao'?(plain?'贴上窗纸':'揭开窗纸'):(plain?'恢复设色':'对照素木');
 $('#finish').hidden=!ready||!!part||!['you','cai','biao'].includes(id);
 $('#explode').hidden=!full;$('#range').hidden=$('#percent').hidden=!ready;
 syncSlider();if(!ready)return;
 for(const m of meshes){
  const o=m.userData,hit=shown(o,id,part);
  m.visible=hit||(ctx&&!o.extra&&!(id==='biao'&&o.name==='格心'));
  if(id==='biao'&&plain&&o.name==='窗纸')m.visible=false;
  m.material=!hit?ghost:plain&&id!=='biao'?wood:lit;
  m.renderOrder=hit?0:1
 }
 if(reset){
  const [a,e]=pose(id);camera.zoom=1;controls.target.set(0,0,0);camera.position.set(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(65);
  camera.lookAt(controls.target);controls.update()
 }
 layout()
}

function syncSlider(){
 $('#range').value=Math.round(split*100);$('#percent').textContent=$('#range').value+'%';
 $('#split').textContent=split>.01?'收拢归位':'分层拆解'
}
function layout(){
 syncSlider();if(!ready||!stage.clientWidth||!stage.clientHeight)return;
 const box=new THREE.Box3();
 for(const m of meshes){
  m.position.y=offset(m.name,split);
  m.position.z=m.name==='窗纸'?split*1.3:0;
  if(m.visible)box.union(m.geometry.boundingBox.clone().translate(m.position))
 }
 const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
 camera.position.add(center.clone().sub(controls.target));controls.target.copy(center);
 const x=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion),y=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);
 const span=v=>Math.abs(v.x)*size.x+Math.abs(v.y)*size.y+Math.abs(v.z)*size.z;
 const w=stage.clientWidth,h=stage.clientHeight,aspect=w/h;
 const half=Math.max(span(x)/aspect,span(y),1)*(id==='all'&&!part ? .485 + .035*split : .52);
 Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});
 camera.updateProjectionMatrix();controls.update();draw()
}
function draw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;renderer.render(scene,camera)})}
function zoom(f){if(!ready)return;camera.zoom=Math.max(.4,Math.min(14,camera.zoom*f));camera.updateProjectionMatrix();pin.hidden=true;draw()}
$('#minus').onclick=()=>zoom(.8);$('#plus').onclick=()=>zoom(1.25);
$('#reset').onclick=()=>choose(id);
$('#context').onclick=()=>{ctx=!ctx;update(true)};
$('#finish').onclick=()=>{plain=!plain;update()};

$('#range').oninput=e=>{
 cancelAnimationFrame(anim);if(id!=='all'||part){const v=e.target.value;choose('all');split=v/100}else split=e.target.value/100;
 pin.hidden=true;layout()
};
$('#split').onclick=()=>{
 cancelAnimationFrame(anim);if(id!=='all'||part)choose('all');
 const start=split,end=start>.01?0:1,time=performance.now();
 if(!ready||reduce){split=end;update();return}
 function tick(now){const t=Math.min(1,(now-time)/950);split=start+(end-start)*t*t*(3-2*t);layout();if(t<1)anim=requestAnimationFrame(tick)}
 anim=requestAnimationFrame(tick)
};
function init(bytes){
 const entries=decode(bytes);
 scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-16,16,12,-12,.01,220);
 const el=renderer.domElement;stage.append(el);
 el.setAttribute('aria-label','拖动旋转，按钮缩放，点按构件独览');
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(stage.clientWidth,stage.clientHeight,false);
 controls=new THREE.OrbitControls(camera,el);controls.minZoom=.4; 
 // Keep vertical wheel scrolling available to the original article.
 el.addEventListener('wheel',e=>{if(!e.ctrlKey) e.stopImmediatePropagation()},{capture:true,passive:true});
 controls.maxZoom=14;
 controls.addEventListener('change',()=>{pin.hidden=true;draw()});
 scene.add(new THREE.HemisphereLight(0xfff8e7,0xc9bba8,1.76));
 const sun=new THREE.DirectionalLight(0xfff4df,2.07);sun.position.set(-5,10,7);scene.add(sun);
 const rim=new THREE.DirectionalLight(0xe2f5ff,.78);rim.position.set(6,4,-6);scene.add(rim);
 const options={side:THREE.DoubleSide,flatShading:true};
 lit=new THREE.MeshStandardMaterial({...options,vertexColors:true,roughness:.86});
 wood=new THREE.MeshStandardMaterial({...options,color:0xb78452});
 ghost=new THREE.MeshBasicMaterial({color:0x687777,side:THREE.FrontSide,transparent:true,opacity:.115,depthWrite:true});
 for(let o of entries){
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(o.v,3));
  geo.setAttribute('color',new THREE.BufferAttribute(o.c,4,true));geo.setIndex(new THREE.BufferAttribute(o.t,1));geo.computeBoundingBox();
  const mesh=new THREE.Mesh(geo,lit);mesh.name=o.name;mesh.userData={name:o.name,extra:o.extra};scene.add(mesh);meshes.push(mesh)
 }
 let down,hitName='';
 el.addEventListener('pointerdown',e=>{down=e.isPrimary?[e.clientX,e.clientY]:null});
 el.addEventListener('pointerup',e=>{
  if(!down||e.button||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  const box=el.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
  const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(x/box.width*2-1,1-y/box.height*2),camera);
  const hit=ray.intersectObjects(meshes.filter(m=>m.visible&&m.material!==ghost),false)[0];
  if(!hit){pin.hidden=true;return}
  hitName=hit.object.name;
  pin.style.left=Math.max(88,Math.min(box.width-88,x))+'px';pin.style.top=Math.max(52,y)+'px';pin.hidden=false;pin.textContent=hitName+(part?' · 返回':' · 独览')+' ↗'
 });
 pin.onclick=()=>focus(hitName);
 new ResizeObserver(()=>{if(ready&&stage.clientWidth&&stage.clientHeight){renderer.setSize(stage.clientWidth,stage.clientHeight,false);layout()}}).observe(stage);
 ready=true;update(true);if(stage.clientWidth&&stage.clientHeight)renderer.render(scene,camera);$('#fallback').hidden=true;
 $('#tips').textContent='拖动旋转 · 用＋或－缩放 · 点按构件查看名称';
 el.addEventListener('webglcontextlost',()=>fallback('WebGL context lost'),{once:true})
}
function loadScript(file){
 return new Promise((resolve,reject)=>{
 const tag=document.createElement('script');tag.src=new URL(file,base).href;
 tag.onload=resolve;tag.onerror=()=>reject(new Error(file));document.head.append(tag)
 })
}
function fallback(error){
 console.warn('三维构件图',error);ready=false;loading=false;flat=true;
 renderer?.domElement?.remove();$('#fallback').hidden=false;$('#start').hidden=true;
 $('#tips').textContent='当前显示构件图，可切换整殿与分作。';choose(id)
}
async function loadModel(){
 if(loading||ready||flat)return;
 loading=true;$('#start').hidden=true;$('#tips').textContent='正在载入三维构件…';
 try{
  if(!window.THREE?.OrbitControls)await loadScript('engine.js');
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  await loadScript('hall.js');
  const bin=atob(window.hallData);window.hallData=null;const data=new Uint8Array(bin.length);for(let i=0;i<data.length;i++)data[i]=bin.charCodeAt(i);
  init(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  loading=false
 }catch(e){fallback(e)}
}
$('#start').onclick=loadModel;
$('#tips').textContent='点图转动模型';
choose(mount);
if(mode==='wide'||!('IntersectionObserver' in window)){loadModel()}else{
 const io=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){io.disconnect();loadModel()}
 },{rootMargin:'0px'});io.observe(fig)
}
})();
