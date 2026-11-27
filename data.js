/* ============================================================================
 * E-KING SPORT HOME TRAINING SYSTEM — DỮ LIỆU CHUẨN 100% THEO SẢN PHẨM THỰC TẾ
 * - Bàn chống đẩy đa năng E-KING SPORT (22 lỗ cắm + 2 hốc tay xách, viewBox 1004 x 310)
 * - Dây kháng lực đỏ (7–16kg)
 * - Kìm bóp tay lò xo kép đỏ-đen (05 Bài tập chuẩn theo hình sản phẩm thực tế)
 * - Thư viện bài tập; hồ sơ cá nhân chỉ lưu trong trình duyệt.
 * ============================================================================ */

// 1. TỌA ĐỘ PIXEL CHÍNH XÁC 22 LỖ TRÊN ẢNH THẬT `board-topdown.jpg` (1004 x 310)
const BOARD_HOLES = {
  // Nửa Trái (11 lỗ cắm — sắp xếp từ ngoài vào tâm, từ trên xuống dưới)
  L1:  { x: 46,  y: 66,  label: 'T1',  ring: '#2563eb' }, // Góc trên-ngoài (Xanh dương)
  L2:  { x: 136, y: 92,  label: 'T2',  ring: '#2563eb' }, // Trên-giữa ngoài (Xanh dương)
  L3:  { x: 230, y: 66,  label: 'T3',  ring: '#0d9488' }, // Trên-giữa (Xanh lá đậm)
  L4:  { x: 322, y: 90,  label: 'T4',  ring: '#0d9488' }, // Trên-giữa trong (Xanh lá đậm)
  L5:  { x: 414, y: 66,  label: 'T5',  ring: '#dc2626' }, // Trên-sát tâm (Đỏ)

  L6:  { x: 254, y: 156, label: 'T6',  ring: '#2563eb' }, // Tâm giữa nửa trái (Xanh dương)

  L7:  { x: 46,  y: 244, label: 'T7',  ring: '#2563eb' }, // Góc dưới-ngoài (Xanh dương)
  L8:  { x: 136, y: 218, label: 'T8',  ring: '#2563eb' }, // Dưới-giữa ngoài (Xanh dương)
  L9:  { x: 230, y: 248, label: 'T9',  ring: '#ca8a04' }, // Dưới-giữa (Vàng)
  L10: { x: 322, y: 218, label: 'T10', ring: '#ca8a04' }, // Dưới-giữa trong (Vàng)
  L11: { x: 414, y: 248, label: 'T11', ring: '#2563eb' }, // Dưới-sát tâm (Xanh dương)

  // Nửa Phải (11 lỗ cắm đối xứng gương hoàn hảo)
  R1:  { x: 954, y: 66,  label: 'P1',  ring: '#2563eb' }, // Góc trên-ngoài (Xanh dương)
  R2:  { x: 866, y: 92,  label: 'P2',  ring: '#2563eb' }, // Trên-giữa ngoài (Xanh dương)
  R3:  { x: 770, y: 66,  label: 'P3',  ring: '#0d9488' }, // Trên-giữa (Xanh lá đậm)
  R4:  { x: 678, y: 90,  label: 'P4',  ring: '#0d9488' }, // Trên-giữa trong (Xanh lá đậm)
  R5:  { x: 586, y: 66,  label: 'P5',  ring: '#dc2626' }, // Trên-sát tâm (Đỏ)

  R6:  { x: 746, y: 156, label: 'P6',  ring: '#2563eb' }, // Tâm giữa nửa phải (Xanh dương)

  R7:  { x: 954, y: 244, label: 'P7',  ring: '#2563eb' }, // Góc dưới-ngoài (Xanh dương)
  R8:  { x: 866, y: 218, label: 'P8',  ring: '#2563eb' }, // Dưới-giữa ngoài (Xanh dương)
  R9:  { x: 770, y: 248, label: 'P9',  ring: '#ca8a04' }, // Dưới-giữa (Vàng)
  R10: { x: 678, y: 218, label: 'P10', ring: '#ca8a04' }, // Dưới-giữa trong (Vàng)
  R11: { x: 586, y: 248, label: 'P11', ring: '#2563eb' }  // Dưới-sát tâm (Xanh dương)
};

