// Hai mẫu thêm cho màn trình chiếu đầu trang chủ (mẫu 1 nằm sẵn trong HeroFilm.jsx).
// Mẫu 2 "Sân khấu sáng": phòng chụp nền sáng, đèn rọi, sản phẩm đứng trên bục trưng bày, thông số hiện lần lượt. Hợp laptop, màn hình, giá đỡ.
// Mẫu 3 "Chia đôi cắt chéo": mảng màu trượt chéo, số thứ tự lớn, 3 ý nổi bật. Hợp phần mềm, phụ kiện, combo.
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { formatVND } from "../lib/format.js";
import "./hero-tpl.css";

// 6 màu đầu là màu mặc định theo thứ tự vị trí; các màu sau để chủ shop chọn thêm (hoặc tự chọn mã màu riêng).
export const HERO_TPL_COLORS = ["#2C4FD8", "#E2582B", "#1A8F6B", "#7B3FE0", "#C62828", "#0E7490",
  "#0EA5E9", "#14B8A6", "#65A30D", "#CA8A04", "#EA580C", "#DB2777", "#9333EA", "#4F46E5", "#1E2A8A", "#334155", "#0F172A", "#A16207"];

/** Vùng thật sự có sản phẩm trong ảnh (bỏ phần trong suốt, hoặc nền trắng với ảnh chưa tách nền), tỉ lệ 0–1. Lỗi đọc ảnh thì cả ảnh. */
function measure(img, white) {
  const nw = img.naturalWidth, nh = img.naturalHeight;
  const full = { x: 0, y: 0, w: 1, h: 1, a: nw && nh ? nw / nh : 1 };
  try {
    if (!nw || !nh) return full;
    const w = 160, h = Math.max(1, Math.round((160 * nh) / nw));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const px = ctx.getImageData(0, 0, w, h).data;
    let x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 40 && !(white && px[(y * w + x) * 4] > 244 && px[(y * w + x) * 4 + 1] > 244 && px[(y * w + x) * 4 + 2] > 244)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return full;
    const box = { x: x0 / w, y: y0 / h, w: (x1 - x0 + 1) / w, h: (y1 - y0 + 1) / h };
    return { ...box, a: (box.w * nw) / (box.h * nh) };
  } catch { return full; }
}

/**
 * Ảnh sản phẩm tự bỏ viền trong suốt khi hiển thị: khung bọc đúng khít sản phẩm nên cỡ ảnh tính theo
 * chính sản phẩm (kéo 150% là to 150%) và đáy sản phẩm luôn chạm đáy khung (đứng sát bục ở mọi màn hình).
 * Tỉ lệ khung lưu ở biến --a để CSS tính cỡ theo container (cqw/cqh).
 */
function TrimImg({ src, alt, className, white }) {
  const ref = useRef(null);
  const [b, setB] = useState(null);
  const done = (el) => setB(measure(el, white));
  useEffect(() => { setB(null); const el = ref.current; if (el && el.complete && el.naturalWidth) done(el); }, [src, white]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className={className} style={{ "--a": b ? b.a : 1, aspectRatio: b ? String(b.a) : "1", visibility: b ? undefined : "hidden" }}>
      <img ref={ref} src={src} alt={alt} draggable={false} onLoad={(e) => done(e.currentTarget)}
        style={b ? { position: "absolute", maxWidth: "none", width: `${100 / b.w}%`, height: `${100 / b.h}%`, left: `${(-b.x / b.w) * 100}%`, top: `${(-b.y / b.h) * 100}%` } : { position: "absolute", width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
}

/** Điểm nổi bật: chủ shop gõ (mỗi dòng 1 ý, "Nhãn | Giá trị" hoặc chỉ giá trị); trống thì lấy 3 thông số đầu. */
export function heroPoints(slide, p) {
  const typed = String(slide.points || "").split("\n").map((t) => t.trim()).filter(Boolean);
  const rows = typed.length
    ? typed.map((t) => { const k = t.indexOf("|"); return k >= 0 ? [t.slice(0, k).trim(), t.slice(k + 1).trim()] : ["", t]; })
    : (Array.isArray(p?.specs) ? p.specs : []).filter((r) => r && r[0] && r[1]).map((r) => [String(r[0]), String(r[1])]);
  return rows.slice(0, 3);
}

const off = (p) => (p.listPrice > p.price && p.price > 0 ? Math.round((1 - p.price / p.listPrice) * 100) : 0);

function Buttons({ s, active, open, cls }) {
  const to = `/san-pham/${s.slug || s.p.slug}`;
  return <a href={to} tabIndex={active ? undefined : -1} onClick={open(to)} className={cls}>Xem sản phẩm <ArrowRight size={16} /></a>;
}

export function HeroSlide2({ s, active, open }) {
  const pts = heroPoints(s, s.p);
  const pct = off(s.p);
  return (
    <>
      <div className="ht2-floor" />
      <div className="ht2-stage">
        <div className="ht2-beam" />
        <div className="ht2-pod"><div className="ht2-top" /></div>
        <div className="ht2-prod"><TrimImg src={s.img} alt={s.p.name} white={!s.cut} className={"ht2-img" + (s.cut ? "" : " plain")} /></div>
        <div className="ht2-shine" />
      </div>
      {s.logo && <img className="ht-logo" src={s.logo} alt={s.p.brand || ""} />}
      {pct >= 3 && <div className="ht2-badge"><div>-{pct}%<small>Giá tốt</small></div></div>}
      <div className={"ht2-tx" + (s.logo ? " has-logo" : "")}>
        {s.sub ? <p className="ht2-cat"><i />{s.sub}</p> : null}
        <h2 className="ht2-name">{s.title}</h2>
        {pts.length > 0 && <ul className="ht2-specs">{pts.map(([a, b], k) => <li key={k}>{a && <b>{a}</b>}{b}</li>)}</ul>}
        <div className="ht2-buy">
          <div>{pct >= 3 && <span className="ht2-old">{formatVND(s.p.listPrice)}</span>}<span className="ht2-price">{formatVND(s.p.price)}</span></div>
          <Buttons s={s} active={active} open={open} cls="ht-btn" />
        </div>
      </div>
    </>
  );
}

export function HeroSlide3({ s, k, n, active, open }) {
  const pts = heroPoints(s, s.p);
  return (
    <>
      <div className="ht3-panel" />
      <div className="ht3-stripe" />
      <div className="ht3-line" />
      <div className="ht3-frame"><TrimImg src={s.img} alt={s.p.name} white={!s.cut} className={"ht3-img" + (s.cut ? "" : " plain")} /></div>
      <div className="ht3-top">
        {s.logo && <img className="ht-logo dark" src={s.logo} alt={s.p.brand || ""} />}
        <div className="ht3-num"><b>{String(k + 1).padStart(2, "0")}</b>/ {String(n).padStart(2, "0")}</div>
      </div>
      <div className="ht3-tx">
        {s.sub && <p className="ht3-cat">{s.sub}</p>}
        <h2 className="ht3-name">{s.title}</h2>
        {pts.length > 0 && <ul className="ht3-feat">{pts.map(([a, b], j) => <li key={j}>{a ? `${a}: ${b}` : b}</li>)}</ul>}
        <div className="ht3-buy">
          <span className="ht3-price">{formatVND(s.p.price)}</span>
          <Buttons s={s} active={active} open={open} cls="ht-btn" />
        </div>
      </div>
    </>
  );
}
