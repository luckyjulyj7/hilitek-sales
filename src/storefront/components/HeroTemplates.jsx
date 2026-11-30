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

/** Phần trong suốt thừa ở đáy ảnh (px theo cỡ đang hiện) — để hạ ảnh xuống sát bục. Lỗi đọc ảnh thì 0. */
function bottomGap(img) {
  try {
    const nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw || !nh) return 0;
    const w = 80, h = Math.max(1, Math.round((80 * nh) / nw));
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const px = ctx.getImageData(0, 0, w, h).data;
    let last = -1;
    for (let y = h - 1; y >= 0 && last < 0; y--) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 24) { last = y; break; }
    if (last < 0) return 0;
    const shown = Math.min(img.clientHeight, (img.clientWidth * nh) / nw); // chiều cao phần ảnh thật đang hiện (object-fit: contain)
    return Math.round(((h - 1 - last) / h) * shown);
  } catch { return 0; }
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
  const [gap, setGap] = useState(0);
  const imgRef = useRef(null);
  // Ảnh đã có sẵn trong bộ nhớ trình duyệt có thể tải xong trước khi gắn onLoad: đo lại ngay khi hiện.
  useEffect(() => { const el = imgRef.current; if (s.cut && el && el.complete && el.naturalWidth) setGap(bottomGap(el)); }, [s.cut, s.img, active]);
  const pct = off(s.p);
  return (
    <>
      <div className="ht2-floor" />
      <div className="ht2-stage">
        <div className="ht2-beam" />
        <div className="ht2-pod"><div className="ht2-top" /></div>
        <div className="ht2-prod"><img className={"ht2-img" + (s.cut ? "" : " plain")} src={s.img} alt={s.p.name} ref={imgRef} style={gap ? { marginBottom: -gap } : undefined} onLoad={(e) => s.cut && setGap(bottomGap(e.currentTarget))} /></div>
        <div className="ht2-shine" />
      </div>
      {pct >= 3 && <div className="ht2-badge"><div>-{pct}%<small>Giá tốt</small></div></div>}
      <div className="ht2-tx">
        {s.logo ? <img className="ht2-logo" src={s.logo} alt={s.p.brand || ""} /> : s.sub ? <p className="ht2-cat"><i />{s.sub}</p> : null}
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
      <img className={"ht3-img" + (s.cut ? "" : " plain")} src={s.img} alt={s.p.name} />
      <div className="ht3-num"><b>{String(k + 1).padStart(2, "0")}</b>/ {String(n).padStart(2, "0")}</div>
      <div className="ht3-tx">
        {s.logo ? <img className="ht3-logo" src={s.logo} alt={s.p.brand || ""} /> : <p className="ht3-cat">{s.sub}</p>}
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
