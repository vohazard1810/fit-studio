/* Training notebook: a session overview and a dedicated workout workspace. */
const studioOldMount=mountTrainingUI;
mountTrainingUI=function(){studioOldMount();mountStudio();};
function cleanExerciseName(ex){return ex.name.replace(/^\d+\.\s*/,'').replace(/\s*\([^)]*\)/g,'');}
function studioOpenExercise(index){selectExercise(index);studioBegin();}
function studioBegin(){
  document.body.classList.add('studio-playing');document.body.classList.remove('training-focus');announce('');sizeExerciseCamera();
  window.scrollTo({top:0,behavior:'smooth'});holdScreen();studioRefresh();
}
function studioOverview(){document.body.classList.remove('studio-playing','training-focus');window.scrollTo({top:0,behavior:'smooth'});studioRefresh();}
function studioRefresh(){
  const day=getActiveScheduleDays()[appState.selectedDayIndex];if(!day||!$('studioHero'))return;
  const exercises=day.exercises.filter(ex=>ex.sets>0),sets=exercises.reduce((n,e)=>n+e.sets,0),done=exercises.filter(e=>appState.completedExercises[e.id]).length;
  const group=day.tag.split(' • ')[0],subtitle=day.tag.includes(' • ')?day.tag.split(' • ').slice(1).join(' • '):day.tag;
  $('studioDay').textContent=(appState.selectedDayIndex===appState.realWeekdayIndex?'HÔM NAY':'ĐANG XEM')+' / '+day.fullName.toUpperCase();
  $('studioGroup').textContent=group;$('studioSubtitle').textContent=group===subtitle?'Buổi tập cá nhân tại nhà':subtitle;
  $('studioExerciseCount').textContent=String(exercises.length).padStart(2,'0');$('studioSetCount').textContent=String(sets).padStart(2,'0');
  $('studioEquipment').textContent=exercises.some(e=>e.boardColor&&e.boardColor!=='none')?'Bàn + Dây đỏ':exercises.some(e=>(e.equip||'').includes('Dây'))?'Dây đỏ':'Tay không';
  $('studioProgress').textContent=`${done}/${exercises.length} bài hoàn thành`;
  $('studioStart').hidden=!sets;$('studioStart').textContent=appState.timerRunning?'Tiếp tục buổi tập →':'Vào buổi tập →';
  $('studioRunName').textContent=cleanExerciseName(getCurrentExercise());$('studioRunIndex').textContent=`BÀI ${appState.selectedExerciseIndex+1} / ${day.exercises.length}`;
  $('studioPlanNote').textContent=personal.profile==='basic'?'Lịch dự phòng · Toàn thân 3 buổi / tuần':'Đẩy – Kéo – Chân · 6 buổi / tuần';
  $('studioPlaylistCount').textContent=`${exercises.length} bài · ${sets} hiệp`;
  $('scheduleNotice')?.classList.toggle('is-other-day',appState.selectedDayIndex!==appState.realWeekdayIndex);
  if($('studioBoardManual'))$('studioBoardManual').hidden=!getCurrentExercise().boardColor||getCurrentExercise().boardColor==='none';
}
renderExercisePlaylist=function(){
  const day=getActiveScheduleDays()[appState.selectedDayIndex],list=$('exerciseListContainer');if(!day||!list)return;
  if($('dayPlaylistTitle'))$('dayPlaylistTitle').textContent='Nội dung buổi tập';
  if($('dayPlaylistSub'))$('dayPlaylistSub').textContent='Chọn một bài để xem hướng dẫn và ghi từng hiệp.';
  list.innerHTML=day.exercises.map((ex,index)=>{
    const done=!!appState.completedExercises[ex.id],equipment=ex.boardColor&&ex.boardColor!=='none'?'BÀN CHỐNG ĐẨY':ex.equip.includes('Dây')?'DÂY ĐỎ':ex.animType==='rest'?'PHỤC HỒI':'TAY KHÔNG';
    return `<article class="studio-exercise ${done?'is-done':''}"><button class="studio-exercise-open" onclick="studioOpenExercise(${index})"><span class="exercise-index">${String(index+1).padStart(2,'0')}</span><span class="exercise-description"><span class="equipment-tag">${equipment}</span><strong>${escapeText(cleanExerciseName(ex))}</strong><span class="exercise-muscle">${escapeText(ex.muscle)}</span></span><span class="exercise-dose"><strong>${ex.sets?ex.sets+' hiệp':'Nghỉ'}</strong><span>${escapeText(ex.reps)}</span></span><span class="exercise-arrow" aria-hidden="true">↗</span></button>${ex.sets?`<button class="exercise-check" aria-label="${done?'Bỏ hoàn thành':'Đánh dấu hoàn thành'} ${escapeText(cleanExerciseName(ex))}" aria-pressed="${done}" onclick="toggleExerciseDone('${ex.id}',event)">${done?'✓':'○'}</button>`:''}</article>`;
  }).join('');studioRefresh();
};
const studioPreviousLoad=loadCurrentExerciseIntoSimulator;
loadCurrentExerciseIntoSimulator=function(){studioPreviousLoad();studioRefresh();if(document.body.classList.contains('studio-playing'))window.scrollTo({top:0,behavior:'smooth'});};
const studioPreviousSummary=updateSessionSummary;
updateSessionSummary=function(){studioPreviousSummary();studioRefresh();};
const studioPreviousTab=switchMainTab;
switchMainTab=function(tab){studioPreviousTab(tab);document.body.classList.remove('studio-playing');studioRefresh();};
const studioPreviousGrip=openGripperExerciseInSimulator;
openGripperExerciseInSimulator=function(pose){studioPreviousGrip(pose);studioBegin();};
const studioPreviousDays=renderDaySelector;
renderDaySelector=function(){studioPreviousDays();requestAnimationFrame(()=>{const grid=$('daySelectorGrid'),selected=grid?.querySelector('.bg-slate-900');if(grid&&selected&&grid.scrollWidth>grid.clientWidth)grid.scrollLeft=selected.offsetLeft-grid.offsetLeft-(grid.clientWidth-selected.clientWidth)/2;});};
function mountStudio(){
  document.body.classList.add('studio-design');document.body.classList.remove('training-focus');
  document.querySelector('header h1').textContent='FIT STUDIO';
  $('tabBtn_simulator').parentElement.classList.add('studio-nav');
  const railNote=document.createElement('p');railNote.className='studio-rail-note';railNote.innerHTML='PERSONAL TRAINING<br><span>Bàn · Dây đỏ · Kìm</span>';document.querySelector('header').append(railNote);
  const view=$('view_simulator'),toolbar=view.querySelector('.training-toolbar'),calendar=$('daySelectorGrid').parentElement;
  calendar.classList.add('studio-calendar');
  const settings=document.createElement('details');settings.className='studio-preferences';settings.innerHTML='<summary>Lịch & tùy chọn</summary>';toolbar.before(settings);settings.append(toolbar);$('focusBtn').hidden=true;
  const hero=document.createElement('section');hero.id='studioHero';hero.className='studio-hero';hero.innerHTML=`<div class="studio-hero-copy"><p id="studioDay" class="studio-eyebrow"></p><h2 id="studioGroup"></h2><p id="studioSubtitle" class="studio-subtitle"></p><p id="studioPlanNote" class="studio-plan-note"></p><button id="studioStart" onclick="studioBegin()">Vào buổi tập →</button></div><div class="studio-hero-stats"><div><strong id="studioExerciseCount">04</strong><span>BÀI TẬP</span></div><div><strong id="studioSetCount">09</strong><span>HIỆP</span></div><div class="studio-kit"><span>DỤNG CỤ</span><strong id="studioEquipment"></strong><small id="studioProgress"></small></div></div>`;view.prepend(hero);
  const workspace=$('simExerciseTitle').closest('.lg\\:col-span-7').parentElement;workspace.classList.add('studio-workspace');
  const player=$('simExerciseTitle').closest('.lg\\:col-span-7'),playlist=$('exerciseListContainer').parentElement;
  player.classList.add('studio-player');playlist.classList.add('studio-playlist');
  const stage=document.createElement('div');stage.className='studio-stage';const log=document.createElement('div');log.className='studio-log';
  let afterStage=false;for(const child of [...player.children]){(afterStage?log:stage).append(child);if(child.classList.contains('pose-toolbar'))afterStage=true;}player.append(stage,log);
  const difficulty=$('diffKneeBtn').parentElement.parentElement;difficulty.classList.add('studio-difficulty');stage.append(difficulty);
  const runbar=document.createElement('div');runbar.className='studio-runbar';runbar.innerHTML='<button onclick="studioOverview()">← Buổi tập</button><div><span id="studioRunIndex"></span><strong id="studioRunName"></strong></div><span>ĐANG TẬP</span>';workspace.before(runbar);
  const count=document.createElement('span');count.id='studioPlaylistCount';count.className='studio-list-count';$('dayPlaylistTitle').after(count);
  const manual=document.createElement('details');manual.id='studioBoardManual';manual.className='studio-board-manual';manual.innerHTML='<summary>Dụng cụ · Sơ đồ lắp tay cầm</summary>';$('boardCardSection').before(manual);manual.append($('boardCardSection'));
  if($('scheduleNotice'))$('scheduleNotice').classList.add('studio-schedule-note');
  $('slotMorningBtn').textContent='Buổi chính';$('slotEveningBtn').textContent='Bổ trợ tối';
  $('tabBtn_simulator').textContent='Buổi tập';$('tabBtn_gripper').textContent='Kìm bóp tay';$('tabBtn_progress').textContent='Nhật ký & cá nhân';
  renderExercisePlaylist();studioRefresh();
}
const studioOldSide=renderSideAnatomical,studioOldFront=renderFrontOrOverheadAnatomical;
function renderExtraBand(ctx,ox,vw,vh,ex,t,front){
  athleteStage(ctx,ox,vw,vh,ex,front?'Chính diện':'Góc ngang',()=>{
    const press=ex.animType==='overhead_press',hip=pt(160,143),shoulder=press?pt(160,86):pt(203,109),ankles=[pt(145,210),pt(177,210)];
    athleteLeg(ctx,pt(153,143),pt(148,177),ankles[0],true);athleteLeg(ctx,pt(167,143),pt(176,177),ankles[1]);
    athleteTorso(ctx,hip,shoulder,front?22:13,front);athleteHead(ctx,shoulder,hip,front);
    if(press){
      const shoulders=front?[pt(138,86),pt(182,86)]:[pt(157,86),pt(165,86)],hands=front?[pt(132+10*t,76-44*t),pt(188-10*t,76-44*t)]:[pt(178-10*t,76-44*t),pt(184-10*t,76-44*t)];
      shoulders.forEach((s,i)=>{const e=pt(s.x+(front?(i?20:-20):24)*(1-t),100-44*t);athleteBand(ctx,[ankles[i],hands[i]]);athleteArm(ctx,s,e,hands[i],i===0&&!front);});
    }else{
      const hand=pt(216-47*t,170-30*t),elbow=pt(208-49*t,140-20*t);athleteBand(ctx,[ankles[1],hand]);athleteArm(ctx,shoulder,elbow,hand);
    }
    ctx.fillStyle='#65766b';ctx.font='10px Inter, sans-serif';ctx.textAlign='center';ctx.fillText(press?'Giữ thân ổn định • Đẩy lên, hạ chậm':'Gập tại hông • Kéo khuỷu tay về sau',170,242);ctx.textAlign='left';
  });
}
renderSideAnatomical=function(ctx,ox,vw,vh,ex,t,clock){if(['overhead_press','bent_row'].includes(ex.animType))return renderExtraBand(ctx,ox,vw,vh,ex,t,false);return studioOldSide(ctx,ox,vw,vh,ex,t,clock);};
renderFrontOrOverheadAnatomical=function(ctx,ox,vw,vh,ex,t,clock){if(['overhead_press','bent_row'].includes(ex.animType))return renderExtraBand(ctx,ox,vw,vh,ex,t,ex.animType==='overhead_press');return studioOldFront(ctx,ox,vw,vh,ex,t,clock);};
const studioBreath=updateBreathUI;
updateBreathUI=function(type,t,cycle){studioBreath(type,t,cycle);if(['overhead_press','bent_row'].includes(type)&&(!appState.poseMode||appState.poseMode==='motion'))$('breathText').textContent=cycle<.5?'THỞ RA KHI PHÁT LỰC':'HÍT VÀO KHI TRỞ VỀ';};
const studioRecommendation=getRecommendedCameraForExercise;
getRecommendedCameraForExercise=function(ex){return ex.animType==='overhead_press'?'front':studioRecommendation(ex);};
