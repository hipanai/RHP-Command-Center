import { useState, useEffect, useRef } from "react";

const NAVY = "#1B2A4A";
const ACCENT = "#D4A84B";
const DARK_BG = "#0F1923";
const CARD_BG = "#162231";
const CARD_BG2 = "#1A2940";
const SUCCESS = "#34D399";
const WARNING = "#FBBF24";
const DANGER = "#F87171";
const MUTED = "#8899AA";
const TEXT = "#E2E8F0";

const stages = [
  { name: "Deal Closed", count: 12, value: "$384K", color: "#6366F1" },
  { name: "Docs Uploaded", count: 8, value: "$256K", color: "#8B5CF6" },
  { name: "Paid", count: 15, value: "$480K", color: "#3B82F6" },
  { name: "In Transit", count: 22, value: "$704K", color: "#06B6D4" },
  { name: "At Yard", count: 18, value: "$576K", color: "#14B8A6" },
  { name: "Released", count: 9, value: "$288K", color: "#10B981" },
  { name: "At Auction", count: 14, value: "$448K", color: ACCENT },
  { name: "Sold", count: 31, value: "$992K", color: SUCCESS },
];

const vehicles = [
  { vin: "1HGCG5655WA...027", year: 2024, make: "Honda", model: "Accord Sport", stage: "In Transit", days: 12, capital: "$32,400", docs: 85, risk: "low" },
  { vin: "5YJ3E1EA8LF...115", year: 2024, make: "Tesla", model: "Model 3 LR", stage: "At Yard", days: 28, capital: "$41,200", docs: 100, risk: "medium" },
  { vin: "WBA8E9C50JA...891", year: 2023, make: "BMW", model: "330i xDrive", stage: "Docs Uploaded", days: 5, capital: "$38,700", docs: 60, risk: "low" },
  { vin: "1C4RJFBG5LC...402", year: 2024, make: "Jeep", model: "Grand Cherokee", stage: "In Transit", days: 18, capital: "$44,100", docs: 100, risk: "high" },
  { vin: "3MW5R1J04M8...553", year: 2023, make: "BMW", model: "M340i", stage: "At Auction", days: 35, capital: "$52,800", docs: 100, risk: "high" },
  { vin: "JTDKN3DU5A0...667", year: 2024, make: "Toyota", model: "Camry SE", stage: "Paid", days: 3, capital: "$28,900", docs: 90, risk: "low" },
  { vin: "1N4BL4BV4LC...234", year: 2023, make: "Nissan", model: "Altima SR", stage: "Deal Closed", days: 1, capital: "$26,300", docs: 40, risk: "low" },
  { vin: "2T1BURHE6JC...789", year: 2024, make: "Toyota", model: "Corolla LE", stage: "Released", days: 22, capital: "$24,500", docs: 100, risk: "low" },
];

const alerts = [
  { type: "danger", icon: "⚠", msg: "BMW M340i aging 35 days — capital at risk ($52.8K)", time: "2m ago" },
  { type: "warning", icon: "📋", msg: "Jeep Grand Cherokee — transit delayed, 18 days in route", time: "14m ago" },
  { type: "warning", icon: "📄", msg: "Honda Accord — missing title document (85% complete)", time: "1h ago" },
  { type: "info", icon: "✅", msg: "Toyota Camry SE — payment confirmed, moved to Paid", time: "2h ago" },
  { type: "info", icon: "🏁", msg: "3 vehicles released to auction this week", time: "5h ago" },
  { type: "danger", icon: "🔔", msg: "Tesla Model 3 — active recall detected (NHTSA #24V-418)", time: "6h ago" },
];

