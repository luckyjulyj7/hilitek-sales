import React, { useEffect, useState } from "react";
import { useRoute, match, gamePageFor } from "./router.js";
import News from "./pages/News.jsx";
import { fetchCatalog, fetchWebConfig, takePrefetchedCatalog } from "./lib/api.js";
import { applyWebConfig } from "./lib/applyWebConfig.js";
import { PAGES, NEWS_PATH } from "./config.js";
import { trackPage, trackPath } from "./lib/track.js";
import AdminEditBar from "./components/AdminEditBar.jsx";
import SoftwareLanding, { SOFTWARE_PATH } from "./pages/SoftwareLanding.jsx";
import HelpdeskLanding, { HELPDESK_PATH } from "./pages/HelpdeskLanding.jsx";
import { CatalogCtx } from "./catalogContext.js";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import FloatingContact from "./components/FloatingContact.jsx";
import BottomNav from "./components/BottomNav.jsx";
import OrderConfirmModal from "./components/OrderConfirmModal.jsx";
import StockNotify from "./components/StockNotify.jsx";
import Handheld, { HANDHELD_PATH } from "./pages/Handheld.jsx";
import ProductRoute from "./pages/ProductRoute.jsx";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Warranty from "./pages/Warranty.jsx";
import OrderLookup from "./pages/OrderLookup.jsx";
import PointsLookup from "./pages/PointsLookup.jsx";
import BuildPC from "./pages/BuildPC.jsx";
import Policy from "./pages/Policy.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Contact from "./pages/Contact.jsx";

const EMPTY = { products: [], categories: [], brands: [] };

