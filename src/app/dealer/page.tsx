"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FOLLOWUP_ITEMS,
  INSTALLATION_QUEUE,
  INVOICES_DATA,
  DEALER_IMAGES_DATA,
} from "./dealerData";

// 12-Month Sales Rupee Data (Target vs Actual)
interface MonthSalesRecord {
  month: string;
  targetRupees: number;
  actualRupees: number;
  targetFormatted: string;
  actualFormatted: string;
  installations: number;
}

const MONTHLY_SALES_RUPEES: MonthSalesRecord[] = [
  {
    month: "Jan",
    targetRupees: 350000,
    actualRupees: 385000,
    targetFormatted: "₹3.50L",
    actualFormatted: "₹3.85L",
    installations: 28,
  },
  {
    month: "Feb",
    targetRupees: 380000,
    actualRupees: 420000,
    targetFormatted: "₹3.80L",
    actualFormatted: "₹4.20L",
    installations: 34,
  },
  {
    month: "Mar",
    targetRupees: 450000,
    actualRupees: 510000,
    targetFormatted: "₹4.50L",
    actualFormatted: "₹5.10L",
    installations: 42,
  },
  {
    month: "Apr",
    targetRupees: 420000,
    actualRupees: 460000,
    targetFormatted: "₹4.20L",
    actualFormatted: "₹4.60L",
    installations: 38,
  },
  {
    month: "May",
    targetRupees: 480000,
    actualRupees: 540000,
    targetFormatted: "₹4.80L",
    actualFormatted: "₹5.40L",
    installations: 45,
  },
  {
    month: "Jun",
    targetRupees: 520000,
    actualRupees: 610000,
    targetFormatted: "₹5.20L",
    actualFormatted: "₹6.10L",
    installations: 50,
  },
  {
    month: "Jul",
    targetRupees: 460000,
    actualRupees: 530000,
    targetFormatted: "₹4.60L",
    actualFormatted: "₹5.30L",
    installations: 44,
  },
  {
    month: "Aug",
    targetRupees: 500000,
    actualRupees: 580000,
    targetFormatted: "₹5.00L",
    actualFormatted: "₹5.80L",
    installations: 48,
  },
  {
    month: "Sep",
    targetRupees: 550000,
    actualRupees: 640000,
    targetFormatted: "₹5.50L",
    actualFormatted: "₹6.40L",
    installations: 52,
  },
  {
    month: "Oct",
    targetRupees: 600000,
    actualRupees: 710000,
    targetFormatted: "₹6.00L",
    actualFormatted: "₹7.10L",
    installations: 58,
  },
  {
    month: "Nov",
    targetRupees: 680000,
    actualRupees: 790000,
    targetFormatted: "₹6.80L",
    actualFormatted: "₹7.90L",
    installations: 64,
  },
  {
    month: "Dec",
    targetRupees: 450000,
    actualRupees: 495000,
    targetFormatted: "₹4.50L",
    actualFormatted: "₹4.95L",
    installations: 37,
  },
];

// Max scale value for ₹8.0 Lakhs
const MAX_CHART_VALUE = 800000;

