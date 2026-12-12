"use client";

import Link from "next/link";
import { useState } from "react";
import {
  INITIAL_FRANCHISE_CUSTOMERS,
  INITIAL_FRANCHISE_FOLLOWUPS,
  INITIAL_FRANCHISE_IMAGES,
  INITIAL_FRANCHISE_INSTALLATIONS,
  INITIAL_FRANCHISE_INVOICES,
  INITIAL_PURCHASE_HISTORY,
} from "./franchiseData";

interface MonthSalesRecord {
  month: string;
  targetRupees: number;
  actualRupees: number;
  targetFormatted: string;
  actualFormatted: string;
  installations: number;
}

const MONTHLY_SALES_RUPEES: MonthSalesRecord[] = [
  { month: "Jan", targetRupees: 250000, actualRupees: 280000, targetFormatted: "₹2.50L", actualFormatted: "₹2.80L", installations: 19 },
  { month: "Feb", targetRupees: 280000, actualRupees: 315000, targetFormatted: "₹2.80L", actualFormatted: "₹3.15L", installations: 22 },
  { month: "Mar", targetRupees: 340000, actualRupees: 390000, targetFormatted: "₹3.40L", actualFormatted: "₹3.90L", installations: 28 },
  { month: "Apr", targetRupees: 320000, actualRupees: 350000, targetFormatted: "₹3.20L", actualFormatted: "₹3.50L", installations: 24 },
  { month: "May", targetRupees: 360000, actualRupees: 410000, targetFormatted: "₹3.60L", actualFormatted: "₹4.10L", installations: 30 },
  { month: "Jun", targetRupees: 400000, actualRupees: 465000, targetFormatted: "₹4.00L", actualFormatted: "₹4.65L", installations: 35 },
  { month: "Jul", targetRupees: 370000, actualRupees: 415000, targetFormatted: "₹3.70L", actualFormatted: "₹4.15L", installations: 31 },
  { month: "Aug", targetRupees: 410000, actualRupees: 470000, targetFormatted: "₹4.10L", actualFormatted: "₹4.70L", installations: 36 },
  { month: "Sep", targetRupees: 450000, actualRupees: 520000, targetFormatted: "₹4.50L", actualFormatted: "₹5.20L", installations: 40 },
  { month: "Oct", targetRupees: 500000, actualRupees: 575000, targetFormatted: "₹5.00L", actualFormatted: "₹5.75L", installations: 44 },
  { month: "Nov", targetRupees: 540000, actualRupees: 635000, targetFormatted: "₹5.40L", actualFormatted: "₹6.35L", installations: 49 },
  { month: "Dec", targetRupees: 380000, actualRupees: 425000, targetFormatted: "₹3.80L", actualFormatted: "₹4.25L", installations: 31 },
];

const MAX_CHART_VALUE = 700000;

const TODAY_FOLLOWUPS = [
  {
    id: "FTF-101",
    customer: "Kovai Precision Foundry",
    contact: "+91 98940 61200",
    area: "Kurichi Industrial Estate",
    system: "HydroGenesis Master (Whole House RO)",
    reason: "Commercial Membrane Replacement & TDS Check",
    scheduledTime: "11:30 AM",
    priority: "Urgent",
    priorityClass: "df-priority-urgent",
    technician: "Suresh B.",
    note: "Raw TDS elevated. Schedule carbon + RO membrane inspection.",
  },
  {
    id: "FTF-102",
    customer: "Green Leaf Bistro",
    contact: "+91 98432 88104",
    area: "Saibaba Colony, Coimbatore",
    system: "Barista Edition Specialty RO",
    reason: "Annual AMC Renewal & TDS Sensor Calibration",
    scheduledTime: "02:30 PM",
    priority: "High",
    priorityClass: "df-priority-high",
    technician: "Arun Kumar",
    note: "Coffee line requires balanced magnesium-calcium titration.",
  },
  {
    id: "FTF-103",
    customer: "Raghavan Menon",
    contact: "+91 98422 33410",
    area: "RS Puram, Coimbatore",
    system: "Aura Pro 9-Stage RO",
    reason: "6-Month Sediment & Mineral Cartridge Check",
    scheduledTime: "05:00 PM",
    priority: "Scheduled",
    priorityClass: "df-priority-scheduled",
    technician: "Suresh B.",
    note: "Routine preventive check. Mineral cartridge replacement optional.",
  },
];