// 2. CÁC CẶP LỖ CẮM TAY CẦM CHUẨN TRÊN BÀN E-KING SPORT (KHOẢNG CÁCH 2 CHỐT 178-192PX KHỚP 100%)
const BOARD_COLOR_INFO = {
  blue: {
    name: 'Vạch Xanh Dương — Cơ Ngực (CHEST)',
    shortName: 'Xanh Dương (Ngực)',
    hex: '#2563eb',
    variants: [
      {
        id: 'blue_1',
        btnLabel: 'Kiểu 1: Chéo Ngực Chuẩn (T3–T8 • Giống ảnh mẫu E-KING)',
        desc: 'Cắm chéo theo vạch Xanh Dương từ lỗ trên-giữa xuống lỗ dưới-ngoài (Trái: T3–T8 • Phải: P3–P8) — đúng y hệt vị trí tay cầm lắp trong ảnh E-KING SPORT bạn gửi! Góc cổ tay 45° tự nhiên, giữ cổ tay thoải mái khi chống đẩy.',
        leftHoles: ['L3', 'L8'],
        rightHoles: ['R3', 'R8']
      },
      {
        id: 'blue_2',
        btnLabel: 'Kiểu 2: Dọc Mở Rộng Ngực Ngoài (T1–T7)',
        desc: 'Cắm thẳng dọc ở 2 lỗ ngoài cùng qua khe tay nắm (Trái: T1–T7 • Phải: P1–P7). Độ mở vai rộng nhất giúp kéo giãn tối đa cơ ngực lớn.',
        leftHoles: ['L1', 'L7'],
        rightHoles: ['R1', 'R7']
      },
      {
        id: 'blue_3',
        btnLabel: 'Kiểu 3: Chéo Ngực Trên & Trong (T4–T6–T9)',
        desc: 'Cắm chéo theo đường Xanh Dương đi qua lỗ tâm giữa bàn (Trái: T4–T9 • Phải: P4–P9). Chọn vị trí tay phù hợp, không dùng màu bàn để kết luận một vùng cơ được cô lập.',
        leftHoles: ['L4', 'L9'],
        rightHoles: ['R4', 'R9']
      }
    ]
  },
  red: {
    name: 'Vạch Đỏ — Cơ Vai & Ngực Trên (SHOULDERS)',
    shortName: 'Màu Đỏ (Vai)',
    hex: '#dc2626',
    variants: [
      {
        id: 'red_1',
        btnLabel: 'Kiểu 1: Dọc Đỏ Sát Tâm (T5–T11)',
        desc: 'Cắm thẳng đứng dọc theo vạch Đỏ sát bảng chữ giữa bàn (Trái: T5–T11 • Phải: P5–P11). Khoảng cách 182px vừa khít tay cầm, dồn trọng tâm vào cơ vai trước và ngực trên.',
        leftHoles: ['L5', 'L11'],
        rightHoles: ['R5', 'R11']
      },
      {
        id: 'red_2',
        btnLabel: 'Kiểu 2: Ngang Đỏ Mép Trên (T3–T5)',
        desc: 'Cắm nằm ngang theo vạch Đỏ ở hàng trên cùng (Trái: T3–T5 • Phải: P3–P5). Giữ vai ổn định và khuỷu tay trong biên độ thoải mái.',
        leftHoles: ['L3', 'L5'],
        rightHoles: ['R3', 'R5']
      }
    ]
  },
  yellow: {
    name: 'Vạch Vàng — Biến thể chống đẩy',
    shortName: 'Vàng (biến thể đẩy)',
    hex: '#ca8a04',
    variants: [
      {
        id: 'yellow_1',
        btnLabel: 'Kiểu 1: Chéo Vàng Trong (T5–T10)',
        desc: 'Cắm theo vạch Vàng chéo từ lỗ đỏ T5 xuống lỗ vàng T10 (Trái: T5–T10 • Phải: P5–P10). Đây vẫn là bài đẩy, không thay thế bài kéo lưng. Chọn độ mở tay thoải mái, giữ thân ổn định.',
        leftHoles: ['L5', 'L10'],
        rightHoles: ['R5', 'R10']
      },
      {
        id: 'yellow_2',
        btnLabel: 'Kiểu 2: Chéo Vàng Ngoài (T2–T9)',
        desc: 'Cắm theo vạch Vàng dài từ lỗ T2 xuống lỗ vàng T9 (Trái: T2–T9 • Phải: P2–P9), đây là biến thể đặt tay của chống đẩy, không phải bài kéo lưng.',
        leftHoles: ['L2', 'L9'],
        rightHoles: ['R2', 'R9']
      }
    ]
  },
  green: {
    name: 'Vạch Xanh Lá — Cơ Tay Sau (TAY SAU / TRICEPS)',
    shortName: 'Xanh Lá (Tay sau)',
    hex: '#0d9488',
    variants: [
      {
        id: 'green_1',
        btnLabel: 'Kiểu 1: Dọc Xanh Lá Giữa Bàn (T3–T9)',
        desc: 'Cắm thẳng đứng ở cột giữa theo vạch Xanh Lá (Trái: T3–T9 • Phải: P3–P9). Khi hạ người giữ 2 cùi chỏ khép sát mạng sườn để tăng yêu cầu lên tay sau; ngực và vai vẫn tham gia.',
        leftHoles: ['L3', 'L9'],
        rightHoles: ['R3', 'R9']
      },
      {
        id: 'green_2',
        btnLabel: 'Kiểu 2: Ngang Xanh Lá Mép Trên (T1–T3)',
        desc: 'Cắm nằm ngang theo vạch Xanh Lá từ góc trên T1 sang T3 (Trái: T1–T3 • Phải: P1–P3).',
        leftHoles: ['L1', 'L3'],
        rightHoles: ['R1', 'R3']
      }
    ]
  }
};

