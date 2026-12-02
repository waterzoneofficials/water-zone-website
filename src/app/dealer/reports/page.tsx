"use client";

import { useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";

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
  { label: "Residential 9-Stage RO", share: "48%", color: "bg-primary-blue" },
  { label: "Industrial & Commercial Plants", share: "26%", color: "bg-emerald-500" },
  { label: "AMC & Filter Renewals", share: "18%", color: "bg-amber-500" },
  { label: "Whole-House Softeners", share: "8%", color: "bg-sky-500" },
];

const PERFORMANCE_BADGE_MAP: Record<TerritoryMetric["performance"], string> = {
  "Top Performing": "bg-emerald-50 text-emerald-700",
  "On Target": "bg-blue-50 text-blue-700",
  Growing: "bg-amber-50 text-amber-700",
};

function parseRupeeValue(val: string): number {
  const num = Number.parseInt(val.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(num) ? 0 : num;
}

export default function DealerReportsPage() {
  const [period, setPeriod] = useState<ReportPeriod>("30d");
  const [searchQuery, setSearchQuery] = useState("");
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
      className: "text-slate-500 font-medium w-16",
      headerClassName: "w-16",
      render: (_row, index) => index + 1,
    },
    {
      key: "area",
      header: "Territory Hub",
      className: "font-semibold text-slate-900",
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
      className: "font-semibold text-primary-blue",
      render: (row) => `${row.units} / ${row.targetUnits}`,
    },
    {
      key: "tds",
      header: "Avg Purity (Raw → Pure)",
      align: "center",
      render: (row) => (
        <span className="text-xs font-semibold text-slate-700">
          <span className="text-rose-500">{row.rawTds} PPM</span> →{" "}
          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
            {row.pureTds} PPM
          </span>
        </span>
      ),
    },
    {
      key: "amc",
      header: "AMC Renewal",
      align: "center",
      className: "font-semibold text-slate-800",
      render: (row) => row.amcRenewal,
    },
    {
      key: "revenue",
      header: "Revenue",
      className: "font-bold text-slate-900",
      render: (row) => row.revenue,
    },
    {
      key: "performance",
      header: "Status",
      align: "center",
      render: (row) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${PERFORMANCE_BADGE_MAP[row.performance]
            }`}
        >
          {row.performance}
        </span>
      ),
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: `Revenue (${PERIOD_LABELS[period]})`,
      value: `₹${(totalRevenue / 100000).toFixed(2)}L`,
      icon: "payments",
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Units Installed",
      value: totalUnits,
      icon: "water_drop",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Avg. Purity Efficacy",
      value: avgPurityPct,
      icon: "verified",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "Avg. Dispatch SLA",
      value: avgSla,
      icon: "schedule",
      iconWrap: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Analytics &amp; Service Quality Reports
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Territory sales volume, customer retention KPIs, and water
            purification efficacy records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Period Switcher */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/70">
            {(["30d", "quarter", "year"] as ReportPeriod[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${period === p
                  ? "bg-white text-primary-blue shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                {PERIOD_LABELS[p]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {exportSuccess ? "check" : "download"}
            </span>
            <span>{exportSuccess ? "CSV Exported!" : "Export CSV"}</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {SUMMARY_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-5 flex flex-col justify-between gap-4"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconWrap}`}
            >
              <span className="material-symbols-outlined text-[21px]">
                {card.icon}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                {card.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* 2-Column Analytical Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Territory Installations Progress */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-base text-slate-900">
                Coimbatore Zone Purifier Installations
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Achieved installations vs branch targets ({PERIOD_LABELS[period]})
              </p>
            </div>
            <span className="text-xs font-semibold text-primary-blue bg-blue-50 px-3 py-1 rounded-full">
              Target vs Actual
            </span>
          </div>

          <div className="space-y-4">
            {scaledTerritories.map((row) => {
              const pct = Math.min(
                100,
                Math.round((row.units / row.targetUnits) * 100)
              );
              return (
                <div key={row.id} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-700 font-semibold">
                      {row.area}
                    </span>
                    <span className="font-semibold text-primary-blue">
                      {row.units} / {row.targetUnits} Units ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary-blue to-blue-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Purity Efficacy & Product Mix */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-bold text-base text-slate-900 mb-1">
              Purity &amp; Revenue Composition
            </h2>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed">
              Verified spectrometer TDS reduction across 342 active installations
              in Coimbatore:
            </p>

            <div className="p-5 rounded-2xl bg-[#F4F8FF] border border-blue-100 flex items-center justify-between mb-5">
              <div>
                <span className="text-3xl font-extrabold text-primary-blue block leading-none">
                  {avgPurityPct}
                </span>
                <span className="text-xs text-slate-600 font-semibold mt-1.5 block">
                  Avg. Contaminant &amp; TDS Reduction
                </span>
              </div>
              <div className="w-11 h-11 rounded-xl bg-white border border-blue-100 text-primary-blue flex items-center justify-center shadow-2xs">
                <span className="material-symbols-outlined text-2xl">
                  biotech
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {CATEGORY_MIX.map((cat) => (
                <div
                  key={cat.label}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${cat.color}`}
                    />
                    <span className="font-medium text-slate-700">
                      {cat.label}
                    </span>
                  </div>
                  <span className="font-bold text-slate-900">{cat.share}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">print</span>
            <span>Print Executive Summary</span>
          </button>
        </div>
      </div>
    </div>
  );
}
