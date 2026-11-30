// Quản lý → Website → Cài đặt → Chat hỏi nhanh: chủ shop tự soạn câu hỏi, câu trả lời của khung chat trên web khách.
// Lưu vào webConfig.CHAT = { greeting, hint, faq: [{ q, a, keys, link, linkText, link2, link2Text, zalo }] }.
import React, { useState } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCcw, Trash2, MessageCircle, ChevronDown } from "lucide-react";
import { DEFAULT_CHAT_FAQ, DEFAULT_CHAT_GREETING } from "../storefront/components/chatFaq.js";

const INK = "#1E2A8A", TEXT = "#111827", MUTE = "#6B7280", LINE = "#E5E7EB", GOLD = "#F7C600", RUST = "#C62828";
const field = "w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";

// Trang có sẵn trên web để gắn nút trong câu trả lời.
const PAGES = [
  ["", "Không gắn nút"],
  ["/chinh-sach-bao-hanh", "Chính sách bảo hành"],
  ["/chinh-sach-doi-tra", "Chính sách đổi trả"],
  ["/chinh-sach-giao-hang", "Chính sách giao hàng"],
  ["/huong-dan-thanh-toan", "Hướng dẫn thanh toán"],
  ["/lien-he", "Liên hệ, bản đồ"],
  ["/tra-cuu-don-hang", "Tra cứu đơn hàng"],
  ["/bao-hanh", "Tra cứu bảo hành"],
  ["/xay-dung-cau-hinh", "Xây dựng cấu hình"],
  ["/diem-tich-luy", "Điểm tích luỹ"],
  ["/danh-muc", "Tất cả sản phẩm"],
];
const VARS = [["{hotline}", "Hotline"], ["{zalo}", "Số Zalo"], ["{diachi}", "Địa chỉ"], ["{giomocua}", "Giờ mở cửa"], ["{kythuat}", "SĐT kỹ thuật"]];

function LinkPick({ to, text, onTo, onText, label }) {
  const known = PAGES.some(([p]) => p === (to || ""));
  const [custom, setCustom] = useState(!known);
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <div>
        <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>{label}</span>
        <select className={field} style={{ borderColor: LINE }} value={custom ? "__" : to || ""} onChange={(e) => {
          if (e.target.value === "__") { setCustom(true); return; }
          setCustom(false); onTo(e.target.value);
          if (e.target.value && !text) onText(PAGES.find(([p]) => p === e.target.value)?.[1] || "");
        }}>
          {PAGES.map(([p, l]) => <option key={p} value={p}>{l}</option>)}
          <option value="__">Link khác…</option>
        </select>
        {custom && <input className={field + " mt-1.5"} style={{ borderColor: LINE }} value={to || ""} onChange={(e) => onTo(e.target.value)} placeholder="/san-pham/… hoặc https://…" />}
      </div>
      {(to || custom) && (
        <div>
          <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Chữ trên nút</span>
          <input className={field} style={{ borderColor: LINE }} value={text || ""} onChange={(e) => onText(e.target.value)} placeholder="Xem thêm" />
        </div>
      )}
    </div>
  );
}

