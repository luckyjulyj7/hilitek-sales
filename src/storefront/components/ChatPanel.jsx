// Khung chat hỏi đáp: câu hỏi soạn sẵn, tìm sản phẩm trong danh mục đã tải, nhờ gọi lại, chuyển Zalo/Gọi.
// Chỉ gọi máy chủ khi khách gửi form Nhờ gọi lại. Chỉ tải file này khi khách bấm mở chat (React.lazy trong FloatingContact).
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Phone, PhoneCall, Send, Search, X, ArrowRight, Copy, RotateCcw, ChevronDown, ChevronRight, Package, ShieldCheck } from "lucide-react";
import { SITE } from "../config.js";
import { chatData } from "./chatFaq.js";
import { useCatalog } from "../catalogContext.js";
import { formatVND } from "../lib/format.js";
import "./chat.css";

const fold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
const KEY = "hili-chat-v2";

/** Sản phẩm khách đang xem (để hỏi nhanh qua Zalo). */
function viewing() {
  if (!location.pathname.startsWith("/san-pham/")) return null;
  const name = document.querySelector("main h1")?.textContent?.trim();
  return name ? { name, url: location.origin + location.pathname } : null;
}

/** Câu hỏi khớp với chữ khách gõ (không dấu, đếm số từ trùng). */
const STOP = new Set("co ko k khong hok hong la gi the nao a ah nha nhe em anh chi minh cho hoi duoc ban shop voi va cua o thi ma oi vay sao bn nhiu nhieu khi".split(" "));
function matchFaq(text, CHAT_FAQ, strict = false) {
  const words = fold(text).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return [];
  return CHAT_FAQ.map((f, i) => {
    const hay = ` ${fold(f.q).replace(/[^a-z0-9]+/g, " ")} ${f.keys} `;
    // Khớp nguyên từ; từ dài từ 4 chữ cái được khớp phần đầu từ (vd "ship" -> "shipping"), không khớp giữa từ ("hinh" không khớp "chinh").
    return { i, n: words.filter((w) => hay.includes(` ${w} `) || (w.length >= 4 && hay.includes(` ${w}`))).length };
  }).filter((x) => x.n > (strict ? 1 : 0)).sort((a, b) => b.n - a.n).filter((x, _, arr) => x.n === arr[0].n).slice(0, 2).map((x) => x.i);
}

/** Sản phẩm khớp mọi từ khách gõ (không dấu), còn hàng lên trước. Dùng danh sách đã tải sẵn, không gọi máy chủ. */
// Chữ hỏi han (không phải tên hàng) — bỏ ra trước khi tìm sản phẩm.
const ASK = new Set("con hang het gia bao nhieu mua muon can tim loai nao re tot dep xin tu van hoi hien gium giup khong ko nhe nha mau".split(" "));
// Chữ chỉ đơn vị, loại (không phải tên hàng), bỏ qua khi tìm.
const SOFT = new Set("inch in cai chiec bo loai hz gb tb kg cm mm".split(" "));
const hayOf = (p) => fold(`${p.name} ${p.sku || ""} ${p.brand || ""} ${p.group || ""} ${(p.categories || [p.category]).join(" ")}`);
function findProducts(text, products, skip = new Set()) {
  if (!products?.length) return { list: [], total: 0 };
  const hays = products.map(hayOf);
  const vocab = new Set(hays.join(" ").split(/[^a-z0-9]+/));
  // Chỉ giữ chữ có trong tên hàng của shop (đúng từ, hoặc từ dài từ 3 chữ cái là phần đầu của 1 từ).
  const known = (w) => vocab.has(w) || (w.length >= 3 && [...vocab].some((v) => v.startsWith(w)));
  const all = fold(text).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w) && !ASK.has(w) && !SOFT.has(w) && !skip.has(w));
  // Có chữ giống tên hàng (từ 3 chữ cái, không phải toàn số) mà shop không có: báo chưa có, không tìm rộng ra.
  const miss = all.find((w) => w.length >= 3 && !known(w) && !/^\d+$/.test(w));
  if (miss) return { list: [], total: 0, miss };
  const words = all.filter(known);
  if (!words.length) return { list: [], total: 0 };
  const hits = products.filter((p, k) => words.every((w) => hays[k].includes(w)));
  hits.sort((a, b) => (b.stock ? 1 : 0) - (a.stock ? 1 : 0));
  // Chữ khách gõ, bỏ phần hỏi ở cuối ("... còn hàng ko", "... giá bao nhiêu") để nhắc lại cho gọn.
  const toks = String(text).trim().split(/\s+/);
  while (toks.length > 1 && (ASK.has(fold(toks[toks.length - 1])) || STOP.has(fold(toks[toks.length - 1])))) toks.pop();
  return { list: hits.slice(0, 4).map((p) => p.id), total: hits.length, q: toks.join(" "), qs: words.join(" ") };
}
const SHOW = 4; // số câu hỏi nhanh hiện sẵn ở thanh dưới, còn lại bấm "Câu hỏi khác"
const now = () => new Date().toTimeString().slice(0, 5);
const PHONE_RE = /^(0|\+?84)(3|5|7|8|9)\d{8}$/;

