// Hai thẻ báo cáo thêm: Thuế VAT theo tháng và Lợi nhuận theo kênh bán. Tính trên dữ liệu đã tải sẵn.
// calc = { orderCalc, vatPercent }.
import React, { useMemo, useState } from "react";
import "./reportExtras.css";

const vnd = (n) => (Math.round(Number(n)) || 0).toLocaleString("vi-VN") + "đ";
const ymOf = (iso) => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };

/** Thuế VAT: đầu ra (đơn đã xuất hoá đơn), đầu vào (phiếu nhập đã nhận), phải nộp ước tính theo tháng. */
export function VatReport({ orders, purchaseOrders, calc }) {
  const years = [...new Set(orders.map((o) => new Date(o.createdAt).getFullYear()))].sort((a, b) => b - a);
  const [year, setYear] = useState(years[0] || new Date().getFullYear());
  const [inclVat, setInclVat] = useState(true); // giá nhập trên phiếu đã gồm VAT
  const rows = useMemo(() => {
    const out = [];
    for (let m = 1; m <= 12; m++) {
      const key = `${year}-${String(m).padStart(2, "0")}`;
      const os = orders.filter((o) => o.status !== "cancelled" && o.invoiceStatus === "issued" && ymOf(o.createdAt) === key);
      const sales = os.reduce((n, o) => n + calc.orderCalc(o).payable, 0);
      const vatOut = os.reduce((n, o) => n + calc.orderCalc(o).vatTotal, 0);
      const ps = (purchaseOrders || []).filter((p) => p.status === "received" && ymOf(p.receivedAt || p.createdAt) === key);
      let buy = 0, vatIn = 0;
      ps.forEach((p) => p.items.forEach((it) => {
        const line = (Number(it.qty) || 0) * (Number(it.price) || 0), v = calc.vatPercent(it.vat);
        buy += inclVat ? line : line * (1 + v / 100);
        vatIn += inclVat ? (line * v) / (100 + v) : (line * v) / 100;
      }));
      out.push({ key, m, sales, vatOut, buy, vatIn, due: vatOut - vatIn, n: os.length, np: ps.length });
    }
    return out;
  }, [orders, purchaseOrders, year, inclVat, calc]);
  const tot = rows.reduce((a, r) => ({ sales: a.sales + r.sales, vatOut: a.vatOut + r.vatOut, buy: a.buy + r.buy, vatIn: a.vatIn + r.vatIn, due: a.due + r.due }), { sales: 0, vatOut: 0, buy: 0, vatIn: 0, due: 0 });
  const nowKey = ymOf(new Date().toISOString());
  return (
    <section className="rx">
      <header className="rx-h">
        <div><h4>Thuế VAT theo tháng</h4><p>Đầu ra tính trên đơn <b>đã xuất hoá đơn</b>; đầu vào tính trên phiếu nhập đã nhận hàng. Số tham khảo, đối chiếu lại với hoá đơn điện tử trước khi kê khai.</p></div>
        <div className="rx-ctl">
          <select value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Năm">{(years.length ? years : [year]).map((y) => <option key={y} value={y}>Năm {y}</option>)}</select>
          <label><input type="checkbox" checked={inclVat} onChange={(e) => setInclVat(e.target.checked)} /> Giá nhập đã gồm VAT</label>
        </div>
      </header>
      <div className="rx-sum">
        <div><span>VAT đầu ra cả năm</span><b>{vnd(tot.vatOut)}</b></div>
        <div><span>VAT đầu vào cả năm</span><b>{vnd(tot.vatIn)}</b></div>
        <div className={tot.due > 0 ? "due" : "ok"}><span>{tot.due >= 0 ? "VAT phải nộp (ước tính)" : "VAT được khấu trừ chuyển kỳ sau"}</span><b>{vnd(Math.abs(tot.due))}</b></div>
      </div>
      <div className="rx-tw">
        <table className="rx-t">
          <thead><tr><th>Tháng</th><th className="r">Doanh thu đã xuất HĐ</th><th className="r">VAT đầu ra</th><th className="r">Giá trị nhập</th><th className="r">VAT đầu vào</th><th className="r">Phải nộp</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className={r.key === nowKey ? "now" : ""}>
                <td>Tháng {r.m}<small>{r.n} HĐ bán · {r.np} phiếu nhập</small></td>
                <td className="r">{r.sales ? vnd(r.sales) : "—"}</td><td className="r">{r.vatOut ? vnd(r.vatOut) : "—"}</td>
                <td className="r">{r.buy ? vnd(r.buy) : "—"}</td><td className="r">{r.vatIn ? vnd(r.vatIn) : "—"}</td>
                <td className={"r b " + (r.due > 0 ? "due" : r.due < 0 ? "ok" : "")}>{r.due ? (r.due < 0 ? "−" : "") + vnd(Math.abs(r.due)) : "—"}</td>
              </tr>
            ))}
            <tr className="tot"><td>Cả năm</td><td className="r">{vnd(tot.sales)}</td><td className="r">{vnd(tot.vatOut)}</td><td className="r">{vnd(tot.buy)}</td><td className="r">{vnd(tot.vatIn)}</td><td className="r">{tot.due < 0 ? "−" : ""}{vnd(Math.abs(tot.due))}</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

