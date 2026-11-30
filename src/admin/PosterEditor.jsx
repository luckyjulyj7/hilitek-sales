// Quản lý → Website → Trang chủ → Banner trang chủ: sơ đồ vị trí, xem trước đúng tỉ lệ, tải ảnh / kéo thả, chọn link.
// Dữ liệu: webConfig.HOME_POSTERS.hero.slides (banner chính tự chạy), HOME_POSTERS.strip (2 khối bên phải — web hiện 2 khối cuối),
// webConfig.PRODUCT_SIDEBAR.banner (banner dọc trang sản phẩm).
import React, { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, ImagePlus, Link2, Plus, Trash2, Upload } from "lucide-react";
import { uploadProductImage } from "../lib/mediaUpload.js";

const INK = "#1E2A8A", TEXT = "#111827", MUTE = "#6B7280", LINE = "#E5E7EB", PAPER = "#F6F7FB", RUST = "#C62828", GOLD = "#F7C600";
const field = "w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";

/** Chọn link: danh sách danh mục, trang nội dung, hoặc nhập link khác. */
function LinkPick({ value, onChange, options }) {
  const known = options.some(([v]) => v === (value || ""));
  const [custom, setCustom] = useState(!!value && !known);
  const ext = /^https?:\/\//i.test(value || "");
  return (
    <div>
      <span className="mb-1 flex items-center gap-1 text-xs font-semibold" style={{ color: INK }}><Link2 size={12} /> Khách bấm vào đi tới</span>
      <select className={field} style={{ borderColor: LINE }} value={custom ? "__" : value || ""} onChange={(e) => { if (e.target.value === "__") setCustom(true); else { setCustom(false); onChange(e.target.value); } }}>
        <option value="">Không gắn link</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        <option value="__">Nhập link khác…</option>
      </select>
      {custom && <input className={field + " mt-1.5"} style={{ borderColor: LINE }} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder="https://… hoặc /danh-muc?…" />}
      {ext && <span className="mt-1 flex items-center gap-1 text-[11px]" style={{ color: MUTE }}><ExternalLink size={11} /> Link ngoài, web mở ở tab mới</span>}
    </div>
  );
}

/** Một khung banner: xem trước đúng tỉ lệ, bấm hoặc kéo thả ảnh để tải lên. */
function Slot({ title, hint, ratio, item, onSet, options, notify, actions, active, refEl }) {
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const [paste, setPaste] = useState(false);
  const input = useRef(null);
  const up = async (file) => {
    if (!file) return;
    if (!/^image\//.test(file.type)) { notify?.("Chỉ nhận file ảnh (JPG, PNG, WebP)."); return; }
    setBusy(true);
    try { onSet("image", (await uploadProductImage(file)).url); } catch (e) { notify?.(`Chưa tải được ảnh: ${e.message || e}`); } finally { setBusy(false); }
  };
  return (
    <div ref={refEl} className="rounded-xl p-3 transition" style={{ border: `1px solid ${active ? INK : LINE}`, background: "#fff", boxShadow: active ? `0 0 0 3px ${INK}22` : "none" }}>
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold" style={{ color: TEXT }}>{title}</div>
          <div className="text-[11.5px]" style={{ color: MUTE }}>{hint}</div>
        </div>
        {actions}
      </div>
      <button type="button" onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); up(e.dataTransfer.files?.[0]); }}
        className="group relative block w-full overflow-hidden rounded-lg" style={{ aspectRatio: ratio, background: item?.image ? "#0B1140" : PAPER, border: `2px dashed ${drag ? INK : item?.image ? "transparent" : "#CBD2E3"}` }}>
        {item?.image
          ? <img src={item.image} alt="" className="h-full w-full object-cover" />
          : <span className="absolute inset-0 grid place-items-center text-center text-xs" style={{ color: MUTE }}><span><ImagePlus size={22} className="mx-auto mb-1" style={{ color: "#9CA3AF" }} />Bấm hoặc kéo thả ảnh vào đây</span></span>}
        {item?.image && <span className="absolute inset-0 grid place-items-center bg-black/0 text-sm font-semibold text-white opacity-0 transition group-hover:bg-black/45 group-hover:opacity-100"><span className="inline-flex items-center gap-1.5"><Upload size={15} /> Đổi ảnh</span></span>}
        {busy && <span className="absolute inset-0 grid place-items-center bg-white/80 text-sm font-semibold" style={{ color: INK }}>Đang tải ảnh…</span>}
        {drag && <span className="absolute inset-0 grid place-items-center text-sm font-semibold" style={{ background: "rgba(238,241,255,.9)", color: INK }}>Thả ảnh để tải lên</span>}
      </button>
      <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => { up(e.target.files?.[0]); e.target.value = ""; }} />
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <button type="button" onClick={() => setPaste((v) => !v)} className="underline" style={{ color: INK }}>{paste ? "Ẩn đường dẫn ảnh" : "Dán đường dẫn ảnh"}</button>
        {item?.image && <button type="button" onClick={() => onSet("image", "")} className="underline" style={{ color: RUST }}>Bỏ ảnh</button>}
      </div>
      {paste && <input className={field + " mt-1.5"} style={{ borderColor: LINE }} value={item?.image || ""} onChange={(e) => onSet("image", e.target.value)} placeholder="/posters/… hoặc https://…" />}
      <div className="mt-2.5"><LinkPick value={item?.href} onChange={(v) => onSet("href", v)} options={options} /></div>
    </div>
  );
}

