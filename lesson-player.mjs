import * as T from './vendor/three.module.min.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {FitnessRig,MOTION_TYPES,V,motionPhase} from './fitness-rig.mjs?v=ot77';
import {refineCharacter} from './character-style.mjs?v=limbs4';

let stage=null,stagePromise=null,mode='video',playing=false,phase=0,lastTime=0,currentKey='',shownType='',contextLost=false;
const $l=id=>document.getElementById(id);
const escapeLesson=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function videoURL(v){return `https://www.youtube.com/watch?v=${v.id}${v.start?'&t='+v.start+'s':''}`;}
function paintVideo(ex){
  const v=lessonVideo(ex),box=$l('lessonVideo');if(!box)return;
  if(!v){box.innerHTML='<div class="lesson-empty"><b>Chưa có video được chọn cho thế này</b><p>Xem ảnh thật và cách chuẩn bị; không dùng clip của bài khác thay thế.</p><button onclick="fitLessonMode(\'setup\')">Xem ảnh & hướng dẫn</button></div>';return;}
  box.innerHTML=`<div class="lesson-video-poster"><span>VIDEO NGƯỜI THẬT</span><b>${escapeLesson(v.title)}</b><small>${escapeLesson(v.by)}${v.start?' · Đúng đoạn bài tập':''}</small><button id="lessonPlayVideo" type="button">▶ Mở trình phát</button></div><div class="lesson-source"><b>${escapeLesson(v.by)}</b><a href="${videoURL(v)}" target="_blank" rel="noopener">Mở trên YouTube ↗</a><p>${escapeLesson(v.note)}</p><small>Video của tác giả gốc. Nhấn mở mới kết nối trình phát YouTube; dùng link ngoài nếu không phát được trong app.</small></div>`;
  $l('lessonPlayVideo').onclick=()=>{
    const poster=box.querySelector('.lesson-video-poster'),frame=document.createElement('iframe');frame.title=v.title+' — '+v.by;frame.src=`https://www.youtube-nocookie.com/embed/${v.id}?playsinline=1&rel=0${v.start?'&start='+v.start:''}${v.end?'&end='+v.end:''}`;frame.allow='encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';frame.className='lesson-video-frame';poster.replaceWith(frame);
  };
}
function boardHandTargets(){
  const ex=getCurrentExercise(),info=BOARD_COLOR_INFO[appState.selectedBoardColor||ex.boardColor||'blue'],variant=info?.variants[appState.selectedVariantIndex||0]||info?.variants[0];
  if(!variant)return [V(.22,.13,.60),V(-.22,.13,.60)];
  const point=keys=>{const pts=keys.map(k=>BOARD_HOLES[k]),x=(pts[0].x+pts[1].x)/2,z=(pts[0].y+pts[1].y)/2;return V((x/1004-.5)*.80,.13,.60+(z/310-.5)*.25);};
  return [point(variant.rightHoles),point(variant.leftHoles)];
}
function cylinderBetween(mesh,a,b,radius){const delta=b.clone().sub(a);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(V(0,1,0),delta.clone().normalize());mesh.scale.set(radius,Math.max(.0001,delta.length()),radius);}

function dumbbell(heavy=false){
  const g=new T.Group();
  const plateMat=new T.MeshStandardMaterial({color:heavy?'#1e2328':'#28474b',roughness:.48});
  const redMat=new T.MeshStandardMaterial({color:'#c8322b',roughness:.42});
  const steel=new T.MeshStandardMaterial({color:'#9aa8a6',metalness:.55,roughness:.36});
  const len=heavy?.18:.13,r=heavy?.076:.052;
  const handle=new T.Mesh(new T.CylinderGeometry(.015,.015,len,14),steel);handle.rotation.z=Math.PI/2;g.add(handle);
  for(const x of [-len*.58,len*.58]){
    const w=new T.Mesh(new T.CylinderGeometry(r,r,heavy?.052:.036,16),plateMat);w.rotation.z=Math.PI/2;w.position.x=x;g.add(w);
    if(heavy){
      const trim=new T.Mesh(new T.CylinderGeometry(r+.002,r+.002,.012,16),redMat);trim.rotation.z=Math.PI/2;trim.position.x=x;g.add(trim);
      const lock=new T.Mesh(new T.CylinderGeometry(.025,.025,.018,12),redMat);lock.rotation.z=Math.PI/2;lock.position.x=x+(x>0?.036:-.036);g.add(lock);
    }
  }
  return g;
}

