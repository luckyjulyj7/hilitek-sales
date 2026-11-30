import { ARTICLES } from "./data/articles.js";
/**
 * Cấu hình hiển thị của website bán hàng.
 *
 * ⚠️ CÁC GIÁ TRỊ "C<...>" LÀ CHỖ TRỐNG — thay bằng thông tin thật của Hilitek
 *    trước khi đưa web vào dùng. Chỉ sửa file này, không cần đụng tới component.
 */

export const SITE = {
  name: "HILITEK",
  tagline: "Máy chơi game cầm tay, phím chuột & linh kiện PC chính hãng",

  // ┌───────────────────────────────────────────────────────────────────────┐
  // │  CHỖ ĐỂ THÊM LOGO:  hilitek-app/public/logo.png                        │
  // │  Chép file logo Hilitek vào thư mục `public/`, đặt tên `logo.png`     │
  // │  (hoặc .jpg / .webp / .svg cũng được) — web tự nhận, không cần sửa gì.│
  // │  Bản vẽ vector tạm `/logo.svg` sẽ tự bị thay khi có file thật.        │
  // └───────────────────────────────────────────────────────────────────────┘
  logo: {
    src: "/logo-sm.png", // bản 192px nhẹ (6KB) của logo.png — logo chỉ hiện ~34-40px, không cần ảnh 144KB
    alts: ["/logo.jpg", "/logo.jpeg", "/logo.webp"],
    fallbackSrc: "/logo.svg",
    wordmark: true, // false nếu file logo đã có sẵn chữ "Hilitek"
  },
  intro:
    "Hilitek phân phối linh kiện PC, gaming gear, thiết bị lưu trữ, màn hình và phần mềm bản quyền — hàng chính hãng, đủ hoá đơn VAT, bảo hành tra cứu theo số serial.",

  // Pháp lý — hiện ở chân trang + trang hướng dẫn thanh toán.
  legalName: "Công Ty TNHH TM DV HiLi",
  taxCode: "0316296138",
  // Tài khoản ngân hàng nhận chuyển khoản.
  bank: {
    name: "ACB (Ngân hàng Á Châu)",
    accountNumber: "19551097",
    branch: "Phòng giao dịch Lý Thường Kiệt",
    holder: "CÔNG TY TNHH TM DV HILI",
    // Mã ngân hàng (BIN) theo chuẩn VietQR — dùng để tạo mã QR chuyển khoản tự động điền số tiền.
    // Đổi ngân hàng thì nhớ đổi luôn mã này (tra cứu tại vietqr.io/danh-sach-ngan-hang) — sai mã QR sẽ trỏ nhầm ngân hàng.
    bin: "970416",
  },

  // --- Liên hệ ---
  phone: "0869 196 079", // HOTLINE chính — dùng khắp website (nút gọi, footer, Zalo...)
  phoneRaw: "0869196079", // dùng cho href tel: — chỉ chữ số
  // Số hỗ trợ kỹ thuật — hiện thành dòng thứ 2 ở góc phải header. Để trống nếu không dùng.
  techPhone: "0939 206 868",
  techPhoneRaw: "0939206868",
  // (Tuỳ chọn) Ghi đè hẳn danh sách hotline ở header. Bỏ trống để tự dựng từ phone + techPhone.
  hotlines: [],
  zalo: "0869 196 079",
  zaloHref: "https://zalo.me/0869196079",
  messengerHref: "https://m.me/HiLiPC627A",
  email: "hilitekcom3005@gmail.com",
  address: "6/27A Đường Số 3, C/x Lữ Gia, Phường Phú Thọ, TP Hồ Chí Minh, Việt Nam",
  workingHours: "8:00 – 21:00, cả T7 & CN", // sửa lại nếu khác
  // Google Maps: URL nhúng CHÍNH THỨC lấy từ Google Maps → Share → Embed a map → copy src="...".
  // (Không dùng dạng "maps?q=...&output=embed" — dạng đó hay bị Google chuyển hướng qua 1 bước
  // có X-Frame-Options: SAMEORIGIN, khiến bản đồ không hiện được trên một số trình duyệt di động.)
  // Đổi địa chỉ: mở lại Google Maps → Share → Embed a map → dán URL src mới vào đây.
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4930578386857!2d106.654704!3d10.773498000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752ec0eee44efd%3A0xdb1ba03123914dd6!2zNi8yN0EgxJAuIFPhu5EgMyBDxrAgWMOhIEzhu68gR2lhLCBQaMO6IFRo4buNLCBI4buTIENow60gTWluaCwgVmlldG5hbQ!5e0!3m2!1svi!2s!4v1788612575639!5m2!1svi!2s",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=6%2F27A%20%C4%90%C6%B0%E1%BB%9Dng%20S%E1%BB%91%203%2C%20C%C6%B0%20x%C3%A1%20L%E1%BB%AF%20Gia%2C%20Ph%C6%B0%E1%BB%9Dng%20Ph%C3%BA%20Th%E1%BB%8D%2C%20TP%20H%E1%BB%93%20Ch%C3%AD%20Minh",
  facebookHref: "https://www.facebook.com/HiLiPC627A",

  // Kênh bán hàng / mạng xã hội khác — hiện ở chân trang + sidebar trang sản phẩm.
  // Điền link thật vào `href`; chỗ nào còn "C<...>" sẽ hiện mờ (chưa có link).
  socials: [
    { kind: "facebook", label: "Fanpage", href: "https://www.facebook.com/HiLiPC627A" },
    { kind: "zalo", label: "Zalo OA", href: "C<link Zalo OA>" },
    { kind: "shopee", label: "Shopee", href: "C<link Shopee>" },
    { kind: "tiktok", label: "TikTok Shop", href: "C<link TikTok>" },
    { kind: "youtube", label: "YouTube", href: "C<link YouTube>" },
  ],

  // --- Chính sách (hiển thị ở trang Chính sách + trang Bảo hành) ---
  policies: [
    {
      title: "Bảo hành chính hãng theo serial",
      body:
        "Mọi sản phẩm có số serial được ghi nhận khi xuất kho. Khách tra cứu thời hạn bảo hành bằng số serial in trên tem/thân máy — không cần giữ hoá đơn giấy.",
    },
    { title: "Đổi trả", body: "C<mô tả chính sách đổi trả: thời gian, điều kiện tem/hộp, chi phí...>" },
    { title: "Giao hàng", body: "C<mô tả giao hàng: nội thành / toàn quốc, đối tác vận chuyển, phí, thời gian>" },
    { title: "Thanh toán", body: "C<mô tả hình thức thanh toán: tiền mặt, chuyển khoản, COD...>" },
  ],
};

/**
 * Các mục nằm trên thanh nav (cạnh nút "Danh mục sản phẩm") — kiểu maianhpc.vn.
 * `to` là route nội bộ; đổi đích khi có trang riêng.
 */
export const SUPPORT_LINKS = [
  { label: "Hướng dẫn thanh toán", to: "/huong-dan-thanh-toan", icon: "CreditCard" },
  { label: "Hướng dẫn trả góp", to: "/huong-dan-thanh-toan", icon: "Wallet" },
  { label: "Chính sách giao hàng", to: "/chinh-sach-giao-hang", icon: "Truck" },
  { label: "Chính sách bảo hành", to: "/bao-hanh", icon: "ShieldCheck" },
  { label: "Xây dựng cấu hình PC", to: "/xay-dung-cau-hinh", icon: "Wrench" },
];

/** Bật/tắt tính năng chưa hoàn thiện. */
export const FEATURES = {
  // Tra cứu bảo hành trực tuyến theo serial — đã nối api/web/warranty.js.
  warrantyLookup: true,
};

/** Điểm tích luỹ — chủ shop bật/tắt và chỉnh tỷ lệ trong "Cấu hình web" (ghi đè qua applyWebConfig). */
export const LOYALTY = { enabled: false, rateVnd: 10000, minOrderValue: 0 };
// Khung chat hỏi nhanh — ghi đè bằng webConfig.CHAT. faq rỗng = dùng bộ mặc định trong components/chatFaq.js.
export const CHAT = { greeting: "", hint: true, faq: [] };

/** Ngưỡng để gắn nhãn "Sắp hết" trên thẻ sản phẩm. */
export const LOW_STOCK_THRESHOLD = 5;

/**
 * Menu 2 tầng:  NHÓM CHÍNH (group)  →  DANH MỤC PHỤ (sub).
 *
 * group: { group, slug, icon, subs: [ { name, slug } ] }
 *   sub  = 1 "group sản phẩm" do shop tự đặt tên (VD: "Bàn phím cơ", "Màn hình 144Hz",
 *          "PC Gaming tầm trung"...). Khi thêm/sửa sản phẩm, tick chọn sản phẩm thuộc
 *          danh mục phụ nào (chọn nhiều được) — lưu ở `web.categories` của sản phẩm.
 *   TÊN sub phải KHÁC NHAU trên toàn menu.
 *
 * Ngoài các sub tự đặt, menu xổ ra + trang danh mục còn TỰ SINH 2 cột:
 *   • "Thương hiệu" — từ Nhãn hiệu của các sản phẩm trong nhóm
 *   • "Khoảng giá"  — theo PRICE_BUCKETS bên dưới
 *
 * Chỉnh trong app quản lý: Website → Cấu hình web → "Danh mục sản phẩm web".
 * icon = tên icon lucide (xem components/groupIcons.js).
 */
/**
 * Cây danh mục — tối đa 4 CẤP: Nhóm chính (group) > Danh mục phụ > Danh mục con > Danh mục nhỏ.
 * Từ cấp "Danh mục phụ" trở xuống, mỗi mục là { name, slug, subs?: [...] } — `subs` có thể lồng
 * tiếp (tối đa tới cấp 4). Xem 1 danh mục CHA sẽ tự gộp luôn sản phẩm của mọi danh mục CON/CHÁU
 * bên dưới (không cần gắn lặp lại). Tên mỗi mục phải DUY NHẤT trên toàn cây (mọi cấp).
 */