/** Đang trong giờ làm việc không (đọc từ "8:00 – 20:00" trong Liên hệ). */
function openNow() {
  const m = String(SITE.workingHours || "").match(/(\d{1,2})[:h.](\d{2})?\D+(\d{1,2})[:h.](\d{2})?/);
  if (!m) return { on: true, from: "" };
  const t = new Date(), cur = t.getHours() * 60 + t.getMinutes();
  const a = +m[1] * 60 + +(m[2] || 0), b = +m[3] * 60 + +(m[4] || 0);
  return { on: cur >= a && cur < b, from: `${m[1]}:${m[2] || "00"}` };
}

/** Form "Nhờ gọi lại": lưu số vào ghi chú khách hàng trong app quản lý (dùng chung đường gửi với form Nói nhu cầu). */
function Callback({ note, onDone }) {
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState(note || "");
  const [state, setState] = useState("idle");
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const p = phone.replace(/[\s.-]/g, "");
    if (!PHONE_RE.test(p)) { setErr("Số điện thoại chưa đúng, anh/chị kiểm tra lại giúp em."); return; }
    setErr(""); setState("busy");
    try {
      const { submitNeed } = await import("../lib/api.js");
      await submitNeed({ need: `Nhờ gọi lại từ khung chat${msg.trim() ? ": " + msg.trim() : ""}`.slice(0, 300), budget: "", phone: p });
      setState("ok"); onDone(p);
    } catch (x) { setState("idle"); setErr(x.message || "Chưa gửi được, anh/chị thử lại hoặc gọi hotline."); }
  };
  return (
    <form className="hc-cb" onSubmit={submit}>
      <b>Để lại số, Hilitek gọi lại cho anh/chị</b>
      <label><span>Số điện thoại</span><input inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" maxLength={14} required /></label>
      <label><span>Cần tư vấn gì (không bắt buộc)</span><textarea rows={2} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="VD: Build PC tầm 20 triệu chơi game" maxLength={240} /></label>
      {err && <p className="hc-err" role="alert">{err}</p>}
      <button type="submit" disabled={state === "busy"}>{state === "busy" ? "Đang gửi…" : <><PhoneCall size={16} /> Gọi lại cho tôi</>}</button>
      <small>Hilitek chỉ dùng số này để gọi tư vấn, không gửi quảng cáo.</small>
    </form>
  );
}

