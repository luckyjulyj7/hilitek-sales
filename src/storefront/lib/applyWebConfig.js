import { HOME_HERO, HOME_TILES, HOME_TITLES, SITE, FLASH_SALE, HOME_POSTERS, HOME_SECTIONS, COLLECTIONS, PRODUCT_SIDEBAR, CHECKOUT, PAGES, MENU, LANDINGS, COUPONS, LOYALTY, CHAT, HOME_TILES_OPT, rebuildCatToGroup } from "../config.js";

import { applyHandheld } from "../data/handhelds.js";

/**
 * Ghi đè cấu hình mặc định (config.js) bằng giá trị chủ shop chỉnh từ app quản lý
 * (`/api/web/config`). Chỉ override phần được gửi lên — phần còn lại giữ mặc định.
 *
 * Object nhận được (tuỳ chọn từng khoá):
 *   { SITE, FLASH_SALE, HOME_POSTERS, PRODUCT_SIDEBAR, CHECKOUT, PAGES, MENU }
 */
function deepMerge(target, src) {
  if (!src || typeof src !== "object") return;
  for (const k of Object.keys(src)) {
    const v = src[k];
    const cur = target[k];
    if (v && typeof v === "object" && !Array.isArray(v) && cur && typeof cur === "object" && !Array.isArray(cur)) {
      deepMerge(cur, v);
    } else if (v === undefined) {
      // bỏ qua
    } else if (typeof v === "string" && v.trim() === "") {
      // Ô để trống trong "Cấu hình web" = giữ giá trị mặc định (đúng như hướng dẫn trong form).
      // (Trước đây "" ghi đè lên mặc định khiến hotline/email... bị mất khi lưu form với ô trống.)
    } else {
      target[k] = v; // mảng & giá trị đơn: thay thế
    }
  }
}

export function applyWebConfig(cfg) {
  if (!cfg || typeof cfg !== "object") return;

  const map = { SITE, FLASH_SALE, HOME_TITLES, HOME_POSTERS, PRODUCT_SIDEBAR, CHECKOUT, PAGES, LOYALTY };
  for (const key of Object.keys(map)) {
    if (cfg[key] && typeof cfg[key] === "object") deepMerge(map[key], cfg[key]);
  }

  // MENU (cây danh mục web) — thay nguyên mảng + tính lại bảng tra category→nhóm.
  if (Array.isArray(cfg.MENU) && cfg.MENU.length) {
    MENU.length = 0;
    cfg.MENU.forEach((g) => MENU.push(g));
    rebuildCatToGroup();
  }

  // COLLECTIONS (danh mục riêng) — thay nguyên mảng; cái nào bật showInMenu thì thêm vào cuối menu
  // làm 1 nhóm không có danh mục con (bỏ các nhóm thêm lần trước, tránh lặp khi nạp lại cấu hình).
  if (Array.isArray(cfg.COLLECTIONS)) {
    COLLECTIONS.length = 0;
    cfg.COLLECTIONS.forEach((c) => c && c.name && COLLECTIONS.push(c));
  }
  for (let k = MENU.length - 1; k >= 0; k--) if (MENU[k]._collection) MENU.splice(k, 1);
  COLLECTIONS.forEach((c) => {
    if (c.showInMenu && !MENU.some((g) => g.group === c.name)) {
      MENU.push({ group: c.name, slug: String(c.name).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), icon: "Tag", subs: [], _collection: true });
    }
  });
  rebuildCatToGroup();

  // HOME_SECTIONS (khối sản phẩm trang chủ) — thay nguyên mảng. Mảng rỗng = ẩn hết khối.
  if (Array.isArray(cfg.HOME_SECTIONS)) {
    HOME_SECTIONS.length = 0;
    cfg.HOME_SECTIONS.forEach((s) => HOME_SECTIONS.push(s));
  }

  // LANDINGS (trang nội dung / landing do chủ shop tạo) — thay nguyên mảng.
  if (Array.isArray(cfg.LANDINGS)) {
    LANDINGS.length = 0;
    cfg.LANDINGS.forEach((l) => LANDINGS.push(l));
  }

  // CHAT (khung chat hỏi nhanh) — câu hỏi thay nguyên mảng.
  if (cfg.CHAT && typeof cfg.CHAT === "object") {
    if (typeof cfg.CHAT.greeting === "string") CHAT.greeting = cfg.CHAT.greeting;
    if (typeof cfg.CHAT.hint === "boolean") CHAT.hint = cfg.CHAT.hint;
    if (Array.isArray(cfg.CHAT.faq)) CHAT.faq = cfg.CHAT.faq;
  }

  // HOME_HERO (màn trình chiếu trang chủ) — thay nguyên mảng.
  if (Array.isArray(cfg.HOME_HERO)) {
    HOME_HERO.length = 0;
    cfg.HOME_HERO.forEach((h) => HOME_HERO.push(h));
  }

  // HOME_TILES (khối danh mục trang chủ) — thay nguyên mảng, nhận từ 1 đến 16 ô (bố cục tự do).
  if (Array.isArray(cfg.HOME_TILES) && cfg.HOME_TILES.length >= 1 && cfg.HOME_TILES.length <= 16) {
    HOME_TILES.length = 0;
    cfg.HOME_TILES.forEach((t) => t && typeof t === "object" && HOME_TILES.push(t));
  }
  if (cfg.HOME_TILES_OPT && typeof cfg.HOME_TILES_OPT === "object") Object.assign(HOME_TILES_OPT, cfg.HOME_TILES_OPT);

  applyHandheld(cfg.HANDHELD);

  // COUPONS (mã giảm giá chủ shop tạo) — thay nguyên mảng.
  if (Array.isArray(cfg.COUPONS)) {
    COUPONS.length = 0;
    cfg.COUPONS.forEach((c) => COUPONS.push(c));
  }
}