export const MENU = [
  {
    group: "Linh kiện PC", slug: "linh-kien-pc", icon: "Cpu",
    subs: [
      { name: "Card màn hình", slug: "card-man-hinh" },
      { name: "CPU", slug: "cpu" },
      {
        name: "Mainboard", slug: "mainboard",
        subs: [
          { name: "Mainboard Intel", slug: "mainboard-intel", subs: [
            { name: "Socket LGA1700", slug: "mainboard-intel-lga1700" },
          ] },
          { name: "Mainboard AMD", slug: "mainboard-amd", subs: [
            { name: "Socket AM5", slug: "mainboard-amd-am5" },
          ] },
        ],
      },
      { name: "RAM", slug: "ram" },
      { name: "Nguồn máy tính", slug: "nguon-may-tinh" },
      { name: "Tản nhiệt", slug: "tan-nhiet" },
    ],
  },
  {
    group: "Gaming Gear", slug: "gaming-gear", icon: "Gamepad2",
    subs: [
      { name: "Bàn phím", slug: "ban-phim" },
      { name: "Chuột", slug: "chuot" },
      { name: "Tai nghe", slug: "tai-nghe" },
      { name: "Lót chuột", slug: "lot-chuot" },
    ],
  },
  {
    group: "Thiết bị lưu trữ", slug: "luu-tru", icon: "HardDrive",
    subs: [
      { name: "Ổ cứng SSD", slug: "o-cung-ssd" },
      { name: "Ổ cứng HDD", slug: "o-cung-hdd" },
      { name: "SSD di động", slug: "ssd-di-dong" },
      { name: "USB & Thẻ nhớ", slug: "usb-the-nho" },
    ],
  },
  {
    group: "Màn hình", slug: "man-hinh", icon: "Monitor",
    subs: [
      { name: "Màn hình gaming", slug: "man-hinh-gaming" },
      { name: "Màn hình văn phòng", slug: "man-hinh-van-phong" },
    ],
  },
  {
    group: "Phần mềm & Gia dụng", slug: "phan-mem-gia-dung", icon: "AppWindow",
    subs: [
      { name: "Phần mềm bản quyền", slug: "phan-mem-ban-quyen" },
      { name: "Gia dụng", slug: "gia-dung" },
    ],
  },
];

/** Cột "Khoảng giá" tự sinh trong menu + trang danh mục. */
export const PRICE_BUCKETS = [
  { label: "Dưới 1 triệu", max: 1000000 },
  { label: "1 – 3 triệu", min: 1000000, max: 3000000 },
  { label: "3 – 5 triệu", min: 3000000, max: 5000000 },
  { label: "5 – 10 triệu", min: 5000000, max: 10000000 },
  { label: "10 – 20 triệu", min: 10000000, max: 20000000 },
  { label: "Trên 20 triệu", min: 20000000 },
];
export const priceInRange = (price, min, max) => {
  const n = Number(price) || 0;
  if (min != null && n < Number(min)) return false;
  if (max != null && n > Number(max)) return false;
  return true;
};
export function priceBucketQuery(b, group) {
  const q = {};
  if (group) q.group = group;
  if (b.min != null) q.pmin = b.min;
  if (b.max != null) q.pmax = b.max;
  return q;
}

/** Cấp tối đa của cây danh mục (không tính nhóm chính): 1=Danh mục phụ, 2=Con, 3=Nhỏ. */
export const MAX_CATEGORY_DEPTH = 3;

/** Mọi tên danh mục (mọi cấp, đệ quy) — dùng cho ô "Danh mục phụ trên web" của sản phẩm. */
export function allWebCategories(menu = MENU) {
  const out = [];
  const walk = (nodes) => (nodes || []).forEach((s) => {
    if (s.name && !out.includes(s.name)) out.push(s.name);
    walk(s.subs);
  });
  (menu || []).forEach((g) => walk(g.subs));
  return out;
}
/** [{ group, subs:[tên] }] — CHỈ cấp 1 (Danh mục phụ trực tiếp), cho ô chọn có nhóm ở app quản lý. */
export function webCategoryGroups(menu = MENU) {
  return (menu || []).map((g) => ({ group: g.group, subs: (g.subs || []).map((s) => s.name).filter(Boolean) }));
}

/**
 * Cây danh mục dạng phẳng, kèm đủ thông tin để vẽ UI dạng cây (thu gọn/xổ ra) hoặc breadcrumb:
 *   [{ name, slug, depth, parent, group, hasChildren, node }]
 * `depth`: 0 = nhóm chính, 1 = Danh mục phụ, 2 = Con, 3 = Nhỏ. `parent`: tên cha trực tiếp ("" nếu cha là nhóm chính).
 */
export function flattenMenuTree(menu = MENU) {
  const out = [];
  const walk = (nodes, group, parent, depth) => (nodes || []).forEach((node) => {
    if (!node.name) return;
    out.push({ name: node.name, slug: node.slug || "", depth, parent, group, hasChildren: !!(node.subs || []).length, node });
    walk(node.subs, group, node.name, depth + 1);
  });
  (menu || []).forEach((g) => walk(g.subs, g.group, "", 1));
  return out;
}

/** Tra nhanh (đệ quy mọi cấp): tên danh mục -> nhóm chính · tên cha trực tiếp · tập tên con/cháu. */
export const CATEGORY_TO_GROUP = {};
export const CATEGORY_PARENT = {};
export const CATEGORY_DEPTH = {};
const CATEGORY_DESCENDANTS = {};
// Tên các NHÓM CHÍNH (cấp cao nhất). Sản phẩm có thể gán thẳng vào nhóm chính (VD "Gia dụng" khi
// nhóm chưa có danh mục con) — productGroups() nhận các tên này là nhóm của sản phẩm.
const GROUP_NAMES = new Set();
function rebuildCatToGroup(menu = MENU) {
  GROUP_NAMES.clear();
  (menu || []).forEach((g) => { if (g && g.group) GROUP_NAMES.add(g.group); });
  [CATEGORY_TO_GROUP, CATEGORY_PARENT, CATEGORY_DEPTH, CATEGORY_DESCENDANTS].forEach((obj) =>
    Object.keys(obj).forEach((k) => delete obj[k])
  );
  const walk = (node, group, parent, depth) => {
    if (node.name) {
      CATEGORY_TO_GROUP[node.name] = group;
      CATEGORY_PARENT[node.name] = parent;
      CATEGORY_DEPTH[node.name] = depth;
      CATEGORY_DESCENDANTS[node.name] = new Set();
    }
    (node.subs || []).forEach((child) => {
      walk(child, group, node.name || parent, depth + 1);
      if (node.name && child.name) {
        CATEGORY_DESCENDANTS[node.name].add(child.name);
        CATEGORY_DESCENDANTS[child.name].forEach((d) => CATEGORY_DESCENDANTS[node.name].add(d));
      }
    });
  };
  (menu || []).forEach((g) => (g.subs || []).forEach((s) => walk(s, g.group, "", 1)));
}
rebuildCatToGroup();
export { rebuildCatToGroup };

/** Danh sách tên con/cháu (đệ quy) của 1 danh mục — dùng để "xem cha thấy luôn hàng của con". */
export function categoryDescendants(cat) {
  return [...(CATEGORY_DESCENDANTS[cat] || [])];
}

/** Breadcrumb đầy đủ từ nhóm chính tới 1 danh mục (mọi cấp): [nhóm, phụ, con, nhỏ]. */
export function categoryBreadcrumb(cat) {
  const chain = [];
  let cur = cat;
  while (cur) { chain.unshift(cur); cur = CATEGORY_PARENT[cur] || ""; }
  const group = CATEGORY_TO_GROUP[cat];
  if (group) chain.unshift(group);
  return chain;
}

/* ── Helpers ── */
export function productCategories(p) {
  if (Array.isArray(p.categories) && p.categories.length) return p.categories;
  return p.category ? [p.category] : [];
}
export function productGroups(p) {
  if (p.group) return [p.group];
  return [...new Set(productCategories(p).map((c) => CATEGORY_TO_GROUP[c] || (GROUP_NAMES.has(c) ? c : "")).filter(Boolean))];
}
export const productInGroup = (p, group) => productGroups(p).includes(group);

/** Sản phẩm thuộc nhóm này mở trang bán tối riêng thay cho trang sản phẩm thường. */
export const GAME_GROUP = "Máy chơi game cầm tay";
export const isGameProduct = (p) => !!p && (productInGroup(p, GAME_GROUP) || productCategories(p).includes(GAME_GROUP));
// Sản phẩm thuộc 1 danh mục nếu gắn ĐÚNG danh mục đó, HOẶC gắn 1 danh mục con/cháu bên dưới nó
// (xem danh mục cha sẽ tự gộp luôn hàng của các nhánh con).
export function productInCategory(p, cat) {
  const cats = productCategories(p);
  if (cats.includes(cat)) return true;
  const desc = CATEGORY_DESCENDANTS[cat];
  return !!desc && cats.some((c) => desc.has(c));
}

/** Nhãn hiệu của các sản phẩm thuộc 1 nhóm — cho cột "Thương hiệu" tự sinh. */
export function brandsInGroup(products, group) {
  const set = new Set();
  (products || []).forEach((p) => {
    if ((!group || productInGroup(p, group)) && p.brand) set.add(p.brand);
  });
  return [...set].sort((a, b) => a.localeCompare(b, "vi"));
}

/**
 * Khu vực poster / banner trang chủ (bố cục kiểu maianhpc.vn).
 * Giờ chỉ là KHUNG TRỐNG — khi có ảnh, thêm `image` (đặt file trong `public/`,
 * ví dụ "/posters/hero.jpg") và `href` ("/danh-muc?..." hoặc link ngoài).
 * `w`/`h` chỉ để hiển thị gợi ý kích thước trên khung trống, không ép ảnh.
 *
 * Poster CHÍNH chạy được slide nhiều ảnh: điền `slides: [{ image, href }, ...]`.
 *   - 2 ảnh trở lên  -> tự chạy slide (đổi mỗi 5 giây) + nút ‹ › + chấm chỉ số.
 *   - 1 ảnh          -> ảnh tĩnh.
 *   - không có slide  -> quay lại dùng `image`/`href` đơn (nếu có), không thì khung gợi ý.
 * Chỉnh trong app quản lý: Website -> Cấu hình web -> "Poster chính (slider)".
 */
