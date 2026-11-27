/* Overhead board view: fixed hand contacts, symmetrical shoulder movement, dorsal anatomy. */
const previousFrontView=renderFrontOrOverheadAnatomical;
renderFrontOrOverheadAnatomical=function(ctx,ox,vw,vh,ex,t,clock){
  if(ex.animType!=='pushup')return previousFrontView(ctx,ox,vw,vh,ex,t,clock);
  renderBoardAthlete(ctx,ox,vw,vh,ex,t,clock);
};
function boardContacts(ex){
  const color=appState.selectedBoardColor||ex.boardColor||'blue',info=BOARD_COLOR_INFO[color]||BOARD_COLOR_INFO.blue;
  const variant=info.variants[appState.selectedVariantIndex||0]||info.variants[0];
  const bx=74,by=57,bw=232,bh=bw*310/1004;
  const map=key=>pt(bx+BOARD_HOLES[key].x/1004*bw,by+BOARD_HOLES[key].y/310*bh);
  const left=variant.leftHoles.map(map),right=variant.rightHoles.map(map);
  return {color,info,variant,bx,by,bw,bh,left,right,hands:[mixPt(...left,.5),mixPt(...right,.5)]};
}
function overheadPalm(ctx,a,b){
  const center=mixPt(a,b,.5);ctx.save();ctx.translate(center.x,center.y);ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  ctx.fillStyle=ATHLETE.skinLight;ctx.beginPath();ctx.roundRect(-7,-7,14,14,5);ctx.fill();
  ctx.strokeStyle='#b97f5e';ctx.lineWidth=.7;for(let x=-3;x<=3;x+=3){ctx.beginPath();ctx.moveTo(x,-5);ctx.lineTo(x,3);ctx.stroke();}
  ctx.restore();
}
function boardHandle(ctx,points){
  ctx.save();ctx.lineCap='round';ctx.strokeStyle='#1f3b42';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);ctx.lineTo(points[1].x,points[1].y);ctx.stroke();
  ctx.strokeStyle='#91d2d6';ctx.lineWidth=7;ctx.stroke();
  points.forEach(p=>{ctx.fillStyle='#d9f2ed';ctx.beginPath();ctx.arc(p.x,p.y,2,0,Math.PI*2);ctx.fill();});ctx.restore();
}
function renderBoardAthlete(ctx,ox,vw,vh,ex,t,clock){
  const scale=Math.min(vw/380,vh/680)*.98;
  ctx.save();ctx.beginPath();ctx.rect(ox,0,vw,vh);ctx.clip();ctx.translate(ox+(vw-380*scale)/2,(vh-680*scale)/2);ctx.scale(scale,scale);
  const c=boardContacts(ex),cx=190,kneeMode=appState.difficulty==='knee';
  const shoulderY=181-t*8,hipY=350-t*3;
  const shoulders=[pt(cx-66,shoulderY),pt(cx+66,shoulderY)],hips=[pt(cx-25,hipY),pt(cx+25,hipY)];
  const flare=c.color==='green'?8:c.color==='red'?18:34;
  const elbows=c.hands.map((hand,i)=>pt((hand.x+shoulders[i].x)/2+(i?1:-1)*(7+t*flare),(hand.y+shoulderY)/2+23*t));
  ctx.fillStyle='#60756c';ctx.font='600 12px Inter, sans-serif';ctx.textAlign='center';ctx.fillText('NHÌN TỪ TRÊN • TAY GIỮ CỐ ĐỊNH',cx,19);
  ctx.font='600 11px Inter, sans-serif';
  ctx.fillText(`TRÁI: ${c.variant.leftHoles.map(k=>BOARD_HOLES[k].label).join(' – ')}`,110,43);
  ctx.fillText(`PHẢI: ${c.variant.rightHoles.map(k=>BOARD_HOLES[k].label).join(' – ')}`,270,43);
  // Neutral mat and soft shadow provide depth without a distracting grid.
  drawRoundedRect(ctx,103,166,174,440,28,'#e6ece2',null);
  ctx.fillStyle='rgba(41,67,56,.09)';ctx.beginPath();ctx.ellipse(cx,350,81,219,0,0,Math.PI*2);ctx.fill();
  const image=PRELOADED_IMAGES['board-topdown.jpg'];
  ctx.save();ctx.shadowColor='rgba(20,40,30,.18)';ctx.shadowBlur=9;ctx.shadowOffsetY=4;
  drawRoundedRect(ctx,c.bx-2,c.by-2,c.bw+4,c.bh+4,9,'#24312e',null);ctx.restore();
  if(image?.naturalWidth){ctx.save();ctx.beginPath();ctx.roundRect(c.bx,c.by,c.bw,c.bh,7);ctx.clip();ctx.drawImage(image,c.bx,c.by,c.bw,c.bh);ctx.restore();}
  boardHandle(ctx,c.left);boardHandle(ctx,c.right);
  // Legs and shoes viewed from above. A knee-supported pose has visibly folded shins.
  const knees=[pt(cx-31,463),pt(cx+31,463)];
  const ankles=kneeMode?[pt(cx-47,511),pt(cx+47,511)]:[pt(cx-30,578),pt(cx+30,578)];
  for(let i=0;i<2;i++){
    if(kneeMode)drawRoundedRect(ctx,knees[i].x-21,knees[i].y-12,42,28,9,'#c5d3c4',null);
    athleteLimb(ctx,hips[i],knees[i],19,13,ATHLETE.skin);
    athleteLimb(ctx,knees[i],ankles[i],12,7,ATHLETE.skin);
    athleteLimb(ctx,hips[i],mixPt(hips[i],knees[i],.47),22,18,ATHLETE.shorts,true);
    ctx.save();ctx.translate(ankles[i].x,ankles[i].y);ctx.rotate(kneeMode?(i?.3:-.3):0);
    drawRoundedRect(ctx,-10,-3,20,29,8,'#f6f2e8','#aab9ae',1);
    ctx.strokeStyle='#a5b6a7';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-5,8);ctx.lineTo(5,8);ctx.stroke();ctx.restore();
  }
  drawRoundedRect(ctx,cx-46,hipY-15,92,34,14,ATHLETE.shorts,null);
  athleteTorso(ctx,pt(cx,hipY),pt(cx,shoulderY),66,true);
  // Back of neck and head. No frontal face or side-profile shoe in an overhead view.
  athleteLimb(ctx,pt(cx,shoulderY-1),pt(cx,shoulderY-24),8,7,ATHLETE.skin);
  ctx.fillStyle=ATHLETE.skin;ctx.beginPath();ctx.ellipse(cx,shoulderY-37,22,25,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#293339';ctx.beginPath();ctx.ellipse(cx,shoulderY-41,22,23,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#465158';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx-2,shoulderY-41,13,3.7,5.2);ctx.stroke();
  // Both arms remain attached to the same hand contacts throughout the repetition.
  for(let i=0;i<2;i++){
    athleteLimb(ctx,shoulders[i],elbows[i],12,8,ATHLETE.skin);
    athleteLimb(ctx,elbows[i],c.hands[i],8,5,ATHLETE.skin);
    athleteLimb(ctx,shoulders[i],mixPt(shoulders[i],elbows[i],.32),14,12,ATHLETE.shirt,true);
    overheadPalm(ctx,i?c.right[0]:c.left[0],i?c.right[1]:c.left[1]);
  }
  // Elbow sweep is shown outside the body; the selected holes remain visible on the board.
  const phase=clock%2800/2800,lowering=phase<.5;
  if(!appState.poseMode||appState.poseMode==='motion'){
    for(let i=0;i<2;i++){
      const e=elbows[i],sign=i?1:-1;
      drawMotionArrow(ctx,e.x+sign*19,e.y-9,e.x+sign*(lowering?35:8),e.y+(lowering?10:-16),'#5e8274','');
    }
  }
  ctx.textAlign='center';ctx.fillStyle='#365c5b';ctx.font='600 12px Inter, sans-serif';
  ctx.fillText(kneeMode?'Chống gối • Giữ vai – hông – gối thẳng hàng':'Thẳng người • Giữ vai – hông – gót thẳng hàng',cx,628);
  ctx.fillStyle='#6a7c71';ctx.font='11px Inter, sans-serif';ctx.fillText('Tay bám tay cầm • Khuỷu tay di chuyển đối xứng',cx,649);
  ctx.textAlign='left';ctx.restore();
}
const previousCameraRecommendation=getRecommendedCameraForExercise;
getRecommendedCameraForExercise=function(ex){return ex.animType==='pushup'?'front':previousCameraRecommendation(ex);};
function sizeExerciseCamera(){
  const canvas=$('biomechCanvas'),ex=getCurrentExercise();if(!canvas||!ex)return;
  const mode=appState.cameraView==='auto'?getRecommendedCameraForExercise(ex):appState.cameraView;
  const mobile=window.innerWidth<640;
  canvas.parentElement.style.height=ex.animType==='pushup'?(mode==='front'?(mobile?'600px':'580px'):mode==='split'?(mobile?'880px':'650px'):'340px'):(mode==='split'&&mobile?'620px':'340px');
  if($('camBtn_front'))$('camBtn_front').textContent=ex.animType==='pushup'?'Trên • tay & bàn':'Chính diện / Trên';
}
const previousSetCamera=setCameraView;
setCameraView=function(mode){previousSetCamera(mode);sizeExerciseCamera();};
const previousLoadBoardExercise=loadCurrentExerciseIntoSimulator;
loadCurrentExerciseIntoSimulator=function(){previousLoadBoardExercise();sizeExerciseCamera();};
function toggleAllBoardLabels(){appState.showAllBoardLabels=!appState.showAllBoardLabels;renderBoardDiagram();if($('allHolesBtn'))$('allHolesBtn').textContent=appState.showAllBoardLabels?'Chỉ hiện lỗ đang dùng':'Hiện mã tất cả lỗ';}
const previousBoardDiagram=renderBoardDiagram;
renderBoardDiagram=function(){previousBoardDiagram();const layer=$('boardHolesLayer');if(!layer)return;
  layer.querySelectorAll('g').forEach(g=>{
    const active=g.classList.contains('hole-pulse'),label=g.querySelector('text');
    if(label){label.style.display=active||appState.showAllBoardLabels?'':'none';label.setAttribute('font-size',active?'30':'25');
      if(active){const hole=Object.values(BOARD_HOLES).find(h=>h.label===label.textContent);if(hole)label.setAttribute('y',String(hole.y+(hole.y<155?-41:53)));
        label.setAttribute('paint-order','stroke');label.setAttribute('stroke','#0f172a');label.setAttribute('stroke-width','5');label.setAttribute('stroke-linejoin','round');}
    }
    if(active){const circles=g.querySelectorAll('circle');if(circles[0])circles[0].setAttribute('r','35');if(circles[1])circles[1].setAttribute('r','31');}
  });
};
function openBoardZoom(){
  const panel=$('boardZoomContent');panel.innerHTML=$('interactiveBoardSvg').outerHTML.replace(/\sid="[^"]*"/g,'');
  const svg=panel.querySelector('svg');svg.style.width='900px';svg.style.maxWidth='none';svg.style.height='auto';
  $('boardZoomSummary').textContent=$('holeCoordSummary').textContent;$('boardZoom').showModal();
}
const previousMountBoardUI=mountTrainingUI;
mountTrainingUI=function(){
  previousMountBoardUI();
  const tools=document.createElement('div');tools.className='board-tools';tools.innerHTML='<button id="allHolesBtn" onclick="toggleAllBoardLabels()">Hiện mã tất cả lỗ</button><button onclick="openBoardZoom()">Phóng lớn bàn & tay cầm</button><span>Mã T/P theo hai nửa ảnh. Tay cầm xanh nhạt nối cặp lỗ đang chọn.</span>';
  $('boardDetailDesc').before(tools);
  const dialog=document.createElement('dialog');dialog.id='boardZoom';dialog.innerHTML='<div class="board-zoom-header"><strong>Bàn & vị trí tay cầm</strong><button onclick="document.getElementById(\'boardZoom\').close()">Đóng</button></div><p id="boardZoomSummary"></p><p>Vuốt ngang để xem hai nửa bàn ở kích thước lớn.</p><div id="boardZoomContent"></div>';document.body.append(dialog);
  renderBoardDiagram();sizeExerciseCamera();window.addEventListener('resize',sizeExerciseCamera);
};
