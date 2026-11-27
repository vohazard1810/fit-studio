/* ============================================================================
 * E-KING SPORT HOME TRAINING — BỘ MÔ PHỎNG GIẢI PHẪU ĐA GÓC THÔNG MINH (SMART CAMERA)
 * - Khắc phục triệt để hạn chế của góc nhìn trên xuống cũ:
 *   Thay vì chỉ vẽ 1 hình tròn và 2 vạch tay khó hiểu như bản cũ, Góc Chính Diện / Trên Xuống
 *   mới vẽ ĐẦY ĐỦ TOÀN THÂN NHÂN VẬT GIẢI PHẪU (Đầu, Cổ, 2 Vai, Lồng ngực/Bụng 6 múi,
 *   Cơ liên sườn 2 bên, Hông, 2 Đùi, 2 Cẳng chân, 2 Bàn chân & Dụng cụ).
 * - Hệ thống SMART CAMERA:
 *   + Tự động chọn góc nhìn thấy rõ chuyển động nhất cho từng bài (Ví dụ: Bài Nghiêng lườn
 *     chạm gót chân 2 bên `heel_touch` và Kéo giãn dây ngang ngực `pull_apart` tự động mở
 *     Góc Chính Diện / Trên Xuống hoặc 2 Góc để thấy rõ chuyển động qua lại Trái - Phải).
 *   + Người tập cũng có thể bấm chuyển tự do giữa: [Góc Tự Động] • [Góc Ngang] • [Chính Diện / Trên] • [2 Góc].
 * ============================================================================ */

const PRELOADED_IMAGES = {};
['gripper-pose-1.jpg', 'gripper-pose-2.jpg', 'gripper-pose-3.jpg', 'gripper-pose-4.jpg', 'gripper-pose-5.jpg', 'board-topdown.jpg'].forEach(src => {
  const img = new Image();
  img.src = src;
  PRELOADED_IMAGES[src] = img;
});

function drawAnatomicalSegment(ctx, x1, y1, x2, y2, rStart, rMid, rEnd, fillStyle, strokeStyle = '#1e293b', lineW = 1.6) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const angle = Math.atan2(dy, dx);

  ctx.save();
  ctx.translate(x1, y1);
  ctx.rotate(angle);

  ctx.beginPath();
  ctx.moveTo(0, -rStart);
  ctx.quadraticCurveTo(len * 0.45, -rMid, len, -rEnd);
  ctx.arc(len, 0, rEnd, -Math.PI / 2, Math.PI / 2);
  ctx.quadraticCurveTo(len * 0.45, rMid, 0, rStart);
  ctx.arc(0, 0, rStart, Math.PI / 2, -Math.PI / 2);
  ctx.closePath();

  ctx.fillStyle = fillStyle;
  ctx.fill();
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineW;
    ctx.stroke();
  }
  ctx.restore();
}

function drawRoundedRect(ctx, x, y, w, h, r, fill, stroke, strokeW = 1.5) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = strokeW; ctx.stroke(); }
  ctx.restore();
}