export const HOME_POSTERS = {
  hero: { w: 892, h: 460, label: "Poster chính (slider)", image: "", href: "", slides: [] },
  side: [
    { w: 300, h: 226, label: "Poster phụ 1", image: "", href: "" },
    { w: 300, h: 226, label: "Poster phụ 2", image: "", href: "" },
  ],
  strip: [
    { w: 394, h: 150, label: "Banner 1", image: "", href: "" },
    { w: 394, h: 150, label: "Banner 2", image: "", href: "" },
  ],
};

/**
 * Flash Sale — khối nổi bật ngay dưới dải đếm ngược ở trang chủ.
 * Dùng cùng bộ lọc như HOME_SECTIONS + thêm `minDiscount` (chỉ lấy hàng giảm sâu).
 * Chỉnh ở app quản lý → Website → Cấu hình web → "Flash Sale".
 */
// Khối Flash Sale trang chủ = các sản phẩm web được gán danh mục đặc biệt này.
// Danh mục này KHÔNG nằm trong menu; chủ shop tick "Đưa vào Flash Sale" ở từng sản phẩm web.
export const FLASH_SALE_CATEGORY = "Flash Sale";

export const FLASH_SALE = {
  enabled: true,
  endsAt: "",          // thời điểm kết thúc; để trống = tự +2 ngày (demo)
  title: "Flash Sale",
  sort: "discount",    // discount | priceAsc | priceDesc | name | newest
  limit: 12,
  layout: "carousel",  // carousel | marquee | grid
};

/**
 * KHỐI SẢN PHẨM TRANG CHỦ — các hàng sản phẩm chạy ngang ở trang chủ
 * (kiểu hotgear.vn / nguyencongpc.vn). Chủ shop tự thêm/sửa ở
 *   app quản lý → Website → Cấu hình web → "Khối sản phẩm trang chủ".
 *
 * Mỗi khối:
 *   title     : tên khối hiện trên trang chủ (VD "Laptop khuyến mãi Hot")
 *   group     : lọc theo NHÓM CHÍNH (tên trong MENU) — "" = mọi nhóm
 *   cat       : lọc theo DANH MỤC PHỤ (tên sub) — "" = mọi danh mục
 *   brand     : lọc theo thương hiệu — "" = mọi thương hiệu
 *   onSale    : true = chỉ lấy sản phẩm đang giảm giá
 *   pmin/pmax : lọc khoảng giá (đ) — null = không giới hạn
 *   skus      : mảng SKU chọn tay — nếu có, DÙNG ĐÚNG danh sách này (bỏ qua các lọc trên)
 *   sort      : "discount" | "priceAsc" | "priceDesc" | "name" | "newest"
 *   limit     : số sản phẩm tối đa
 *   rows      : 1 hoặc 2 (số dòng khi cuộn ngang)
 *   layout    : "carousel" (nút ‹ ›) | "marquee" (tự chạy phải→trái) | "grid" (lưới, không cuộn)
 *   seeAllText: chữ nút xem tất cả (mặc định "Xem tất cả")
 *   seeAllHref: link xem tất cả tự đặt (VD "/danh-muc?..."); bỏ trống = tự suy từ bộ lọc
 *   enabled   : bật/tắt khối
 */
export const HOME_SECTIONS = MENU.map((g) => ({
  title: g.group,
  group: g.group,
  cat: "",
  brand: "",
  onSale: false,
  pmin: null,
  pmax: null,
  skus: [],
  sort: "discount",
  limit: 12,
  rows: 1,
  layout: "carousel",
  seeAllText: "Xem tất cả",
  seeAllHref: "",
  enabled: true,
}));

/**
 * DANH MỤC RIÊNG (bộ sưu tập) do chủ shop tạo: [{ name, showInMenu }].
 * Sản phẩm gắn vào bằng chính tên đó trong web.categories. Không nằm trong MENU; riêng khối nào
 * bật showInMenu thì applyWebConfig thêm thành 1 nhóm (không có danh mục con) ở cuối menu.
 */
export const COLLECTIONS = [];

export const HOME_SECTION_SORTS = [
  { id: "discount", label: "Giảm giá nhiều nhất" },
  { id: "newest", label: "Mới nhất" },
  { id: "priceAsc", label: "Giá thấp → cao" },
  { id: "priceDesc", label: "Giá cao → thấp" },
  { id: "name", label: "Tên A → Z" },
];
export const HOME_SECTION_LAYOUTS = [
  { id: "carousel", label: "Cuộn ngang — có nút ‹ ›" },
  { id: "marquee", label: "Tự chạy phải → trái" },
  { id: "grid", label: "Lưới (không cuộn)" },
];

const _onSale = (p) => Number(p.listPrice) > Number(p.price);

/** Lọc + sắp xếp + cắt số lượng sản phẩm cho 1 khối trang chủ. */
export function homeSectionProducts(products, s) {
  const list = Array.isArray(products) ? products : [];
  const lim = Number(s.limit) > 0 ? Number(s.limit) : 12;

  // Chọn tay theo SKU: dùng đúng danh sách, đúng thứ tự.
  if (Array.isArray(s.skus) && s.skus.length) {
    const bySku = new Map(list.flatMap((p) => [p.sku, ...(p.variantSkus || [])].map((k) => [String(k || "").toLowerCase(), p])));
    return s.skus
      .map((k) => bySku.get(String(k).trim().toLowerCase()))
      .filter(Boolean)
      .slice(0, lim);
  }

  let r = list.filter((p) => {
    if (s.group && !productInGroup(p, s.group)) return false;
    if (s.cat && !productInCategory(p, s.cat)) return false;
    if (s.brand && (p.brand || "") !== s.brand) return false;
    if (s.onSale && !_onSale(p)) return false;
    if (s.minDiscount) {
      const d = Number(p.listPrice) > 0 ? (1 - Number(p.price) / Number(p.listPrice)) * 100 : 0;
      if (d < Number(s.minDiscount)) return false;
    }
    if ((s.pmin != null || s.pmax != null) && !priceInRange(p.price, s.pmin, s.pmax)) return false;
    return true;
  });

  const cmp = {
    discount: (a, b) =>
      (Number(b.listPrice) - Number(b.price)) / (Number(b.listPrice) || 1) -
      (Number(a.listPrice) - Number(a.price)) / (Number(a.listPrice) || 1),
    priceAsc: (a, b) => Number(a.price) - Number(b.price),
    priceDesc: (a, b) => Number(b.price) - Number(a.price),
    name: (a, b) => String(a.name).localeCompare(String(b.name), "vi"),
    newest: () => 0, // danh sách API đã theo thứ tự sản phẩm mới nhất trước
  }[s.sort] || (() => 0);

  return [...r].sort(cmp).slice(0, lim);
}

/** Query cho nút "Xem tất cả" của 1 khối → mở trang /danh-muc đã lọc sẵn. */
export function homeSectionSeeAll(s) {
  if (s.seeAllHref) return { _href: s.seeAllHref };
  const q = {};
  if (s.group) q.group = s.group;
  if (s.cat) q.cat = s.cat;
  if (s.brand) q.brand = s.brand;
  if (s.pmin != null) q.pmin = s.pmin;
  if (s.pmax != null) q.pmax = s.pmax;
  if (s.onSale) q.sale = "1";
  const sortMap = { discount: "discount", priceAsc: "price-asc", priceDesc: "price-desc", name: "name" };
  if (sortMap[s.sort]) q.sort = sortMap[s.sort];
  return q;
}

/**
 * Cột bên phải trang chi tiết sản phẩm — cam kết + banner dọc + giao hàng/thanh
 * toán. Tất cả tuỳ chỉnh được ở đây, không cần sửa component.
 * Icon dùng tên trong lucide-react (xem danh sách trong ProductSidebar.jsx).
 */
export const PRODUCT_SIDEBAR = {
  commitmentsTitle: "Bảo hành chính hãng — Yên tâm mua hàng",
  commitments: [
    { icon: "BadgeCheck", text: "Cam kết hàng chính hãng, đủ hoá đơn VAT" },
    { icon: "RefreshCw", text: "Thu cũ đổi mới, hỗ trợ nâng cấp" },
    { icon: "Truck", text: "Giao hàng toàn quốc" },
    { icon: "Wrench", text: "Miễn phí lắp đặt khu vực TP.HCM" },
    { icon: "MapPin", text: "6/27A Đường Số 3, C/x Lữ Gia, P.Phú Thọ, TP.HCM" },
  ],
  // Banner dọc — đặt ảnh trong public/posters/, ví dụ "/posters/side-banner.jpg"
  banner: { image: "", href: "", w: 300, h: 520, label: "Banner dọc (tuỳ chỉnh)" },
  shippingTitle: "Giao hàng & thanh toán",
  shipping: [
    "Giao COD toàn quốc, miễn phí giao nội thành TP.HCM cho đơn từ 1.000.000đ",
    "Giao hoả tốc nội thành trong 2 giờ",
    "Chính hãng, đủ VAT, bảo hành nhanh chóng: 1 đổi 1 trong thời gian bảo hành theo quy định của hãng",
  ],
  payments: ["Tiền mặt", "Chuyển khoản", "VISA", "Mastercard", "MoMo", "ZaloPay"],
};

/** Nội dung khối bên phải trang đặt hàng (kiểu maianhpc.vn) — sửa chữ tại đây. */
export const CHECKOUT = {
  bankTitle: "Thanh toán qua chuyển khoản ngân hàng (khuyên dùng)",
  bankNote:
    "Thực hiện thanh toán vào tài khoản ngân hàng của Hilitek. Vui lòng ghi Mã đơn hàng vào phần Nội dung chuyển khoản. Đơn hàng sẽ được giao sau khi tiền đã chuyển.",
  // Dòng checkbox điều khoản (bắt buộc tick mới đặt được hàng).
  termsLabel:
    "Tôi đã đọc và đồng ý với Điều khoản & Điều kiện bán hàng của website Hilitek. Bấm “Đặt hàng” đồng nghĩa với việc đồng ý các điều khoản này.",
  termsLinkText: "Điều khoản và điều kiện của website",
  termsLinkTo: "/dieu-khoan-website",
  // Các dòng ghi chú dưới form.
  notes: [
    "Dữ liệu cá nhân của Quý khách chỉ dùng để xử lý đơn hàng và hỗ trợ trong quá trình mua hàng, theo Chính sách bảo mật của Hilitek.",
    "Khi bấm “Đặt hàng”, Quý khách xác nhận đã đọc và đồng ý với Điều khoản & Điều kiện của website Hilitek.",
  ],
  urgentSupport: "Hỗ trợ xử lý đơn hàng gấp: HOTLINE " + SITE.phone + " (Zalo)",
};

