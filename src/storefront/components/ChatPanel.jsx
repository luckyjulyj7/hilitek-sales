// Khung chat giai đoạn 1: câu hỏi nhanh soạn sẵn + tìm sản phẩm + chuyển Zalo/Gọi.
// Không gọi máy chủ. Chỉ tải file này khi khách bấm mở chat (React.lazy trong FloatingContact).
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Phone, Send, Search, X, ArrowRight, Copy } from "lucide-react";
import { SITE } from "../config.js";
import { chatData } from "./chatFaq.js";
import "./chat.css";

const fold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
const KEY = "hili-chat-v1";

/** Sản phẩm khách đang xem (để hỏi nhanh qua Zalo). */
function viewing() {
  if (!location.pathname.startsWith("/san-pham/")) return null;
  const name = document.querySelector("main h1")?.textContent?.trim();
  return name ? { name, url: location.origin + location.pathname } : null;
}

/** Câu hỏi khớp với chữ khách gõ (không dấu, đếm số từ trùng). */
const STOP = new Set("co ko k khong hok hong la gi the nao a ah nha nhe em anh chi minh cho hoi duoc ban shop voi va cua o thi ma oi vay sao bn nhiu nhieu khi".split(" "));
function matchFaq(text, CHAT_FAQ) {
  const words = fold(text).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return [];
  return CHAT_FAQ.map((f, i) => {
    const hay = ` ${fold(f.q).replace(/[^a-z0-9]+/g, " ")} ${f.keys} `;
    // Khớp nguyên từ; từ dài từ 4 chữ cái được khớp một phần (vd "giaohang" -> "giao").
    return { i, n: words.filter((w) => hay.includes(` ${w} `) || (w.length >= 4 && hay.includes(w))).length };
  }).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).filter((x, _, arr) => x.n === arr[0].n).slice(0, 2).map((x) => x.i);
}

export default function ChatPanel({ onClose, navigate }) {
  const { greeting: CHAT_GREETING, faq: CHAT_FAQ } = useMemo(chatData, []);
  const [msgs, setMsgs] = useState(() => {
    try { const m = JSON.parse(sessionStorage.getItem(KEY) || "[]"); if (Array.isArray(m) && m.length) return m; } catch { /* bỏ qua */ }
    return [{ me: false, text: CHAT_GREETING }];
  });
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const list = useRef(null);
  const input = useRef(null);
  const prod = useMemo(viewing, []);

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch { /* bỏ qua */ } list.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [msgs, typing]);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, [onClose]);

  // Trả lời trễ một nhịp ngắn cho tự nhiên (không gọi máy chủ).
  const reply = (m) => { setTyping(true); setTimeout(() => { setTyping(false); setMsgs((x) => [...x, ...m]); }, 450); };
  const ask = (i) => { const f = CHAT_FAQ[i]; setMsgs((x) => [...x, { me: true, text: f.q }]); reply([{ me: false, faq: i }]); };
  const send = (e) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    setText("");
    setMsgs((x) => [...x, { me: true, text: t }]);
    const hits = matchFaq(t, CHAT_FAQ);
    reply(hits.length
      ? hits.map((i) => ({ me: false, faq: i }))
      : [{ me: false, search: t, text: "Em chưa có câu trả lời soạn sẵn cho câu này. Anh/chị xem kết quả tìm trong cửa hàng, hoặc nhắn Zalo để nhân viên trả lời ngay nhé." }]);
  };
  const go = (to) => (e) => { if (/^https?:/i.test(to)) return; e.preventDefault(); onClose(); navigate ? navigate(to) : (location.href = to); };
  const zaloAbout = async () => {
    if (prod) { try { await navigator.clipboard.writeText(`Cho em hỏi sản phẩm: ${prod.name}\n${prod.url}`); setCopied(true); } catch { /* bỏ qua */ } }
    window.open(SITE.zaloHref, "_blank", "noopener");
  };
  const asked = new Set(msgs.filter((m) => m.faq != null).map((m) => m.faq));

  return (
    <div className="hc" role="dialog" aria-label="Hỏi đáp nhanh với Hilitek">
      <header className="hc-h">
        <img src="/logo-sm.png" alt="" className="hc-av" />
        <div className="hc-who"><b>Hilitek hỗ trợ</b><span><i />Thường trả lời trong vài phút</span></div>
        <button type="button" className="hc-x" onClick={onClose} aria-label="Đóng khung chat"><X size={20} /></button>
      </header>

      <div className="hc-body" ref={list}>
        {msgs.map((m, k) => {
          if (m.me) return <div key={k} className="hc-m me"><p>{m.text}</p></div>;
          const f = m.faq != null ? CHAT_FAQ[m.faq] : null;
          if (m.faq != null && !f) return null;
          return (
            <div key={k} className="hc-m">
              <p>{f ? f.a : m.text}</p>
              {f?.link && <a className="hc-link" href={f.link} onClick={go(f.link)}>{f.linkText || "Xem thêm"} <ArrowRight size={14} /></a>}
              {f?.link2 && <a className="hc-link" href={f.link2} onClick={go(f.link2)}>{f.link2Text || "Xem thêm"} <ArrowRight size={14} /></a>}
              {f?.zalo && <a className="hc-link z" href={SITE.zaloHref} target="_blank" rel="noreferrer"><img src="/zalo-sm.png" alt="" /> Nhắn Zalo</a>}
              {m.search && <a className="hc-link" href={`/danh-muc?q=${encodeURIComponent(m.search)}`} onClick={go(`/danh-muc?q=${encodeURIComponent(m.search)}`)}><Search size={14} /> Tìm “{m.search}” trong cửa hàng</a>}
            </div>
          );
        })}
        {typing && <div className="hc-m"><p className="hc-dots"><i /><i /><i /></p></div>}
      </div>

      <div className="hc-chips" aria-label="Câu hỏi thường gặp">
        {CHAT_FAQ.map((f, i) => !asked.has(i) && <button key={i} type="button" onClick={() => ask(i)}>{f.q}</button>)}
      </div>

      {prod && (
        <button type="button" className="hc-prod" onClick={zaloAbout}>
          <span><small>Anh/chị đang xem</small><b>{prod.name}</b></span>
          <em>{copied ? <>Đã chép, dán vào Zalo</> : <><Copy size={14} /> Hỏi qua Zalo</>}</em>
        </button>
      )}

      <form className="hc-in" onSubmit={send}>
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Gõ câu hỏi hoặc tên sản phẩm…" aria-label="Nhập câu hỏi" maxLength={200} />
        <button type="submit" aria-label="Gửi" disabled={!text.trim()}><Send size={18} /></button>
      </form>

      <footer className="hc-f">
        <a href={SITE.zaloHref} target="_blank" rel="noreferrer" className="z"><img src="/zalo-sm.png" alt="" /> Chat Zalo</a>
        <a href={"tel:" + SITE.phoneRaw} className="p"><Phone size={16} /> Gọi {SITE.phone}</a>
      </footer>
    </div>
  );
}
