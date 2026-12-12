"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import { INVOICES_DATA, type InvoiceRecord } from "../dealerData";
import {
  deleteStoredInvoice,
  getStoredInvoices,
  upsertStoredInvoice,
} from "./invoiceStorage";

const STATUS_BADGE_MAP: Record<InvoiceRecord["status"], string> = {
  Paid: "df-pill-emerald",
  Pending: "df-pill-amber",
  Overdue: "df-pill-rose",
};

function parseAmount(amountStr: string): number {
  const numeric = Number.parseInt(amountStr.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(numeric) ? 0 : numeric;
}

export default function DealerInvoicesPage() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INVOICES_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(
    null
  );

  useEffect(() => {
    setInvoices(getStoredInvoices());
  }, []);

  function handleDelete(inv: InvoiceRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Delete invoice "${inv.invoiceNo}"?`)
    ) {
      return;
    }
    const updated = deleteStoredInvoice(inv.id);
    setInvoices(updated);
    if (selectedInvoice?.id === inv.id) {
      setSelectedInvoice(null);
    }
  }

  function handleMarkPaid(inv: InvoiceRecord) {
    const updatedItem: InvoiceRecord = { ...inv, status: "Paid" };
    const updatedList = upsertStoredInvoice(updatedItem);
    setInvoices(updatedList);
    setSelectedInvoice(updatedItem);
  }

  const totalAmount = invoices.reduce(
    (sum, inv) => sum + parseAmount(inv.amount),
    0
  );
  const paidAmount = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, inv) => sum + parseAmount(inv.amount), 0);
  const pendingAmount = invoices
    .filter((i) => i.status === "Pending")
    .reduce((sum, inv) => sum + parseAmount(inv.amount), 0);
  const overdueAmount = invoices
    .filter((i) => i.status === "Overdue")
    .reduce((sum, inv) => sum + parseAmount(inv.amount), 0);

  const filteredInvoices = invoices.filter((inv) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      inv.invoiceNo.toLowerCase().includes(q) ||
      inv.customer.toLowerCase().includes(q) ||
      inv.area.toLowerCase().includes(q) ||
      inv.description.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "All" || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns: DataTableColumn<InvoiceRecord>[] = [
    {
      key: "sno",
      header: "S.No",
      align: "center",
      className: "df-col-sno",
      headerClassName: "df-col-sno",
      render: (_row, index) => index + 1,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      className: "df-col-actions",
      headerClassName: "df-col-actions",
      render: (inv) => (
        <div className="df-table-actions">
          <button
            type="button"
            title="View Invoice"
            aria-label={`View invoice ${inv.invoiceNo}`}
            onClick={() => setSelectedInvoice(inv)}
            className="df-action-btn df-action-view"
          >
            <span className="material-symbols-outlined df-ic-14">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/invoices/new?id=${encodeURIComponent(inv.id)}`}
            title="Edit Invoice"
            aria-label={`Edit invoice ${inv.invoiceNo}`}
            className="df-action-btn df-action-edit"
          >
            <span className="material-symbols-outlined df-ic-14">edit</span>
          </Link>

          <button
            type="button"
            title="Delete Invoice"
            aria-label={`Delete invoice ${inv.invoiceNo}`}
            onClick={() => handleDelete(inv)}
            className="df-action-btn df-action-delete"
          >
            <span className="material-symbols-outlined df-ic-14">delete</span>
          </button>
        </div>
      ),
    },
    {
      key: "invoiceNo",
      header: "Invoice No",
      render: (inv) => (
        <div>
          <span className="df-cell-inv-no">{inv.invoiceNo}</span>
          <span className="df-cell-inv-date">{inv.date}</span>
        </div>
      ),
    },
    {
      key: "customer",
      header: "Customer Name",
      render: (inv, index) => (
        <DataTableAvatar
          name={inv.customer}
          subtitle={inv.area}
          index={index}
        />
      ),
    },
    {
      key: "description",
      header: "Billed Items & AMC",
      className: "df-cell-medium",
      render: (inv) => inv.description,
    },
    {
      key: "amount",
      header: "Amount",
      className: "df-cell-bold",
      render: (inv) => inv.amount,
    },
    {
      key: "dueDate",
      header: "Due Date",
      className: "df-cell-muted",
      render: (inv) => inv.dueDate,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (inv) => (
        <span
          className={`df-pill ${
            STATUS_BADGE_MAP[inv.status] || "df-pill-slate"
          }`}
        >
          {inv.status}
        </span>
      ),
    },
  ];

  const SUMMARY_CARDS = [
    {
      label: "Total Invoiced",
      value: `₹${totalAmount.toLocaleString("en-IN")}`,
      icon: "account_balance_wallet",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Settled & Paid",
      value: `₹${paidAmount.toLocaleString("en-IN")}`,
      icon: "check_circle",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Pending Due",
      value: `₹${pendingAmount.toLocaleString("en-IN")}`,
      icon: "schedule",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Overdue",
      value: `₹${overdueAmount.toLocaleString("en-IN")}`,
      icon: "warning",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <div className="df-header-title-row">
            <h1 className="df-header-title">Invoices &amp; Billing Records</h1>
            <span className="df-header-badge">GST Compliant</span>
          </div>
          <p className="df-header-subtitle">
            Customer tax invoices, AMC renewal billings, and payment transaction
            logs.
          </p>
        </div>

        <Link
          href="/dealer/invoices/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">receipt</span>
          <span>Add Invoice</span>
        </Link>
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

      <div className="df-toolbar">
        <div className="df-filter-tabs">
          {["All", "Paid", "Pending", "Overdue"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`df-filter-tab ${
                statusFilter === status ? "df-filter-tab-active" : ""
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invoice #, customer, item..."
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredInvoices}
        columns={columns}
        keyExtractor={(inv) => inv.id}
        pageSize={10}
        emptyTitle="No matching invoices"
        emptyDescription="Create an invoice or refine your status filter."
      />

      {selectedInvoice && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedInvoice(null)}
        >
          <div
            className="df-modal-card df-modal-card-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedInvoice.customer}
                subtitle={selectedInvoice.invoiceNo}
              />
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-20">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div className="df-modal-col-2">
                <span className="df-modal-label">Billed Items &amp; AMC</span>
                <span className="df-modal-val">
                  {selectedInvoice.description}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Amount</span>
                <span className="df-modal-val-lg">
                  {selectedInvoice.amount}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedInvoice.status] || "df-pill-slate"
                  }`}
                >
                  {selectedInvoice.status}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Issue Date</span>
                <span className="df-modal-val">{selectedInvoice.date}</span>
              </div>
              <div>
                <span className="df-modal-label">Due Date</span>
                <span className="df-modal-val">{selectedInvoice.dueDate}</span>
              </div>
            </div>

            <div className="df-modal-footer">
              {selectedInvoice.status !== "Paid" && (
                <button
                  type="button"
                  onClick={() => handleMarkPaid(selectedInvoice)}
                  className="df-btn-outline df-btn-sm"
                >
                  <span className="material-symbols-outlined df-ic-15">
                    check_circle
                  </span>
                  Mark Paid
                </button>
              )}
              <Link
                href={`/dealer/invoices/new?id=${encodeURIComponent(
                  selectedInvoice.id
                )}`}
                className="df-btn-primary df-btn-sm"
              >
                <span className="material-symbols-outlined df-ic-15">edit</span>
                Edit Invoice
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
