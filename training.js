/* Daily training state, recoverable timers, weight tracking, nutrition & personal settings. No account required. */
const PERSONAL_DEFAULTS = { startWeight:60, targetWeight:65, calories:2200, protein:100, waterMl:2200, profile:'ppl6', kitMode:'ot77', planRevision:11 };
let personal = {...PERSONAL_DEFAULTS};
let trainingReady = false, recoveredSession = null, timerDeadline = null, lastUndo = null, heldScreen = null;
let setHistory = {}, actualHistory = {}, weightHistory = {}, effortHistory = {}, variantHistory = {}, customMealsByDate = {};
const baseMorning = JSON.parse(JSON.stringify(MORNING_DAYS));
const baseEvening = JSON.parse(JSON.stringify(EVENING_DAYS));
const baseScheduleGetter=getActiveScheduleDays;
getActiveScheduleDays=function(){return appState.gripperLibrary?Array.from({length:7},()=>({shortName:'Thư viện',fullName:'Thư viện kìm',tag:'5 thế cầm tham khảo',focus:'Chọn bài để xem; bấm "Thoát thư viện kìm" để về lịch tuần.',exercises:GRIPPER_5_EXERCISES.map(e=>({...e,sets:2}))})):baseScheduleGetter();};
const baseSlotSetter=setTimeSlot;
setTimeSlot=function(slot){appState.gripperLibrary=false;baseSlotSetter(slot);};
function exitGripperLibrary(){
  if(!appState.gripperLibrary)return;
  appState.gripperLibrary=false;
  appState.selectedDayIndex=appState.realWeekdayIndex;
  appState.selectedExerciseIndex=0;
  stopTimerInterval();
  renderDaySelector();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();
  if(typeof studioOverview==='function')studioOverview();
  saveState();
}
openGripperExerciseInSimulator=function(poseIndex){
  appState.gripperLibrary=true;appState.selectedExerciseIndex=Math.max(0,Math.min(4,poseIndex-1));
  appState._openingGripperLibrary=true;
  switchMainTab('simulator');
  appState._openingGripperLibrary=false;
  renderDaySelector();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();
};
const $ = id => document.getElementById(id);
const escapeText = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function announce(message) { if($('appNotice')) $('appNotice').textContent=message; }
function sessionSnapshot() {
  return { date:appState.todayKey,slot:appState.timeSlot,day:appState.selectedDayIndex,exercise:appState.selectedExerciseIndex,exerciseId:getCurrentExercise()?.id,
    set:appState.currentSet,mode:appState.timerMode,left:appState.timerSecondsLeft,total:appState.timerTotalSeconds,
    running:appState.timerRunning,deadline:timerDeadline,library:!!appState.gripperLibrary };
}
saveState = function() {
  try {
    appState.completedByDate[appState.todayKey]={...appState.completedExercises};
    setHistory[appState.todayKey]={...appState.completedSetsMap};
    appState.waterByDate[appState.todayKey]=appState.waterGlasses;
    appState.mealsByDate[appState.todayKey]=MEAL_ITEMS.map(m=>({id:m.id,checked:m.checked}));
    appState.gripperLogByDate[appState.todayKey]={right:appState.gripperTodayRightReps,left:appState.gripperTodayLeftReps,res:appState.gripperResistance};
    const data={ schema:7, difficulty:appState.difficulty,soundEnabled:appState.soundEnabled,gripperResistance:appState.gripperResistance,
      completedByDate:appState.completedByDate,completedSetsByDate:setHistory,actualHistory,weightHistory,effortHistory,variantHistory,
      waterByDate:appState.waterByDate,mealsByDate:appState.mealsByDate,customMealsByDate,gripperLogByDate:appState.gripperLogByDate,
      weightLogs:appState.weightLogs,personal,session:trainingReady?sessionSnapshot():recoveredSession };
    localStorage.setItem(STORAGE_KEY,JSON.stringify(data)); updateHeaderStats();
  } catch(error) { announce('Không lưu được vào trình duyệt. Hãy xuất bản sao lưu để giữ dữ liệu.'); }
};
const originalLoad = loadState;
loadState = function() {
  appState.weightLogs=[];
  originalLoad();
  try {
    const raw=localStorage.getItem(STORAGE_KEY)||localStorage.getItem('fit_sim_clean_v3');
    const saved=raw?JSON.parse(raw):{};
    personal={...PERSONAL_DEFAULTS,...saved.personal};
    const planChanged=saved.personal?.planRevision!==11;
    if(planChanged){
      personal.profile=saved.personal?.profile==='basic'?'basic':'ppl6';
      personal.kitMode=saved.personal?.kitMode==='basic_kit'?'basic_kit':'ot77';
      personal.planRevision=11;
    }
    if(Array.isArray(saved.weightLogs))appState.weightLogs=saved.weightLogs;
    setHistory=saved.completedSetsByDate||{};
    actualHistory=saved.actualHistory||{};
    weightHistory=saved.weightHistory||{};
    effortHistory=saved.effortHistory||{};
    variantHistory=saved.variantHistory||{};
    customMealsByDate=saved.customMealsByDate||{};
    appState.completedSetsMap={...(setHistory[appState.todayKey]||{})};
    recoveredSession=!planChanged&&saved.session?.date===appState.todayKey?saved.session:null;
  } catch(error) { announce('Dữ liệu lưu chưa đọc được. Bạn có thể khôi phục từ bản sao lưu.'); }
  applyTrainingPlan();
  for(const day of [...MORNING_DAYS,...EVENING_DAYS]){
    for(const ex of day.exercises){
      if(appState.completedExercises[ex.id]&&Object.keys(appState.completedSetsMap).some(k=>k.startsWith(ex.id+'_'))){
        syncExerciseCompletion(ex);
      }
    }
  }
};
updateHeaderStats = function() {
  const dates=new Set(Object.entries(appState.completedByDate||{}).filter(([,v])=>Object.values(v||{}).some(Boolean)).map(([d])=>d));
  Object.entries(setHistory||{}).forEach(([d,s])=>{if(Object.values(s||{}).some(Boolean))dates.add(d);});
  Object.entries(appState.gripperLogByDate||{}).forEach(([d,g])=>{if(g.right>0||g.left>0)dates.add(d);});
  const cursor=new Date();cursor.setHours(12,0,0,0);
  const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  if(!dates.has(key(cursor)))cursor.setDate(cursor.getDate()-1);
  let streak=0;while(dates.has(key(cursor))){streak++;cursor.setDate(cursor.getDate()-1);}
  if($('headerStreakCount'))$('headerStreakCount').textContent=`${streak} ngày`;
};
function restExercise(id) {
  return {id,name:'Nghỉ phục hồi',equip:'Không cần dụng cụ',muscle:'Nghỉ ngơi',sets:0,reps:'Không có hiệp bắt buộc',durationSec:0,restSec:0,animType:'rest',boardColor:'none',
    formTip:'Hôm nay không có buổi tập bắt buộc. Có thể đi bộ nhẹ nếu thấy thoải mái.',mistakeTip:'Không cần tập bù hoặc đánh dấu hoàn thành ngày nghỉ.'};
}
function applyTrainingPlan() {
  const mornings=JSON.parse(JSON.stringify(baseMorning)),evenings=JSON.parse(JSON.stringify(baseEvening));
  mornings.forEach(day=>{
    day.exercises=day.exercises.filter(ex=>ex.boardColor!=='yellow');
    day.focus=day.focus.replace(' & Vạch Vàng','');
    day.exercises.forEach(ex=>{if(ex.animType==='pushup')ex.muscle='Ngực • Tay sau • Vai trước';});
  });
  mornings[6].exercises=[restExercise('rest_sunday')];
  const source=baseMorning.flatMap(d=>d.exercises);
  if(personal.profile==='ppl6'||personal.profile==='standard') {
    const make=(day,type,sets,extra={})=>({...source.find(ex=>ex.animType===type),id:`ppl6_${day}_${extra.boardColor||type}`,sets,restSec:type==='pushup'||type==='squat'||type==='lunge'?90:60,...extra});
    const push=i=>[
      make(i,'pushup',3,{boardColor:'blue',muscle:'Ngực • Tay sau',name:'Chống đẩy ngực • Vạch xanh dương',reps:'8–12 lần'}),
      make(i,'overhead_press',2,{name:'Đẩy vai với dây đỏ',equip:'Dây kháng lực đỏ • Giẫm giữa dây',muscle:'Vai • Tay sau',reps:'10–15 lần',animType:'overhead_press',boardColor:'none',durationSec:45,formTip:'Giẫm chắc giữa dây, hai tay giữ đầu dây ngang vai. Siết bụng, đẩy hai tay lên trên trong biên độ thoải mái rồi hạ chậm về vai. Chọn mức dây đủ nhẹ để không phải ngửa lưng.',mistakeTip:'Không ưỡn lưng lấy đà. Kiểm tra dây và giữ điểm giẫm chắc.'}),
      make(i,'pushup',2,{boardColor:'green',muscle:'Tay sau • Ngực',name:'Chống đẩy thiên tay sau • Vạch xanh lá',equip:'Bàn E-KING • T3–T9 & P3–P9',reps:'8–12 lần',formTip:'Đặt tay cầm theo vị trí xanh lá. Hạ người chậm, khuỷu tay đi gần sườn trong biên độ thoải mái.',mistakeTip:'Ngực và vai vẫn tham gia. Không ép khuỷu sát đến mức khó chịu.'}),
      make(i,'pull_apart',2,{name:'Mở vai sau nhẹ với dây đỏ',reps:'12–15 lần nhẹ',muscle:'Vai sau • Kiểm soát bả vai'})
    ];
    const pull=i=>[make(i,'seated_row',3),make(i,'bent_row',2,{name:'Gập hông kéo dây đỏ',equip:'Dây kháng lực đỏ • Giẫm dưới hai chân',muscle:'Lưng • Vai sau',reps:'10–15 lần',durationSec:45,animType:'bent_row',boardColor:'none',formTip:'Giẫm chắc giữa dây, gập hông và hơi chùng gối. Giữ lưng trung lập, kéo hai khuỷu tay về sau rồi duỗi tay có kiểm soát. Giữ góc thân ổn định.',mistakeTip:'Không giật lưng hoặc nhún vai. Dùng mức dây nhẹ hơn nếu không giữ được thân.'}),make(i,'bicep_curl',2),make(i,'pull_apart',2)];
    const legs=i=>[make(i,'squat',3),make(i,'lunge',2),make(i,'glute_bridge',3),make(i,'calf_raise',2),{...CORE_4_ABS[i===2?0:2],id:`ppl6_${i}_core`,sets:2}];
    mornings.forEach((d,i)=>{
      if(i===6){d.tag='Nghỉ phục hồi';d.focus='Ngày nghỉ sau 6 buổi chia nhóm.';d.exercises=[restExercise('rest_sunday')];return;}
      const group=i%3;d.tag=group===0?'Đẩy • Ngực, vai, tay sau':group===1?'Kéo • Lưng, vai sau, tay trước':'Chân, mông + Bụng';
      d.focus=`Đẩy – Kéo – Chân • Lượt ${i<3?'A':'B'}. Ghi số lần thực tế; giảm mức khó nếu tư thế không còn ổn định.`;
      d.exercises=group===0?push(i):group===1?pull(i):legs(i);
      if(i===3)d.exercises=[d.exercises[1],d.exercises[0],d.exercises[2],d.exercises[3]];
      if(i===5)d.exercises=[d.exercises[2],d.exercises[0],d.exercises[1],d.exercises[3],d.exercises[4]];
      d.exercises.forEach((ex,n)=>ex.name=`${n+1}. ${ex.name.replace(/^\d+\.\s*/, '')}`);
    });
  }
  if(personal.profile==='basic') {
    const types=['pushup','seated_row','squat','glute_bridge'];
    mornings.forEach((d,i)=>{
      if([0,2,4].includes(i)){
        d.tag='Toàn thân • 4 bài';d.focus='Lịch khởi đầu: 3 buổi mỗi tuần. Tập trong biên độ thoải mái, tăng dần khi đã quen.';
        d.exercises=types.map((type,n)=>({...source.find(ex=>ex.animType===type),id:`basic_${i}_${type}`,name:`${n+1}. ${type==='pushup'?'Chống đẩy trên bàn':type==='seated_row'?'Ngồi kéo dây':type==='squat'?'Squat với dây':'Nâng hông'}`,sets:2,restSec:75}));
      }else{d.tag='Nghỉ phục hồi';d.focus='Buổi tập kế tiếp đã nằm trong lịch. Không cần tập bù.';d.exercises=[restExercise(`rest_${i}`)];}
    });
  }
  evenings.forEach((d,i)=>{
    if([1,4].includes(i)){
      d.tag='Bổ trợ tùy chọn • 3 bài';d.focus='Có thể bỏ qua khi mệt. Chọn mức kìm bạn kiểm soát được, không suy ra từ cân nặng.';
      d.exercises=[{...CORE_4_ABS[i===1?0:3],sets:2},{...GRIPPER_5_EXERCISES[0],sets:2},{...GRIPPER_5_EXERCISES[1],sets:1}];
    }else {d.tag='Nghỉ • Không bắt buộc';d.focus='Tối nay không có bài tập bắt buộc.';d.exercises=[restExercise(`rest_evening_${i}`)];}
  });
  MORNING_DAYS.splice(0,7,...mornings);EVENING_DAYS.splice(0,7,...evenings);
}
function changeTrainingProfile(value) {
  stopTimerInterval();appState.gripperLibrary=false;personal.profile=value==='basic'?'basic':'ppl6';personal.planRevision=11;applyTrainingPlan();appState.selectedExerciseIndex=0;
  renderDaySelector();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();saveState();
  announce('Đã đổi lịch. Nhật ký cũ vẫn được giữ trong bản sao lưu.');
}
function changeKitMode(value) {
  stopTimerInterval();appState.gripperLibrary=false;personal.kitMode=value==='basic_kit'?'basic_kit':'ot77';personal.planRevision=11;applyTrainingPlan();appState.selectedExerciseIndex=0;
  renderDaySelector();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();saveState();
  announce(personal.kitMode==='ot77'?'Đã bật lịch tối ưu cho bộ Tạ đa năng OT77 20 kg.':'Đã chuyển sang lịch dụng cụ cơ bản (Bàn + Dây + Tạ 2 kg).');
}
function isWeightedExercise(ex){
  return !!(ex&&(ex.weighted||ex.animType?.startsWith('db_')||ex.animType?.startsWith('bb_')));
}
function getPreviousExerciseLog(ex){
  if(!ex)return null;
  const dates=Object.keys(actualHistory||{}).filter(d=>d<appState.todayKey).sort().reverse();
  const typeToken=`_${ex.animType}_`;
  for(const d of dates){
    const dayActs=actualHistory[d]||{};
    const dayWts=weightHistory[d]||{};
    const matchingKeys=Object.keys(dayActs).filter(k=>k.startsWith(ex.id+'_')||k.includes(typeToken));
    if(!matchingKeys.length)continue;
    matchingKeys.sort((a,b)=>Number(a.split('_').pop())-Number(b.split('_').pop()));
    const sets=matchingKeys.map(k=>({reps:dayActs[k],kg:dayWts[k]})).filter(s=>s.reps!==undefined);
    if(sets.length){
      const [,mm,dd]=d.split('-');
      return {date:`${dd}/${mm}`,sets};
    }
  }
  return null;
}
function syncExerciseCompletion(ex) {
  appState.completedExercises[ex.id]=ex.sets>0&&Array.from({length:ex.sets},(_,i)=>appState.completedSetsMap[`${ex.id}_${i+1}`]).every(Boolean);
}
function firstIncomplete(ex) {return Array.from({length:ex.sets},(_,i)=>i+1).find(s=>!appState.completedSetsMap[`${ex.id}_${s}`])||Math.max(1,ex.sets);}
function recordActual(set,value) {
  const n=Number(value);if(value!==''&&(!Number.isFinite(n)||n<0||n>999))return;
  const ex=getCurrentExercise();const day=actualHistory[appState.todayKey]??={};
  if(value==='')delete day[`${ex.id}_${set}`];else day[`${ex.id}_${set}`]=n;
  saveState();
}
function recordWeight(set,value) {
  const n=Number(value);if(value!==''&&(!Number.isFinite(n)||n<0||n>200))return;
  const ex=getCurrentExercise();const day=weightHistory[appState.todayKey]??={};
  if(value==='')delete day[`${ex.id}_${set}`];else day[`${ex.id}_${set}`]=Math.round(n*10)/10;
  saveState();
}
renderHevySetTable = function() {
  const ex=getCurrentExercise(),el=$('hevySetTableBody');if(!ex||!el)return;
  const header=el.previousElementSibling;
  const weighted=isWeightedExercise(ex);
  if(header&&header.classList.contains('set-heading')){
    header.innerHTML=weighted?'<span>HIỆP</span><span>TẠ (KG) × LẦN</span><span>MỤC TIÊU</span><span>XONG</span>':'<span>HIỆP</span><span>THỰC TẾ</span><span>MỤC TIÊU</span><span>XONG</span>';
  }
  if(!ex.sets){el.innerHTML='<p class="text-sm text-slate-500">Ngày nghỉ không có hiệp cần ghi.</p>';return;}
  const unit=/giữ|giây/i.test(ex.reps)?'giây':'lần';
  const prevLog=getPreviousExerciseLog(ex);
  el.innerHTML=Array.from({length:ex.sets},(_,i)=>{
    const s=i+1,key=`${ex.id}_${s}`,done=!!appState.completedSetsMap[key];
    const actual=actualHistory[appState.todayKey]?.[key]??'';
    const savedKg=weightHistory[appState.todayKey]?.[key];
    const prevSetKg=s>1?weightHistory[appState.todayKey]?.[`${ex.id}_${s-1}`]:undefined;
    const hintKg=prevLog?.sets[i]?.kg??prevLog?.sets[0]?.kg??ex.defaultKg??'';
    const kgVal=savedKg!==undefined?savedKg:'';
    const kgPlaceholder=prevSetKg!==undefined?prevSetKg:hintKg||'kg';
    if(weighted){
      return `<div class="set-row set-row-weighted ${done?'set-done':''}"><span>Hiệp ${s}</span><div class="set-weight-reps"><label><span class="sr-only">Mức tạ hiệp ${s} (kg)</span><input type="number" min="0" max="200" step="0.5" inputmode="decimal" value="${kgVal}" placeholder="${kgPlaceholder}" oninput="recordWeight(${s},this.value)"> <small>kg</small></label><span class="set-x">×</span><label><span class="sr-only">Số ${unit} hiệp ${s}</span><input type="number" min="0" max="999" inputmode="numeric" value="${actual}" placeholder="—" oninput="recordActual(${s},this.value)"> <small>${unit}</small></label></div><span class="set-target">${escapeText(ex.reps)}</span><button type="button" aria-label="${done?'Bỏ đánh dấu':'Hoàn thành'} hiệp ${s}" aria-pressed="${done}" onclick="toggleHevySet(${s})">${done?'✓':'Xong'}</button></div>`;
    }
    return `<div class="set-row ${done?'set-done':''}"><span>Hiệp ${s}</span><label><span class="sr-only">Kết quả hiệp ${s}, ${unit}</span><input type="number" min="0" max="999" inputmode="numeric" value="${actual}" placeholder="—" oninput="recordActual(${s},this.value)"> ${unit}</label><span class="set-target">${escapeText(ex.reps)}</span><button type="button" aria-label="${done?'Bỏ đánh dấu':'Hoàn thành'} hiệp ${s}" aria-pressed="${done}" onclick="toggleHevySet(${s})">${done?'✓':'Xong'}</button></div>`;
  }).join('');
};
toggleHevySet = function(s) {
  const ex=getCurrentExercise();if(!ex?.sets)return;
  const key=`${ex.id}_${s}`,was=!!appState.completedSetsMap[key];
  const prevActual=actualHistory[appState.todayKey]?.[key];
  const prevKg=weightHistory[appState.todayKey]?.[key];
  lastUndo={id:ex.id,set:s,was,prevActual,prevKg};
  appState.completedSetsMap[key]=!was;
  if(!was&&isWeightedExercise(ex)&&prevKg===undefined){
    const fallbackKg=(s>1?weightHistory[appState.todayKey]?.[`${ex.id}_${s-1}`]:undefined)??ex.defaultKg;
    if(fallbackKg!==undefined)(weightHistory[appState.todayKey]??={})[key]=fallbackKg;
  }
  syncExerciseCompletion(ex);
  if(was){stopTimerInterval();appState.timerMode='work';appState.currentSet=s;appState.timerSecondsLeft=ex.durationSec;}
  else if(!appState.completedExercises[ex.id]){appState.currentSet=firstIncomplete(ex);startRestCountdown(ex.restSec||60);}
  else {stopTimerInterval();appState.timerMode='work';announce('Đã xong bài. Ghi cảm nhận rồi chuyển bài tiếp theo.');}
  renderHevySetTable();renderDaySelector();renderExercisePlaylist();updateTimerUI();saveState();updateSessionSummary();
};
toggleExerciseDone = function(id,event) {
  event?.stopPropagation();const ex=getActiveScheduleDays()[appState.selectedDayIndex].exercises.find(e=>e.id===id);if(!ex?.sets)return;
  const next=!appState.completedExercises[id];for(let s=1;s<=ex.sets;s++)appState.completedSetsMap[`${id}_${s}`]=next;
  syncExerciseCompletion(ex);saveState();renderDaySelector();renderExercisePlaylist();renderHevySetTable();updateSessionSummary();
};
function undoLastSet() {
  const ex=getCurrentExercise();if(!lastUndo||lastUndo.id!==ex.id){announce('Chưa có hiệp vừa đánh dấu để hoàn tác.');return;}
  const key=`${ex.id}_${lastUndo.set}`;
  stopTimerInterval();
  appState.completedSetsMap[key]=lastUndo.was;
  if(lastUndo.prevActual===undefined){if(actualHistory[appState.todayKey])delete actualHistory[appState.todayKey][key];}
  else{(actualHistory[appState.todayKey]??={})[key]=lastUndo.prevActual;}
  if(lastUndo.prevKg===undefined){if(weightHistory[appState.todayKey])delete weightHistory[appState.todayKey][key];}
  else{(weightHistory[appState.todayKey]??={})[key]=lastUndo.prevKg;}
  syncExerciseCompletion(ex);
  const undoneSet=lastUndo.set;
  appState.currentSet=firstIncomplete(ex);appState.timerMode='work';appState.timerSecondsLeft=ex.durationSec;lastUndo=null;
  renderHevySetTable();renderDaySelector();renderExercisePlaylist();updateTimerUI();updateSessionSummary();saveState();
  announce(`Đã hoàn tác Hiệp ${undoneSet}.`);
}
const originalLoadExercise=loadCurrentExerciseIntoSimulator;
loadCurrentExerciseIntoSimulator = function() {
  originalLoadExercise();const ex=getCurrentExercise();appState.currentSet=firstIncomplete(ex);lastUndo=null;appState.poseMode='motion';appState.animPaused=false;
  if($('pauseAnimBtn'))$('pauseAnimBtn').textContent='Tạm dừng';updatePoseButtons();
  if($('effortInput'))$('effortInput').value=effortHistory[appState.todayKey]?.[ex.id]||'';
  if($('simExerciseTitle'))$('simExerciseTitle').textContent=ex.name;
  if($('diffKneeBtn'))$('diffKneeBtn').parentElement.parentElement.style.display=ex.animType==='pushup'?'':'none';
  updateTimerUI();updateSessionSummary();if(trainingReady)saveState();
};
stopTimerInterval = function() {
  if(timerIntervalId)clearInterval(timerIntervalId);timerIntervalId=null;
  if(appState.timerRunning&&timerDeadline)appState.timerSecondsLeft=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
  appState.timerRunning=false;timerDeadline=null;releaseScreen();
};
async function holdScreen(){try{if(document.visibilityState==='visible'&&navigator.wakeLock)heldScreen=await navigator.wakeLock.request('screen');}catch(error){}}
function releaseScreen(){if(heldScreen){heldScreen.release().catch(()=>{});heldScreen=null;}}
function startAccurateTimer() {
  if(timerIntervalId)clearInterval(timerIntervalId);
  appState.timerRunning=true;timerDeadline=Date.now()+appState.timerSecondsLeft*1000;holdScreen();saveState();
  timerIntervalId=setInterval(timerTick,200);updateTimerUI();
}
function timerTick() {
  if(getTodayDateKey()!==appState.todayKey){rolloverDate();return;}
  appState.timerSecondsLeft=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
  if(appState.timerSecondsLeft===0){
    const resting=appState.timerMode==='rest';stopTimerInterval();playBeep(880,.2);
    if(resting){appState.timerMode='work';appState.timerSecondsLeft=getCurrentExercise().durationSec;appState.timerTotalSeconds=appState.timerSecondsLeft;announce('Hết giờ nghỉ. Sẵn sàng cho hiệp tiếp theo.');}
    else announce('Hết giờ gợi ý. Nhập số lần thực tế và bấm Xong hiệp khi bạn đã tập xong.');
    saveState();
  }
  updateTimerUI();
}
startRestCountdown = function(seconds=60) {
  stopTimerInterval();appState.timerMode='rest';appState.timerSecondsLeft=seconds;appState.timerTotalSeconds=seconds;startAccurateTimer();
};
startOrPauseTimer = function() {
  if(!getCurrentExercise()?.sets)return;
  if(appState.timerRunning){stopTimerInterval();saveState();updateTimerUI();return;}
  if(appState.timerSecondsLeft<=0)appState.timerSecondsLeft=getCurrentExercise().durationSec;
  startAccurateTimer();
};
adjustTimerSeconds = function(delta) {
  if(appState.timerRunning&&timerDeadline)appState.timerSecondsLeft=Math.max(0,Math.ceil((timerDeadline-Date.now())/1000));
  appState.timerSecondsLeft=Math.max(5,appState.timerSecondsLeft+delta);appState.timerTotalSeconds=Math.max(appState.timerTotalSeconds,appState.timerSecondsLeft);
  if(appState.timerRunning)timerDeadline=Date.now()+appState.timerSecondsLeft*1000;
  saveState();updateTimerUI();
};
completeCurrentSet = function() {
  const ex=getCurrentExercise();if(!ex?.sets||appState.timerMode==='rest')return;
  if(appState.completedSetsMap[`${ex.id}_${appState.currentSet}`])return;
  toggleHevySet(appState.currentSet);
};
const originalTimerUI=updateTimerUI;
updateTimerUI = function() {
  originalTimerUI();const ex=getCurrentExercise(),rest=appState.timerMode==='rest',done=!!appState.completedExercises[ex?.id];
  if($('completeSetBtn'))$('completeSetBtn').disabled=rest||!ex?.sets||done;
  if($('startSetBtn')){
    $('startSetBtn').disabled=!ex?.sets||done;
    $('startSetBtn').textContent=appState.timerRunning?'Tạm dừng':rest?'Tiếp tục nghỉ':'Bắt đầu hiệp';
  }
  if($('skipRestBtn'))$('skipRestBtn').hidden=!rest;
  if(!ex?.sets&&$('timerPhaseTitle'))$('timerPhaseTitle').textContent='NGÀY PHỤC HỒI';
  else if(done&&$('timerPhaseTitle'))$('timerPhaseTitle').textContent='ĐÃ HOÀN THÀNH BÀI';
};
function skipRest(){if(appState.timerMode!=='rest')return;stopTimerInterval();appState.timerMode='work';appState.timerSecondsLeft=getCurrentExercise().durationSec;appState.timerTotalSeconds=appState.timerSecondsLeft;updateTimerUI();saveState();}
function rolloverDate() {
  stopTimerInterval();saveState();appState.todayKey=getTodayDateKey();appState.realWeekdayIndex=getRealWeekdayIndex();appState.selectedDayIndex=appState.realWeekdayIndex;appState.selectedExerciseIndex=0;
  appState.completedExercises={};appState.completedSetsMap={};appState.waterGlasses=0;appState.gripperTodayRightReps=0;appState.gripperTodayLeftReps=0;MEAL_ITEMS.forEach(m=>m.checked=false);
  if(gripperMetroIntervalId)clearInterval(gripperMetroIntervalId);gripperMetroIntervalId=null;appState.gripperMetroRunning=false;
  if($('liveDateBadge'))$('liveDateBadge').textContent=formatVietnameseToday();
  renderDaySelector();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();renderNutrition();renderGripperStudio();saveState();announce('Đã sang ngày mới. Nhật ký hôm qua được giữ lại.');
}
toggleGripperMetronome = function() {
  if(gripperMetroIntervalId){clearInterval(gripperMetroIntervalId);gripperMetroIntervalId=null;appState.gripperMetroRunning=false;}
  else {appState.gripperMetroRunning=true;playBeep(650,.06);gripperMetroIntervalId=setInterval(()=>playBeep(650,.06),2000);}
  renderGripperStudio();if($('gripperMetroBtn'))$('gripperMetroBtn').textContent=appState.gripperMetroRunning?'Dừng nhịp hướng dẫn':'Bật nhịp hướng dẫn (không tự ghi lần bóp)';
};
const originalResistance=setGripperResistance;
setGripperResistance=function(val,rerender=true){if(!rerender)return;originalResistance(val,rerender);};
function recordEffort(value){const ex=getCurrentExercise();(effortHistory[appState.todayKey]??={})[ex.id]=value;saveState();}
function nextExercise(){const d=getActiveScheduleDays()[appState.selectedDayIndex];if(appState.selectedExerciseIndex<d.exercises.length-1)selectExercise(appState.selectedExerciseIndex+1);else announce('Đây là bài cuối. Xem tổng kết buổi tập bên dưới.');}
function updateSessionSummary(){
  const day=getActiveScheduleDays()[appState.selectedDayIndex];if(!day)return;
  const exercises=day.exercises.filter(e=>e.sets>0),total=exercises.reduce((n,e)=>n+e.sets,0);
  const done=exercises.reduce((n,e)=>n+Array.from({length:e.sets},(_,i)=>!!appState.completedSetsMap[`${e.id}_${i+1}`]).filter(Boolean).length,0);
  if($('sessionSummary'))$('sessionSummary').textContent=total?`${done}/${total} hiệp • ${exercises.filter(e=>appState.completedExercises[e.id]).length}/${exercises.length} bài đã xong`:'Hôm nay ưu tiên phục hồi. Không có bài bắt buộc.';
  if($('scheduleNotice'))$('scheduleNotice').textContent=appState.gripperLibrary?'Đang xem Thư viện 5 thế cầm Kìm. Bấm "Thoát thư viện kìm" để quay lại lịch tuần.':appState.selectedDayIndex===appState.realWeekdayIndex?'Kết quả được lưu theo ngày hôm nay.':`Bạn đang xem lịch ${day.shortName}. Nếu tập, kết quả vẫn được ghi vào hôm nay.`;
}
function toggleTrainingFocus(){document.body.classList.toggle('training-focus');$('focusBtn').textContent=document.body.classList.contains('training-focus')?'Xem đầy đủ':'Tập trung';}

