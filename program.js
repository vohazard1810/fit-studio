/* Equipment-based plan with OT77 20kg adjustable dumbbell + barbell connector support. */
const KIT_GRIPS={
  overhead_press:{anchor:'Đoạn dưới nằm dưới hai đế giày',left:'Tay trái: nắm 1 nhánh bên trái',right:'Tay phải: nắm 1 nhánh bên phải',note:'Một vòng dây kín, hai tay cùng đẩy. Không chập đôi dây vào mỗi tay. Phần nối trên giữa hai tay để chùng.'},
  seated_row:{anchor:'Đoạn dưới vòng qua giữa hai đế giày',left:'Tay trái: nắm 1 nhánh đi từ chân trái',right:'Tay phải: nắm 1 nhánh đi từ chân phải',note:'Kéo hai tay cùng lúc. Giữ giày và dây chắc; không móc vào mũi chân. Phần nối còn lại ở giữa hai tay để chùng.'},
  bent_row:{anchor:'Giẫm đoạn dưới bằng cả hai đế giày',left:'Tay trái: nắm 1 nhánh bên trái',right:'Tay phải: nắm 1 nhánh bên phải',note:'Kéo hai tay cùng lúc, mỗi tay một lớp dây. Không gập vòng dây làm đôi để tăng lực.'},
  bicep_curl:{anchor:'Giẫm đoạn dưới bằng hai đế giày',left:'Tay trái: 1 nhánh, lòng tay ra trước',right:'Tay phải: 1 nhánh, lòng tay ra trước',note:'Hai tay cuốn cùng lúc; mỗi tay một lớp dây. Không quấn dây quanh cổ tay để rút ngắn.'},
  squat:{anchor:'Giẫm đoạn dưới bằng hai đế giày',left:'Tay trái: 1 nhánh, giữ trước vai trái',right:'Tay phải: 1 nhánh, giữ trước vai phải',note:'Phần nối trên nằm phía trước, không vòng qua cổ. Nếu dây không lên vai thoải mái, dùng squat tay không.'},
  rdl:{anchor:'Giẫm đoạn dưới bằng cả hai đế giày',left:'Tay trái: 1 nhánh ngoài chân trái',right:'Tay phải: 1 nhánh ngoài chân phải',note:'Tay giữ dây gần đùi, không cuốn vào cổ tay. Đứng lên kéo căng dây; hạ xuống dây bớt căng là bình thường.'},
  lunge:{anchor:'Chỉ đế chân trước giẫm đoạn dưới',left:'Tay trái: giữ 1 nhánh cạnh hông',right:'Tay phải: giữ 1 nhánh cạnh hông',note:'Giữ nguyên chân trước khi hạ người; xong cả hai bên mới tính một hiệp.'}
};

