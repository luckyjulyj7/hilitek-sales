import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { formatVND } from "../lib/format.js";
import { HERO_BRAND_LOGOS, HOME_HERO, heroShortName as shortName } from "../config.js";
import "./hero-film.css";
import { HeroSlide2, HeroSlide3, HERO_TPL_COLORS } from "./HeroTemplates.jsx";

const MS = 5200;
const COLORS = [["#0B1140", "#2C3FD0"], ["#101A5C", "#3A6BE0"], ["#1E2A8A", "#5468F0"], ["#0E1650", "#2C8FD0"]];
// Dùng khi chủ shop chưa cấu hình mục "Màn trình chiếu".
const DEFAULTS = [
  { title: "Nimbus 65", match: /nimbus 65/i, image: "/home/cut-nimbus.webp" },
  { title: "Echo 75", match: /voicsky echo 75/i, image: "/home/cut-echo.webp" },
  { title: "Apex 75", match: /voicsky apex 75/i, image: "/home/cut-apex.webp" },
  { title: "Pulse 75", match: /voicsky pulse 75/i, image: "/home/cut-pulse-glacier.webp", slug: "ban-phim-co-khong-day-voicsky-pulse-75-glacier" },
  { title: "Pulse 96", match: /voicsky pulse 96/i, image: "/home/cut-pulse96.webp" },
  { title: "Atmos 87", match: /voicsky atmos 87/i, image: "/home/cut-atmos87.webp" },
];

const TAPE = ["Hàng chính hãng", "Bảo hành theo serial", "Đủ hoá đơn VAT", "Giao nhanh toàn quốc", "Kỹ thuật tận nơi", "Báo giá doanh nghiệp"];

