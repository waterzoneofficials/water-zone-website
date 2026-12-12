"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DataTable, {
  DataTableAvatar,
  type DataTableColumn,
} from "@/components/DataTable";
import {
  INITIAL_FRANCHISE_INVOICES,
  type InvoiceRecord,
} from "../franchiseData";
import { franchiseInvoicesStore } from "../franchiseStorage";

const STATUS_BADGE_MAP: Record<InvoiceRecord["status"], string> = {
  Paid: "df-pill-emerald",
  Pending: "df-pill-amber",
  Overdue: "df-pill-rose",
};

function parseAmount(amountStr: string): number {
  const numeric = Number.parseInt(amountStr.replace(/[^\d]/g, ""), 10);
  return Number.isNaN(numeric) ? 0 : numeric;
}

export default function FranchiseInvoicesPage() {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(
    INITIAL_FRANCHISE_INVOICES
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(
    null
  );

  useEffect(() => {
    setInvoices(franchiseInvoicesStore.getAll());
  }, []);

  function handleDelete(inv: InvoiceRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Delete invoice "${inv.invoiceNo}"?`)
    ) {
      return;
    }
    const updated = franchiseInvoicesStore.remove(inv.id);
    setInvoices(updated);
    if (selectedInvoice?.id === inv.id) {
      setSelectedInvoice(null);
    }
  }

  function handleMarkPaid(inv: InvoiceRecord) {
    const updatedItem: InvoiceRecord = { ...inv, status: "Paid" };
    const updatedList = franchiseInvoicesStore.upsert(updatedItem);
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
            href={`/franchise/invoices/new?id=${encodeURIComponent(inv.id)}`}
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
      className: "df-cell-id",
      render: (inv) => inv.invoiceNo,
    },
    {
      key: "customer",
      header: "Customer Name",
      render: (inv, index) => (
        <DataTableAvatar name={inv.customer} index={index} />
      ),
    },
    {
      key: "description",
      header: "Billed Item / Service",
      className: "df-cell-medium",
      render: (inv) => inv.description,
    },
    {
      key: "date",
      header: "Issued Date",
      className: "df-cell-muted",
      render: (inv) => inv.date,
    },
    {
      key: "amount",
      header: "Amount",
      className: "df-cell-bold",
      render: (inv) => inv.amount,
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
      label: "Total Billed Volume",
      value: `₹${totalAmount.toLocaleString("en-IN")}`,
      icon: "receipt_long",
      iconWrap: "df-tone-blue",
    },
    {
      label: "Paid Settled",
      value: `₹${paidAmount.toLocaleString("en-IN")}`,
      icon: "check_circle",
      iconWrap: "df-tone-emerald",
    },
    {
      label: "Pending Collection",
      value: `₹${pendingAmount.toLocaleString("en-IN")}`,
      icon: "pending",
      iconWrap: "df-tone-amber",
    },
    {
      label: "Overdue Balance",
      value: `₹${overdueAmount.toLocaleString("en-IN")}`,
      icon: "warning",
      iconWrap: "df-tone-rose",
    },
  ];

  return (
    <div className="df-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Invoices &amp; Billing Ledger</h1>
          <p className="df-header-subtitle">
            Create customer GST invoices, track payments, and manage pending
            dues.
          </p>
        </div>

        <Link
          href="/franchise/invoices/new"
          className="df-btn-primary df-btn-header-action"
        >
          <span className="material-symbols-outlined df-ic-18">post_add</span>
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
          {["All", "Paid", "Pending", "Overdue"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`df-filter-tab ${
                statusFilter === st ? "df-filter-tab-active" : ""
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="df-search-wrap">
          <span className="material-symbols-outlined df-search-icon">
            search
          </span>
          <input
            type="text"
            placeholder="Search invoice, customer, item..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="df-search-input"
          />
        </div>
      </div>

      <DataTable
        data={filteredInvoices}
        columns={columns}
        keyExtractor={(inv) => inv.id}
        emptyTitle="No invoices found"
        emptyDescription="Create a new customer invoice or clear the status filter."
        emptyIcon="receipt_long"
      />

      {selectedInvoice && (
        <div
          className="df-modal-backdrop"
          onClick={() => setSelectedInvoice(null)}
        >
          <div className="df-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="df-modal-head">
              <DataTableAvatar
                name={selectedInvoice.customer}
                subtitle={`${selectedInvoice.invoiceNo} • ${selectedInvoice.area}`}
              />
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="df-modal-close"
              >
                <span className="material-symbols-outlined df-ic-18">close</span>
              </button>
            </div>

            <div className="df-modal-grid">
              <div className="df-modal-col-2">
                <span className="df-modal-label">Description</span>
                <span className="df-modal-val">
                  {selectedInvoice.description}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Issued Date</span>
                <span className="df-modal-val">{selectedInvoice.date}</span>
              </div>
              <div>
                <span className="df-modal-label">Due Date</span>
                <span className="df-modal-val">{selectedInvoice.dueDate}</span>
              </div>
              <div>
                <span className="df-modal-label">Total Amount</span>
                <span className="df-modal-val-lg">
                  {selectedInvoice.amount}
                </span>
              </div>
              <div>
                <span className="df-modal-label">Status</span>
                <span
                  className={`df-pill-modal ${
                    STATUS_BADGE_MAP[selectedInvoice.status]
                  }`}
                >
                  {selectedInvoice.status}
                </span>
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
                href={`/franchise/invoices/new?id=${encodeURIComponent(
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