// 3. NĂM (05) BÀI TẬP VỚI KÌM BÓP TAY ĐỎ-ĐEN (CHUẨN THEO TẤM ẢNH "05 BÀI TẬP VỚI KÌM BÓP TAY")
const GRIPPER_5_EXERCISES = [
  {
    id: 'grip_pose_1',
    poseIndex: 1,
    image: 'gripper-pose-1.jpg',
    name: 'Bài 1: Cầm Thuận Bóp Toàn Bàn Tay (Standard Full Crush)',
    equip: 'Kìm bóp tay • Thế cầm #1 (Đầu lò xo ở trên)',
    muscle: 'Cơ gấp cẳng tay • Lực nắm 4 ngón',
    sets: 3, reps: '15–20 lần / mỗi tay', durationSec: 45, restSec: 40,
    animType: 'gripper_1', boardColor: 'none', gripperRecommendedLevel: 45,
    formTip: 'Cầm thuận kìm sao cho cụm lò xo đỏ nằm phía trên. Cán đỏ cố định tựa sâu vào hổ khẩu (gốc ngón cái), 4 ngón tay ôm dọc cò bóp đỏ bên phải. Thở ra bóp dứt khoát hết hành trình, giữ 1 giây rồi nhả chậm trong 2 giây.',
    mistakeTip: 'Không thả cò lò xo bật ngược ra đột ngột; giữ cổ tay thẳng hàng với cẳng tay.'
  },
  {
    id: 'grip_pose_2',
    poseIndex: 2,
    image: 'gripper-pose-2.jpg',
    name: 'Bài 2: Cầm Ngược Kìm — Lò Xo Quay Xuống (Inverted Crush)',
    equip: 'Kìm bóp tay • Thế cầm #2 (Đầu lò xo quay xuống)',
    muscle: 'Ngón áp út & Ngón út • Gân cổ tay dưới',
    sets: 3, reps: '12–15 lần / mỗi tay', durationSec: 45, restSec: 40,
    animType: 'gripper_2', boardColor: 'none', gripperRecommendedLevel: 35,
    formTip: 'Lật ngược kìm để cụm lò xo đỏ nằm ở cạnh dưới bàn tay (đúng như hình số 2). Ngón cái và lòng bàn tay giữ cán trái, 4 ngón tay móc kéo cò phải vào. Tư thế này buộc các ngón tay dưới phải chịu lực mạnh hơn.',
    mistakeTip: 'Chỉnh núm vặn giảm nhẹ lực xuống khoảng 20% so với thế cầm thuận để bóp hết biên độ.'
  },
  {
    id: 'grip_pose_3',
    poseIndex: 3,
    image: 'gripper-pose-3.jpg',
    name: 'Bài 3: Tỳ Ngón Cái Đỉnh Kìm — Bóp Cô Lập 3 Ngón Giữa (Thumb-Top Isolation)',
    equip: 'Kìm bóp tay • Thế cầm #3 (Ngón cái tỳ chốt trên)',
    muscle: 'Độ dày cẳng tay ngoài • Ngón giữa & Áp út',
    sets: 3, reps: '12–15 lần / mỗi tay', durationSec: 45, restSec: 40,
    animType: 'gripper_3', boardColor: 'none', gripperRecommendedLevel: 40,
    formTip: 'Đặt ngón cái duỗi lên đỡ ngay dưới cụm lò xo trên cùng (như hình số 3), dùng 3 ngón dưới (giữa, áp út, út) ép cò bóp vào lòng bàn tay. Giữ ngón tay thoải mái; ảnh chỉ minh họa cách cầm, không xác nhận cơ được cô lập.',
    mistakeTip: 'Không gồng nhún vai, tập trung cảm nhận cơ cẳng tay phồng cứng lên mỗi nhịp bóp.'
  },
  {
    id: 'grip_pose_4',
    poseIndex: 4,
    image: 'gripper-pose-4.jpg',
    name: 'Bài 4: Xoay Kìm Hướng Trong — Ngón Trỏ Móc Lỗ Khung (Trigger Finger Hook)',
    equip: 'Kìm bóp tay • Thế cầm #4 (Kiểm tra vị trí ngón trỏ)',
    muscle: 'Cơ ngón trỏ • Kiểm soát trục cổ tay',
    sets: 3, reps: '12–15 lần / mỗi tay', durationSec: 45, restSec: 40,
    animType: 'gripper_4', boardColor: 'none', gripperRecommendedLevel: 45,
    formTip: 'Xoay đầu núm vặn hướng về phía người bạn (như hình số 4), chỉ đặt ngón trỏ ở vị trí nhà sản xuất hướng dẫn; không luồn ngón vào khe có thể kẹp, dùng 3 ngón dưới và gốc ngón cái bóp ép hai cán đỏ lại với nhau.',
    mistakeTip: 'Giữ kìm ổn định không bị lắc ngang khi bóp.'
  },
  {
    id: 'grip_pose_5',
    poseIndex: 5,
    image: 'gripper-pose-5.jpg',
    name: 'Bài 5: Kẹp Ngón Cái & Bóp Giữ Tĩnh Đỉnh Lực (Thumb Pinch & Peak Hold)',
    equip: 'Kìm bóp tay • Thế cầm #5 (Ngón cái ép cò trước)',
    muscle: 'Cơ mô ngón cái (Thenar) • Sức bền gân cổ tay',
    sets: 3, reps: 'Bóp giữ chặt 15–20 giây / mỗi tay', durationSec: 40, restSec: 45,
    animType: 'gripper_5', boardColor: 'none', gripperRecommendedLevel: 65,
    formTip: 'Đặt 4 ngón tay giữ cố định cán sau, dùng lực của nguyên ngón cái và mô bàn tay ép chặt cò trước vào (như hình số 5). Khi hai cán khép sát nhất, gồng giữ tĩnh (Isometric Hold) trong 15–20 giây rồi đổi tay.',
    mistakeTip: 'Hít thở đều trong suốt 15 giây gồng giữ, tuyệt đối không nín thở.'
  }
];

const MCS200KG_PRESETS = [
  { level: 25,  label: 'Mức 1: Khởi động & Làm nóng khớp (20–30 kg)', knobFront: 1, knobRear: 1, tag: 'Khởi động', desc: 'Vặn núm chỉnh lực ở mức nhẹ để bơm máu vào các khớp ngón tay trước khi vào hiệp chính.' },
  { level: 45,  label: 'Mức 2: Mức chỉnh tham khảo 40–60', knobFront: 2, knobRear: 2, tag: 'Tự chọn theo sức', desc: 'Chọn mức có thể bóp đủ hành trình, nhả chậm và không đau. Không suy ra sức nắm từ cân nặng cơ thể.' },
  { level: 80,  label: 'Mức 3: Mức chỉnh cao 75–100', knobFront: 3, knobRear: 3, tag: 'Sức mạnh', desc: 'Chỉ dùng khi đã kiểm soát tốt mức nhẹ hơn. Con số trên dụng cụ không phải lực được app đo.' },
  { level: 130, label: 'Mức 4: Thử Thách Kháng Lực Cao (120–200 kg)', knobFront: 4, knobRear: 4, tag: 'Cực đại', desc: 'Không cần dùng mức cực đại để tiến bộ. Tránh cố ép mức chưa kiểm soát được; kiểm tra hướng dẫn dụng cụ trước khi thử.' }
];

