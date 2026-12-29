/* Session navigation, OT77 plate helper, previous session log, and clean gripper-library exit. */
function kitEquipment(ex){
  if(!ex)return 'THẢM';
  if(ex.animType==='rest')return 'PHỤC HỒI';
  if(ex.animType?.startsWith('bb_'))return 'TẠ ĐÒN OT77';
  if(ex.equip?.includes('OT77'))return 'TẠ OT77';
  if(ex.equip?.includes('tạ'))return 'TẠ 2 KG';
  if(ex.boardColor&&ex.boardColor!=='none')return 'BÀN';
  if(ex.equip?.includes('Dây'))return 'DÂY VÒNG';
  if(ex.animType?.startsWith('gripper'))return 'KÌM';
  return 'THẢM';
}
function kitDay(){return getActiveScheduleDays()[appState.selectedDayIndex];}
function kitMove(delta){const list=kitDay().exercises,next=appState.selectedExerciseIndex+delta;if(next>=list.length){kitSummary();return;}if(next<0)return;stopTimerInterval();selectExercise(next);saveState();}
nextExercise=function(){kitMove(1);};
function kitSelect(index){if(index<0||index>=kitDay().exercises.length)return;stopTimerInterval();studioOpenExercise(index);saveState();}
function kitContinue(){const list=kitDay().exercises,index=list.findIndex(e=>e.sets&&!appState.completedExercises[e.id]);if(index>=0)selectExercise(index);studioBegin();}

// Ensure exiting workout overview or switching tabs never leaves the user trapped in Gripper Library mode.
const kitPrevOverview=studioOverview;
studioOverview=function(){
  if(appState.gripperLibrary){
    appState.gripperLibrary=false;
    appState.selectedDayIndex=appState.realWeekdayIndex;
    appState.selectedExerciseIndex=0;
    renderDaySelector();renderExercisePlaylist();
  }
  kitPrevOverview();
};
const kitPrevTab=switchMainTab;
switchMainTab=function(tab){
  if(tab==='simulator'&&!appState._openingGripperLibrary&&appState.gripperLibrary){
    appState.gripperLibrary=false;
    appState.selectedDayIndex=appState.realWeekdayIndex;
    appState.selectedExerciseIndex=0;
    renderDaySelector();renderExercisePlaylist();
  }
  kitPrevTab(tab);
};