function renderWorkoutHistoryPanel(){
  const host=$('workoutHistoryCard');if(!host)return;
  const today=new Date();today.setHours(12,0,0,0);
  const fmt=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  let weekDays=0,weekSets=0,weekVolume=0;
  const cells=[];
  for(let i=27;i>=0;i--){
    const d=new Date(today);d.setDate(today.getDate()-i);
    const k=fmt(d);
    const setsMap=setHistory[k]||{};
    const doneSets=Object.values(setsMap).filter(Boolean).length;
    const compEx=Object.values(appState.completedByDate?.[k]||{}).filter(Boolean).length;
    const grip=(appState.gripperLogByDate?.[k]?.right||0)+(appState.gripperLogByDate?.[k]?.left||0);
    const score=doneSets+(compEx&&!doneSets?compEx*2:0)+(grip>0?1:0);
    if(i<7){
      if(score>0)weekDays++;
      weekSets+=doneSets;
      const acts=actualHistory[k]||{},wts=weightHistory[k]||{};
      for(const [sk,rep] of Object.entries(acts)){
        const kg=wts[sk];
        if(setsMap[sk]&&Number.isFinite(rep)&&Number.isFinite(kg)&&kg>0)weekVolume+=rep*kg;
      }
    }
    const level=score>=8?3:score>=4?2:score>0?1:0;
    const label=`${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
    cells.push(`<div class="heat-cell heat-l${level} ${i===0?'heat-today':''}" title="${label}: ${doneSets} hiệp${grip?' · '+grip+' lần kìm':''}"><span>${d.getDate()}</span></div>`);
  }
  host.innerHTML=`
    <div class="history-head">
      <div>
        <h2>Lịch sử tập 28 ngày</h2>
        <p class="session-hint">Mỗi ô đậm dần theo số hiệp bạn hoàn thành trong ngày.</p>
      </div>
      <div class="history-kpis">
        <div><strong>${weekDays}/7</strong><span>BUỔI TUẦN NÀY</span></div>
        <div><strong>${weekSets}</strong><span>HIỆP (7 NGÀY)</span></div>
        <div><strong>${weekVolume?Math.round(weekVolume).toLocaleString('vi-VN')+' kg':'—'}</strong><span>TỔNG TẠ (7 NGÀY)</span></div>
      </div>
    </div>
    <div class="heat-grid" aria-label="Biểu đồ hoạt động 28 ngày gần nhất">${cells.join('')}</div>
  `;
}

renderProgressDashboard = function() {
  renderWorkoutHistoryPanel();
  const logs=appState.weightLogs,latest=logs.at(-1),diff=latest?latest.weight-personal.startWeight:0;
  if($('progCurrentWeight'))$('progCurrentWeight').textContent=latest?`${latest.weight.toFixed(1)} kg`:'Chưa ghi cân';
  if($('progWeightDiff'))$('progWeightDiff').textContent=latest?`${diff>=0?'+':''}${diff.toFixed(1)} kg`:'—';
  const span=personal.targetWeight-personal.startWeight;
  const pct=latest&&span?Math.max(0,Math.min(100,(latest.weight-personal.startWeight)/span*100)):0;
  if($('progWeightBar'))$('progWeightBar').style.width=`${pct}%`;
  if($('weightHeading'))$('weightHeading').textContent=`Tiến độ cân nặng • Mục tiêu ${personal.targetWeight} kg`;
  if($('weightLogList'))$('weightLogList').innerHTML=logs.length?[...logs].map((item,i)=>`<div class="weight-entry"><div><strong>${item.weight.toFixed(1)} kg</strong><p>${escapeText(item.note)}</p><small>${escapeText(item.date)}</small></div><div><button onclick="editWeight(${i})">Sửa</button><button onclick="deleteWeight(${i})">Xóa</button></div></div>`).reverse().join(''):'<p class="p-4 text-sm text-slate-500">Chưa có bản ghi. Nhập lần cân đầu tiên của bạn.</p>';
};
function editWeight(index){const item=appState.weightLogs[index];$('newWeightInput').value=item.weight;$('newWeightNote').value=item.note;$('weightEditIndex').value=index;announce('Đang sửa bản ghi '+item.date+'. Ngày ghi được giữ nguyên.');$('newWeightInput').focus();}
function deleteWeight(index){const item=appState.weightLogs.splice(index,1)[0];window.deletedWeight={item,index};saveState();renderProgressDashboard();announce('Đã xóa bản ghi. Dùng Khôi phục bản ghi nếu bấm nhầm.');}
function restoreWeight(){if(window.deletedWeight){appState.weightLogs.splice(window.deletedWeight.index,0,window.deletedWeight.item);window.deletedWeight=null;saveState();renderProgressDashboard();announce('Đã khôi phục bản ghi.');}}
addWeightEntry=function(event){
  event?.preventDefault();const val=Number($('newWeightInput').value);if(!Number.isFinite(val)||val<40||val>120){announce('Nhập cân nặng từ 40 đến 120 kg.');return;}
  const index=Number($('weightEditIndex').value),item={date:appState.todayKey,weight:Math.round(val*10)/10,note:$('newWeightNote').value.trim().slice(0,500)};
  if(index>=0&&appState.weightLogs[index]){item.date=appState.weightLogs[index].date;appState.weightLogs[index]=item;}else appState.weightLogs.push(item);
  $('weightEditIndex').value='-1';$('newWeightNote').value='';saveState();renderProgressDashboard();announce('Đã lưu cân nặng.');
};

function addCustomMeal(event){
  event?.preventDefault();
  const nameEl=$('customMealName'),calEl=$('customMealCal'),protEl=$('customMealProt');
  const name=(nameEl?.value||'').trim().slice(0,100),cal=Number(calEl?.value),prot=Number(protEl?.value||0);
  if(!name||!Number.isFinite(cal)||cal<0||cal>5000||!Number.isFinite(prot)||prot<0||prot>300){announce('Nhập tên món và lượng calo/đạm hợp lệ.');return;}
  const list=customMealsByDate[appState.todayKey]??=[];
  list.push({id:'cm_'+Date.now(),name,cal:Math.round(cal),prot:Math.round(prot)});
  nameEl.value='';calEl.value='';protEl.value='';
  playBeep(700,0.08);saveState();renderNutrition();
}
function deleteCustomMeal(id){
  const list=customMealsByDate[appState.todayKey]||[];
  customMealsByDate[appState.todayKey]=list.filter(m=>m.id!==id);
  saveState();renderNutrition();
}
function resetTodayNutrition(){
  MEAL_ITEMS.forEach(m=>m.checked=false);
  customMealsByDate[appState.todayKey]=[];
  appState.waterGlasses=0;
  saveState();renderNutrition();announce('Đã đặt lại nhật ký dinh dưỡng hôm nay.');
}
const originalNutrition=renderNutrition;
renderNutrition=function(){
  originalNutrition();
  const customs=customMealsByDate[appState.todayKey]||[];
  const cal=MEAL_ITEMS.reduce((n,m)=>n+(m.checked?m.cal:0),0)+customs.reduce((n,m)=>n+(m.cal||0),0);
  const protein=MEAL_ITEMS.reduce((n,m)=>n+(m.checked?m.prot:0),0)+customs.reduce((n,m)=>n+(m.prot||0),0);
  if($('nutriCalValue'))$('nutriCalValue').textContent=cal;
  if($('nutriProtValue'))$('nutriProtValue').textContent=protein;
  if($('nutriCalBar'))$('nutriCalBar').style.width=`${Math.min(100,cal/personal.calories*100)}%`;
  if($('nutriProtBar'))$('nutriProtBar').style.width=`${Math.min(100,protein/personal.protein*100)}%`;
  if($('nutritionGoals'))$('nutritionGoals').textContent=`Mục tiêu tham khảo: ${personal.calories} kcal • ${personal.protein}g đạm • ${personal.waterMl}ml nước. Chạm từng bữa để ghi nhận.`;
  if($('calGoal'))$('calGoal').textContent=personal.calories;if($('proteinGoal'))$('proteinGoal').textContent=personal.protein;
  if($('waterGoal'))$('waterGoal').textContent=Math.ceil(personal.waterMl/275);
  if($('waterHeading'))$('waterHeading').textContent=`Nước • 1 cốc = 275ml`;
  const list=$('mealChecklistContainer');
  if(list){
    const sampleHtml=MEAL_ITEMS.map(m=>`
      <div class="meal-row ${m.checked?'meal-checked':''}" onclick="toggleMeal('${m.id}')">
        <div class="meal-row-info">
          <div class="text-xs font-bold ${m.checked?'line-through text-slate-400':'text-slate-900'}"><span class="text-blue-600 font-mono mr-1.5">${m.time}</span>${escapeText(m.name)}</div>
          <div class="text-[11px] font-mono text-slate-500 mt-0.5">${m.cal} kcal • ${m.prot}g đạm • ${m.carb}g carb</div>
        </div>
        <button type="button" class="meal-toggle-btn ${m.checked?'is-checked':''}" aria-pressed="${m.checked}">${m.checked?'✓ Đã ăn':'+ Ghi ăn'}</button>
      </div>
    `).join('');
    const customHtml=customs.map(c=>`
      <div class="meal-row meal-custom">
        <div class="meal-row-info">
          <div class="text-xs font-bold text-slate-900"><span class="text-emerald-700 font-mono mr-1.5">THÊM</span>${escapeText(c.name)}</div>
          <div class="text-[11px] font-mono text-slate-500 mt-0.5">${c.cal} kcal • ${c.prot}g đạm</div>
        </div>
        <button type="button" class="meal-del-btn" onclick="deleteCustomMeal('${c.id}')" aria-label="Xóa món">Xóa</button>
      </div>
    `).join('');
    list.innerHTML=sampleHtml+customHtml;
  }
};
changeWater=function(delta){appState.waterGlasses=Math.max(0,appState.waterGlasses+delta);saveState();renderNutrition();};
function exportBackup(){
  saveState();const blob=new Blob([localStorage.getItem(STORAGE_KEY)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=`fit-studio-${appState.todayKey}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);announce('Đã xuất bản sao lưu. Giữ file này ở nơi riêng tư.');
}
function validateBackup(data){
  if(!data||typeof data!=='object'||![6,7,undefined].includes(data.schema))throw Error('Phiên bản file chưa được hỗ trợ.');
  if(!Array.isArray(data.weightLogs)||!data.completedByDate||typeof data.completedByDate!=='object')throw Error('File không đúng cấu trúc sao lưu FIT STUDIO.');
  if(data.weightLogs.some(w=>!/^\d{4}-\d{2}-\d{2}$/.test(w.date)||!Number.isFinite(w.weight)||w.weight<40||w.weight>120||typeof w.note!=='string'))throw Error('Bản ghi cân nặng không hợp lệ.');
  for(const name of ['completedByDate','completedSetsByDate','actualHistory','weightHistory','effortHistory','variantHistory','waterByDate','mealsByDate','customMealsByDate','gripperLogByDate']){
    const obj=data[name];if(obj!==undefined&&(!obj||typeof obj!=='object'||Array.isArray(obj)))throw Error('Mục dữ liệu không hợp lệ: '+name);
    if(obj)for(const [date,value]of Object.entries(obj)){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Ngày trong nhật ký không hợp lệ.');
      if(name==='waterByDate'){if(!Number.isFinite(value)||value<0||value>100)throw Error('Số cốc nước không hợp lệ.');continue;}
      if(name==='mealsByDate'){if(!Array.isArray(value)||value.some(m=>typeof m.id!=='string'||typeof m.checked!=='boolean'))throw Error('Nhật ký bữa ăn không hợp lệ.');continue;}
      if(name==='customMealsByDate'){if(!Array.isArray(value)||value.some(m=>typeof m.name!=='string'||!Number.isFinite(m.cal)))throw Error('Món ăn thêm không hợp lệ.');continue;}
      if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Nhật ký ngày không hợp lệ.');
      if(name==='completedByDate'||name==='completedSetsByDate'){if(Object.values(value).some(v=>typeof v!=='boolean'))throw Error('Trạng thái hiệp không hợp lệ.');}
      if(name==='actualHistory'){if(Object.values(value).some(v=>!Number.isFinite(v)||v<0||v>999))throw Error('Số lần tập không hợp lệ.');}
      if(name==='weightHistory'){if(Object.values(value).some(v=>!Number.isFinite(v)||v<0||v>200))throw Error('Mức tạ không hợp lệ.');}
      if(name==='effortHistory'){if(Object.values(value).some(v=>!['','easy','moderate','hard'].includes(v)))throw Error('Cảm nhận bài tập không hợp lệ.');}
      if(name==='variantHistory'){if(Object.values(value).some(v=>!['','standard','knee','mixed'].includes(v)))throw Error('Biến thể chống đẩy không hợp lệ.');}
      if(name==='gripperLogByDate'){if(['right','left','res'].some(k=>!Number.isFinite(value[k])||value[k]<0))throw Error('Nhật ký kìm không hợp lệ.');}
    }
  }
  const p={...PERSONAL_DEFAULTS,...data.personal};
  if(!validPersonal(p))throw Error('Mục tiêu trong file không hợp lệ.');return data;
}
async function stageBackup(file){
  if(!file)return;try{
    if(file.size>5*1024*1024)throw Error('File quá lớn (tối đa 5MB).');
    const data=validateBackup(JSON.parse(await file.text()));window.pendingBackup=data;
    $('importPreview').textContent=`File có ${data.weightLogs.length} bản ghi cân và ${Object.keys(data.completedByDate).length} ngày lịch sử. Nhập sẽ thay dữ liệu trên trình duyệt này; hãy xuất sao lưu trước.`;
    $('confirmImportBtn').hidden=false;
  }catch(error){window.pendingBackup=null;$('confirmImportBtn').hidden=true;announce('Không nhập được: '+error.message);}
}
function commitBackup(){if(!window.pendingBackup)return;stopTimerInterval();try{localStorage.setItem(STORAGE_KEY,JSON.stringify(window.pendingBackup));location.reload();}catch(error){announce('Không ghi được bản sao lưu. Dữ liệu hiện tại chưa được thay.');}}
function validPersonal(p){return Number.isFinite(p.startWeight)&&p.startWeight>=40&&p.startWeight<=120&&Number.isFinite(p.targetWeight)&&p.targetWeight>=40&&p.targetWeight<=120&&Number.isFinite(p.calories)&&p.calories>=1000&&p.calories<=5000&&Number.isFinite(p.protein)&&p.protein>=20&&p.protein<=250&&Number.isFinite(p.waterMl)&&p.waterMl>=500&&p.waterMl<=5000&&['basic','standard','ppl6'].includes(p.profile);}
function savePersonal(event){event.preventDefault();const next={...personal};['startWeight','targetWeight','calories','protein','waterMl'].forEach(k=>next[k]=Number($('goal_'+k).value));if(!validPersonal(next)){announce('Kiểm tra lại các mục tiêu đã nhập.');return;}personal=next;saveState();renderNutrition();renderProgressDashboard();announce('Đã lưu mục tiêu cá nhân.');}
function restoreSession(){
  const s=recoveredSession;if(!s||!['morning','evening'].includes(s.slot)||!Number.isInteger(s.day)||s.day<0||s.day>6)return;
  appState.timeSlot=s.slot;setTimeSlot(s.slot);appState.gripperLibrary=!!s.library;selectDay(s.day);
  const day=getActiveScheduleDays()[s.day];
  const index=s.exerciseId?day.exercises.findIndex(e=>e.id===s.exerciseId):Math.max(0,Math.min(day.exercises.length-1,Number(s.exercise)||0));
  if(index<0){selectExercise(0);return;}
  selectExercise(index);
  const ex=getCurrentExercise();appState.currentSet=Math.min(ex.sets||1,Math.max(1,Number(s.set)||1));appState.timerMode=s.mode==='rest'?'rest':'work';
  appState.timerSecondsLeft=Math.max(0,Math.min(86400,Number(s.left)||0));appState.timerTotalSeconds=Math.max(1,Number(s.total)||ex.durationSec);
  if(s.running&&Number.isFinite(s.deadline)&&ex.sets){timerDeadline=s.deadline;appState.timerRunning=true;timerIntervalId=setInterval(timerTick,200);timerTick();}
  updateTimerUI();announce('Đã khôi phục buổi tập hôm nay.');
}
function mountTrainingUI(){
  $('startSetBtn').parentElement.classList.add('timer-actions');
  const bar=document.createElement('div');bar.className='training-toolbar';
  bar.innerHTML=`<div><label for="profileInput">Lịch của bạn</label><select id="profileInput" onchange="changeTrainingProfile(this.value)"><option value="ppl6">Đẩy – Kéo – Chân • 6 buổi/tuần</option><option value="basic">Dự phòng • 3 buổi toàn thân/tuần</option></select></div><div><label for="kitModeInput">Bộ dụng cụ</label><select id="kitModeInput" onchange="changeKitMode(this.value)"><option value="ot77">Đầy đủ + Tạ đa năng OT77 20 kg</option><option value="basic_kit">Bộ cơ bản (Bàn + Dây đỏ + Tạ 2 kg)</option></select></div><button id="focusBtn" onclick="toggleTrainingFocus()">Tập trung</button><a href="#personalPanel" onclick="switchMainTab('progress')">Cá nhân & sao lưu</a>`;
  $('view_simulator').prepend(bar);
  const notice=document.createElement('p');notice.id='scheduleNotice';notice.className='schedule-notice';bar.after(notice);
  const poseBar=document.createElement('div');poseBar.className='pose-toolbar';poseBar.innerHTML='<span>Mô phỏng minh họa</span><div><button id="pose_motion" onclick="setPoseMode(\'motion\')">Chuyển động</button><button id="pose_start" onclick="setPoseMode(\'start\')">Tư thế đầu</button><button id="pose_end" onclick="setPoseMode(\'end\')">Tư thế cuối</button></div>';$('biomechCanvas').parentElement.after(poseBar);
  const live=document.createElement('div');live.id='appNotice';live.className='app-notice';live.setAttribute('role','status');live.setAttribute('aria-live','polite');document.querySelector('main').prepend(live);
  const session=document.createElement('div');session.className='session-tools';
  session.innerHTML=`<p id="sessionSummary"></p><p class="session-hint">Khởi động nhẹ trước buổi tập. Dừng khi có đau nhói; kiểm tra khóa ren OT77 trước mỗi hiệp.</p><div class="session-actions"><button onclick="undoLastSet()">Hoàn tác hiệp</button><button id="skipRestBtn" hidden onclick="skipRest()">Bỏ qua nghỉ</button><button onclick="nextExercise()">Bài tiếp theo →</button></div><label>Cảm nhận bài này <select id="effortInput" onchange="recordEffort(this.value)"><option value="">Chưa ghi</option><option value="easy">Nhẹ</option><option value="moderate">Vừa sức</option><option value="hard">Khó</option></select></label><p class="session-hint">Đạt đủ mục tiêu và giữ tư thế tốt qua 2 buổi liên tiếp? Tăng thêm 1–2 lần hoặc tăng 1–2 kg tạ.</p>`;
  $('hevySetTableBody').parentElement.after(session);
  const header=$('hevySetTableBody').previousElementSibling;header.className='set-heading';header.innerHTML='<span>HIỆP</span><span>THỰC TẾ</span><span>MỤC TIÊU</span><span>XONG</span>';
  const tips=$('simFormTip').parentElement;tips.classList.add('form-details');
  const details=document.createElement('details');details.className='form-guide';details.innerHTML='<summary>Cách tập & lỗi cần tránh</summary>';tips.before(details);details.append(tips);
  $('completeSetBtn').insertAdjacentHTML('afterend','<span class="session-hint timer-note">Hết giờ chỉ nhắc bạn; nhập mức tạ/số lần thực tế và bấm Xong hiệp.</span>');

  // Custom meal quick-add in Nutrition tab
  const mealBox=$('mealChecklistContainer');
  if(mealBox){
    const customForm=document.createElement('form');customForm.className='custom-meal-form';customForm.onsubmit=addCustomMeal;
    customForm.innerHTML=`<div class="custom-meal-head"><strong>Ghi nhanh món ăn khác</strong><button type="button" onclick="resetTodayNutrition()">Đặt lại hôm nay</button></div><div class="custom-meal-inputs"><input id="customMealName" type="text" maxlength="100" placeholder="VD: 1 ly whey / 2 quả trứng" required><input id="customMealCal" type="number" min="0" max="5000" placeholder="kcal" required><input id="customMealProt" type="number" min="0" max="300" placeholder="đạm (g)"><button type="submit">+ Thêm</button></div>`;
    mealBox.after(customForm);
  }

  // 28-day workout history heatmap in Progress tab
  const historyCard=document.createElement('section');historyCard.id='workoutHistoryCard';historyCard.className='history-panel clean-card rounded-2xl p-4 sm:p-5';
  $('view_progress').prepend(historyCard);

  const panel=document.createElement('section');panel.id='personalPanel';panel.className='personal-panel clean-card rounded-2xl p-4';
  panel.innerHTML=`<h2>Cá nhân & dữ liệu</h2><p class="session-hint">Dữ liệu chỉ lưu trên trình duyệt này. Xóa dữ liệu trình duyệt hoặc đổi thiết bị sẽ không tự chuyển nhật ký.</p><form onsubmit="savePersonal(event)" class="personal-form"><label>Cân ban đầu (kg)<input id="goal_startWeight" type="number" min="40" max="120" step="0.1" required></label><label>Mục tiêu cân (kg)<input id="goal_targetWeight" type="number" min="40" max="120" step="0.1" required></label><label>Năng lượng (kcal/ngày)<input id="goal_calories" type="number" min="1000" max="5000" required></label><label>Đạm (g/ngày)<input id="goal_protein" type="number" min="20" max="250" required></label><label>Nước (ml/ngày)<input id="goal_waterMl" type="number" min="500" max="5000" required></label><button type="submit">Lưu mục tiêu</button></form><p class="session-hint">Mục tiêu và thực đơn là tham khảo ban đầu; lượng dinh dưỡng thay đổi theo khẩu phần thực tế.</p><div class="backup-controls"><button onclick="exportBackup()">Xuất sao lưu JSON</button><label class="file-label">Chọn file khôi phục<input id="backupFile" type="file" accept=".json,application/json" onchange="stageBackup(this.files[0])"></label></div><p id="importPreview" class="session-hint"></p><button id="confirmImportBtn" hidden onclick="commitBackup()">Thay dữ liệu bằng bản sao lưu này</button><p class="session-hint">Tham khảo nội dung: <a href="https://www.acsm.org/wp-content/uploads/2026/03/Resistance-Training-Position-Stand-infographic.pdf" target="_blank" rel="noopener">ACSM 2026</a> • <a href="https://www.nasm.org/resource-center/exercise-library/push-up" target="_blank" rel="noopener">Kỹ thuật chống đẩy — NASM</a></p>`;
  $('view_progress').append(panel);
  $('newWeightNote').insertAdjacentHTML('afterend','<input id="weightEditIndex" type="hidden" value="-1">');
  $('weightLogList').after(Object.assign(document.createElement('button'),{textContent:'Khôi phục bản ghi vừa xóa',onclick:restoreWeight,className:'restore-weight'}));
  $('gripperMetroBtn').textContent='Bật nhịp hướng dẫn (không tự ghi lần bóp)';
  const gripperNote=document.createElement('p');gripperNote.className='session-hint';gripperNote.textContent='Nhịp chỉ để tập theo. Chạm +1/+10… sau khi đã bóp thật. Các số trên núm kìm là mức do dụng cụ ghi, chưa được app đo lực.';$('gripperMetroBtn').after(gripperNote);
  const headerWeight=document.querySelector('header h1 + span');if(headerWeight)headerWeight.textContent='Tập tại nhà';
  if($('progCurrentWeight'))$('newWeightInput').value='';
}

