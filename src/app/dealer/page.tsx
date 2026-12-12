"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FOLLOWUP_ITEMS,
  INSTALLATION_QUEUE,
  INVOICES_DATA,
  DEALER_IMAGES_DATA,
} from "./dealerData";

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

const MAX_CHART_VALUE = 800000;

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
    priorityClass: "df-priority-urgent",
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
    priorityClass: "df-priority-high",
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
    priorityClass: "df-priority-scheduled",
    technician: "Senthil Nathan",
    note: "Routine preventive service. Dispensers sanitized and inspected.",
  },
];

export default function DealerDashboardPage() {
  const [hoveredMonth, setHoveredMonth] = useState<MonthSalesRecord | null>(
    null
  );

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
    <div className="df-page">
      <div className="df-dash-grid">
        <Link href="/dealer/customers" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Customers</span>
            <div className="df-dash-card-icon df-tone-primary">
              <span className="material-symbols-outlined df-ic-18">group</span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">342</h3>
            <p className="df-dash-card-meta">318 Active Subscriptions</p>
          </div>
        </Link>

        <Link href="/dealer/followups" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Follow-ups</span>
            <div className="df-dash-card-icon df-tone-emerald">
              <span className="material-symbols-outlined df-ic-18">
                phone_in_talk
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">{FOLLOWUP_ITEMS.length + 10}</h3>
            <p className="df-dash-card-meta-emerald">3 Scheduled for Today</p>
          </div>
        </Link>

        <Link href="/dealer/installations" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Installations</span>
            <div className="df-dash-card-icon df-tone-sky">
              <span className="material-symbols-outlined df-ic-18">
                engineering
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              {INSTALLATION_QUEUE.length + 5} Active
            </h3>
            <p className="df-dash-card-meta">540 Completed YTD</p>
          </div>
        </Link>

        <Link href="/dealer/invoices" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Invoices</span>
            <div className="df-dash-card-icon df-tone-purple">
              <span className="material-symbols-outlined df-ic-18">
                receipt_long
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              ₹{(totalInvoicedAmount / 1000).toFixed(1)}k
            </h3>
            <p className="df-dash-card-meta">
              {INVOICES_DATA.length} Invoices Billed
            </p>
          </div>
        </Link>

        <Link href="/dealer/images" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Media Assets</span>
            <div className="df-dash-card-icon df-tone-teal">
              <span className="material-symbols-outlined df-ic-18">
                photo_library
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              {DEALER_IMAGES_DATA.length} Assets
            </h3>
            <p className="df-dash-card-meta">Verified Installations</p>
          </div>
        </Link>

        <Link href="/dealer/reports" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Purity Audit</span>
            <div className="df-dash-card-icon df-tone-amber">
              <span className="material-symbols-outlined df-ic-18">
                analytics
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">98.6%</h3>
            <p className="df-dash-card-meta">5 Territory Zones</p>
          </div>
        </Link>
      </div>

      <div className="df-chart-card">
        <div className="df-chart-header">
          <div>
            <div className="df-chart-title-row">
              <h2 className="df-chart-title">
                12-Month Sales Performance (₹ Rupee)
              </h2>
              <span className="df-fy-badge">FY 2024</span>
            </div>
            <p className="df-chart-desc">
              Monthly revenue in Rupees compared to franchise sales targets
              across Coimbatore.
            </p>
          </div>

          <div className="df-chart-legend">
            <div className="df-legend-item">
              <span className="df-legend-swatch df-chart-bar-target" />
              <span className="df-legend-label">Target Sales (₹)</span>
            </div>

            <div className="df-legend-item">
              <span className="df-legend-swatch df-chart-bar-actual" />
              <span className="df-legend-label">Actual Sales (₹)</span>
            </div>

            <div className="df-legend-total">
              Total:{" "}
              <span className="df-legend-total-val">
                ₹{(totalActualRupees / 100000).toFixed(2)} Lakhs
              </span>
            </div>
          </div>
        </div>

        <div className="df-inspect-bar">
          {hoveredMonth ? (
            <div className="df-inspect-values">
              <span className="df-inspect-month">
                {hoveredMonth.month} 2024:
              </span>
              <span className="df-inspect-target">
                Target: {hoveredMonth.targetFormatted}
              </span>
              <span className="df-inspect-actual">
                Actual Sales: {hoveredMonth.actualFormatted}
              </span>
              <span className="df-inspect-units">
                Units Installed: {hoveredMonth.installations}
              </span>
            </div>
          ) : (
            <div className="df-inspect-hint">
              Hover over any month bar to inspect target, achieved revenue (₹),
              and unit sales.
            </div>
          )}
          <span className="df-inspect-annual">
            Annual Target: ₹{(totalTargetRupees / 100000).toFixed(2)}L
          </span>
        </div>

        <div className="df-chart-scroll">
          <div className="df-chart-stage">
            <div className="df-chart-grids">
              {[
                { val: "₹8.0L" },
                { val: "₹6.0L" },
                { val: "₹4.0L" },
                { val: "₹2.0L" },
                { val: "₹0" },
              ].map((grid, idx) => (
                <div key={idx} className="df-chart-grid-row">
                  <span className="df-chart-grid-val">{grid.val}</span>
                  <div className="df-chart-grid-dash" />
                </div>
              ))}
            </div>

            <div className="df-chart-cols">
              {MONTHLY_SALES_RUPEES.map((item) => {
                const targetHeightPct = Math.min(
                  100,
                  Math.max(
                    0,
                    Math.round((item.targetRupees / MAX_CHART_VALUE) * 100)
                  )
                );
                const actualHeightPct = Math.min(
                  100,
                  Math.max(
                    0,
                    Math.round((item.actualRupees / MAX_CHART_VALUE) * 100)
                  )
                );
                const isHovered = hoveredMonth?.month === item.month;

                return (
                  <div
                    key={item.month}
                    className="df-chart-col"
                    onMouseEnter={() => setHoveredMonth(item)}
                    onMouseLeave={() => setHoveredMonth(null)}
                  >
                    <div className="df-chart-pair">
                      <div
                        className={`df-chart-bar df-chart-bar-target df-h-${targetHeightPct}`}
                        title={`${item.month} Target: ${item.targetFormatted}`}
                      />
                      <div
                        className={`df-chart-bar df-chart-bar-actual df-h-${actualHeightPct}`}
                        title={`${item.month} Actual: ${item.actualFormatted}`}
                      />
                    </div>

                    <div className="df-chart-month-box">
                      <span
                        className={`df-chart-month-label ${
                          isHovered ? "df-chart-month-label-active" : ""
                        }`}
                      >
                        {item.month}
                      </span>
                      <div className="df-chart-sublabels">
                        <span className="df-chart-sub-t">T</span>
                        <span className="df-chart-sub-a">A</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="df-chart-footer">
          <div className="df-chart-footer-note">
            <span className="df-chart-footer-dot" />
            <span>
              Highest monthly sales recorded in{" "}
              <b>November (₹7.90 Lakhs, 64 Units)</b>.
            </span>
          </div>
          <Link href="/dealer/reports" className="df-inline-link">
            <span>View Full Financial Ledger</span>
            <span className="material-symbols-outlined df-ic-14">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>

      <div className="df-queue-wrap">
        <div className="df-queue-header">
          <div>
            <div className="df-queue-title-row">
              <h2 className="df-queue-title">Today&apos;s Follow-ups Queue</h2>
              <span className="df-queue-count-pill">3 Action Tasks Today</span>
            </div>
            <p className="df-queue-sub">
              Customer callbacks, emergency membrane checks, and annual AMC
              contract renewals.
            </p>
          </div>

          <Link href="/dealer/followups" className="df-queue-link">
            <span>Open All Follow-ups ({FOLLOWUP_ITEMS.length})</span>
            <span className="material-symbols-outlined df-ic-15">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="df-queue-grid">
          {TODAY_FOLLOWUPS.map((task) => (
            <div key={task.id} className="df-queue-card">
              <div>
                <div className="df-queue-card-top">
                  <div className="df-queue-time">
                    <span className="material-symbols-outlined df-ic-15 df-ic-muted">
                      schedule
                    </span>
                    <span>{task.scheduledTime}</span>
                  </div>

                  <span className={`df-queue-priority ${task.priorityClass}`}>
                    {task.priority}
                  </span>
                </div>

                <div className="df-queue-customer-wrap">
                  <h3 className="df-queue-customer">{task.customer}</h3>
                  <p className="df-queue-system">{task.system}</p>
                  <p className="df-queue-area">
                    <span className="material-symbols-outlined df-ic-13">
                      location_on
                    </span>
                    <span>{task.area}</span>
                  </p>
                </div>

                <div className="df-queue-note-box">
                  <p className="df-queue-reason">{task.reason}</p>
                  <p className="df-queue-note">{task.note}</p>
                </div>

                <div className="df-queue-tech-row">
                  <span>Assigned Tech:</span>
                  <span className="df-queue-tech-name">{task.technician}</span>
                </div>
              </div>

              <div className="df-queue-actions">
                <a href={`tel:${task.contact}`} className="df-queue-call">
                  <span className="material-symbols-outlined df-ic-15">
                    call
                  </span>
                  <span>Call Client</span>
                </a>

                <Link href="/dealer/followups" className="df-queue-log">
                  <span>Log Service</span>
                  <span className="material-symbols-outlined df-ic-15">
                    edit_note
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