export default function ChatFaqEditor({ chat, setChat }) {
  const c = chat || {};
  const own = Array.isArray(c.faq) && c.faq.length > 0;
  const list = own ? c.faq : DEFAULT_CHAT_FAQ;
  const [open, setOpen] = useState(-1);
  // Sửa lần đầu: chép bộ mặc định thành của chủ shop rồi mới sửa.
  const mut = (fn) => setChat((x) => { const cur = Array.isArray(x?.faq) && x.faq.length ? x.faq : DEFAULT_CHAT_FAQ.map((f) => ({ ...f })); return { ...(x || {}), faq: fn([...cur]) }; });
  const set = (i, k, v) => mut((a) => { a[i] = { ...a[i], [k]: v }; return a; });
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= list.length) return; mut((a) => { [a[i], a[j]] = [a[j], a[i]]; return a; }); setOpen(open === i ? j : open); };
  const del = (i) => { if (!window.confirm(`Xoá câu hỏi "${list[i].q}"?`)) return; mut((a) => a.filter((_, k) => k !== i)); setOpen(-1); };
  const add = () => { mut((a) => [...a, { q: "", a: "", keys: "" }]); setOpen(list.length); };
  const reset = () => { if (window.confirm("Dùng lại bộ câu hỏi mặc định? Các câu K đã soạn sẽ bị thay.")) { setChat((x) => ({ ...(x || {}), faq: [] })); setOpen(-1); } };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold" style={{ color: TEXT }}>Chat hỏi nhanh</h3>
          <p className="mt-0.5 max-w-2xl text-xs" style={{ color: MUTE }}>Khung chat ở góc phải web khách. Khách bấm câu hỏi hoặc gõ chữ (không dấu cũng được), web tự trả lời ngay, không tốn lượt máy chủ. Câu không có sẵn sẽ gợi ý tìm sản phẩm và nhắn Zalo.</p>
        </div>
        <div className="flex gap-2">
          {own && <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm" style={{ borderColor: LINE, color: TEXT }}><RotateCcw size={14} /> Bộ mặc định</button>}
          <button type="button" onClick={add} className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-white" style={{ background: INK }}><Plus size={15} /> Thêm câu hỏi</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Lời chào khi khách mở chat</span>
          <textarea rows={3} className={field} style={{ borderColor: LINE }} value={c.greeting || ""} onChange={(e) => setChat((x) => ({ ...(x || {}), greeting: e.target.value }))} placeholder={DEFAULT_CHAT_GREETING} />
        </label>
        <div className="rounded-lg p-3 text-xs" style={{ background: "#F6F7FB", color: MUTE }}>
          <label className="mb-2 flex cursor-pointer items-center gap-2 text-sm" style={{ color: TEXT }}>
            <input type="checkbox" checked={c.hint !== false} onChange={(e) => setChat((x) => ({ ...(x || {}), hint: e.target.checked }))} style={{ width: 16, height: 16, accentColor: INK }} />
            Hiện bóng "Cần hỗ trợ?" sau 8 giây (1 lần mỗi lượt khách vào)
          </label>
          <b style={{ color: TEXT }}>Chữ tự thay trong câu trả lời:</b> {VARS.map(([v, l]) => <span key={v} className="mr-2 inline-block"><code className="rounded bg-white px-1" style={{ color: INK }}>{v}</code> {l}</span>)}
          <div className="mt-1">Đổi số điện thoại hay địa chỉ ở mục Liên hệ là câu trả lời tự đổi theo.</div>
        </div>
      </div>

      {!own && <p className="rounded-md px-3 py-2 text-xs" style={{ background: "#FFF8DB", color: "#7A5B00" }}>Web đang dùng bộ {DEFAULT_CHAT_FAQ.length} câu hỏi mặc định. Sửa bất kỳ câu nào là bộ này thành của K để tuỳ chỉnh.</p>}

      <ol className="space-y-2">
        {list.map((f, i) => {
          const isOpen = open === i;
          const bad = !String(f.q || "").trim() || !String(f.a || "").trim();
          return (
            <li key={i} className="overflow-hidden rounded-lg" style={{ border: `1px solid ${isOpen ? INK : LINE}`, background: "#fff" }}>
              <div className="flex items-center gap-2 px-3 py-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold" style={{ background: GOLD, color: INK }}>{i + 1}</span>
                <button type="button" onClick={() => setOpen(isOpen ? -1 : i)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold" style={{ color: TEXT }}>{f.q || <i style={{ color: RUST }}>Chưa có câu hỏi</i>}</span>
                    <span className="block truncate text-xs" style={{ color: MUTE }}>{f.a || "Chưa có câu trả lời"}</span>
                  </span>
                  {bad && <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold" style={{ background: "#FDECEC", color: RUST }}>Chưa đủ, chưa hiện</span>}
                  <ChevronDown size={16} className="shrink-0 transition" style={{ color: MUTE, transform: isOpen ? "rotate(180deg)" : "none" }} />
                </button>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} title="Lên trên" className="grid h-8 w-8 place-items-center rounded-md border disabled:opacity-30" style={{ borderColor: LINE }}><ArrowUp size={14} /></button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === list.length - 1} title="Xuống dưới" className="grid h-8 w-8 place-items-center rounded-md border disabled:opacity-30" style={{ borderColor: LINE }}><ArrowDown size={14} /></button>
                <button type="button" onClick={() => del(i)} title="Xoá" className="grid h-8 w-8 place-items-center rounded-md border" style={{ borderColor: LINE, color: RUST }}><Trash2 size={14} /></button>
              </div>
              {isOpen && (
                <div className="grid grid-cols-1 gap-4 border-t p-3 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" style={{ borderColor: LINE, background: "#FBFCFE" }}>
                  <div className="space-y-3">
                    <label className="block">
                      <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Câu hỏi (hiện trên nút)</span>
                      <input className={field} style={{ borderColor: LINE }} value={f.q || ""} onChange={(e) => set(i, "q", e.target.value)} placeholder="VD: Có lắp ráp, cài Windows không?" maxLength={60} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Câu trả lời</span>
                      <textarea rows={4} className={field} style={{ borderColor: LINE }} value={f.a || ""} onChange={(e) => set(i, "a", e.target.value)} placeholder="Viết ngắn gọn 2–3 câu, xưng em, gọi anh/chị." maxLength={600} />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Từ khoá khách hay gõ</span>
                      <input className={field} style={{ borderColor: LINE }} value={f.keys || ""} onChange={(e) => set(i, "keys", e.target.value)} placeholder="VD: lap rap cai win driver phan mem" />
                      <span className="mt-1 block text-xs italic" style={{ color: MUTE }}>Gõ không dấu, cách nhau bằng dấu cách. Khách gõ trúng các chữ này sẽ ra câu trả lời này.</span>
                    </label>
                    <LinkPick label="Nút 1" to={f.link} text={f.linkText} onTo={(v) => set(i, "link", v)} onText={(v) => set(i, "linkText", v)} />
                    {(f.link || f.link2) && <LinkPick label="Nút 2 (tuỳ chọn)" to={f.link2} text={f.link2Text} onTo={(v) => set(i, "link2", v)} onText={(v) => set(i, "link2Text", v)} />}
                    <label className="flex cursor-pointer items-center gap-2 text-sm" style={{ color: TEXT }}>
                      <input type="checkbox" checked={!!f.zalo} onChange={(e) => set(i, "zalo", e.target.checked)} style={{ width: 16, height: 16, accentColor: INK }} />
                      Thêm nút "Nhắn Zalo" dưới câu trả lời
                    </label>
                  </div>
                  <div>
                    <span className="mb-1 block text-xs font-semibold" style={{ color: INK }}>Khách sẽ thấy</span>
                    <div className="space-y-2 rounded-xl p-3" style={{ background: "#F4F6FB" }}>
                      <div className="ml-auto w-fit max-w-[85%] rounded-[14px_4px_14px_14px] px-3 py-2 text-[13px] text-white" style={{ background: INK }}>{f.q || "…"}</div>
                      <div className="w-fit max-w-[90%] whitespace-pre-line rounded-[4px_14px_14px_14px] bg-white px-3 py-2 text-[13px] shadow-sm" style={{ color: TEXT }}>{f.a || "…"}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {f.link && <span className="rounded-full border bg-white px-2.5 py-1 text-xs font-semibold" style={{ borderColor: "#D6DCEC", color: INK }}>{f.linkText || "Xem thêm"} →</span>}
                        {f.link2 && <span className="rounded-full border bg-white px-2.5 py-1 text-xs font-semibold" style={{ borderColor: "#D6DCEC", color: INK }}>{f.link2Text || "Xem thêm"} →</span>}
                        {f.zalo && <span className="inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-1 text-xs font-semibold" style={{ borderColor: "#D6DCEC", color: "#0068FF" }}><MessageCircle size={12} /> Nhắn Zalo</span>}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="text-xs" style={{ color: MUTE }}>Thay đổi tự lưu. Web khách cập nhật khi tải lại trang.</p>
    </div>
  );
}
