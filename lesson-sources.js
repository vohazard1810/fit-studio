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
  db_lateral:{id:'XPPfnSEATJA',by:'NASM',title:'Dumbbell Lateral Raise',note:'Mỗi tay một tạ nhẹ (ưu tiên cặp 2 kg cũ). Không vượt biên độ vai thoải mái.'},
  db_reverse_fly:{id:'QL6jsTBURtU',by:'Karen Parnell',title:'Dumbbell Reverse Fly',note:'Giữ tư thế gập hông với tạ 2 kg; không biến bài mở vai thành giật thân.'},
  db_split_squat:{id:'Eg-2kCtI9_4',by:'The Axiom Personal Trainer Academy',title:'Coaching The Split Squat',note:'Giữ hai tạ OT77 hai bên hông; chân sau vẫn đặt trên sàn, tăng tạ dần từ 4–10 kg/bên.'},
  db_press:{id:'qLZU6Fl2sI4',by:'KevTheTrainer',title:'Standing Dumbbell Shoulder Press',note:'Hai tạ tay OT77. Luôn vặn chặt khóa ren trước khi đưa tạ lên vai.'},
  db_tricep_ext:{id:'YbX7Wd8jQ-Q',by:'ScottHermanFitness',title:'Overhead Dumbbell Tricep Extension',note:'Cầm 1 quả tạ OT77 bằng hai tay sau đầu. Kiểm tra khóa ren cực chặt trước khi tập.'},
  db_row:{id:'pYcpY20QaE8',by:'ScottHermanFitness',title:'One-Arm Dumbbell Row',note:'Có thể tựa tay kia lên ghế chắc chắn hoặc gối trước. Kéo khuỷu về hông, không vặn lưng.'},
  db_curl:{id:'ykJmrZ5v0Oo',by:'ScottHermanFitness',title:'Standing Dumbbell Bicep Curl',note:'Khóa khuỷu gần sườn, hạ tạ chậm 2 giây, không đung đưa thân.'},
  db_hammer_curl:{id:'zC3nLlEvin4',by:'ScottHermanFitness',title:'Dumbbell Hammer Curl',note:'Giữ lòng bàn tay hướng vào nhau xuyên suốt động tác để ăn cả tay trước và cẳng tay.'},
  bb_squat:{id:'ultWZbUMPL8',by:'Alan Thrall',title:'How To Squat',note:'Với tạ đòn OT77 (14–20 kg), có thể đặt trước vai (Front Squat) hoặc sau cầu vai; siết chặt thanh nối giữa.'},
  bb_rdl:{id:'JCXUYuzwNrM',by:'Jeff Nippard',title:'How To Do The Romanian Deadlift',note:'Thanh tạ đòn OT77 trượt sát đùi; đẩy hông ra sau, giữ lưng phẳng và gối chỉ chùng nhẹ.'},
  bb_row:{id:'9efgcAjQe7E',by:'ScottHermanFitness',title:'Bent-Over Barbell Row',note:'Giữ góc thân ổn định khoảng 45°, kéo thanh tạ đòn OT77 về phía bụng dưới.'},
  bb_glute_bridge:{id:'h5UOyrVYAhs',by:'NASM',title:'Glute Bridge (Weighted Variation)',note:'Đặt thanh tạ đòn OT77 lên nếp gấp hông có lót khăn dày; đẩy gót siết mông, không ưỡn lưng.'},
  db_calf:{id:'_iYwv4QVFjM',by:'LivestrongWoman',title:'Dumbbell Calf Raise',note:'Cầm hai tạ OT77 8–10 kg/bên trên nền phẳng, giữ 1 giây ở đỉnh rồi hạ chậm.'},
  glute_bridge:{id:'h5UOyrVYAhs',by:'NASM',title:'Glute Bridge',note:'Video có nói về mini band. Bài cơ bản dùng trọng lượng cơ thể trên thảm.'},
  gripper_1:{id:'oLB39y2e_nU',by:'Handcules',title:'How to Set a Gripper Correctly',note:'Video về nguyên tắc đặt kìm thường, không phải hướng dẫn chính hãng cho năm thế của E-KING. Đối chiếu ảnh sản phẩm trước khi đổi thế.'}
};
function lessonVideo(ex){
  if(ex.animType==='pushup'&&appState.difficulty==='knee')return {id:'PDr5B2jLUOw',by:'NASM',title:'Modified Push-Up',note:'Video chống gối trên sàn; tay cầm trên bàn xem sơ đồ riêng.'};
  return LESSON_VIDEOS[ex.animType]||null;
}
