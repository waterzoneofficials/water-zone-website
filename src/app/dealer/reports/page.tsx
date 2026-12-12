"use client";

import { useState } from "react";
import { DataTableAvatar, type DataTableColumn } from "@/components/DataTable";

type ReportPeriod = "30d" | "quarter" | "year";

interface TerritoryMetric {
  id: string;
  area: string;
  engineer: string;
  units: number;
  targetUnits: number;
  rawTds: number;
  pureTds: number;
  amcRenewal: string;
  revenue: string;
  performance: "Top Performing" | "On Target" | "Growing";
}

const PERIOD_MULTIPLIER: Record<ReportPeriod, number> = {
  "30d": 1,
  quarter: 3,
  year: 11,
};

const PERIOD_LABELS: Record<ReportPeriod, string> = {
  "30d": "Last 30 Days",
  quarter: "This Quarter",
  year: "Full Year",
};

const BASE_TERRITORIES: TerritoryMetric[] = [
  {
    id: "TR-01",
    area: "Tatabad / Gandhipuram",
    engineer: "Murugan K.",
    units: 84,
    targetUnits: 90,
    rawTds: 640,
    pureTds: 9,
    amcRenewal: "96%",
    revenue: "₹14,28,000",
    performance: "Top Performing",
  },
  {
    id: "TR-02",
    area: "Saravanampatti",
    engineer: "Karthik S.",
    units: 62,
    targetUnits: 70,
    rawTds: 590,
    pureTds: 11,
    amcRenewal: "94%",
    revenue: "₹10,54,000",
    performance: "Top Performing",
  },
  {
    id: "TR-03",
    area: "Goundampalayam",
    engineer: "Vignesh R.",
    units: 54,
    targetUnits: 60,
    rawTds: 710,
    pureTds: 12,
    amcRenewal: "91%",
    revenue: "₹9,18,000",
    performance: "On Target",
  },
  {
    id: "TR-04",
    area: "Sulur & Kalangal",
    engineer: "Senthil P.",
    units: 48,
    targetUnits: 55,
    rawTds: 880,
    pureTds: 14,
    amcRenewal: "89%",
    revenue: "₹8,64,000",
    performance: "On Target",
  },
  {
    id: "TR-05",
    area: "Vadavalli & Perur",
    engineer: "Prakash M.",
    units: 39,
    targetUnits: 50,
    rawTds: 480,
    pureTds: 7,
    amcRenewal: "93%",
    revenue: "₹6,45,000",
    performance: "Growing",
  },
  {
    id: "TR-06",
    area: "Ramanathapuram",
    engineer: "Deepak V.",
    units: 28,
    targetUnits: 40,
    rawTds: 520,
    pureTds: 10,
    amcRenewal: "88%",
    revenue: "₹4,92,000",
    performance: "Growing",
  },
];

const CATEGORY_MIX = [
  { label: "Residential 9-Stage RO", share: "48%", dotClass: "df-dot-primary" },
  {
    label: "Industrial & Commercial Plants",
    share: "26%",
    dotClass: "df-dot-emerald",
  },
  { label: "AMC & Filter Renewals", share: "18%", dotClass: "df-dot-amber" },
  { label: "Whole-House Softeners", share: "8%", dotClass: "df-dot-sky" },
];

const PERFORMANCE_BADGE_MAP: Record<TerritoryMetric["performance"], string> = {
  "Top Performing": "df-pill-emerald",
  "On Target": "df-pill-blue",
  Growing: "df-pill-amber",
};