const OT77_HINTS={
  db_press:{suggest:'4–8 kg / mỗi tay',setup:'2 tạ tay OT77 · Siết chặt 4 khóa ren trước khi đưa tạ qua đầu'},
  db_lateral:{suggest:'2–4 kg / mỗi tay',setup:'Dùng luôn cặp tạ 2 kg cũ để khỏi phải tháo lắp bánh OT77'},
  db_tricep_ext:{suggest:'6–10 kg (1 quả tạ)',setup:'Lắp 1 quả tạ OT77 chắc chắn · Hai tay ôm dưới bánh tạ trên, siết khóa ren thật chặt'},
  db_row:{suggest:'8–10 kg (1 quả tạ)',setup:'Lắp 1 bên tạ OT77 nặng hơn nếu cần · Đeo găng tay để giữ lực nắm ổn định'},
  db_curl:{suggest:'5–8 kg / mỗi tay',setup:'2 tạ tay OT77 · Giữ cổ tay thẳng, siết khóa ren cân hai bên'},
  db_hammer_curl:{suggest:'5–8 kg / mỗi tay',setup:'2 tạ tay OT77 · Lòng bàn tay hướng vào nhau giúp ăn thêm cẳng tay'},
  db_reverse_fly:{suggest:'2 kg / mỗi tay',setup:'Dùng cặp tạ 2 kg cũ để giữ form vai sau chuẩn, không nhún cầu vai'},
  db_split_squat:{suggest:'5–10 kg / mỗi tay',setup:'2 tạ tay OT77 · Tập từng chân giúp tải rất sâu dù tổng tạ 20 kg'},
  db_calf:{suggest:'8–10 kg / mỗi tay',setup:'2 tạ tay OT77 (hoặc nhón 1 chân cầm 1 tạ 8–10 kg nếu thấy nhẹ)'},
  bb_squat:{suggest:'14–20 kg (Tạ đòn)',setup:'Lắp thanh nối tạ đòn OT77 · Giữ cố định cho cả buổi Chân (Squat → RDL → Nâng hông)'},
  bb_rdl:{suggest:'14–20 kg (Tạ đòn)',setup:'Giữ nguyên tạ đòn từ bài Squat · Đeo găng tay để kéo chắc chắn hơn'},
  bb_row:{suggest:'14–20 kg (Tạ đòn)',setup:'Lắp thanh nối tạ đòn OT77 · Siết chặt khớp nối giữa và 2 đầu khóa ren'},
  bb_glute_bridge:{suggest:'14–20 kg (Tạ đòn)',setup:'Lót khăn dày hoặc gập mép thảm dưới thanh đòn đặt ngang nếp gấp hông'}
};