/**
 * Mã giảm giá — chủ shop tự tạo ở "Cấu hình web → Mã giảm giá".
 * Mỗi mã: { code, kind: "percent"|"amount", value, enabled?, note?, minSubtotal?, until? }
 *   • kind "percent": value = % giảm (vd 10)  → đơn ở app quản lý: chiết khấu 10%
 *   • kind "amount":  value = số tiền giảm (vd 20000) → chiết khấu 20.000₫
 * Danh sách này được ghi đè bằng webConfig.COUPONS (applyWebConfig).
 */
/**
 * Màn trình chiếu đầu trang chủ. Rỗng = dùng 4 mẫu VOICSKY mặc định trong HeroFilm.jsx.
 * Mỗi mục: { productId, image, title, sub }. Chỉnh ở app quản lý: Website > Trang chủ > Màn trình chiếu.
 */
export const HOME_HERO = [];

// Logo hãng có sẵn cho màn trình chiếu. Slide tự tải logo riêng thì dùng logo đó.
export const HERO_BRAND_LOGOS = { voicsky: "/brands/voicsky.webp" };

/** Tên ngắn cho slide: bỏ phần loại hàng đứng trước tên hãng. */
export function heroShortName(p) {
  const n = String(p.name || "").split(" (")[0].replace(/^(bàn phím( cơ)?( không dây)?|chuột( gaming)?( không dây)?|màn hình( gaming)?|tai nghe)\s+/i, "");
  const brand = String(p.brand || "").toLowerCase();
  return brand && n.toLowerCase().startsWith(`${brand} `) ? n.slice(brand.length + 1) : n;
}

/** Tiêu đề các khối ở trang chủ. Chủ shop đổi ở Website, Trang chủ, Khối danh mục. */
export const HOME_TITLES = {
  cats: "Hôm nay bạn cần gì?",
  promo: "Ghé xem Chương trình HOT",
  hot: "Vào lựa sản phẩm nào",
};

/**
 * Khối danh mục ở trang chủ: 8 ô đặt vào 8 vị trí cố định của lưới.
 *   style  : "cut" ảnh tách nền | "photo" ảnh phủ kín, chữ sáng | "side" ảnh bên phải, chữ bên trái | "fan" nhiều ảnh xếp quạt
 *   tone   : "light" | "dark" | "navy" | "yellow"
 *   price  : "" không hiện giá | "group:Tên nhóm" | "re:biểu thức" | "name:biểu thức tên" (lấy giá thấp nhất)
 *   href   : đường dẫn trong web, link ngoài, hoặc "zalo"
 *   image  : trống thì ô giá tự lấy ảnh sản phẩm của nhóm
 */
const gl = (g) => "/danh-muc?group=" + encodeURIComponent(g);
// Tuỳ chọn chung của khối danh mục: chiều cao mỗi hàng lưới trên máy tính (px).
export const HOME_TILES_OPT = { rowH: 176 };

export const HOME_TILES = [
  { id: "t-man-hinh", title: "Màn hình", sub: "Gaming và văn phòng", href: gl("Màn hình"), image: "/home/cut-monitor.webp", style: "cut", tone: "light", price: "re:màn hình" },
  { id: "t-ban-phim", title: "Bàn phím", sub: "Cơ, không dây, văn phòng", href: gl("Bàn phím"), image: "/home/cut-echo96.webp", style: "cut", tone: "light", price: "re:bàn phím" },
  { id: "t-chuot", title: "Chuột", sub: "Gaming, không dây", href: gl("Chuột"), image: "", style: "cut", tone: "light", price: "name:^chuột" },
  { id: "t-linh-kien", title: "Linh kiện PC", sub: "SSD, nguồn, vỏ, tản nhiệt", href: gl("Linh kiện PC"), image: "/home/m03.webp", style: "photo", tone: "dark", price: "re:psu|case|cooling|ssd", pos: "70% 60%" },
  { id: "t-cam-tay", title: "Máy chơi game cầm tay", sub: "Retro, Android, PC cầm tay. Chọn theo ngân sách.", href: "/may-choi-game-cam-tay", image: "/handheld/ayn-thor-cut.webp", style: "cut", tone: "yellow", price: "" },
  { id: "t-decor", title: "Phụ kiện Decor góc máy", sub: "Arm màn hình, mặt bàn, loa để bàn", href: gl("Phụ kiện"), image: "/home/m02.webp", style: "photo", tone: "dark", price: "" },
  { id: "t-it", title: "Dịch vụ IT Help Desk", sub: "Hỗ trợ kỹ thuật cho công ty", href: "zalo", image: "/home/it-helpdesk.webp", style: "side", tone: "light", price: "" },
  { id: "t-phan-mem", title: "Phần mềm bản quyền cho doanh nghiệp", sub: "Office, Windows, Server, SQL", href: gl("Phần mềm"), image: "", images: ["/home/sw-office.webp", "/home/sw-windows.webp", "/home/sw-server.webp", "/home/sw-sql.webp"], style: "fan", tone: "light", price: "" },
];

/** Giá thấp nhất và ảnh đại diện của một ô danh mục, tính từ sản phẩm đang bán. */
export function tilePick(products, key) {
  const k = String(key || "");
  if (!k) return { from: 0, image: "" };
  let test;
  if (k.startsWith("group:")) { const g = k.slice(6); test = (p) => productInGroup(p, g); }
  else if (k.startsWith("name:")) { let re; try { re = new RegExp(k.slice(5), "i"); } catch { return { from: 0, image: "" }; } test = (p) => re.test(p.name || ""); }
  else { let re; try { re = new RegExp(k.replace(/^re:/, ""), "i"); } catch { return { from: 0, image: "" }; } test = (p) => re.test(`${p.category} ${(p.categories || []).join(" ")}`); }
  const list = (products || []).filter((p) => test(p) && p.price > 0);
  if (!list.length) return { from: 0, image: "" };
  const shown = list.find((p) => p.stock > 0 && p.images?.length) || list.find((p) => p.images?.length);
  const first = shown?.images?.[0];
  return { from: Math.min(...list.map((p) => p.price)), image: first?.src || first || "" };
}

export const COUPONS = [];

const normCode = (s) => String(s || "").trim().toUpperCase().replace(/\s+/g, "");

/** Tìm mã theo code (không phân biệt hoa/thường, bỏ khoảng trắng). */
export function findCoupon(code) {
  const k = normCode(code);
  if (!k) return null;
  return COUPONS.find((c) => c && normCode(c.code) === k) || null;
}

/**
 * Kiểm tra 1 mã với đơn có tạm tính `subtotal`.
 * → { ok:true, coupon:{code,kind,value}, discount } | { ok:false, error }
 */
export function evalCoupon(code, subtotal) {
  const c = findCoupon(code);
  if (!c) return { ok: false, error: "Mã giảm giá không đúng." };
  if (c.enabled === false) return { ok: false, error: "Mã này đang tạm ngưng." };
  if (c.until) {
    const end = Date.parse(c.until);
    if (Number.isFinite(end) && Date.now() > end + 86400000)
      return { ok: false, error: "Mã giảm giá đã hết hạn." };
  }
  const min = Math.max(0, Number(c.minSubtotal) || 0);
  if (min > 0 && Number(subtotal) < min)
    return { ok: false, error: `Đơn tối thiểu ${min.toLocaleString("vi-VN")}₫ mới dùng được mã này.` };

  const kind = c.kind === "percent" ? "percent" : "amount";
  const value = Math.max(0, Number(c.value) || 0);
  if (!value) return { ok: false, error: "Mã giảm giá không hợp lệ." };
  const st = Math.max(0, Number(subtotal) || 0);
  const discount =
    kind === "percent" ? Math.round((st * Math.min(100, value)) / 100) : Math.min(st, value);
  return { ok: true, coupon: { code: normCode(c.code), kind, value }, discount };
}

/**
 * Nội dung các trang chính sách (soạn theo mẫu maianhpc.vn, thay thông tin Hilitek).
 * Sửa text trực tiếp ở đây — trang tự render (components/pages/PolicyPage.jsx).
 * Mỗi section: { heading, body?: string|string[], bullets?: string[] }.
 */