export default function FranchiseDashboardPage() {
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
  const totalInvoicedAmount = INITIAL_FRANCHISE_INVOICES.reduce((sum, inv) => {
    const num = parseInt(inv.amount.replace(/[^0-9]/g, ""), 10) || 0;
    return sum + num;
  }, 0);
  const totalPurchasedAmount = INITIAL_PURCHASE_HISTORY.reduce(
    (sum, p) => sum + p.totalAmount,
    0
  );

  return (
    <div className="df-page">
      {/* Count Cards Matching Dealer Dashboard UI Style */}
      <div className="df-dash-grid">
        <Link href="/franchise/customers" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Customers</span>
            <div className="df-dash-card-icon df-tone-primary">
              <span className="material-symbols-outlined df-ic-18">group</span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              {INITIAL_FRANCHISE_CUSTOMERS.length + 180}
            </h3>
            <p className="df-dash-card-meta">164 Active Subscriptions</p>
          </div>
        </Link>

        <Link href="/franchise/followups" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Follow-ups</span>
            <div className="df-dash-card-icon df-tone-emerald">
              <span className="material-symbols-outlined df-ic-18">
                phone_in_talk
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              {INITIAL_FRANCHISE_FOLLOWUPS.length + 8}
            </h3>
            <p className="df-dash-card-meta-emerald">3 Scheduled for Today</p>
          </div>
        </Link>

        <Link href="/franchise/installations" className="df-dash-card">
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
              {INITIAL_FRANCHISE_INSTALLATIONS.length + 3} Active
            </h3>
            <p className="df-dash-card-meta">389 Completed YTD</p>
          </div>
        </Link>

        <Link href="/franchise/invoices" className="df-dash-card">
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
              {INITIAL_FRANCHISE_INVOICES.length} Invoices Billed
            </p>
          </div>
        </Link>

        <Link href="/franchise/purchase-history" className="df-dash-card">
          <div className="df-dash-card-top">
            <span className="df-dash-card-label">Admin Purchases</span>
            <div className="df-dash-card-icon df-tone-indigo">
              <span className="material-symbols-outlined df-ic-18">
                shopping_bag
              </span>
            </div>
          </div>
          <div className="df-dash-card-body">
            <h3 className="df-dash-card-value">
              ₹{(totalPurchasedAmount / 100000).toFixed(2)}L
            </h3>
            <p className="df-dash-card-meta-primary">
              {INITIAL_PURCHASE_HISTORY.length} Purchase Orders
            </p>
          </div>
        </Link>

        <Link href="/franchise/images" className="df-dash-card">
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
              {INITIAL_FRANCHISE_IMAGES.length} Assets
            </h3>
            <p className="df-dash-card-meta">Verified Installations</p>
          </div>
        </Link>
      </div>

      {/* 12-Month Sales Performance Chart */}
      <div className="df-chart-card">
        <div className="df-chart-header">
          <div>
            <div className="df-chart-title-row">
              <h2 className="df-chart-title">
                12-Month Franchise Sales Performance (₹ Rupee)
              </h2>
              <span className="df-fy-badge">FY 2024</span>
            </div>
            <p className="df-chart-desc">
              Monthly revenue in Rupees compared to RS Puram Franchise sales
              targets.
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
                { val: "₹7.0L" },
                { val: "₹5.2L" },
                { val: "₹3.5L" },
                { val: "₹1.7L" },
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
                const targetHeightPct = Math.max(
                  0,
                  Math.min(
                    100,
                    Math.round((item.targetRupees / MAX_CHART_VALUE) * 100)
                  )
                );
                const actualHeightPct = Math.max(
                  0,
                  Math.min(
                    100,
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
              Highest monthly revenue recorded in{" "}
              <b>November (₹6.35 Lakhs, 49 Units)</b>.
            </span>
          </div>
          <Link href="/franchise/reports" className="df-inline-link">
            <span>View Full Financial Ledger</span>
            <span className="material-symbols-outlined df-ic-14">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>

      {/* Today's Follow-ups Queue */}
      <div className="df-queue-wrap">
        <div className="df-queue-header">
          <div>
            <div className="df-queue-title-row">
              <h2 className="df-queue-title">
                Today&apos;s Follow-ups Queue
              </h2>
              <span className="df-queue-count-pill">3 Action Tasks Today</span>
            </div>
            <p className="df-queue-sub">
              Franchise customer callbacks, membrane checks, and annual AMC
              renewals.
            </p>
          </div>

          <Link href="/franchise/followups" className="df-queue-link">
            <span>
              Open All Follow-ups ({INITIAL_FRANCHISE_FOLLOWUPS.length})
            </span>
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

                <Link href="/franchise/followups" className="df-queue-log">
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