function barbell(){
  const g=new T.Group();
  const barMat=new T.MeshStandardMaterial({color:'#23292e',roughness:.55,metalness:.35});
  const plateMat=new T.MeshStandardMaterial({color:'#1d2226',roughness:.45});
  const redMat=new T.MeshStandardMaterial({color:'#c8322b',roughness:.4});
  const shaft=new T.Mesh(new T.CylinderGeometry(.016,.016,1.12,14),barMat);shaft.rotation.z=Math.PI/2;g.add(shaft);
  const sleeve=new T.Mesh(new T.CylinderGeometry(.024,.024,.34,14),redMat);sleeve.rotation.z=Math.PI/2;g.add(sleeve);
  for(const sign of [-1,1]){
    for(const [off,rad,thick] of [[.37,.098,.032],[.42,.088,.028],[.465,.076,.024]]){
      const p=new T.Mesh(new T.CylinderGeometry(rad,rad,thick,18),plateMat);p.rotation.z=Math.PI/2;p.position.x=sign*off;g.add(p);
    }
    const accent=new T.Mesh(new T.CylinderGeometry(.10,.10,.01,18),redMat);accent.rotation.z=Math.PI/2;accent.position.x=sign*.37;g.add(accent);
    const lock=new T.Mesh(new T.CylinderGeometry(.028,.028,.022,12),redMat);lock.rotation.z=Math.PI/2;lock.position.x=sign*.50;g.add(lock);
  }
  return g;
}