export default function PosterEditor({ webConfig, setWebConfig, menu, landings, notify }) {
  const HP = webConfig.HOME_POSTERS || {};
  const slides = Array.isArray(HP.hero?.slides) ? HP.hero.slides : [];
  const strip = Array.isArray(HP.strip) ? HP.strip : [];
  const stripBase = Math.max(0, strip.length - 2); // web hiện 2 khối cuối
  const side = webConfig.PRODUCT_SIDEBAR?.banner || {};
  const [focus, setFocus] = useState("");
  const refs = useRef({});

  const mutHP = (fn) => setWebConfig((x) => ({ ...x, HOME_POSTERS: fn({ ...(x.HOME_POSTERS || {}) }) }));
  const mutSlides = (fn) => mutHP((hp) => ({ ...hp, hero: { ...(hp.hero || {}), slides: fn(Array.isArray(hp.hero?.slides) ? [...hp.hero.slides] : []) } }));
  const setSlide = (i, k, v) => mutSlides((a) => { a[i] = { ...(a[i] || {}), [k]: v }; return a; });
  const moveSlide = (i, d) => mutSlides((a) => { const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; });
  const delSlide = (i) => { if (window.confirm(`Xoá banner chính số ${i + 1}?`)) mutSlides((a) => a.filter((_, j) => j !== i)); };
  const addSlide = () => { mutSlides((a) => [...a, { image: "", href: "" }]); setFocus("hero-" + slides.length); };
  const setStrip = (n, k, v) => mutHP((hp) => { const a = Array.isArray(hp.strip) ? [...hp.strip] : [{}, {}]; while (a.length < 2) a.push({}); const i = Math.max(0, a.length - 2) + n; a[i] = { ...(a[i] || {}), [k]: v }; return { ...hp, strip: a }; });
  const setSide = (k, v) => setWebConfig((x) => ({ ...x, PRODUCT_SIDEBAR: { ...(x.PRODUCT_SIDEBAR || {}), banner: { ...((x.PRODUCT_SIDEBAR || {}).banner || {}), [k]: v } } }));
  const go = (key) => { setFocus(key); refs.current[key]?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  const options = useMemo(() => {
    const o = [["/danh-muc", "Tất cả sản phẩm"], ["/danh-muc?sort=discount", "Sản phẩm đang giảm giá"]];
    const subs = (nodes, path) => (nodes || []).forEach((n) => { if (n?.name) { o.push([`/danh-muc?cat=${encodeURIComponent(n.name)}`, `   ${path}${n.name}`]); subs(n.subs, path + n.name + " › "); } });
    (menu || []).forEach((g) => { o.push([`/danh-muc?group=${encodeURIComponent(g.group)}`, `Danh mục: ${g.group}`]); subs(g.subs, ""); });
    (landings || []).forEach((l) => l.slug && o.push([`/trang/${l.slug}`, `Trang nội dung: ${l.title || l.slug}`]));
    o.push(["/may-choi-game-cam-tay", "Trang Máy chơi game cầm tay"], ["/tin-tuc", "Trang Tin tức"]);
    return o;
  }, [menu, landings]);

  const mapBox = (key, label, style, filled) => (
    <button type="button" onClick={() => go(key)} className="relative grid place-items-center overflow-hidden rounded-md px-1 text-center text-[11px] font-semibold transition hover:brightness-95"
      style={{ ...style, background: focus === key ? "#EEF1FF" : filled ? "#E7F6EC" : "#fff", border: `1.5px ${filled ? "solid" : "dashed"} ${focus === key ? INK : filled ? "#86C79A" : "#CBD2E3"}`, color: focus === key ? INK : TEXT }}>{label}</button>
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div>
          <h3 className="text-base font-semibold" style={{ color: TEXT }}>Banner trang chủ</h3>
          <p className="mt-0.5 text-xs" style={{ color: MUTE }}>Khối "Chương trình khuyến mãi" ở trang chủ: banner chính bên trái tự chạy khi có từ 2 ảnh, 2 khối nhỏ bên phải. Bấm vào sơ đồ để tới ô cần sửa. Ảnh tự nén sang WebP khi tải lên.</p>
          <div className="mt-2 flex flex-wrap gap-3 text-[11px]" style={{ color: MUTE }}>
            <span className="inline-flex items-center gap-1"><i className="inline-block h-3 w-3 rounded-sm" style={{ background: "#E7F6EC", border: "1.5px solid #86C79A" }} /> Đã có ảnh</span>
            <span className="inline-flex items-center gap-1"><i className="inline-block h-3 w-3 rounded-sm" style={{ background: "#fff", border: "1.5px dashed #CBD2E3" }} /> Chưa có ảnh</span>
          </div>
        </div>
        <div className="rounded-lg p-2" style={{ background: PAPER, border: `1px solid ${LINE}` }}>
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide" style={{ color: MUTE }}>Sơ đồ trên trang chủ</div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "1.55fr 1fr", height: 96 }}>
            {mapBox("hero-0", `Banner chính (${slides.length} ảnh)`, { gridRow: "span 2" }, slides.some((s) => s.image))}
            {mapBox("strip-0", "Khối phải 1", {}, !!strip[stripBase]?.image)}
            {mapBox("strip-1", "Khối phải 2", {}, !!strip[stripBase + 1]?.image)}
          </div>
        </div>
      </div>

      <div className="rounded-xl p-3" style={{ background: PAPER, border: `1px solid ${LINE}` }}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-semibold" style={{ color: TEXT }}>Banner chính <span className="font-normal" style={{ color: MUTE }}>· {slides.length} ảnh, tự chạy khi có từ 2 ảnh</span></div>
            <div className="text-[11.5px]" style={{ color: MUTE }}>Tỉ lệ 2:1, nên dùng ảnh 1600 × 800 px. Thứ tự chạy theo thứ tự bên dưới.</div>
          </div>
          <button type="button" onClick={addSlide} className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white" style={{ background: INK }}><Plus size={15} /> Thêm banner</button>
        </div>
        {slides.length === 0 && <p className="rounded-lg bg-white p-4 text-center text-sm" style={{ color: MUTE }}>Chưa có banner chính. Bấm “Thêm banner”.</p>}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {slides.map((s, i) => (
            <Slot key={i} refEl={(el) => { refs.current["hero-" + i] = el; }} active={focus === "hero-" + i} title={`Banner ${i + 1}`} hint={i === 0 ? "Hiện đầu tiên" : `Chạy thứ ${i + 1}`} ratio="2 / 1" item={s} onSet={(k, v) => setSlide(i, k, v)} options={options} notify={notify}
              actions={(
                <div className="flex shrink-0 items-center gap-1">
                  <button type="button" onClick={() => moveSlide(i, -1)} disabled={i === 0} title="Chạy sớm hơn" className="grid h-7 w-7 place-items-center rounded-md border disabled:opacity-30" style={{ borderColor: LINE }}><ArrowUp size={13} /></button>
                  <button type="button" onClick={() => moveSlide(i, 1)} disabled={i === slides.length - 1} title="Chạy sau" className="grid h-7 w-7 place-items-center rounded-md border disabled:opacity-30" style={{ borderColor: LINE }}><ArrowDown size={13} /></button>
                  <button type="button" onClick={() => delSlide(i)} title="Xoá" className="grid h-7 w-7 place-items-center rounded-md border" style={{ borderColor: LINE, color: RUST }}><Trash2 size={13} /></button>
                </div>
              )} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {[0, 1].map((n) => (
          <Slot key={n} refEl={(el) => { refs.current["strip-" + n] = el; }} active={focus === "strip-" + n} title={`Khối bên phải ${n + 1}`} hint="Hai khối cao bằng nhau · ảnh ngang khoảng 800 × 400 px" ratio="2 / 1" item={strip[stripBase + n]} onSet={(k, v) => setStrip(n, k, v)} options={options} notify={notify} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[260px_minmax(0,1fr)]">
        <Slot refEl={(el) => { refs.current.side = el; }} active={focus === "side"} title="Banner dọc trang sản phẩm" hint="Cột phải trang chi tiết sản phẩm · 300 × 520 px" ratio="300 / 520" item={side} onSet={setSide} options={options} notify={notify} />
        <div className="self-start rounded-xl p-3 text-xs leading-relaxed" style={{ background: "#FFF8DB", color: "#6B5200" }}>
          <b>Mẹo cho ảnh đẹp:</b><br />
          · Chữ quan trọng đặt giữa ảnh, chừa lề 5% mỗi cạnh để điện thoại không cắt mất.<br />
          · Banner chính 1600 × 800, khối phải 800 × 400, banner dọc 600 × 1040 (gấp đôi cho nét).<br />
          · Link ngoài (hãng, sàn) tự mở tab mới; link trong web mở ngay không tải lại trang.
        </div>
      </div>
      <p className="text-xs" style={{ color: MUTE }}>Thay đổi tự lưu. Web khách cập nhật khi tải lại trang.</p>
    </div>
  );
}
