/* Illustrations state the grip explicitly; they do not infer band tension from colour. */
const kitOldDiagram=coachDiagram;
coachDiagram=function(ex,g){
  if(g.diagram==='ot77_barbell')return `<svg viewBox="0 0 600 200" role="img" aria-label="Tạ đòn OT77 lắp thanh nối giữa và siết chặt khóa ren hai đầu"><rect x="220" y="90" width="160" height="20" rx="6" fill="#c8322b"/><path d="M70 100h460" stroke="#1e252a" stroke-width="11" stroke-linecap="round"/><g fill="#1d2226"><rect x="92" y="54" width="20" height="92" rx="4"/><rect x="116" y="62" width="18" height="76" rx="4"/><rect x="466" y="62" width="18" height="76" rx="4"/><rect x="488" y="54" width="20" height="92" rx="4"/></g><g fill="#c8322b"><rect x="74" y="84" width="14" height="32" rx="3"/><rect x="512" y="84" width="14" height="32" rx="3"/></g><g fill="#263f45" font-family="Arial" font-size="16" text-anchor="middle"><text x="300" y="34" font-weight="bold">TẠ ĐÒN OT77 (THANH NỐI 14–20 KG)</text><text x="300" y="176">Vặn chặt khớp nối đỏ ở giữa &amp; 2 khóa ren đầu tạ trước khi nâng</text></g></svg>`;
  if(g.diagram==='ot77_dumbbells')return `<svg viewBox="0 0 600 200" role="img" aria-label="Hai tạ tay đa năng OT77 lắp cân bánh tạ và siết khóa ren"><g fill="#d9a977" stroke="#866b51" stroke-width="2"><rect x="120" y="65" width="60" height="64" rx="23"/><rect x="420" y="65" width="60" height="64" rx="23"/></g><g stroke="#1e252a" stroke-linecap="round"><path d="M84 100h132m168 0h132" stroke-width="12"/></g><g fill="#1d2226"><rect x="86" y="64" width="24" height="72" rx="5"/><rect x="190" y="64" width="24" height="72" rx="5"/><rect x="386" y="64" width="24" height="72" rx="5"/><rect x="490" y="64" width="24" height="72" rx="5"/></g><g fill="#c8322b"><rect x="74" y="84" width="10" height="32" rx="2"/><rect x="216" y="84" width="10" height="32" rx="2"/><rect x="374" y="84" width="10" height="32" rx="2"/><rect x="516" y="84" width="10" height="32" rx="2"/></g><g fill="#263f45" font-family="Arial" font-size="16" text-anchor="middle"><text x="150" y="38" font-weight="bold">TAY TRÁI · OT77</text><text x="450" y="38" font-weight="bold">TAY PHẢI · OT77</text><text x="300" y="176">Lắp bánh tạ cân 2 bên • Siết chặt 4 khóa ren đỏ trước mỗi hiệp</text></g></svg>`;
  if(g.diagram==='ot77_single')return `<svg viewBox="0 0 600 200" role="img" aria-label="Một quả tạ tay OT77 lắp chắc khóa ren"><path d="M210 100h180" stroke="#1e252a" stroke-width="14" stroke-linecap="round"/><g fill="#1d2226"><rect x="224" y="56" width="28" height="88" rx="6"/><rect x="348" y="56" width="28" height="88" rx="6"/></g><g fill="#c8322b"><rect x="208" y="82" width="14" height="36" rx="3"/><rect x="378" y="82" width="14" height="36" rx="3"/></g><g fill="#263f45" font-family="Arial" font-size="16" text-anchor="middle"><text x="300" y="36" font-weight="bold">1 QUẢ TẠ TAY OT77 (6–10 KG)</text><text x="300" y="176">Siết cực chặt 2 khóa ren đỏ • Giữ chắc chắn trước khi đưa qua đầu/kéo</text></g></svg>`;
  if(g.diagram==='dumbbells')return `<svg viewBox="0 0 600 200" role="img" aria-label="Hai tạ riêng biệt, mỗi tay giữ một cán tạ 2 kg"><g fill="#d9a977" stroke="#866b51" stroke-width="2"><rect x="120" y="65" width="60" height="64" rx="23"/><rect x="420" y="65" width="60" height="64" rx="23"/></g><g stroke="#243e44" stroke-linecap="round"><path d="M95 100h110m190 0h110" stroke-width="12"/><path d="M100 76v48m100-48v48m200-48v48m100-48v48" stroke-width="19"/></g><g fill="#263f45" font-family="Arial" font-size="18" text-anchor="middle"><text x="150" y="38">TAY TRÁI · 2 kg</text><text x="450" y="38">TAY PHẢI · 2 kg</text><text x="300" y="176">Nắm kín cán; ngón cái ôm quanh cán tạ</text></g></svg>`;
  const grip=KIT_GRIPS[ex.animType];if(!grip)return kitOldDiagram(ex,g);
  const soles=ex.animType==='seated_row',one=ex.animType==='lunge';
  const palm=(x,label)=>`<g transform="translate(${x},0)"><path d="M-19 95v-27q0-14 10-14h18q12 0 12 14v30q0 16-19 16q-21 0-21-19Z" fill="#e4b485" stroke="#9e7358" stroke-width="2"/><path d="M-6 56v43m8-43v43m8-41v38" stroke="#a97758" stroke-width="2"/><path d="M-18 80q-15-18-20-7q-4 8 12 26" fill="#e4b485" stroke="#9e7358" stroke-width="2"/><text x="0" y="132" text-anchor="middle" fill="#23434a" font-size="16">${label}</text></g>`;
  return `<div class="kit-grip-count">1 vòng dây kín <span>→</span> 2 tay <span>→</span> 1 nhánh / tay</div><svg viewBox="0 0 600 300" role="img" aria-label="Sơ đồ vòng dây kín. Tay trái giữ một nhánh bên trái, tay phải giữ một nhánh bên phải. Phần nối giữa hai tay chùng; đoạn dưới đặt dưới đế giày."><path d="M170 80Q300 15 430 80" fill="none" stroke="#cf9e97" stroke-width="5" stroke-dasharray="7 6"/><path d="M170 80L205 237Q300 260 395 237L430 80" fill="none" stroke="#bb4537" stroke-width="9" stroke-linecap="round"/><g fill="#e1e7e3" stroke="#6a7e77" stroke-width="2"><rect x="225" y="185" width="${one?150:56}" height="61" rx="17"/>${one?'':'<rect x="320" y="185" width="56" height="61" rx="17"/>'}</g><path d="M205 242Q300 265 395 242" fill="none" stroke="#bb4537" stroke-width="8"/>${palm(170,'TRÁI · 1 NHÁNH')}${palm(430,'PHẢI · 1 NHÁNH')}<g font-family="Arial" font-size="15" text-anchor="middle" fill="#536b69"><text x="300" y="27">Phần nối giữa hai tay: để chùng</text><text x="300" y="284">${soles?'Vòng qua giữa đế hai giày':one?'Giẫm dưới toàn bộ đế chân trước':'Giẫm đoạn dưới bằng cả hai đế giày'}</text></g></svg><div class="kit-grip-map"><p><b>Điểm tựa</b>${escapeText(grip.anchor)}</p><p><b>Tay trái</b>${escapeText(grip.left.replace('Tay trái: ',''))}</p><p><b>Tay phải</b>${escapeText(grip.right.replace('Tay phải: ',''))}</p></div><details class="kit-closeup"><summary>Cận cảnh: “1 nhánh” là nắm thế nào?</summary><svg viewBox="0 0 600 150" role="img" aria-label="Một lớp dây đi trong lòng bàn tay, bốn ngón khép giữ dây và ngón cái nằm ngoài. Không chập đôi hay quấn dây vào cổ tay."><rect x="224" y="17" width="142" height="118" rx="38" fill="#e4b485" stroke="#9e7358" stroke-width="2"/><path d="M295 0v150" stroke="#bb4537" stroke-width="17"/><g fill="#e4b485" stroke="#9e7358" stroke-width="2"><rect x="243" y="26" width="94" height="20" rx="10"/><rect x="240" y="47" width="100" height="20" rx="10"/><rect x="240" y="68" width="100" height="20" rx="10"/><rect x="243" y="89" width="91" height="20" rx="10"/><path d="M353 95q-27-14-35-45q-3-15 10-15q15 0 35 31"/></g><g fill="#24444a" font-family="Arial" font-size="16"><text x="18" y="52">Chỉ 1 lớp dây</text><text x="385" y="92">Ngón cái khóa ngoài</text></g><path d="M134 51h137m75 40h31" stroke="#748981" fill="none"/></svg><p>${escapeText(grip.note)} Khép ngón giữ chắc, không chỉ móc đầu ngón; không quấn quanh cổ tay. Hình là sơ đồ, không thể hiện độ giãn thực.</p></details>`;
};
const kitDrawSide=renderSideAnatomical,kitDrawFront=renderFrontOrOverheadAnatomical;
const kitNewTypes=['db_press','db_lateral','db_reverse_fly','db_split_squat','db_calf','dead_bug','side_plank'];
function kitDumbbell(ctx,p,far=false){ctx.save();ctx.strokeStyle=far?'#7f9295':'#23434a';ctx.lineCap='round';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(p.x-10,p.y);ctx.lineTo(p.x+10,p.y);ctx.stroke();ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(p.x-9,p.y-5);ctx.lineTo(p.x-9,p.y+5);ctx.moveTo(p.x+9,p.y-5);ctx.lineTo(p.x+9,p.y+5);ctx.stroke();ctx.restore();}
function renderKitExercise(ctx,ox,vw,vh,ex,t,frontView){
  const type=ex.animType;
  athleteStage(ctx,ox,vw,vh,ex,['db_press','db_lateral','db_reverse_fly'].includes(type)&&frontView?'Chính diện • Hai tay cùng lúc':'Góc ngang • Tư thế và điểm tựa',()=>{
    if(type==='dead_bug'){
      const hip=pt(176,199),s=pt(118,192);athleteTorso(ctx,hip,s,12,false);
      ctx.fillStyle='#dfb086';ctx.beginPath();ctx.arc(100,193,10,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(104,185);ctx.lineTo(107,179);ctx.lineTo(110,188);ctx.fill();
      ctx.strokeStyle='#273e43';ctx.lineWidth=3;ctx.beginPath();ctx.arc(100,193,10,Math.PI*.3,Math.PI*1.2);ctx.stroke();
      const arms=[pt(119-56*t,140+40*t),pt(126,137)],knees=[pt(198,156),pt(188+28*t,156+35*t)],feet=[pt(244,157),pt(219+46*t,160+42*t)];
      athleteArm(ctx,pt(121,190),mixPt(pt(121,190),arms[0],.5),arms[0],true);athleteArm(ctx,s,mixPt(s,arms[1],.5),arms[1]);
      for(let i=0;i<2;i++)athleteLeg(ctx,hip,knees[i],feet[i],i===0);kitCanvasNote(ctx,'Duỗi một tay + chân đối diện; đổi chéo bên');return;
    }
    if(type==='side_plank'){
      const s=pt(110,136),hip=pt(174,161),knee=pt(225,183),foot=pt(255,210);
      athleteLeg(ctx,hip,knee,foot,true);athleteTorso(ctx,hip,s,14,false);athleteHead(ctx,s,hip,false);
      athleteArm(ctx,s,pt(109,202),pt(145,207));athleteArm(ctx,pt(115,136),pt(150,145),pt(176,158),true);athleteLeg(ctx,hip,pt(225,183),pt(250,207));
      kitCanvasNote(ctx,'Giữ tĩnh • Chống cẳng tay và gối • Đổi bên');return;
    }
    const front=['db_press','db_lateral','db_reverse_fly'].includes(type)&&frontView;
    let hip=pt(166,124),s=pt(166,65),feet=[pt(150,210),pt(181,210)],knees,hands,shoulders,elbows;
    if(type==='db_split_squat'){hip=pt(163,127+25*t);s=pt(166,68+25*t);feet=[pt(119,210),pt(221,210)];}
    if(type==='db_calf'){hip.y-=9*t;s.y-=9*t;feet=feet.map(p=>pt(p.x,p.y-7*t));}
    knees=feet.map((f,i)=>athleteBend(pt(hip.x+(i?5:-5),hip.y),f,47,45,type==='db_split_squat'&&i===0?1:-1));
    if(type==='db_reverse_fly'){
      if(front){s=pt(166,101);hip=pt(166,146);}
      else{hip=pt(149,120);s=pt(202,91);knees=feet.map((f,i)=>athleteBend(pt(hip.x+(i?5:-5),hip.y),f,47,45,-1));}
    }
    shoulders=front?[pt(s.x-22,s.y),pt(s.x+22,s.y)]:[pt(s.x-4,s.y-2),s];
    if(type==='db_press'){hands=front?[pt(132+9*t,64-43*t),pt(200-9*t,64-43*t)]:[pt(172,64-43*t),pt(179,67-43*t)];elbows=shoulders.map((p,i)=>pt(p.x+(front?(i?20:-20):23)*(1-t),p.y+22-46*t));}
    else if(type==='db_lateral'){hands=[pt(133-45*t,125-57*t),pt(199+45*t,125-57*t)];elbows=hands.map((p,i)=>pt((p.x+shoulders[i].x)/2,(p.y+shoulders[i].y)/2+4));}
    else if(type==='db_reverse_fly'){hands=front?[pt(155-70*t,161-55*t),pt(177+70*t,161-55*t)]:[pt(202-5*t,152-35*t),pt(208+5*t,155-35*t)];elbows=hands.map((p,i)=>pt((p.x+shoulders[i].x)/2,(p.y+shoulders[i].y)/2+5));}
    else{hands=shoulders.map(p=>pt(p.x+7,p.y+61));elbows=shoulders.map(p=>pt(p.x+5,p.y+30));}
    for(let i=0;i<2;i++)athleteLeg(ctx,pt(hip.x+(i?5:-5),hip.y),knees[i],feet[i],i===0&&!front);
    athleteArm(ctx,shoulders[0],elbows[0],hands[0],true);athleteTorso(ctx,hip,s,front?22:13,front);athleteHead(ctx,s,hip,front);athleteArm(ctx,shoulders[1],elbows[1],hands[1]);hands.forEach((p,i)=>kitDumbbell(ctx,p,i===0&&!front));
    if(type==='db_calf')feet.forEach(p=>{ctx.strokeStyle='#53746c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+15,213);ctx.stroke();});
    kitCanvasNote(ctx,type==='db_split_squat'?'Mỗi tay 2 kg • Làm đủ hai chân / hiệp':'Hai tạ riêng • Mỗi tay một cán tạ 2 kg');
  });
}
function kitCanvasNote(ctx,text){ctx.fillStyle='#536c66';ctx.font='9px Arial';ctx.textAlign='center';ctx.fillText(text,170,242);ctx.textAlign='left';}
renderSideAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return kitNewTypes.includes(ex.animType)?renderKitExercise(ctx,ox,vw,vh,ex,t,ex.animType==='db_lateral'):kitDrawSide(ctx,ox,vw,vh,ex,t,clock);};
renderFrontOrOverheadAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return kitNewTypes.includes(ex.animType)?renderKitExercise(ctx,ox,vw,vh,ex,t,true):kitDrawFront(ctx,ox,vw,vh,ex,t,clock);};
const kitRenderCoach=renderCoach;
renderCoach=function(){
  kitRenderCoach();const ex=getCurrentExercise();if(!ex)return;
  if($('camBtn_side')){$('camBtn_side').disabled=ex.animType==='db_lateral';$('camBtn_side').title=ex.animType==='db_lateral'?'Dùng chính diện để thấy hai tay nâng sang bên.':'';}
  if(['db_press','db_lateral','db_reverse_fly'].includes(ex.animType)&&$('camBtn_front')){$('camBtn_front').disabled=false;$('camBtn_front').title='Vị trí hai tay';$('camBtn_front').textContent='Chính diện';}
  if(!KIT_GRIPS[ex.animType]){const small=$('coachIllustration')?.querySelector('small');if(small)small.textContent=ex.animType==='pushup'?'Sơ đồ vị trí tay cầm trên bàn thật.':coachGuide(ex)?.diagram==='dumbbells'?'Hai tạ riêng biệt; mỗi tay giữ một cán.':'Chuẩn bị thảm trên nền phẳng.';}
  if(KIT_GRIPS[ex.animType]){const small=$('coachIllustration')?.querySelector('small');if(small)small.textContent='Mỗi tay nắm một nhánh dây đơn. Không dùng đầu dây vì đây là vòng kín.';}
  if(['overhead_press','db_press'].includes(ex.animType)&&personal.kitMode==='basic_kit'&&$('coachPanel')){
    const options=document.createElement('div');options.className='kit-press-options';options.innerHTML=`<p>Dây quá căng để đưa lên vai thoải mái? Chọn hai tạ, không ép kéo dây.</p><div><button aria-pressed="${ex.animType==='overhead_press'}" onclick="kitChoosePress('band')">Dây vòng đỏ</button><button aria-pressed="${ex.animType==='db_press'}" onclick="kitChoosePress('dumbbells')">Hai tạ × 2 kg</button></div>`;$('coachPanel').prepend(options);
  }
};
function kitChoosePress(option){if(!['band','dumbbells'].includes(option))return;stopTimerInterval();personal.pressOption=option;applyTrainingPlan();renderExercisePlaylist();loadCurrentExerciseIntoSimulator();saveState();}