Object.assign(COACH_GUIDES,{
  db_press:{setup:['Mỗi tay một tạ tay OT77 (hoặc 2 kg), siết chặt khóa ren trước khi nâng. Đưa tạ ngang vai, khuỷu hơi chếch trước thân.','Đứng vững, siết bụng giữ khung sườn ổn định; không ngửa lưng dưới.'],start:'Tạ ở ngang vai, cổ tay thẳng; lòng bàn tay hướng về trước hoặc hơi xoay vào nhau.',effort:'Thở ra, đẩy hai tạ thẳng lên trên trong biên độ vai thoải mái, không va tạ vào nhau.',return:'Hít vào, hạ chậm khoảng 2 giây về ngang vai.',check:'Luôn kiểm tra khóa ren chặt trước hiệp. Nếu phải ưỡn lưng để đẩy, giảm bớt bánh tạ.',diagram:'ot77_dumbbells',camera:'front',action:'Đẩy hai tạ'},
  db_lateral:{setup:['Hai tạ nhẹ 2–4 kg (ưu tiên dùng cặp tạ 2 kg cũ để khỏi tháo lắp), ngón cái ôm quanh cán.','Đứng vững; khuỷu hơi mềm, hai tay hơi chếch về trước mặt phẳng vai khoảng 20–30°.'],start:'Hai tạ cạnh đùi. Giữ cổ tay thẳng và cầu vai thả lỏng.',effort:'Nâng hai tay sang bên tới gần ngang vai; không nhún vai hoặc vung thân lấy đà.',return:'Hạ chậm khoảng 2 giây về cạnh đùi.',check:'Nếu phải vung người, giảm tải xuống 2 kg. Không cố nâng cao quá ngang vai.',diagram:'dumbbells',camera:'front',action:'Nâng ngang'},
  db_tricep_ext:{setup:['Lắp 1 quả tạ tay OT77 (6–10 kg) và siết khóa ren thật chặt. Dùng hai bàn tay đan/ôm chắc mặt dưới của bánh tạ trên.','Đứng vững hoặc ngồi thẳng lưng, đưa tạ lên qua đầu, siết bụng để không võng thắt lưng.'],start:'Hai cánh tay gần tai, khuỷu tay hướng lên trần và giữ cố định gần đầu.',effort:'Hít vào gập khuỷu hạ tạ chậm ra sau gáy trong tầm thoải mái, rồi thở ra duỗi thẳng khuỷu đẩy tạ lên đỉnh.',return:'Kiểm soát nhịp hạ chậm 2 giây; không để tạ rơi tự do chạm gáy.',check:'Siết cực chặt khóa ren vì tạ ở phía trên đầu. Nếu cấn vai, giảm tầm hạ hoặc giảm tạ.',diagram:'ot77_single',camera:'side',action:'Duỗi tay sau'},
  db_row:{setup:['Lắp 1 quả tạ tay OT77 (8–10 kg+). Đứng chân trước chân sau, tay không cầm tạ tựa chắc lên gối trước hoặc ghế vững.','Giữ lưng thẳng trung lập, không gù lưng dưới; có thể đeo găng tay.'],start:'Tay cầm tạ duỗi tự nhiên dưới vai, vai thả nhẹ nhưng không sụp.',effort:'Thở ra, kéo khuỷu tay áp sát thân hướng về phía hông, ép bả vai lại 1 giây.',return:'Hít vào, hạ tạ chậm có kiểm soát về dưới vai; tập đủ số lần rồi đổi bên.',check:'Kéo bằng lưng và khuỷu tay, không xoay vặn thân trên để giật tạ. Ghi số lần của bên ít hơn.',diagram:'ot77_single',camera:'side',action:'Kéo về hông'},
  db_curl:{setup:['Mỗi tay một tạ tay OT77 (5–8 kg), siết chặt khóa ren. Đứng vững, lòng bàn tay hướng ra trước.','Khóa nhẹ hai khuỷu tay gần mạng sườn, thả lỏng vai.'],start:'Hai tay gần duỗi dọc thân, cổ tay thẳng.',effort:'Thở ra, gập khuỷu cuốn hai tạ lên về phía vai; siết bắp tay trước 1 giây ở đỉnh.',return:'Hít vào, hạ tạ chậm khoảng 2 giây, không thả rơi.',check:'Không đung đưa lưng hoặc đẩy khuỷu tay quá xa về phía trước để lấy đà.',diagram:'ot77_dumbbells',camera:'front',action:'Cuốn tạ lên'},
  db_hammer_curl:{setup:['Mỗi tay một tạ tay OT77 (5–8 kg), lòng bàn tay hướng vào nhau (kiểu cầm búa).','Đứng vững, hai khuỷu tay ép nhẹ gần thân.'],start:'Hai tay thả dọc đùi, ngón cái hướng về phía trước.',effort:'Thở ra, cuốn tạ lên giữ nguyên cổ tay trung lập (ngón cái hướng lên vai).',return:'Hít vào, hạ chậm có kiểm soát về vị trí đầu.',check:'Giữ cổ tay thẳng, không gập cổ tay. Biến thể này ăn mạnh cả bắp tay trước lẫn cẳng tay ngoài.',diagram:'ot77_dumbbells',camera:'front',action:'Cuốn búa'},
  db_reverse_fly:{setup:['Mỗi tay một tạ 2 kg, nắm kín cán; chùng gối nhẹ, gập tại hông và giữ lưng trung lập.','Không cần dùng tạ nặng cho bài này.'],start:'Hai tay thả dưới vai, lòng bàn tay hướng vào nhau; khuỷu mềm.',effort:'Mở hai tay sang bên trong tầm thoải mái, ép nhẹ bả vai sau, không dựng lưng hoặc nhún vai.',return:'Khép tay chậm về dưới vai, không để tạ va nhau.',check:'Nếu khó giữ hông/lưng ổn định, bỏ tạ và tập động tác không tải trước.',diagram:'dumbbells',camera:'front',action:'Mở vai sau'},
  db_split_squat:{setup:['Một chân trước, một chân sau trên hai đường song song. Mỗi tay giữ 1 tạ tay OT77 (5–10 kg) cạnh hông.','Nếu mới tập hoặc chưa vững, bắt đầu từ tạ nhẹ 2–4 kg.'],start:'Thân cao, chân trước bám sàn chắc, gót chân sau nhấc tự nhiên.',effort:'Hít vào, gập cả hai gối hạ người thẳng xuống có kiểm soát.',return:'Thở ra, đạp mạnh chân trước đứng lên. Tập đủ số lần rồi đổi chân mới tính xong 1 hiệp.',check:'Gối trước hướng theo mũi chân; không cần đập gối sau xuống sàn. Ghi số lần của bên ít hơn.',diagram:'ot77_dumbbells',camera:'side',action:'Hạ người'},
  db_calf:{setup:['Mỗi tay cầm 1 tạ OT77 (8–10 kg) cạnh thân trên nền phẳng.','Nếu hai chân vẫn nhẹ, chuyển sang nhón 1 chân: một tay vịn tường, tay kia cầm 1 tạ 8–10 kg.'],start:'Hai chân đứng vững, gối không khóa cứng, thân thẳng.',effort:'Thở ra, nhấc cao gót chân lên hết biên độ, giữ 1 giây ở đỉnh.',return:'Hít vào, hạ gót chậm khoảng 2 giây. Không nảy liên tục.',check:'Giữ trọng lượng đều trên ức bàn chân, không lật cổ chân ra ngoài.',diagram:'ot77_dumbbells',camera:'side',action:'Nhón gót'},
  bb_squat:{setup:['Lắp thanh nối tạ đòn OT77 (14–20 kg), vặn chặt khớp nối giữa và khóa ren hai đầu.','Đưa tạ lên giữ trước ngực (Front Squat) hoặc đặt êm trên cầu vai sau (Back Squat); nếu chưa quen tạ đòn, ôm dọc 1 quả tạ đơn trước ngực (Goblet Squat).'],start:'Hai chân rộng hơn vai một chút, mũi chân hơi xoay nhẹ ra ngoài, bụng gồng chắc.',effort:'Hít vào, đẩy hông ra sau và hạ người xuống tới khi đùi gần song song sàn; gót chân bám sàn.',return:'Thở ra, đạp mạnh cả bàn chân đứng thẳng dậy.',check:'Giữ lưng trung lập, gối mở theo mũi chân. Kiểm tra thanh nối tạ đòn chắc chắn trước mỗi hiệp.',diagram:'ot77_barbell',camera:'side',action:'Hạ squat'},
  bb_rdl:{setup:['Lắp thanh nối tạ đòn OT77 (14–20 kg) hoặc cầm 2 tạ tay 8–10 kg/bên. Đeo găng tay để giữ chắc.','Hai tay nắm rộng hơn đùi một chút, đứng thẳng, gối chỉ hơi chùng nhẹ cố định.'],start:'Đứng cao, thanh tạ áp sát mặt trước đùi, vai kéo nhẹ ra sau và gồng bụng.',effort:'Hít vào, đẩy hông lùi sâu ra sau cho thanh tạ trượt sát đùi xuống ngang ống đồng (tới khi đùi sau căng rõ).',return:'Thở ra, siết mông đẩy hông về trước để đứng thẳng; không ưỡn ngửa lưng ở đỉnh.',check:'Đây là động tác gập hông, không phải squat. Lưng luôn thẳng phẳng; dừng ngay khi lưng có dấu hiệu cuộn.',diagram:'ot77_barbell',camera:'side',action:'Gập hông RDL'},
  bb_row:{setup:['Lắp thanh nối tạ đòn OT77 (14–20 kg), siết chặt khớp nối và khóa ren. Hai tay nắm rộng hơn vai một chút.','Chùng gối nhẹ, đẩy hông ra sau gập thân khoảng 45°, giữ lưng phẳng.'],start:'Hai tay duỗi tự nhiên giữ thanh tạ dưới vai, góc lưng cố định.',effort:'Thở ra, kéo thanh tạ về phía bụng dưới, ép sát hai bả vai sau lưng 1 giây.',return:'Hít vào, hạ thanh tạ chậm về vị trí đầu mà không làm sụp vai hay gù lưng.',check:'Không giật lưng đứng dậy để lấy đà. Nếu lưng dưới mỏi trước lưng trên, chuyển sang Kéo tạ đơn 1 tay.',diagram:'ot77_barbell',camera:'side',action:'Kéo tạ đòn'},
  bb_glute_bridge:{setup:['Nằm ngửa co gối trên thảm. Gập thêm lớp khăn dày hoặc mép thảm lót ngang nếp gấp hông rồi đặt thanh tạ đòn OT77 (14–20 kg) lên trên.','Hai tay giữ nhẹ thanh tạ để cố định không bị lăn về phía bụng hoặc đùi.'],start:'Vai và hai bàn chân đặt vững trên sàn, khoảng cách gót chân vừa đủ để cẳng chân gần vuông góc khi nâng.',effort:'Thở ra, đạp gót chân đẩy hông lên cao tạo đường thẳng vai–hông–gối, siết chặt mông 1–2 giây.',return:'Hít vào, hạ hông chậm về thảm có kiểm soát.',check:'Không ưỡn cong thắt lưng ở đỉnh. Đảm bảo có lót khăn êm dưới thanh tạ.',diagram:'ot77_barbell',camera:'side',action:'Nâng hông tạ'},
  dead_bug:{setup:['Nằm ngửa trên thảm, đưa hai tay lên và co hông/gối khoảng góc vuông.','Không dùng tạ hay dây. Giữ lưng dưới ổn định trước khi duỗi chân.'],start:'Tay hướng lên trần, hai gối trên hông; thở đều.',effort:'Duỗi một tay ra sau đầu và chân đối diện ra xa, chỉ tới nơi lưng còn kiểm soát được.',return:'Thu về rồi đổi chéo bên. Mỗi bên một lần; ghi số lần của bên ít hơn.',check:'Nếu lưng bắt đầu võng, rút ngắn tầm duỗi hoặc chỉ chạm gót xuống thảm.',diagram:'floor',camera:'side',action:'Duỗi chéo tay chân'},
  side_plank:{setup:['Nằm nghiêng, khuỷu ngay dưới vai, hai gối co; chống cẳng tay và gối dưới.','Không đặt tạ trên hông. Xong một bên đổi sang bên kia.'],start:'Nâng hông khỏi thảm, giữ vai–hông–gối gần một đường.',effort:'Giữ tư thế, thở đều; không nín thở hoặc thả hông xoay xuống.',return:'Hạ hông có kiểm soát rồi đổi bên; ghi thời gian của bên ngắn hơn.',check:'Đây là plank nghiêng chống gối. Chỉ duỗi chân khi giữ được tư thế không đau vai/lưng.',diagram:'floor',camera:'side',action:'Giữ hông nâng'}
});

