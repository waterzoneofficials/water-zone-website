"use client";

export default function DealerReportsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          Analytics &amp; Service Quality Reports
        </h1>
        <p className="text-sm text-gray-500 font-medium mt-0.5">
          Territory sales volume, customer retention KPIs, and water purification efficacy records.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Territory Unit Sales */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-base text-gray-900">
              Coimbatore Zone Purifier Installations
            </h3>
            <span className="text-xs font-bold text-primary-blue bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
              Target 100%
            </span>
          </div>

          <div className="space-y-4">
            {[
              { area: "Tatabad / Gandhipuram", units: 84, pct: "84%" },
              { area: "Saravanampatti", units: 62, pct: "62%" },
              { area: "Sulur & Kalangal", units: 48, pct: "48%" },
              { area: "Vadavalli & Perur", units: 39, pct: "39%" },
              { area: "Ramanathapuram", units: 28, pct: "28%" },
            ].map((row) => (
              <div key={row.area} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-700 font-semibold">{row.area}</span>
                  <span className="font-bold text-primary-blue">{row.units} Units</span>
                </div>
                <div className="w-full bg-blue-50 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary-blue to-blue-400 h-full rounded-full"
                    style={{ width: row.pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Purity & TDS Reduction KPI */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base text-gray-900 mb-2">
              Purity &amp; TDS Reduction Efficacy KPI
            </h3>
            <p className="text-xs text-gray-500 font-medium mb-4 leading-relaxed">
              Average laboratory &amp; on-site spectrometer readings recorded across 342 active water purification installations:
            </p>
            <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-100 text-center mb-4">
              <span className="text-4xl font-extrabold text-primary-blue block leading-none">
                98.6%
              </span>
              <span className="text-xs text-gray-600 font-bold mt-2 block">
                Average Contaminant &amp; Dissolved Solid Reduction
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => alert("Monthly territory audit exported to PDF!")}
            className="w-full py-3 rounded-xl bg-primary-blue hover:bg-blue-700 text-white font-bold text-xs transition-all cursor-pointer shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">download</span>
            <span>Download Monthly Territory Audit (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