function kitSessionRefresh(){
  if(!$('kitQueue'))return;
  const list=kitDay().exercises.filter(e=>e.sets),ex=getCurrentExercise(),current=appState.selectedExerciseIndex;
  $('kitQueue').innerHTML=list.map((e,i)=>`<button onclick="kitSelect(${i})" aria-current="${i===current?'step':'false'}"><span>${appState.completedExercises[e.id]?'✓':String(i+1).padStart(2,'0')}</span><b>${escapeText(cleanExerciseName(e))}</b><small>${kitEquipment(e)}</small></button>`).join('');
  const finished=list.filter(e=>appState.completedExercises[e.id]).length,allSets=list.reduce((a,e)=>a+e.sets,0),doneSets=list.reduce((a,e)=>a+Array.from({length:e.sets},(_,i)=>!!appState.completedSetsMap[`${e.id}_${i+1}`]).filter(Boolean).length,0);
  $('kitSessionProgress').textContent=`${doneSets}/${allSets} hiệp · ${finished}/${list.length} bài`;
  $('kitSessionBar').style.width=`${allSets?doneSets/allSets*100:0}%`;
  $('kitPrev').disabled=current===0;
  const done=!!appState.completedExercises[ex.id],last=current===list.length-1;
  $('kitNext').textContent=last?'Xem tổng kết':done?'Bài tiếp theo →':'Xem bài tiếp →';
  $('kitDockTitle').textContent=done?'Đã xong bài này':appState.timerMode==='rest'?'Đang nghỉ giữa hiệp':`Bài ${current+1}/${list.length}`;
  $('kitDockSub').textContent=last?'Tổng kết giữ đúng những gì bạn đã ghi':cleanExerciseName(list[current+1]||ex);
  $('kitDoneBanner').hidden=!done;
  $('kitDoneBanner').innerHTML=done?`<strong>✓ Đã ghi đủ ${ex.sets} hiệp</strong><span>Chọn cảm nhận rồi chuyển bài ngay ở thanh dưới.</span>`:'';
  $('kitDose').textContent=ex.sets?`${ex.optional?'Tùy chọn · ':''}${ex.sets} hiệp × ${ex.reps} · Nghỉ ${ex.restSec||60}s`:'';
  $('kitSideNote').hidden=!/mỗi|hai tay/i.test(ex.reps);
  $('kitSideNote').textContent='Một hiệp gồm đủ hai bên. Ghi số lần/giây của bên ít hơn; không cộng hai bên.';

  // OT77 Plate & Setup Helper
  const plateEl=$('kitPlateHint');
  if(plateEl){
    const hint=typeof OT77_HINTS!=='undefined'&&personal.kitMode!=='basic_kit'?OT77_HINTS[ex.animType]:null;
    plateEl.hidden=!hint;
    if(hint)plateEl.innerHTML=`<strong>Mức tạ gợi ý: ${escapeText(hint.suggest)}</strong><span>${escapeText(hint.setup)}</span>`;
  }

  // Previous Session Progressive Overload Hint
  const prevEl=$('kitPrevLog');
  if(prevEl){
    const prev=typeof getPreviousExerciseLog==='function'?getPreviousExerciseLog(ex):null;
    prevEl.hidden=!prev;
    if(prev){
      const summary=prev.sets.map(s=>s.kg?`${s.kg}kg×${s.reps}`:`${s.reps}`).join(' · ');
      prevEl.innerHTML=`<strong>Lần trước (${prev.date}):</strong> <span>${escapeText(summary)}</span>`;
    }
  }

  // Gripper library banner
  const libExit=$('kitGripperExit');
  if(libExit)libExit.hidden=!appState.gripperLibrary;

  const equipment=[...new Set(list.map(e=>kitEquipment(e)))];$('studioEquipment').textContent=equipment.join(' · ');
  $('kitTime').textContent=appState.gripperLibrary?'THƯ VIỆN KÌM · 5 THẾ CẦM':!list.length?'NGHỈ PHỤC HỒI':appState.timeSlot==='evening'?(personal.profile==='basic'?'BỔ TRỢ / TÙY CHỌN':ex.optional?'BỤNG NHẸ / TÙY CHỌN':'BỤNG CHÍNH / 4 BÀI'):'BUỔI CHÍNH / 30–40 PHÚT';
  if(appState.timeSlot==='evening'&&personal.profile!=='basic')$('studioPlanNote').textContent='4 bài · T2 và T5: 2 hiệp/bài · Tối khác: nhẹ hoặc nghỉ · CN nghỉ';
  else if(personal.kitMode!=='basic_kit')$('studioPlanNote').textContent=personal.profile==='basic'?'Lịch dự phòng · Toàn thân OT77 20 kg (3 buổi/tuần)':'Đẩy – Kéo – Chân · 6 buổi/tuần · Tối ưu Tạ OT77 20 kg';
  $('studioStart').setAttribute('onclick','kitContinue()');

  const introChips=document.querySelector('.kit-intro > div');
  if(introChips){
    introChips.innerHTML=personal.kitMode!=='basic_kit'
      ?'<span class="kit-chip-new">Tạ đa năng OT77 20 kg + Thanh nối</span><span>Bàn chống đẩy</span><span>2 tạ × 2 kg</span><span>Vòng dây đỏ</span><span>Kìm bóp tay</span>'
      :'<span>Bàn chống đẩy</span><span>Vòng dây đỏ</span><span>2 tạ × 2 kg</span><span>Kìm bóp tay</span>';
  }
  const rail=document.querySelector('.studio-rail-note');
  if(rail)rail.innerHTML=personal.kitMode!=='basic_kit'?'TẬP TẠI NHÀ<br><span>OT77 20kg · Bàn · Dây · Kìm</span>':'TẬP TẠI NHÀ<br><span>Bàn · Dây · 2 tạ · Kìm</span>';
}
const kitStudioRefresh=studioRefresh;
studioRefresh=function(){kitStudioRefresh();kitSessionRefresh();};
const kitSummaryUpdate=updateSessionSummary;
updateSessionSummary=function(){kitSummaryUpdate();kitSessionRefresh();};
const kitTimerUI=updateTimerUI;
updateTimerUI=function(){kitTimerUI();if($('kitDockTitle')){const ex=getCurrentExercise();$('kitDockTitle').textContent=appState.completedExercises[ex.id]?'Đã xong bài này':appState.timerMode==='rest'?`Nghỉ · ${formatMMSS(appState.timerSecondsLeft)}`:`Bài ${appState.selectedExerciseIndex+1}/${kitDay().exercises.length}`;}};
function kitSummary(){
  const dialog=$('kitSummaryDialog'),list=kitDay().exercises.filter(e=>e.sets);if(!dialog)return;
  const done=list.filter(e=>appState.completedExercises[e.id]).length;
  $('kitSummaryHeading').textContent=done===list.length?'Hoàn thành buổi tập':'Tổng kết phần đã tập';
  $('kitSummaryBody').innerHTML=`<p>${done}/${list.length} bài đã ghi đủ hiệp. Bài chưa tập vẫn để trống.</p><ol>${list.map((e,i)=>`<li><span>${appState.completedExercises[e.id]?'✓':'○'}</span><button onclick="kitCloseSummary();kitSelect(${i})">${escapeText(cleanExerciseName(e))}</button><b>${Array.from({length:e.sets},(_,s)=>!!appState.completedSetsMap[`${e.id}_${s+1}`]).filter(Boolean).length}/${e.sets}</b></li>`).join('')}</ol>`;
  dialog.showModal();
}
function kitCloseSummary(){ $('kitSummaryDialog')?.close(); }
function kitEndSession(){kitCloseSummary();stopTimerInterval();saveState();studioOverview();}
function recordVariant(set,value){if(!['','standard','knee','mixed'].includes(value))return;(variantHistory[appState.todayKey]??={})[`${getCurrentExercise().id}_${set}`]=value;saveState();}
const kitSetTable=renderHevySetTable;
renderHevySetTable=function(){
  const ex=getCurrentExercise(),el=$('hevySetTableBody');if(!el||ex?.animType!=='pushup')return kitSetTable();
  const header=el.previousElementSibling;
  if(header&&header.classList.contains('set-heading'))header.innerHTML='<span>HIỆP</span><span>THỰC TẾ</span><span>MỤC TIÊU</span><span>XONG</span>';
  el.innerHTML=Array.from({length:ex.sets},(_,i)=>{const s=i+1,key=`${ex.id}_${s}`,done=!!appState.completedSetsMap[key],actual=actualHistory[appState.todayKey]?.[key]??'',variant=variantHistory[appState.todayKey]?.[key]||'';
    return `<div class="set-row ${done?'set-done':''}"><span>Hiệp ${s}</span><label><span class="sr-only">Kết quả hiệp ${s}, lần</span><input type="number" min="0" max="999" inputmode="numeric" value="${actual}" placeholder="—" oninput="recordActual(${s},this.value)"> lần<select aria-label="Biến thể chống đẩy hiệp ${s}" onchange="recordVariant(${s},this.value)">${[['','Tư thế đã tập'],['standard','Thẳng người'],['knee','Chống gối'],['mixed','Có đổi sang gối']].map(([v,l])=>`<option value="${v}" ${variant===v?'selected':''}>${l}</option>`).join('')}</select></label><span class="set-target">${escapeText(ex.reps)}</span><button aria-label="${done?'Bỏ đánh dấu':'Hoàn thành'} hiệp ${s}" aria-pressed="${done}" onclick="toggleHevySet(${s})">${done?'✓':'Xong'}</button></div>`;
  }).join('');
};
const kitPlaylist=renderExercisePlaylist;
renderExercisePlaylist=function(){kitPlaylist();const el=$('exerciseListContainer');if(!el?.querySelectorAll)return;[...el.querySelectorAll('.equipment-tag')].forEach((node,i)=>{node.textContent=kitEquipment(kitDay().exercises[i]);});};