function KPICard({ label, value, sub, trend, trendUp, delay }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), delay || 0); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      background: `linear-gradient(135deg, ${CARD_BG} 0%, ${CARD_BG2} 100%)`,
      borderRadius: 14, padding: "22px 24px", border: `1px solid rgba(255,255,255,0.06)`,
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "all 0.5s cubic-bezier(0.4,0,0.2,1)",
      position: "relative", overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right, ${ACCENT}10, transparent)`, borderRadius: "0 14px 0 0" }} />
      <div style={{ fontSize: 12, color: MUTED, textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: TEXT, letterSpacing: -0.5, fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
        {trend && <span style={{ fontSize: 12, color: trendUp ? SUCCESS : DANGER, fontWeight: 700 }}>{trendUp ? "▲" : "▼"} {trend}</span>}
        {sub && <span style={{ fontSize: 12, color: MUTED }}>{sub}</span>}
      </div>
    </div>
  );
}

function PipelineBar() {
  const total = stages.reduce((a, s) => a + s.count, 0);
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{ background: CARD_BG, borderRadius: 14, padding: 24, border: `1px solid rgba(255,255,255,0.06)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: TEXT, letterSpacing: 0.5 }}>Vehicle Pipeline</div>
        <div style={{ fontSize: 12, color: MUTED }}>{total} total vehicles</div>
      </div>
      <div style={{ display: "flex", borderRadius: 8, overflow: "hidden", height: 36, gap: 2 }}>
        {stages.map((s, i) => (
          <div key={i}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
            style={{
              flex: s.count, background: hovered === i ? s.color : `${s.color}CC`,
              transition: "all 0.3s", cursor: "pointer", position: "relative",
              transform: hovered === i ? "scaleY(1.15)" : "scaleY(1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "#fff",
              minWidth: s.count > 2 ? 32 : 20
            }}>
            {s.count}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 20px", marginTop: 16 }}>
        {stages.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", opacity: hovered !== null && hovered !== i ? 0.4 : 1, transition: "opacity 0.3s" }}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color }} />
            <span style={{ fontSize: 11, color: MUTED }}>{s.name}</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: TEXT }}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CapitalChart() {
  const data = [
    { month: "Sep", value: 2.1 }, { month: "Oct", value: 2.8 }, { month: "Nov", value: 3.2 },
    { month: "Dec", value: 2.9 }, { month: "Jan", value: 3.6 }, { month: "Feb", value: 4.1 }
  ];
  const max = Math.max(...data.map(d => d.value));
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 600); return () => clearTimeout(t); }, []);
  
  return (
    <div style={{ background: CARD_BG, borderRadius: 14, padding: 24, border: `1px solid rgba(255,255,255,0.06)` }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: TEXT, marginBottom: 4 }}>Capital Deployed</div>
      <div style={{ fontSize: 12, color: MUTED, marginBottom: 20 }}>Monthly trend (millions)</div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140, paddingBottom: 24, position: "relative" }}>
        {data.map((d, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: ACCENT, opacity: animated ? 1 : 0, transition: `opacity 0.4s ${i * 0.1}s` }}>${d.value}M</span>
            <div style={{
              width: "100%", maxWidth: 40,
              height: animated ? `${(d.value / max) * 100}px` : 0,
              background: `linear-gradient(180deg, ${ACCENT}, ${ACCENT}66)`,
              borderRadius: "6px 6px 3px 3px",
              transition: `height 0.8s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`
            }} />
            <span style={{ fontSize: 11, color: MUTED }}>{d.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RiskPanel() {
  const risks = [
    { label: "Aging > 30 days", count: 3, severity: "high", color: DANGER },
    { label: "Missing Documents", count: 5, severity: "medium", color: WARNING },
    { label: "Active Recalls", count: 1, severity: "high", color: DANGER },
    { label: "Transit Delayed", count: 2, severity: "medium", color: WARNING },
  ];
  return (
    <div style={{ background: CARD_BG, borderRadius: 14, padding: 24, border: `1px solid rgba(255,255,255,0.06)` }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: TEXT, marginBottom: 16 }}>Risk Alerts</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {risks.map((r, i) => (
          <div key={i} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px 14px", borderRadius: 10,
            background: `${r.color}10`, border: `1px solid ${r.color}30`
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.color, boxShadow: `0 0 8px ${r.color}80` }} />
              <span style={{ fontSize: 13, color: TEXT }}>{r.label}</span>
            </div>
            <div style={{
              background: `${r.color}25`, color: r.color, padding: "3px 12px",
              borderRadius: 20, fontSize: 13, fontWeight: 800,
              fontFamily: "'JetBrains Mono', monospace"
            }}>{r.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VehicleTable({ filter }) {
  const [sortCol, setSortCol] = useState("days");
  const [sortDir, setSortDir] = useState(-1);

  const filtered = vehicles
    .filter(v => filter === "All" || v.stage === filter)
    .sort((a, b) => {
      if (sortCol === "days") return (a.days - b.days) * sortDir;
      if (sortCol === "docs") return (a.docs - b.docs) * sortDir;
      return 0;
    });

  const cols = [
    { key: "vin", label: "VIN", w: "16%" },
    { key: "vehicle", label: "Vehicle", w: "20%" },
    { key: "stage", label: "Stage", w: "15%" },
    { key: "days", label: "Days", w: "10%", sortable: true },
    { key: "capital", label: "Capital", w: "13%" },
    { key: "docs", label: "Docs", w: "13%", sortable: true },
    { key: "risk", label: "Risk", w: "13%" },
  ];

  const stageColor = (s) => {
    const found = stages.find(st => st.name === s);
    return found ? found.color : MUTED;
  };

  const handleSort = (col) => {
    if (col === sortCol) setSortDir(d => d * -1);
    else { setSortCol(col); setSortDir(-1); }
  };

  return (
    <div style={{ background: CARD_BG, borderRadius: 14, padding: 24, border: `1px solid rgba(255,255,255,0.06)`, overflowX: "auto" }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: TEXT, marginBottom: 16 }}>Vehicle Inventory</div>
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
        <thead>
          <tr>
            {cols.map(c => (
              <th key={c.key} onClick={() => c.sortable && handleSort(c.key)} style={{
                textAlign: "left", padding: "10px 12px", fontSize: 11, color: MUTED,
                textTransform: "uppercase", letterSpacing: 1.2, fontWeight: 600,
                borderBottom: `1px solid rgba(255,255,255,0.06)`,
                cursor: c.sortable ? "pointer" : "default", width: c.w, whiteSpace: "nowrap"
              }}>
                {c.label} {c.sortable && sortCol === c.key ? (sortDir === 1 ? "▲" : "▼") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((v, i) => (
            <tr key={i} style={{ borderBottom: `1px solid rgba(255,255,255,0.03)` }}>
              <td style={{ padding: "12px", fontSize: 12, color: MUTED, fontFamily: "'JetBrains Mono', monospace" }}>{v.vin}</td>
              <td style={{ padding: "12px" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: TEXT }}>{v.year} {v.make}</div>
                <div style={{ fontSize: 11, color: MUTED }}>{v.model}</div>
              </td>
              <td style={{ padding: "12px" }}>
                <span style={{
                  display: "inline-block", padding: "3px 10px", borderRadius: 6,
                  fontSize: 11, fontWeight: 700, color: stageColor(v.stage),
                  background: `${stageColor(v.stage)}18`, border: `1px solid ${stageColor(v.stage)}30`
                }}>{v.stage}</span>
              </td>
              <td style={{ padding: "12px", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: v.days > 25 ? DANGER : v.days > 14 ? WARNING : TEXT }}>{v.days}d</td>
              <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: TEXT }}>{v.capital}</td>
              <td style={{ padding: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.08)", maxWidth: 60 }}>
                    <div style={{ height: "100%", borderRadius: 3, width: `${v.docs}%`, background: v.docs === 100 ? SUCCESS : WARNING, transition: "width 0.6s" }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: v.docs === 100 ? SUCCESS : WARNING, fontFamily: "'JetBrains Mono', monospace" }}>{v.docs}%</span>
                </div>
              </td>
              <td style={{ padding: "12px" }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: v.risk === "high" ? `${DANGER}20` : v.risk === "medium" ? `${WARNING}20` : `${SUCCESS}20`,
                  fontSize: 10
                }}>
                  {v.risk === "high" ? "🔴" : v.risk === "medium" ? "🟡" : "🟢"}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AlertFeed() {
  return (
    <div style={{ background: CARD_BG, borderRadius: 14, padding: 24, border: `1px solid rgba(255,255,255,0.06)` }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: TEXT, marginBottom: 16 }}>Live Activity</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {alerts.map((a, i) => (
          <div key={i} style={{
            display: "flex", gap: 12, padding: "10px 12px", borderRadius: 10,
            background: a.type === "danger" ? "rgba(248,113,113,0.06)" : a.type === "warning" ? "rgba(251,191,36,0.04)" : "rgba(52,211,153,0.04)",
            borderLeft: `3px solid ${a.type === "danger" ? DANGER : a.type === "warning" ? WARNING : SUCCESS}`
          }}>
            <span style={{ fontSize: 16 }}>{a.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: TEXT, lineHeight: 1.4 }}>{a.msg}</div>
              <div style={{ fontSize: 10, color: MUTED, marginTop: 3 }}>{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function RHPCommandCenter() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [stageFilter, setStageFilter] = useState("All");
  const tabs = ["Dashboard", "Vehicles", "Intake", "Reports"];

  return (
    <div style={{
      background: DARK_BG, minHeight: "100vh", color: TEXT,
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{
        background: `linear-gradient(90deg, ${NAVY} 0%, ${DARK_BG} 100%)`,
        padding: "0 32px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: `1px solid rgba(255,255,255,0.06)`
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${ACCENT}, #B8862D)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 900, color: NAVY
          }}>R</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: TEXT, letterSpacing: 1 }}>RHP COMMAND CENTER</div>
            <div style={{ fontSize: 10, color: MUTED, letterSpacing: 2, textTransform: "uppercase" }}>Inventory Automation System</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: "8px 18px", borderRadius: 8, border: "none", cursor: "pointer",
              fontSize: 13, fontWeight: 600, transition: "all 0.2s",
              background: activeTab === t ? `${ACCENT}20` : "transparent",
              color: activeTab === t ? ACCENT : MUTED
            }}>{t}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            position: "relative", width: 36, height: 36, borderRadius: 8,
            background: "rgba(255,255,255,0.05)", display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", fontSize: 16
          }}>
            🔔
            <div style={{
              position: "absolute", top: -2, right: -2, width: 16, height: 16, borderRadius: "50%",
              background: DANGER, fontSize: 9, fontWeight: 800, color: "#fff",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>3</div>
          </div>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: `linear-gradient(135deg, ${ACCENT}40, ${NAVY})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: ACCENT, cursor: "pointer"
          }}>CW</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "24px 32px", maxWidth: 1400, margin: "0 auto" }}>

        {/* KPI Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
          <KPICard label="Total Vehicles" value="129" sub="active in pipeline" trend="12%" trendUp delay={0} />
          <KPICard label="Capital Deployed" value="$4.13M" sub="across all stages" trend="8.2%" trendUp delay={100} />
          <KPICard label="Avg Days to Auction" value="18.4d" sub="target: 21 days" trend="2.1d" trendUp delay={200} />
          <KPICard label="Doc Completion" value="87%" sub="across active vehicles" trend="3%" trendUp delay={300} />
        </div>

        {/* Pipeline + Capital Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          <PipelineBar />
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 16 }}>
            <CapitalChart />
            <RiskPanel />
          </div>
        </div>

        {/* Stage Filter */}
        <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
          {["All", ...stages.map(s => s.name)].map(s => (
            <button key={s} onClick={() => setStageFilter(s)} style={{
              padding: "6px 14px", borderRadius: 6, border: `1px solid ${stageFilter === s ? ACCENT : "rgba(255,255,255,0.08)"}`,
              background: stageFilter === s ? `${ACCENT}15` : "transparent",
              color: stageFilter === s ? ACCENT : MUTED,
              fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s"
            }}>{s}</button>
          ))}
        </div>

        {/* Table + Activity */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
          <VehicleTable filter={stageFilter} />
          <AlertFeed />
        </div>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "32px 0 16px", borderTop: `1px solid rgba(255,255,255,0.04)`, marginTop: 32 }}>
          <span style={{ fontSize: 11, color: `${MUTED}80`, letterSpacing: 1 }}>RHP MOTORCAR GROUP  ·  COMMAND CENTER  ·  MOCKUP v1.0</span>
        </div>
      </div>
    </div>
  );
}
