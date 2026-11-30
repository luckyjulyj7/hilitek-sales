// Quản lý → Website → Khuyến mãi: Flash Sale, Mã giảm giá, Điểm tích luỹ.
// Dữ liệu giữ nguyên như cũ: webConfig.FLASH_SALE, webConfig.COUPONS, webConfig.LOYALTY;
// sản phẩm Flash Sale chọn tay = sản phẩm có danh mục web "Flash Sale" (FLASH_SALE_CATEGORY).
import React, { useEffect, useMemo, useState } from "react";
import { Zap, Clock, Plus, Trash2, Copy, Check, Shuffle, Ticket, Gift, X, Search, AlertTriangle } from "lucide-react";
import { ProductPicker } from "../HomePanels.jsx";
import { HOME_SECTION_SORTS, HOME_SECTION_LAYOUTS } from "../storefront/config.js";
import { DEFAULT_LOYALTY } from "../lib/loyalty.js";

const INK = "#1E2A8A", TEXT = "#111827", MUTE = "#6B7280", LINE = "#E5E7EB", PAPER = "#F6F7FB", RUST = "#C62828", GOLD = "#F7C600", RED = "#E53935", GREEN = "#15803D";
const field = "w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";
const vnd = (n) => (Number(n) || 0).toLocaleString("vi-VN") + "đ";
const pad = (n) => String(n).padStart(2, "0");
const toLocal = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const money = (v) => Number(String(v).replace(/\D/g, "")) || 0;

function Toggle({ on, onChange, label, onDark }) {
  return (
    <button type="button" role="switch" aria-checked={!!on} aria-label={label} onClick={() => onChange(!on)}
      className="relative inline-block shrink-0 rounded-full transition-colors" style={{ width: 44, height: 24, background: on ? (onDark ? GOLD : INK) : onDark ? "rgba(255,255,255,.3)" : "#D1D5DB" }}>
      <span className="absolute rounded-full bg-white shadow transition-all" style={{ width: 20, height: 20, top: 2, left: on ? 22 : 2 }} />
    </button>
  );
}
function Card({ title, sub, right, children }) {
  return (
    <div className="rounded-xl p-4" style={{ border: `1px solid ${LINE}`, background: "#fff" }}>
      {(title || right) && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div><div className="text-sm font-semibold" style={{ color: TEXT }}>{title}</div>{sub && <div className="text-xs" style={{ color: MUTE }}>{sub}</div>}</div>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}
function L({ children, hint }) {
  return <span className="mb-1 block"><span className="block text-xs font-semibold" style={{ color: INK }}>{children}</span>{hint && <span className="block text-[11px]" style={{ color: MUTE }}>{hint}</span>}</span>;
}
const chip = (on) => ({ border: `1px solid ${on ? INK : LINE}`, background: on ? "#EEF1FF" : "#fff", color: on ? INK : TEXT, boxShadow: on ? `inset 0 0 0 1px ${INK}` : "none" });
function MoneyBox({ value, onChange, suffix = "đ", w = "100%" }) {
  return (
    <span className="relative block" style={{ width: w }}>
      <input inputMode="numeric" className={field + " pr-8 tabular-nums"} style={{ borderColor: LINE }} value={value ? Number(value).toLocaleString("vi-VN") : ""} onChange={(e) => onChange(money(e.target.value))} placeholder="0" />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: MUTE }}>{suffix}</span>
    </span>
  );
}

