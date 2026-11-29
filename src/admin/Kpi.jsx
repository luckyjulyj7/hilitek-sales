// Chỉ số kinh doanh ở Tổng quan: doanh thu, lợi nhuận gộp, số đơn so với kỳ trước, và tiến độ kế hoạch tháng.
// Tính trên dữ liệu đã tải sẵn. calc = { orderCalc, planActual, planEffectiveTarget }.
import React from "react";
import { TrendingUp, TrendingDown, Minus, Target } from "lucide-react";
import "./kpi.css";

const vnd = (n) => (Math.round(Number(n)) || 0).toLocaleString("vi-VN") + "đ";
const short = (n) => { const a = Math.abs(n); return a >= 1e9 ? (n / 1e9).toFixed(2).replace(/\.?0+$/, "") + " tỷ" : a >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, "") + " tr" : vnd(n); };
const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

function Delta({ cur, prev, label }) {
  if (!prev) return <span className="kp-d n"><Minus size={13} /> {label}: chưa có số</span>;
  const pct = ((cur - prev) / Math.abs(prev)) * 100;
  const up = pct >= 0;
  return <span className={"kp-d " + (Math.abs(pct) < 0.5 ? "n" : up ? "u" : "d")}>{Math.abs(pct) < 0.5 ? <Minus size={13} /> : up ? <TrendingUp size={13} /> : <TrendingDown size={13} />} {up ? "+" : ""}{pct.toFixed(0)}% {label}</span>;
}

export default function KpiPanel({ orders, products, plans, calc, todayCounts, onPlans }) {
  const live = orders.filter((o) => o.status !== "cancelled");
  const cost = (o) => o.items.reduce((n, it) => n + (Number(it.qty) || 0) * (products.find((p) => p.id === it.productId)?.costPrice || 0), 0);
  const sum = (list, f) => list.reduce((n, o) => n + f(o), 0);
  const now = new Date();
  const today = dayKey(now), yest = dayKey(new Date(now.getTime() - 864e5));
  const ym = (d) => dayKey(d).slice(0, 7);
  const thisM = ym(now), lastMDate = new Date(now.getFullYear(), now.getMonth() - 1, 1), lastM = ym(lastMDate);
  const dom = now.getDate();
  // Cùng kỳ tháng trước: từ ngày 1 tới cùng ngày trong tháng (so công bằng khi tháng chưa hết).
  const inThisM = live.filter((o) => ym(o.createdAt) === thisM);
  const inLastM = live.filter((o) => ym(o.createdAt) === lastM && new Date(o.createdAt).getDate() <= dom);
  const tOrders = live.filter((o) => dayKey(o.createdAt) === today), yOrders = live.filter((o) => dayKey(o.createdAt) === yest);
  const rev = (o) => calc.orderCalc(o).payable;
  const k = {
    today: sum(tOrders, rev), yest: sum(yOrders, rev),
    rev: sum(inThisM, rev), revPrev: sum(inLastM, rev),
    profit: sum(inThisM, (o) => rev(o) - cost(o)), profitPrev: sum(inLastM, (o) => rev(o) - cost(o)),
    n: inThisM.length, nPrev: inLastM.length,
  };
  const margin = k.rev > 0 ? (k.profit / k.rev) * 100 : 0;
  const monthPlans = (plans || []).filter((p) => p.month === thisM && p.type === "sales").slice(0, 3);
  const daysIn = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const timePct = (dom / daysIn) * 100;

  return (
    <div className="kp">
      <div className="kp-tiles">
        <div className="kp-t"><span className="l">Doanh thu hôm nay</span><b>{vnd(k.today)}</b><Delta cur={k.today} prev={k.yest} label="so với hôm qua" />
          {todayCounts && <small>{todayCounts.newOrders} đơn mới · {todayCounts.returns} trả · {todayCounts.cancelled} huỷ</small>}</div>
        <div className="kp-t"><span className="l">Doanh thu tháng này</span><b>{short(k.rev)}</b><Delta cur={k.rev} prev={k.revPrev} label="cùng kỳ tháng trước" /><small>{k.n} đơn ({k.nPrev} đơn cùng kỳ)</small></div>
        <div className="kp-t"><span className="l">Lợi nhuận gộp tháng này</span><b style={{ color: k.profit < 0 ? "#C62828" : "#15803D" }}>{short(k.profit)}</b><Delta cur={k.profit} prev={k.profitPrev} label="cùng kỳ" /><small>Biên lợi nhuận {margin.toFixed(1)}% · theo giá nhập</small></div>
        <div className="kp-t kp-plan">
          <span className="l"><Target size={14} /> Kế hoạch tháng {now.getMonth() + 1}</span>
          {monthPlans.length === 0 ? (
            <><small style={{ marginTop: 6 }}>Chưa đặt mục tiêu doanh số tháng này.</small>{onPlans && <button type="button" onClick={onPlans}>Đặt kế hoạch</button>}</>
          ) : monthPlans.map((p) => {
            const actual = calc.planActual(p), target = calc.planEffectiveTarget(p) || 0, pct = target > 0 ? Math.min(100, (actual / target) * 100) : 0;
            const behind = pct < timePct - 10;
            return (
              <div key={p.id} className="kp-bar" title={`Đã qua ${timePct.toFixed(0)}% thời gian của tháng`}>
                <div className="t"><span>{p.scope === "company" ? "Toàn công ty" : p.scope === "category" ? p.targetCategory : "Sản phẩm"}{p.sellerName ? ` · ${p.sellerName}` : ""}</span><b className={behind ? "late" : ""}>{pct.toFixed(0)}%</b></div>
                <div className="track"><i style={{ width: pct + "%" }} className={behind ? "late" : ""} /><em style={{ left: timePct + "%" }} /></div>
                <small>{p.metric === "qty" ? `${actual} / ${target} cái` : `${short(actual)} / ${short(target)}`}{behind ? " · đang chậm so với thời gian" : ""}</small>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
