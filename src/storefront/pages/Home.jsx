import React, { useEffect, useRef } from "react";
import "./home-pro.css";
import { isFree, sizeOf, ROW_H } from "../lib/tileLayout.js";
import { HOME_POSTERS, HOME_TILES, HOME_TILES_OPT, HOME_TITLES, FLASH_SALE, FLASH_SALE_CATEGORY, homeSectionProducts, tilePick, SITE } from "../config.js";
import { formatVND } from "../lib/format.js";
import NeedForm from "../components/NeedForm.jsx";
import { resolveLink } from "../router.js";
import TrustBar from "../components/TrustBar.jsx";
import PosterSlot from "../components/PosterSlot.jsx";
import PosterSlider from "../components/PosterSlider.jsx";
import FlashSaleBar from "../components/FlashSaleBar.jsx";
import HomeSectionRow from "../components/HomeSectionRow.jsx";
import HiliKeys from "../components/HiliKeys.jsx";
import { HiliMark } from "../components/Logo.jsx";
import ProductTabs from "../components/ProductTabs.jsx";
import BrandRail from "../components/BrandRail.jsx";
import HeroFilm from "../components/HeroFilm.jsx";
import NewsVideo from "../components/NewsVideo.jsx";

const WRAP = "mx-auto max-w-[1500px] px-3 sm:px-4";
const TICK = ["Hàng chính hãng, đủ VAT", "Bảo hành theo serial", "Giao nội thành trong ngày", "Kỹ thuật tận nơi", "Trả góp 0%", "Đổi mới 7 ngày", "Báo giá doanh nghiệp"];
const HH = "/may-choi-game-cam-tay";
const TIERS = [
  { t: "Retro", s: "Game đời cũ, nhỏ gọn, pin trâu", img: "/handheld/stage/anbernic-rg-557.webp" },
  { t: "Android", s: "Giả lập PS2, Switch, chơi cả game mobile", img: "/handheld/stage/retroid-pocket-6.webp" },
  { t: "PC cầm tay", s: "Chạy Steam, game PC thật", img: "/handheld/stage/steam-deck-oled.webp" },
];

/** Tiêu đề mục: 3 vạch chéo vàng kiểu logo Hili + dòng phụ bên phải. */
function H({ children, sub }) {
  return (
    <div className="hc-h">
      <h2 className="font-display"><HiliMark className="hc-mark" />{children}</h2>
      {sub && <p className="hc-sub">{sub}</p>}
    </div>
  );
}

