"use client";

import { useState } from "react";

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

const BASE_ZONES: TerritoryMetric[] = [
  {
    id: "FZ-01",
    area: "RS Puram / Lawley Road",
    engineer: "Suresh B.",
    units: 58,
    targetUnits: 65,
    rawTds: 610,
    pureTds: 10,
    amcRenewal: "95%",
    revenue: "₹9,85,000",
  },
  {
    id: "FZ-02",
    area: "Peelamedu / Avinashi Rd",
    engineer: "Arun Kumar",
    units: 49,
    targetUnits: 55,
    rawTds: 540,
    pureTds: 11,
    amcRenewal: "93%",
    revenue: "₹8,32,000",
  },
  {
    id: "FZ-03",
    area: "Saibaba Colony",
    engineer: "Suresh B.",
    units: 41,
    targetUnits: 45,
    rawTds: 530,
    pureTds: 9,
    amcRenewal: "91%",
    revenue: "₹6,94,000",
  },
  {
    id: "FZ-04",
    area: "Kurichi & Kuniyamuthur",
    engineer: "Manoj R.",
    units: 34,
    targetUnits: 40,
    rawTds: 890,
    pureTds: 14,
    amcRenewal: "89%",
    revenue: "₹5,78,000",
  },
];

const CATEGORY_MIX = [
  { label: "Residential 9-Stage RO", share: "52%", dotClass: "df-dot-primary" },
  {
    label: "Industrial & Commercial Plants",
    share: "22%",
    dotClass: "df-dot-emerald",
  },
  { label: "AMC & Filter Renewals", share: "18%", dotClass: "df-dot-amber" },
  { label: "Whole-House Softeners", share: "8%", dotClass: "df-dot-sky" },
];

function parseRupeeValue(val: string): number {
  const num = Number.parseInt(val.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(num) ? 0 : num;
}

export default function FranchiseReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>("30d");
  const [exportSuccess, setExportSuccess] = useState(false);

  const multiplier = PERIOD_MULTIPLIER[period];

  const scaledTerritories: TerritoryMetric[] = BASE_ZONES.map((row) => {
    const scaledRevenue = parseRupeeValue(row.revenue) * multiplier;
    return {
      ...row,
      units: row.units * multiplier,
      targetUnits: row.targetUnits * multiplier,
      revenue: `₹${scaledRevenue.toLocaleString("en-IN")}`,
    };
  });

  const totalUnits = scaledTerritories.reduce((sum, r) => sum + r.units, 0);
  const totalRevenue = scaledTerritories.reduce(
    (sum, r) => sum + parseRupeeValue(r.revenue),
    0
  );
  const avgPurityPct =
    period === "30d" ? "98.5%" : period === "quarter" ? "98.7%" : "99.0%";
  const avgSla =
    period === "30d" ? "19.2 Hrs" : period === "quarter" ? "18.1 Hrs" : "17.4 Hrs";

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
    ]);
    const csvContent = [header.join(","), ...rows.map((r) => r.join(","))].join(
      "\n"
    );

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `water-zone-franchise-report-${period}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  }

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
            Franchise Analytics &amp; Quality Reports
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
                Franchise Zone Purifier Installations
              </h2>
              <p className="df-panel-sub">
                Achieved installations vs targets ({PERIOD_LABELS[period]})
              </p>
            </div>
            <span className="df-panel-badge">Target vs Actual</span>
          </div>

          <div className="df-progress-list">
            {scaledTerritories.map((row) => {
              const pct = Math.min(
                100,
                Math.round((row.units / row.targetUnits) * 100)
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
            <h2 className="df-panel-title">Purity &amp; Revenue Composition</h2>
            <p className="df-panel-sub-wide">
              Verified spectrometer TDS reduction across active franchise
              installations:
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