export const PAGES = {
  "huong-dan-thanh-toan": {
    title: "Chính sách thanh toán",
    intro:
      `${SITE.name} hỗ trợ nhiều hình thức thanh toán: tại cửa hàng, chuyển khoản ngân hàng, thanh toán khi nhận hàng (COD) và trả góp qua thẻ tín dụng / công ty tài chính.`,
    // Số tài khoản lấy từ SITE.bank (PolicyPage tự ghép) — ở đây chỉ ghi chú thêm.
    bank: {
      note: "Nội dung chuyển khoản ghi: [Họ tên] - [Số điện thoại] - [Mã đơn hàng]. Sau khi chuyển khoản, vui lòng nhắn Zalo / gọi hotline để Hilitek xác nhận và giao hàng.",
    },
    sections: [
      {
        heading: "1. Thanh toán tại cửa hàng",
        body: `Quý khách đến trực tiếp showroom Hilitek tại ${SITE.address} để xem hàng và thanh toán bằng tiền mặt hoặc quẹt thẻ (miễn phí phụ thu). Giờ làm việc: ${SITE.workingHours}.`,
      },
      {
        heading: "2. Chuyển khoản ngân hàng",
        bullets: [
          "Chuyển khoản trước 100% hoặc đặt cọc theo thoả thuận vào tài khoản công ty ở trên.",
          "Ghi đúng nội dung chuyển khoản để Hilitek đối soát nhanh.",
          "Hilitek giao hàng / xuất hàng ngay sau khi nhận được xác nhận chuyển khoản thành công.",
        ],
      },
      {
        heading: "3. Thanh toán khi nhận hàng (COD)",
        body:
          "Áp dụng cho khu vực nội thành TP.HCM và đơn giao qua đơn vị vận chuyển (giá trị thu hộ theo hạn mức của đơn vị vận chuyển). Quý khách thanh toán phần còn lại (sau khi trừ cọc, nếu có) cho nhân viên giao hàng bằng tiền mặt hoặc chuyển khoản ngay khi nhận và kiểm tra hàng.",
      },
      {
        heading: "4. Trả góp",
        bullets: [
          "Trả góp qua thẻ tín dụng (Visa / Mastercard / JCB) của các ngân hàng liên kết — lãi suất 0% theo chương trình từng thời điểm.",
          "Trả góp qua công ty tài chính cho đơn hàng đủ điều kiện (chỉ cần CMND/CCCD + 1 loại giấy tờ phụ).",
          `Liên hệ hotline ${SITE.phone} hoặc Zalo ${SITE.zalo} để được tư vấn hồ sơ và kỳ hạn phù hợp.`,
        ],
      },
      {
        heading: "5. Xuất hoá đơn VAT",
        body: `Hilitek xuất hoá đơn GTGT cho mọi đơn hàng khi Quý khách yêu cầu. Vui lòng cung cấp: tên công ty, mã số thuế, địa chỉ đăng ký kinh doanh ngay khi đặt hàng. Đơn vị bán: ${SITE.legalName} — MST ${SITE.taxCode}.`,
      },
    ],
  },

  "chinh-sach-giao-hang": {
    title: "Chính sách giao hàng - kiểm hàng",
    intro:
      "Hilitek giao hàng toàn quốc. Mọi đơn hàng đều được xác nhận qua điện thoại / Zalo trước khi giao và Quý khách được kiểm tra hàng trước khi thanh toán.",
    sections: [
      {
        heading: "1. Miễn phí giao hàng nội thành TP.HCM",
        bullets: [
          "Miễn phí giao hàng khu vực nội thành TP.HCM cho đơn từ 1.000.000đ (sắp xếp giao theo tuyến của cửa hàng).",
          "Miễn phí giao + lắp đặt tận nơi trong bán kính ~20km khi Quý khách ráp bộ PC tại Hilitek.",
        ],
      },
      {
        heading: "2. Giao hàng có tính phí (ngoại thành & đi tỉnh)",
        bullets: [
          "Ngoại thành TP.HCM (Bình Chánh, Nhà Bè, Hóc Môn, Củ Chi…): phụ phí theo quãng đường.",
          "Đi tỉnh: phí theo bảng giá của đơn vị vận chuyển; Quý khách chuyển khoản trước tiền hàng, phí ship thu khi nhận (hoặc theo thoả thuận).",
          "Giao thu hộ (COD) đi tỉnh: giá trị thu hộ theo hạn mức của đơn vị vận chuyển; cần đặt cọc trước.",
        ],
      },
      {
        heading: "3. Giao hoả tốc nội thành (Grab, Ahamove…)",
        bullets: [
          "Áp dụng trong nội thành TP.HCM, nhận hàng trong ngày.",
          "Quý khách chuyển khoản trước 100% giá trị đơn hàng.",
          "Phí dịch vụ hoả tốc do Quý khách chi trả theo cước thực tế.",
        ],
      },
      {
        heading: "4. Thời gian giao hàng dự kiến",
        bullets: [
          "Nội thành TP.HCM: trong ngày hoặc trong 24 giờ kể từ khi xác nhận đơn.",
          "Các tỉnh: 2 – 5 ngày làm việc tuỳ khu vực và đơn vị vận chuyển.",
          "Thời gian có thể thay đổi vào dịp lễ, Tết, cao điểm hoặc do thời tiết, sự cố vận chuyển.",
        ],
      },
      {
        heading: "5. Kiểm tra khi nhận hàng",
        body:
          `Quý khách được đồng kiểm (mở hộp kiểm tra ngoại quan, số serial, phụ kiện, số lượng, đối chiếu với đơn hàng) TRƯỚC khi thanh toán / ký nhận. Nếu sản phẩm không đúng đơn hoặc hư hỏng do vận chuyển, vui lòng từ chối nhận và liên hệ hotline ${SITE.phone} để được đổi mới.`,
      },
    ],
  },

  "chinh-sach-bao-hanh": {
    title: "Chính sách bảo hành",
    intro:
      "Sản phẩm mua tại Hilitek được bảo hành chính hãng theo số serial ghi nhận khi xuất kho. Quý khách không cần giữ hoá đơn giấy — tra cứu bằng số serial in trên tem / thân máy.",
    sections: [
      {
        heading: "1. Cách liên hệ bảo hành",
        bullets: [
          `Nhắn tin qua website, Fanpage hoặc Zalo ${SITE.zalo}.`,
          `Mang sản phẩm trực tiếp đến cửa hàng Hilitek: ${SITE.address}.`,
          "Mang / gửi đến trung tâm bảo hành của hãng hoặc nhà phân phối sản phẩm.",
          `Hotline hỗ trợ kỹ thuật: ${SITE.techPhone}.`,
        ],
      },
      {
        heading: "2. Điều kiện được bảo hành",
        bullets: [
          "Còn trong thời hạn bảo hành (đối chiếu theo thông tin mua hàng và số serial / Service Tag).",
          "Còn tem niêm phong bảo hành hoặc tem của nhà phân phối; với sản phẩm bảo hành theo hộp phải còn đủ hộp và phụ kiện.",
          "Sản phẩm còn nguyên trạng, không trầy xước, cấn móp, biến dạng vượt tiêu chuẩn của hãng / nhà phân phối.",
          "Lỗi phát sinh trong quá trình sử dụng do nhà sản xuất (linh kiện, lỗi kỹ thuật).",
        ],
      },
      {
        heading: "3. Ưu đãi thêm cho khách Hilitek",
        bullets: [
          "Đổi mới ngay trong 7 ngày đầu nếu sản phẩm lỗi do nhà sản xuất hoặc lỗi DOA (hỏng ngay khi mở hộp) và đủ điều kiện.",
          "Khách ráp bộ PC tại Hilitek: đổi mới linh kiện lỗi trong 3 tháng đầu (đủ điều kiện bảo hành).",
          "Hỗ trợ sản phẩm dùng tạm trong thời gian chờ bảo hành (khu vực TP.HCM).",
          "Khách ở tỉnh: gửi sản phẩm về cửa hàng, Hilitek hỗ trợ tiếp nhận và xử lý bảo hành.",
          "Hỗ trợ kỹ thuật online miễn phí trong suốt thời gian còn bảo hành.",
        ],
      },
      {
        heading: "4. Thu đổi linh kiện khi nâng cấp hoặc đổi ý",
        bullets: [
          "Dưới 1 tuần: khấu trừ từ 25% giá trị theo hoá đơn (gear & màn hình từ 30%).",
          "Dưới 1 tháng: khấu trừ từ 30% giá trị theo hoá đơn (gear & màn hình từ 35%).",
          "Trên 1 tháng: khấu trừ từ 35% trở lên (hoặc theo giá thị trường linh kiện cũ).",
          "Sản phẩm không còn hộp: khấu trừ từ 40% trở lên (hoặc theo giá thị trường linh kiện cũ không hộp).",
          "Sản phẩm thu đổi phải còn đủ hộp và phụ kiện. Không áp dụng thu đổi bàn, ghế.",
        ],
      },
      {
        heading: "5. Trường hợp KHÔNG được bảo hành",
        bullets: [
          "Hết thời hạn bảo hành.",
          "Thiếu thiết bị / phụ kiện bắt buộc đi kèm (receiver, adapter…).",
          "Hư hỏng do người dùng: rơi vỡ, cấn móp, vào nước, chập cháy do nguồn điện, dùng sai hướng dẫn.",
          "Đã can thiệp sửa chữa, tháo lắp hoặc thay đổi kết cấu bởi bên thứ ba ngoài Hilitek và hãng.",
          "Số serial / IMEI / Service Tag bị mờ, rách, không trùng khớp hoặc không xác định được.",
          "Hư hỏng do thiên tai, hoả hoạn, động vật, côn trùng, môi trường.",
        ],
      },
      {
        heading: "6. Lưu ý về dữ liệu và phần mềm",
        bullets: [
          "Dữ liệu trong thiết bị (ổ cứng, SSD, thẻ nhớ…) KHÔNG thuộc phạm vi bảo hành — Quý khách vui lòng tự sao lưu trước khi gửi bảo hành. Hilitek không chịu trách nhiệm nếu dữ liệu bị mất / hư hỏng trong quá trình kiểm tra, xử lý.",
          "KHÔNG bảo hành phần mềm (lỗi Windows, phần mềm, game). Khách mang máy đến cửa hàng được hỗ trợ cài lại miễn phí; hỗ trợ tận nơi khu vực TP.HCM có tính phí.",
        ],
      },
      {
        heading: "7. Địa điểm & thời gian tiếp nhận",
        body: `Địa chỉ: ${SITE.address}. Giờ tiếp nhận: ${SITE.workingHours}. Hotline: ${SITE.phone} — Kỹ thuật: ${SITE.techPhone} (Zalo ${SITE.zalo}).`,
      },
    ],
  },

  "chinh-sach-bao-mat": {
    title: "Chính sách bảo mật",
    intro:
      `${SITE.legalName} cam kết bảo mật thông tin cá nhân của Quý khách khi mua sắm tại website ${SITE.name}. Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin của Quý khách.`,
    sections: [
      {
        heading: "1. Mục đích và phạm vi thu thập thông tin",
        bullets: [
          "Thông tin cá nhân thu thập: họ tên, địa chỉ, số điện thoại, email.",
          "Thông tin về đơn hàng: tên sản phẩm, số lượng, giá trị, thời gian giao nhận, phương thức thanh toán.",
          "Thông tin xuất hoá đơn (nếu Quý khách yêu cầu): tên công ty, mã số thuế, địa chỉ.",
          "Hilitek chỉ thu thập những thông tin cần thiết cho việc bán hàng, giao hàng và chăm sóc khách hàng.",
        ],
      },
      {
        heading: "2. Phạm vi sử dụng thông tin",
        bullets: [
          "Xử lý đơn hàng, giao hàng, xuất hoá đơn và bảo hành.",
          "Hỗ trợ, tư vấn, chăm sóc khách hàng và giải quyết khiếu nại.",
          "Gửi thông tin khuyến mãi, sản phẩm mới, sự kiện (chỉ khi Quý khách đăng ký nhận).",
          "Nâng cao chất lượng dịch vụ và trải nghiệm mua sắm.",
          "Cung cấp cho cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.",
        ],
      },
      {
        heading: "3. Thời gian lưu trữ thông tin",
        body:
          "Thông tin cá nhân được lưu trữ cho đến khi Quý khách yêu cầu xoá, hoặc theo thời hạn lưu trữ chứng từ kế toán theo quy định pháp luật.",
      },
      {
        heading: "4. Đối tượng được tiếp cận thông tin",
        bullets: [
          `Nhân viên phụ trách xử lý đơn hàng, giao hàng, bảo hành, kế toán của ${SITE.legalName}.`,
          "Đơn vị vận chuyển: chỉ nhận tên, số điện thoại, địa chỉ nhận hàng để phục vụ giao hàng.",
          "Đối tác thực hiện một phần dịch vụ theo hợp đồng, có ràng buộc bảo mật.",
          "Cơ quan tư pháp (viện kiểm sát, toà án, công an điều tra) khi có yêu cầu hợp pháp.",
        ],
      },
      {
        heading: "5. Đơn vị thu thập và quản lý thông tin",
        body: `${SITE.legalName} — Địa chỉ: ${SITE.address} — Điện thoại: ${SITE.phone} — Website: hilipc.vn — Email: ${SITE.email}.`,
      },
      {
        heading: "6. Tiếp cận và chỉnh sửa dữ liệu cá nhân",
        body:
          `Quý khách có quyền yêu cầu xem, cập nhật hoặc xoá thông tin cá nhân của mình bất kỳ lúc nào. Vui lòng liên hệ email ${SITE.email} hoặc hotline ${SITE.phone} để được hỗ trợ.`,
      },
      {
        heading: "7. Tiếp nhận và giải quyết khiếu nại về thông tin cá nhân",
        body:
          `Hilitek cam kết không bán, cho thuê hoặc chia sẻ thông tin cá nhân của Quý khách cho bên thứ ba vì mục đích thương mại. Mọi thắc mắc, khiếu nại liên quan đến việc thông tin cá nhân bị sử dụng sai mục đích hoặc phạm vi đã thông báo, vui lòng liên hệ hotline ${SITE.phone} hoặc email ${SITE.email}. Trường hợp hệ thống bị tấn công làm lộ dữ liệu, Hilitek sẽ thông báo cho Quý khách và cơ quan chức năng để phối hợp xử lý.`,
      },
    ],
  },

  "chinh-sach-doi-tra": {
    title: "Chính sách đổi trả - hoàn tiền",
    intro:
      "Hilitek hỗ trợ đổi trả trong trường hợp sản phẩm lỗi do nhà sản xuất hoặc giao sai đơn. Vui lòng đọc kỹ điều kiện bên dưới trước khi yêu cầu.",
    sections: [
      {
        heading: "1. Đổi mới trong 7 ngày đầu",
        bullets: [
          "Sản phẩm lỗi kỹ thuật do nhà sản xuất hoặc lỗi DOA (không hoạt động ngay khi mở hộp), không phải lỗi người dùng: Hilitek đổi sản phẩm mới đúng loại đã mua trong 7 ngày kể từ ngày nhận hàng.",
          "Hỗ trợ đổi sang sản phẩm khác theo yêu cầu; phần chênh lệch giá trị được thương lượng và thống nhất giữa hai bên.",
          "Giao sai mẫu, sai cấu hình, thiếu phụ kiện, thiếu số lượng so với đơn: đổi / bổ sung trong 24 giờ.",
        ],
      },
      {
        heading: "2. Sản phẩm lỗi do người dùng",
        bullets: [
          "Nếu sản phẩm còn bảo hành được: Hilitek hỗ trợ mang đi bảo hành giúp Quý khách.",
          "Nếu tình trạng quá nặng (bể, vỡ, gãy, cháy, xước, vào nước…) không bảo hành được: Hilitek hỗ trợ gửi hãng sửa chữa, khắc phục (có tính phí). Trường hợp hãng không khắc phục được sẽ gửi lại sản phẩm cho Quý khách.",
        ],
      },
      {
        heading: "3. Điều kiện đổi trả",
        bullets: [
          "Sản phẩm còn đầy đủ vỏ hộp, phụ kiện, quà tặng đi kèm (nếu có).",
          "Tem niêm phong, tem bảo hành, tem của Hilitek còn nguyên vẹn, không rách / tẩy xoá.",
          "Không giải quyết các trường hợp thiếu, mất hoặc hư hỏng vỏ hộp và phụ kiện kèm theo.",
          "Có thông tin đơn hàng (mã đơn / số điện thoại đặt hàng) để đối chiếu.",
        ],
      },
      {
        heading: "4. Trường hợp KHÔNG áp dụng đổi trả",
        bullets: [
          "Sản phẩm đã qua sử dụng, đã cài đặt / kích hoạt bản quyền phần mềm (Windows, Office…).",
          "Hư hỏng do lỗi người dùng, lắp đặt sai, nguồn điện không ổn định.",
          "Không còn hộp / thiếu phụ kiện / mất tem.",
          "Sản phẩm thanh lý, giảm giá sâu có ghi rõ 'không áp dụng đổi trả'.",
        ],
      },
      {
        heading: "5. Cách thức đổi trả",
        bullets: [
          `Liên hệ hotline ${SITE.phone} hoặc Zalo ${SITE.zalo} để thông báo và được hướng dẫn.`,
          `Mang sản phẩm đến trực tiếp cửa hàng (${SITE.address}) hoặc gửi về theo hướng dẫn của nhân viên.`,
          "Hilitek kiểm tra và phản hồi trong vòng 1 – 3 ngày làm việc.",
        ],
      },
      {
        heading: "6. Hoàn tiền",
        bullets: [
          "Áp dụng khi Hilitek không còn sản phẩm để đổi hoặc theo thoả thuận với Quý khách.",
          "Hình thức: chuyển khoản về đúng tài khoản người mua hoặc hoàn tiền mặt tại cửa hàng.",
          "Thời gian: 3 – 7 ngày làm việc kể từ khi hai bên thống nhất.",
          "Phí vận chuyển đổi trả: Hilitek chịu nếu lỗi do Hilitek; Quý khách chịu nếu đổi trả vì lý do cá nhân.",
        ],
      },
    ],
  },

  "quyen-nghia-vu": {
    title: "Quyền và nghĩa vụ của người mua và người bán",
    intro:
      `Nội dung dưới đây quy định quyền và nghĩa vụ của Quý khách (người mua) và ${SITE.legalName} (người bán) khi giao dịch qua website ${SITE.name}.`,
    sections: [
      {
        heading: "1. Nghĩa vụ của người bán",
        bullets: [
          "Tư vấn, cung cấp đầy đủ thông tin về sản phẩm / dịch vụ để người mua hiểu và sử dụng đúng.",
          "Cung cấp hàng hoá đúng loại, đúng số lượng, đúng thời hạn đã thoả thuận sau khi người mua thanh toán đầy đủ.",
          "Giải quyết các thắc mắc, khó khăn của người mua trong quá trình sử dụng sản phẩm.",
          "Cung cấp các chứng từ liên quan: hoá đơn, phiếu bảo hành, phiếu thu / phiếu giao hàng.",
          "Bảo mật thông tin người mua theo Chính sách bảo mật.",
        ],
      },
      {
        heading: "2. Quyền của người bán",
        bullets: [
          "Từ chối hoặc huỷ đơn hàng có dấu hiệu gian lận, thông tin không hợp lệ hoặc vượt khả năng cung ứng.",
          "Yêu cầu người mua đặt cọc với đơn giá trị lớn, đơn đặt trước hoặc đơn giao tỉnh.",
          "Thay đổi giá bán, chương trình khuyến mãi theo từng thời điểm (áp dụng cho đơn phát sinh sau thời điểm thay đổi).",
        ],
      },
      {
        heading: "3. Nghĩa vụ của người mua",
        bullets: [
          "Thực hiện đúng các quy định, quy trình liên quan đến việc mua hàng do người bán công bố.",
          "Cung cấp thông tin đặt hàng (họ tên, số điện thoại, địa chỉ) chính xác.",
          "Thanh toán đầy đủ, đúng hạn theo đơn đặt hàng và phương thức đã chọn.",
          "Kiểm tra hàng khi nhận và phản hồi trong thời hạn quy định nếu có sai sót.",
          "Hỗ trợ, cung cấp thông tin cho người bán khi có yêu cầu hợp lý liên quan đến giao dịch.",
          "Không sử dụng website vào mục đích gian lận, phá hoại hoặc vi phạm pháp luật.",
        ],
      },
      {
        heading: "4. Quyền của người mua",
        bullets: [
          "Được cung cấp đầy đủ thông tin về sản phẩm: tên, xuất xứ, tình trạng, giá, chính sách bảo hành.",
          "Được kiểm tra hàng (đồng kiểm) trước khi thanh toán / nhận hàng.",
          "Được bảo hành, đổi trả theo đúng chính sách đã công bố.",
          "Được bảo mật thông tin cá nhân, khiếu nại và yêu cầu giải quyết khi quyền lợi bị ảnh hưởng.",
        ],
      },
      {
        heading: "5. Giải quyết tranh chấp",
        body:
          `Hai bên ưu tiên thương lượng, hoà giải trên tinh thần thiện chí. Trường hợp không thống nhất được, tranh chấp sẽ được giải quyết tại cơ quan có thẩm quyền theo quy định pháp luật Việt Nam. Mọi phản ánh vui lòng gửi về hotline ${SITE.phone} hoặc email ${SITE.email}.`,
      },
    ],
  },

  "dieu-khoan-website": {
    title: "Điều khoản và điều kiện của website",
    intro:
      `Khi truy cập và mua hàng tại ${SITE.name}, Quý khách đồng ý với các điều khoản dưới đây. ${SITE.legalName} có thể cập nhật điều khoản theo từng thời điểm và công bố tại trang này.`,
    sections: [
      {
        heading: "1. Nguyên tắc chung",
        bullets: [
          "Website hỗ trợ khách hàng tìm hiểu sản phẩm và đặt mua trực tuyến.",
          "Quý khách phải đủ năng lực hành vi dân sự theo quy định pháp luật để thực hiện giao dịch.",
          "Thông tin sản phẩm, giá bán, khuyến mãi có thể thay đổi mà không cần báo trước; đơn hàng được xác nhận qua điện thoại / Zalo trước khi giao.",
        ],
      },
      {
        heading: "2. Thu thập thông tin",
        bullets: [
          "Hilitek thu thập thông tin trực tiếp từ Quý khách qua các cách thức minh bạch và hợp pháp: khi đặt hàng, liên hệ tư vấn, đăng ký nhận tin.",
          "Thông tin bao gồm: tên, thông tin liên hệ, thông tin đơn hàng và cách sử dụng sản phẩm / dịch vụ.",
          "Với khách truy cập trực tuyến, hệ thống có thể ghi nhận địa chỉ IP, loại trình duyệt / hệ điều hành, thời điểm và trang đã truy cập nhằm hoàn thiện website và cải thiện trải nghiệm.",
        ],
      },
      {
        heading: "3. Sử dụng thông tin",
        bullets: [
          "Chỉ sử dụng hoặc tiết lộ thông tin đúng mục đích thu thập, hoặc theo sự đồng ý của Quý khách, hoặc theo quy định pháp luật.",
          "Không chia sẻ thông tin cá nhân của Quý khách cho tổ chức bên ngoài vì mục đích tiếp thị nếu chưa có sự đồng ý.",
          "Quý khách có quyền từ chối nhận thông tin ưu đãi bất kỳ lúc nào.",
          "Thông tin được giữ trong thời gian cần thiết để phục vụ giao dịch và theo quy định pháp luật.",
        ],
      },
      {
        heading: "4. Phương thức bảo vệ thông tin",
        bullets: [
          "Áp dụng các biện pháp bảo vệ an ninh phù hợp với mức độ quan trọng của thông tin, ngăn chặn truy cập, công bố, sửa đổi hoặc sử dụng trái phép.",
          "Với thông tin được chuyển cho nhà cung cấp dịch vụ (vận chuyển…), các đơn vị này có trách nhiệm bảo vệ thông tin theo thoả thuận và chính sách bảo mật của Hilitek.",
        ],
      },
      {
        heading: "5. Quyền sở hữu trí tuệ",
        body: `Toàn bộ nội dung, hình ảnh, logo, thiết kế trên website thuộc sở hữu của ${SITE.legalName} hoặc đối tác. Không sao chép, sử dụng lại cho mục đích thương mại khi chưa được đồng ý bằng văn bản.`,
      },
      {
        heading: "6. Xoá dữ liệu người dùng",
        body:
          `Quý khách có thể yêu cầu xoá thông tin cá nhân của mình bất kỳ lúc nào bằng cách gửi yêu cầu về email ${SITE.email} hoặc hotline ${SITE.phone}. Hilitek sẽ xoá dữ liệu trừ phần bắt buộc phải lưu theo quy định về chứng từ kế toán.`,
      },
      {
        heading: "7. Giới hạn trách nhiệm & luật áp dụng",
        bullets: [
          "Hilitek không chịu trách nhiệm với thiệt hại gián tiếp phát sinh ngoài giá trị đơn hàng.",
          "Hilitek không chịu trách nhiệm với gián đoạn do sự cố kỹ thuật, đường truyền hoặc nguyên nhân bất khả kháng.",
          "Các điều khoản này được điều chỉnh bởi pháp luật Việt Nam; tranh chấp (nếu có) được giải quyết theo quy định pháp luật hiện hành.",
        ],
      },
    ],
  },

  "chinh-sach-kiem-hang": {
    title: "Chính sách kiểm hàng",
    intro:
      "Hilitek khuyến khích Quý khách kiểm tra kỹ hàng hoá trước khi thanh toán hoặc ký nhận, nhằm đảm bảo quyền lợi của cả hai bên.",
    sections: [
      {
        heading: "1. Quý khách được mở hàng kiểm tra",
        body:
          "Quý khách được phép mở kiện hàng để kiểm tra số lượng, chủng loại và chất lượng thực tế của sản phẩm có đúng với thông tin trên website hay không — trước khi ký biên bản nhận hàng và thanh toán.",
      },
      {
        heading: "2. Nội dung cần kiểm tra",
        bullets: [
          "Ngoại quan sản phẩm, hộp, tem niêm phong, tem bảo hành.",
          "Đối chiếu tên sản phẩm, cấu hình, số lượng, phụ kiện, quà tặng so với đơn hàng.",
          "Đối chiếu số serial trên thân máy / tem với phiếu (nếu có).",
        ],
      },
      {
        heading: "3. Lưu ý khi kiểm hàng",
        bullets: [
          "Với sản phẩm còn niêm phong hãng, việc bật nguồn / chạy thử chỉ thực hiện tại cửa hàng hoặc theo thoả thuận, tránh làm mất điều kiện đổi trả.",
          "Không tự ý bóc tem bảo hành, tem chống giả trước khi hoàn tất kiểm tra.",
        ],
      },
      {
        heading: "4. Nếu phát hiện sai lệch / hư hỏng",
        bullets: [
          "Từ chối nhận hàng hoặc ghi chú rõ tình trạng với nhân viên giao hàng.",
          `Chụp ảnh / quay video hiện trạng và liên hệ ngay hotline ${SITE.phone} hoặc Zalo ${SITE.zalo}.`,
          "Hilitek sẽ đổi mới, bổ sung hoặc thu hồi xử lý trong thời gian sớm nhất.",
        ],
      },
      {
        heading: "5. Sau khi ký nhận",
        body:
          "Sau khi Quý khách đã đồng kiểm và ký nhận (hoặc thanh toán đối với đơn COD), các khiếu nại về ngoại quan, thiếu phụ kiện sẽ được xem xét theo Chính sách đổi trả và Chính sách bảo hành.",
      },
    ],
  },

  "chinh-sach-van-chuyen": {
    title: "Chính sách về vận chuyển và giao nhận",
    intro:
      "Hilitek giao hàng toàn quốc qua đội giao hàng của cửa hàng và các đơn vị vận chuyển uy tín. Đơn hàng luôn được xác nhận qua điện thoại / Zalo trước khi giao.",
    sections: [
      {
        heading: "1. Khu vực & phương thức giao hàng",
        bullets: [
          "Nội thành TP.HCM: đội giao hàng của Hilitek, giao trong ngày hoặc trong 24 giờ.",
          "Ngoại thành & các tỉnh: qua đơn vị vận chuyển (Viettel Post, GHN, GHTK, nhà xe…).",
          "Giao hoả tốc nội thành (Grab, Ahamove…) theo yêu cầu, phí do Quý khách chi trả.",
        ],
      },
      {
        heading: "2. Phí vận chuyển",
        bullets: [
          "Miễn phí giao hàng nội thành TP.HCM cho đơn từ 1.000.000đ (theo tuyến giao của cửa hàng).",
          "Ngoại thành / đi tỉnh: phí theo bảng giá của đơn vị vận chuyển và khối lượng / kích thước kiện hàng.",
          "Với đơn đi tỉnh, Quý khách chuyển khoản trước tiền hàng; phí ship thu khi nhận (hoặc theo thoả thuận).",
        ],
      },
      {
        heading: "3. Thời gian giao hàng dự kiến",
        bullets: [
          "Nội thành TP.HCM: trong ngày hoặc 24 giờ kể từ khi xác nhận đơn.",
          "Các tỉnh: 2 – 5 ngày làm việc tuỳ khu vực và đơn vị vận chuyển.",
          "Thời gian có thể thay đổi vào dịp lễ, Tết, cao điểm hoặc do thời tiết, sự cố vận chuyển.",
        ],
      },
      {
        heading: "4. Đóng gói & phân định trách nhiệm",
        bullets: [
          "Hàng hoá được đóng gói chống sốc phù hợp với từng loại sản phẩm; kèm phiếu giao hàng / phiếu bảo hành.",
          "Trong quá trình vận chuyển, đơn vị vận chuyển chịu trách nhiệm về tình trạng bên ngoài kiện hàng và tiến độ giao theo cam kết.",
          "Hàng hư hỏng do vận chuyển: Quý khách từ chối nhận hoặc ghi nhận hiện trạng và liên hệ Hilitek để được đổi mới; Hilitek làm việc với đơn vị vận chuyển để xử lý.",
          `Mọi thắc mắc về vận chuyển vui lòng liên hệ hotline ${SITE.phone}.`,
        ],
      },
    ],
  },
};