/** Các khối .hc-rv hiện dần khi cuộn tới. */
function useReveal(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const els = root.querySelectorAll(".hc-rv");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

// Điện thoại/máy tính bảng: mọi ô bằng nhau, 2 cột (đỡ cuộn). Máy tính: lưới 12 cột như cũ.
const SLOTS = [
  "lg:[grid-area:1/1/3/6]",
  "lg:[grid-area:1/6/2/13]",
  "lg:[grid-area:2/6/4/9]",
  "lg:[grid-area:2/9/3/13] lg:[&_h3]:max-w-[58%] lg:[&_p]:max-w-[52%]",
  "lg:col-span-1 lg:[grid-area:3/9/5/13]",
  "lg:[grid-area:3/1/4/6] lg:[&_h3]:max-w-[62%] lg:[&_p]:max-w-[56%]",
  "lg:[grid-area:4/1/5/5] lg:[&_h3]:max-w-[56%] lg:[&_p]:max-w-[52%]",
  "lg:[grid-area:4/5/5/9] lg:[&_h3]:max-w-[52%] lg:[&_p]:max-w-[50%]",
];
const TONES = { light: "bg-white text-ink", dark: "bg-ink text-white", navy: "bg-navy text-white", yellow: "bg-yellow text-ink" };
// Vị trí ảnh tách nền theo từng ô của lưới.
const CUT = [
  "absolute bottom-0 right-[3%] w-[54%] sm:w-[40%] lg:w-[64%]",
  "absolute bottom-3 right-[3%] w-[56%] sm:w-[44%] lg:bottom-auto lg:top-1/2 lg:w-[52%] lg:-translate-y-1/2 drop-shadow-[0_14px_14px_rgba(6,10,42,.22)]",
  "absolute bottom-0 left-1/2 h-[38%] -translate-x-1/2 object-contain lg:h-[62%]",
  "absolute right-[4%] top-1/2 h-[82%] w-[40%] -translate-y-1/2 object-contain drop-shadow-[0_10px_10px_rgba(6,10,42,.3)]",
  "absolute bottom-3 left-1/2 max-h-[62%] w-[84%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_16px_14px_rgba(6,10,42,.3)]",
  "absolute right-[3%] top-1/2 h-[82%] w-[38%] -translate-y-1/2 object-contain drop-shadow-[0_10px_10px_rgba(6,10,42,.3)]",
  "absolute right-[3%] top-1/2 h-[82%] w-[38%] -translate-y-1/2 object-contain drop-shadow-[0_10px_10px_rgba(6,10,42,.3)]",
  "absolute right-[3%] top-1/2 h-[82%] w-[38%] -translate-y-1/2 object-contain drop-shadow-[0_10px_10px_rgba(6,10,42,.3)]",
];
// Vị trí ảnh tách nền theo hình dạng ô (bố cục tự do).
const FREE_CUT = {
  tall: "absolute bottom-3 left-1/2 max-h-[62%] w-[84%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_16px_14px_rgba(6,10,42,.3)]",
  wide: "absolute right-[3%] top-1/2 h-[86%] w-[46%] -translate-y-1/2 object-contain drop-shadow-[0_14px_14px_rgba(6,10,42,.22)]",
  small: "absolute right-[3%] top-1/2 h-[82%] w-[40%] -translate-y-1/2 object-contain drop-shadow-[0_10px_10px_rgba(6,10,42,.3)]",
  box: "absolute bottom-0 right-[3%] w-[60%] max-h-[80%] object-contain object-bottom",
};
const FAN = [["-rotate-6 z-10", "-mr-[7%]"], ["-rotate-2 z-20", "-mr-[7%]"], ["rotate-2 z-30", "-mr-[7%]"], ["rotate-6 z-40", ""]];

/** Một ô danh mục. Nội dung lấy từ HOME_TILES nên chủ shop tự đổi tên, ảnh, link, giá. */
function Tile({ t, slot, products, navigate, free }) {
  // Bố cục tự do: cỡ ô theo w/h chủ shop chọn; ảnh, chữ đặt theo hình dạng ô (cao, ngang dài, nhỏ).
  const [w, h] = free ? sizeOf(t, slot) : [0, 0];
  const shape = !free ? "" : h >= 2 && w <= 4 ? "tall" : w >= 6 && h === 1 ? "wide" : w <= 4 && h === 1 ? "small" : "box";
  // 4 ô đầu nằm ngay dưới banner: tải sớm, không đợi cuộn tới.
  const ld = slot < 4 ? { loading: "eager", decoding: "async" } : { loading: "lazy", decoding: "async" };
  const tone = TONES[t.tone] ? t.tone : "light";
  const dark = tone === "dark" || tone === "navy";
  const style = ["cut", "photo", "side", "fan"].includes(t.style) ? t.style : "cut";
  const price = tilePick(products, t.price);
  const auto = !t.image;
  const img = t.image || price.image;
  const rawTo = t.href === "zalo" ? SITE.zaloHref : t.href || "/danh-muc";
  const to = t.id === "t-phan-mem" && /^\/danh-muc\?group=Ph/.test(rawTo) ? "/phan-mem-ban-quyen"
    : t.id === "t-it" && t.href === "zalo" ? "/dich-vu-it-helpdesk" : rawTo;
  const { internalPath } = resolveLink(to);
  const fan = (Array.isArray(t.images) ? t.images : []).filter(Boolean).slice(0, 4);
  const link = internalPath != null
    ? { href: internalPath, onClick: (e) => { e.preventDefault(); navigate(internalPath.replace(/^\//, "")); } }
    : { href: to, target: "_blank", rel: "noreferrer" };
  return (
    <a
      {...link}
      data-tile={slot}
      className={"hc-tile group relative block min-h-[178px] sm:min-h-[220px] lg:min-h-0 overflow-hidden rounded-2xl ring-1 transition duration-300 hover:-translate-y-0.5 hover:shadow-card " + (dark ? "ring-white/10 " : "ring-[#D9DFEE] ") + TONES[tone] + " " + (free ? "hc-free hc-" + shape : SLOTS[slot] || "")}
      style={free ? { "--w": w, "--h": h, "--mw": w >= 9 ? 2 : 1 } : undefined}
    >
      {style === "photo" && img && (
        <>
          <img src={img} alt="" {...ld} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" style={t.pos ? { objectPosition: t.pos } : undefined} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg,rgba(6,10,42,.9),rgba(6,10,42,.5) 50%,transparent 85%)" }} />
        </>
      )}
      {style === "side" && img && <img src={img} alt="" {...ld} className="absolute inset-x-0 bottom-0 h-[62%] lg:inset-0 lg:h-full w-full object-cover object-[right_top] lg:object-right transition duration-700 group-hover:scale-[1.03]" />}
      {/* Ô nhỏ trên điện thoại: phủ nền nhạt phía trên để chữ không đè lên ảnh */}
      {style === "side" && img && <div className="absolute inset-0 lg:hidden" style={{ background: dark ? "linear-gradient(180deg,rgba(6,10,42,.9),rgba(6,10,42,.55) 45%,transparent 75%)" : "linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.7) 45%,transparent 75%)" }} />}
      {style === "cut" && img && (
        <>
          {tone === "yellow" && <div className="absolute bottom-[-8%] left-[8%] h-[92%] w-[46%] -skew-x-[20deg] rounded-2xl bg-white/35 transition duration-700 group-hover:translate-x-3" />}
          <img src={img} alt="" {...ld} className={"hc-img " + (free ? FREE_CUT[shape] : CUT[slot] || FREE_CUT.box) + (auto && !dark ? " mix-blend-multiply" : "") + " transition duration-700 group-hover:scale-[1.04]"} />
        </>
      )}
      {style === "fan" && fan.length > 0 && (
        <div className="hc-fan absolute inset-y-0 right-[2%] flex w-[50%] items-center justify-end">
          {fan.map((f, i) => (
            <img key={i} src={f} alt="" {...ld} className={"relative max-h-[78%] w-[31%] object-contain drop-shadow-[0_8px_8px_rgba(6,10,42,.22)] transition duration-500 group-hover:-translate-y-1 " + FAN[i][0] + " " + FAN[i][1]} />
          ))}
        </div>
      )}
      <span className={"hc-key hc-num" + (tone === "yellow" ? "" : " y")} aria-hidden="true">{slot + 1}</span>
      <div className="relative z-10 p-3.5 sm:p-5">
        <h3 className="font-display text-[18px] sm:text-[24px] lg:text-[26px] font-bold leading-tight">{t.title}</h3>
        {t.sub && <p className={"mt-1 hidden sm:block text-[14px] " + (dark ? "text-white/80" : "text-ink/70")}>{t.sub}</p>}
        {price.from > 0 && <p className={"mt-1 sm:mt-2 font-display text-[15px] sm:text-[20px] font-bold " + (dark ? "text-yellow" : "text-navy")}>Từ {formatVND(price.from)}</p>}
      </div>
    </a>
  );
}

export default function Home({ catalog, navigate }) {
  const { products } = catalog;
  const flashSection = {
    ...FLASH_SALE,
    group: "", brand: "", cat: FLASH_SALE_CATEGORY,
    onSale: false, minDiscount: 0, pmin: null, pmax: null, skus: [],
  };
  // Flash Sale: sản phẩm chủ shop gắn tay đứng trước; chưa đủ thì tự bù hàng còn, có ảnh, giảm nhiều nhất
  // (mỗi danh mục tối đa 2, không lặp 1 nhóm phiên bản). Tắt được ở trang quản lý (FLASH_SALE.autoFill).
  const flashItems = FLASH_SALE.enabled ? homeSectionProducts(products, flashSection) : [];
  if (FLASH_SALE.enabled && FLASH_SALE.autoFill !== false) {
    const want = Math.max(2, Number(FLASH_SALE.minCount) || 10);
    const disc = (p) => (Number(p.listPrice) > Number(p.price) && Number(p.price) > 0 ? 1 - Number(p.price) / Number(p.listPrice) : 0);
    const seen = new Set(flashItems.flatMap((p) => [p.id, p.variantGroupId].filter(Boolean)));
    const perCat = {};
    flashItems.forEach((p) => { perCat[p.category || ""] = (perCat[p.category || ""] || 0) + 1; });
    const pool = (products || []).filter((p) => Number(p.stock) > 0 && disc(p) >= 0.05 && (p.images || []).length).sort((a, b) => disc(b) - disc(a));
    for (const p of pool) {
      if (flashItems.length >= want) break;
      if (seen.has(p.id) || (p.variantGroupId && seen.has(p.variantGroupId))) continue;
      const c = p.category || "";
      if ((perCat[c] || 0) >= 2) continue;
      perCat[c] = (perCat[c] || 0) + 1;
      seen.add(p.id); if (p.variantGroupId) seen.add(p.variantGroupId);
      flashItems.push(p);
    }
  }
  const flashSkus = flashItems.map((p) => p.sku).filter(Boolean);
  // Cột phải chỉ có 2 khối: nếu dữ liệu cũ còn 3 banner thì bỏ banner đầu.
  const strip = HOME_POSTERS.strip || [];
  const stripShown = strip.slice(Math.max(0, strip.length - 2));

  const tilesFree = isFree(HOME_TILES);
  const rootRef = useRef(null);
  useReveal(rootRef);
  // Trang chủ nền tối: header/chân trang theo (giống trang Máy chơi game).
  useEffect(() => { document.documentElement.classList.add("hili-dark"); return () => document.documentElement.classList.remove("hili-dark"); }, []);
  // Phím tắt: bấm 1–8 để nhảy tới ô danh mục tương ứng.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return;
      if (!/^[1-9]$/.test(e.key)) return;
      const t = rootRef.current?.querySelector(`[data-tile="${+e.key - 1}"]`);
      if (!t) return;
      t.scrollIntoView({ behavior: "smooth", block: "center" });
      const k = t.querySelector(".hc-num"); k?.classList.add("dn"); setTimeout(() => k?.classList.remove("dn"), 160);
      t.animate?.([{ boxShadow: "0 0 0 0 rgba(247,198,0,.9)" }, { boxShadow: "0 0 0 14px rgba(247,198,0,0)" }], { duration: 900 });
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <div ref={rootRef} className="hc font-sans">
      <h1 className="sr-only">Hilitek: máy chơi game cầm tay, phím chuột và linh kiện PC chính hãng tại TP.HCM</h1>

      <HeroFilm products={products} navigate={navigate} />

      <div className="hc-tick" aria-hidden="true"><div>{[...TICK, ...TICK].map((x, i) => <span key={i}>{x}</span>)}</div></div>

      {/* Danh mục */}
      <section className={WRAP + " hc-cats hc-rv pt-10"}>
        <H sub={`Bấm phím số 1 đến ${Math.min(9, HOME_TILES.length)} để nhảy nhanh tới danh mục`}>{HOME_TITLES.cats}</H>
        <div className={"hc-grid grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-12" + (tilesFree ? " free" : "")} style={{ "--rowh": `${Math.min(ROW_H.max, Math.max(ROW_H.min, Number(HOME_TILES_OPT.rowH) || ROW_H.def))}px` }}>
          {HOME_TILES.map((t, i) => <Tile key={t.id || i} t={t} slot={i} products={products} navigate={navigate} free={tilesFree} />)}
        </div>
      </section>

      <BrandRail products={products} navigate={navigate} />

      {/* Ưu đãi do chủ shop cấu hình */}
      <section className={WRAP + " hc-promo hc-rv pt-10"}>
        <H sub="Khuyến mãi đang chạy tại Hilitek">{HOME_TITLES.promo}</H>
        <div className="grid gap-2 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-2xl lg:aspect-[2/1] [&_a]:h-full [&_div]:h-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"><PosterSlider slot={HOME_POSTERS.hero} navigate={navigate} /></div>
          <div className="grid grid-cols-2 gap-2 lg:min-h-0 lg:grid-cols-1 lg:grid-rows-2">
            {stripShown.map((p, i) => (
              <div key={i} className="aspect-[2.63/1] min-h-0 overflow-hidden rounded-2xl lg:aspect-auto [&_a]:block [&_a]:h-full [&_div]:h-full [&_img]:h-full [&_img]:w-full [&_img]:object-cover"><PosterSlot slot={p} navigate={navigate} /></div>
            ))}
          </div>
        </div>
      </section>

      {FLASH_SALE.enabled && flashItems.length > 0 && (
        <section className={WRAP + " hc-flash hc-rv pt-10"}>
          <div className="rounded-2xl bg-white p-2.5 sm:p-6">
            <FlashSaleBar navigate={navigate} />
            <div className="mt-3 sm:mt-5">
              <HomeSectionRow section={{ ...flashSection, skus: flashSkus, limit: flashSkus.length || flashSection.limit, title: "", seeAllText: "", seeAllHref: "" }} products={products} navigate={navigate} bare noHeader />
            </div>
          </div>
        </section>
      )}

      <div className="hc-show hc-rv pt-10"><ProductTabs products={products} navigate={navigate} /></div>

      {/* Máy chơi game cầm tay: 3 dòng máy, dẫn sang trang riêng */}
      <section className={WRAP + " hc-rv pt-10"}>
        <div className="hc-hh">
          <div className="hc-hh-in">
            <span className="hc-tag">Máy chơi game cầm tay</span>
            <h3>Chơi game mọi lúc, <em>từ Retro đến PC</em></h3>
            <p>Ba dòng máy theo ngân sách. Chưa biết chọn máy nào, Hili tư vấn qua Zalo.</p>
            <a href={HH} onClick={(e) => { e.preventDefault(); navigate(HH.slice(1)); }} className="hc-key y">Xem tất cả máy</a>
          </div>
          {TIERS.map((x) => (
            <a key={x.t} href={HH} onClick={(e) => { e.preventDefault(); navigate(HH.slice(1)); }} className="hc-tier">
              <img src={x.img} alt={"Máy chơi game " + x.t} loading="lazy" />
              <div><b>{x.t}</b><span>{x.s}</span><i>Xem máy →</i></div>
            </a>
          ))}
        </div>
      </section>

      <section className={WRAP + " hc-need hc-rv pt-10"}><NeedForm /></section>

      <div className="hc-news hc-rv pt-10"><NewsVideo navigate={navigate} /></div>

      <section className={WRAP + " hc-trust hc-rv pt-8"}>
        <TrustBar />
      </section>

      <section className={WRAP + " pt-6 pb-8"}>
        <HiliKeys />
      </section>
    </div>
  );
}
