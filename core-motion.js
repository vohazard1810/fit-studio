/* Core demonstrations use explicit contact points and fixed bone lengths. */
const CORE_MOTION_TYPES=['crunch','reverse_crunch','heel_touch','plank'];
const corePolar=(p,len,a)=>pt(p.x+len*Math.cos(a),p.y+len*Math.sin(a));
const coreEase=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10);};
function getMotionPeriod(ex){return CORE_MOTION_TYPES.includes(ex.animType)?6000:4000;}
function getMotionAmount(ex,cycle){
  if(ex.animType==='plank')return 0;
  if(ex.animType==='heel_touch')return cycle<.5?coreEase(cycle*2):1-coreEase((cycle-.5)*2);
  if(cycle<.12)return 0;if(cycle<.4)return coreEase((cycle-.12)/.28);if(cycle<.5)return 1;
  if(cycle<.92)return 1-coreEase((cycle-.5)/.42);return 0;
}
COACH_GUIDES.reverse_crunch={setup:['Nằm ngửa trên thảm, hai tay cạnh thân để giữ thăng bằng.','Co hông và gối, đưa gối về trên hông; không lấy đà bằng cách quăng chân.'],start:'Gối ở trên hông, gối co khoảng góc vuông. Vai và đầu tựa thảm.',effort:'Thở ra, cuộn chậu về phía sườn để nhấc hông lên một đoạn nhỏ. Giữ góc gối gần như không đổi.',return:'Hạ hông chậm tới thảm, dừng khi gối về trên hông. Không thả chân ra xa để lấy đà.',check:'Động tác là cuộn chậu, không phải đá chân lên cao. Nếu khó kiểm soát, chỉ tập nghiêng chậu nhẹ trước.',diagram:'floor',camera:'side',action:'Cuộn hông lên'};
COACH_GUIDES.crunch={...COACH_GUIDES.crunch,setup:['Nằm ngửa, co gối và đặt vững hai bàn chân trên thảm.','Hai tay đưa trước ngực, không kéo sau đầu. Nhìn chếch lên, cằm không ép sát ngực.'],start:'Vai tựa thảm, chậu và bàn chân giữ yên.',effort:'Thở ra và cuộn vai khỏi thảm một đoạn nhỏ. Không ngồi bật cả thân lên.',return:'Hạ vai chậm về thảm. Giữ chân và chậu ở vị trí cũ.',check:'Chỉ nâng phần vai; không giật cổ hoặc dùng chân kéo thân.',action:'Cuộn vai lên'};
COACH_GUIDES.heel_touch={...COACH_GUIDES.heel_touch,setup:['Nằm ngửa, co gối và đặt hai bàn chân gần mông ở vị trí bạn có thể với tới.','Nâng vai nhẹ, hai tay cạnh thân. Không kéo cổ hoặc xoay chậu để chạm gót.'],start:'Vai nâng nhẹ, chậu và hai bàn chân giữ yên. Tay trái hướng về gót trái.',effort:'Nghiêng thân có kiểm soát để tay phải tiến về gót phải, rồi đổi bên. Không cần cố chạm nếu phải giật người.',return:'Đổi bên chậm, giữ mức nâng vai ổn định; không nằm xuống rồi bật dậy giữa mỗi lần.',check:'Góc trên cho thấy đổi bên và vị trí tay; không thể hiện độ nâng vai. Mỗi bên 1 lần, không cộng hai bên khi ghi.',camera:'front',action:'Chạm bên phải'};
const coreSources={crunch:'https://www.acefitness.org/resources/everyone/exercise-library/body-part/abs/rectus-abdominus%28abs%29/',reverse_crunch:'https://www.acefitness.org/resources/everyone/exercise-library/76/reverse-crunch/',plank:'https://www.acefitness.org/resources/everyone/blog/6593/top-25-at-home-exercises/'};
function corePose(type,t){
  t=Math.max(0,Math.min(1,t));
  let hip=pt(173,202),rib,shoulder,knees=[],feet=[],shoulders=[],elbows=[],hands=[];
  if(type==='heel_touch'){
    const lean=(t*2-1)*.17;hip=pt(176,158);rib=corePolar(hip,24,-Math.PI/2+lean*.45);shoulder=corePolar(rib,26,-Math.PI/2+lean);
    feet=[pt(151,188),pt(201,188)];
    for(let i=0;i<2;i++){
      const h=pt(hip.x+(i?10:-10),hip.y),s=pt(shoulder.x+(i?17:-17),shoulder.y);
      // Top projection: knees bend toward the ceiling, not out into a frog pose.
      knees.push(pt(hip.x+(i?18:-18),174));shoulders.push(s);
      const active=i?t:1-t,target=mixPt(pt(s.x+(i?12:-12),s.y+44),feet[i],active);
      const dx=target.x-s.x,dy=target.y-s.y,scale=Math.min(1,66/Math.hypot(dx,dy));hands.push(pt(s.x+dx*scale,s.y+dy*scale));elbows.push(athleteBend(s,hands[i],34,33,i?-1:1));
    }
  }else if(type==='plank'){
    const toe=pt(64,214);shoulder=pt(245,176);hip=mixPt(toe,shoulder,.54);rib=mixPt(hip,shoulder,.5);
    feet=[toe,pt(69,211)];knees=[mixPt(hip,toe,.5),mixPt(hip,feet[1],.5)];
    shoulders=[pt(241,174),shoulder];elbows=[pt(244,209),pt(248,212)];hands=[pt(278,209),pt(282,212)];
  }else{
    if(type==='reverse_crunch'){shoulder=pt(107,202);rib=pt(139,202);hip=corePolar(rib,34,-.48*t);}
    else{rib=corePolar(hip,34,Math.PI+.08+.2*t);shoulder=corePolar(rib,32,Math.PI+.06+.5*t);}
    for(let i=0;i<2;i++){
      const h=pt(hip.x+(i?2:-2),hip.y-(i?2:0));
      if(type==='reverse_crunch'){const k=corePolar(h,48,-Math.PI/2-.22*t);knees.push(k);feet.push(corePolar(k,46,-.22*t));}
      else{feet.push(pt(246+(i?4:0),209-(i?3:0)));knees.push(athleteBend(h,feet[i],48,46,-1));}
      const s=pt(shoulder.x+(i?2:-2),shoulder.y-(i?2:0));shoulders.push(s);
      hands.push(type==='reverse_crunch'?pt(s.x+58,s.y+4):pt(rib.x+6,rib.y-13));elbows.push(athleteBend(s,hands[i],30,29,-1));
    }
  }
  return {hip,rib,shoulder,knees,feet,shoulders,elbows,hands,top:type==='heel_touch'};
}
function coreStroke(ctx,a,b,width,color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
function coreHead(ctx,p,type){
  const a=Math.atan2(p.shoulder.y-p.rib.y,p.shoulder.x-p.rib.x),neck=corePolar(p.shoulder,7,a),head=corePolar(p.shoulder,19,a);
  coreStroke(ctx,p.shoulder,neck,7,'#d4a17e');ctx.fillStyle='#e8b997';ctx.beginPath();ctx.ellipse(head.x,head.y,9,11,p.top?0:a,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#263b43';ctx.beginPath();
  if(p.top){ctx.moveTo(head.x-9,head.y+1);ctx.bezierCurveTo(head.x-11,head.y-14,head.x+11,head.y-14,head.x+9,head.y+1);ctx.lineTo(head.x+5,head.y-5);ctx.quadraticCurveTo(head.x,head.y-10,head.x-5,head.y-4);}
  else{ctx.moveTo(head.x-8,head.y-4);ctx.bezierCurveTo(head.x-15,head.y+7,head.x+6,head.y+15,head.x+7,head.y+5);ctx.quadraticCurveTo(head.x-4,head.y+10,head.x-8,head.y-4);}
  ctx.closePath();ctx.fill();
  if(!p.top){const face=type==='plank'?1:-1;ctx.fillStyle='#e8b997';ctx.beginPath();ctx.moveTo(head.x+4,head.y);ctx.lineTo(head.x+8,head.y+face*7);ctx.lineTo(head.x,head.y+face*6);ctx.fill();ctx.fillStyle='#314244';ctx.beginPath();ctx.arc(head.x+4,head.y+face*3,.9,0,Math.PI*2);ctx.fill();}
}
function coreBody(ctx,p){
  // A continuous curved shirt, with the two spine segment lengths retained.
  const top=p.top,w=top?16:11;ctx.fillStyle='#356960';ctx.beginPath();
  if(top){ctx.moveTo(p.hip.x-10,p.hip.y+4);ctx.bezierCurveTo(p.rib.x-w,p.rib.y,p.shoulder.x-w-2,p.shoulder.y+10,p.shoulder.x-w,p.shoulder.y);ctx.quadraticCurveTo(p.shoulder.x,p.shoulder.y-5,p.shoulder.x+w,p.shoulder.y);ctx.bezierCurveTo(p.shoulder.x+w+2,p.shoulder.y+10,p.rib.x+w,p.rib.y,p.hip.x+10,p.hip.y+4);}
  else{ctx.moveTo(p.hip.x,p.hip.y+8);ctx.bezierCurveTo(p.rib.x,p.rib.y+11,p.shoulder.x,p.shoulder.y+9,p.shoulder.x-1,p.shoulder.y+7);ctx.quadraticCurveTo(p.shoulder.x-9,p.shoulder.y-3,p.shoulder.x,p.shoulder.y-9);ctx.bezierCurveTo(p.rib.x,p.rib.y-12,p.rib.x+12,p.rib.y-10,p.hip.x,p.hip.y-9);}
  ctx.closePath();ctx.fill();coreStroke(ctx,p.hip,mixPt(p.hip,p.rib,.22),top?22:18,'#273e49');
}
function renderCoreMotion(ctx,ox,vw,vh,ex,t){
  const p=corePose(ex.animType,t),top=p.top;
  ctx.save();ctx.beginPath();ctx.rect(ox,0,vw,vh);ctx.clip();
  const worldHeight=top?240:180,offsetY=top?12:90,scale=Math.min(vw/320,vh/worldHeight)*.94;
  ctx.translate(ox+(vw-320*scale)/2-15*scale,(vh-worldHeight*scale)/2-offsetY*scale);ctx.scale(scale,scale);
  ctx.fillStyle='#e3e9dc';ctx.beginPath();ctx.roundRect(37,top?62:213,282,top?171:9,top?18:4);ctx.fill();
  ctx.font='10px Arial';ctx.fillStyle='#607a6b';ctx.textAlign='center';ctx.fillText(top?'GÓC TRÊN · TAY TRÁI / PHẢI':ex.animType==='plank'?'GIỮ TĨNH · THỞ ĐỀU':'GÓC NGANG · CUỘN NHỎ, HẠ CHẬM',175,top?32:104);
  for(let i=1;i>=0;i--){
    const h=pt(p.hip.x+(top?(i?10:-10):(i?2:-2)),p.hip.y-(top?0:i?2:0)),shade=i?'#b99c85':'#d5a282';
    coreStroke(ctx,h,p.knees[i],top?13:15,shade);coreStroke(ctx,p.knees[i],p.feet[i],top?9:10,shade);coreStroke(ctx,h,mixPt(h,p.knees[i],.45),top?16:18,i?'#51646a':'#273e49');
    coreStroke(ctx,p.feet[i],pt(p.feet[i].x+(top?0:10),p.feet[i].y+2),top?11:8,'#f5f0e6');
    coreStroke(ctx,p.shoulders[i],p.elbows[i],8,shade);coreStroke(ctx,p.elbows[i],p.hands[i],6,shade);
  }
  coreBody(ctx,p);coreHead(ctx,p,ex.animType);
  coreStroke(ctx,p.shoulders[0],p.elbows[0],8,'#d5a282');coreStroke(ctx,p.elbows[0],p.hands[0],6,'#e8b997');
  if(top){ctx.fillStyle='#9d6746';ctx.font='bold 10px Arial';ctx.fillText('TRÁI',73,150);ctx.fillText('PHẢI',277,150);}
  const note=ex.animType==='reverse_crunch'?'Vai tựa thảm · Cuộn chậu, không quăng chân':ex.animType==='crunch'?'Hai bàn chân giữ yên · Không kéo cổ':top?'Chậu và bàn chân giữ yên · Đổi bên chậm':'Điểm tựa: cẳng tay và mũi chân · Không nhấp hông';
  ctx.fillStyle='#607a6b';ctx.font='9px Arial';ctx.fillText(note,175,252);ctx.textAlign='left';ctx.restore();
}
const coreSidePrevious=renderSideAnatomical,coreFrontPrevious=renderFrontOrOverheadAnatomical;
renderSideAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return CORE_MOTION_TYPES.includes(ex.animType)?renderCoreMotion(ctx,ox,vw,vh,ex,t):coreSidePrevious(ctx,ox,vw,vh,ex,t,clock);};
renderFrontOrOverheadAnatomical=function(ctx,ox,vw,vh,ex,t,clock){return CORE_MOTION_TYPES.includes(ex.animType)?renderCoreMotion(ctx,ox,vw,vh,ex,t):coreFrontPrevious(ctx,ox,vw,vh,ex,t,clock);};
const coreCoachPrevious=renderCoach;
renderCoach=function(){
  coreCoachPrevious();const ex=getCurrentExercise();if(!CORE_MOTION_TYPES.includes(ex.animType)||!$('coachPanel'))return;
  const note=document.createElement('div');note.className='kit-core-note';note.innerHTML=`<b>${ex.optional?'TỐI NHẸ · CÓ THỂ BỎ QUA':'BỤNG CHÍNH · 4 DẠNG ĐỘNG TÁC'}</b><p>“Trên / dưới” là vùng nhấn mạnh của cùng cơ thẳng bụng. Chạm gót nhấn mạnh bụng bên; plank tập giữ thân. Không cần làm mọi hiệp tới mức không nổi.</p>${coreSources[ex.animType]?`<a href="${coreSources[ex.animType]}" target="_blank" rel="noopener">Đối chiếu ảnh và hướng dẫn người thật từ ACE ↗</a>`:''}`;$('coachPanel').append(note);
  if(ex.animType==='heel_touch'){$('camBtn_side').disabled=true;$('camBtn_front').textContent='Nhìn tay từ trên';$('coachStep1').textContent='2. Bên trái';$('coachStep2').textContent='3. Bên phải';}
  if(ex.animType==='plank'){$('coachStep2').textContent='3. Giữ tĩnh';$('coachStep4').textContent='▶ Xem giữ tư thế';}
};
const coreMountPrevious=mountTrainingUI;
mountTrainingUI=function(){coreMountPrevious();const review=document.querySelector('.kit-audit');if(review){for(const node of review.querySelectorAll('p'))if(node.textContent.startsWith('Bụng →'))node.remove();const p=document.createElement('p');p.innerHTML='<b>Bụng đủ 4 dạng, không tập nặng mỗi tối</b>Cuộn vai, cuộn hông ngược, chạm gót và plank. T2–4–6: mỗi bài 2 hiệp; T3–5–7: bản nhẹ tùy chọn 1 hiệp, hoặc nghỉ. Chủ nhật nghỉ. Nếu còn mỏi hoặc giảm khả năng giữ thân, bỏ tối nhẹ trước.';review.append(p);}};
const coreBreathPrevious=updateBreathUI;
updateBreathUI=function(type,t,cycle){coreBreathPrevious(type,t,cycle);if(!$('breathText')||appState.poseMode!=='motion')return;if(type==='plank')$('breathText').textContent='GIỮ THÂN · THỞ ĐỀU';else if(type==='heel_touch')$('breathText').textContent='ĐỔI BÊN CHẬM · THỞ ĐỀU';else if(['crunch','reverse_crunch'].includes(type))$('breathText').textContent=cycle<.5?'THỞ RA KHI CUỘN LÊN':'HÍT VÀO KHI HẠ CHẬM';};