/**
 * Danh sách link chính sách hiện ở chân trang (cột "Chính sách").
 * Thêm/bớt/sửa nội dung từng trang trong app quản lý: Website → Cấu hình web → "Trang chính sách".
 * `to` khớp key trong PAGES ở trên (route tự map).
 */
export const POLICY_LINKS = [
  { label: "Chính sách bảo mật", to: "/chinh-sach-bao-mat" },
  { label: "Chính sách bảo hành", to: "/chinh-sach-bao-hanh" },
  { label: "Chính sách giao hàng - kiểm hàng", to: "/chinh-sach-giao-hang" },
  { label: "Chính sách thanh toán", to: "/huong-dan-thanh-toan" },
  { label: "Chính sách đổi trả - hoàn tiền", to: "/chinh-sach-doi-tra" },
  { label: "Quyền và nghĩa vụ của người mua và người bán", to: "/quyen-nghia-vu" },
  { label: "Điều khoản và điều kiện của website", to: "/dieu-khoan-website" },
  { label: "Chính sách kiểm hàng", to: "/chinh-sach-kiem-hang" },
  { label: "Chính sách về vận chuyển và giao nhận", to: "/chinh-sach-van-chuyen" },
];

/**
 * TRANG NỘI DUNG / LANDING — trang tự tạo để poster / banner trỏ tới (bài viết, ảnh, video,
 * chương trình khuyến mãi…). Chủ shop thêm/sửa ở: app quản lý → Website → Cấu hình web →
 * "Trang nội dung (landing)". Mỗi trang có URL:  /trang/<slug>
 *   { slug, title, body, published }
 *   body: dùng cùng bộ soạn thảo như mô tả sản phẩm — xuống dòng đôi = đoạn mới,
 *         "## " = tiêu đề, "- " = gạch đầu dòng, dán ảnh / link ảnh, dán link YouTube = nhúng video.
 */