function parseRupeeValue(val: string): number {
  const num = Number.parseInt(val.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(num) ? 0 : num;
}

export default function DealerReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>("30d");
  const [searchQuery] = useState("");
  const [exportSuccess, setExportSuccess] = useState(false);

  const multiplier = PERIOD_MULTIPLIER[period];

  const scaledTerritories: TerritoryMetric[] = BASE_TERRITORIES.map((row) => {
    const scaledRevenue = parseRupeeValue(row.revenue) * multiplier;
    return {
      ...row,
      units: row.units * multiplier,
      targetUnits: row.targetUnits * multiplier,
      revenue: `₹${scaledRevenue.toLocaleString("en-IN")}`,
    };
  });

  const filteredTerritories = scaledTerritories.filter((row) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      row.area.toLowerCase().includes(q) ||
      row.engineer.toLowerCase().includes(q) ||
      row.performance.toLowerCase().includes(q)
    );
  });

  const totalUnits = scaledTerritories.reduce((sum, r) => sum + r.units, 0);
  const totalRevenue = scaledTerritories.reduce(
    (sum, r) => sum + parseRupeeValue(r.revenue),
    0
  );
  const avgPurityPct =
    period === "30d" ? "98.6%" : period === "quarter" ? "98.8%" : "99.1%";
  const avgSla =
    period === "30d" ? "18.4 Hrs" : period === "quarter" ? "17.2 Hrs" : "16.8 Hrs";

  function handleExportCsv() {
    const header = [
      "Territory",
      "Lead Engineer",
      "Units Installed",
      "Target Units",
      "Avg Raw TDS (PPM)",
      "Avg Pure TDS (PPM)",
      "AMC Renewal",
      "Revenue",
      "Performance",
    ];
    const rows = scaledTerritories.map((r) => [
      `"${r.area}"`,
      `"${r.engineer}"`,
      r.units,
      r.targetUnits,
      r.rawTds,
      r.pureTds,
      r.amcRenewal,
      `"${r.revenue}"`,
      r.performance,
    ]);
    const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\n"
    );

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `water-zone-report-${period}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  }

  const columns: DataTableColumn<TerritoryMetric>[] = [
    {
      key: "sno",
      header: "S.No",
      align: "center",
      className: "df-col-sno",
      headerClassName: "df-col-sno",
      render: (_row, index) => index + 1,
    },
    {
      key: "area",
      header: "Territory Hub",
      className: "df-cell-strong",
      render: (row) => row.area,
    },
    {
      key: "engineer",
      header: "Lead Engineer",
      render: (row, index) => (
        <DataTableAvatar name={row.engineer} index={index} />
      ),
    },
    {
      key: "units",
      header: "Units Installed",
      align: "center",
      className: "df-cell-id",
      render: (row) => `${row.units} / ${row.targetUnits}`,
    },
    {
      key: "tds",
      header: "Avg Purity (Raw → Pure)",
      align: "center",
      render: (row) => (
        <span className="df-tds-wrap">
          <span className="df-tds-raw">{row.rawTds} PPM</span> →{" "}
          <span className="df-tds-pure">{row.pureTds} PPM</span>
        </span>
      ),
    },
    {
      key: "amc",
      header: "AMC Renewal",
      align: "center",
      className: "df-cell-strong",
      render: (row) => row.amcRenewal,
    },
    {
      key: "revenue",
      header: "Revenue",
      className: "df-cell-bold",
      render: (row) => row.revenue,
    },
    {
      key: "performance",
      header: "Status",
      align: "center",
      render: (row) => (
        <span className={`df-pill ${PERFORMANCE_BADGE_MAP[row.performance]}`}>
          {row.performance}
        </span>
      ),
    },
  ];

  void columns;
  void filteredTerritories;

  const SUMMARY_CARDS = [
    {
      label: `Revenue (${PERIOD_LABELS[period]})`,
      value: `₹${(totalRevenue / 100000).toFixed(2)}L`,
      icon: "payments",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Units Installed",
      value: totalUnits,
      icon: "water_drop",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Avg. Purity Efficacy",
      value: avgPurityPct,
      icon: "verified",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Avg. Dispatch SLA",
      value: avgSla,
      icon: "schedule",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card-lg">
        <div>
          <h1 className="df-header-title">
            Analytics &amp; Service Quality Reports
          </h1>
          <p className="df-header-subtitle">
            Territory sales volume, customer retention KPIs, and water
            purification efficacy records.
          </p>
        </div>

        <div className="df-header-controls">
          <div className="df-period-tabs">
            {(["30d", "quarter", "year"] as ReportPeriod[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`df-period-tab ${
                  period === p ? "df-period-tab-active" : ""
                }`}
              >
                {PERIOD_LABELS[p]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="df-btn-primary df-btn-header-csv"
          >
            <span className="material-symbols-outlined df-ic-18">
              {exportSuccess ? "check" : "download"}
            </span>
            <span>{exportSuccess ? "CSV Exported!" : "Export CSV"}</span>
          </button>
        </div>
      </div>

      <div className="df-stats-grid">
        {SUMMARY_CARDS.map((card) => (
          <div key={card.label} className="df-stat-card">
            <div className={`df-stat-icon ${card.iconWrap}`}>
              <span className="material-symbols-outlined df-ic-21">
                {card.icon}
              </span>
            </div>

            <div>
              <p className="df-stat-label">{card.label}</p>
              <p className="df-stat-value">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="df-reports-grid">
        <div className="df-report-panel-main">
          <div className="df-panel-head">
            <div>
              <h2 className="df-panel-title">
                Coimbatore Zone Purifier Installations
              </h2>
              <p className="df-panel-sub">
                Achieved installations vs branch targets ({PERIOD_LABELS[period]})
              </p>
            </div>
            <span className="df-panel-badge">Target vs Actual</span>
          </div>

          <div className="df-progress-list">
            {scaledTerritories.map((row) => {
              const pct = Math.min(
                100,
                Math.max(0, Math.round((row.units / row.targetUnits) * 100))
              );
              return (
                <div key={row.id} className="df-progress-item">
                  <div className="df-progress-top">
                    <span className="df-progress-area">{row.area}</span>
                    <span className="df-progress-units">
                      {row.units} / {row.targetUnits} Units ({pct}%)
                    </span>
                  </div>
                  <div className="df-progress-track">
                    <div className={`df-progress-fill df-w-${pct}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="df-report-panel-side">
          <div>
            <h2 className="df-panel-title">
              Purity &amp; Revenue Composition
            </h2>
            <p className="df-panel-sub-wide">
              Verified spectrometer TDS reduction across 342 active installations
              in Coimbatore:
            </p>

            <div className="df-purity-box">
              <div>
                <span className="df-purity-val">{avgPurityPct}</span>
                <span className="df-purity-label">
                  Avg. Contaminant &amp; TDS Reduction
                </span>
              </div>
              <div className="df-purity-icon-wrap">
                <span className="material-symbols-outlined df-ic-24">
                  biotech
                </span>
              </div>
            </div>

            <div className="df-mix-list">
              {CATEGORY_MIX.map((cat) => (
                <div key={cat.label} className="df-mix-row">
                  <div className="df-mix-left">
                    <span className={`df-mix-dot ${cat.dotClass}`} />
                    <span className="df-mix-label">{cat.label}</span>
                  </div>
                  <span className="df-mix-share">{cat.share}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="df-btn-outline df-btn-full df-btn-sm"
          >
            <span className="material-symbols-outlined df-ic-16">print</span>
            <span>Print Executive Summary</span>
          </button>
        </div>
      </div>
    </div>
  );
}