async function createStage(){
  if(stage)return stage;
  const wrap=$l('lesson3DViewport'),renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));renderer.setClearColor('#eef0e8');renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  wrap.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','Nhân vật 3D có bộ xương, kéo để đổi góc nhìn');renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();contextLost=true;$l('lesson3DStatus').textContent='Thiết bị đã tạm dừng 3D. Chọn Người thật để tiếp tục.';});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.01,40),controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.enabled=false;renderer.domElement.style.touchAction='pan-y';controls.minDistance=.45;controls.maxDistance=6;controls.maxPolarAngle=Math.PI*.84;
  scene.add(new T.HemisphereLight('#fff6e8','#84968c',2.1));const key=new T.DirectionalLight('#fff8ed',3.0);key.position.set(2.5,4.2,2);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-2;key.shadow.camera.right=2;key.shadow.camera.top=2;key.shadow.camera.bottom=-2;key.shadow.bias=-.0004;scene.add(key);const rim=new T.DirectionalLight('#d6e9e4',1.8);rim.position.set(-2,2,-2);scene.add(rim);
  const floor=new T.Mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial({color:'#eef0e8',roughness:1}));floor.rotation.x=-Math.PI/2;floor.position.y=-.012;floor.receiveShadow=true;scene.add(floor);
  const mat=new T.Mesh(new T.BoxGeometry(1.1,.025,2.1),new T.MeshStandardMaterial({color:'#ced9c8',roughness:.9}));mat.position.set(0,.008,.02);mat.receiveShadow=true;scene.add(mat);
  const board=new T.Group(),texture=await new T.TextureLoader().loadAsync('board-topdown.jpg');texture.colorSpace=T.SRGBColorSpace;const panel=new T.Mesh(new T.BoxGeometry(.80,.025,.25),new T.MeshStandardMaterial({color:'#243e43',roughness:.7}));board.add(panel);const top=new T.Mesh(new T.PlaneGeometry(.80,.25),new T.MeshStandardMaterial({map:texture,roughness:.8}));top.rotation.x=-Math.PI/2;top.position.y=.014;board.add(top);board.position.set(0,.045,.60);scene.add(board);
  const handles=[0,1].map(()=>{const h=new T.Mesh(new T.CylinderGeometry(.016,.016,.11,14),new T.MeshStandardMaterial({color:'#335559'}));h.rotation.z=Math.PI/2;scene.add(h);return h;});
  const bands=Array.from({length:26},()=>{const m=new T.Mesh(new T.CylinderGeometry(1,1,1,7),new T.MeshStandardMaterial({color:'#b83e33',roughness:.65}));scene.add(m);return m;});
  const weights=[dumbbell(false),dumbbell(false)];weights.forEach(m=>scene.add(m));
  const heavyWeights=[dumbbell(true),dumbbell(true)];heavyWeights.forEach(m=>scene.add(m));
  const bar=barbell();scene.add(bar);
  const gripper=new T.Group();for(const sign of [-1,1]){const m=new T.Mesh(new T.CylinderGeometry(.013,.013,.10,12),new T.MeshStandardMaterial({color:'#a73c32'}));m.position.x=sign*.023;gripper.add(m);}const spring=new T.Mesh(new T.TorusGeometry(.026,.005,8,20,Math.PI*1.6),new T.MeshStandardMaterial({color:'#59676b',metalness:.6,roughness:.3}));spring.position.y=.06;gripper.add(spring);scene.add(gripper);
  const loaded=await new GLTFLoader().loadAsync('character.glb');refineCharacter(loaded.scene);scene.add(loaded.scene);const rig=new FitnessRig(loaded.scene);
  stage={renderer,scene,camera,controls,rig,mat,board,handles,bands,weights,heavyWeights,bar,gripper};
  new ResizeObserver(()=>sizeStage()).observe(wrap);sizeStage();$l('lesson3DStatus').textContent='Chọn góc nhìn; bật kéo xoay nếu muốn tự chỉnh';return stage;
}
function sizeStage(){if(!stage)return;const r=$l('lesson3DViewport').getBoundingClientRect();if(r.width<1||r.height<1)return;stage.renderer.setSize(r.width,r.height,false);stage.camera.aspect=r.width/r.height;stage.camera.updateProjectionMatrix();setView($l('lessonCamera').querySelector('[aria-pressed="true"]')?.dataset.view||'auto');}
function setView(view='auto'){
  if(!stage)return;const ex=getCurrentExercise(),floor=['crunch','reverse_crunch','heel_touch','plank','glute_bridge','bb_glute_bridge','pushup','seated_row'].includes(ex.animType),target=floor?V(0,.28,0):V(0,.94,0);let eye=floor?V(2.8,1.65,1.4):V(2.7,1.65,3.1);
  if(view==='front')eye=floor?V(0,2.5,2.8):V(0,1.25,4.0);
  if(view==='side')eye=floor?V(3.2,1.1,.1):V(3.7,1.3,.1);
  if(view==='top'){eye=V(.001,3.4,.01);target.set(0,.1,0);}
  if(view==='hands'){target.copy(stage.rig.contacts.hands[0]||V(0,1,0));eye.copy(target).add(V(.65,.40,.60));}
  eye.sub(target).multiplyScalar(Math.max(1,1/stage.camera.aspect)).add(target);stage.camera.position.copy(eye);stage.controls.target.copy(target);stage.camera.up.set(0,1,0);stage.controls.update();
  $l('lessonCamera').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
}
function paintProps(ex,contacts){
  const s=stage,type=ex.animType;
  const isBand=['overhead_press','seated_row','bent_row','bicep_curl','squat','rdl'].includes(type);
  const isBarbell=type.startsWith('bb_');
  const isLightDB=['db_lateral','db_reverse_fly'].includes(type)||(type.startsWith('db_')&&personal.kitMode==='basic_kit');
  const isHeavyDB=type.startsWith('db_')&&!isLightDB;

  s.mat.visible=['crunch','reverse_crunch','heel_touch','plank','glute_bridge','bb_glute_bridge','pushup','seated_row'].includes(type);
  s.board.visible=type==='pushup';
  s.weights.forEach((m,i)=>{m.visible=isLightDB;m.position.copy(contacts.hands[i]);m.rotation.set(0,0,0);});
  s.heavyWeights.forEach((m,i)=>{
    if(!isHeavyDB){m.visible=false;return;}
    if(type==='db_row'){m.visible=i===1;m.position.copy(contacts.hands[1]);m.rotation.set(0,Math.PI/2,0);}
    else if(type==='db_tricep_ext'){m.visible=i===0;m.position.copy(contacts.hands[0]).add(contacts.hands[1]).multiplyScalar(.5);m.rotation.set(0,0,Math.PI/2);}
    else if(type==='db_hammer_curl'){m.visible=true;m.position.copy(contacts.hands[i]);m.rotation.set(0,Math.PI/2,0);}
    else{m.visible=true;m.position.copy(contacts.hands[i]);m.rotation.set(0,0,0);}
  });
  s.bar.visible=isBarbell;
  if(isBarbell){
    const mid=contacts.hands[0].clone().add(contacts.hands[1]).multiplyScalar(.5);
    if(type==='bb_glute_bridge'&&contacts.hip){mid.set(0,contacts.hip.y+.11,contacts.hip.z+.06);}
    s.bar.position.copy(mid);
    s.bar.rotation.set(0,0,0);
  }
  s.gripper.visible=type==='gripper_1';s.gripper.position.copy(contacts.hands[0]);
  const h=boardHandTargets();s.handles.forEach((m,i)=>{m.visible=type==='pushup';m.position.copy(h[i]);});
  s.bands.forEach(m=>m.visible=isBand);if(!isBand)return;
  const a=contacts.feet[0].clone(),b=contacts.feet[1].clone(),l=contacts.hands[0],r=contacts.hands[1];
  a.y=Math.max(.03,a.y);b.y=Math.max(.03,b.y);
  if(type==='seated_row'){a.z+=.04;b.z+=.04;a.y+=.03;b.y+=.03;}
  const slack=l.clone().add(r).multiplyScalar(.5);slack.y-=.055;
  const points=[l,a,b,r,slack,l],curve=new T.CatmullRomCurve3(points,false,'centripetal');let prev=curve.getPoint(0);
  s.bands.forEach((m,i)=>{const next=curve.getPoint((i+1)/s.bands.length);cylinderBetween(m,prev,next,.007);prev=next;});
}
function renderFrame(now){
  requestAnimationFrame(renderFrame);const dt=Math.min((now-lastTime)/1000,.08)||0;lastTime=now;
  if(!stage||mode!=='3d'||contextLost||document.visibilityState==='hidden'||!document.body.classList.contains('studio-playing'))return;
  const ex=getCurrentExercise();if(!MOTION_TYPES.includes(ex.animType))return;
  if(playing){phase=(phase+dt/($l('lessonSlow').checked?10:6))%1;$l('lessonPhase').value=String(Math.round(phase*100));}
  const t=motionPhase(phase,ex.animType),contacts=stage.rig.apply(ex.animType,t,{knee:appState.difficulty==='knee',boardHands:boardHandTargets()});paintProps(ex,contacts);stage.controls.update();stage.renderer.render(stage.scene,stage.camera);
  $l('lessonPhaseText').textContent=ex.animType==='plank'?'Giữ tĩnh':Math.round(phase*100)+'% chu kỳ';
}
async function chooseMode(next){
  const panel=$l('lessonPanel');if(!panel)return;mode=next;panel.dataset.mode=next;document.querySelector('.studio-stage').classList.toggle('lesson-setup',next==='setup');
  panel.querySelectorAll('.lesson-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===next)));
  if(next!=='video'){$l('lessonVideo').querySelector('iframe')?.remove();}
  else if(!$l('lessonVideo').querySelector('.lesson-video-poster'))paintVideo(getCurrentExercise());
  if(next==='3d'){
    const supported=MOTION_TYPES.includes(getCurrentExercise().animType);$l('lesson3DStage').hidden=!supported;$l('lesson3DUnavailable').hidden=supported;if(!supported)return;
    try{stagePromise||=createStage();await stagePromise;const ex=getCurrentExercise();stage.rig.apply(ex.animType,0,{knee:appState.difficulty==='knee',boardHands:boardHandTargets()});sizeStage();setView(ex.animType==='heel_touch'?'top':'auto');}
    catch(error){$l('lesson3DStatus').textContent='Không tải được 3D trên thiết bị này. Chuyển sang Người thật để tiếp tục.';console.error('3D lesson load:',error);}
  }
}
function refreshLesson(){
  if(!$l('lessonPanel'))return;const ex=getCurrentExercise(),key=ex.id+':'+appState.difficulty+':'+(personal.kitMode||'ot77');
  if(key===currentKey)return;currentKey=key;playing=false;phase=0;$l('lesson3DPlay').textContent='▶ Chạy động tác';$l('lessonPhase').value='0';paintVideo(ex);
  $l('lessonGripLegend').textContent=KIT_GRIPS[ex.animType]?'Vòng dây kín · Mỗi tay một nhánh · Điểm cầm theo sơ đồ':ex.animType.startsWith('bb_')?'Tạ đòn OT77 (lắp thanh nối) · Siết chặt khớp nối và 2 đầu khóa ren':ex.animType==='db_tricep_ext'?'1 quả tạ OT77 cầm bằng hai tay · Siết cực chặt khóa ren trước hiệp':ex.animType==='db_row'?'1 quả tạ OT77 tập từng bên · Tay còn lại tựa ghế/gối giữ lưng phẳng':ex.animType.startsWith('db_')?(personal.kitMode==='basic_kit'||['db_lateral','db_reverse_fly'].includes(ex.animType)?'Hai tạ riêng · Mỗi tay một tạ 2 kg':'Hai tạ tay OT77 · Siết chặt khóa ren cân hai bên'):ex.animType==='gripper_1'?'Minh họa đặt kìm thường; ảnh sản phẩm là đối chiếu cho dụng cụ của bạn':'Quan sát điểm tựa và biên độ, không cố bắt chước đúng tầm của nhân vật.';
  shownType=ex.animType;chooseMode(mode);
}
window.fitLessonMode=chooseMode;
const previousMount=mountTrainingUI;
mountTrainingUI=function(){
  previousMount();const player=document.querySelector('.studio-stage');player.classList.add('has-lesson');
  const panel=document.createElement('section');panel.id='lessonPanel';panel.className='lesson-panel';panel.dataset.mode='video';panel.innerHTML=`<div class="lesson-tabs" role="group" aria-label="Cách xem hướng dẫn"><button data-mode="video" aria-pressed="true">Người thật</button><button data-mode="3d" aria-pressed="false">Nhân vật 3D</button><button data-mode="setup" aria-pressed="false">Cách cầm & chuẩn bị</button></div><div id="lessonVideo"></div><div id="lesson3D"><div id="lesson3DStage"><div class="lesson-3d-top"><b>3D CÓ BỘ XƯƠNG</b><span id="lessonPhaseText">0% chu kỳ</span></div><div id="lesson3DViewport"></div><div id="lesson3DStatus" role="status">Đang tải mô hình…</div><div id="lessonCamera" aria-label="Góc nhìn 3D">${[['auto','45°'],['side','Ngang'],['front','Trước'],['top','Trên'],['hands','Cận tay']].map(([v,n])=>`<button data-view="${v}">${n}</button>`).join('')}</div><div class="lesson-3d-controls"><button id="lesson3DPlay">▶ Chạy động tác</button><label><input id="lessonSlow" type="checkbox" checked> Chậm</label><button id="lessonReset">Về đầu</button></div><label class="lesson-phase-label">Kéo để xem từng pha<input id="lessonPhase" type="range" min="0" max="100" value="0" aria-label="Pha chuyển động 3D"></label><p id="lessonGripLegend"></p><small class="lesson-3d-note">Chuyển động dựng bằng khớp, không phải motion capture hoặc đánh giá tư thế của bạn. Video người thật là nguồn đối chiếu.</small><a class="lesson-credit" href="https://quaternius.com/packs/universalbasecharacters.html" target="_blank" rel="noopener">Mô hình Quaternius · CC0</a></div><div id="lesson3DUnavailable" hidden><p>Chưa có chuyển động 3D được dựng cho thế này. Xem ảnh thật và cách cầm, không dùng động tác khác thay thế.</p><button onclick="fitLessonMode('setup')">Xem ảnh & cách cầm</button></div></div><div class="lesson-setup-intro">Xác định điểm tựa và cách nắm trước khi tập.</div>`;
  const heading=$l('simExerciseTitle').parentElement;heading.after(panel);
  panel.querySelectorAll('.lesson-tabs button').forEach(b=>b.onclick=()=>chooseMode(b.dataset.mode));$l('lessonCamera').querySelectorAll('button').forEach(b=>b.onclick=()=>setView(b.dataset.view));
  $l('lesson3DPlay').onclick=()=>{playing=!playing;$l('lesson3DPlay').textContent=playing?'Ⅱ Tạm dừng':'▶ Chạy động tác';};$l('lessonReset').onclick=()=>{phase=0;playing=false;$l('lessonPhase').value='0';$l('lesson3DPlay').textContent='▶ Chạy động tác';};$l('lessonPhase').oninput=e=>{phase=Number(e.target.value)/100;playing=false;$l('lesson3DPlay').textContent='▶ Chạy động tác';};
  const rotate=document.createElement('button');rotate.type='button';rotate.className='lesson-rotate-button';rotate.textContent='Bật kéo xoay 3D';rotate.onclick=()=>{if(!stage)return;stage.controls.enabled=!stage.controls.enabled;stage.renderer.domElement.style.touchAction=stage.controls.enabled?'none':'pan-y';rotate.textContent=stage.controls.enabled?'Khóa góc để cuộn trang':'Bật kéo xoay 3D';};$l('lesson3DStatus').after(rotate);
  refreshLesson();requestAnimationFrame(renderFrame);
};
const previousLoad=loadCurrentExerciseIntoSimulator;
loadCurrentExerciseIntoSimulator=function(){previousLoad();refreshLesson();};
const previousDifficulty=setDifficulty;
setDifficulty=function(...args){previousDifficulty(...args);refreshLesson();};
renderExerciseViewport=function(){};