function drawJointDot(ctx, x, y, r = 4.2, fill = '#ffffff', stroke = '#334155') {
  ctx.save();
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawClearAthleteHead(ctx, hx, hy, angleRad = 0, r = 12.5) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(angleRad);

  ctx.fillStyle = '#f8d5b8';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(0, -1, r + 0.5, Math.PI * 0.92, Math.PI * 1.95);
  ctx.quadraticCurveTo(r * 0.4, -r * 0.55, -r * 0.95, -r * 0.15);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(r * 0.48, 0.5, 1.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// Vẽ Đầu nhân vật nhìn chính diện / từ trên xuống (Có khuôn mặt, tóc, 2 mắt, 2 tai rõ ràng)
function drawFrontAthleteHead(ctx, hx, hy, tiltAngle = 0, r = 12) {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(tiltAngle);

  // 2 Tai
  ctx.fillStyle = '#f8d5b8';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(-r - 1.5, 0, 3, 0, Math.PI * 2);
  ctx.arc(r + 1.5, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Khuôn mặt
  ctx.fillStyle = '#f8d5b8';
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tóc trán
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(0, -1, r + 0.4, Math.PI * 1.08, Math.PI * 1.92);
  ctx.quadraticCurveTo(0, -r * 0.35, -r * 0.95, -r * 0.25);
  ctx.closePath();
  ctx.fill();

  // 2 Mắt
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-4, 0.5, 1.5, 0, Math.PI * 2);
  ctx.arc(4, 0.5, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSportShoe(ctx, fx, fy, angleRad = 0) {
  ctx.save();
  ctx.translate(fx, fy);
  ctx.rotate(angleRad);
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(-8, -6, 23, 9, [4, 7, 2, 2]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(-8.5, 2, 24, 3.2, 1.5);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMotionArrow(ctx, x1, y1, x2, y2, color = '#ef4444', label = '') {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.translate(x2, y2);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-7, -4);
  ctx.lineTo(-7, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (label) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = 'bold 9.5px Inter, sans-serif';
    ctx.fillText(label, (x1 + x2) * 0.5 + 6, (y1 + y2) * 0.5 + 3);
    ctx.restore();
  }
}

function updateBreathUI(animType, t) {
  const dot = document.getElementById('breathDot');
  const txt = document.getElementById('breathText');
  if (!dot || !txt) return;

  if (animType === 'plank' || animType === 'gripper_5') {
    dot.className = 'w-2 h-2 rounded-full bg-amber-500 animate-ping';
    txt.className = 'text-amber-700 font-bold text-xs';
    txt.textContent = animType === 'gripper_5' ? 'GỒNG GIỮ TĨNH • THỞ ĐỀU' : 'SIẾT BỤNG • THỞ ĐỀU';
    return;
  }

  const isPullOrSqueeze = [
    'pull_apart', 'seated_row', 'bicep_curl', 'glute_bridge', 'calf_raise',
    'crunch', 'leg_raise', 'heel_touch',
    'gripper_1', 'gripper_2', 'gripper_3', 'gripper_4'
  ].includes(animType);

  if (isPullOrSqueeze) {
    if (t > 0.48) {
      dot.className = 'w-2 h-2 rounded-full bg-rose-600';
      txt.className = 'text-rose-700 font-bold text-xs';
      txt.textContent = 'THỞ RA (PHÁT LỰC)';
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-blue-600';
      txt.className = 'text-blue-700 font-bold text-xs';
      txt.textContent = 'HÍT VÀO (NHẢ CHẬM)';
    }
  } else {
    if (t > 0.48) {
      dot.className = 'w-2 h-2 rounded-full bg-blue-600';
      txt.className = 'text-blue-700 font-bold text-xs';
      txt.textContent = 'HÍT VÀO (HẠ NGƯỜI)';
    } else {
      dot.className = 'w-2 h-2 rounded-full bg-rose-600';
      txt.className = 'text-rose-700 font-bold text-xs';
      txt.textContent = 'THỞ RA (ĐẨY LÊN)';
    }
  }
}

// Xác định góc nhìn khuyên dùng tốt nhất cho từng bài tập khi ở chế độ 'auto'
function getRecommendedCameraForExercise(ex) {
  const type = (ex && ex.animType) || 'pushup';
  // Các bài có chuyển động sang 2 bên (Nghiêng lườn chạm gót chân, Kéo dây ngang ngực)
  // -> Cần Góc Chính Diện / Trên Xuống để thấy rõ chuyển động qua lại Trái - Phải!
  if (type === 'heel_touch' || type === 'pull_apart') {
    return 'front';
  }
  return 'side';
}

// ============================================================================
// 1. GÓC NGANG GIẢI PHẪU (SIDE ANATOMICAL VIEW) — 360 x 230
// ============================================================================
// Illustrated athlete. Coordinates describe joints; joints are never drawn as hardware.
const ATHLETE = { skin: '#d89e78', skinLight: '#efbd95', shirt: '#517c78', shorts: '#293b4c', shoe: '#f4f0e7' };
const pt = (x, y) => ({ x, y });
const mixPt = (a, b, t) => pt(a.x + (b.x-a.x)*t, a.y + (b.y-a.y)*t);

// Two-bone inverse kinematics preserves segment length as the torso moves.
function athleteBend(a, b, upper, lower, side = 1) {
  const dx=b.x-a.x, dy=b.y-a.y, raw=Math.hypot(dx,dy)||0.001;
  const d=Math.min(raw,upper+lower-0.001);
  const along=(upper*upper-lower*lower+d*d)/(2*d);
  const height=Math.sqrt(Math.max(0,upper*upper-along*along));
  return pt(a.x+dx/raw*along-dy/raw*height*side, a.y+dy/raw*along+dx/raw*height*side);
}
function athleteLimb(ctx,a,b,r1,r2,color,shade=false) {
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
  ctx.save(); ctx.translate(a.x,a.y); ctx.rotate(Math.atan2(dy,dx));
  const g=ctx.createLinearGradient(0,-r1,0,r1);
  g.addColorStop(0,color); g.addColorStop(0.5,color); g.addColorStop(1,shade?'#243744':'#b87f5e');
  ctx.fillStyle=g; ctx.beginPath();
  ctx.moveTo(0,-r1); ctx.bezierCurveTo(len*.35,-r1,len*.72,-r2,len,-r2);
  ctx.arc(len,0,r2,-Math.PI/2,Math.PI/2);
  ctx.bezierCurveTo(len*.65,r2,len*.3,r1,0,r1); ctx.arc(0,0,r1,Math.PI/2,Math.PI*1.5);
  ctx.fill(); ctx.restore();
}
function athleteLeg(ctx,hip,knee,ankle,far=false) {
  ctx.save(); if(far)ctx.globalAlpha=.68;
  athleteLimb(ctx,hip,knee,9,6.5,ATHLETE.skin);
  athleteLimb(ctx,knee,ankle,6.5,3.5,ATHLETE.skin);
  athleteLimb(ctx,hip,mixPt(hip,knee,.57),10,8,ATHLETE.shorts,true);
  athleteShoe(ctx,ankle); ctx.restore();
}
function athleteArm(ctx,shoulder,elbow,hand,far=false) {
  ctx.save(); if(far)ctx.globalAlpha=.7;
  athleteLimb(ctx,shoulder,elbow,5.5,4,ATHLETE.skin);
  athleteLimb(ctx,elbow,hand,4,2.8,ATHLETE.skin);
  // Short sleeve blends into the shoulder, instead of an outlined ball joint.
  athleteLimb(ctx,shoulder,mixPt(shoulder,elbow,.28),6.8,6,ATHLETE.shirt,true);
  athleteLimb(ctx,mixPt(elbow,hand,.94),pt(hand.x+2,hand.y+1),3,3,ATHLETE.skinLight);
  ctx.restore();
}
function athleteShoe(ctx,a,angle=0) {
  ctx.save();ctx.translate(a.x,a.y);ctx.rotate(angle);
  ctx.fillStyle=ATHLETE.shoe;ctx.beginPath();
  ctx.moveTo(-5,-4);ctx.quadraticCurveTo(1,-7,5,-2);ctx.lineTo(12,1);
  ctx.quadraticCurveTo(16,2,14,5);ctx.lineTo(-6,5);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#6b8583';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-5,5);ctx.lineTo(14,5);ctx.stroke();
  ctx.strokeStyle='#c1bcb2';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(2,-1);ctx.lineTo(6,1);ctx.stroke();ctx.restore();
}
function athleteTorso(ctx,hip,shoulder,width=12,front=false) {
  const len=Math.hypot(shoulder.x-hip.x,shoulder.y-hip.y);
  ctx.save();ctx.translate(hip.x,hip.y);ctx.rotate(Math.atan2(shoulder.y-hip.y,shoulder.x-hip.x)+Math.PI/2);
  const g=ctx.createLinearGradient(-width,0,width,0);g.addColorStop(0,'#365c5b');g.addColorStop(.55,ATHLETE.shirt);g.addColorStop(1,'#739b91');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-width*.76,4);
  ctx.bezierCurveTo(-width*.92,-len*.3,-width*.78,-len*.65,-width,-len+4);
  ctx.quadraticCurveTo(-width*.7,-len-3,-5,-len-1);ctx.quadraticCurveTo(0,-len+6,5,-len-1);
  ctx.quadraticCurveTo(width*.7,-len-3,width,-len+4);
  ctx.bezierCurveTo(width*.78,-len*.65,width*.92,-len*.3,width*.76,4);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(227,242,230,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(width*.45,-len*.7);ctx.quadraticCurveTo(width*.2,-len*.3,width*.45,-6);ctx.stroke();
  ctx.fillStyle='#d9e7d8';ctx.beginPath();ctx.roundRect(front?7:2,-len+13,5,2,1);ctx.fill();
  ctx.restore();
}
function athleteHead(ctx,shoulder,hip,front=false) {
  const angle=Math.atan2(shoulder.y-hip.y,shoulder.x-hip.x)+Math.PI/2;
  ctx.save();ctx.translate(shoulder.x,shoulder.y);ctx.rotate(angle);
  athleteLimb(ctx,pt(0,-1),pt(0,-10),3.7,3.2,ATHLETE.skin);
  ctx.translate(0,-18);ctx.fillStyle=ATHLETE.skinLight;ctx.beginPath();ctx.ellipse(0,0,8,10,0,0,Math.PI*2);ctx.fill();
  // Jaw, ear, nose and hair give a human profile at small screen sizes.
  if(!front){ctx.beginPath();ctx.moveTo(6,-2);ctx.lineTo(10,2);ctx.lineTo(6,4);ctx.fill();}
  ctx.fillStyle='#293039';ctx.beginPath();ctx.moveTo(-8,2);ctx.bezierCurveTo(-13,-12,5,-16,9,-5);
  ctx.quadraticCurveTo(1,-7,-2,-3);ctx.lineTo(-5,3);ctx.closePath();ctx.fill();
  ctx.fillStyle='#c58e6a';ctx.beginPath();ctx.ellipse(-4,2,2.3,3,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#293039';ctx.beginPath();ctx.arc(front?-3:5,-.5,.8,0,Math.PI*2);if(front){ctx.moveTo(4,-.5);ctx.arc(3,-.5,.8,0,Math.PI*2);}ctx.fill();ctx.restore();
}
function athleteBand(ctx,points) {
  ctx.save();ctx.strokeStyle='#c9544b';ctx.lineWidth=2.7;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();ctx.restore();
}
function athleteStage(ctx,ox,vw,vh,ex,view,draw) {
  ctx.save();ctx.beginPath();ctx.rect(ox,0,vw,vh);ctx.clip();
  const scale=Math.min(vw/340,vh/250)*.97;
  ctx.translate(ox+(vw-340*scale)/2,(vh-250*scale)/2);ctx.scale(scale,scale);
  if((ex.animType||'').startsWith('gripper_')) {renderRealGripperWithSim(ctx,340,250,ex,0.5,0);ctx.restore();return;}
  ctx.fillStyle='#8b9690';ctx.font='500 9px Inter, sans-serif';ctx.fillText(view.toUpperCase(),18,19);
  ctx.fillStyle='rgba(74,99,89,.1)';ctx.beginPath();ctx.ellipse(170,222,112,7,0,0,Math.PI*2);ctx.fill();
  drawRoundedRect(ctx,48,215,244,6,3,'#d5dfd5',null);
  draw();ctx.restore();
}
function renderSideAnatomical(ctx,ox,vw,vh,ex,t,clock) {
  if((ex.animType||'').startsWith('gripper_')) {
    ctx.save();const s=Math.min(vw/360,vh/230);ctx.translate(ox+(vw-360*s)/2,(vh-230*s)/2);ctx.scale(s,s);renderRealGripperWithSim(ctx,360,230,ex,t,clock);ctx.restore();return;
  }
  athleteStage(ctx,ox,vw,vh,ex,'Góc ngang',()=>{
    const type=ex.animType||'pushup',floor=210;
    let hip=pt(165,130),shoulder=pt(168,73),ankle=pt(174,floor),knee,elbow,hand,farHip,farKnee,farAnkle;
    if(type==='pushup'||type==='plank') {
      const kneeling=type==='pushup'&&window.appState?.difficulty==='knee';
      const anchor=pt(kneeling?120:57,209), sy=type==='plank'?153:126+t*37;
      shoulder=pt(252,sy);hip=mixPt(anchor,shoulder,kneeling?.45:.56);
      ankle=pt(kneeling?66:57,205);knee=kneeling?anchor:mixPt(hip,ankle,.53);
      if(type==='plank'){elbow=pt(255,207);hand=pt(285,207);}
      else {hand=pt(266,197);elbow=athleteBend(shoulder,hand,39,38,1);
        drawRoundedRect(ctx,235,211,61,5,2,'#35454b',null);drawRoundedRect(ctx,258,198,20,5,2,'#608d9d',null);}
    } else if(['crunch','heel_touch','glute_bridge','leg_raise'].includes(type)) {
      shoulder=pt(91,203);hip=pt(163,203);ankle=pt(259,209);knee=pt(211,161);
      if(type==='glute_bridge'){hip=pt(163,203-t*43);knee=pt(211,161);}
      if(type==='crunch'||type==='heel_touch'){shoulder=pt(91+t*12,203-t*27);}
      if(type==='leg_raise'){const a=.12+t*1.4;knee=pt(hip.x+49*Math.cos(a),hip.y-49*Math.sin(a));ankle=pt(hip.x+96*Math.cos(a),hip.y-96*Math.sin(a));}
      hand=pt(156,210);elbow=mixPt(shoulder,hand,.5);
      if(type==='crunch'){elbow=pt(shoulder.x-7,shoulder.y-26);hand=pt(shoulder.x-15,shoulder.y-14);}
      farHip=pt(hip.x+4,hip.y-3);farKnee=pt(knee.x+7,knee.y-5);farAnkle=pt(ankle.x+7,ankle.y-3);
    } else if(type==='seated_row') {
      hip=pt(119,201);shoulder=pt(119-t*3,138);knee=pt(183,188);ankle=pt(249,205);
      hand=pt(223-t*87,161);elbow=athleteBend(shoulder,hand,36,37,1);athleteBand(ctx,[ankle,hand]);
    } else {
      if(type==='squat') {hip=pt(170-t*33,130+t*34);shoulder=pt(hip.x+5+t*18,hip.y-58);}
      if(type==='calf_raise'){ankle=pt(174,floor-t*11);hip=pt(165,130-t*11);shoulder=pt(168,73-t*11);}
      if(type==='lunge'){
        ankle=pt(218,210);hip=pt(166,138+t*27);shoulder=pt(168,hip.y-58);
        farHip=pt(hip.x-3,hip.y);farAnkle=pt(103,207);farKnee=athleteBend(farHip,farAnkle,49,49,1);
      } else {farHip=pt(hip.x-5,hip.y-1);farAnkle=pt(ankle.x-14,ankle.y-1);farKnee=athleteBend(farHip,farAnkle,47,45,-1);}
      knee=athleteBend(hip,ankle,47,45,-1);
      elbow=pt(shoulder.x+1,shoulder.y+31);hand=pt(elbow.x+27,elbow.y+9);
      if(type==='bicep_curl'){const a=.6-t*2.15;hand=pt(elbow.x+31*Math.cos(a),elbow.y+31*Math.sin(a));athleteBand(ctx,[ankle,hand]);}
      if(type==='squat'){elbow=pt(shoulder.x+12,shoulder.y+26);hand=pt(shoulder.x+12,shoulder.y+3);athleteBand(ctx,[ankle,pt(shoulder.x-6,shoulder.y+2),hand]);}
      if(type==='lunge'){hand=pt(hip.x+14,hip.y+5);athleteBand(ctx,[ankle,hand]);}
      if(type==='pull_apart'){elbow=pt(shoulder.x+22-t*20,shoulder.y+3);hand=pt(shoulder.x+52-t*48,shoulder.y+3);athleteBand(ctx,[pt(shoulder.x+45,hand.y),hand]);}
    }
    if(farHip)athleteLeg(ctx,farHip,farKnee,farAnkle,true);
    athleteLeg(ctx,hip,knee,ankle);athleteTorso(ctx,hip,shoulder,12);athleteHead(ctx,shoulder,hip);
    athleteArm(ctx,shoulder,elbow,hand);
  });
}
function renderFrontOrOverheadAnatomical(ctx,ox,vw,vh,ex,t,clock) {
  if((ex.animType||'').startsWith('gripper_'))return renderSideAnatomical(ctx,ox,vw,vh,ex,t,clock);
  const type=ex.animType||'pushup';
  // These movements need depth to convey the exercise; retain a useful side view.
  
  athleteStage(ctx,ox,vw,vh,ex,type==='heel_touch'||type==='pushup'||type==='plank'?'Từ trên xuống':'Chính diện',()=>{
    let hip=pt(170,136),shoulder=pt(170,79),feet=[pt(142,210),pt(198,210)];
    let knees=[pt(146,173),pt(194,173)],hands,elbows,shoulders;
    if(['heel_touch','crunch','glute_bridge','leg_raise'].includes(type)) {
      drawRoundedRect(ctx,105,32,130,188,12,'#dce5dc',null);
      const sway=type==='heel_touch'?Math.sin(clock*Math.PI*2/2800):0,bend=sway*.35;
      hip=pt(170,131);shoulder=pt(170+Math.sin(bend)*54,131-Math.cos(bend)*54);
      feet=[pt(142,182),pt(198,182)];knees=[pt(140,158),pt(200,158)];
      if(type==='leg_raise'){feet.forEach(f=>f.y-=t*48);knees.forEach(k=>k.y-=t*20);}
      if(type==='crunch'){shoulder.y+=t*7;}
      if(type==='glute_bridge'){hip.y-=t*8;}
      shoulders=[pt(shoulder.x-22,shoulder.y),pt(shoulder.x+22,shoulder.y)];
      hands=[mixPt(pt(132,154),pt(136,179),Math.max(0,-sway)),mixPt(pt(208,154),pt(204,179),Math.max(0,sway))];
      if(type==='crunch')hands=[pt(shoulder.x-13,shoulder.y-11),pt(shoulder.x+13,shoulder.y-11)];
      elbows=hands.map((h,i)=>{const e=mixPt(shoulders[i],h,.52);e.x+=i?6:-6;return e;});
      // Soft contact halo signals the heel being reached, without mechanical dots.
      ctx.fillStyle='rgba(197,84,75,.18)';ctx.beginPath();ctx.ellipse(sway<0?136:204,179,type==='heel_touch'?12:0,9,0,0,Math.PI*2);ctx.fill();
    } else if(type==='pushup'||type==='plank') {
      const info=BOARD_COLOR_INFO[window.appState?.selectedBoardColor||ex.boardColor||'blue'];
      const variant=info.variants[window.appState?.selectedVariantIndex||0]||info.variants[0];
      const image=PRELOADED_IMAGES['board-topdown.jpg'];
      if(type==='pushup'&&image?.naturalWidth)ctx.drawImage(image,63,31,214,66);
      const hole=(key)=>pt(63+BOARD_HOLES[key].x/1004*214,31+BOARD_HOLES[key].y/310*66);
      hands=type==='pushup'?[mixPt(hole(variant.leftHoles[0]),hole(variant.leftHoles[1]),.5),mixPt(hole(variant.rightHoles[0]),hole(variant.rightHoles[1]),.5)]:[pt(146,69),pt(194,69)];
      shoulder=pt(170,102-t*7);hip=pt(170,157-t*4);feet=[pt(157,210),pt(183,210)];knees=[pt(157,185),pt(183,185)];
      shoulders=[pt(146,shoulder.y),pt(194,shoulder.y)];
      const flare=(window.appState?.selectedBoardColor==='green'?5:18)+t*8;
      elbows=[pt(Math.min(hands[0].x-8,146-flare),86),pt(Math.max(hands[1].x+8,194+flare),86)];
    } else {
      const drop=type==='squat'?t*34:0,lift=type==='calf_raise'?t*10:0;
      hip.y+=drop-lift;shoulder.y+=drop-lift;feet.forEach(f=>f.y-=lift);
      knees=[pt(142-t*(type==='squat'?10:0),174+drop*.3-lift),pt(198+t*(type==='squat'?10:0),174+drop*.3-lift)];
      shoulders=[pt(148,shoulder.y),pt(192,shoulder.y)];
      hands=[pt(132,shoulder.y+54),pt(208,shoulder.y+54)];elbows=[pt(135,shoulder.y+28),pt(205,shoulder.y+28)];
      if(type==='pull_apart'){
        const spread=12+Math.sin(t*Math.PI/2)*88;
        hands=[pt(170-spread,shoulder.y+5),pt(170+spread,shoulder.y+5)];
        elbows=[mixPt(shoulders[0],hands[0],.53),mixPt(shoulders[1],hands[1],.53)];
      }
      if(type==='seated_row'){hip.y=166;shoulder.y=109;shoulders=[pt(148,109),pt(192,109)];knees=[pt(139,186),pt(201,186)];hands=[pt(139,136+t*14),pt(201,136+t*14)];elbows=[pt(129,139),pt(211,139)];}
      if(type==='lunge'){knees[0].y+=t*15;feet[1].y-=15;}
      if(type==='bicep_curl')hands=[pt(132,shoulder.y+54-t*48),pt(208,shoulder.y+54-t*48)];
      if(type==='squat')hands=[pt(154,shoulder.y+8),pt(186,shoulder.y+8)];
    }
    athleteLeg(ctx,pt(hip.x-11,hip.y),knees[0],feet[0]);athleteLeg(ctx,pt(hip.x+11,hip.y),knees[1],feet[1]);
    athleteTorso(ctx,hip,shoulder,24,true);athleteHead(ctx,shoulder,hip,true);
    athleteArm(ctx,shoulders[0],elbows[0],hands[0]);athleteArm(ctx,shoulders[1],elbows[1],hands[1]);
    if(type==='pull_apart')athleteBand(ctx,hands);
    if(type==='bicep_curl'||type==='squat'){athleteBand(ctx,[feet[0],hands[0]]);athleteBand(ctx,[feet[1],hands[1]]);}
    if(type==='heel_touch'){
      ctx.fillStyle='#63736a';ctx.font='500 9px Inter, sans-serif';ctx.textAlign='center';ctx.fillText('Luân phiên chạm gót trái · phải',170,242);ctx.textAlign='left';
    }
  });
}

function renderExerciseViewport(ctx, w, h, ex, t, clock) {
  const mode = (window.appState && window.appState.cameraView) || 'auto';
  const effectiveMode = mode === 'auto' ? getRecommendedCameraForExercise(ex) : mode;

  if (effectiveMode === 'split' && !(ex.animType || '').startsWith('gripper_')) {
    if (w < 460) {
      // Màn hình dọc điện thoại: Xếp Trên (Góc Ngang) / Dưới (Chính Diện - Trên Xuống)
      const topH = Math.round(h * 0.5);
      renderSideAnatomical(ctx, 0, w, topH, ex, t, clock);

      ctx.save();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(12, topH);
      ctx.lineTo(w - 12, topH);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(0, topH);
      renderFrontOrOverheadAnatomical(ctx, 0, w, h - topH, ex, t, clock);
      ctx.restore();
    } else {
      const halfW = Math.round(w * 0.52);
      renderSideAnatomical(ctx, 0, halfW, h, ex, t, clock);

      ctx.save();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(halfW, 12);
      ctx.lineTo(halfW, h - 12);
      ctx.stroke();
      ctx.restore();

      renderFrontOrOverheadAnatomical(ctx, halfW, w - halfW, h, ex, t, clock);
    }
  } else if (effectiveMode === 'front') {
    renderFrontOrOverheadAnatomical(ctx, 0, w, h, ex, t, clock);
  } else {
    renderSideAnatomical(ctx, 0, w, h, ex, t, clock);
  }
}

// ============================================================================
// MÔ PHỎNG 05 BÀI TẬP KÌM BÓP TAY ĐỎ-ĐEN: ẢNH THẬT THẾ CẦM + MÔ PHỎNG KÌM ĐỎ-ĐEN
// ============================================================================
function renderRealGripperWithSim(ctx, vw, vh, ex, t, clock) {
  const poseIdx = ex.poseIndex || 1;
  const imgName = ex.image || `gripper-pose-${poseIdx}.jpg`;
  const img = PRELOADED_IMAGES[imgName];
  const squeeze = ex.animType === 'gripper_5' ? (0.88 + Math.sin(clock * 0.015) * 0.04) : t;
  const currentRes = (window.appState && window.appState.gripperResistance) || ex.gripperRecommendedLevel || 45;

  const cardX = 12;
  const cardY = 14;
  const cardW = 148;
  const cardH = vh - 28;

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 10, '#ffffff', '#cbd5e1', 1.5);

  if (img && img.complete && img.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cardX + 4, cardY + 24, cardW - 8, cardH - 30, 7);
    ctx.clip();
    ctx.drawImage(img, cardX + 4, cardY + 24, cardW - 8, cardH - 30);
    ctx.restore();
  }

  drawRoundedRect(ctx, cardX + 6, cardY + 5, cardW - 12, 16, 4, '#dc2626', null, 0);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9.5px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`ẢNH THẬT • THẾ CẦM SỐ 0${poseIdx}`, cardX + cardW * 0.5, cardY + 16);
  ctx.textAlign = 'left';

  const simCX = 262;
  const simCY = 104;

  ctx.save();
  ctx.translate(simCX, simCY);
  if (poseIdx === 2) {
    ctx.rotate(Math.PI);
  }

  drawRoundedRect(ctx, -46, -68, 86, 36, 7, '#1e293b', '#0f172a', 2);
  drawRoundedRect(ctx, 40, -58, 16, 16, 3, '#0f172a', '#334155', 1.2);
  drawRoundedRect(ctx, -38, -62, 70, 24, 4, '#090d16', '#475569', 1);

  const springStretch = 1 + squeeze * 0.18;
  for (let i = 0; i < 6; i++) {
    const sx = -33 + i * 7.2 * springStretch;
    drawRoundedRect(ctx, sx, -60, 4.2, 20, 1.5, '#dc2626', '#fca5a5', 0.8);
  }
  drawRoundedRect(ctx, 18, -61, 9, 22, 2, '#cbd5e1', '#64748b', 1);

  drawRoundedRect(ctx, -28, -33, 46, 20, 5, '#1e293b', '#0f172a', 1.5);
  drawJointDot(ctx, -15, -23, 5.5, '#f8fafc', '#0f172a');
  drawJointDot(ctx, 4, -23, 5.5, '#f8fafc', '#0f172a');

  ctx.save();
  ctx.rotate(0.22);
  drawRoundedRect(ctx, -20, -14, 17, 68, 6, '#1e293b', '#0f172a', 1.5);
  drawRoundedRect(ctx, -21, -8, 13, 58, 5, '#dc2626', '#991b1b', 1);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-12, -14);
  ctx.lineTo(14 - squeeze * 12, 12);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  const triggerAngle = -0.26 + squeeze * 0.34;
  ctx.translate(14, -14);
  ctx.rotate(triggerAngle);
  drawRoundedRect(ctx, -7, 0, 16, 68, 6, '#1e293b', '#0f172a', 1.5);
  drawRoundedRect(ctx, -2, 6, 12, 58, 5, '#dc2626', '#991b1b', 1);
  drawJointDot(ctx, 1, 20, 3, '#e2e8f0', '#0f172a');

  for (let f = 0; f < 4; f++) {
    drawRoundedRect(ctx, 7, 10 + f * 13, 14, 9, 4.5, '#f8d5b8', '#b45309', 1);
  }
  ctx.restore();

  ctx.restore();

  const pct = Math.round(squeeze * 100);
  const kgNow = Math.round((currentRes * pct) / 100);
  const barX = 172;
  const barY = vh - 26;
  const barW = 174;

  drawRoundedRect(ctx, barX, barY, barW, 11, 5.5, '#e2e8f0', '#cbd5e1', 1);
  drawRoundedRect(ctx, barX, barY, Math.max(8, (barW * pct) / 100), 11, 5.5, '#dc2626', null, 0);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 9.5px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`ĐỘ ÉP CÒ KÌM: ${pct}% (~${kgNow}/${currentRes} KG)`, barX + barW * 0.5, barY - 5);
  ctx.textAlign = 'left';
}