/** Màn đầu trang chủ: sản phẩm nổi bật tự chuyển, tên sản phẩm chạy nền, dãy chữ chạy bên dưới. */
export default function HeroFilm({ products, navigate }) {
  const slides = useMemo(
    () => {
      const list = HOME_HERO.length
        ? // Web gộp các phiên bản thành 1 sản phẩm, nên phiên bản được chọn tìm qua nhóm phiên bản.
        HOME_HERO.map((h) => ({ ...h, p: products.find((x) => x.id === h.productId || (h.groupId && x.variantGroupId === h.groupId)) }))
        : DEFAULTS.map((d) => ({ ...d, p: products.find((x) => d.match.test(x.name)) }));
      return list.filter((s) => s.p).map((s, k) => {
        const first = s.p.images?.[0];
        const title = (s.title && s.title.trim()) || shortName(s.p);
        const parts = title.trim().split(/\s+/);
        return {
          ...s, key: `${s.p.id}-${k}`, title, cut: !!s.image, img: s.image || first?.src || first || "",
          head: parts.length > 1 ? parts.slice(0, -1).join(" ") : title,
          tail: parts.length > 1 ? parts[parts.length - 1] : "",
          word: parts[0], logo: s.logo || HERO_BRAND_LOGOS[String(s.p.brand || "").toLowerCase()] || "", sub: (s.sub && s.sub.trim()) || s.p.category || "",
          bg: COLORS[k % COLORS.length][0], glow: COLORS[k % COLORS.length][1],
          // Mẫu trình bày của vị trí này (1, 2, 3) và màu nhấn cho mẫu 2/3.
          tpl: [2, 3].includes(Number(s.tpl)) ? Number(s.tpl) : 1,
          color: /^#[0-9a-f]{6}$/i.test(s.color || "") ? s.color : HERO_TPL_COLORS[k % 6],
          // Cỡ ảnh và cỡ logo chủ shop chỉnh (1 = mặc định), giới hạn để không vỡ bố cục.
          isz: Math.min(1.6, Math.max(0.6, Number(s.imgScale) || 1)),
          lsz: Math.min(2, Math.max(0.6, Number(s.logoScale) || 1)),
          iy: Math.min(40, Math.max(-40, Number(s.imgY) || 0)), // nâng (-) / hạ (+) ảnh, tính theo %
        };
      });
    },
    [products],
  );
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const [round, setRound] = useState(0);
  const touch = useRef(null);
  const n = slides.length;
  const go = useCallback((k) => { setI((k + n) % n); setRound((r) => r + 1); }, [n]);

  useEffect(() => {
    if (hold || n < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setTimeout(() => setI((v) => (v + 1) % n), MS);
    return () => clearTimeout(t);
  }, [i, hold, n, round]);

  if (!n) return null;
  const cur = slides[Math.min(i, n - 1)];
  const open = (to) => (e) => { e.preventDefault(); navigate(to.slice(1)); };
  const all = "/danh-muc";
  const tall = slides.some((s) => s.tpl !== 1);

  return (
    <>
      <section
        className={`hf${cur.tpl !== 1 ? " t" + cur.tpl : ""}${tall ? " tall" : ""}`} aria-roledescription="carousel" aria-label="Sản phẩm nổi bật"
        style={{ "--bg": cur.bg, "--glow": cur.glow, "--ms": `${MS}ms`, "--c1": cur.color }}
        onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)} onBlur={() => setHold(false)}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - (touch.current ?? 0);
          if (Math.abs(d) > 44) go(i + (d < 0 ? 1 : -1));
        }}
      >
        {slides.map((s, k) => (
          s.tpl !== 1 ? (
            <div key={s.key} className={"hf-s" + (k === i ? " on" : "")} aria-hidden={k !== i} style={{ "--c1": s.color, "--isz": s.isz, "--lsz": s.lsz, "--iy": s.iy }}>
              {s.tpl === 2 ? <HeroSlide2 s={s} active={k === i} open={open} /> : <HeroSlide3 s={s} k={k} n={n} active={k === i} open={open} />}
            </div>
          ) :
          <div key={s.key} className={"hf-s" + (k === i ? " on" : "")} aria-hidden={k !== i} style={{ "--isz": s.isz, "--lsz": s.lsz, "--iy": s.iy }}>
            <div className="hf-word">{s.word}</div>
            {s.logo && <img className="hf-logo" src={s.logo} alt={s.p.brand || ""} />}
            <img className={"hf-kb" + (s.cut ? "" : " plain")} src={s.img} alt={s.p.name} fetchpriority={k === 0 ? "high" : undefined} />
            <div className="hf-tx">
              <p className="hf-a">{s.sub}</p>
              <h2 className="hf-b">{s.head} <em>{s.tail}</em></h2>
              <p className="hf-c">{formatVND(s.p.price)}</p>
              <div className="hf-d">
                <a href={`/san-pham/${s.slug || s.p.slug}`} tabIndex={k === i ? undefined : -1} onClick={open(`/san-pham/${s.slug || s.p.slug}`)} className="hf-btn">Xem sản phẩm <ArrowRight size={16} /></a>
                <a href={all} tabIndex={k === i ? undefined : -1} onClick={open(all)} className="hf-btn ghost">Tất cả sản phẩm</a>
              </div>
            </div>
          </div>
        ))}
        {n > 1 && (
          <div className="hf-nav">
            <div className="hf-ticks">
              {slides.map((s, k) => (
                <button key={s.key} type="button" aria-label={`Xem ${s.title}`} aria-current={k === i} onClick={() => go(k)} className={k === i ? (hold ? "on hold" : "on") : k < i ? "done" : ""}><i key={`${i}-${round}`} /></button>
              ))}
            </div>
            <button type="button" aria-label="Sản phẩm trước" className="hf-ar" onClick={() => go(i - 1)}><ChevronLeft size={20} /></button>
            <button type="button" aria-label="Sản phẩm sau" className="hf-ar" onClick={() => go(i + 1)}><ChevronRight size={20} /></button>
          </div>
        )}
      </section>
      <div className="hf-tape" aria-hidden="true">
        <div>{[...TAPE, ...TAPE, ...TAPE, ...TAPE].map((t, k) => <span key={k}>{t}</span>)}</div>
      </div>
    </>
  );
}
