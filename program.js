/* Equipment-based plan. Generic exercise prescriptions; no personal records. */
const KIT_GRIPS={
  overhead_press:{anchor:'Đoạn dưới nằm dưới hai đế giày',left:'Tay trái: nắm 1 nhánh bên trái',right:'Tay phải: nắm 1 nhánh bên phải',note:'Một vòng dây kín, hai tay cùng đẩy. Không chập đôi dây vào mỗi tay. Phần nối trên giữa hai tay để chùng.'},
  seated_row:{anchor:'Đoạn dưới vòng qua giữa hai đế giày',left:'Tay trái: nắm 1 nhánh đi từ chân trái',right:'Tay phải: nắm 1 nhánh đi từ chân phải',note:'Kéo hai tay cùng lúc. Giữ giày và dây chắc; không móc vào mũi chân. Phần nối còn lại ở giữa hai tay để chùng.'},
  bent_row:{anchor:'Giẫm đoạn dưới bằng cả hai đế giày',left:'Tay trái: nắm 1 nhánh bên trái',right:'Tay phải: nắm 1 nhánh bên phải',note:'Kéo hai tay cùng lúc, mỗi tay một lớp dây. Không gập vòng dây làm đôi để tăng lực.'},
  bicep_curl:{anchor:'Giẫm đoạn dưới bằng hai đế giày',left:'Tay trái: 1 nhánh, lòng tay ra trước',right:'Tay phải: 1 nhánh, lòng tay ra trước',note:'Hai tay cuốn cùng lúc; mỗi tay một lớp dây. Không quấn dây quanh cổ tay để rút ngắn.'},
  squat:{anchor:'Giẫm đoạn dưới bằng hai đế giày',left:'Tay trái: 1 nhánh, giữ trước vai trái',right:'Tay phải: 1 nhánh, giữ trước vai phải',note:'Phần nối trên nằm phía trước, không vòng qua cổ. Nếu dây không lên vai thoải mái, dùng squat tay không.'},
  rdl:{anchor:'Giẫm đoạn dưới bằng cả hai đế giày',left:'Tay trái: 1 nhánh ngoài chân trái',right:'Tay phải: 1 nhánh ngoài chân phải',note:'Tay giữ dây gần đùi, không cuốn vào cổ tay. Đứng lên kéo căng dây; hạ xuống dây bớt căng là bình thường.'},
  lunge:{anchor:'Chỉ đế chân trước giẫm đoạn dưới',left:'Tay trái: giữ 1 nhánh cạnh hông',right:'Tay phải: giữ 1 nhánh cạnh hông',note:'Giữ nguyên chân trước khi hạ người; xong cả hai bên mới tính một hiệp.'}
};
Object.assign(COACH_GUIDES,{
  db_press:{setup:['Mỗi tay một tạ 2 kg, nắm kín cán. Đưa tạ ngang vai, khuỷu bên dưới cổ tay.','Đứng vững và giữ sườn ổn định. Không cầm thêm dây trong biến thể này.'],start:'Tạ ở ngang vai, cổ tay thẳng; lòng bàn tay hướng về trước hoặc hơi vào nhau.',effort:'Đẩy hai tạ lên trong tầm thoải mái, không ngửa lưng để lấy đà.',return:'Hạ chậm về ngang vai. Giữ bụng ổn định và thở đều.',check:'Nếu 20 lần vẫn rất nhẹ, biến thể này sẽ hạn chế tăng tải; dùng dây khi có thể chuẩn bị thoải mái và giữ form.',diagram:'dumbbells',camera:'front',action:'Đẩy hai tạ'},
  db_lateral:{setup:['Hai tạ 2 kg: mỗi tay một tạ, ngón cái ôm quanh cán, lòng tay hướng vào đùi.','Đứng vững; khuỷu hơi mềm, hai tay hơi chếch trước thân.'],start:'Hai tạ cạnh đùi. Giữ cổ tay thẳng và vai thả xuống.',effort:'Nâng hai tay sang bên tới gần ngang vai trong tầm thoải mái; không nhún vai hoặc vung người.',return:'Hạ chậm khoảng 2 giây về cạnh đùi.',check:'Nếu phải vung thân, giảm tầm nâng hoặc tập không tạ. Không cố nâng quá vai.',diagram:'dumbbells',camera:'front',action:'Nâng ngang'},
  db_reverse_fly:{setup:['Mỗi tay một tạ 2 kg, nắm kín cán; không cầm dây cùng lúc.','Chùng gối nhẹ, gập tại hông và giữ lưng trung lập.'],start:'Hai tay thả dưới vai, lòng bàn tay hướng vào nhau; khuỷu mềm.',effort:'Mở hai tay sang bên trong tầm thoải mái, không dựng lưng hoặc nhún vai.',return:'Khép tay chậm về dưới vai, không để tạ va nhau.',check:'Nếu khó giữ hông/lưng ổn định, bỏ tạ và tập động tác không tải trước.',diagram:'dumbbells',camera:'front',action:'Mở vai sau'},
  db_split_squat:{setup:['Một chân trước, một chân sau trên hai đường song song. Không bước đổi chân trong từng lần.','Mỗi tay một tạ 2 kg cạnh hông; nếu chưa vững, bỏ tạ và chạm nhẹ tường.'],start:'Thân cao, chân trước bám sàn, gót sau nhấc tự nhiên.',effort:'Gập cả hai gối để hạ người thẳng xuống trong tầm kiểm soát được.',return:'Đạp chân trước để đứng lên. Tập đủ số lần, đổi chân rồi mới tính xong một hiệp.',check:'Gối hướng theo mũi chân; không phải chạm gối xuống sàn. Ghi số lần của bên ít hơn.',diagram:'dumbbells',camera:'side',action:'Hạ người'},
  db_calf:{setup:['Mỗi tay một tạ 2 kg cạnh thân. Đứng trên nền phẳng.','Nếu cần giữ thăng bằng, dùng một tay chạm tường và tay còn lại giữ một tạ.'],start:'Hai chân đứng vững, gối không khóa cứng.',effort:'Nhấc hai gót lên có kiểm soát, giữ trên cao khoảng 1 giây.',return:'Hạ gót chậm khoảng 2 giây. Không nảy lên ngay.',check:'Nếu 20–25 lần vẫn rất nhẹ, thử một chân có tay vịn, bỏ tạ trước. Không đứng trên mép bàn chống đẩy.',diagram:'dumbbells',camera:'side',action:'Nhón gót'},
  dead_bug:{setup:['Nằm ngửa trên thảm, đưa hai tay lên và co hông/gối khoảng góc vuông.','Không dùng tạ hay dây. Giữ lưng dưới ổn định trước khi duỗi chân.'],start:'Tay hướng lên trần, hai gối trên hông; thở đều.',effort:'Duỗi một tay ra sau đầu và chân đối diện ra xa, chỉ tới nơi lưng còn kiểm soát được.',return:'Thu về rồi đổi chéo bên. Mỗi bên một lần; ghi số lần của bên ít hơn.',check:'Nếu lưng bắt đầu võng, rút ngắn tầm duỗi hoặc chỉ chạm gót xuống thảm.',diagram:'floor',camera:'side',action:'Duỗi chéo tay chân'},
  side_plank:{setup:['Nằm nghiêng, khuỷu ngay dưới vai, hai gối co; chống cẳng tay và gối dưới.','Không đặt tạ trên hông. Xong một bên đổi sang bên kia.'],start:'Nâng hông khỏi thảm, giữ vai–hông–gối gần một đường.',effort:'Giữ tư thế, thở đều; không nín thở hoặc thả hông xoay xuống.',return:'Hạ hông có kiểm soát rồi đổi bên; ghi thời gian của bên ngắn hơn.',check:'Đây là plank nghiêng chống gối. Chỉ duỗi chân khi giữ được tư thế không đau vai/lưng.',diagram:'floor',camera:'side',action:'Giữ hông nâng'}
});
const kitPreviousPlan=applyTrainingPlan;
applyTrainingPlan=function(){
  kitPreviousPlan();
  if(personal.profile==='basic')return;
  const source=MORNING_DAYS.flatMap(d=>d.exercises),find=type=>source.find(e=>e.animType===type);
  const make=(day,type,sets,reps,extra={})=>({...(find(type)||{}),id:`kit9_${day}_${type}_${extra.boardColor||'none'}`,name:type,animType:type,boardColor:'none',equip:'Tay không • Thảm',muscle:'',sets,reps,durationSec:45,restSec:75,...extra});
  const board=(i,color,sets)=>make(i,'pushup',sets,'6–12 lần',{boardColor:color,name:color==='blue'?'Chống đẩy ngực trên bàn':'Chống đẩy thiên tay sau',equip:'Bàn E-KING • Theo sơ đồ tay cầm',muscle:'Ngực • Tay sau',restSec:90});
  const band=(i,type,sets,reps,name,muscle)=>make(i,type,sets,reps,{name,equip:'Dây vòng đỏ dài • Mỗi tay 1 nhánh',muscle,restSec:['rdl','squat','bent_row','seated_row'].includes(type)?90:75});
  const db=(i,type,sets,reps,name,muscle)=>make(i,type,sets,reps,{name,equip:'2 tạ tay × 2 kg • Mỗi tay 1 tạ',muscle,restSec:type==='db_split_squat'?90:60});
  MORNING_DAYS.forEach((d,i)=>{
    if(i===6)return;
    if(i%3===0){
      const press=personal.pressOption==='dumbbells'?db(i,'db_press',2,'12–20 lần','Đẩy vai với hai tạ','Vai trước • Tay sau'):band(i,'overhead_press',2,'8–15 lần','Đẩy vai với vòng dây','Vai trước • Tay sau');
      d.exercises=[board(i,'blue',3),board(i,'green',2),press,db(i,'db_lateral',1,'12–20 lần','Nâng tạ sang ngang','Vai giữa')];
      d.tag='Đẩy • Ưu tiên tay sau';
    }else if(i%3===1){
      const row=i===4
        ? band(i,'bent_row',3,'10–20 lần','Gập hông kéo vòng dây','Lưng • Bả vai')
        : band(i,'seated_row',3,'10–20 lần','Ngồi kéo vòng dây','Lưng xô • Lưng giữa');
      const curl=band(i,'bicep_curl',3,'10–15 lần','Cuốn tay trước với vòng dây','Tay trước');
      d.exercises=[row,curl,db(i,'db_reverse_fly',2,'12–20 lần','Mở vai sau với tạ','Vai sau'),{...GRIPPER_5_EXERCISES[0],id:`kit9_${i}_grip`,name:'Bóp kìm • Lần lượt hai tay',sets:2,reps:'10–15 lần / mỗi tay',restSec:60,optional:true}];
      d.tag='Kéo • Ưu tiên tay trước';
    }else{
      d.tag='Chân • Đùi, mông, bắp chân';
      const squat=band(i,'squat',3,'10–20 lần','Squat với vòng dây','Đùi trước • Mông');
      const hinge=band(i,'rdl',3,'10–20 lần','Gập hông với vòng dây','Đùi sau • Mông');
      const split=db(i,'db_split_squat',3,'8–15 lần / mỗi chân','Split squat với hai tạ','Đùi trước • Mông');
      const calf=db(i,'db_calf',2,'15–25 lần','Nhón gót với hai tạ','Bắp chân');
      d.exercises=[squat,hinge,calf];
      if(i===5){hinge.sets=2;d.exercises=[split,hinge,{...find('glute_bridge'),id:`kit9_${i}_bridge`,name:'Nâng hông trên thảm',sets:2,reps:'12–20 lần',equip:'Tay không • Thảm',restSec:60},calf];}
    }
    d.focus='Khởi động 5 phút • Buổi chính khoảng 30–40 phút. Giữ lại khoảng 2 lần còn làm được với form ổn định.';
  });
  EVENING_DAYS.forEach((d,i)=>{
    if(i===6){d.tag='Nghỉ tối';d.focus='Nghỉ phục hồi. Không cần tập bù bụng.';d.exercises=[restExercise('core10_sunday')];return;}
    const main=[0,3].includes(i),types=['crunch','reverse_crunch','heel_touch','plank'];
    const names={crunch:'Cuộn vai • Nhấn mạnh gập thân',reverse_crunch:'Cuộn hông ngược • Kiểm soát vùng bụng dưới',heel_touch:'Chạm gót luân phiên • Bụng bên',plank:'Plank cẳng tay • Giữ thân ổn định'};
    d.tag=main?'Bụng chính • 4 bài':'Bụng nhẹ • Tùy chọn';
    d.focus=main?'Bốn dạng động tác, mỗi bài 2 hiệp. Dừng trước khi mất tư thế. Bụng trên/dưới là vùng nhấn mạnh, không phải hai cơ tách biệt.':'Có thể bỏ qua. Nếu muốn giữ thói quen: mỗi bài 1 hiệp nhẹ, dừng xa mức hết sức. Còn mỏi hoặc ảnh hưởng buổi chính thì nghỉ.';
    d.exercises=types.map(type=>make(`pm${i}`,type,main?2:1,type==='plank'?(main?'20–30 giây':'10–15 giây'):type==='heel_touch'?(main?'10–15 lần / mỗi bên':'6–8 lần / mỗi bên'):type==='reverse_crunch'?(main?'8–12 lần':'6–8 lần'):(main?'10–15 lần':'6–8 lần'),{id:`core10_pm${i}_${type}`,name:names[type],muscle:type==='heel_touch'?'Cơ chéo bụng • Nghiêng thân':type==='plank'?'Cơ bụng phối hợp • Chống võng lưng':'Cơ thẳng bụng • Gập thân / cuộn chậu',equip:'Tay không • Thảm',restSec:main?45:30,durationSec:type==="plank"?(main?30:15):(main?40:25),optional:!main}));
  });
  for(const d of [...MORNING_DAYS,...EVENING_DAYS])d.exercises.forEach((e,n)=>{const g=COACH_GUIDES[e.animType];if(g){e.formTip=[...g.setup,g.start,g.effort,g.return].join(' ');e.mistakeTip=g.check;}if(e.animType==='bicep_curl')e.mistakeTip+=' Dây quá nặng? Dùng hai tạ 2 kg, mỗi tay một tạ; có thể tăng số lần nếu vẫn kiểm soát được.';e.name=`${n+1}. ${e.name.replace(/^\d+\.\s*/,'')}`;});
};