// 4. BỘ 4 BÀI BỤNG TAY KHÔNG CHUẨN KHOA HỌC (CORE_4_ABS)
const CORE_4_ABS = [
  {
    id: 'ab_crunch',
    name: '1. Gập bụng cơ bản (Basic Crunch)',
    equip: 'Tay không • Thảm tập',
    muscle: 'Cơ bụng trên (Upper Abs)',
    sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 45,
    animType: 'crunch', boardColor: 'none',
    formTip: 'Nằm ngửa trên sàn, co hai đầu gối góc 90°, hai bàn chân đặt phẳng. Đặt hai tay chạm nhẹ sau thái dương. Thở hết hơi ra đồng thời cuộn phần vai và lưng trên lên khỏi sàn khoảng 15cm, giữ siết bụng 1 giây rồi hít vào hạ xuống.',
    mistakeTip: 'Lưng dưới luôn ép sát mặt sàn; không dùng tay kéo giật cổ về trước.'
  },
  {
    id: 'ab_leg_raise',
    name: '2. Nâng hạ chân nằm ngửa (Lying Leg Raise)',
    equip: 'Tay không • Thảm tập',
    muscle: 'Cơ bụng dưới (Lower Abs)',
    sets: 3, reps: '10–12 lần', durationSec: 45, restSec: 45,
    animType: 'leg_raise', boardColor: 'none',
    formTip: 'Nằm ngửa, duỗi thẳng hai chân, đặt hai bàn tay úp dưới phần mông trên để đỡ thắt lưng. Hít vào hạ chậm hai chân thẳng xuống cách mặt sàn 15cm, thở ra dùng cơ bụng dưới kéo hai chân lên góc 90°.',
    mistakeTip: 'Không thả rơi gót chân chạm sàn và không để thắt lưng bị võng lên khỏi tay.'
  },
  {
    id: 'ab_heel_touch',
    name: '3. Nghiêng lườn chạm gót chân (Heel Touches)',
    equip: 'Tay không • Thảm tập',
    muscle: 'Cơ liên sườn & Eo (Obliques)',
    sets: 3, reps: '16–20 lần (8–10 mỗi bên)', durationSec: 45, restSec: 45,
    animType: 'heel_touch', boardColor: 'none',
    formTip: 'Nằm ngửa co gối, nhấc nhẹ đầu và bả vai lên khỏi sàn 10cm, hai tay duỗi dọc sườn. Luân phiên nghiêng cơ lườn sang phải để mũi tay phải chạm gót chân phải, rồi đổi sang trái nhịp nhàng.',
    mistakeTip: 'Giữ bả vai luôn nhấc nhẹ khỏi sàn trong suốt hiệp tập để cơ liên sườn siết liên tục.'
  },
  {
    id: 'plank_core',
    name: '4. Plank giữ tĩnh cẳng tay (Forearm Plank)',
    equip: 'Tay không • Thảm tập',
    muscle: 'Toàn bộ cơ lõi sâu (Deep Core)',
    sets: 3, reps: 'Giữ 35–45 giây', durationSec: 40, restSec: 45,
    animType: 'plank', boardColor: 'none',
    formTip: 'Chống hai cẳng tay vuông góc ngay dưới vai (hai tay song song hình số 11). Nhón mũi chân nâng thân người lên sao cho Đầu – Lưng – Mông – Gót chân tạo thành một đường thẳng tắp. Siết chặt cơ bụng và cơ mông, hít thở đều.',
    mistakeTip: 'Không để võng thắt lưng xuống thấp (gây đau lưng) và không nín thở.'
  }
];