export const LANDINGS = [
  {
    slug: "gioi-thieu-hilitek",
    title: "Giới thiệu Hilitek",
    published: true,
    body:
      "Hilitek chuyên cung cấp linh kiện PC, gaming gear, thiết bị lưu trữ, màn hình và phần mềm bản quyền — hàng chính hãng, đủ hoá đơn VAT, bảo hành tra cứu theo số serial.\n\n" +
      "## Vì sao chọn Hilitek\n" +
      "- Hàng chính hãng, nhập trực tiếp, đủ hoá đơn VAT\n" +
      "- Bảo hành theo serial — không cần giữ hoá đơn giấy\n" +
      "- Ráp PC theo yêu cầu, hỗ trợ kỹ thuật trọn đời máy\n\n" +
      "## Liên hệ\n" +
      `Địa chỉ: ${SITE.address}\nHotline: ${SITE.phone} — Kỹ thuật: ${SITE.techPhone}\n`,
  },
];

/**
 * TIN TỨC & VIDEO: mỗi bài là một "Trang nội dung" (LANDINGS) có chọn loại ở ô "Mục Tin tức & video".
 * Trường thêm của trang: news ("tin" | "huong-dan" | "video"), cover, summary, date, videoUrl.
 * Khi chưa đủ bài, web dùng các hướng dẫn dưới đây, tất cả trỏ tới trang có thật trên Hilitek.
 */