// Short clean day-strip labels so nothing truncates awkwardly on compact screens
const kitPrevDays=renderDaySelector;
renderDaySelector=function(){
  kitPrevDays();
  const grid=$('daySelectorGrid');if(!grid)return;
  const days=getActiveScheduleDays();
  [...grid.children].forEach((btn,i)=>{
    const tagEl=btn.children[1];
    if(tagEl&&days[i]){
      const shortTag=days[i].tag.split(' • ')[0];
      tagEl.textContent=shortTag;
      tagEl.title=days[i].tag;
    }
  });
};

const kitMount=mountTrainingUI;
mountTrainingUI=function(){
  kitMount();document.body.classList.add('kit-design');
  const hero=$('studioHero'),intro=document.createElement('section');intro.className='kit-intro';intro.innerHTML='<p>THIẾT KẾ CHO BỘ DỤNG CỤ TẠI NHÀ</p><div><span class="kit-chip-new">Tạ đa năng OT77 20 kg + Thanh nối</span><span>Bàn chống đẩy</span><span>2 tạ × 2 kg</span><span>Vòng dây đỏ</span><span>Kìm bóp tay</span></div>';hero.before(intro);
  const review=document.querySelector('.coach-program');review.innerHTML='<summary>Vì sao lịch này dùng dụng cụ như vậy?</summary><div class="kit-audit"><p><b>Tạ đa năng OT77 20 kg → tải chính có thể đo lường</b>Đẩy vai, kéo lưng 1 tay, cuốn tay, duỗi tay sau qua đầu và lắp thanh nối thành tạ đòn 14–20 kg cho Squat, RDL, Barbell Row, Nâng hông. Luôn siết chặt khóa ren trước hiệp.</p><p><b>Bàn chống đẩy → ngực &amp; tay sau</b>Tải theo trọng lượng cơ thể vẫn nặng và tự nhiên hơn nằm sàn đẩy tạ 10 kg. Chọn chống gối khi form thẳng người chưa ổn.</p><p><b>Cặp tạ 2 kg cũ → vai giữa &amp; vai sau</b>Dùng cố định cho Nâng ngang và Mở vai sau để đỡ phải tháo lắp bánh tạ OT77 giữa buổi.</p><p><b>Dây đỏ &amp; Kìm → khởi động &amp; cẳng tay</b>Dây đỏ dùng khởi động mở vai trước buổi đẩy/kéo (hoặc làm lịch dự phòng khi đổi sang Bộ cơ bản). Kìm bóp đặt cuối 2 buổi kéo.</p><p><b>Bụng → 4 bài, ưu tiên T2 và T5</b>T2 &amp; T5: 2 hiệp mỗi bài. T3, T4, T6, T7: bản nhẹ 1 hiệp hoặc nghỉ. Chủ nhật nghỉ.</p><p><b>Tăng tiến theo kết quả</b>Ghi mức tạ (kg) và số lần mỗi hiệp. Khi đạt đầu trên khoảng lặp với form tốt qua 2 buổi liên tiếp, tăng thêm 1–2 lần hoặc tăng 1–2 kg tạ.</p></div><a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener">Tham khảo ACSM 2026</a>';
  const run=document.querySelector('.studio-runbar');run.querySelector('button').textContent='Lịch buổi';run.querySelector('button').setAttribute('aria-label','Xem lịch buổi tập');
  const session=document.createElement('section');session.className='kit-session-head';session.innerHTML='<div><p id="kitTime"></p><strong id="kitSessionProgress"></strong><button id="kitGripperExit" hidden onclick="exitGripperLibrary()">Thoát thư viện kìm</button><button onclick="kitSummary()">Tổng kết</button></div><div class="kit-progress-track"><i id="kitSessionBar"></i></div><nav id="kitQueue" aria-label="Các bài trong buổi"></nav>';run.after(session);
  const dose=document.createElement('p');dose.id='kitDose';dose.className='kit-dose';$('simExerciseTitle').after(dose);
  const plateHint=document.createElement('div');plateHint.id='kitPlateHint';plateHint.className='kit-plate-hint';plateHint.hidden=true;$('hevySetTableBody').parentElement.before(plateHint);
  const prevLog=document.createElement('div');prevLog.id='kitPrevLog';prevLog.className='kit-prev-log';prevLog.hidden=true;$('hevySetTableBody').before(prevLog);
  const side=document.createElement('p');side.id='kitSideNote';side.className='kit-side-note';$('hevySetTableBody').before(side);
  const completed=document.createElement('section');completed.id='kitDoneBanner';completed.className='kit-done';completed.hidden=true;$('hevySetTableBody').after(completed);
  const dock=document.createElement('nav');dock.className='kit-dock';dock.setAttribute('aria-label','Chuyển bài tập');dock.innerHTML='<button id="kitPrev" onclick="kitMove(-1)" aria-label="Bài trước">←</button><div><strong id="kitDockTitle"></strong><span id="kitDockSub"></span></div><button id="kitNext" onclick="kitMove(1)">Bài tiếp theo →</button>';document.body.append(dock);
  const dialog=document.createElement('dialog');dialog.id='kitSummaryDialog';dialog.className='kit-summary';dialog.innerHTML='<button class="kit-summary-close" onclick="kitCloseSummary()" aria-label="Đóng tổng kết">×</button><p>NHẬT KÝ BUỔI TẬP</p><h2 id="kitSummaryHeading"></h2><div id="kitSummaryBody"></div><div class="kit-summary-actions"><button onclick="kitCloseSummary()">Tiếp tục tập</button><button onclick="kitEndSession()">Về lịch buổi</button></div>';document.body.append(dialog);
  document.querySelector('.studio-rail-note').innerHTML='TẬP TẠI NHÀ<br><span>OT77 20kg · Bàn · Dây · Kìm</span>';
  $('slotEveningBtn').textContent='Bụng buổi tối';$('slotMorningBtn').textContent='Buổi chính';
  const helper=document.createElement('p');helper.className='kit-session-help';helper.textContent='Khởi động nhẹ 5 phút. Kiểm tra khóa ren OT77 trước mỗi hiệp; nhập mức tạ (kg) & số lần thực tế để theo dõi tăng tiến.';document.querySelector('.studio-log').prepend(helper);
  kitSessionRefresh();renderHevySetTable();renderExercisePlaylist();renderDaySelector();
};
