/* Session navigation never marks skipped exercises complete. */
function kitEquipment(ex){return ex.animType==='rest'?'PHỤC HỒI':ex.equip.includes('tạ')?'TẠ 2 KG':ex.boardColor&&ex.boardColor!=='none'?'BÀN':ex.equip.includes('Dây')?'DÂY VÒNG':ex.animType.startsWith('gripper')?'KÌM':'THẢM';}
function kitDay(){return getActiveScheduleDays()[appState.selectedDayIndex];}
function kitMove(delta){const list=kitDay().exercises,next=appState.selectedExerciseIndex+delta;if(next>=list.length){kitSummary();return;}if(next<0)return;stopTimerInterval();selectExercise(next);saveState();}
nextExercise=function(){kitMove(1);};
function kitSelect(index){if(index<0||index>=kitDay().exercises.length)return;stopTimerInterval();studioOpenExercise(index);saveState();}
function kitContinue(){const list=kitDay().exercises,index=list.findIndex(e=>e.sets&&!appState.completedExercises[e.id]);if(index>=0)selectExercise(index);studioBegin();}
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
  const equipment=[...new Set(list.map(e=>kitEquipment(e)))];$('studioEquipment').textContent=equipment.join(' · ');
  $('kitTime').textContent=!list.length?'NGHỈ PHỤC HỒI':appState.timeSlot==='evening'?(personal.profile==='basic'?'BỔ TRỢ / TÙY CHỌN':ex.optional?'BỤNG NHẸ / TÙY CHỌN':'BỤNG CHÍNH / 4 BÀI'):'BUỔI CHÍNH / 30–40 PHÚT';
  if(appState.timeSlot==='evening'&&personal.profile!=='basic')$('studioPlanNote').textContent='4 bài · T2 và T5: 2 hiệp/bài · Tối khác: nhẹ hoặc nghỉ · CN nghỉ';
  $('studioStart').setAttribute('onclick','kitContinue()');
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
  el.innerHTML=Array.from({length:ex.sets},(_,i)=>{const s=i+1,key=`${ex.id}_${s}`,done=!!appState.completedSetsMap[key],actual=actualHistory[appState.todayKey]?.[key]??'',variant=variantHistory[appState.todayKey]?.[key]||'';
    return `<div class="set-row ${done?'set-done':''}"><span>Hiệp ${s}</span><label><span class="sr-only">Kết quả hiệp ${s}, lần</span><input type="number" min="0" max="999" inputmode="numeric" value="${actual}" placeholder="—" oninput="recordActual(${s},this.value)"> lần<select aria-label="Biến thể chống đẩy hiệp ${s}" onchange="recordVariant(${s},this.value)">${[['','Tư thế đã tập'],['standard','Thẳng người'],['knee','Chống gối'],['mixed','Có đổi sang gối']].map(([v,l])=>`<option value="${v}" ${variant===v?'selected':''}>${l}</option>`).join('')}</select></label><span class="set-target">${escapeText(ex.reps)}</span><button aria-label="${done?'Bỏ đánh dấu':'Hoàn thành'} hiệp ${s}" aria-pressed="${done}" onclick="toggleHevySet(${s})">${done?'✓':'Xong'}</button></div>`;
  }).join('');
};
const kitPlaylist=renderExercisePlaylist;
renderExercisePlaylist=function(){kitPlaylist();const el=$('exerciseListContainer');if(!el?.querySelectorAll)return;[...el.querySelectorAll('.equipment-tag')].forEach((node,i)=>{node.textContent=kitEquipment(kitDay().exercises[i]);});};
const kitMount=mountTrainingUI;
mountTrainingUI=function(){
  kitMount();document.body.classList.add('kit-design');
  const hero=$('studioHero'),intro=document.createElement('section');intro.className='kit-intro';intro.innerHTML='<p>THIẾT KẾ CHO BỘ DỤNG CỤ TẠI NHÀ</p><div><span>Bàn chống đẩy</span><span>Vòng dây đỏ</span><span>2 tạ × 2 kg</span><span>Kìm bóp tay</span></div>';hero.before(intro);
  const review=document.querySelector('.coach-program');review.innerHTML='<summary>Vì sao lịch này dùng dụng cụ như vậy?</summary><div class="kit-audit"><p><b>Bàn → ngực & tay sau</b>Hai kiểu đặt tay có mục đích; không gán vạch vàng thành bài kéo lưng. Chọn chống gối khi form thẳng người không còn ổn.</p><p><b>Dây → lực chính cho kéo, đẩy vai, chân</b>Mỗi tay nắm một nhánh, không tự chập đôi. Màu đỏ không xác định chính xác lực: thay đổi theo loại dây và độ giãn.</p><p><b>Tạ 2 kg → vai giữa & vai sau</b>Cánh tay đòn dài giúp bài nâng ngang/mở vai có ích với tải nhỏ. Với chân, hai tạ chỉ là tải bổ trợ; cần theo dõi mức khó và tăng dần.</p><p><b>Kìm → lực bóp bàn tay</b>Tùy chọn cuối hai buổi kéo, sau bài tay trước. Mỗi hiệp làm đủ hai tay; không thay thế bài lưng hoặc cuốn tay.</p><p><b>Bụng → 4 bài, ưu tiên T2 và T5</b>T2 và T5: 2 hiệp mỗi bài. Tối khác có thể tập một vòng nhẹ hoặc nghỉ. Chủ nhật nghỉ.</p><p><b>Tăng dần theo kết quả</b>Khởi động khoảng 5 phút. Chọn mức còn làm thêm khoảng 2 lần chuẩn ở cuối hiệp. Đủ đầu trên khoảng lặp qua hai buổi mới tăng độ khó một yếu tố. Với 2 kg vẫn quá nhẹ, tạ sẽ có giới hạn; lịch không thay thế việc tăng tải khi cần.</p><p><b>Giới hạn dụng cụ</b>Chưa có kéo dọc như xà; không giả lập bằng neo cửa hoặc móc dây vào bàn. Lịch là khung theo dõi và điều chỉnh theo khả năng thực tế.</p></div><a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener">Tham khảo ACSM 2026</a>';
  const run=document.querySelector('.studio-runbar');run.querySelector('button').textContent='Lịch buổi';run.querySelector('button').setAttribute('aria-label','Xem lịch buổi tập');
  const session=document.createElement('section');session.className='kit-session-head';session.innerHTML='<div><p id="kitTime"></p><strong id="kitSessionProgress"></strong><button onclick="kitSummary()">Tổng kết</button></div><div class="kit-progress-track"><i id="kitSessionBar"></i></div><nav id="kitQueue" aria-label="Các bài trong buổi"></nav>';run.after(session);
  const dose=document.createElement('p');dose.id='kitDose';dose.className='kit-dose';$('simExerciseTitle').after(dose);
  const side=document.createElement('p');side.id='kitSideNote';side.className='kit-side-note';$('hevySetTableBody').before(side);
  const completed=document.createElement('section');completed.id='kitDoneBanner';completed.className='kit-done';completed.hidden=true;$('hevySetTableBody').after(completed);
  const dock=document.createElement('nav');dock.className='kit-dock';dock.setAttribute('aria-label','Chuyển bài tập');dock.innerHTML='<button id="kitPrev" onclick="kitMove(-1)" aria-label="Bài trước">←</button><div><strong id="kitDockTitle"></strong><span id="kitDockSub"></span></div><button id="kitNext" onclick="kitMove(1)">Bài tiếp theo →</button>';document.body.append(dock);
  const dialog=document.createElement('dialog');dialog.id='kitSummaryDialog';dialog.className='kit-summary';dialog.innerHTML='<button class="kit-summary-close" onclick="kitCloseSummary()" aria-label="Đóng tổng kết">×</button><p>NHẬT KÝ BUỔI TẬP</p><h2 id="kitSummaryHeading"></h2><div id="kitSummaryBody"></div><div class="kit-summary-actions"><button onclick="kitCloseSummary()">Tiếp tục tập</button><button onclick="kitEndSession()">Về lịch buổi</button></div>';document.body.append(dialog);
  document.querySelector('.studio-rail-note').innerHTML='TẬP TẠI NHÀ<br><span>Bàn · Dây · 2 tạ · Kìm</span>';
  $('slotEveningBtn').textContent='Bụng buổi tối';$('slotMorningBtn').textContent='Buổi chính';
  const helper=document.createElement('p');helper.className='kit-session-help';helper.textContent='Khởi động nhẹ trước buổi chính. Với bài đơn bên, tập đủ hai bên rồi đánh dấu hiệp. Đánh dấu Xong chỉ khi bạn thực sự đã tập.';document.querySelector('.studio-log').prepend(helper);
  kitSessionRefresh();renderHevySetTable();renderExercisePlaylist();
};