export const NEWS_PATH = "/tin-tuc";
export const NEWS_KINDS = { video: "Video", "huong-dan": "Hướng dẫn", tin: "Tin tức" };
const NEWS_STARTERS = [
  { kind: "huong-dan", title: "Chọn bàn phím cơ hợp góc máy của bạn", summary: "Không dây hay có dây, 75% hay 96%: xem các mẫu đang có và so giá ngay.", image: "/home/m01.webp", to: "/danh-muc?group=" + encodeURIComponent("Bàn phím") },
  { kind: "huong-dan", title: "Chọn máy chơi game cầm tay theo ngân sách", summary: "Retro, Android hay PC cầm tay, mỗi tầm tiền hợp với kiểu chơi nào.", image: "", icon: "game", to: "/may-choi-game-cam-tay" },
  { kind: "huong-dan", title: "Tự chọn linh kiện, web cộng tổng tiền cho bạn", summary: "Chọn từng món theo ngân sách rồi gửi cấu hình cho Hilitek kiểm tra.", image: "/home/m03.webp", to: "/xay-dung-cau-hinh" },
  { kind: "huong-dan", title: "Sắp xếp góc máy gọn với arm màn hình và mặt bàn", summary: "Các phụ kiện giúp bàn làm việc thoáng hơn.", image: "/home/m02.webp", to: "/danh-muc?group=" + encodeURIComponent("Phụ kiện") },
  { kind: "huong-dan", title: "Tra bảo hành bằng số serial, không cần hoá đơn giấy", summary: "Nhập số serial để xem hạn bảo hành của sản phẩm.", image: "/home/m04.webp", to: "/bao-hanh" },
];
const YT_ID = /(?:youtube\.com\/(?:watch\?(?:[^ ]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;

// Bài viết có sẵn về máy chơi game cầm tay, không phụ thuộc cấu hình web của chủ shop.
const HH_CTA = { to: "/may-choi-game-cam-tay", label: "Xem các máy cầm tay" };
const NEWS_POSTS = [
  {
    slug: "chon-may-choi-game-cam-tay", news: "huong-dan", title: "Retro, Android hay PC cầm tay: nên chọn dòng nào?", cover: "/handheld/retroid-pocket-6.webp", cta: HH_CTA,
    summary: "Ba dòng máy khác nhau ở game chơi được, độ gọn và tầm tiền.",
    body: "Câu hỏi đầu tiên không phải là chip nào mạnh nhất, mà là bạn muốn chơi gì.\n\n## Retro\nHợp nếu bạn muốn chơi lại game tuổi thơ. Máy nhỏ, nhẹ, dễ mang theo và giá dễ tiếp cận.\n\n## Android\nMàn hình đẹp hơn, chơi được game trên kho ứng dụng và các đời máy cao hơn. Đây là lựa chọn cân bằng cho người muốn một máy dùng lâu.\n\n## PC cầm tay\nChơi trực tiếp game PC trên Steam hoặc Xbox. Máy lớn hơn, nặng hơn và giá cao hơn, đổi lại có thư viện game rất rộng.\n\nChưa chắc chọn dòng nào, bạn cứ nói game hay chơi và ngân sách, Hili gợi ý máy phù hợp.",
  },
  {
    slug: "ayn-thor-may-hai-man-hinh", news: "tin", title: "AYN Thor: máy Android gập với hai màn hình AMOLED", cover: "/handheld/ayn-thor.webp", cta: HH_CTA,
    summary: "Một trong những máy cầm tay được chú ý nhờ thiết kế gập hai màn hình.",
    body: "AYN Thor là máy cầm tay Android của AYN, thiết kế gập với hai màn hình AMOLED. Màn hình chính 6 inch nằm ở nắp trên, màn hình phụ nằm ở thân máy.\n\n## Hợp với ai\nThiết kế này hợp với game cần hai màn hình và người muốn vừa chơi vừa xem bản đồ, hướng dẫn ở màn hình còn lại.\n\n## Nên cân nhắc\nMáy có nhiều phiên bản cấu hình. Bạn nhắn Hili để chọn phiên bản phù hợp ngân sách trước khi đặt.",
  },
  {
    slug: "thong-so-can-xem-khi-chon-may-cam-tay", news: "huong-dan", title: "4 thông số cần xem trước khi mua máy cầm tay", cover: "/handheld/retroid-pocket-5.webp", cta: HH_CTA,
    summary: "Màn hình, chip, kiểu dáng và cần analog ảnh hưởng nhiều nhất khi chơi.",
    body: "## Màn hình\nMàn OLED cho màu đen sâu, tần số quét 120Hz cho chuyển động mượt. Tỉ lệ 4:3 hợp game cổ, 16:9 hợp game đời mới.\n\n## Chip\nChip quyết định đời game chơi mượt. Game cổ chỉ cần chip nhẹ, game nặng cần chip đời cao.\n\n## Kiểu dáng\nMáy dọc và máy gập nhỏ gọn, bỏ túi được. Máy ngang cầm chắc tay hơn khi chơi lâu.\n\n## Cần analog\nCần Hall bền hơn cần thường vì không ma sát trực tiếp, nên ưu tiên nếu bạn chơi nhiều game 3D.",
  },
  {
    slug: "may-gap-may-doc-may-ngang", news: "huong-dan", title: "Máy gập, máy dọc hay máy ngang: kiểu nào hợp với bạn?", cover: "/handheld/retroid-pocket-duo.webp", cta: HH_CTA,
    summary: "Kiểu dáng quyết định độ gọn và cảm giác cầm khi chơi lâu.",
    body: "## Máy gập\nGập lại bảo vệ màn hình, bỏ túi rất tiện. Hợp người hay mang máy đi làm, đi học.\n\n## Máy dọc\nNhỏ gọn, dễ dùng một tay, hợp game cổ.\n\n## Máy ngang\nRộng tay, màn hình lớn hơn, hợp game 3D và phiên chơi dài.",
  },
];

// Bài viết mới (data/articles.js) đứng trước; bài cũ trùng slug thì bỏ.
const BUILTIN_POSTS = [...ARTICLES, ...NEWS_POSTS.filter((p) => !ARTICLES.some((a) => a.slug === p.slug))];

/** Bài có sẵn trong code (không phải trang chủ shop tự tạo). */
export const isBuiltinPost = (p) => BUILTIN_POSTS.includes(p);

/** Tìm trang theo đường dẫn: trang chủ shop tạo trước, bài có sẵn sau. */
export function findPage(slug) {
  return LANDINGS.find((l) => l && l.slug === slug && l.published !== false) || BUILTIN_POSTS.find((p) => p.slug === slug);
}

const HH_TOPIC = /cầm tay|handheld|retro|máy chơi game|steam deck|retroid|anbernic|miyoo|mangmi|\bayn\b/i;

/**
 * Danh sách bài. Mặc định cho trang chủ và /tin-tuc: bài chủ shop đăng trước, bài có sẵn theo sau.
 * newsItems("handheld") chỉ lấy bài về máy chơi game cầm tay.
 */
export function newsItems(topic) {
  const own = LANDINGS.filter((l) => l && l.news && l.slug && l.published !== false && (topic !== "handheld" || HH_TOPIC.test(`${l.title} ${l.summary || ""}`))).map((l) => {
    const yt = YT_ID.exec(l.videoUrl || "");
    return {
      kind: l.news, title: l.title, summary: l.summary || "", date: l.date || "",
      image: l.cover || (yt ? `https://i.ytimg.com/vi/${yt[1]}/hqdefault.jpg` : ""),
      // Link TikTok hoặc Facebook không nhúng được nên mở thẳng, YouTube phát ngay trong bài.
      to: l.videoUrl && !yt ? l.videoUrl : `/trang/${l.slug}`,
    };
  });
  const posts = BUILTIN_POSTS
    .filter((p) => topic !== "handheld" || HH_TOPIC.test(`${p.title} ${p.summary || ""}`))
    .map((p) => ({ kind: p.news, title: p.title, summary: p.summary, date: p.date || "", image: p.cover, to: `/trang/${p.slug}` }));
  if (topic === "handheld") return [...own, ...posts, NEWS_STARTERS[1]];
  // Bài chủ shop đăng trước, rồi bài có sẵn; lối tắt (starters) xếp cuối, bỏ cái trùng chủ đề bài mới.
  return [...own, ...posts, NEWS_STARTERS[0], NEWS_STARTERS[2], NEWS_STARTERS[3]];
}
