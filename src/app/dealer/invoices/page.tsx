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
  Paid: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Overdue: "bg-rose-50 text-rose-700",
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
      className: "text-slate-500 font-medium w-16",
      headerClassName: "w-16",
      render: (_row, index) => index + 1,
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      className: "w-28",
      headerClassName: "w-28",
      render: (inv) => (
        <div className="inline-flex items-center justify-center gap-1.5">
          <button
            type="button"
            title="View Invoice"
            aria-label={`View invoice ${inv.invoiceNo}`}
            onClick={() => setSelectedInvoice(inv)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-sky-50/90 border border-sky-200/80 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              visibility
            </span>
          </button>

          <Link
            href={`/dealer/invoices/new?id=${encodeURIComponent(inv.id)}`}
            title="Edit Invoice"
            aria-label={`Edit invoice ${inv.invoiceNo}`}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-blue-50/90 border border-blue-200/80 text-primary-blue hover:bg-primary-blue hover:text-white hover:border-primary-blue shadow-2xs transition-all duration-150"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              edit
            </span>
          </Link>

          <button
            type="button"
            title="Delete Invoice"
            aria-label={`Delete invoice ${inv.invoiceNo}`}
            onClick={() => handleDelete(inv)}
            className="w-7 h-7 rounded-lg inline-flex items-center justify-center bg-rose-50/90 border border-rose-200/80 text-rose-500 hover:bg-rose-500 hover:text-white hover:border-rose-500 shadow-2xs transition-all duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]! leading-none">
              delete
            </span>
          </button>
        </div>
      ),
    },
    {
      key: "invoiceNo",
      header: "Invoice No",
      render: (inv) => (
        <div>
          <span className="font-bold text-primary-blue block">
            {inv.invoiceNo}
          </span>
          <span className="text-xs text-slate-400">{inv.date}</span>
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
      className: "text-slate-700 font-medium",
      render: (inv) => inv.description,
    },
    {
      key: "amount",
      header: "Amount",
      className: "font-bold text-slate-900",
      render: (inv) => inv.amount,
    },
    {
      key: "dueDate",
      header: "Due Date",
      className: "text-slate-600",
      render: (inv) => inv.dueDate,
    },
    {
      key: "status",
      header: "Status",
      align: "center",
      render: (inv) => (
        <span
          className={`inline-flex items-center justify-center px-3.5 py-1 rounded-full text-xs font-semibold ${
            STATUS_BADGE_MAP[inv.status] || "bg-slate-100 text-slate-700"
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
      iconWrap: "bg-blue-50 text-blue-600",
    },
    {
      label: "Settled & Paid",
      value: `₹${paidAmount.toLocaleString("en-IN")}`,
      icon: "check_circle",
      iconWrap: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Pending Due",
      value: `₹${pendingAmount.toLocaleString("en-IN")}`,
      icon: "schedule",
      iconWrap: "bg-amber-50 text-amber-600",
    },
    {
      label: "Overdue",
      value: `₹${overdueAmount.toLocaleString("en-IN")}`,
      icon: "warning",
      iconWrap: "bg-rose-50 text-rose-500",
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header & Add Invoice Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Invoices &amp; Billing Records
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-primary-blue">
              GST Compliant
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">
            Customer tax invoices, AMC renewal billings, and payment transaction
            logs.
          </p>
        </div>

        <Link
          href="/dealer/invoices/new"
          className="px-4 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-all inline-flex items-center gap-1.5 self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">receipt</span>
          <span>Add Invoice</span>
        </Link>
      </div>

      {/* 4 Financial Summary Cards */}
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

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold">
          {["All", "Paid", "Pending", "Overdue"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                statusFilter === status
                  ? "bg-primary-blue text-white shadow-xs"
                  : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invoice #, customer, item..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 shadow-2xs"
          />
        </div>
      </div>

      {/* Global Reusable DataTable */}
      <DataTable
        data={filteredInvoices}
        columns={columns}
        keyExtractor={(inv) => inv.id}
        pageSize={10}
        emptyTitle="No matching invoices"
        emptyDescription="Create an invoice or refine your status filter."
      />

      {/* Quick View Invoice Modal */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedInvoice(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <DataTableAvatar
                name={selectedInvoice.customer}
                subtitle={selectedInvoice.invoiceNo}
              />
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm pt-3 border-t border-slate-100">
              <div className="col-span-2">
                <span className="text-xs text-slate-400 block">
                  Billed Items &amp; AMC
                </span>
                <span className="font-semibold text-slate-800">
                  {selectedInvoice.description}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Amount</span>
                <span className="font-bold text-lg text-slate-900">
                  {selectedInvoice.amount}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Status</span>
                <span
                  className={`inline-flex mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    STATUS_BADGE_MAP[selectedInvoice.status] ||
                    "bg-slate-100 text-slate-700"
                  }`}
                >
                  {selectedInvoice.status}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Issue Date</span>
                <span className="font-medium text-slate-800">
                  {selectedInvoice.date}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Due Date</span>
                <span className="font-medium text-slate-800">
                  {selectedInvoice.dueDate}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              {selectedInvoice.status !== "Paid" && (
                <button
                  type="button"
                  onClick={() => handleMarkPaid(selectedInvoice)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">
                    check_circle
                  </span>
                  Mark Paid
                </button>
              )}
              <Link
                href={`/dealer/invoices/new?id=${encodeURIComponent(
                  selectedInvoice.id
                )}`}
                className="px-4 py-2 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">edit</span>
                Edit Invoice
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