updateBreathUI=function(type,t,cycle){
  if(!$('breathText'))return;
  if(type==='rest'){ $('breathText').textContent='NGHỈ PHỤC HỒI';return; }
  if(appState.poseMode&&appState.poseMode!=='motion'){$('breathText').textContent='ĐANG XEM TƯ THẾ MẪU';return;}
  if(type==='plank'||type==='gripper_5'){$('breathText').textContent='GIỮ TƯ THẾ • THỞ ĐỀU';return;}
  const lowering=['pushup','squat','bb_squat','lunge','db_split_squat','rdl','bb_rdl','db_tricep_ext'].includes(type);
  const effort=lowering?cycle>=.5:cycle<.5;
  $('breathText').textContent=type==='heel_touch'?'THỞ ĐỀU • ĐỔI BÊN NHỊP NHÀNG':effort?'THỞ RA KHI PHÁT LỰC':'HÍT VÀO KHI TRỞ VỀ';
  $('breathDot').className=`w-2 h-2 rounded-full ${effort?'bg-rose-600':'bg-blue-600'}`;
};
const originalViewport=renderExerciseViewport;
const originalAnimationPause=toggleAnimationPause;
toggleAnimationPause=function(){if(appState.poseMode&&appState.poseMode!=='motion')setPoseMode('motion');else originalAnimationPause();};
function setPoseMode(mode){appState.poseMode=mode;appState.animPaused=mode!=='motion';if($('pauseAnimBtn'))$('pauseAnimBtn').textContent=appState.animPaused?'Tiếp tục':'Tạm dừng';updatePoseButtons();}
function updatePoseButtons(){for(const mode of ['motion','start','end'])if($('pose_'+mode))$('pose_'+mode).setAttribute('aria-pressed',String((appState.poseMode||'motion')===mode));
  const heel=getCurrentExercise()?.animType==='heel_touch';if($('pose_start'))$('pose_start').textContent=heel?'Chạm trái':'Tư thế đầu';if($('pose_end'))$('pose_end').textContent=heel?'Chạm phải':'Tư thế cuối';}
