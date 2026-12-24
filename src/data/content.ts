/**
 * ĐÂY LÀ FILE DUY NHẤT BẠN CẦN SỬA.
 * Sửa chữ nằm giữa hai dấu ngoặc kép "...", giữ nguyên dấu phẩy ở cuối dòng.
 */

/* ---------------------------------------------------------------------------
 * 1. LINK GOOGLE FORM
 * Để rỗng "" thì nút "Gửi lời chúc" tự ẩn. Dán link vào là nút hiện ra.
 * ------------------------------------------------------------------------- */
export const SUBMIT_FORM_URL: string = "";

/* ---------------------------------------------------------------------------
 * 2. TIÊU ĐỀ VÀ LOGO
 * Logo đặt trong public/logos/. Chưa có file thì hiện tên công ty.
 * ------------------------------------------------------------------------- */
export const SITE = {
  title: ["GIÁNG SINH", "KẾT NỐI"],
  subtitle: "Gửi một lời chúc, trao thêm niềm vui.",
  exploreButton: "Khám phá",
};

export const COMPANIES = {
  "phuc-thien": { name: "Phúc Thiện Pharma", logo: "phuc-thien.png" },
  "phuc-thinh": { name: "Phúc Thịnh Vaccine", logo: "phuc-thinh.png" },
  "3dtv": { name: "3D Tech Vision", logo: "3dtv.png" },
} as const;

export type CompanyId = keyof typeof COMPANIES;

/* ---------------------------------------------------------------------------
 * 3. LỜI CHÚC NGẪU NHIÊN (20 câu, thêm bớt tùy ý)
 * ------------------------------------------------------------------------- */
export const GREETINGS: string[] = [
  "Chúc bạn một mùa Giáng sinh ấm áp bên những người mình thương.",
  "Mong những cố gắng thầm lặng của bạn trong năm qua đều được nhìn thấy và trân trọng.",
  "Chúc bạn đêm nay ngủ thật ngon, điện thoại im lặng và không hạn chót nào ghé thăm.",
  "Cảm ơn bạn vì đã là một đồng nghiệp tử tế. Chúc bạn nhận lại thật nhiều sự tử tế.",
  "Chúc bạn khép lại năm 2026 nhẹ nhõm và mở cửa năm mới bằng một nụ cười.",
  "Mong gia đình bạn mạnh khỏe, bữa cơm cuối năm đủ mặt và tiếng cười thì dư.",
  "Chúc bạn có một Giáng sinh đúng ý mình: rộn ràng nếu thích vui, yên tĩnh nếu cần nghỉ.",
  "Năm qua bạn đã đi một quãng đường dài. Chúc bạn có vài ngày thật chậm để ngắm lại nó.",
  "Chúc những điều bạn đang ấp ủ sẽ gặp đúng người, đúng lúc, đúng cơ hội.",
  "Mong cà phê của bạn luôn nóng, đường về luôn thông thoáng và cuối tuần luôn đủ dài.",
  "Chúc bạn thật nhiều sức khỏe, để mọi dự định khác đều có thể bắt đầu.",
  "Chúc bạn năm mới có thêm những cuộc họp ngắn và những bữa trưa dài.",
  "Mong niềm vui đến với bạn từ những điều nhỏ: một tin nhắn, một món ngon, một buổi chiều rảnh.",
  "Chúc bạn luôn có đồng đội để hỏi, để nhờ và để cùng ăn mừng.",
  "Mong năm 2027 đến với bạn nhẹ nhàng, công việc hanh thông và lòng thì an.",
  "Chúc bạn một mùa lễ nhiều ảnh đẹp, nhiều món ngon và ít tin nhắn công việc.",
  "Chúc bạn tìm thấy niềm vui trong việc mình làm và tự hào về cách mình làm nó.",
  "Chúc bạn ấm áp trong những ngày se lạnh và bình tĩnh trong những ngày bận rộn.",
  "Chúc ngôi nhà của bạn sáng đèn, bếp có mùi thơm và phòng khách đầy tiếng nói cười.",
  "Giáng sinh an lành nhé! Mong bạn luôn thấy mình được chào đón ở nơi làm việc này.",
];