export default function App() {
  const route = useRoute();
  const [catalog, setCatalog] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [cfgTick, setCfgTick] = useState(0); // bump để ép render lại khi cấu hình web đổi

  // Đóng menu danh mục (drawer trái) mỗi khi chuyển trang.
  useEffect(() => { setDrawer(false); }, [route.path]);

  // SEO: thẻ canonical PHẢI trỏ đúng về từng trang — shop.html có sẵn 1 thẻ canonical tĩnh trỏ về
  // trang chủ (dùng cho lần tải đầu/trang chủ), nhưng SPA điều hướng qua nhiều route mà không đổi
  // lại thẻ này thì mọi trang (sản phẩm, danh mục...) đều "tự khai" là bản sao của trang chủ ->
  // Google gộp/bỏ qua tất cả, không index riêng từng sản phẩm dù đã có trong sitemap.xml.
  // Bỏ query string (bộ lọc/tham số) khỏi canonical để không tạo trùng lặp nội dung giữa các tổ hợp lọc.
  useEffect(() => {
    let tag = document.querySelector('link[rel="canonical"]');
    if (!tag) {
      tag = document.createElement("link");
      tag.setAttribute("rel", "canonical");
      document.head.appendChild(tag);
    }
    // Trang danh mục giữ danh mục và hãng trong canonical (khớp api/web/_seo.js), nếu bỏ hết thì mọi
    // danh mục đều tự khai là trang /danh-muc và Google không lập chỉ mục riêng được.
    let path = route.path === "/" ? "" : route.path;
    if (route.path === "/danh-muc") {
      const { cat, group, brand } = route.query || {};
      const q = new URLSearchParams();
      if (cat) q.set("cat", cat); else if (group) q.set("group", group);
      if (brand) q.set("brand", brand);
      const s = q.toString().replace(/\+/g, "%20");
      if (s) path += `?${s}`;
    }
    tag.setAttribute("href", `https://hilipc.vn${path}`);
  }, [route.path, route.query]);

  useEffect(() => {
    (takePrefetchedCatalog() || fetchCatalog())
      .then((c) => setCatalog({ ...EMPTY, ...c }))
      .catch((e) => setError(e.message || String(e)))
      .finally(() => setLoading(false));
  }, []);

  // Tự đồng bộ với app quản lý mỗi 60s: sản phẩm/giá + cấu hình web (menu, flash sale,
  // poster, mã giảm giá…). Chủ shop sửa bên quản lý → web khách tự cập nhật, không cần F5.
  useEffect(() => {
    const REFRESH_MS = 60000;
    let stopped = false;
    const iv = setInterval(async () => {
      if (document.hidden) return;
      try {
        const [cat, cfg] = await Promise.all([fetchCatalog(), fetchWebConfig()]);
        if (stopped) return;
        setCatalog({ ...EMPTY, ...cat });
        if (cfg && typeof cfg === "object") { applyWebConfig(cfg); setCfgTick((n) => n + 1); }
      } catch { /* mạng chập chờn — thử lại lần sau */ }
    }, REFRESH_MS);
    return () => { stopped = true; clearInterval(iv); };
  }, []);

  // Đếm lượt xem trang (gộp lô, không cookie; xem lib/track.js).
  const trackedPath = trackPath(route.path, route.query);
  useEffect(() => { trackPage(trackedPath); }, [trackedPath]);

  useEffect(() => {
    if (!route.path.startsWith("/san-pham/")) window.scrollTo(0, 0);
  }, [route.path]);

  // Link danh mục máy game cũ (Google, trang đã lưu): sang trang riêng.
  const gameTo = route.path === "/danh-muc" ? gamePageFor(route.query) : null;
  useEffect(() => { if (gameTo) route.navigate(gameTo, { replace: true }); }, [gameTo]);

  const productMatch = match("/san-pham/:slug", route.path);
  const landingMatch = match("/trang/:slug", route.path);

  let page;
  if (productMatch) {
    page = <ProductRoute slug={productMatch.slug} navigate={route.navigate} catalog={catalog} />;
  } else if (landingMatch) {
    page = <LandingPage slug={landingMatch.slug} navigate={route.navigate} />;
  } else if (route.path === NEWS_PATH) {
    page = <News navigate={route.navigate} />;
  } else if (route.path === HELPDESK_PATH) {
    page = <HelpdeskLanding />;
  } else if (route.path === SOFTWARE_PATH) {
    page = <SoftwareLanding catalog={catalog} navigate={route.navigate} />;
  } else if (route.path === HANDHELD_PATH) {
    page = <Handheld catalog={catalog} navigate={route.navigate} query={route.query} />;
  } else if (route.path === "/danh-muc") {
    page = <Catalog catalog={catalog} route={route} navigate={route.navigate} />;
  } else if (route.path === "/gio-hang") {
    page = <Cart navigate={route.navigate} />;
  } else if (route.path === "/dat-hang") {
    page = <Checkout navigate={route.navigate} />;
  } else if (route.path === "/bao-hanh") {
    page = <Warranty />;
  } else if (route.path === "/tra-cuu-don-hang") {
    page = <OrderLookup />;
  } else if (route.path === "/diem-tich-luy") {
    page = <PointsLookup />;
  } else if (route.path === "/xay-dung-cau-hinh") {
    page = <BuildPC />;
  } else if (route.path === "/huong-dan-thanh-toan") {
    page = <PolicyPage pageKey="huong-dan-thanh-toan" />;
  } else if (route.path === "/chinh-sach-giao-hang") {
    page = <PolicyPage pageKey="chinh-sach-giao-hang" />;
  } else if (route.path === "/chinh-sach-bao-hanh") {
    page = <PolicyPage pageKey="chinh-sach-bao-hanh" />;
  } else if (route.path.startsWith("/") && PAGES[route.path.slice(1)]) {
    // Mọi trang chính sách khác trong PAGES (config.js) tự map route theo key — không cần khai từng cái.
    page = <PolicyPage pageKey={route.path.slice(1)} />;
  } else if (route.path === "/chinh-sach") {
    page = <Policy />;
  } else if (route.path === "/lien-he") {
    page = <Contact />;
  } else if (route.path === "/") {
    page = <Home catalog={catalog} navigate={route.navigate} />;
  } else {
    page = (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center font-sans">
        <h1 className="font-display text-3xl font-bold text-ink">Không tìm thấy trang</h1>
        <button onClick={() => route.navigate("/")} className="mt-4 inline-flex items-center min-h-[44px] px-4 rounded-md border border-line text-navy font-semibold">Về trang chủ</button>
      </div>
    );
  }

  return (
    <CatalogCtx.Provider value={catalog}>
    <div className="min-h-full flex flex-col bg-paper text-ink" data-cfg={cfgTick}>
      <Header route={route} navigate={route.navigate} drawer={drawer} setDrawer={setDrawer} />
      <main className="flex-1">
        {error ? (
          <div className="mx-auto max-w-3xl px-4 py-20 text-center text-navy font-sans">
            Không tải được dữ liệu: {error}
          </div>
        ) : loading ? (
          <div className="mx-auto max-w-3xl px-4 py-20 text-center text-mute font-sans">Đang tải…</div>
        ) : (
          page
        )}
      </main>
      <Footer navigate={route.navigate} />
      <FloatingContact navigate={route.navigate} />
      <AdminEditBar path={route.path} />
      <BottomNav route={route} navigate={route.navigate} onOpenCategories={() => setDrawer(true)} />
      <OrderConfirmModal navigate={route.navigate} />
      <StockNotify />
    </div>
    </CatalogCtx.Provider>
  );
}
