/* Public creator videos, embedded through their original players; no copied footage. */
const LESSON_VIDEOS={
  crunch:{id:'0OxOI3sAIrM',by:'Bowflex',title:'Crunches for Beginners',note:'Cuộn vai biên độ nhỏ. Không kéo cổ hoặc ngồi bật cả thân.'},
  reverse_crunch:{id:'XY8KzdDcMFg',by:'PureGym',title:'How To Do A Reverse Crunch',note:'Quan sát cách cuộn chậu và giữ góc gối; không lấy đà bằng chân.'},
  heel_touch:{id:'i-BBrCVNT9A',by:'AMR Physiotherapy',title:'Heel Touches',note:'Quan sát mức nâng vai và cách nghiêng thân luân phiên.'},
  plank:{id:'mwlp75MS6Rg',by:'NASM',title:'How to do a Plank',note:'Plank cẳng tay. Giữ thân ổn định và thở đều.'},
  pushup:{id:'WDIpL0pjun0',by:'NASM',title:'How to do a Push-Up',note:'Video dùng sàn. Với bàn E-KING, vị trí tay cầm xem mục Cách cầm; không suy nhóm cơ chỉ từ màu vạch.'},
  overhead_press:{id:'Z1DrxG0nSOU',by:'Fit Gent',title:'Loop Band Shoulder Press',start:970,end:1002,note:'Dây vòng dài, không neo cửa. Cách nắm trong video có thể khác sơ đồ một nhánh/tay; chỉ dùng cách bạn giữ chắc và chuẩn bị thoải mái.'},
  seated_row:{id:'Z1DrxG0nSOU',by:'Fit Gent',title:'Loop Band Seated Close Grip Row',start:574,end:625,note:'Dây vòng dài qua đế giày. Video dùng tay hẹp; sơ đồ app chỉ rõ nhánh dây và vị trí từng tay.'},
  bent_row:{id:'Z1DrxG0nSOU',by:'Fit Gent',title:'Loop Band Bent Over Row',start:419,end:456,note:'Giẫm vòng dây bằng chân, giữ góc hông trong lúc kéo.'},
  bicep_curl:{id:'Z1DrxG0nSOU',by:'Fit Gent',title:'Loop Band Standard Biceps Curl',start:1655,end:1687,note:'Dây vòng dài dưới chân; không dùng dây ống có móc thay cho sơ đồ này.'},
  squat:{id:'Z1DrxG0nSOU',by:'Fit Gent',title:'Loop Band Squat',start:1155,end:1195,note:'Quan sát chân và biên độ squat. App chọn giữ dây trước vai; không kéo dây quanh cổ.'},
  rdl:{id:'pYUIHa4MEn0',by:'Jacobs Fitness',title:'Romanian Deadlift with Loop Band',note:'Quan sát gập hông và đường tay gần chân; gối chùng nhẹ.'},
  db_lateral:{id:'XPPfnSEATJA',by:'NASM',title:'Dumbbell Lateral Raise',note:'Mỗi tay một tạ. Không vượt biên độ vai thoải mái; tạ trong video không phải mức tải kê cho bạn.'},
  db_reverse_fly:{id:'QL6jsTBURtU',by:'Karen Parnell',title:'Dumbbell Reverse Fly',note:'Giữ tư thế gập hông; không biến bài mở vai thành giật thân.'},
  db_split_squat:{id:'Eg-2kCtI9_4',by:'The Axiom Personal Trainer Academy',title:'Coaching The Split Squat',note:'Video hướng dẫn tư thế split squat. App thêm hai tạ 2 kg khi đã giữ thăng bằng; chân sau vẫn ở sàn, không kê lên ghế.'},
  db_press:{id:'qLZU6Fl2sI4',by:'KevTheTrainer',title:'Standing Dumbbell Shoulder Press',note:'Hai tạ riêng biệt. Mức tải trong video không phải mức tải của bạn.'},
  db_calf:{id:'_iYwv4QVFjM',by:'LivestrongWoman',title:'Dumbbell Calf Raise',note:'App chọn nền phẳng. Nếu video dùng bục, không cần làm theo phần kê bục.'},
  glute_bridge:{id:'h5UOyrVYAhs',by:'NASM',title:'Glute Bridge',note:'Video có nói về mini band. Bài trong app dùng trọng lượng cơ thể; không thay mini band bằng vòng dây dài quanh gối.'},
  gripper_1:{id:'oLB39y2e_nU',by:'Handcules',title:'How to Set a Gripper Correctly',note:'Video về nguyên tắc đặt kìm thường, không phải hướng dẫn chính hãng cho năm thế của E-KING. Đối chiếu ảnh sản phẩm trước khi đổi thế.'}
};
function lessonVideo(ex){
  if(ex.animType==='pushup'&&appState.difficulty==='knee')return {id:'PDr5B2jLUOw',by:'NASM',title:'Modified Push-Up',note:'Video chống gối trên sàn; tay cầm trên bàn xem sơ đồ riêng.'};
  return LESSON_VIDEOS[ex.animType]||null;
}