export default function ChatPanel({ onClose, navigate }) {
  const { greeting: CHAT_GREETING, faq: CHAT_FAQ } = useMemo(chatData, []);
  const { products = [] } = useCatalog() || {};
  const hours = useMemo(openNow, []);
  const [more, setMore] = useState(false);
  const [msgs, setMsgs] = useState(() => {
    try { const m = JSON.parse(sessionStorage.getItem(KEY) || "[]"); if (Array.isArray(m) && m.length) return m; } catch { /* bỏ qua */ }
    return [];
  });
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cb, setCb] = useState(false);
  const list = useRef(null);
  const input = useRef(null);
  const prod = useMemo(viewing, []);
  const started = msgs.length > 0;

  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch { /* bỏ qua */ } list.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [msgs, typing, cb]);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, [onClose]);
  useEffect(() => { if (matchMedia("(min-width: 641px)").matches) input.current?.focus(); }, []);

  // Trả lời trễ một nhịp ngắn cho tự nhiên (không gọi máy chủ).
  const reply = (m) => { setTyping(true); setTimeout(() => { setTyping(false); setMsgs((x) => [...x, ...m.map((y) => ({ ...y, at: now() }))]); }, 520); };
  const mine = (t) => setMsgs((x) => [...x, { me: true, text: t, at: now() }]);
  const ask = (i) => { mine(CHAT_FAQ[i].q); reply([{ me: false, faq: i }]); };
  const send = (e) => {
    e?.preventDefault();
    const t = text.trim();
    if (!t) return;
    setText("");
    mine(t);
    // Chỉ trùng 1 chữ với câu hỏi soạn sẵn mà lại tìm ra sản phẩm (vd "màn hình 27 inch" trùng "cấu hình") thì ưu tiên sản phẩm.
    const probe = findProducts(t, products);
    const hits = matchFaq(t, CHAT_FAQ, probe.total > 0);
    // Chữ đã dùng để trả lời câu hỏi soạn sẵn (vd "bao hanh") thì không đem đi tìm sản phẩm.
    const used = new Set(hits.flatMap((i) => `${fold(CHAT_FAQ[i].q)} ${CHAT_FAQ[i].keys || ""}`.split(/[^a-z0-9]+/)));
    const found = findProducts(t, products, used);
    const out = hits.map((i) => ({ me: false, faq: i }));
    if (found.total) out.push({ me: false, products: found.list, total: found.total, search: found.qs, text: found.total > found.list.length ? `Em tìm thấy ${found.total} sản phẩm “${found.q}”. Đây là ${found.list.length} sản phẩm, còn hàng lên trước:` : `Em tìm thấy ${found.total} sản phẩm “${found.q}”:` });
    if (!out.length && found.miss) out.push({ me: false, zaloAsk: true, text: `Hiện Hilitek chưa có sản phẩm “${found.miss}” trên web. Anh/chị nhắn Zalo hoặc để lại số, nhân viên sẽ kiểm tra hàng về và báo giá giúp anh/chị ạ.` });
    if (!out.length) out.push({ me: false, search: t, zaloAsk: true, text: "Câu này em cần nhân viên hỗ trợ thêm ạ. Anh/chị nhắn Zalo hoặc để lại số để Hilitek gọi lại ngay. Tìm sản phẩm thì gõ tên ngắn gọn (VD: akko, màn hình 27, ssd 1tb)." });
    reply(out);
  };
  const go = (to) => (e) => { if (/^https?:/i.test(to)) return; e.preventDefault(); onClose(); navigate ? navigate(to) : (location.href = to); };
  const zaloAbout = async () => {
    if (prod) { try { await navigator.clipboard.writeText(`Cho em hỏi sản phẩm: ${prod.name}\n${prod.url}`); setCopied(true); } catch { /* bỏ qua */ } }
    window.open(SITE.zaloHref, "_blank", "noopener");
  };
  const openCb = () => { setCb(true); if (!started) mine("Nhờ gọi lại tư vấn"); };
  const cbDone = (p) => { setCb(false); setMsgs((x) => [...x, { me: false, at: now(), text: `Em đã nhận số ${p}. ${hours.on ? "Nhân viên Hilitek sẽ gọi lại trong ít phút" : `Ngoài giờ làm việc, nhân viên sẽ gọi lại từ ${hours.from || "sáng mai"}`} ạ. Cảm ơn anh/chị!` }]); };
  const asked = new Set(msgs.filter((m) => m.faq != null).map((m) => m.faq));
  const left = CHAT_FAQ.map((f, i) => i).filter((i) => !asked.has(i));
  const chips = more ? left : left.slice(0, SHOW);
  const restart = () => { setMsgs([]); setMore(false); setCb(false); };
  const byId = (id) => products.find((p) => String(p.id) === String(id));
  const lastPrompt = [...msgs].reverse().find((m) => m.me)?.text || "";

  const tiles = [
    { icon: Search, t: "Tìm sản phẩm", d: "Gõ tên, xem giá và tồn kho", on: () => input.current?.focus() },
    { icon: PhoneCall, t: "Nhờ gọi lại", d: hours.on ? "Gọi lại trong ít phút" : `Gọi lại từ ${hours.from}`, on: openCb },
    { icon: Package, t: "Tra cứu đơn hàng", d: "Bằng số điện thoại", to: "/tra-cuu-don-hang" },
    { icon: ShieldCheck, t: "Tra cứu bảo hành", d: "Bằng số serial", to: "/bao-hanh" },
  ];

  return (
    <div className="hc" role="dialog" aria-label="Trò chuyện với Hilitek">
      <header className="hc-h">
        <span className="hc-avw"><img src="/logo-sm.png" alt="" className="hc-av" /><i className={hours.on ? "on" : ""} /></span>
        <div className="hc-who">
          <b>Hilitek hỗ trợ</b>
          <span>{hours.on ? "Đang trực · trả lời trong vài phút" : `Ngoài giờ · nhân viên trực từ ${hours.from}`}</span>
        </div>
        {started && <button type="button" className="hc-x" onClick={restart} aria-label="Bắt đầu cuộc trò chuyện mới" title="Cuộc trò chuyện mới"><RotateCcw size={18} /></button>}
        <button type="button" className="hc-x" onClick={onClose} aria-label="Đóng khung chat"><X size={20} /></button>
      </header>

      <div className="hc-body" ref={list}>
        <div className="hc-row">
          <img src="/logo-sm.png" alt="" className="hc-mini" />
          <div className="hc-m"><p>{CHAT_GREETING}</p></div>
        </div>

        {!started && (
          <>
            <div className="hc-tiles">
              {tiles.map((x) => {
                const I = x.icon;
                const body = <><span className="ic"><I size={18} /></span><b>{x.t}</b><small>{x.d}</small></>;
                return x.to
                  ? <a key={x.t} href={x.to} onClick={go(x.to)}>{body}</a>
                  : <button key={x.t} type="button" onClick={x.on}>{body}</button>;
              })}
            </div>
            <div className="hc-faq">
              <h4>Câu hỏi thường gặp</h4>
              {CHAT_FAQ.slice(0, 6).map((f, i) => <button key={i} type="button" onClick={() => ask(i)}><span>{f.q}</span><ChevronRight size={16} /></button>)}
            </div>
          </>
        )}

        {msgs.map((m, k) => {
          const at = m.at && <time>{m.at}</time>;
          if (m.me) return <div key={k} className="hc-m me"><p>{m.text}</p>{at}</div>;
          const f = m.faq != null ? CHAT_FAQ[m.faq] : null;
          if (m.faq != null && !f) return null;
          const showAv = !(msgs[k - 1] && !msgs[k - 1].me);
          return (
            <div key={k} className="hc-row">
              {showAv ? <img src="/logo-sm.png" alt="" className="hc-mini" /> : <span className="hc-mini" />}
              <div className="hc-m">
                <p>{f ? f.a : m.text}</p>
                {m.products?.length > 0 && (
                  <ul className="hc-cards">
                    {m.products.map(byId).filter(Boolean).map((p) => {
                      const img = p.images?.[0]?.src || p.images?.[0] || "";
                      const to = `/san-pham/${p.slug}`;
                      const off = Number(p.listPrice) > Number(p.price) && p.price > 0;
                      return (
                        <li key={p.id}>
                          <a href={to} onClick={go(to)}>
                            {img ? <img src={img} alt="" loading="lazy" /> : <span className="ph" />}
                            <span className="t">
                              <b>{p.name}</b>
                              <span><em>{p.price > 0 ? formatVND(p.price) : "Liên hệ"}</em>{off && <s>{formatVND(p.listPrice)}</s>}</span>
                              {p.stock ? <i className="ok">● Còn hàng</i> : <i>● Hết hàng, đặt trước được</i>}
                            </span>
                            <ArrowRight size={16} className="go" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {(f?.link || f?.link2 || f?.zalo || m.search || m.zaloAsk) && (
                  <div className="hc-acts">
                    {f?.link && <a className="hc-link" href={f.link} onClick={go(f.link)}>{f.linkText || "Xem thêm"} <ArrowRight size={14} /></a>}
                    {f?.link2 && <a className="hc-link" href={f.link2} onClick={go(f.link2)}>{f.link2Text || "Xem thêm"} <ArrowRight size={14} /></a>}
                    {(f?.zalo || m.zaloAsk) && <a className="hc-link z" href={SITE.zaloHref} target="_blank" rel="noreferrer"><img src="/zalo-sm.png" alt="" /> Nhắn Zalo</a>}
                    {m.zaloAsk && <button type="button" className="hc-link" onClick={openCb}><PhoneCall size={14} /> Nhờ gọi lại</button>}
                    {m.search && <a className="hc-link" href={`/danh-muc?q=${encodeURIComponent(m.search)}`} onClick={go(`/danh-muc?q=${encodeURIComponent(m.search)}`)}><Search size={14} /> {m.total > (m.products?.length || 0) ? `Xem cả ${m.total} sản phẩm` : `Tìm “${m.search}” trong cửa hàng`}</a>}
                  </div>
                )}
                {at}
              </div>
            </div>
          );
        })}
        {cb && <div className="hc-row"><span className="hc-mini" /><Callback note={prod ? `Hỏi về ${prod.name}` : lastPrompt === "Nhờ gọi lại tư vấn" ? "" : lastPrompt} onDone={cbDone} /></div>}
        {typing && <div className="hc-row"><img src="/logo-sm.png" alt="" className="hc-mini" /><div className="hc-m"><p className="hc-dots" aria-label="Đang trả lời"><i /><i /><i /></p></div></div>}
      </div>

      {started && left.length > 0 && (
        <div className={"hc-chips" + (more ? " all" : "")} aria-label="Câu hỏi thường gặp">
          {chips.map((i) => <button key={i} type="button" onClick={() => ask(i)}>{CHAT_FAQ[i].q}</button>)}
          {left.length > SHOW && (
            <button type="button" className="more" aria-expanded={more} onClick={() => setMore((v) => !v)}>
              {more ? "Thu gọn" : `Câu hỏi khác (${left.length - SHOW})`} <ChevronDown size={14} style={{ transform: more ? "rotate(180deg)" : "none" }} />
            </button>
          )}
        </div>
      )}

      {prod && (
        <button type="button" className="hc-prod" onClick={zaloAbout}>
          <span><small>Anh/chị đang xem</small><b>{prod.name}</b></span>
          <em>{copied ? <>Đã chép, dán vào Zalo</> : <><Copy size={14} /> Hỏi qua Zalo</>}</em>
        </button>
      )}

      <form className="hc-in" onSubmit={send}>
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Nhập câu hỏi hoặc tên sản phẩm…" aria-label="Nhập câu hỏi" maxLength={200} enterKeyHint="send" />
        <button type="submit" aria-label="Gửi" disabled={!text.trim()}><Send size={18} /></button>
      </form>

      <footer className="hc-f">
        <a href={SITE.zaloHref} target="_blank" rel="noreferrer" className="z"><img src="/zalo-sm.png" alt="" /> Chat Zalo</a>
        <a href={"tel:" + SITE.phoneRaw} className="p"><Phone size={16} /> Gọi {SITE.phone}</a>
      </footer>
    </div>
  );
}
