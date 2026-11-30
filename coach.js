/* Equipment-first coaching. Each view states what it can actually demonstrate. */
const COACH_GUIDES={
  pushup:{setup:['Cắm đủ hai chốt của mỗi tay cầm theo cặp lỗ được chỉ trên ảnh bàn.','Nắm giữa tay cầm. Chọn chống gối hoặc thẳng người, siết bụng trước khi hạ.'],start:'Tay duỗi trong biên độ thoải mái, vai ở trên tay. Giữ thân thành một đường.',effort:'Hạ ngực giữa hai tay cầm; khuỷu tay gập có kiểm soát. Không để hông võng.',return:'Đẩy bàn ra xa để trở về tư thế đầu. Tay vẫn giữ nguyên vị trí.',check:'Đầu, thân và điểm tựa giữ thẳng hàng. Nếu mất form, chuyển sang chống gối.',diagram:'board',camera:'side',action:'Hạ người'},
  overhead_press:{setup:['Đặt đoạn dưới của vòng dây dưới cả hai đế giày. Hai chân rộng vừa đủ để đứng vững.','Mỗi tay nắm một nhánh của phần vòng phía trên, đưa tay ngang vai; không quấn dây vào cổ.'],start:'Hai tay ngang vai, khuỷu tay dưới cổ tay. Siết bụng và giữ sườn ổn định.',effort:'Đẩy hai tay lên trên trong biên độ thoải mái; không ngửa lưng để kéo dây.',return:'Hạ chậm hai tay về ngang vai. Giữ điểm giẫm và nhịp thở ổn định.',check:'Nếu không đưa tay ngang vai thoải mái hoặc phải ưỡn lưng, chọn dây nhẹ hơn.',diagram:'feet',camera:'front',action:'Đẩy lên'},
  seated_row:{setup:['Ngồi vững, hơi chùng gối. Vòng một đoạn của dây qua giữa đế cả hai giày, không chỉ móc vào đầu ngón chân.','Hai tay nắm hai nhánh dây còn lại. Kiểm tra dây bám chắc trước khi kéo; không để dây hướng bật vào mặt.'],start:'Ngồi thẳng lưng, tay đưa về phía chân nhưng không khóa cứng khuỷu.',effort:'Kéo hai khuỷu tay về phía sau, bàn tay về gần sườn. Thân không ngả để lấy đà.',return:'Đưa tay về trước chậm, giữ lưng và bàn chân ở nguyên vị trí.',check:'Dây nằm chắc ở giữa đế giày. Không nhún vai hoặc giật lưng.',diagram:'soles',camera:'side',action:'Kéo về sườn'},
  bent_row:{setup:['Giẫm đoạn dưới vòng dây bằng hai đế giày; mỗi tay nắm một nhánh phía trên.','Hơi chùng gối, đẩy hông ra sau để nghiêng thân. Giữ lưng trung lập trước khi kéo.'],start:'Tay hướng xuống, hông đẩy ra sau. Giữ góc thân cố định.',effort:'Kéo hai khuỷu về sau, đưa tay về gần sườn; không dựng thân lên theo dây.',return:'Duỗi tay chậm về vị trí đầu, vẫn giữ góc hông và lưng.',check:'Nếu thấy phải giật thân, giảm lực dây. Không kéo bằng động tác nhún vai.',diagram:'feet',camera:'side',action:'Kéo khuỷu về sau'},
  bicep_curl:{setup:['Giẫm đoạn dưới của vòng dây bằng hai chân, đứng vững.','Nắm hai nhánh trên bằng hai tay; lòng bàn tay hướng ra trước, khuỷu gần sườn.'],start:'Tay gần duỗi, thân đứng yên. Dây không trượt dưới giày.',effort:'Gập khuỷu đưa tay về gần vai; giữ khuỷu ở gần vị trí ban đầu.',return:'Hạ chậm tay xuống, không thả bật dây.',check:'Không đung đưa lưng hoặc đưa cả cánh tay ra trước để lấy đà.',diagram:'feet',camera:'front',action:'Cuốn tay lên'},
  pull_apart:{setup:['Không neo dây vào chân hay bàn. Hai tay nắm hai phía của vòng dây ở trước ngực.','Chọn đoạn nắm đủ dài để có thể mở tay thoải mái; không cố kéo một đoạn dây quá ngắn.'],start:'Tay ở trước ngực, khuỷu hơi mềm, vai thả xuống.',effort:'Mở hai tay sang hai bên, cảm nhận bả vai di chuyển. Không cần ép dây chạm ngực.',return:'Đưa tay về trước từ từ, không để dây giật hai tay vào nhau.',check:'Vai không nhún lên tai; sườn và lưng không ngửa theo tay.',diagram:'hands',camera:'front',action:'Mở hai tay'},
  squat:{setup:['Giẫm đoạn dưới vòng dây bằng cả hai đế giày.','Nắm hai nhánh trên ngang vai ở phía trước; không đặt dây vòng quanh cổ. Nếu chưa giữ được dây, tập tay không trước.'],start:'Hai chân đứng vững, gối hướng theo mũi chân. Giữ bụng ổn định.',effort:'Gập hông và gối để hạ người trong biên độ kiểm soát được. Gót chân bám sàn.',return:'Đạp chân đứng lên, duỗi hông và gối cùng nhau.',check:'Không ép xuống sâu nếu lưng cuộn hoặc gót nhấc. Gối không sụp vào trong.',diagram:'feet',camera:'side',action:'Hạ squat'},
  lunge:{setup:['Bước một chân trước, một chân sau. Giẫm đoạn dưới vòng dây bằng toàn bộ đế chân trước.','Hai tay giữ hai nhánh phía trên ở gần hông; chọn lực đủ nhẹ để giữ thăng bằng.'],start:'Giữ thân thẳng, hai chân trên hai đường song song thay vì một đường hẹp.',effort:'Gập hai gối hạ người, gót chân trước vẫn bám sàn. Chân sau hỗ trợ thăng bằng.',return:'Đẩy bằng chân trước để đứng lên. Làm đủ số lần rồi đổi bên.',check:'Không giật dây hoặc bước quá hẹp. Nếu chưa vững, bỏ dây và tập tay không.',diagram:'front-foot',camera:'side',action:'Hạ chùng chân'},
  rdl:{setup:['Giẫm đoạn dưới vòng dây bằng hai đế giày, hai tay nắm hai nhánh trên ở gần đùi.','Gối hơi chùng. Giữ khoảng nắm để không phải kéo dây từ tư thế bị cuộn lưng.'],start:'Đứng cao, tay giữ dây gần đùi; vai và bụng ổn định.',effort:'Đẩy hông ra sau, nghiêng thân; tay đi gần chân. Gối chỉ chùng nhẹ, không biến thành squat.',return:'Đẩy chân xuống sàn và đưa hông về trước để đứng lên; không ngửa lưng ở đỉnh.',check:'Giữ lưng trung lập. Dừng tầm hạ ở nơi bạn còn kiểm soát được, không cố chạm sàn.',diagram:'feet',camera:'side',action:'Gập tại hông'},
  glute_bridge:{setup:['Bài này dùng trọng lượng cơ thể, không cần mắc dây.','Nằm ngửa, co gối, bàn chân đặt vững trên thảm; hai tay đặt cạnh thân.'],start:'Vai và bàn chân nằm trên thảm. Giữ sườn, bụng ổn định.',effort:'Đẩy qua bàn chân để nâng hông đến mức thân và đùi gần thẳng hàng.',return:'Hạ hông xuống có kiểm soát, không thả rơi.',check:'Không cố nâng cao bằng cách ưỡn lưng. Cảm nhận cơ mông làm việc.',diagram:'floor',camera:'side',action:'Nâng hông'},
  calf_raise:{setup:['Đứng trên nền phẳng, không dùng dây trong bài này.','Có thể chạm tay nhẹ vào tường hoặc ghế vững để giữ thăng bằng.'],start:'Hai bàn chân đứng vững, thân thẳng.',effort:'Nhấc hai gót lên, giữ trọng lượng qua phần trước bàn chân.',return:'Hạ gót chậm về sàn.',check:'Không nảy gót liên tục hoặc lật cổ chân sang hai bên.',diagram:'floor',camera:'side',action:'Nhón gót'},
  crunch:{setup:['Nằm ngửa trên thảm, co gối và đặt bàn chân xuống.','Tay chạm nhẹ thái dương hoặc đặt trước ngực; không kéo sau cổ.'],start:'Giữ lưng dưới ổn định, nhìn chếch lên trên.',effort:'Cuộn phần vai lên khỏi thảm một đoạn nhỏ, thở ra. Không ngồi bật cả thân dậy.',return:'Hạ vai chậm xuống thảm.',check:'Cổ không bị giật và lưng dưới không võng.',diagram:'floor',camera:'side',action:'Cuộn vai lên'},
  leg_raise:{setup:['Nằm ngửa, hai tay cạnh thân. Có thể co gối để giảm độ khó.','Chỉ hạ chân tới nơi lưng dưới vẫn kiểm soát được; không có mốc bắt buộc cách sàn 15cm.'],start:'Chân ở tầm thấp bạn vẫn kiểm soát được, bụng ổn định.',effort:'Đưa chân lên trong tầm kiểm soát, không dùng đà.',return:'Hạ chân chậm và dừng trước khi lưng dưới bắt đầu võng.',check:'Nếu lưng võng, co gối hoặc giảm tầm hạ.',diagram:'floor',camera:'side',action:'Nâng chân'},
  heel_touch:{setup:['Nằm ngửa trên thảm, co gối và đặt bàn chân xuống, hai tay cạnh thân.','Nhấc vai nhẹ, đưa gót về gần vừa đủ để tay có thể với mà không giật cổ.'],start:'Giữ vai nhấc nhẹ và lưng dưới ổn định.',effort:'Nghiêng thân để tay cùng bên tiến về gót. Không cần cố chạm nếu phải kéo giật.',return:'Trở về giữa rồi đổi bên. Góc trên chỉ để thấy rõ hướng trái–phải.',check:'Hai chân giữ nguyên. Chuyển động đến từ nghiêng thân, không quăng cánh tay.',diagram:'floor',camera:'front',action:'Chạm bên phải'},
  plank:{setup:['Đặt hai cẳng tay trên thảm, khuỷu ở dưới vai.','Duỗi chân ra sau hoặc chống gối để giảm độ khó. Không dùng bàn chống đẩy cho plank cẳng tay.'],start:'Giữ đầu, thân và điểm tựa thành một đường.',effort:'Giữ yên tư thế, siết bụng vừa đủ và tiếp tục thở.',return:'Hạ gối xuống thảm để kết thúc hiệp.',check:'Dừng hiệp khi hông sụp hoặc phải nín thở để giữ.',diagram:'floor',camera:'side',action:'Giữ tư thế'},
  gripper_1:{setup:['Xem ảnh thật của thế cầm #1 bên dưới. Chọn mức nhẹ có thể bóp đủ hành trình.','Cán tựa vào lòng bàn tay; ngón cái giữ ổn định, các ngón còn lại ôm cán chuyển động.'],start:'Cổ tay ở vị trí thoải mái, vai thả lỏng.',effort:'Bóp hai cán lại có kiểm soát. Hình động chỉ minh họa cơ chế kìm.',return:'Nhả chậm, không để cán bật mạnh.',check:'Không suy ra kg lực nắm từ số trên núm hoặc cân nặng cơ thể. Đổi tay sau mỗi hiệp.',diagram:'grip',camera:'side',action:'Bóp kìm'},
  gripper_2:{setup:['Xem ảnh thật của thế cầm #2. Chỉ đổi chiều kìm khi vẫn cầm chắc và không bị kẹp.','Dùng mức nhẹ hơn nếu thao tác chưa quen; cổ tay giữ thoải mái.'],start:'Giữ kìm ổn định trong lòng bàn tay.',effort:'Bóp có kiểm soát, không nhún vai.',return:'Nhả chậm rồi đổi tay sau hiệp.',check:'Không tiếp tục nếu có đau ở ngón hoặc cổ tay.',diagram:'grip',camera:'side',action:'Bóp kìm'},
};
for(const n of [3,4,5])COACH_GUIDES['gripper_'+n]={setup:['Ảnh thế cầm này chỉ là tham khảo từ sản phẩm. Chưa có hướng dẫn nhà sản xuất để xác minh cách đặt ngón và mức lực.','Không luồn ngón vào khe hoặc lỗ của phần có thể chuyển động. Ưu tiên thế cầm #1 và #2 trong lịch chính.'],start:'Xem ảnh thật; không suy diễn thao tác từ mô phỏng kìm.',effort:'Thế cầm tham khảo — chưa dùng để hướng dẫn tập nặng.',return:'Quay lại thế cầm cơ bản nếu chưa có chỉ dẫn rõ.',check:'Hình quảng cáo không đủ để xác nhận cơ được cô lập hoặc cách cầm an toàn.',diagram:'grip',camera:'side',action:'Ảnh tham khảo'};
function coachGuide(ex=getCurrentExercise()){return COACH_GUIDES[ex.animType]||null;}
function coachDiagram(ex,g){
  const svg=(body,label)=>`<svg viewBox="0 0 600 250" role="img" aria-label="${escapeText(label)}">${body}</svg>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#334b55" font-family="Arial,sans-serif" font-size="17">${s}</text>`;
  const shoe=(x)=>`<rect x="${x}" y="161" width="45" height="65" rx="14" fill="#dce4df" stroke="#62796a" stroke-width="2"/><path d="M${x+10} 176h25m-25 10h25" stroke="#90a496" stroke-width="2"/>`;
  const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#e9b58c" stroke="#bd8765" stroke-width="2"/>`;
  if(g.diagram==='board'){
    const info=BOARD_COLOR_INFO[appState.selectedBoardColor||ex.boardColor||'blue'],v=info.variants[appState.selectedVariantIndex||0]||info.variants[0];
    const p=k=>({x:55+BOARD_HOLES[k].x/1004*490,y:40+BOARD_HOLES[k].y/310*151});
    let body='<image href="board-topdown.jpg" x="55" y="40" width="490" height="151"/>';
    [v.leftHoles,v.rightHoles].forEach((keys,i)=>{const a=p(keys[0]),b=p(keys[1]);body+=`<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="#18373f" stroke-width="17" stroke-linecap="round"/><path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="#92d8de" stroke-width="10" stroke-linecap="round"/>`+hand((a.x+b.x)/2,(a.y+b.y)/2)+text(i?440:160,223,(i?'PHẢI: ':'TRÁI: ')+keys.map(k=>BOARD_HOLES[k].label).join('–'));});
    return svg(body,'Hai bàn tay nắm giữa hai tay cầm trên ảnh bàn thật. '+v.leftHoles.map(k=>BOARD_HOLES[k].label).join('–')+' và '+v.rightHoles.map(k=>BOARD_HOLES[k].label).join('–'));
  }
  if(g.diagram==='grip')return `<img class="coach-grip-photo" src="${escapeText(ex.image||'gripper-pose-'+(ex.poseIndex||1)+'.jpg')}" alt="Ảnh thật thế cầm số ${ex.poseIndex||1}">`;
  if(g.diagram==='floor')return svg('<rect x="100" y="84" width="400" height="110" rx="16" fill="#dce5db" stroke="#91a08d" stroke-width="2"/>'+text(300,66,'THẢM / NỀN PHẲNG')+text(300,222,'Không có dây cần mắc trong bài này'),'Thảm tập trên nền phẳng; không mắc dây hoặc bàn vào bài');
  if(g.diagram==='hands')return svg('<rect x="150" y="100" width="300" height="50" rx="25" fill="none" stroke="#c54f43" stroke-width="9"/>'+hand(150,125)+hand(450,125)+'<path d="M100 125H55l13-10m-13 10l13 10m432-10h45l-13-10m13 10l-13 10" fill="none" stroke="#537563" stroke-width="4"/>'+text(300,58,'HAI TAY NẮM HAI PHÍA VÒNG DÂY')+text(300,210,'Không neo vào bàn, chân hoặc cửa'),'Dây vòng đỏ nằm giữa hai tay, mở sang hai bên, không có điểm neo ngoài');
  const frontFoot=g.diagram==='front-foot',soles=g.diagram==='soles';
  let body=shoe(240)+(frontFoot?'':shoe(315));
  body+=`<path d="M195 78 Q175 105 222 210 Q285 ${soles?238:225} ${frontFoot?280:378} 210 Q425 105 405 78 Q300 42 195 78Z" fill="none" stroke="#c54f43" stroke-width="8"/>`+hand(195,78)+hand(405,78);
  body+=text(300,28,soles?'HAI TAY GIỮ HAI NHÁNH CÒN LẠI':'HAI TAY NẮM HAI NHÁNH PHÍA TRÊN');
  body+=text(300,248,soles?'VÒNG DÂY QUA GIỮA ĐẾ HAI GIÀY':frontFoot?'ĐOẠN DƯỚI NẰM DƯỚI CHÂN TRƯỚC':'ĐOẠN DƯỚI NẰM DƯỚI CẢ HAI ĐẾ GIÀY');
  return svg(body,soles?'Sơ đồ vị trí dây vòng qua giữa đế giày khi ngồi kéo':frontFoot?'Sơ đồ đoạn dưới dây được giẫm bằng chân trước':'Sơ đồ vòng dây kín: đoạn dưới được giẫm bằng hai chân, hai tay nắm hai nhánh trên');
}
function setCoachStep(step){
  const ex=getCurrentExercise(),g=coachGuide(ex);if(!g)return;appState.coachStep=step;
  const stage=document.querySelector('.studio-stage');stage?.classList.toggle('coach-preparing',step===0);
  if($('coachIllustration'))$('coachIllustration').hidden=step!==0;
  if($('coachCue'))$('coachCue').textContent=step===0?g.setup.join(' '):step===1?g.start:step===2?g.effort:step===3?g.return:g.check;
  if(step===0){appState.animPaused=true;}else if(step===1||step===3)setPoseMode('start');else if(step===2)setPoseMode('end');else{setPoseMode('motion');setTempo(.65);}
  for(let i=0;i<5;i++)$('coachStep'+i)?.setAttribute('aria-pressed',String(i===step));
}
function renderCoach(){
  const ex=getCurrentExercise(),g=coachGuide(ex),panel=$('coachPanel');if(!panel)return;
  panel.hidden=!g;document.querySelector('.studio-stage')?.classList.toggle('has-coach',!!g);if(!g){document.querySelector('.studio-stage')?.classList.remove('coach-preparing');return;}
  panel.innerHTML=`<div class="coach-heading"><strong>Học động tác</strong><span>Đặt dụng cụ trước, tập sau</span></div><div class="coach-steps"><button id="coachStep0" onclick="setCoachStep(0)">1. Dụng cụ</button><button id="coachStep1" onclick="setCoachStep(1)">2. Bắt đầu</button><button id="coachStep2" onclick="setCoachStep(2)">3. ${escapeText(g.action)}</button><button id="coachStep3" onclick="setCoachStep(3)">4. Trở về</button><button id="coachStep4" onclick="setCoachStep(4)">▶ Chạy chậm</button></div><div id="coachIllustration">${coachDiagram(ex,g)}<small>Sơ đồ vị trí dây/tay; không biểu diễn tỷ lệ độ giãn của dây.</small></div><p id="coachCue" role="status"></p><p class="coach-check"><strong>Tự kiểm tra:</strong> ${escapeText(g.check)}</p>`;
  const frontAllowed=['pushup','overhead_press','pull_apart','squat','bicep_curl','heel_touch'].includes(ex.animType);
  if($('camBtn_front')){$('camBtn_front').disabled=!frontAllowed;$('camBtn_front').title=frontAllowed?'':'Bài này dùng góc ngang để thấy rõ biên độ.';}
  if($('camBtn_split'))$('camBtn_split').disabled=!frontAllowed;
  appState.cameraView='auto';setCameraView('auto');setCoachStep(0);
}
const coachRecommendation=getRecommendedCameraForExercise;
getRecommendedCameraForExercise=function(ex){return coachGuide(ex)?.camera||coachRecommendation(ex);};
const coachCamera=setCameraView;
setCameraView=function(mode){const g=coachGuide();if(g&&['front','split'].includes(mode)&&$('camBtn_front')?.disabled)mode='side';coachCamera(mode);if($('camBtn_front')&&getCurrentExercise().animType==='pushup')$('camBtn_front').textContent='Vị trí tay (trên)';};
const coachLoad=loadCurrentExerciseIntoSimulator;
loadCurrentExerciseIntoSimulator=function(){coachLoad();renderCoach();};
const coachMount=mountTrainingUI;
mountTrainingUI=function(){
  coachMount();const panel=document.createElement('section');panel.id='coachPanel';panel.className='coach-panel';const stage=document.querySelector('.studio-stage');stage.children[0].after(panel);$('biomechCanvas').parentElement.classList.add('coach-motion-frame');$('breathIndicator').parentElement.parentElement.classList.add('coach-breath-bar');$('camBtn_auto').parentElement.classList.add('coach-camera-controls');
  const notice=document.createElement('p');notice.className='coach-render-note';notice.textContent='Mô phỏng minh họa, không kiểm tra được tư thế thực tế của bạn. Góc ngang cho thấy biên độ; góc trên chủ yếu cho thấy vị trí tay.';stage.append(notice);
  const review=document.createElement('details');review.className='coach-program';review.innerHTML='<summary>Lịch này bao phủ những gì?</summary><p>6 buổi Đẩy–Kéo–Chân. Có đẩy ngang, đẩy vai, kéo ngang, squat/chùng chân, gập hông, bắp chân và bụng. Bài dây dùng đúng dây vòng dài; không cần neo cửa.</p><p>Với dụng cụ hiện tại chưa có động tác kéo dọc như kéo xà. Lịch là khung để theo dõi số lần và mức gắng sức, không bảo đảm phù hợp mọi người chỉ dựa trên chiều cao/cân nặng. Buổi tối là tùy chọn.</p><p>Đạt mục tiêu với form ổn định qua vài buổi mới tăng số lần hoặc mức khó; nếu chưa hồi phục thì giảm hiệp hoặc thêm ngày nghỉ.</p><a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener">Cơ sở lập lịch: ACSM 2026</a>';$('studioHero').after(review);
  const migration=document.createElement('p');migration.className='coach-migration';migration.innerHTML='Chuyển từ bản Netlify? Nhật ký không tự đi theo đường link mới. <a href="https://fit-studio-pro-55kg.netlify.app/" target="_blank" rel="noopener">Mở bản cũ</a> → Nhật ký & cá nhân → Xuất sao lưu JSON, rồi nhập file ở phần Cá nhân của bản này.';$('personalPanel').prepend(migration);
  renderCoach();
};
const coachBegin=studioBegin;
studioBegin=function(){coachBegin();renderCoach();};
function coachMarker(ctx,p,label,dx,dy){
  ctx.save();const x=p.x+dx,y=p.y+dy;ctx.strokeStyle='#87968e';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(x,y);ctx.stroke();
  ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#39534b';ctx.font='bold 8px Arial';ctx.textAlign='center';ctx.fillText(label,x,y+3);ctx.restore();
}
const coachSide=renderSideAnatomical,coachFront=renderFrontOrOverheadAnatomical;
const coachedBandTypes=['overhead_press','bent_row','seated_row','bicep_curl','rdl','squat','lunge'];
function renderCoachedBand(ctx,ox,vw,vh,ex,t,front){
  athleteStage(ctx,ox,vw,vh,ex,front?'Chính diện • Vị trí hai tay':'Góc ngang • Biên độ chuyển động',()=>{
    const type=ex.animType,press=type==='overhead_press';
    let hip=pt(166,120),shoulder=pt(168,70),feet=[pt(153,210),pt(183,210)],knees,shoulders,hands,elbows;
    if(type==='seated_row'){
      hip=pt(114,204);shoulder=pt(114,146);feet=[pt(201,208),pt(207,204)];
      knees=feet.map((f,i)=>athleteBend(pt(hip.x+(i?3:-3),hip.y),f,47,47,-1));
      shoulders=[pt(shoulder.x-2,shoulder.y-2),shoulder];hands=[pt(165-36*t,163),pt(169-36*t,168)];
      elbows=hands.map((h,i)=>athleteBend(shoulders[i],h,31,31,1));
    }else{
      if(type==='squat'){hip=pt(166-25*t,139+29*t);shoulder=pt(hip.x+6+15*t,hip.y-59);}
      if(type==='bent_row'){hip=pt(149,139);shoulder=pt(211,110);}
      if(type==='rdl'){
        // Keep the legs nearly extended: motion comes from the hip, not a squat.
        hip=pt(159-12*t,120);feet=[pt(153,210),pt(169,210)];
        shoulder=pt(hip.x+3+50*t,hip.y-59+35*t);
      }
      if(type==='lunge'){hip=pt(167,143+24*t);shoulder=pt(169,hip.y-59);feet=[pt(118,209),pt(217,210)];}
      knees=feet.map((f,i)=>athleteBend(pt(hip.x+(i?5:-5),hip.y),f,47,45,type==='lunge'&&i===0?1:-1));
      shoulders=front?[pt(shoulder.x-23,shoulder.y),pt(shoulder.x+23,shoulder.y)]:[pt(shoulder.x-4,shoulder.y-2),shoulder];
      if(press){hands=front?[pt(137+5*t,76-43*t),pt(199-5*t,76-43*t)]:[pt(176-8*t,76-43*t),pt(183-8*t,79-43*t)];elbows=shoulders.map((s,i)=>pt(s.x+(front?(i?21:-21):25)*(1-t),s.y+23-46*t));}
      else if(type==='bicep_curl'){
        elbows=shoulders.map((s,i)=>pt(s.x+(front?(i?6:-6):2),s.y+30));hands=elbows.map((e,i)=>{const a=.65-t*2.05;return pt(e.x+(front?(i?1:-1):1)*Math.cos(a)*29,e.y+Math.sin(a)*29);});
      }else if(type==='bent_row'){
        hands=shoulders.map(s=>pt(s.x+3-44*t,s.y+58-27*t));elbows=shoulders.map(s=>pt(s.x+1-43*t,s.y+29-8*t));
      }else if(type==='squat'){
        hands=shoulders.map(s=>pt(s.x+12,s.y+4));elbows=shoulders.map(s=>pt(s.x+14,s.y+27));
      }else {elbows=shoulders.map(s=>pt(s.x+5,s.y+29));hands=shoulders.map(s=>pt(s.x+8,s.y+57));}
      elbows=hands.map((h,i)=>athleteBend(shoulders[i],h,31,31,1));
    }
    const anchors=type==='lunge'?[feet[1],feet[1]]:feet;
    // A closed loop: two visible strands, a lower anchored section and an upper bight.
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#c55045';ctx.lineWidth=2.8;ctx.beginPath();
    ctx.moveTo(anchors[0].x,anchors[0].y);ctx.lineTo(hands[0].x,hands[0].y);
    ctx.quadraticCurveTo((hands[0].x+hands[1].x)/2,Math.min(hands[0].y,hands[1].y)-7,hands[1].x,hands[1].y);
    ctx.lineTo(anchors[1].x,anchors[1].y);ctx.lineTo(anchors[0].x,anchors[0].y);ctx.stroke();ctx.restore();
    for(let i=0;i<2;i++)athleteLeg(ctx,pt(hip.x+(front?(i?11:-11):(i?3:-3)),hip.y),knees[i],feet[i],i===0&&!front);
    athleteArm(ctx,shoulders[0],elbows[0],hands[0],true);athleteTorso(ctx,hip,shoulder,front?23:13,front);athleteHead(ctx,shoulder,hip,front);athleteArm(ctx,shoulders[1],elbows[1],hands[1]);
    // Contact section is placed below the sole, never floating next to the character.
    if(type!=='seated_row')drawRoundedRect(ctx,anchors[0].x-5,212,Math.max(10,anchors[1].x-anchors[0].x+10),3,1,'#c55045',null);
    coachMarker(ctx,mixPt(anchors[0],anchors[1],.5),'1',-27,-8);coachMarker(ctx,hands[1],'2',30,-8);
    ctx.fillStyle='#6b7c73';ctx.font='9px Arial';ctx.textAlign='center';ctx.fillText(type==='seated_row'?'1: Dây qua đế giày   •   2: Hai tay nắm dây':'1: Đoạn dây dưới giày   •   2: Hai tay nắm dây',170,242);ctx.textAlign='left';
  });
}
renderSideAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return coachedBandTypes.includes(ex.animType)?renderCoachedBand(ctx,ox,vw,vh,ex,t,false):coachSide(ctx,ox,vw,vh,ex,t,clock);};
renderFrontOrOverheadAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return coachedBandTypes.includes(ex.animType)?renderCoachedBand(ctx,ox,vw,vh,ex,t,ex.animType==='overhead_press'||ex.animType==='bicep_curl'):coachFront(ctx,ox,vw,vh,ex,t,clock);};
const coachPlan=applyTrainingPlan;
applyTrainingPlan=function(){
  coachPlan();
  if(personal.profile!=='basic'){
    const hinge=(sets,day)=>({id:`ppl6_${day}_rdl`,name:'Gập hông với dây đỏ (Romanian Deadlift)',equip:'Dây vòng đỏ dài • Giẫm hai chân',muscle:'Đùi sau • Mông',sets,reps:'10–15 lần',durationSec:50,restSec:90,animType:'rdl',boardColor:'none'});
    MORNING_DAYS[2].exercises=MORNING_DAYS[2].exercises.map(e=>e.animType==='glute_bridge'?hinge(3,2):e);
    MORNING_DAYS[5].exercises=MORNING_DAYS[5].exercises.map(e=>e.animType==='lunge'?hinge(2,5):e);
  }
  for(const day of [...MORNING_DAYS,...EVENING_DAYS])day.exercises.forEach((ex,i)=>{
    const g=COACH_GUIDES[ex.animType];if(!g)return;
    if(ex.animType==='glute_bridge'){ex.name='Nâng hông trên thảm';ex.equip='Tay không • Thảm tập';}
    if(ex.animType==='calf_raise'){ex.name='Nhón gót đứng';ex.equip='Tay không • Có thể chạm tường giữ thăng bằng';}
    if(ex.animType==='squat'){ex.name='Squat với dây vòng đỏ';ex.equip='Dây vòng đỏ dài • Giẫm hai chân, giữ trước vai';}
    if(ex.animType==='seated_row')ex.equip='Dây vòng đỏ dài • Vòng qua đế giày';
    if(ex.animType==='pull_apart'){ex.equip='Dây vòng đỏ dài • Hai tay, không điểm neo';ex.muscle='Vai sau • Bả vai';}
    ex.formTip=[...g.setup,g.start,g.effort,g.return].join(' ');ex.mistakeTip=g.check;
    ex.name=`${i+1}. ${ex.name.replace(/^\d+\.\s*/,'')}`;
  });
};
const coachBreath=updateBreathUI;
updateBreathUI=function(type,t,cycle){coachBreath(type,t,cycle);if(type==='rdl'&&appState.poseMode==='motion'&&$('breathText'))$('breathText').textContent=cycle>=.5?'THỞ RA KHI ĐỨNG LÊN':'HÍT VÀO KHI GẬP HÔNG';};
