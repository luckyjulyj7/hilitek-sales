import React, { Suspense, lazy, useEffect, useState } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import { CHAT } from "../config.js";

// Khung chat hỏi đáp nhanh: chỉ tải khi khách bấm mở, không làm chậm trang.
const ChatPanel = lazy(() => import("./ChatPanel.jsx"));

/**
 * Nút chat nổi góc phải. Bấm mở khung hỏi đáp nhanh (câu hỏi soạn sẵn, tìm sản phẩm, Zalo, Gọi).
 * Trên điện thoại nằm phía trên thanh menu đáy.
 */
export default function FloatingContact({ navigate }) {
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // Gợi ý "Cần hỗ trợ?" hiện 1 lần mỗi phiên, sau 8 giây.
    let t;
    try { if (CHAT.hint !== false && !sessionStorage.getItem("hili-chat-hint")) t = setTimeout(() => { setHint(true); sessionStorage.setItem("hili-chat-hint", "1"); }, 8000); } catch { /* bỏ qua */ }
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(t); };
  }, []);
  useEffect(() => { if (hint) { const t = setTimeout(() => setHint(false), 7000); return () => clearTimeout(t); } return undefined; }, [hint]);

  return (
    <>
      {open && <Suspense fallback={null}><ChatPanel onClose={() => setOpen(false)} navigate={navigate} /></Suspense>}
      <div
        className="fixed right-2 lg:right-3 z-40 flex flex-col items-end gap-2 print:hidden"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 64px)" }}
      >
        {!open && hint && (
          <button type="button" onClick={() => { setHint(false); setOpen(true); }}
            className="mr-1 rounded-xl rounded-br-sm bg-white px-3 py-2 text-left text-[13px] font-medium text-ink shadow-card ring-1 ring-line animate-[fc-in_.25s_ease-out_both]">
            Cần hỗ trợ? Hỏi nhanh ở đây nhé
          </button>
        )}
        <style>{"@keyframes fc-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"}</style>
        {!open && (
          <button
            type="button"
            onClick={() => { setHint(false); setOpen(true); }}
            aria-label="Mở khung hỏi đáp nhanh"
            className="relative grid h-12 w-12 place-items-center rounded-full bg-navy text-white shadow-card ring-2 ring-[#F7C600] transition-transform hover:scale-105"
          >
            <MessageCircle size={22} />
            <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-[#34D399] ring-2 ring-white" aria-hidden="true" />
          </button>
        )}
        {showTop && !open && (
          <button data-top=""
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Lên đầu trang"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy opacity-60 shadow-card transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronUp size={18} />
          </button>
        )}
      </div>
    </>
  );
}