// Today's Follow-ups List Data
const TODAY_FOLLOWUPS = [
  {
    id: "TF-101",
    customer: "Sri Lakshmi Textiles Ltd",
    contact: "+91 98941 77650",
    area: "Sulur Industrial Area, Coimbatore",
    system: "HydroGenesis Master (Whole House RO)",
    reason: "Commercial Membrane Replacement & TDS Check",
    scheduledTime: "11:30 AM",
    priority: "Urgent",
    priorityColor: "bg-red-50 text-red-700 border-red-200",
    technician: "Murugan K.",
    note: "TDS increased to 45 ppm. Water softening resin regeneration required.",
  },
  {
    id: "TF-102",
    customer: "Cafe Artisan Roasters",
    contact: "+91 98430 44512",
    area: "Ramanathapuram, Coimbatore",
    system: "Barista Edition Specialty RO 100 LPH",
    reason: "Annual AMC Renewal & TDS Sensor Calibration",
    scheduledTime: "02:45 PM",
    priority: "High",
    priorityColor: "bg-amber-50 text-amber-700 border-amber-200",
    technician: "Karthik S.",
    note: "Contract renewal pending. Espresso machine boiler requires <10 TDS.",
  },
  {
    id: "TF-103",
    customer: "Kovai Tech Academy",
    contact: "+91 97890 22345",
    area: "Saravanampatti IT Corridor, Coimbatore",
    system: "Arctic Stream Bottleless Cooler (2 Units)",
    reason: "6-Month Sediment & Activated Carbon Filter Service",
    scheduledTime: "05:15 PM",
    priority: "Scheduled",
    priorityColor: "bg-blue-50 text-blue-700 border-blue-200",
    technician: "Senthil Nathan",
    note: "Routine preventive service. Dispensers sanitized and inspected.",
  },
];

