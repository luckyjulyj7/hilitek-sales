/**
 * Đăng web hàng loạt: 1 file manifest JSON + nhiều ảnh -> điền phần "web" của các sản phẩm đã có mã kho.
 * Không đụng giá/kho/nhóm hàng/nhãn hiệu/NCC. Mỗi sản phẩm chỉ cập nhật 1 lần (ảnh tải xong mới ghi),
 * ghi bằng setProducts nên đi chung đường tự lưu của app (gộp/thử lại khi có người sửa cùng lúc).
 * Hướng dẫn định dạng: ..\HUONG-DAN-DANG-HANG-LOAT.md
 */
import React, { useMemo, useRef, useState } from "react";
import { uploadProductImage } from "../lib/mediaUpload.js";

const IMG_RE = /\.(jpe?g|png|webp|gif|avif)$/i;
const MAX_FILE = 15 * 1024 * 1024;
const norm = (s) => String(s || "").trim().toLowerCase();
const relOf = (f) => String(f.webkitRelativePath || f.name || "").replace(/\\/g, "/").replace(/^\.\//, "").toLowerCase();
const cleanPath = (s) => String(s || "").replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\/+|\/+$/g, "").toLowerCase();
const byNameNum = (a, b) => a.rel.localeCompare(b.rel, undefined, { numeric: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function asHtml(s) {
  s = String(s || "");
  if (!s.trim() || /^\s*</.test(s)) return s;
  return s.split(/\n{2,}/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`).join("");
}
function specsToText(v) {
  if (Array.isArray(v)) return v.map((r) => (Array.isArray(r) ? `${r[0] || ""} | ${r[1] || ""}` : String(r))).join("\n");
  return String(v || "");
}

export function parseManifest(text) {
  let j;
  try { j = JSON.parse(String(text).replace(/^﻿/, "")); } catch (e) { return { error: "File manifest không phải JSON hợp lệ: " + e.message }; }
  const items = Array.isArray(j) ? j : j && Array.isArray(j.items) ? j.items : null;
  if (!items) return { error: "Manifest phải là mảng sản phẩm [...] hoặc {\"items\": [...]}." };
  return { items };
}

/** Dựng kế hoạch (không ghi gì): khớp mã, khớp ảnh, tính phần sẽ ghi. */
export function buildPlan({ items, products, files, opts, normalizeWeb, webSlugify }) {
  const fileList = files.map((f) => ({ f, rel: relOf(f) }));
  const effSlug = (x) => (x.web?.slug || webSlugify(x.name) || webSlugify(x.sku || "")).trim();
  const slugOwner = new Map();
  products.forEach((x) => { const s = effSlug(x); if (s && !slugOwner.has(s)) slugOwner.set(s, x.id); });
  const seen = new Set();
  const rows = [];
  items.forEach((it, idx) => {
    const row = { idx, code: String(it.code || it.maVT || it.sku || "").trim(), errors: [], warns: [], state: "ready", note: "", imgs: [], patch: {} };
    rows.push(row);
    if (!row.code) { row.state = "error"; row.errors.push("thiếu trường code (mã VT)"); return; }
    if (seen.has(norm(row.code))) { row.state = "error"; row.errors.push("mã bị lặp trong file manifest"); return; }
    seen.add(norm(row.code));
    let hit = products.filter((p) => norm(p.code) === norm(row.code));
    if (!hit.length) hit = products.filter((p) => norm(p.sku) === norm(row.code));
    if (hit.length === 0) { row.state = "error"; row.errors.push("không tìm thấy mã trong kho"); return; }
    if (hit.length > 1) { row.state = "error"; row.errors.push(`có ${hit.length} sản phẩm trùng mã này`); return; }
    const p = hit[0];
    row.product = p; row.name = p.name;
    if (p.variantGroupId) row.warns.push("thuộc nhóm phiên bản: chỉ ghi mã này, không đồng bộ sang phiên bản khác");

    // Trường chữ: chỉ ghi trường CÓ trong manifest.
    const patch = row.patch;
    const S = (k, v) => { if (typeof v === "string") patch[k] = v; };
    S("name", it.webName ?? it.name); S("shortDesc", it.shortDesc); S("seoTitle", it.seoTitle); S("seoDesc", it.seoDesc);
    S("promo", it.promo); S("slug", it.slug);
    if (typeof it.description === "string") patch.description = asHtml(it.description);
    if (it.specs != null) patch.specsText = specsToText(it.specs);
    if (Array.isArray(it.categories)) patch.categories = it.categories;
    const pub = it.publish ?? it.published;
    if (!opts.noPublish && (pub === undefined || pub === null ? true : !!pub)) patch.published = true;
    else if (!opts.noPublish && pub === false) patch.published = false;
    if (it.virtualStock != null) {
      patch.virtualStock = !!it.virtualStock;
      patch.virtualStockQty = it.virtualStock ? (Number(p.web?.virtualStockQty) > 0 ? Number(p.web.virtualStockQty) : Math.floor(Math.random() * 25) + 5) : 0;
    }
    if (patch.seoDesc && (patch.seoDesc.length < 120 || patch.seoDesc.length > 165)) row.warns.push(`mô tả SEO dài ${patch.seoDesc.length} ký tự (nên 140–160)`);
    if (patch.slug) patch.slug = webSlugify(patch.slug);

    // Đã đăng đủ rồi (do tay/lần chạy trước) thì bỏ qua, trừ khi cho ghi đè.
    const old = normalizeWeb(p.web);
    if (!opts.overwrite && old.published && old.images.length) { row.state = "skip"; row.note = "đã đăng web và có ảnh (bỏ qua; tick \"Ghi đè\" nếu muốn làm lại)"; return; }

    // Ảnh
    const dir = cleanPath(it.imageDir || "");
    let entries = Array.isArray(it.images) ? it.images.map(String) : null;
    const keepOld = old.images.length > 0 && !opts.replaceImages;
    if (!keepOld) {
      if (!entries && dir) {
        const inDir = fileList.filter((x) => IMG_RE.test(x.rel) && (x.rel.startsWith(dir + "/") || x.rel.includes("/" + dir + "/")))
          .filter((x) => !x.rel.slice(x.rel.indexOf(dir + "/") + dir.length + 1).includes("/"))
          .sort(byNameNum);
        if (inDir.length) row.imgs = inDir.map((x) => ({ entry: x.rel, file: x.f, key: x.rel + "|" + x.f.size + "|" + x.f.lastModified }));
        else row.errors.push(`không có ảnh trong thư mục "${dir}" (đã chọn thư mục ảnh chưa?)`);
      } else if (entries) {
        for (const e of entries) {
          if (/^(https?:\/\/|\/media\/)/i.test(e)) { row.imgs.push({ entry: e, url: e }); continue; }
          const full = cleanPath(dir ? dir + "/" + e : e);
          const c = fileList.filter((x) => x.rel === full || x.rel.endsWith("/" + full));
          if (c.length === 1) row.imgs.push({ entry: e, file: c[0].f, key: c[0].rel + "|" + c[0].f.size + "|" + c[0].f.lastModified });
          else if (c.length === 0) row.errors.push(`thiếu ảnh ${e}`);
          else row.errors.push(`ảnh ${e} trùng ở ${c.length} thư mục — thêm imageDir vào manifest`);
        }
      }
      row.imgs = row.imgs.slice(0, 10);
      if (row.imgs.some((i) => i.file && i.file.size > MAX_FILE)) row.errors.push("có ảnh quá 15MB");
      if (!row.imgs.length && !row.errors.length) row.warns.push("manifest không có ảnh");
      if (row.errors.length && row.errors.every((e) => /^thiếu ảnh|^không có ảnh/.test(e))) row.missing = true;
    } else row.note = "giữ ảnh web hiện có (tick \"Thay ảnh\" để đổi)";

    // Slug
    const finalSlug = (patch.slug || p.web?.slug || webSlugify(p.name) || webSlugify(p.sku || "")).trim();
    const owner = slugOwner.get(finalSlug);
    if (owner && owner !== p.id) row.errors.push(`đường dẫn SEO "${finalSlug}" trùng sản phẩm khác`);
    else slugOwner.set(finalSlug, p.id);

    if (row.errors.length) { row.state = "error"; return; }
    // Không có gì đổi -> khỏi ghi
    const merged = normalizeWeb({ ...old, ...patch });
    const same = JSON.stringify(merged) === JSON.stringify(old);
    if (same && !row.imgs.length) { row.state = "skip"; row.note = "không có gì thay đổi"; }
  });
  return rows;
}

const BADGE = { ready: ["#1D4ED8", "Sẽ ghi"], skip: ["#6B7280", "Bỏ qua"], error: ["#B91C1C", "Lỗi"], ok: ["#15803D", "Xong"], saving: ["#B45309", "Đang làm"] };

export default function BulkWebPublish({ products, setProducts, currentUser, normalizeWeb, webSlugify, onClose }) {
  const [manifestName, setManifestName] = useState("");
  const [manifestText, setManifestText] = useState("");
  const [files, setFiles] = useState([]);
  const [opts, setOpts] = useState({ noPublish: false, overwrite: false, replaceImages: false });
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState({ done: 0, total: 0, cur: "" });
  const [final, setFinal] = useState("");
  const [err, setErr] = useState("");
  const stopRef = useRef(false);
  const productsRef = useRef(products); productsRef.current = products;
  const urlCache = useRef(new Map());

  const readManifest = async (f) => {
    setErr(""); setRows(null); setFinal("");
    if (!f) return;
    setManifestName(f.name);
    setManifestText(await f.text());
  };
  const addFiles = (list) => {
    setRows(null); setFinal("");
    const map = new Map(files.map((f) => [relOf(f) + f.size, f]));
    [...list].filter((f) => IMG_RE.test(f.name)).forEach((f) => map.set(relOf(f) + f.size, f));
    setFiles([...map.values()]);
  };

  const check = () => {
    setErr(""); setFinal("");
    const m = parseManifest(manifestText);
    if (m.error) { setRows(null); setErr(m.error); return null; }
    const r = buildPlan({ items: m.items, products: productsRef.current, files, opts, normalizeWeb, webSlugify });
    setRows(r);
    return r;
  };

  const counts = useMemo(() => {
    const c = { ready: 0, skip: 0, error: 0, ok: 0, nf: 0, missing: 0 };
    (rows || []).forEach((r) => { c[r.state] = (c[r.state] || 0) + 1; if (/không tìm thấy mã/.test(r.errors.join())) c.nf++; if (r.missing) c.missing++; });
    return c;
  }, [rows]);

  async function putImage(img) {
    if (img.url) return img.url;
    const hit = urlCache.current.get(img.key);
    if (hit) return hit;
    let last;
    for (let a = 0; a < 3; a++) {
      try { const u = (await uploadProductImage(img.file)).url; urlCache.current.set(img.key, u); return u; }
      catch (e) { last = e; await sleep(600 * (a + 1)); }
    }
    throw last;
  }
  async function putAll(imgs) {
    const out = new Array(imgs.length);
    let next = 0;
    const worker = async () => { while (next < imgs.length) { const i = next++; out[i] = await putImage(imgs[i]); } };
    await Promise.all(Array.from({ length: Math.min(4, imgs.length) }, worker));
    return out;
  }

  const run = async () => {
    const plan = check();
    if (!plan) return;
    const todo = plan.filter((r) => r.state === "ready");
    if (!todo.length) { setFinal("Không có mã nào cần ghi."); return; }
    setBusy(true); stopRef.current = false;
    setProg({ done: 0, total: todo.length, cur: "" });
    let queue = [];
    const patchRow = (r, state, note) => setRows((cur) => cur && cur.map((x) => (x.idx === r.idx ? { ...x, state, note: note ?? x.note } : x)));
    const flush = () => {
      if (!queue.length) return;
      const m = new Map(queue.map((q) => [q.id, q])); queue = [];
      setProducts((prev) => prev.map((x) => {
        const q = m.get(x.id);
        if (!q) return x;
        const w = { ...(x.web || {}), ...q.patch };
        if (q.images) w.images = q.images;
        const nw = normalizeWeb(w);
        if (nw.published && !x.web?.publishedAt) { nw.publishedAt = new Date().toISOString(); nw.publishedBy = currentUser?.fullName || ""; }
        return { ...x, web: nw };
      }));
    };
    let ok = 0, bad = 0, done = 0;
    for (const r of todo) {
      if (stopRef.current) break;
      setProg({ done, total: todo.length, cur: r.code });
      patchRow(r, "saving");
      try {
        const images = r.imgs.length ? await putAll(r.imgs) : null;
        queue.push({ id: r.product.id, patch: r.patch, images });
        ok++; patchRow(r, "ok", images ? `${images.length} ảnh` : "");
      } catch (e) {
        bad++; patchRow(r, "error", "tải ảnh lỗi: " + (e.message || e) + " — chạy lại sẽ thử tiếp mã này");
      }
      done++;
      if (queue.length >= 5) flush();
    }
    flush();
    setProg({ done, total: todo.length, cur: "chờ lưu lên máy chủ…" });
    let waited = 0;
    await sleep(900);
    while (typeof window.__hiliSavePending === "function" && window.__hiliSavePending() && waited < 90000) { await sleep(700); waited += 700; }
    const saved = !(typeof window.__hiliSavePending === "function" && window.__hiliSavePending());
    setBusy(false);
    setFinal(`KET QUA: xong=${ok} loi=${bad} bo_qua=${plan.filter((r) => r.state === "skip").length} loi_truoc_khi_ghi=${plan.filter((r) => r.state === "error").length}${stopRef.current ? " (đã dừng giữa chừng)" : ""}${saved ? " — đã lưu lên máy chủ." : " — CHƯA xác nhận lưu xong, đợi vài giây rồi kiểm tra lại, đừng đóng trang."}`);
  };

  const box = { background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: 16 };
  const btn = "px-3.5 py-2 text-sm rounded-md border";
  return (
    <div style={box} className="mb-4" id="bulk-web-publish">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Đăng web hàng loạt</h3>
        <button type="button" className="text-sm opacity-70" onClick={onClose} disabled={busy}>Đóng</button>
      </div>
      <p className="text-sm mb-3" style={{ color: "#6B7280" }}>3 bước: (1) chọn file manifest .json, (2) chọn ảnh hoặc cả thư mục ảnh, (3) bấm Kiểm tra rồi Đăng. Chỉ điền phần web; không đổi giá, kho, nhóm hàng, nhãn hiệu, nhà cung cấp.</p>
      <div className="grid md:grid-cols-3 gap-3 mb-3">
        <label className="text-sm block">1. File manifest (.json)
          <input id="bulk-manifest" type="file" accept=".json,application/json" disabled={busy} className="block w-full text-sm mt-1" onChange={(e) => { readManifest(e.target.files?.[0]); e.target.value = ""; }} />
          <span className="text-xs" style={{ color: "#6B7280" }}>{manifestName || "chưa chọn"}</span>
        </label>
        <label className="text-sm block">2a. Chọn nhiều ảnh
          <input id="bulk-images" type="file" accept="image/*" multiple disabled={busy} className="block w-full text-sm mt-1" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        </label>
        <label className="text-sm block">2b. Hoặc chọn cả thư mục ảnh
          <input id="bulk-folder" type="file" webkitdirectory="" directory="" multiple disabled={busy} className="block w-full text-sm mt-1" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
        </label>
      </div>
      <p className="text-xs mb-3" style={{ color: "#6B7280" }}>Đã nhận {files.length} ảnh. {files.length > 0 && <button type="button" className="underline" disabled={busy} onClick={() => { setFiles([]); setRows(null); }}>Xoá danh sách ảnh</button>}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm mb-3">
        <label><input type="checkbox" checked={opts.noPublish} disabled={busy} onChange={(e) => setOpts({ ...opts, noPublish: e.target.checked })} /> Chỉ điền nội dung, chưa bật Đăng web</label>
        <label><input type="checkbox" checked={opts.replaceImages} disabled={busy} onChange={(e) => setOpts({ ...opts, replaceImages: e.target.checked })} /> Thay ảnh web đã có</label>
        <label><input type="checkbox" checked={opts.overwrite} disabled={busy} onChange={(e) => setOpts({ ...opts, overwrite: e.target.checked })} /> Ghi đè cả mã đã đăng web</label>
      </div>
      <div className="flex gap-2 mb-3 flex-wrap">
        <button type="button" id="bulk-check" className={btn} disabled={busy || !manifestText} onClick={check}>Kiểm tra (chạy thử, không ghi)</button>
        <button type="button" id="bulk-run" className={btn} style={{ background: "#111827", color: "#fff" }} disabled={busy || !manifestText || (rows && counts.ready === 0)} onClick={run}>Đăng {rows ? counts.ready + " mã" : ""}</button>
        {busy && <button type="button" className={btn} onClick={() => { stopRef.current = true; }}>Dừng</button>}
      </div>
      {err && <p className="text-sm mb-2" style={{ color: "#B91C1C" }}>{err}</p>}
      {rows && (
        <p id="bulk-summary" className="text-sm mb-2">
          Tổng {rows.length} mã: <b>{counts.ready}</b> sẽ ghi · <b>{counts.skip}</b> bỏ qua · <b style={{ color: counts.error ? "#B91C1C" : undefined }}>{counts.error}</b> lỗi
          {" "}(không tìm thấy mã: {counts.nf}; thiếu ảnh: {counts.missing}) {counts.ok > 0 && <> · <b>{counts.ok}</b> xong</>}
        </p>
      )}
      {busy && (
        <div className="mb-2">
          <div style={{ height: 8, background: "#E5E7EB", borderRadius: 4 }}><div style={{ height: 8, borderRadius: 4, background: "#16A34A", width: `${prog.total ? Math.round((prog.done / prog.total) * 100) : 0}%`, transition: "width .2s" }} /></div>
          <p className="text-xs mt-1">{prog.done}/{prog.total} · {prog.cur}</p>
        </div>
      )}
      {final && <p id="bulk-final" className="text-sm font-medium mb-2">{final}</p>}
      {rows && (
        <div style={{ maxHeight: 360, overflow: "auto", border: "1px solid #E5E7EB", borderRadius: 6 }}>
          <table className="w-full text-xs">
            <thead><tr style={{ background: "#F9FAFB" }}><th className="text-left p-1.5">Mã</th><th className="text-left p-1.5">Sản phẩm</th><th className="text-left p-1.5">Ảnh</th><th className="text-left p-1.5">Kết quả</th></tr></thead>
            <tbody>
              {rows.map((r) => {
                const [c, label] = BADGE[r.state] || BADGE.skip;
                return (
                  <tr key={r.idx} style={{ borderTop: "1px solid #F3F4F6" }}>
                    <td className="p-1.5 font-mono">{r.code}</td>
                    <td className="p-1.5">{r.name || "—"}</td>
                    <td className="p-1.5">{r.imgs.length || ""}</td>
                    <td className="p-1.5"><span style={{ color: c, fontWeight: 600 }}>{label}</span> {[...r.errors, r.note, ...r.warns.map((w) => "⚠ " + w)].filter(Boolean).join("; ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
