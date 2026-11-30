import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ImageOff, Plus, RotateCcw, Search, Trash2, Upload, X } from "lucide-react";
import { HERO_BRAND_LOGOS, HOME_SECTION_SORTS, heroShortName } from "./storefront/config.js";
import { autoComparePrice } from "./lib/autoComparePrice.js";
import { HERO_TPL_COLORS, heroPoints } from "./storefront/components/HeroTemplates.jsx";

const INK = "#1E2A8A";
const TEXT = "#111827";
const MUTE = "#6B7280";
const LINE = "#E5E7EB";
const PAPER = "#F6F7FB";
const RUST = "#C62828";
const GOLD = "#F7C600";
const HERO_BG = [["#0B1140", "#2C3FD0"], ["#101A5C", "#3A6BE0"], ["#1E2A8A", "#5468F0"], ["#0E1650", "#2C8FD0"]];
const HERO_TPLS = [
  { id: 1, name: "Mẫu 1", note: "Nền xanh đậm, chữ chạy nền. Hợp bàn phím, gaming." },
  { id: 2, name: "Mẫu 2", note: "Sân khấu sáng, bục tròn, thông số. Hợp laptop, màn hình, giá đỡ." },
  { id: 3, name: "Mẫu 3", note: "Chia đôi cắt chéo, 3 ý nổi bật. Hợp phần mềm, phụ kiện, combo." },
];

const field = "w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";
const iconBtn = "grid h-9 w-9 shrink-0 place-items-center rounded-md border bg-white transition hover:bg-[#F6F7FB] disabled:opacity-30 disabled:hover:bg-white";
const money = (n) => (Number(n) > 0 ? `${Number(n).toLocaleString("vi-VN")} đ` : "Liên hệ");
const fullName = (p) => [p.name, ...Object.values(p.variantAttrs || {})].join(" · ");

function Toggle({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={!!on} aria-label={label} title={label} onClick={() => onChange(!on)}
      className="relative inline-block shrink-0 rounded-full transition-colors" style={{ width: 38, height: 22, background: on ? INK : "#D1D5DB" }}>
      <span className="absolute rounded-full bg-white transition-all" style={{ width: 18, height: 18, top: 2, left: on ? 18 : 2 }} />
    </button>
  );
}

function Label({ children }) {
  return <div className="mb-1.5 text-[13px] font-semibold" style={{ color: TEXT }}>{children}</div>;
}