/* ---------------------------------------------------------------------------
 * 4. ẢNH NHÂN VIÊN VÀ LỜI CHÚC TRÊN KHÔNG GIAN CHUNG
 *
 * photo    Tên ảnh trong public/staff/. Viết "01" hay "01.jpg" đều được.
 * name     Tên người trong ảnh. Để "" nếu không muốn hiện tên.
 * company  "phuc-thien", "phuc-thinh" hoặc "3dtv". Bỏ trống cũng được.
 * wish     Lời chúc. Bỏ trống thì ảnh chỉ nằm trong trái tim và chế độ Lưới.
 *
 * Ví dụ:
 *   { photo: "lan-ke-toan.jpg", name: "Chị Lan", company: "phuc-thien", wish: "Chúc cả nhà vui!" },
 *
 * Trái tim tự lớn lên theo số ảnh. Ô chưa có ảnh hiện một thẻ chữ.
 * ------------------------------------------------------------------------- */
export interface StaffEntry {
  photo?: string;
  name?: string;
  company?: CompanyId;
  wish?: string;
}

export const STAFF: StaffEntry[] = [
  { photo: "01", name: "", wish: "Chúc cả ba công ty một mùa Giáng sinh đầy ắp tiếng cười." },
  { photo: "02", name: "", wish: "Cảm ơn mọi người vì một năm đã làm việc hết mình và luôn đỡ nhau những lúc bận nhất." },
  { photo: "03", name: "", wish: "Mong ai cũng được về nhà sớm tối nay và ăn một bữa thật ngon cùng gia đình." },
  { photo: "04", name: "", wish: "Chúc tập thể mình luôn khỏe, luôn vui và luôn có nhau." },
  { photo: "05", name: "", wish: "Giáng sinh an lành! Hẹn gặp lại mọi người trong năm mới với thật nhiều năng lượng." },
  { photo: "06", name: "", wish: "Chúc mỗi người nhận được đúng món quà mình đang mong." },
  { photo: "07", name: "", wish: "Một năm đã qua có nhiều việc khó, nhưng chúng ta đã đi cùng nhau. Cảm ơn cả nhà!" },
  { photo: "08", name: "", wish: "Chúc các anh chị luôn giữ được nụ cười và ngọn lửa với công việc." },
  { photo: "09", name: "", wish: "Mong mùa lễ này là lúc mọi người thật sự được nghỉ ngơi." },
  { photo: "10", name: "", wish: "Chúc năm 2027 của chúng ta có thêm nhiều dự án hay và nhiều chuyến đi vui." },
  { photo: "11", name: "", wish: "Gửi lời chúc bình an tới tất cả đồng nghiệp và gia đình." },
  { photo: "12", name: "", wish: "Khác công ty nhưng chung một niềm vui. Giáng sinh ấm áp nhé cả nhà!" },
  { photo: "13" },
  { photo: "14" },
  { photo: "15" },
  { photo: "16" },
  { photo: "17" },
  { photo: "18" },
  { photo: "19" },
  { photo: "20" },
  { photo: "21" },
  { photo: "22" },
  { photo: "23" },
  { photo: "24" },
  { photo: "25" },
  { photo: "26" },
  { photo: "27" },
];

/** Chữ trên các ô chưa có ảnh trong trái tim. Mỗi mục nên là hai từ ngắn. */
export const HEART_WORDS: string[] = [
  "An lành", "Ấm áp", "Sum vầy", "Niềm vui", "Kết nối", "Yêu thương", "Bình an",
  "Sẻ chia", "Đồng lòng", "Biết ơn", "May mắn", "Hy vọng", "Đủ đầy", "Tin yêu",
];
