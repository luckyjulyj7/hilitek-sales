// Câu hỏi nhanh của khung chat (không gọi máy chủ).
// Chủ shop sửa trong Quản lý → Website → Cài đặt → Chat hỏi nhanh (webConfig.CHAT). Trống thì dùng bộ mặc định dưới đây.
// Trong câu trả lời có thể ghi {hotline} {zalo} {diachi} {giomocua} {kythuat}, web tự thay bằng thông tin liên hệ hiện tại.
import { SITE, CHAT } from "../config.js";

export const DEFAULT_CHAT_GREETING = "Chào anh/chị, em là trợ lý của Hilitek. Anh/chị cần hỏi gì ạ? Bấm câu hỏi bên dưới hoặc gõ để tìm sản phẩm.";

export const DEFAULT_CHAT_FAQ = [
  { q: "Còn hàng không?", keys: "con hang het hang co san ton kho dat truoc order", a: "Anh/chị gõ tên sản phẩm vào ô chat bên dưới, em báo ngay còn hàng hay hết. Hàng hết có nút \"Báo khi có hàng\" ở trang sản phẩm. Cần gấp hoặc mua số lượng thì nhắn Zalo để nhân viên kiểm tra kho.", zalo: true },
  { q: "Giao hàng đi tỉnh mất mấy ngày?", keys: "giao hang ship van chuyen tinh noi thanh phi ngay cod hoa toc ha noi da nang", a: "Nội thành TP.HCM: trong ngày hoặc trong 24 giờ, miễn phí cho đơn từ 1.000.000đ. Các tỉnh: 2 đến 5 ngày làm việc, phí theo đơn vị vận chuyển. Có giao hoả tốc trong ngày ở nội thành. Anh/chị được kiểm tra hàng trước khi thanh toán.", link: "/chinh-sach-giao-hang", linkText: "Xem chính sách giao hàng" },
  { q: "Bảo hành thế nào?", keys: "bao hanh serial tem loi hong sua", a: "Sản phẩm bảo hành chính hãng theo số serial, không cần giữ hoá đơn giấy. Anh/chị gửi máy về cửa hàng hoặc mang trực tiếp, khách ở tỉnh gửi hàng về Hilitek xử lý giúp. Khách TP.HCM được hỗ trợ máy dùng tạm trong thời gian chờ bảo hành.", link: "/chinh-sach-bao-hanh", linkText: "Xem chính sách bảo hành" },
  { q: "Hàng có chính hãng không?", keys: "chinh hang auth fake nhai hang that moi seal nguyen hop tem", a: "Hilitek chỉ bán hàng chính hãng, có tem và số serial để tra cứu bảo hành, xuất được hoá đơn VAT. Anh/chị được mở hộp kiểm tra serial, phụ kiện trước khi thanh toán." },
  { q: "Đổi trả trong bao lâu?", keys: "doi tra hoan tien doa loi doi moi", a: "Đổi mới trong 7 ngày đầu nếu sản phẩm lỗi do nhà sản xuất hoặc lỗi DOA (hỏng ngay khi mở hộp). Sản phẩm cần còn đủ hộp, phụ kiện và tem. Giao sai mẫu hoặc thiếu phụ kiện thì đổi, bổ sung trong 24 giờ.", link: "/chinh-sach-doi-tra", linkText: "Xem chính sách đổi trả" },
  { q: "Có xuất hoá đơn VAT không?", keys: "vat hoa don xuat cong ty doanh nghiep thue mst", a: "Có ạ. Hilitek xuất hoá đơn VAT điện tử cho cả cá nhân và doanh nghiệp. Khi đặt hàng anh/chị ghi tên công ty, mã số thuế và email nhận hoá đơn là được." },
  { q: "Thanh toán, trả góp thế nào?", keys: "thanh toan chuyen khoan tra gop the tin dung tien mat cod", a: "Anh/chị trả tiền mặt hoặc quẹt thẻ tại cửa hàng, chuyển khoản, hoặc thanh toán khi nhận hàng (COD). Có trả góp qua thẻ tín dụng và công ty tài chính cho đơn đủ điều kiện.", link: "/huong-dan-thanh-toan", linkText: "Xem hướng dẫn thanh toán" },
  { q: "Tư vấn build PC theo ngân sách", keys: "build pc cau hinh rap may ngan sach choi game do hoa tu van", a: "Anh/chị thử công cụ Xây dựng cấu hình để tự chọn linh kiện và xem tổng tiền. Muốn được tư vấn theo ngân sách và nhu cầu (chơi game, đồ hoạ, văn phòng), anh/chị nhắn Zalo cho kỹ thuật nhé.", link: "/xay-dung-cau-hinh", linkText: "Mở Xây dựng cấu hình", zalo: true },
  { q: "Có lắp đặt tận nơi không?", keys: "lap dat rap may tan noi tai nha lap pc lap rap ky thuat den nha", a: "Có ạ. Khách ráp bộ PC tại Hilitek được miễn phí giao và lắp đặt tận nơi trong bán kính khoảng 20km ở TP.HCM. Các trường hợp khác anh/chị gọi kỹ thuật {kythuat} để được báo lịch và chi phí.", link: "/chinh-sach-giao-hang", linkText: "Xem chính sách giao hàng" },
  { q: "Thu cũ đổi mới, lên đời thế nào?", keys: "thu cu doi moi len doi nang cap thu lai ban lai", a: "Hilitek thu lại linh kiện đã mua tại cửa hàng khi anh/chị nâng cấp hoặc đổi ý. Dưới 1 tuần khấu trừ từ 25% giá trị theo hoá đơn, dưới 1 tháng từ 30% (gear và màn hình cao hơn 5%). Sản phẩm cần còn đủ hộp, tem và phụ kiện.", link: "/chinh-sach-bao-hanh", linkText: "Xem chi tiết" },
  { q: "Cửa hàng ở đâu, mấy giờ mở cửa?", keys: "dia chi o dau cua hang showroom gio mo cua lam viec ban do xem hang", a: "Cửa hàng ở {diachi}. Mở cửa {giomocua}. Anh/chị gọi {hotline} trước khi qua để Hilitek chuẩn bị sẵn hàng.", link: "/lien-he", linkText: "Xem bản đồ" },
  { q: "Báo giá số lượng cho công ty?", keys: "bao gia so luong si cong ty doanh nghiep du an dai ly", a: "Hilitek có giá riêng cho doanh nghiệp và đơn số lượng, kèm hoá đơn VAT. Anh/chị nhắn Zalo danh sách hàng cần mua, nhân viên gửi báo giá trong ngày.", zalo: true },
  { q: "Tra cứu đơn hàng, bảo hành", keys: "tra cuu don hang kiem tra bao hanh serial trang thai", a: "Anh/chị tra cứu đơn hàng bằng số điện thoại đặt hàng, tra cứu bảo hành bằng số serial in trên tem hoặc thân máy.", link: "/tra-cuu-don-hang", linkText: "Tra cứu đơn hàng", link2: "/bao-hanh", link2Text: "Tra cứu bảo hành" },
];

const fill = (t) => String(t || "")
  .replace(/\{hotline\}/g, SITE.phone).replace(/\{zalo\}/g, SITE.zalo).replace(/\{diachi\}/g, SITE.address)
  .replace(/\{giomocua\}/g, SITE.workingHours).replace(/\{kythuat\}/g, SITE.techPhone || SITE.phone);

/** Bộ câu hỏi đang dùng: của chủ shop nếu đã soạn, không thì bộ mặc định. */
export function chatData() {
  const own = Array.isArray(CHAT.faq) ? CHAT.faq.filter((f) => f && String(f.q || "").trim() && String(f.a || "").trim()) : [];
  const faq = (own.length ? own : DEFAULT_CHAT_FAQ).map((f) => ({ ...f, a: fill(f.a) }));
  return { greeting: fill(String(CHAT.greeting || "").trim() || DEFAULT_CHAT_GREETING), faq };
}