// 5. LỊCH TẬP CA SÁNG (7:30 - 8:00 AM): TỐI ƯU HÓA VỚI BÀN E-KING SPORT & DÂY KHÁNG LỰC ĐỎ
const MORNING_DAYS = [
  {
    shortName: 'T2', fullName: 'Thứ 2', tag: 'Đẩy: Ngực • Vai • Tay sau',
    focus: 'Khai thác tối đa Bàn chống đẩy đa năng E-KING SPORT (Xanh Dương, Đỏ, Xanh Lá)',
    exercises: [
      {
        id: 'pushup_blue_t2',
        name: '1. Chống đẩy Ngực chuẩn E-KING (Vạch Xanh Dương)',
        equip: 'Bàn E-KING • Lỗ T3–T8 & P3–P8',
        muscle: 'Cơ ngực lớn (Chest)',
        sets: 3, reps: '10–12 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'blue',
        formTip: 'Lắp 2 tay cầm vào vạch Xanh Dương chéo chuẩn (Trái: T3–T8 • Phải: P3–P8 đúng như ảnh mẫu E-KING). Giữ lưng và mông thẳng hàng, hít vào hạ sâu ngực xuống gần mặt bàn trong 2 giây, thở ra đẩy mạnh lên.',
        mistakeTip: 'Người mới tập lại nên chọn chế độ "Chống gối" trong 2 tuần đầu để xuống hết biên độ mà không bị võng lưng.'
      },
      {
        id: 'pushup_red_t2',
        name: '2. Chống đẩy Vai & Ngực trên (Vạch Đỏ)',
        equip: 'Bàn E-KING • Lỗ T5–T11 & P5–P11',
        muscle: 'Cơ vai trước & giữa (Shoulders)',
        sets: 3, reps: '8–10 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'red',
        formTip: 'Chuyển tay cầm vào vạch Đỏ dọc sát tâm bàn (Trái: T5–T11 • Phải: P5–P11). Khi hạ người, hơi đổ nhẹ đỉnh vai về phía trước tay cầm để cơ vai chịu tải trọng chính.',
        mistakeTip: 'Không rụt cổ vào vai; mắt nhìn xuống điểm phía trước mặt bàn 20cm.'
      },
      {
        id: 'pushup_green_t2',
        name: '3. Chống đẩy Tay sau (Vạch Xanh Lá)',
        equip: 'Bàn E-KING • Lỗ T3–T9 & P3–P9',
        muscle: 'Cơ bắp tay sau (Triceps)',
        sets: 3, reps: '8–10 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'green',
        formTip: 'Cắm tay cầm thẳng dọc ở cột giữa theo vạch Xanh Lá (Trái: T3–T9 • Phải: P3–P9). Khép sát 2 khuỷu tay trượt dọc theo mạng sườn khi hạ người rồi đẩy thẳng cánh tay lên.',
        mistakeTip: 'Không choãi 2 cùi chỏ sang ngang (nếu choãi ngang lực sẽ chuyển sang ngực thay vì tay sau).'
      },
      {
        id: 'band_pull_apart_t2',
        name: '4. Kéo giãn dây đỏ ngang ngực (Mở khớp vai)',
        equip: 'Dây kháng lực đỏ (1 sợi đơn ~7kg)',
        muscle: 'Cơ vai sau • Chống gù lưng',
        sets: 2, reps: '15 lần', durationSec: 40, restSec: 45,
        animType: 'pull_apart', boardColor: 'none',
        formTip: 'Đứng thẳng, hai tay nắm 1 sợi đơn của vòng dây đỏ đưa thẳng ra trước ngực. Thở ra kéo mở rộng hai cánh tay sang ngang đến khi dây chạm ngực, ép sát hai bả vai sau lưng.',
        mistakeTip: 'Giữ hai tay thẳng vừa phải, hạ thấp cầu vai, không ngửa cổ.'
      }
    ]
  },
  {
    shortName: 'T3', fullName: 'Thứ 3', tag: 'Kéo: Lưng xô • Tay trước',
    focus: 'Phát triển độ rộng lưng chữ V và bắp tay trước với Dây kháng lực đỏ & Vạch Vàng',
    exercises: [
      {
        id: 'seated_row_t3',
        name: '1. Ngồi kéo lưng xô với dây kháng lực đỏ (Seated Row)',
        equip: 'Dây kháng lực đỏ (Móc qua lòng bàn chân)',
        muscle: 'Cơ lưng xô (Lats) • Lưng giữa',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 50,
        animType: 'seated_row', boardColor: 'none',
        formTip: 'Ngồi trên thảm, duỗi hai chân về trước (hơi chùng nhẹ đầu gối), móc vòng dây đỏ qua lòng hai bàn chân. Ngồi thẳng lưng, ưỡn ngực, thở ra kéo hai cùi chỏ sát sườn lùi sâu ra sau lưng, giữ 1 giây rồi nhả chậm.',
        mistakeTip: 'Giữ lưng cố định vuông góc với sàn, không ngả giật người ra sau để lấy đà.'
      },
      {
        id: 'pushup_yellow_t3',
        name: '2. Chống đẩy kích hoạt Lưng trên (Vạch Vàng)',
        equip: 'Bàn E-KING • Lỗ T5–T10 & P5–P10',
        muscle: 'Cơ lưng trên • Cơ trám bả vai (Back)',
        sets: 3, reps: '8–10 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'yellow',
        formTip: 'Cắm tay cầm chéo trong theo vạch Vàng (Trái: T5–T10 • Phải: P5–P10). Khi hạ xuống chậm 2 giây, chủ động ép hai xương bả vai sau lưng sát lại nhau để cơ lưng trên kiểm soát chuyển động.',
        mistakeTip: 'Không thả lỏng bả vai ở điểm thấp nhất.'
      },
      {
        id: 'bicep_curl_t3',
        name: '3. Đứng cuốn bắp tay trước với dây đỏ (Band Bicep Curl)',
        equip: 'Dây kháng lực đỏ (Hai chân giẫm đè dây)',
        muscle: 'Bắp tay trước (Biceps)',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 45,
        animType: 'bicep_curl', boardColor: 'none',
        formTip: 'Đứng hai chân rộng bằng vai giẫm đè chặt lên một đầu vòng dây đỏ, hai tay nắm đầu dây còn lại (ngửa lòng bàn tay). Khóa chặt hai cùi chỏ sát mạng sườn, thở ra cuốn cẳng tay lên gần vai, siết cứng con chuột 1 giây.',
        mistakeTip: 'Chỉ di chuyển cẳng tay, không đưa cùi chỏ ra phía trước hoặc đung đưa lưng.'
      },
      {
        id: 'band_pull_apart_t3',
        name: '4. Kéo dây đỏ mở vai sau (Band Pull-Apart)',
        equip: 'Dây kháng lực đỏ',
        muscle: 'Vai sau (Rear Delts)',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 45,
        animType: 'pull_apart', boardColor: 'none',
        formTip: 'Cầm một sợi dây đơn ngang tầm vai, kéo mở rộng hai tay sang ngang và giữ 1 giây ở điểm căng nhất.',
        mistakeTip: 'Không nhún vai lên cao.'
      }
    ]
  },
  {
    shortName: 'T4', fullName: 'Thứ 4', tag: 'Chân • Đùi • Mông',
    focus: 'Tăng sức mạnh thân dưới và theo dõi khả năng hồi phục',
    exercises: [
      {
        id: 'squat_band',
        name: '1. Squat gánh dây kháng lực đỏ (Band Squat)',
        equip: 'Dây kháng lực đỏ (Giẫm chân & Vắt qua vai)',
        muscle: 'Cơ đùi trước (Quads) • Cơ mông',
        sets: 3, reps: '12–15 lần', durationSec: 50, restSec: 60,
        animType: 'squat', boardColor: 'none',
        formTip: 'Đứng hai chân rộng bằng vai giẫm lên đầu dưới dây đỏ, kéo đầu trên vòng qua sau vai/cầu vai (hai tay giữ nhẹ dây trước ngực). Hít vào đẩy hông ra sau và hạ đùi xuống song song mặt sàn, thở ra đạp mạnh gót chân đứng thẳng dậy.',
        mistakeTip: 'Mở hai đầu gối hướng theo mũi chân, không để đầu gối chụm vào trong.'
      },
      {
        id: 'lunge_step',
        name: '2. Bước chùng chân với dây đỏ (Band Lunges)',
        equip: 'Dây kháng lực đỏ (Chân trước giẫm dây)',
        muscle: 'Cơ đùi đơn • Cơ mông • Giữ thăng bằng',
        sets: 3, reps: '10 lần / mỗi chân', durationSec: 50, restSec: 60,
        animType: 'lunge', boardColor: 'none',
        formTip: 'Chân trước bước lên giẫm đè giữa dây đỏ, chân sau bước lùi kiễng gót. Hai tay nắm chặt hai bên dây giữ cố định ngang hông. Hạ thẳng trọng tâm xuống đến khi hai gối tạo góc vuông 90°, rồi đạp gót chân trước đứng lên.',
        mistakeTip: 'Giữ thân trên thẳng đứng vuông góc với sàn.'
      },
      {
        id: 'glute_bridge_band',
        name: '3. Nằm nâng hông kháng lực dây đỏ (Band Glute Bridge)',
        equip: 'Dây kháng lực đỏ (Vắt ngang hông)',
        muscle: 'Cơ mông lớn • Đùi sau • Thắt lưng dưới',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 45,
        animType: 'glute_bridge', boardColor: 'none',
        formTip: 'Nằm ngửa co hai gối, vắt dây đỏ ngang qua nếp gấp hông, hai bàn tay ghìm chặt hai đầu dây xuống mặt sàn. Thở ra đạp gót chân đẩy hông lên cao tạo đường thẳng từ vai tới đầu gối, siết mông 1–2 giây.',
        mistakeTip: 'Không ưỡn cong thắt lưng quá mức ở đỉnh.'
      },
      {
        id: 'calf_raise',
        name: '4. Đứng nhón bắp chuối chân (Standing Calf Raises)',
        equip: 'Dây kháng lực đỏ hoặc Tay không',
        muscle: 'Cơ bắp chân (Calves)',
        sets: 3, reps: '15–20 lần', durationSec: 40, restSec: 40,
        animType: 'calf_raise', boardColor: 'none',
        formTip: 'Đứng thẳng hai chân rộng bằng hông. Kiễng cao hết cỡ hai gót chân lên trên ức bàn chân, giữ căng bắp chân 1 giây ở đỉnh rồi hạ xuống có kiểm soát.',
        mistakeTip: 'Không nhún bật theo đà quá nhanh.'
      }
    ]
  },
  {
    shortName: 'T5', fullName: 'Thứ 5', tag: 'Phục hồi chủ động • Core',
    focus: 'Giãn cơ mở khớp vai, phục hồi cột sống thắt lưng và làm khỏe cơ lõi giữa tuần',
    exercises: [
      {
        id: 'band_warmup_thu',
        name: '1. Kéo giãn mở lồng ngực nhẹ với dây đỏ',
        equip: 'Dây kháng lực đỏ (Lực nhẹ 40–50%)',
        muscle: 'Linh hoạt khớp vai • Mở ngực',
        sets: 3, reps: '12 lần chậm', durationSec: 45, restSec: 40,
        animType: 'pull_apart', boardColor: 'none',
        formTip: 'Cầm một sợi dây đỏ rộng hơn vai, kéo mở ngang ngực thật chậm rãi kết hợp hít sâu thở đều để giải tỏa căng cơ sau 3 ngày tập đầu tuần.',
        mistakeTip: 'Chỉ dùng 50% sức, ưu tiên biên độ mở vai thoải mái.'
      },
      {
        id: 'glute_bridge_thu',
        name: '2. Nâng hông thư giãn thắt lưng (Không dây)',
        equip: 'Tay không • Thảm tập',
        muscle: 'Cơ mông • Giãn cột sống thắt lưng',
        sets: 2, reps: '12 lần chậm', durationSec: 40, restSec: 40,
        animType: 'glute_bridge', boardColor: 'none',
        formTip: 'Nằm ngửa co gối thoải mái, đẩy hông lên nhẹ nhàng và giữ ở đỉnh 2 giây để máu lưu thông vùng lưng dưới.',
        mistakeTip: 'Thả lỏng hoàn toàn cổ và vai trên thảm.'
      },
      {
        id: 'plank_thu',
        name: '3. Plank cẳng tay giữ chuẩn trục cột sống',
        equip: 'Tay không • Thảm tập',
        muscle: 'Cơ lõi sâu (Core)',
        sets: 2, reps: 'Giữ 35 giây', durationSec: 35, restSec: 45,
        animType: 'plank', boardColor: 'none',
        formTip: 'Chống hai cẳng tay song song, giữ thẳng trục Đầu – Lưng – Mông – Gót chân và thở đều.',
        mistakeTip: 'Không nín thở.'
      }
    ]
  },
  {
    shortName: 'T6', fullName: 'Thứ 6', tag: 'Đẩy Toàn Diện (Lượt 2)',
    focus: 'Tăng tiến độ dày cơ Ngực, Vai và Tay sau trên Bàn E-KING SPORT (Sau 72h phục hồi)',
    exercises: [
      {
        id: 'pushup_blue_t6',
        name: '1. Chống đẩy Ngực mở rộng (Vạch Xanh Dương • T1–T7)',
        equip: 'Bàn E-KING • Lỗ T1–T7 & P1–P7 (Hoặc T3–T8)',
        muscle: 'Cơ ngực ngoài & Ngực lớn',
        sets: 3, reps: '10–12 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'blue',
        formTip: 'Cắm dọc ở 2 lỗ ngoài cùng (T1–T7 & P1–P7) hoặc chéo chuẩn (T3–T8). Hạ ngực chậm 2 giây hít sâu, đẩy lên dứt khoát 1 giây thở ra.',
        mistakeTip: 'Giữ cơ bụng siết nhẹ để lưng không bị võng.'
      },
      {
        id: 'pushup_red_t6',
        name: '2. Chống đẩy Vai ngang mép trên (Vạch Đỏ • T3–T5)',
        equip: 'Bàn E-KING • Lỗ T3–T5 & P3–P5',
        muscle: 'Cơ vai trước & Cầu vai',
        sets: 3, reps: '8–10 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'red',
        formTip: 'Cắm ngang theo vạch Đỏ ở mép trên (T3–T5 & P3–P5) hoặc dọc sát tâm (T5–T11). Hạ sâu và đẩy hết biên độ vai.',
        mistakeTip: 'Giữ cổ thẳng tự nhiên.'
      },
      {
        id: 'pushup_green_t6',
        name: '3. Chống đẩy Tay sau (Vạch Xanh Lá • T3–T9)',
        equip: 'Bàn E-KING • Lỗ T3–T9 & P3–P9',
        muscle: 'Bắp tay sau (Triceps)',
        sets: 3, reps: '8–10 lần', durationSec: 45, restSec: 60,
        animType: 'pushup', boardColor: 'green',
        formTip: 'Cắm dọc cột giữa theo vạch Xanh Lá (T3–T9 & P3–P9), khép sát hai cùi chỏ vào sườn khi hạ xuống.',
        mistakeTip: 'Không bành khuỷu tay ra ngoài.'
      },
      {
        id: 'band_pull_apart_t6',
        name: '4. Kéo dây đỏ cân bằng khớp vai sau buổi đẩy',
        equip: 'Dây kháng lực đỏ',
        muscle: 'Cơ vai sau',
        sets: 2, reps: '15 lần nhẹ', durationSec: 40, restSec: 45,
        animType: 'pull_apart', boardColor: 'none',
        formTip: 'Thực hiện 2 hiệp kéo giãn dây ngang ngực cuối buổi để mở lại khớp vai sau 3 bài chống đẩy.',
        mistakeTip: 'Kéo bằng cơ bả vai, không nhún cổ.'
      }
    ]
  },
  {
    shortName: 'T7', fullName: 'Thứ 7', tag: 'Kéo • Tay • Chân Tổng Hợp',
    focus: 'Bổ sung khối lượng cơ Lưng, Bắp tay trước và Đùi mông cuối tuần',
    exercises: [
      {
        id: 'seated_row_t7',
        name: '1. Ngồi kéo lưng xô với dây kháng lực đỏ',
        equip: 'Dây kháng lực đỏ (Móc lòng bàn chân)',
        muscle: 'Cơ lưng xô',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 50,
        animType: 'seated_row', boardColor: 'none',
        formTip: 'Móc dây qua lòng hai bàn chân, giữ thẳng lưng, kéo cùi chỏ lùi sát sườn và ép bả vai giữ 1 giây.',
        mistakeTip: 'Nhả dây về chậm trong 2 giây.'
      },
      {
        id: 'bicep_curl_t7',
        name: '2. Đứng cuốn bắp tay trước với dây đỏ',
        equip: 'Dây kháng lực đỏ (Giẫm chân)',
        muscle: 'Bắp tay trước (Biceps)',
        sets: 3, reps: '12–15 lần', durationSec: 45, restSec: 45,
        animType: 'bicep_curl', boardColor: 'none',
        formTip: 'Giẫm chân đè chặt dây, khóa cùi chỏ sát hông và cuốn đều hai tay lên vai.',
        mistakeTip: 'Hạ tay xuống chậm, không thả rơi tự do.'
      },
      {
        id: 'squat_band_t7',
        name: '3. Squat đùi mông với dây kháng lực đỏ',
        equip: 'Dây kháng lực đỏ (Giẫm chân & Vắt vai)',
        muscle: 'Đùi trước • Cơ mông',
        sets: 3, reps: '15 lần', durationSec: 50, restSec: 60,
        animType: 'squat', boardColor: 'none',
        formTip: 'Hạ mông sâu đến khi đùi song song mặt sàn rồi đạp mạnh gót chân đứng thẳng dậy.',
        mistakeTip: 'Mở đầu gối theo hướng mũi chân.'
      },
      {
        id: 'pushup_yellow_t7',
        name: '4. Chống đẩy Lưng trên (Vạch Vàng • T2–T9)',
        equip: 'Bàn E-KING • Lỗ T2–T9 & P2–P9',
        muscle: 'Cơ lưng trên • Cơ ổn định vai',
        sets: 2, reps: '8–10 lần', durationSec: 40, restSec: 45,
        animType: 'pushup', boardColor: 'yellow',
        formTip: 'Cắm theo vạch Vàng chéo ngoài (T2–T9 & P2–P9), hạ người có kiểm soát và ép chặt hai bả vai.',
        mistakeTip: 'Giữ cổ tay thẳng với cẳng tay.'
      }
    ]
  },
  {
    shortName: 'CN', fullName: 'Chủ Nhật', tag: 'Nghỉ Ngơi Phục Hồi Cơ',
    focus: 'Cơ bắp tổng hợp Protein và phát triển dày lên trong ngày nghỉ hoàn toàn',
    exercises: [
      {
        id: 'sunday_stretch',
        name: 'Nghỉ ngơi hoàn toàn & Đi bộ thư giãn nhẹ nhàng',
        equip: 'Không dùng dụng cụ',
        muscle: 'Phục hồi hệ thần kinh & cơ bắp',
        sets: 1, reps: 'Đi bộ 10–15 phút', durationSec: 30, restSec: 30,
        animType: 'pull_apart', boardColor: 'none',
        formTip: 'Chủ Nhật dành trọn cho cơ bắp nghỉ ngơi sau 6 ngày tập. Hãy ăn đủ 5 bữa, uống đủ 2.2 lít nước và ngủ đủ 7–8 tiếng.',
        mistakeTip: 'Không tập nặng vào ngày Chủ Nhật.'
      }
    ]
  }
];