/* ====================== FLASH SALE ====================== */
export function FlashSaleEditor({ webConfig, setWebConfig, products, setProducts, flashCat, displayImage }) {
  const FS = webConfig.FLASH_SALE || {};
  const set = (k, v) => setWebConfig((x) => ({ ...x, FLASH_SALE: { ...(x.FLASH_SALE || {}), [k]: v } }));
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t); }, []);
  const on = FS.enabled !== false;
  const end = FS.endsAt ? new Date(FS.endsAt).getTime() : NaN;
  const left = Number.isFinite(end) ? end - now : NaN;
  const status = !on ? ["Đang tắt", "#6B7280", "#F3F4F6"] : Number.isFinite(left) && left <= 0 ? ["Đã hết giờ", RUST, "#FDECEC"] : ["Đang chạy", GREEN, "#DCFCE7"];
  const fmtLeft = (ms) => { const m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60); return d ? `${d} ngày ${h} giờ` : h ? `${h} giờ ${m % 60} phút` : `${m % 60} phút`; };

  const web = useMemo(() => (products || []).filter((p) => p.web?.published), [products]);
  const picked = web.filter((p) => (p.web?.categories || []).includes(flashCat));
  const setPick = (p, yes) => setProducts((prev) => prev.map((x) => {
    const same = x.id === p.id || (p.variantGroupId && x.variantGroupId === p.variantGroupId);
    if (!same) return x;
    const cats = x.web?.categories || [];
    return { ...x, web: { ...(x.web || {}), categories: yes ? [...new Set([...cats, flashCat])] : cats.filter((c) => c !== flashCat) } };
  }));
  const pct = (p) => { const cmp = Number(p.web?.compareAtPrice) || 0, pr = Number(p.retailPrice) || 0; return cmp > pr && pr > 0 ? Math.round((1 - pr / cmp) * 100) : 0; };
  const quick = [["+6 giờ", () => new Date(Date.now() + 6 * 36e5)], ["Hết hôm nay", () => { const d = new Date(); d.setHours(23, 59, 0, 0); return d; }], ["+1 ngày", () => new Date(Date.now() + 864e5)], ["+3 ngày", () => new Date(Date.now() + 3 * 864e5)], ["+7 ngày", () => new Date(Date.now() + 7 * 864e5)], ["Hết Chủ nhật", () => { const d = new Date(); d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); d.setHours(23, 59, 0, 0); return d; }]];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-xl p-4" style={{ background: "linear-gradient(120deg,#1E2A8A,#2B3BB0)", color: "#fff" }}>
        <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: GOLD, color: "#0B1140" }}><Zap size={24} /></span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><b className="text-lg">{FS.title || "Flash Sale"}</b><span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: status[2], color: status[1] }}>{status[0]}</span></div>
          <div className="mt-0.5 flex items-center gap-1.5 text-sm text-white/80"><Clock size={14} /> {!FS.endsAt ? "Chưa đặt giờ kết thúc, web tự đếm 2 ngày" : left > 0 ? `Còn ${fmtLeft(left)} · kết thúc ${new Date(end).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })}` : "Đã hết giờ, khách không còn thấy đếm ngược"}</div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold"><Toggle onDark on={on} onChange={(v) => set("enabled", v)} label="Bật Flash Sale" /> {on ? "Đang bật" : "Đang tắt"}</label>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card title="Thời gian" sub="Đặt giờ kết thúc để web hiện đếm ngược. Hết giờ thì đặt lại cho đợt mới.">
          <L>Kết thúc lúc</L>
          <input type="datetime-local" className={field} style={{ borderColor: LINE }} value={FS.endsAt || ""} onChange={(e) => set("endsAt", e.target.value)} />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {quick.map(([l, f]) => <button key={l} type="button" onClick={() => set("endsAt", toLocal(f()))} className="rounded-md px-2.5 py-1.5 text-xs font-semibold" style={chip(false)}>{l}</button>)}
            {FS.endsAt && <button type="button" onClick={() => set("endsAt", "")} className="rounded-md px-2.5 py-1.5 text-xs underline" style={{ color: RUST }}>Bỏ giờ</button>}
          </div>
        </Card>
        <Card title="Hiển thị trên trang chủ">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label><L>Tiêu đề</L><input className={field} style={{ borderColor: LINE }} value={FS.title || ""} onChange={(e) => set("title", e.target.value)} placeholder="Flash Sale" /></label>
            <label><L>Số sản phẩm tối đa</L><input type="number" min={2} max={40} className={field} style={{ borderColor: LINE }} value={FS.limit ?? 12} onChange={(e) => set("limit", Math.max(2, Math.min(40, Number(e.target.value) || 12)))} /></label>
          </div>
          <div className="mt-3"><L>Kiểu hiện</L><div className="flex flex-wrap gap-1.5">{HOME_SECTION_LAYOUTS.map((o) => <button key={o.id} type="button" onClick={() => set("layout", o.id)} className="rounded-md px-2.5 py-1.5 text-xs font-semibold" style={chip((FS.layout || "carousel") === o.id)}>{o.label}</button>)}</div></div>
          <div className="mt-3"><L>Sắp xếp</L><div className="flex flex-wrap gap-1.5">{HOME_SECTION_SORTS.map((o) => <button key={o.id} type="button" onClick={() => set("sort", o.id)} className="rounded-md px-2.5 py-1.5 text-xs font-semibold" style={chip((FS.sort || "discount") === o.id)}>{o.label}</button>)}</div></div>
        </Card>
      </div>

      <Card title={`Sản phẩm chọn tay (${picked.length})`} sub="Luôn đứng đầu khối Flash Sale. Thêm ngay tại đây, không cần mở từng sản phẩm."
        right={<label className="flex items-center gap-2 text-xs" style={{ color: TEXT }}><Toggle on={FS.autoFill !== false} onChange={(v) => set("autoFill", v)} label="Tự bù" /> Tự bù hàng giảm giá nhiều cho đủ
          <input type="number" min={2} max={40} disabled={FS.autoFill === false} value={FS.minCount ?? 10} onChange={(e) => set("minCount", Math.max(2, Math.min(40, Number(e.target.value) || 10)))} className="w-14 rounded-md border px-2 py-1 text-xs disabled:opacity-40" style={{ borderColor: LINE }} /> món</label>}>
        <ProductPicker products={web.filter((p) => !(p.web?.categories || []).includes(flashCat))} displayImage={displayImage} onPick={(p) => setPick(p, true)} placeholder="Tìm sản phẩm để đưa vào Flash Sale" />
        {picked.length === 0 ? (
          <p className="mt-3 rounded-lg p-4 text-center text-sm" style={{ background: PAPER, color: MUTE }}>Chưa chọn tay sản phẩm nào.{FS.autoFill !== false ? " Web đang tự bù hàng giảm giá nhiều nhất." : ""}</p>
        ) : (
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {picked.map((p) => {
              const d = pct(p);
              return (
                <li key={p.id} className="flex items-center gap-2.5 rounded-lg p-2" style={{ border: `1px solid ${LINE}` }}>
                  {displayImage(p) ? <img src={displayImage(p)} alt="" className="h-12 w-12 shrink-0 rounded-md object-contain" style={{ background: PAPER }} /> : <span className="h-12 w-12 shrink-0 rounded-md" style={{ background: PAPER }} />}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold" style={{ color: TEXT }} title={p.name}>{p.name}</span>
                    <span className="flex items-center gap-1.5 text-xs"><b style={{ color: RED }}>{vnd(p.retailPrice)}</b>{d > 0 ? <span className="rounded px-1 font-bold text-white" style={{ background: RED }}>-{d}%</span> : <span className="inline-flex items-center gap-0.5" style={{ color: "#B45309" }} title="Chưa có giá so sánh nên không hiện giảm giá"><AlertTriangle size={11} /> chưa giảm</span>}</span>
                  </span>
                  <button type="button" onClick={() => setPick(p, false)} title="Bỏ khỏi Flash Sale" className="grid h-7 w-7 shrink-0 place-items-center rounded-md border" style={{ borderColor: LINE, color: RUST }}><X size={14} /></button>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}

/* ====================== MÃ GIẢM GIÁ ====================== */
const today = () => new Date().toISOString().slice(0, 10);
function couponState(c) {
  if (c.enabled === false) return ["Đang tắt", "#6B7280", "#F3F4F6"];
  if (!String(c.code || "").trim() || !(Number(c.value) > 0)) return ["Chưa đủ thông tin", "#B45309", "#FEF3C7"];
  if (c.until && c.until < today()) return ["Hết hạn", RUST, "#FDECEC"];
  return ["Đang dùng", GREEN, "#DCFCE7"];
}
const randCode = () => "HILI" + Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");

export function CouponsEditor({ webConfig, setWebConfig, orders }) {
  const list = Array.isArray(webConfig.COUPONS) ? webConfig.COUPONS : [];
  const mut = (fn) => setWebConfig((x) => ({ ...x, COUPONS: fn((Array.isArray(x.COUPONS) ? x.COUPONS : []).map((c) => ({ ...c }))) }));
  const setAt = (i, patch) => mut((a) => { a[i] = { ...a[i], ...patch }; return a; });
  const [open, setOpen] = useState(-1);
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState("");
  // Mã mới để TẮT: sửa xong mới bật, tránh vô tình cho khách giảm giá.
  const add = () => { mut((a) => [{ code: randCode(), kind: "percent", value: 10, enabled: false, minSubtotal: 0, until: "", note: "" }, ...a]); setOpen(0); };
  const dup = (i) => { mut((a) => { const n = [...a]; n.splice(i + 1, 0, { ...a[i], code: randCode(), enabled: false }); return n; }); setOpen(i + 1); };
  const del = (i) => { if (window.confirm(`Xoá mã ${list[i].code || "này"}?`)) { mut((a) => a.filter((_, j) => j !== i)); setOpen(-1); } };
  const used = (code) => (orders || []).filter((o) => o.couponNote && String(o.couponNote).startsWith(`Mã giảm giá: ${String(code).toUpperCase()} `)).length;
  const dupCodes = new Set(list.map((c) => String(c.code || "").toUpperCase()).filter((c, i, a) => c && a.indexOf(c) !== i));
  const shown = list.map((c, i) => [c, i]).filter(([c]) => filter === "all" || couponState(c)[0] === filter);
  const counts = (s) => list.filter((c) => couponState(c)[0] === s).length;
  const copy = (code) => { navigator.clipboard?.writeText(code); setCopied(code); setTimeout(() => setCopied(""), 1500); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl text-xs leading-relaxed" style={{ color: MUTE }}>
          Khách nhập mã ở <b>giỏ hàng</b>, đơn về mục Bán hàng có sẵn chiết khấu và ghi tên mã. Danh sách mã nằm trong cấu hình công khai của web, chỉ dùng cho mã phát cho khách, không đặt mã bí mật.
        </div>
        <button type="button" onClick={add} className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white" style={{ background: INK }}><Plus size={15} /> Tạo mã mới</button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[["all", `Tất cả (${list.length})`], ["Đang dùng", `Đang dùng (${counts("Đang dùng")})`], ["Hết hạn", `Hết hạn (${counts("Hết hạn")})`], ["Đang tắt", `Đang tắt (${counts("Đang tắt")})`]].map(([k, l]) => (
          <button key={k} type="button" onClick={() => setFilter(k)} className="rounded-full px-3 py-1.5 text-xs font-semibold" style={chip(filter === k)}>{l}</button>
        ))}
      </div>
      {list.length === 0 && <div className="rounded-xl p-8 text-center" style={{ background: PAPER }}><Ticket size={28} className="mx-auto mb-2" style={{ color: "#9CA3AF" }} /><p className="text-sm" style={{ color: MUTE }}>Chưa có mã giảm giá. Bấm “Tạo mã mới”.</p></div>}
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        {shown.map(([c, i]) => {
          const [st, stc, stb] = couponState(c);
          const pctK = c.kind !== "amount";
          const isOpen = open === i;
          const n = used(c.code);
          return (
            <div key={i} className="overflow-hidden rounded-xl" style={{ border: `1px solid ${isOpen ? INK : LINE}`, background: "#fff", opacity: c.enabled === false ? 0.75 : 1 }}>
              <div className="flex">
                <div className="relative grid w-28 shrink-0 place-items-center px-2 py-3 text-center" style={{ background: c.enabled === false ? "#9CA3AF" : "linear-gradient(160deg,#1E2A8A,#2B3BB0)", color: "#fff" }}>
                  <span><span className="block text-[22px] font-extrabold leading-none" style={{ color: GOLD }}>{pctK ? `-${Number(c.value) || 0}%` : `-${(Number(c.value) || 0) >= 1000 ? Math.round(Number(c.value) / 1000) + "K" : Number(c.value) || 0}`}</span><span className="mt-1 block text-[10px] uppercase tracking-wider text-white/70">{pctK ? "giảm theo %" : "giảm tiền"}</span></span>
                  <span className="absolute -right-2 top-0 h-full w-4" style={{ background: "radial-gradient(circle at 8px 8px,#fff 4px,transparent 4.5px) 0 0/16px 16px repeat-y" }} />
                </div>
                <div className="min-w-0 flex-1 p-3 pl-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => copy(c.code)} title="Chép mã" className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[15px] font-bold tracking-wide" style={{ background: PAPER, color: TEXT, border: dupCodes.has(String(c.code).toUpperCase()) ? `1px solid ${RUST}` : "1px solid transparent" }}>{c.code || "CHƯA CÓ MÃ"} {copied === c.code ? <Check size={13} style={{ color: GREEN }} /> : <Copy size={13} style={{ color: MUTE }} />}</button>
                    <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: stb, color: stc }}>{st}</span>
                    {dupCodes.has(String(c.code).toUpperCase()) && <span className="text-[11px] font-semibold" style={{ color: RUST }}>Trùng mã</span>}
                  </div>
                  <div className="mt-1.5 text-xs" style={{ color: MUTE }}>
                    {Number(c.minSubtotal) > 0 ? `Đơn từ ${vnd(c.minSubtotal)}` : "Mọi đơn"} · {c.until ? `HSD ${c.until.split("-").reverse().join("/")}` : "Không hết hạn"} · Đã dùng <b style={{ color: TEXT }}>{n}</b> lần
                    {c.note && <span className="block truncate italic" title={c.note}>{c.note}</span>}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} className="rounded-md px-2.5 py-1 text-xs font-semibold" style={chip(isOpen)}>{isOpen ? "Đóng" : "Sửa"}</button>
                    <label className="ml-1 flex items-center gap-1.5 text-xs" style={{ color: TEXT }}><Toggle on={c.enabled !== false} onChange={(v) => setAt(i, { enabled: v })} label="Bật mã" /> Bật</label>
                    <span className="ml-auto flex gap-1">
                      <button type="button" onClick={() => dup(i)} title="Nhân bản" className="grid h-7 w-7 place-items-center rounded-md border" style={{ borderColor: LINE }}><Copy size={13} /></button>
                      <button type="button" onClick={() => del(i)} title="Xoá" className="grid h-7 w-7 place-items-center rounded-md border" style={{ borderColor: LINE, color: RUST }}><Trash2 size={13} /></button>
                    </span>
                  </div>
                </div>
              </div>
              {isOpen && (
                <div className="grid grid-cols-1 gap-3 border-t p-3 sm:grid-cols-2" style={{ borderColor: LINE, background: "#FBFCFE" }}>
                  <label className="sm:col-span-2"><L hint="Chữ in hoa, không dấu cách. Khách gõ đúng mã này.">Mã</L>
                    <span className="flex gap-2"><input className={field + " font-mono font-bold"} style={{ borderColor: LINE }} value={c.code || ""} onChange={(e) => setAt(i, { code: e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, "") })} placeholder="HILIVUICUNGASUS" maxLength={24} />
                      <button type="button" onClick={() => setAt(i, { code: randCode() })} className="inline-flex shrink-0 items-center gap-1 rounded-md border px-3 text-xs font-semibold" style={{ borderColor: LINE, color: INK }}><Shuffle size={13} /> Ngẫu nhiên</button></span>
                  </label>
                  <div><L>Kiểu giảm</L>
                    <div className="flex gap-1.5">{[["percent", "Giảm theo %"], ["amount", "Giảm số tiền"]].map(([k, l]) => <button key={k} type="button" onClick={() => setAt(i, { kind: k })} className="flex-1 rounded-md px-2.5 py-2 text-xs font-semibold" style={chip((c.kind || "percent") === k)}>{l}</button>)}</div>
                  </div>
                  <div><L>{pctK ? "Giảm bao nhiêu %" : "Giảm bao nhiêu tiền"}</L>
                    {pctK ? <MoneyBox value={Math.min(100, Number(c.value) || 0)} onChange={(v) => setAt(i, { value: Math.min(100, v) })} suffix="%" /> : <MoneyBox value={c.value} onChange={(v) => setAt(i, { value: v })} />}
                    {pctK && <div className="mt-1 flex gap-1">{[5, 10, 15, 20].map((v) => <button key={v} type="button" onClick={() => setAt(i, { value: v })} className="rounded px-2 py-0.5 text-[11px]" style={chip(Number(c.value) === v)}>{v}%</button>)}</div>}
                  </div>
                  <div><L hint="Để 0 là đơn nào cũng dùng được">Đơn tối thiểu</L><MoneyBox value={c.minSubtotal} onChange={(v) => setAt(i, { minSubtotal: v })} /></div>
                  <div><L hint="Hết ngày này mã ngừng dùng">Hạn dùng</L>
                    <input type="date" className={field} style={{ borderColor: LINE }} value={c.until || ""} onChange={(e) => setAt(i, { until: e.target.value })} />
                    <div className="mt-1 flex flex-wrap gap-1">{[["7 ngày", 7], ["30 ngày", 30], ["Cuối tháng", -1]].map(([l, d]) => <button key={l} type="button" onClick={() => { const x = new Date(); if (d < 0) { x.setMonth(x.getMonth() + 1, 0); } else x.setDate(x.getDate() + d); setAt(i, { until: x.toISOString().slice(0, 10) }); }} className="rounded px-2 py-0.5 text-[11px]" style={chip(false)}>{l}</button>)}{c.until && <button type="button" onClick={() => setAt(i, { until: "" })} className="px-1 text-[11px] underline" style={{ color: RUST }}>Không hạn</button>}</div>
                  </div>
                  <label className="sm:col-span-2"><L>Ghi chú nội bộ</L><input className={field} style={{ borderColor: LINE }} value={c.note || ""} onChange={(e) => setAt(i, { note: e.target.value })} placeholder="VD: chương trình ASUS tháng 12" /></label>
                  <div className="sm:col-span-2 rounded-lg p-2.5 text-xs" style={{ background: "#EEF1FF", color: INK }}>
                    Ví dụ: đơn {vnd(Math.max(1000000, Number(c.minSubtotal) || 0))} nhập <b className="font-mono">{c.code || "MÃ"}</b> → giảm <b>{pctK ? vnd(Math.round((Math.max(1000000, Number(c.minSubtotal) || 0) * Math.min(100, Number(c.value) || 0)) / 100)) : vnd(Math.min(Number(c.value) || 0, Math.max(1000000, Number(c.minSubtotal) || 0)))}</b>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ====================== ĐIỂM TÍCH LUỸ ====================== */
export function LoyaltyEditor({ webConfig, setWebConfig }) {
  const LOY = { ...DEFAULT_LOYALTY, ...(webConfig.LOYALTY || {}) };
  const set = (k, v) => setWebConfig((x) => ({ ...x, LOYALTY: { ...DEFAULT_LOYALTY, ...(x.LOYALTY || {}), [k]: v } }));
  const [sample, setSample] = useState(2500000);
  const rate = Number(LOY.rateVnd) || 0;
  const pts = rate > 0 && sample >= (Number(LOY.minOrderValue) || 0) ? Math.floor(sample / rate) : 0;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-xl p-4" style={{ background: "linear-gradient(120deg,#1E2A8A,#2B3BB0)", color: "#fff" }}>
        <span className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: GOLD, color: "#0B1140" }}><Gift size={24} /></span>
        <div className="min-w-0 flex-1">
          <b className="text-lg">Điểm tích luỹ khách hàng</b>
          <div className="text-sm text-white/80">Cộng theo số điện thoại, tính tự động từ đơn “Hoàn thành”. Đơn đang xử lý hoặc đã huỷ không tính.</div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold"><Toggle onDark on={!!LOY.enabled} onChange={(v) => set("enabled", v)} label="Bật tích điểm" /> {LOY.enabled ? "Đang bật" : "Đang tắt"}</label>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2" style={{ opacity: LOY.enabled ? 1 : 0.6 }}>
        <Card title="Cách tính điểm">
          <label className="block"><L hint="Tính trên tiền hàng sau chiết khấu, không gồm phí ship">Chi bao nhiêu được 1 điểm</L><MoneyBox value={LOY.rateVnd} onChange={(v) => set("rateVnd", v)} /></label>
          <div className="mt-1 flex flex-wrap gap-1">{[1000, 5000, 10000, 50000, 100000].map((v) => <button key={v} type="button" onClick={() => set("rateVnd", v)} className="rounded px-2 py-0.5 text-[11px]" style={chip(rate === v)}>{vnd(v)}</button>)}</div>
          <label className="mt-3 block"><L hint="Đơn nhỏ hơn mức này không được tích điểm, để 0 là đơn nào cũng tích">Giá trị đơn tối thiểu</L><MoneyBox value={LOY.minOrderValue} onChange={(v) => set("minOrderValue", v)} /></label>
        </Card>
        <Card title="Thử tính điểm" sub="Gõ giá trị một đơn để xem khách được bao nhiêu điểm">
          <MoneyBox value={sample} onChange={setSample} />
          <div className="mt-3 flex items-center gap-3 rounded-xl p-4" style={{ background: "#FFF8DB" }}>
            <span className="grid h-14 w-14 place-items-center rounded-full text-lg font-extrabold" style={{ background: GOLD, color: "#0B1140" }}>{pts.toLocaleString("vi-VN")}</span>
            <span className="text-sm" style={{ color: "#6B5200" }}>{!LOY.enabled ? "Tích điểm đang tắt." : pts > 0 ? <>Đơn <b>{vnd(sample)}</b> hoàn thành → khách được <b>{pts.toLocaleString("vi-VN")} điểm</b>.</> : sample < (Number(LOY.minOrderValue) || 0) ? <>Đơn dưới mức tối thiểu {vnd(LOY.minOrderValue)}, không được tích điểm.</> : "Chưa đặt tỷ lệ tích điểm."}</span>
          </div>
          <p className="mt-3 text-xs" style={{ color: MUTE }}>Khách xem điểm ở trang “Điểm tích luỹ” trên web (tra theo số điện thoại). Điều chỉnh tay điểm từng khách trong mục Khách hàng.</p>
        </Card>
      </div>
    </div>
  );
}