const CHANNELS = [
  { id: "quick", label: "Bán nhanh tại quầy", test: (o) => (o.tags || []).includes("Bán nhanh"), color: "#F7C600" },
  { id: "web", label: "Đặt trên website", test: (o) => (o.tags || []).includes("Đặt hàng website"), color: "#1D4ED8" },
  { id: "online", label: "Online khác (Zalo, Facebook…)", test: (o) => o.channel === "online", color: "#7C3AED" },
  { id: "store", label: "Tại cửa hàng (tạo đơn)", test: () => true, color: "#1E2A8A" },
];
const PERIODS = [["this", "Tháng này"], ["last", "Tháng trước"], ["3m", "3 tháng gần nhất"], ["year", "Năm nay"]];

/** Lợi nhuận theo kênh bán: số đơn, doanh thu, giá vốn, lợi nhuận gộp, biên, giá trị đơn trung bình. */
export function ChannelReport({ orders, products, calc }) {
  const [period, setPeriod] = useState("this");
  const data = useMemo(() => {
    const now = new Date();
    const from = period === "this" ? new Date(now.getFullYear(), now.getMonth(), 1) : period === "last" ? new Date(now.getFullYear(), now.getMonth() - 1, 1) : period === "3m" ? new Date(now.getFullYear(), now.getMonth() - 2, 1) : new Date(now.getFullYear(), 0, 1);
    const to = period === "last" ? new Date(now.getFullYear(), now.getMonth(), 1) : new Date(8.64e15);
    const list = orders.filter((o) => o.status !== "cancelled" && new Date(o.createdAt) >= from && new Date(o.createdAt) < to);
    const cost = (o) => o.items.reduce((n, it) => n + (Number(it.qty) || 0) * (products.find((p) => p.id === it.productId)?.costPrice || 0), 0);
    const acc = CHANNELS.map((c) => ({ ...c, n: 0, rev: 0, cost: 0 }));
    list.forEach((o) => { const c = acc.find((x) => x.test(o)); c.n += 1; c.rev += calc.orderCalc(o).payable; c.cost += cost(o); });
    const total = acc.reduce((a, c) => ({ n: a.n + c.n, rev: a.rev + c.rev, cost: a.cost + c.cost }), { n: 0, rev: 0, cost: 0 });
    return { acc, total };
  }, [orders, products, period, calc]);
  const maxRev = Math.max(1, ...data.acc.map((c) => c.rev));
  return (
    <section className="rx">
      <header className="rx-h">
        <div><h4>Lợi nhuận theo kênh bán</h4><p>Kênh nào mang lại nhiều tiền và lời nhất. Lợi nhuận gộp = doanh thu − giá nhập của hàng đã bán.</p></div>
        <div className="rx-ctl rx-seg" role="group" aria-label="Khoảng thời gian">{PERIODS.map(([id, l]) => <button key={id} type="button" aria-pressed={period === id} onClick={() => setPeriod(id)}>{l}</button>)}</div>
      </header>
      <div className="rx-tw">
        <table className="rx-t">
          <thead><tr><th>Kênh</th><th className="r">Số đơn</th><th className="r">Doanh thu</th><th className="r">Lợi nhuận gộp</th><th className="r">Biên</th><th className="r">TB / đơn</th></tr></thead>
          <tbody>
            {data.acc.map((c) => { const pr = c.rev - c.cost; return (
              <tr key={c.id}>
                <td><span className="rx-ch"><i style={{ background: c.color }} />{c.label}</span><span className="rx-bar"><i style={{ width: (c.rev / maxRev) * 100 + "%", background: c.color }} /></span></td>
                <td className="r">{c.n}</td><td className="r b">{vnd(c.rev)}</td>
                <td className={"r b " + (pr < 0 ? "due" : "ok")}>{vnd(pr)}</td>
                <td className="r">{c.rev ? ((pr / c.rev) * 100).toFixed(1) + "%" : "—"}</td>
                <td className="r">{c.n ? vnd(c.rev / c.n) : "—"}</td>
              </tr>
            ); })}
            <tr className="tot"><td>Tổng</td><td className="r">{data.total.n}</td><td className="r">{vnd(data.total.rev)}</td><td className="r">{vnd(data.total.rev - data.total.cost)}</td><td className="r">{data.total.rev ? (((data.total.rev - data.total.cost) / data.total.rev) * 100).toFixed(1) + "%" : "—"}</td><td className="r">{data.total.n ? vnd(data.total.rev / data.total.n) : "—"}</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