// 6. LỊCH TẬP CA TỐI (20:30 - 21:00 PM): 4 BÀI BỤNG + TRỌN BỘ 05 BÀI KÌM BÓP TAY THỰC TẾ
const EVENING_DAYS = [
  {
    shortName: 'T2', fullName: 'Tối Thứ 2', tag: '4 Bài Bụng + Kìm (Bài 1, 2)',
    focus: 'Siết cơ bụng 4 vùng & Tập Kìm bóp tay Thế #1 (Cầm thuận) + Thế #2 (Cầm ngược)',
    exercises: [...CORE_4_ABS, GRIPPER_5_EXERCISES[0], GRIPPER_5_EXERCISES[1]]
  },
  {
    shortName: 'T3', fullName: 'Tối Thứ 3', tag: 'Chuyên 05 Bài Kìm Bóp Tay',
    focus: 'Cơ bụng nghỉ phục hồi — Tập trọn bộ 05 Bài Tập Với Kìm Bóp Tay chuẩn theo hình mẫu',
    exercises: [...GRIPPER_5_EXERCISES]
  },
  {
    shortName: 'T4', fullName: 'Tối Thứ 4', tag: '4 Bài Bụng + Kìm (Bài 3, 4)',
    focus: 'Làm rõ múi bụng & Tập Kìm bóp tay Thế #3 (Tỳ ngón cái) + Thế #4 (Ngón trỏ móc lỗ)',
    exercises: [...CORE_4_ABS, GRIPPER_5_EXERCISES[2], GRIPPER_5_EXERCISES[3]]
  },
  {
    shortName: 'T5', fullName: 'Tối Thứ 5', tag: 'Chuyên 05 Bài Kìm Bóp Tay',
    focus: 'Rèn độ dày cẳng tay, gân cổ tay & lực nắm từ mọi góc với trọn bộ 05 Bài Kìm Bóp Tay',
    exercises: [...GRIPPER_5_EXERCISES]
  },
  {
    shortName: 'T6', fullName: 'Tối Thứ 6', tag: '4 Bài Bụng + Kìm (Bài 1, 5)',
    focus: 'Siết gọn vòng eo & Tập Kìm bóp tay Thế #1 (Cầm thuận) + Thế #5 (Kẹp ngón cái giữ tĩnh)',
    exercises: [...CORE_4_ABS, GRIPPER_5_EXERCISES[0], GRIPPER_5_EXERCISES[4]]
  },
  {
    shortName: 'T7', fullName: 'Tối Thứ 7', tag: 'Bụng + 05 Bài Kìm Toàn Diện',
    focus: 'Buổi tối cuối tuần tổng lực: 4 bài cơ bụng + 5 thế cầm Kìm bóp tay',
    exercises: [...CORE_4_ABS, ...GRIPPER_5_EXERCISES]
  },
  {
    shortName: 'CN', fullName: 'Tối Chủ Nhật', tag: 'Nghỉ Ngơi • Bóp Nhẹ Lưu Thông',
    focus: 'Thư giãn khớp ngón tay nhẹ nhàng, chuẩn bị thể lực cho tuần mới',
    exercises: [
      {
        ...GRIPPER_5_EXERCISES[0],
        id: 'sunday_evening_relax',
        name: 'Bóp Kìm Thế #1 Mức Nhẹ (Lưu thông máu & Thư giãn)',
        equip: 'Kìm bóp tay • Mức nhẹ 20–25 kg',
        sets: 2, reps: '15–20 lần chậm mỗi tay', gripperRecommendedLevel: 25
      }
    ]
  }
];