/** Ô tìm sản phẩm theo tên hoặc mã, có ảnh, thay cho danh sách thả xuống dài. */
export function ProductPicker({ products, displayImage, onPick, placeholder = "Tìm theo tên hoặc mã sản phẩm" }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const found = useMemo(() => {
    // Tìm không dấu, đủ mọi từ ("chuot logi" ra "Chuột Logitech").
    const fold = (t) => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
    const words = fold(q).split(/\s+/).filter(Boolean);
    const list = words.length ? products.filter((p) => { const hay = fold(`${fullName(p)} ${p.sku || ""} ${p.code || ""}`); return words.every((w) => hay.includes(w)); }) : products;
    return list.slice(0, 30);
  }, [products, q]);
  return (
    <div className="relative">
      <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" style={{ color: MUTE }} />
      <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}
        placeholder={placeholder} className={field + " pl-9"} style={{ borderColor: LINE }} />
      {open && (
        <div className="absolute left-0 right-0 z-30 mt-1 max-h-72 overflow-y-auto rounded-lg bg-white p-1" style={{ border: `1px solid ${LINE}`, boxShadow: "0 12px 28px rgba(15,23,70,.16)" }}>
          {found.length === 0 && <p className="px-3 py-4 text-center text-sm" style={{ color: MUTE }}>Không tìm thấy sản phẩm</p>}
          {found.map((p) => (
            <button key={p.id} type="button" onMouseDown={(e) => { e.preventDefault(); onPick(p); setQ(""); setOpen(false); }}
              className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left hover:bg-[#F6F7FB]">
              <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-md bg-white" style={{ border: `1px solid ${LINE}` }}>
                {displayImage(p) ? <img src={displayImage(p)} alt="" className="h-full w-full object-contain" /> : <ImageOff size={14} style={{ color: "#9CA3AF" }} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm" style={{ color: TEXT }}>{fullName(p)}</span>
                <span className="block text-xs" style={{ color: MUTE }}>{p.sku} · {money(p.retailPrice)}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function UploadBtn({ busy, children, accept, onFile, primary }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium"
      style={primary ? { background: INK, borderColor: INK, color: "#fff" } : { borderColor: LINE, color: TEXT, background: "#fff" }}>
      <Upload size={14} /> {busy ? "Đang tải…" : children}
      <input type="file" accept={accept} className="hidden" onChange={(e) => { onFile(e.target.files?.[0]); e.target.value = ""; }} />
    </label>
  );
}

/** Khung xem trước một slide, vẽ theo mẫu đã chọn (1, 2, 3) của màn đầu trang chủ. */
function HeroMock({ view, k, big }) {
  const [bg, glow] = HERO_BG[k % HERO_BG.length];
  const tpl = view.tpl || 1;
  const light = tpl === 2;
  const wrap = tpl === 2
    ? { background: `radial-gradient(60% 80% at 70% 50%, ${view.color}40, transparent 70%), linear-gradient(180deg,#F8F9FD,#E6EAF5)`, color: "#0B1140" }
    : tpl === 3 ? { background: "#0B1140", color: "#fff" }
      : { background: `radial-gradient(70% 90% at 62% 50%, ${glow}, ${bg} 78%)`, color: "#fff" };
  return (
    <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: big ? "2.3 / 1" : "16 / 9", ...wrap }}>
      {tpl === 3 && <><span className="absolute inset-y-0 right-0" style={{ left: "40%", background: view.color, clipPath: "polygon(22% 0,100% 0,100% 100%,0 100%)" }} /><span className="absolute inset-y-0" style={{ left: "calc(40% - 4px)", width: 8, background: GOLD, clipPath: "polygon(0 0,100% 0,0 100%)" }} /></>}
      {tpl === 2 && <span className="absolute rounded-[50%]" style={{ right: "12%", width: "40%", bottom: "9%", height: "10%", background: "radial-gradient(closest-side,#fff,#DCE1EF 70%,transparent 72%)" }} />}
      {tpl === 1 && big && <span className="pointer-events-none absolute left-[-1%] top-1/2 -translate-y-1/2 whitespace-nowrap font-black uppercase leading-none" style={{ fontSize: "clamp(70px,13vw,130px)", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,.16)" }}>{view.word}</span>}
      {tpl === 3 && big && <span className="absolute font-black" style={{ left: 14, top: 10, fontSize: 20, color: GOLD }}>{String(k + 1).padStart(2, "0")}</span>}
      {view.logo && tpl === 1 && <img src={view.logo} alt="" className="absolute object-contain object-left-top" style={big ? { left: 14, top: 12, width: 110 * view.lsz, height: 34 * view.lsz } : { left: 8, top: 7, width: 62 * view.lsz, height: 18 * view.lsz }} />}
      {view.logo && tpl !== 1 && big && <img src={view.logo} alt="" className="absolute object-contain object-left" style={{ left: 14, top: 12, width: 100 * view.lsz, height: 26 * view.lsz }} />}
      {view.img
        ? <img src={view.img} alt="" className={"absolute top-1/2 -translate-y-1/2 object-contain " + (tpl === 2 ? "right-[12%] h-[70%] w-[40%]" : tpl === 3 ? "right-[6%] h-[72%] w-[44%]" : "right-[3%] h-[80%] w-[56%]")} style={{ transform: `translateY(calc(-50% + ${tpl === 2 ? 0 : view.iy}%)) scale(${Math.min(view.isz, tpl === 1 ? 1.6 : 2.5) / (tpl === 1 ? 1 : 1.4)})${tpl === 3 ? " rotate(-3deg)" : ""}`, transformOrigin: tpl === 2 ? "center bottom" : "center" }} draggable={false} />
        : <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs opacity-70">Chưa có ảnh</span>}
      <div className="absolute bottom-0 left-0" style={{ padding: big ? 14 : 8, maxWidth: tpl === 1 ? "52%" : "42%" }}>
        {big && <div className="truncate text-xs" style={{ opacity: 0.85, color: tpl === 3 ? GOLD : undefined }}>{view.sub}</div>}
        <div className="truncate font-bold leading-tight" style={{ fontSize: big ? 24 : 13 }}>{view.title || "Chưa chọn sản phẩm"}</div>
        {big && tpl !== 1 && view.points.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">{view.points.map(([x, y], j) => <span key={j} className="truncate rounded px-1.5 py-0.5 text-[10.5px]" style={{ maxWidth: 140, background: light ? "#fff" : "rgba(255,255,255,.14)", border: light ? "1px solid #DCE1EE" : "none" }}>{x ? `${x}: ${y}` : y}</span>)}</div>
        )}
        {big && view.price > 0 && <div className="mt-0.5 text-base font-bold" style={{ color: light ? INK : GOLD }}>{money(view.price)}</div>}
      </div>
      {!big && tpl !== 1 && <span className="absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 text-[10px] font-bold" style={{ background: GOLD, color: INK }}>Mẫu {tpl}</span>}
    </div>
  );
}

/** Màn trình chiếu: dãy slide xem được ngay, bấm để sửa, kéo để đổi thứ tự. */
export function HomeHeroEditor({ slides, products, mut, pick, add, displayImage, upload, uploadLogo, uploading }) {
  const [sel, setSel] = useState(0);
  const [from, setFrom] = useState(-1);
  const [over, setOver] = useState(-1);
  const count = useRef(slides.length);
  useEffect(() => {
    if (slides.length > count.current) setSel(slides.length - 1);
    else if (sel >= slides.length) setSel(Math.max(0, slides.length - 1));
    count.current = slides.length;
  }, [slides.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const viewOf = (h) => {
    const p = products.find((x) => x.id === h.productId);
    const title = (h.title || "").trim() || (p ? heroShortName(p) : "");
    return {
      p, title, price: Number(p?.retailPrice) || 0,
      autoTitle: p ? heroShortName(p) : "",
      autoLogo: HERO_BRAND_LOGOS[String(p?.brand || "").toLowerCase()] || "",
      word: title.split(/\s+/)[0] || "",
      sub: (h.sub || "").trim() || p?.category || "",
      img: h.image || (p && displayImage(p)) || "",
      logo: h.logo || HERO_BRAND_LOGOS[String(p?.brand || "").toLowerCase()] || "",
      tpl: [2, 3].includes(Number(h.tpl)) ? Number(h.tpl) : 1,
      isz: Number(h.imgScale) || 1, lsz: Number(h.logoScale) || 1, iy: Number(h.imgY) || 0,
      color: h.color || HERO_TPL_COLORS[slides.indexOf(h) % 6],
      // Thông số tự lấy: web khách dùng specs đã tách sẵn; ở đây tách từ ô "Thông số kỹ thuật (web)".
      points: heroPoints(h, p ? { specs: String(p.web?.specsText || "").split("\n").map((t) => t.split("|").map((x) => x.trim())).filter((r) => r.length > 1) } : null),
      autoPoints: p ? String(p.web?.specsText || "").split("\n").filter((t) => t.includes("|")).slice(0, 3).join("\n") : "",
    };
  };
  const set = (k, v) => mut((arr) => { arr[sel] = { ...(arr[sel] || {}), [k]: v }; return arr; });
  const swap = (a, b) => {
    if (a < 0 || b < 0 || a === b || b >= slides.length) return;
    mut((arr) => { [arr[a], arr[b]] = [arr[b], arr[a]]; return arr; });
    setSel(b);
  };
  const del = () => mut((arr) => arr.filter((_, j) => j !== sel));
  const h = slides[sel];
  const v = h ? viewOf(h) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold" style={{ color: TEXT }}>Màn trình chiếu đầu trang chủ</h3>
          <p className="text-xs" style={{ color: MUTE }}>Bấm một sản phẩm để sửa, kéo để đổi thứ tự.</p>
        </div>
        <button type="button" onClick={add} className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white" style={{ background: INK }}><Plus size={15} /> Thêm sản phẩm</button>
      </div>

      {slides.length === 0 && <div className="rounded-lg p-6 text-center text-sm" style={{ background: PAPER, color: MUTE }}>Web đang chạy các mẫu VOICSKY mặc định. Bấm “Thêm sản phẩm” để nạp các mẫu đó và thêm mẫu mới.</div>}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {slides.map((s, i) => (
          <button key={i} type="button" draggable onClick={() => setSel(i)}
            onDragStart={(e) => { setFrom(i); e.dataTransfer.effectAllowed = "move"; }}
            onDragOver={(e) => { e.preventDefault(); setOver(i); }} onDragLeave={() => setOver(-1)}
            onDrop={(e) => { e.preventDefault(); swap(from, i); setFrom(-1); setOver(-1); }}
            className="relative rounded-lg text-left transition" style={{ cursor: "grab", boxShadow: i === sel ? `0 0 0 3px ${GOLD}, 0 0 0 4px ${INK}` : over === i && from !== i ? `0 0 0 3px ${GOLD}` : "none" }}>
            <HeroMock view={viewOf(s)} k={i} />
            <span className="absolute right-1.5 top-1.5 grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[11px] font-bold" style={{ background: "rgba(255,255,255,.9)", color: INK }}>{i + 1}</span>
          </button>
        ))}
      </div>

      {h && (
        <div className="rounded-xl p-4" style={{ border: `1px solid ${LINE}`, background: "#fff" }}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="min-w-0 truncate text-sm font-semibold" style={{ color: TEXT }}>Sản phẩm {sel + 1} / {slides.length}</div>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => swap(sel, sel - 1)} disabled={sel === 0} className={iconBtn} style={{ borderColor: LINE, color: TEXT }} title="Chạy sớm hơn"><ArrowLeft size={16} /></button>
              <button type="button" onClick={() => swap(sel, sel + 1)} disabled={sel === slides.length - 1} className={iconBtn} style={{ borderColor: LINE, color: TEXT }} title="Chạy muộn hơn"><ArrowRight size={16} /></button>
              <button type="button" onClick={del} className={iconBtn} style={{ borderColor: LINE, color: RUST }} title="Bỏ khỏi màn trình chiếu"><Trash2 size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-3">
              <HeroMock view={v} k={sel} big />
              <div className="flex flex-wrap items-center gap-2">
                <UploadBtn busy={uploading === sel} accept="image/png,image/webp" onFile={(f) => upload(sel, f)}>{h.image ? "Đổi ảnh" : "Tải ảnh tách nền"}</UploadBtn>
                {h.image && <button type="button" onClick={() => set("image", "")} className="text-xs underline" style={{ color: RUST }}>Dùng ảnh sản phẩm</button>}
                <UploadBtn busy={uploading === sel} accept="image/png,image/webp,image/svg+xml" onFile={(f) => uploadLogo(sel, f)}>{h.logo ? "Đổi logo" : "Tải logo"}</UploadBtn>
                {h.logo && <button type="button" onClick={() => set("logo", "")} className="text-xs underline" style={{ color: RUST }}>Bỏ logo</button>}
              </div>
              <p className="text-xs" style={{ color: MUTE }}>Ảnh PNG nền trong suốt. Logo chữ sáng, ngang 600 đến 800px.{!h.logo && v.autoLogo ? " Logo hãng này đã có sẵn." : ""}</p>
              <div className="grid grid-cols-1 gap-3 rounded-lg p-3 sm:grid-cols-3" style={{ background: PAPER }}>
                {[["imgScale", "Cỡ ảnh sản phẩm", 0.6, v.tpl === 1 ? 1.6 : 2.5, 1], ["imgY", "Nâng / hạ ảnh", -40, 40, 0], ["logoScale", "Cỡ logo", 0.6, 2, 1]].map(([k, l, min, max, def]) => {
                  // Mẫu 2: web tự bỏ viền trống của ảnh và đặt sản phẩm đứng đúng trên bục, không cần nâng/hạ.
                  if (k === "imgY" && v.tpl === 2) return <div key={k} className="text-xs" style={{ color: MUTE }}><span className="mb-1 block font-semibold" style={{ color: INK }}>Vị trí ảnh</span>Mẫu 2 tự đặt sản phẩm đứng trên bục, tự bỏ phần trống quanh ảnh.</div>;
                  const val = h[k] == null || h[k] === "" ? def : Number(h[k]);
                  return (
                    <label key={k} className="block">
                      <span className="mb-1 flex items-center justify-between text-xs font-semibold" style={{ color: INK }}>
                        {l}
                        <span className="flex items-center gap-2">
                          <b className="tabular-nums" style={{ color: TEXT }}>{k === "imgY" ? (val === 0 ? "Giữa" : val < 0 ? `Nâng ${-val}` : `Hạ ${val}`) : `${Math.round(val * 100)}%`}</b>
                          {val !== def && <button type="button" onClick={() => set(k, def)} className="text-[11px] underline" style={{ color: MUTE }}>Mặc định</button>}
                        </span>
                      </span>
                      <input type="range" min={min} max={max} step={k === "imgY" ? 1 : 0.05} value={val} onChange={(e) => set(k, Number(e.target.value))} className="w-full" style={{ accentColor: INK }} aria-label={l} />
                    </label>
                  );
                })}
              </div>
            </div>
            <div className="min-w-0 space-y-3">
              <div>
                <Label>Sản phẩm</Label>
                {v.p && <div className="mb-2 flex items-center gap-2 rounded-md px-2.5 py-2 text-sm" style={{ background: PAPER, color: TEXT }}><span className="min-w-0 flex-1">{fullName(v.p)}</span><span className="shrink-0 font-semibold" style={{ color: INK }}>{money(v.price)}</span></div>}
                <ProductPicker products={products} displayImage={displayImage} onPick={(p) => pick(sel, p.id)} placeholder={v.p ? "Đổi sang sản phẩm khác" : "Tìm sản phẩm để chạy ở đây"} />
              </div>
              <div>
                <Label>Mẫu trình bày</Label>
                <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Mẫu trình bày">
                  {HERO_TPLS.map((t) => (
                    <button key={t.id} type="button" role="radio" aria-checked={v.tpl === t.id} title={t.note} onClick={() => set("tpl", t.id)}
                      className="rounded-md border px-2 py-2 text-left transition" style={v.tpl === t.id ? { borderColor: INK, background: "#EEF1FF", boxShadow: `inset 0 0 0 1px ${INK}` } : { borderColor: LINE, background: "#fff" }}>
                      <span className="block text-sm font-semibold" style={{ color: v.tpl === t.id ? INK : TEXT }}>{t.name}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug" style={{ color: MUTE }}>{t.note}</span>
                    </button>
                  ))}
                </div>
              </div>
              {v.tpl !== 1 && (
                <>
                  <div>
                    <Label>Màu nhấn</Label>
                    <div className="flex flex-wrap items-center gap-2">
                      {HERO_TPL_COLORS.map((c) => (
                        <button key={c} type="button" aria-label={"Màu " + c} title={c} aria-pressed={v.color.toLowerCase() === c.toLowerCase()} onClick={() => set("color", c)}
                          className="h-7 w-7 rounded-full transition hover:scale-110" style={{ background: c, boxShadow: v.color.toLowerCase() === c.toLowerCase() ? `0 0 0 2px #fff, 0 0 0 4px ${INK}` : "inset 0 0 0 1px rgba(0,0,0,.08)" }} />
                      ))}
                      {/* Màu tự chọn: bấm ô cầu vồng để chọn bất kỳ màu nào */}
                      <label title="Chọn màu khác" className="relative grid h-7 w-7 cursor-pointer place-items-center rounded-full" style={{ background: "conic-gradient(#ef4444,#f59e0b,#eab308,#22c55e,#06b6d4,#3b82f6,#8b5cf6,#ec4899,#ef4444)", boxShadow: HERO_TPL_COLORS.some((c) => c.toLowerCase() === v.color.toLowerCase()) ? "none" : `0 0 0 2px #fff, 0 0 0 4px ${INK}` }}>
                        <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-[11px] font-bold" style={{ color: INK }}>+</span>
                        <input type="color" value={v.color} onChange={(e) => set("color", e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Chọn màu nhấn khác" />
                      </label>
                      <span className="ml-1 text-xs tabular-nums" style={{ color: MUTE }}>{v.color.toUpperCase()}</span>
                    </div>
                  </div>
                  <div>
                    <Label>{v.tpl === 2 ? "Thông số nổi bật (tối đa 3 dòng)" : "3 ý nổi bật (mỗi dòng 1 ý)"}</Label>
                    <textarea rows={3} value={h.points || ""} onChange={(e) => set("points", e.target.value)} placeholder={v.autoPoints || (v.tpl === 2 ? "Tấm nền | IPS\nTần số | 100Hz\nĐộ phân giải | Full HD" : "Bản quyền vĩnh viễn\nXuất hoá đơn VAT\nHỗ trợ cài đặt từ xa")} className={field} style={{ borderColor: LINE }} />
                    <p className="mt-1 text-xs" style={{ color: MUTE }}>Để trống thì lấy 3 thông số đầu của sản phẩm. Dạng "Nhãn | Giá trị" hoặc chỉ ghi 1 ý.</p>
                  </div>
                </>
              )}
              <div>
                <Label>Tên hiện to</Label>
                <input value={h.title || ""} onChange={(e) => set("title", e.target.value)} placeholder={v.autoTitle || "Tự lấy theo sản phẩm"} className={field} style={{ borderColor: LINE }} />
              </div>
              <div>
                <Label>Dòng chữ nhỏ</Label>
                <input value={h.sub || ""} onChange={(e) => set("sub", e.target.value)} placeholder={v.p?.category || "Tự lấy theo sản phẩm"} className={field} style={{ borderColor: LINE }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Lọc thử ngay trong trang quản lý để chủ shop thấy tab sẽ có những sản phẩm nào. */
function tabProducts(s, units, menu) {
  const skus = s.skus || [];
  if (skus.length) {
    const by = new Map(units.flatMap((u) => u.skus.map((k) => [k, u.p])));
    return skus.map((k) => by.get(String(k).trim().toLowerCase())).filter(Boolean);
  }
  const names = (n) => [n.name, ...(n.subs || []).flatMap(names)];
  const find = (nodes, name) => {
    for (const n of nodes || []) {
      if (n.name === name) return n;
      const r = find(n.subs, name);
      if (r) return r;
    }
    return null;
  };
  const g = s.group && menu.find((x) => x.group === s.group);
  const groupNames = g ? new Set([g.group, ...(g.subs || []).flatMap(names)]) : null; // nhóm chưa có danh mục con: sản phẩm gắn thẳng tên nhóm
  const c = s.cat && menu.map((x) => find(x.subs, s.cat)).find(Boolean);
  const catNames = s.cat ? new Set(c ? names(c) : [s.cat]) : null;
  const price = (p) => Number(p.retailPrice) || 0;
  const list = (p) => Math.max(Number(p.web?.compareAtPrice) || autoComparePrice(price(p), p.variantGroupId || p.id), price(p));
  const r = units.map((u) => u.p).filter((p) => {
    const cats = (p.web?.categories || []).length ? p.web.categories : [p.category].filter(Boolean);
    if (groupNames && !cats.some((x) => groupNames.has(x))) return false;
    if (catNames && !cats.some((x) => catNames.has(x))) return false;
    if (s.brand && (p.brand || "") !== s.brand) return false;
    if (s.onSale && !(list(p) > price(p))) return false;
    if (s.pmin != null && price(p) < s.pmin) return false;
    if (s.pmax != null && price(p) > s.pmax) return false;
    return true;
  });
  const cmp = {
    discount: (a, b) => (list(b) - price(b)) / (list(b) || 1) - (list(a) - price(a)) / (list(a) || 1),
    priceAsc: (a, b) => price(a) - price(b),
    priceDesc: (a, b) => price(b) - price(a),
    name: (a, b) => String(a.name).localeCompare(String(b.name), "vi"),
  }[s.sort];
  return cmp ? [...r].sort(cmp) : r;
}

/** Khối sản phẩm: mỗi khối là một tab ở mục sản phẩm trang chủ, sửa và xem kết quả ngay. */
export function HomeTabsEditor({ sections, products, menu, mut, reset, displayImage, askConfirm, collections }) {
  const [sel, setSel] = useState(0);
  const [manual, setManual] = useState(false);
  const [more, setMore] = useState(false);
  const units = useMemo(() => {
    const map = new Map();
    (products || []).filter((p) => p.web?.published).forEach((p) => {
      const k = p.variantGroupId || p.id;
      const cur = map.get(k);
      const sku = String(p.sku || "").toLowerCase();
      if (!cur) map.set(k, { p, skus: [sku] });
      else { cur.skus.push(sku); if (p.web?.isDefaultVariant) cur.p = p; }
    });
    return [...map.values()];
  }, [products]);
  const pickList = useMemo(() => units.map((u) => u.p), [units]);
  const brands = useMemo(() => [...new Set(pickList.map((p) => p.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi")), [pickList]);

  const i = Math.min(sel, Math.max(0, sections.length - 1));
  const s = sections[i];
  const set = (patch) => mut((arr) => { arr[i] = { ...arr[i], ...patch }; return arr; });
  const go = (k) => { setSel(k); setManual(false); setMore(false); };
  const addTab = () => {
    mut((arr) => [...arr, { title: "Tab mới", group: "", cat: "", brand: "", onSale: false, pmin: null, pmax: null, skus: [], sort: "discount", limit: 12, rows: 1, layout: "carousel", seeAllText: "Xem tất cả", seeAllHref: "", enabled: true }]);
    go(sections.length);
  };
  const del = async () => {
    if (!await askConfirm(`Xoá tab "${s.title || "chưa đặt tên"}"?`)) return;
    mut((arr) => arr.filter((_, j) => j !== i));
    go(Math.max(0, i - 1));
  };
  const move = (d) => {
    const j = i + d;
    if (j < 0 || j >= sections.length) return;
    mut((arr) => { [arr[i], arr[j]] = [arr[j], arr[i]]; return arr; });
    setSel(j);
  };
  const hand = !!s && (manual || (s.skus || []).length > 0);
  const found = s && !(hand && !(s.skus || []).length) ? tabProducts(s, units, menu) : [];
  const lim = Number(s?.limit) > 0 ? Math.min(24, Number(s.limit)) : 12;
  const shown = found.slice(0, lim);
  const subs = (() => {
    const flat = (nodes, d = 0) => (nodes || []).flatMap((n) => [{ name: n.name, d }, ...flat(n.subs, d + 1)]);
    const g = s?.group && menu.find((x) => x.group === s.group);
    return g ? flat(g.subs) : menu.flatMap((x) => flat(x.subs));
  })();
  const cols = (Array.isArray(collections) ? collections : []).filter((c) => c && c.name);
  // Số sản phẩm từng tab sẽ có ngoài web; 0 thì web tự ẩn tab đó.
  const tabCounts = useMemo(() => sections.map((x) => (((x.skus || []).length || x.cat || x.group || x.brand || x.onSale || x.pmin != null || x.pmax != null) ? tabProducts(x, units, menu).length : units.length)), [sections, units, menu]);
  const pill = (on, off) => ({ background: on ? "#060A2A" : "#fff", color: on ? GOLD : TEXT, border: `1px solid ${on ? "#060A2A" : LINE}`, opacity: off ? 0.5 : 1 });

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold" style={{ color: TEXT }}>Khối sản phẩm trang chủ</h3>
        <p className="text-xs" style={{ color: MUTE }}>Đây là các tab khách thấy ở mục sản phẩm. Bấm một tab để sửa.</p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-xl p-3" style={{ background: PAPER, border: `1px solid ${LINE}` }}>
        <span className="rounded-lg px-3.5 py-2 text-sm font-semibold" style={{ background: "#fff", color: MUTE, border: `1px dashed ${LINE}` }} title="Tab này tự lấy hàng còn nhiều, không cần chỉnh">Nổi bật (tự động)</span>
        {sections.map((x, k) => (
          <button key={k} type="button" onClick={() => go(k)} className="rounded-lg px-3.5 py-2 text-sm font-semibold transition" style={pill(k === i, x.enabled === false)}>
            {x.title || x.group || "Chưa đặt tên"}
            {x.enabled !== false && tabCounts[k] === 0 && <span className="ml-1.5 rounded px-1 text-[11px] font-medium" style={{ background: "#FDE8E8", color: RUST }} title="Tab không có sản phẩm nào nên web khách tự ẩn">trống</span>}
          </button>
        ))}
        <button type="button" onClick={addTab} className="inline-flex items-center gap-1 rounded-lg border border-dashed px-3 py-2 text-sm font-medium" style={{ borderColor: "#9CA3AF", color: INK }}><Plus size={15} /> Thêm tab</button>
      </div>

      {s ? (
        <div className="rounded-xl p-4" style={{ border: `1px solid ${LINE}`, background: "#fff" }}>
          <div className="flex flex-wrap items-center gap-2">
            <input value={s.title || ""} onChange={(e) => set({ title: e.target.value })} placeholder="Tên tab" className="min-w-[180px] flex-1 rounded-md border bg-white px-3 py-2 text-base font-semibold outline-none focus:ring-2 focus:ring-blue-200" style={{ borderColor: LINE }} />
            <label className="mx-1 flex items-center gap-2 text-sm" style={{ color: TEXT }}><Toggle on={s.enabled !== false} onChange={(v) => set({ enabled: v })} label="Hiện tab này" /> {s.enabled !== false ? "Đang hiện" : "Đang ẩn"}</label>
            <button type="button" onClick={() => move(-1)} disabled={i === 0} className={iconBtn} style={{ borderColor: LINE, color: TEXT }} title="Chuyển sang trái"><ArrowLeft size={16} /></button>
            <button type="button" onClick={() => move(1)} disabled={i === sections.length - 1} className={iconBtn} style={{ borderColor: LINE, color: TEXT }} title="Chuyển sang phải"><ArrowRight size={16} /></button>
            <button type="button" onClick={del} className={iconBtn} style={{ borderColor: LINE, color: RUST }} title="Xoá tab"><Trash2 size={16} /></button>
          </div>

          <div className="mt-4 inline-flex rounded-lg p-1" style={{ background: PAPER }}>
            {[[false, "Tự lấy theo danh mục"], [true, "Tự chọn từng sản phẩm"]].map(([m, l]) => (
              <button key={l} type="button" onClick={() => { setManual(m); if (!m && (s.skus || []).length) set({ skus: [] }); }} className="rounded-md px-3 py-1.5 text-sm font-medium"
                style={{ background: hand === m ? "#fff" : "transparent", color: hand === m ? INK : MUTE, boxShadow: hand === m ? "0 1px 3px rgba(15,23,70,.14)" : "none" }}>{l}</button>
            ))}
          </div>

          {hand ? (
            <div className="mt-3">
              <ProductPicker products={pickList} displayImage={displayImage} onPick={(p) => { if (!(s.skus || []).includes(p.sku)) set({ skus: [...(s.skus || []), p.sku] }); }} placeholder="Tìm sản phẩm để thêm vào tab" />
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block"><Label>Nhóm</Label>
                  <select value={s.group || ""} onChange={(e) => set({ group: e.target.value, cat: "" })} className={field} style={{ borderColor: LINE }}>
                    <option value="">Tất cả nhóm</option>
                    {menu.map((g) => <option key={g.group} value={g.group}>{g.group}</option>)}
                  </select>
                </label>
                <label className="block"><Label>Danh mục</Label>
                  <select value={s.cat || ""} onChange={(e) => { const v = e.target.value; set(cols.some((c) => c.name === v) ? { cat: v, group: "" } : { cat: v }); }} className={field} style={{ borderColor: LINE }}>
                    <option value="">Tất cả danh mục</option>
                    {subs.map((n) => <option key={n.name} value={n.name}>{"  ".repeat(n.d)}{n.name}</option>)}
                    {cols.length > 0 && <optgroup label="Danh mục riêng">{cols.map((c) => <option key={"c:" + c.name} value={c.name}>{c.name}</option>)}</optgroup>}
                  </select>
                </label>
                <label className="block"><Label>Thương hiệu</Label>
                  <select value={s.brand || ""} onChange={(e) => set({ brand: e.target.value })} className={field} style={{ borderColor: LINE }}>
                    <option value="">Tất cả thương hiệu</option>
                    {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </label>
              </div>
              <div>
                <Label>Ưu tiên hiện trước</Label>
                <div className="flex flex-wrap gap-1.5">
                  {HOME_SECTION_SORTS.map((o) => {
                    const on = (s.sort || "discount") === o.id;
                    return <button key={o.id} type="button" onClick={() => set({ sort: o.id })} className="rounded-full px-3 py-1.5 text-[13px] font-medium" style={{ background: on ? "#EEF1FB" : "#fff", color: on ? INK : TEXT, border: `1px solid ${on ? INK : LINE}` }}>{o.label}</button>;
                  })}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm" style={{ color: TEXT }}><Toggle on={!!s.onSale} onChange={(v) => set({ onSale: v })} label="Chỉ hàng đang giảm giá" /> Chỉ hàng đang giảm giá</label>
                <button type="button" onClick={() => setMore((v) => !v)} className="inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: INK }}>Thêm bộ lọc <ChevronDown size={15} style={{ transform: more ? "rotate(180deg)" : "none" }} /></button>
              </div>
              {(more || s.pmin != null || s.pmax != null || s.seeAllHref) && (
                <div className="grid grid-cols-1 gap-3 rounded-lg p-3 sm:grid-cols-3" style={{ background: PAPER }}>
                  <label className="block"><Label>Giá từ</Label><input type="number" min={0} value={s.pmin ?? ""} onChange={(e) => set({ pmin: e.target.value === "" ? null : Number(e.target.value) })} className={field} style={{ borderColor: LINE }} /></label>
                  <label className="block"><Label>Giá đến</Label><input type="number" min={0} value={s.pmax ?? ""} onChange={(e) => set({ pmax: e.target.value === "" ? null : Number(e.target.value) })} className={field} style={{ borderColor: LINE }} /></label>
                  <label className="block"><Label>Link nút Xem tất cả</Label><input value={s.seeAllHref || ""} onChange={(e) => set({ seeAllHref: e.target.value })} placeholder="Để trống là tự tạo" className={field} style={{ borderColor: LINE }} /></label>
                </div>
              )}
            </div>
          )}

          <div className="mt-5 flex items-baseline justify-between gap-2">
            <div className="text-sm font-semibold" style={{ color: TEXT }}>Khách sẽ thấy</div>
            <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: MUTE }}>
              <span>Hiện tối đa</span>
              {[6, 8, 12, 16, 20, 24].map((n) => <button key={n} type="button" onClick={() => set({ limit: n })} className="rounded-md px-2 py-0.5 font-semibold" style={{ background: lim === n ? "#EEF1FB" : "#fff", color: lim === n ? INK : TEXT, border: `1px solid ${lim === n ? INK : LINE}` }}>{n}</button>)}
              <span>· {found.length > lim ? `${lim} trong ${found.length} sản phẩm` : `${found.length} sản phẩm`}</span>
            </div>
          </div>
          {shown.length === 0
            ? <p className="mt-2 rounded-lg p-6 text-center text-sm" style={{ background: PAPER, color: MUTE }}>{hand ? "Chưa chọn sản phẩm nào. Tìm ở ô phía trên để thêm." : "Không có sản phẩm khớp. Tab trống sẽ tự ẩn ngoài web."}</p>
            : (
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
                {shown.map((p) => (
                  <div key={p.id} className="relative overflow-hidden rounded-lg bg-white p-1.5" style={{ border: `1px solid ${LINE}` }}>
                    <div className="grid aspect-square place-items-center overflow-hidden rounded-md">{displayImage(p) ? <img src={displayImage(p)} alt="" loading="lazy" className="h-full w-full object-contain" /> : <ImageOff size={16} style={{ color: "#9CA3AF" }} />}</div>
                    <div className="mt-1 truncate text-[11px]" style={{ color: TEXT }} title={p.name}>{p.name}</div>
                    <div className="text-[11px] font-semibold" style={{ color: INK }}>{money(p.retailPrice)}</div>
                    {hand && <button type="button" onClick={() => set({ skus: (s.skus || []).filter((k) => String(k).toLowerCase() !== String(p.sku).toLowerCase()) })} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-white" style={{ border: `1px solid ${LINE}`, color: RUST }} title="Bỏ khỏi tab"><X size={13} /></button>}
                  </div>
                ))}
              </div>
            )}
        </div>
      ) : (
        <p className="rounded-lg p-6 text-center text-sm" style={{ background: PAPER, color: MUTE }}>Chưa có tab nào. Bấm “Thêm tab”.</p>
      )}

      <button type="button" onClick={async () => { if (await askConfirm("Khôi phục các tab về mặc định? Các tab bạn đã sửa sẽ mất.")) { reset(); go(0); } }} className="inline-flex items-center gap-1 text-xs underline" style={{ color: RUST }}><RotateCcw size={12} /> Khôi phục mặc định</button>
    </div>
  );
}