renderExerciseViewport=function(ctx,w,h,ex,t,clock){
  if(ex.animType==='rest'){
    ctx.save();ctx.fillStyle='#57736c';ctx.textAlign='center';ctx.font='600 20px Inter, sans-serif';ctx.fillText('Một ngày để phục hồi',w/2,h*.46);
    ctx.font='13px Inter, sans-serif';ctx.fillText('Không có hiệp tập bắt buộc hôm nay',w/2,h*.58);ctx.restore();return;
  }
  if(appState.poseMode==='start'){t=0;clock=ex.animType==='heel_touch'?2100:0;}
  if(appState.poseMode==='end'){t=1;clock=700;}
  originalViewport(ctx,w,h,ex,t,clock);
};
window.addEventListener('DOMContentLoaded',()=>{
  mountTrainingUI();trainingReady=true;restoreSession();
  if($('profileInput'))$('profileInput').value=personal.profile;
  if($('kitModeInput'))$('kitModeInput').value=personal.kitMode||'ot77';
  ['startWeight','targetWeight','calories','protein','waterMl'].forEach(k=>{if($('goal_'+k))$('goal_'+k).value=personal[k];});
  renderHevySetTable();renderProgressDashboard();renderNutrition();updateSessionSummary();updateTimerUI();updatePoseButtons();saveState();
  setInterval(()=>{if(getTodayDateKey()!==appState.todayKey)rolloverDate();},10000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(getTodayDateKey()!==appState.todayKey)rolloverDate();else if(appState.timerRunning){timerTick();holdScreen();}}});
  window.addEventListener('pagehide',saveState);
});