// 7. GỢI Ý BỮA ĂN MẪU — không phải lịch sử ăn uống của người dùng.
const MEAL_ITEMS = [
  { id: 'meal_pre',       time: '07:00', name: 'Bữa nhẹ trước tập sáng (1 quả chuối / 1 hộp sữa tươi ấm)', cal: 180, prot: 6,  carb: 28, checked: false },
  { id: 'meal_breakfast', time: '08:15', name: 'Bữa sáng hồi cơ (Phở bò / Bún thịt / Bánh mì 2 trứng ốp la)', cal: 520, prot: 24, carb: 62, checked: false },
  { id: 'meal_lunch',     time: '12:00', name: 'Bữa trưa chính (2 chén cơm + 150g Thịt/Cá/Ức gà + Rau xanh)', cal: 680, prot: 34, carb: 85, checked: false },
  { id: 'meal_snack',     time: '16:00', name: 'Bữa phụ chiều (Sữa chua Hy Lạp / Sữa đậu nành + Các loại hạt)', cal: 240, prot: 11, carb: 25, checked: false },
  { id: 'meal_dinner',    time: '18:45', name: 'Bữa tối (1.5–2 chén cơm + Thịt/Trứng/Đậu hũ + Canh rau)', cal: 580, prot: 26, carb: 70, checked: false }
];