export default function DealerDashboardPage() {
  const [hoveredMonth, setHoveredMonth] = useState<MonthSalesRecord | null>(null);

  // Total Annual Revenue calculation
  const totalActualRupees = MONTHLY_SALES_RUPEES.reduce(
    (sum, m) => sum + m.actualRupees,
    0
  );
  const totalTargetRupees = MONTHLY_SALES_RUPEES.reduce(
    (sum, m) => sum + m.targetRupees,
    0
  );
  const totalInvoicedAmount = INVOICES_DATA.reduce((sum, inv) => {
    const num = parseInt(inv.amount.replace(/[^0-9]/g, ""), 10) || 0;
    return sum + num;
  }, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">

      {/* ═══════════════════════════════════════════
          COUNT CARDS: SIMPLE & PROFESSIONAL LOOK
          ═══════════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Customers */}
        <Link
          href="/dealer/customers"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Customers
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-primary-blue flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">group</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">342</h3>
            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
              318 Active Subscriptions
            </p>
          </div>
        </Link>

        {/* Card 2: Follow-ups */}
        <Link
          href="/dealer/followups"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Follow-ups
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">phone_in_talk</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
              {FOLLOWUP_ITEMS.length + 10}
            </h3>
            <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
              3 Scheduled for Today
            </p>
          </div>
        </Link>

        {/* Card 3: Installations */}
        <Link
          href="/dealer/installations"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Installations
            </span>
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">engineering</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
              {INSTALLATION_QUEUE.length + 5} Active
            </h3>
            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
              540 Completed YTD
            </p>
          </div>
        </Link>

        {/* Card 4: Invoices */}
        <Link
          href="/dealer/invoices"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Invoices
            </span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">receipt_long</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
              ₹{(totalInvoicedAmount / 1000).toFixed(1)}k
            </h3>
            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
              {INVOICES_DATA.length} Invoices Billed
            </p>
          </div>
        </Link>

        {/* Card 5: Media Images */}
        <Link
          href="/dealer/images"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Media Assets
            </span>
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">photo_library</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
              {DEALER_IMAGES_DATA.length} Assets
            </h3>
            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
              Verified Installations
            </p>
          </div>
        </Link>

        {/* Card 6: Reports & Purity */}
        <Link
          href="/dealer/reports"
          className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-300 hover:shadow-md transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Purity Audit
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-lg">analytics</span>
            </div>
          </div>
          <div className="mt-3">
            <h3 className="text-2xl font-bold text-gray-900 tracking-tight">98.6%</h3>
            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
              5 Territory Zones
            </p>
          </div>
        </Link>
      </div>

      {/* ═══════════════════════════════════════════
          12-MONTH SALES RUPEE BAR CHART (Gradient Bar Chart UI Style)
          ═══════════════════════════════════════════ */}
      <div className="bg-white p-4 sm:p-7 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
        {/* Chart Header & Legend */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900">
                12-Month Sales Performance (₹ Rupee)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                FY 2024
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Monthly revenue in Rupees compared to franchise sales targets across Coimbatore.
            </p>
          </div>

          {/* Metric Summary & Legend Badges */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span
                className="w-3.5 h-3.5 rounded-xs"
                style={{
                  background:
                    "linear-gradient(to top, #047857 0%, #10b981 50%, #facc15 100%)",
                }}
              />
              <span className="text-xs font-semibold text-gray-600">
                Target Sales (₹)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="w-3.5 h-3.5 rounded-xs"
                style={{
                  background:
                    "linear-gradient(to top, #eab308 0%, #f97316 50%, #ef4444 100%)",
                }}
              />
              <span className="text-xs font-semibold text-gray-600">
                Actual Sales (₹)
              </span>
            </div>

            <div className="sm:pl-3 sm:border-l sm:border-gray-200 text-xs font-bold text-gray-900">
              Total:{" "}
              <span className="text-primary-blue">
                ₹{(totalActualRupees / 100000).toFixed(2)} Lakhs
              </span>
            </div>
          </div>
        </div>

        {/* Hovered Month Quick Inspect Bar */}
        <div className="min-h-[30px] my-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 py-2 sm:py-1.5 rounded-xl bg-gray-50/80 border border-gray-100 text-xs">
          {hoveredMonth ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold text-gray-700">
              <span className="font-bold text-primary-blue">{hoveredMonth.month} 2024:</span>
              <span className="text-emerald-700">
                Target: {hoveredMonth.targetFormatted}
              </span>
              <span className="text-rose-600">
                Actual Sales: {hoveredMonth.actualFormatted}
              </span>
              <span className="text-gray-500">
                Units Installed: {hoveredMonth.installations}
              </span>
            </div>
          ) : (
            <div className="text-gray-400 font-medium">
              Hover over any month bar to inspect target, achieved revenue (₹), and unit sales.
            </div>
          )}
          <span className="text-gray-400 text-[11px]">
            Annual Target: ₹{(totalTargetRupees / 100000).toFixed(2)}L
          </span>
        </div>

        {/* Bar Chart Visualization */}
        <div className="overflow-x-auto pb-1">
          <div className="relative pt-6 pb-2 min-w-[540px]">
          {/* Y-Axis Gridlines & Reference Values */}
          <div className="absolute inset-x-0 top-6 bottom-10 flex flex-col justify-between pointer-events-none">
            {[
              { val: "₹8.0L", num: "80" },
              { val: "₹6.0L", num: "60" },
              { val: "₹4.0L", num: "40" },
              { val: "₹2.0L", num: "20" },
              { val: "₹0", num: "0" },
            ].map((grid, idx) => (
              <div
                key={idx}
                className="w-full flex items-center text-[11px] font-medium text-gray-400"
              >
                <span className="w-12 text-left shrink-0">{grid.val}</span>
                <div className="flex-1 border-b border-gray-100 border-dashed" />
              </div>
            ))}
          </div>

          {/* 12 Months Columns Container */}
          <div className="relative ml-12 h-64 flex items-end justify-between gap-1 sm:gap-2">
            {MONTHLY_SALES_RUPEES.map((item) => {
              const targetHeightPercent = (item.targetRupees / MAX_CHART_VALUE) * 100;
              const actualHeightPercent = (item.actualRupees / MAX_CHART_VALUE) * 100;
              const isHovered = hoveredMonth?.month === item.month;

              return (
                <div
                  key={item.month}
                  className="flex-1 h-full flex flex-col items-center justify-end group cursor-pointer"
                  onMouseEnter={() => setHoveredMonth(item)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  {/* Paired Vertical Bars with Gradient Styling matching the reference image */}
                  <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-full pb-1">
                    {/* Bar 1: Target Sales (Green-to-Yellow gradient) */}
                    <div
                      className="w-2.5 sm:w-4 rounded-t-sm transition-all duration-300 group-hover:opacity-90 shadow-2xs"
                      style={{
                        height: `${targetHeightPercent}%`,
                        background:
                          "linear-gradient(to top, #047857 0%, #10b981 50%, #facc15 100%)",
                      }}
                      title={`${item.month} Target: ${item.targetFormatted}`}
                    />

                    {/* Bar 2: Actual Sales (Yellow-to-Coral/Red gradient) */}
                    <div
                      className="w-2.5 sm:w-4 rounded-t-sm transition-all duration-300 group-hover:opacity-90 shadow-2xs"
                      style={{
                        height: `${actualHeightPercent}%`,
                        background:
                          "linear-gradient(to top, #eab308 0%, #f97316 50%, #ef4444 100%)",
                      }}
                      title={`${item.month} Actual: ${item.actualFormatted}`}
                    />
                  </div>

                  {/* Month Label & Sublabels (Teal & Pink labels like reference image) */}
                  <div className="w-full text-center pt-2">
                    <span
                      className={`block text-[11px] font-bold transition-colors ${isHovered ? "text-primary-blue" : "text-gray-700"
                        }`}
                    >
                      {item.month}
                    </span>
                    <div className="hidden sm:flex items-center justify-center gap-1 text-[9px] leading-none mt-0.5">
                      <span className="text-teal-700 font-semibold">T</span>
                      <span className="text-rose-600 font-semibold">A</span>
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-gray-500 gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>
              Highest monthly sales recorded in <b>November (₹7.90 Lakhs, 64 Units)</b>.
            </span>
          </div>
          <Link
            href="/dealer/reports"
            className="text-primary-blue font-semibold hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>View Full Financial Ledger</span>
            <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          TODAY'S FOLLOW-UPS LIST CARDS
          ═══════════════════════════════════════════ */}
      <div className="space-y-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">
                Today&apos;s Follow-ups Queue
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                3 Action Tasks Today
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">
              Customer callbacks, emergency membrane checks, and annual AMC contract renewals.
            </p>
          </div>

          <Link
            href="/dealer/followups"
            className="text-xs font-bold text-primary-blue hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Open All Follow-ups ({FOLLOWUP_ITEMS.length})</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        {/* Follow-ups Cards Grid (3 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TODAY_FOLLOWUPS.map((task) => (
            <div
              key={task.id}
              className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-gray-200 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top Badge Row */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                    <span className="material-symbols-outlined text-sm text-gray-400">
                      schedule
                    </span>
                    <span>{task.scheduledTime}</span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${task.priorityColor}`}
                  >
                    {task.priority}
                  </span>
                </div>

                {/* Customer Info */}
                <div className="mt-3.5">
                  <h3 className="text-base font-bold text-gray-900 leading-snug">
                    {task.customer}
                  </h3>
                  <p className="text-xs text-primary-blue font-semibold mt-1">
                    {task.system}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-[13px] text-gray-400">
                      location_on
                    </span>
                    <span>{task.area}</span>
                  </p>
                </div>

                {/* Task Reason & Note */}
                <div className="mt-3.5 p-3 rounded-xl bg-gray-50/80 border border-gray-100 space-y-1">
                  <p className="text-xs font-bold text-gray-800">{task.reason}</p>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                    {task.note}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] text-gray-400">
                  <span>Assigned Tech:</span>
                  <span className="font-semibold text-gray-700">{task.technician}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                <a
                  href={`tel:${task.contact}`}
                  className="flex-1 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">call</span>
                  <span>Call Client</span>
                </a>

                <Link
                  href="/dealer/followups"
                  className="flex-1 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-semibold border border-gray-200 flex items-center justify-center gap-1 transition-colors"
                >
                  <span>Log Service</span>
                  <span className="material-symbols-outlined text-sm">edit_note</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