const kitPreviousPlan=applyTrainingPlan;
applyTrainingPlan=function(){
  kitPreviousPlan();
  const useOT77=personal.kitMode!=='basic_kit';
  const source=MORNING_DAYS.flatMap(d=>d.exercises),find=type=>source.find(e=>e.animType===type);
  const make=(day,type,sets,reps,extra={})=>({...(find(type)||{}),id:`kit11_${day}_${type}_${extra.boardColor||'none'}`,name:type,animType:type,boardColor:'none',equip:'Tay không • Thảm',muscle:'',sets,reps,durationSec:45,restSec:75,...extra});
  const board=(i,color,sets,extra={})=>make(i,'pushup',sets,'8–12 lần',{id:`kit9_${i}_pushup_${color}`,boardColor:color,name:color==='blue'?'Chống đẩy ngực trên bàn':color==='red'?'Chống đẩy ngực trên & vai (Vạch Đỏ)':'Chống đẩy thiên tay sau',equip:color==='red'?'Bàn E-KING • Lỗ T5–T11 & P5–P11':'Bàn E-KING • Theo sơ đồ tay cầm',muscle:color==='red'?'Ngực trên • Vai trước':'Ngực • Tay sau',restSec:90,...extra});
  const band=(i,type,sets,reps,name,muscle)=>make(i,type,sets,reps,{id:`kit9_${i}_${type}_none`,name,equip:'Dây vòng đỏ dài • Mỗi tay 1 nhánh',muscle,restSec:['rdl','squat','bent_row','seated_row'].includes(type)?90:75});
  const db2=(i,type,sets,reps,name,muscle)=>make(i,type,sets,reps,{id:`kit9_${i}_${type}_none`,name,equip:'2 tạ tay × 2 kg • Mỗi tay 1 tạ',muscle,restSec:type==='db_split_squat'?90:60,weighted:true,defaultKg:2});
  const otDb=(i,type,sets,reps,name,muscle,kg=6,single=false)=>make(i,type,sets,reps,{name,equip:single?'Tạ tay OT77 • 1 quả tạ (6–10 kg)':'Tạ tay OT77 • 2 tạ (đến 10 kg/tay)',muscle,restSec:['db_row','db_split_squat'].includes(type)?90:75,weighted:true,defaultKg:kg});
  const otBb=(i,type,sets,reps,name,muscle,kg=16)=>make(i,type,sets,reps,{name,equip:'Tạ đòn OT77 • Thanh nối (14–20 kg)',muscle,restSec:type==='bb_glute_bridge'?75:90,weighted:true,defaultKg:kg});

  if(personal.profile==='basic'){
    if(useOT77){
      MORNING_DAYS.forEach((d,i)=>{
        if([0,2,4].includes(i)){
          d.tag='Toàn thân OT77';
          d.focus='Lịch dự phòng 3 buổi/tuần kết hợp Bàn chống đẩy & Bộ tạ đòn OT77 20 kg.';
          d.exercises=[
            board(i,'blue',3),
            otBb(i,'bb_row',3,'8–12 lần','Gập hông kéo tạ đòn','Lưng xô • Lưng giữa',14),
            otBb(i,'bb_squat',3,'8–12 lần','Squat với tạ đòn','Đùi trước • Mông',16),
            otBb(i,'bb_rdl',2,'10–12 lần','Romanian Deadlift tạ đòn','Đùi sau • Mông',16)
          ];
        }
      });
    }
    for(const d of [...MORNING_DAYS,...EVENING_DAYS])d.exercises.forEach((e,n)=>{const g=COACH_GUIDES[e.animType];if(g){e.formTip=[...g.setup,g.start,g.effort,g.return].join(' ');e.mistakeTip=g.check;}e.name=`${n+1}. ${e.name.replace(/^\d+\.\s*/,'')}`;});
    return;
  }

  MORNING_DAYS.forEach((d,i)=>{
    if(i===6)return;
    if(useOT77){
      if(i===0){
        d.tag='Đẩy A • Ngực, Vai, Tay sau';
        d.exercises=[
          board(i,'blue',3),
          board(i,'green',2),
          otDb(i,'db_press',3,'8–12 lần','Đẩy vai với tạ tay OT77','Vai trước • Tay sau',6),
          db2(i,'db_lateral',2,'12–20 lần','Nâng tạ sang ngang','Vai giữa')
        ];
      }else if(i===1){
        d.tag='Kéo A • Lưng, Tay trước';
        d.exercises=[
          otDb(i,'db_row',3,'8–12 lần / mỗi tay','Kéo tạ đơn 1 tay','Lưng xô • Lưng giữa',8,true),
          otDb(i,'db_curl',3,'8–12 lần','Cuốn tay trước với tạ tay','Tay trước',6),
          db2(i,'db_reverse_fly',2,'12–20 lần','Mở vai sau với tạ 2 kg','Vai sau'),
          {...GRIPPER_5_EXERCISES[0],id:`kit9_${i}_grip`,name:'Bóp kìm • Lần lượt hai tay',sets:2,reps:'10–15 lần / mỗi tay',restSec:60,optional:true}
        ];
      }else if(i===2){
        d.tag='Chân A • Đùi, Mông (Tạ đòn)';
        d.exercises=[
          otBb(i,'bb_squat',3,'8–12 lần','Squat với tạ đòn OT77','Đùi trước • Mông',16),
          otBb(i,'bb_rdl',3,'8–12 lần','Romanian Deadlift tạ đòn','Đùi sau • Mông',16),
          otDb(i,'db_calf',3,'15–20 lần','Nhón gót với tạ OT77','Bắp chân',8)
        ];
      }else if(i===3){
        d.tag='Đẩy B • Ngực, Vai, Tay sau';
        d.exercises=[
          board(i,'blue',3,{name:'Chống đẩy ngực mở rộng (T1–T7)',equip:'Bàn E-KING • Lỗ T1–T7 & P1–P7'}),
          board(i,'red',2),
          otDb(i,'db_press',2,'8–12 lần','Đẩy vai với tạ tay OT77','Vai trước • Tay sau',6),
          otDb(i,'db_tricep_ext',3,'10–15 lần','Duỗi tay sau qua đầu 1 tạ','Đầu dài tay sau',8,true),
          db2(i,'db_lateral',2,'12–20 lần','Nâng tạ sang ngang','Vai giữa')
        ];
      }else if(i===4){
        d.tag='Kéo B • Lưng đòn, Tay búa';
        d.exercises=[
          otBb(i,'bb_row',3,'8–12 lần','Gập hông kéo tạ đòn','Lưng • Bả vai',16),
          otDb(i,'db_hammer_curl',3,'10–15 lần','Cuốn tạ búa (Hammer Curl)','Tay trước • Cẳng tay',6),
          db2(i,'db_reverse_fly',2,'12–20 lần','Mở vai sau với tạ 2 kg','Vai sau'),
          {...GRIPPER_5_EXERCISES[0],id:`kit9_${i}_grip`,name:'Bóp kìm • Lần lượt hai tay',sets:2,reps:'10–15 lần / mỗi tay',restSec:60,optional:true}
        ];
      }else if(i===5){
        d.tag='Chân B • Đùi đơn, Mông đòn';
        d.exercises=[
          otDb(i,'db_split_squat',3,'8–12 lần / mỗi chân','Split squat với tạ OT77','Đùi trước • Mông',6),
          otBb(i,'bb_rdl',2,'10–12 lần','Romanian Deadlift tạ đòn','Đùi sau • Mông',16),
          otBb(i,'bb_glute_bridge',3,'10–15 lần','Nâng hông tạ đòn','Cơ mông lớn • Đùi sau',16),
          otDb(i,'db_calf',2,'15–20 lần','Nhón gót với tạ OT77','Bắp chân',8)
        ];
      }
      d.focus='Khởi động 5 phút (dùng dây đỏ mở vai) • Kiểm tra khóa ren OT77 chắc chắn trước mỗi hiệp. Chừa lại ~2 lần chuẩn form.';
    }else{
      if(i%3===0){
        const press=personal.pressOption==='dumbbells'?db2(i,'db_press',2,'12–20 lần','Đẩy vai với hai tạ','Vai trước • Tay sau'):band(i,'overhead_press',2,'8–15 lần','Đẩy vai với vòng dây','Vai trước • Tay sau');
        d.exercises=[board(i,'blue',3),board(i,'green',2),press,db2(i,'db_lateral',1,'12–20 lần','Nâng tạ sang ngang','Vai giữa')];
        d.tag=i<3?'Đẩy A • Tay sau':'Đẩy B • Tay sau';
      }else if(i%3===1){
        const row=i===4
          ? band(i,'bent_row',3,'10–20 lần','Gập hông kéo vòng dây','Lưng • Bả vai')
          : band(i,'seated_row',3,'10–20 lần','Ngồi kéo vòng dây','Lưng xô • Lưng giữa');
        const curl=band(i,'bicep_curl',3,'10–15 lần','Cuốn tay trước với vòng dây','Tay trước');
        d.exercises=[row,curl,db2(i,'db_reverse_fly',2,'12–20 lần','Mở vai sau với tạ','Vai sau'),{...GRIPPER_5_EXERCISES[0],id:`kit9_${i}_grip`,name:'Bóp kìm • Lần lượt hai tay',sets:2,reps:'10–15 lần / mỗi tay',restSec:60,optional:true}];
        d.tag=i<3?'Kéo A • Tay trước':'Kéo B • Tay trước';
      }else{
        d.tag=i<3?'Chân A • Đùi, mông':'Chân B • Đùi, mông';
        const squat=band(i,'squat',3,'10–20 lần','Squat với vòng dây','Đùi trước • Mông');
        const hinge=band(i,'rdl',3,'10–20 lần','Gập hông với vòng dây','Đùi sau • Mông');
        const split=db2(i,'db_split_squat',3,'8–15 lần / mỗi chân','Split squat với hai tạ','Đùi trước • Mông');
        const calf=db2(i,'db_calf',2,'15–25 lần','Nhón gót với hai tạ','Bắp chân');
        d.exercises=[squat,hinge,calf];
        if(i===5){hinge.sets=2;d.exercises=[split,hinge,{...find('glute_bridge'),id:`kit9_${i}_bridge`,name:'Nâng hông trên thảm',sets:2,reps:'12–20 lần',equip:'Tay không • Thảm',restSec:60},calf];}
      }
      d.focus='Khởi động 5 phút • Buổi chính khoảng 30–40 phút. Giữ lại khoảng 2 lần còn làm được với form ổn định.';
    }
  });

  EVENING_DAYS.forEach((d,i)=>{
    if(i===6){d.tag='Nghỉ tối';d.focus='Nghỉ phục hồi. Không cần tập bù bụng.';d.exercises=[restExercise('core10_sunday')];return;}
    const main=[0,3].includes(i),types=['crunch','reverse_crunch','heel_touch','plank'];
    const names={crunch:'Cuộn vai • Nhấn mạnh gập thân',reverse_crunch:'Cuộn hông ngược • Kiểm soát vùng bụng dưới',heel_touch:'Chạm gót luân phiên • Bụng bên',plank:'Plank cẳng tay • Giữ thân ổn định'};
    d.tag=main?'Bụng chính • 4 bài':'Bụng nhẹ • Tùy chọn';
    d.focus=main?'Bốn dạng động tác, mỗi bài 2 hiệp. Dừng trước khi mất tư thế. Bụng trên/dưới là vùng nhấn mạnh, không phải hai cơ tách biệt.':'Có thể bỏ qua. Nếu muốn giữ thói quen: mỗi bài 1 hiệp nhẹ, dừng xa mức hết sức. Còn mỏi hoặc ảnh hưởng buổi chính thì nghỉ.';
    d.exercises=types.map(type=>make(`pm${i}`,type,main?2:1,type==='plank'?(main?'20–30 giây':'10–15 giây'):type==='heel_touch'?(main?'10–15 lần / mỗi bên':'6–8 lần / mỗi bên'):type==='reverse_crunch'?(main?'8–12 lần':'6–8 lần'):(main?'10–15 lần':'6–8 lần'),{id:`core10_pm${i}_${type}`,name:names[type],muscle:type==='heel_touch'?'Cơ chéo bụng • Nghiêng thân':type==='plank'?'Cơ bụng phối hợp • Chống võng lưng':'Cơ thẳng bụng • Gập thân / cuộn chậu',equip:'Tay không • Thảm',restSec:main?45:30,durationSec:type==='plank'?(main?30:15):(main?40:25),optional:!main}));
  });

  for(const d of [...MORNING_DAYS,...EVENING_DAYS])d.exercises.forEach((e,n)=>{const g=COACH_GUIDES[e.animType];if(g){e.formTip=[...g.setup,g.start,g.effort,g.return].join(' ');e.mistakeTip=g.check;}if(e.animType==='bicep_curl')e.mistakeTip+=' Dây quá nặng? Dùng hai tạ 2 kg, mỗi tay một tạ; có thể tăng số lần nếu vẫn kiểm soát được.';e.name=`${n+1}. ${e.name.replace(/^\d+\.\s*/,'')}`;});
};
