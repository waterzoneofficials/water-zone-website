"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { InvoiceRecord } from "../../dealerData";
import { getStoredCustomers } from "../../customers/customerStorage";
import {
  generateNextInvoiceIds,
  getStoredInvoices,
  upsertStoredInvoice,
} from "../invoiceStorage";

const STATUS_OPTIONS: InvoiceRecord["status"][] = [
  "Paid",
  "Pending",
  "Overdue",
];

function formatRupees(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "₹0";
  return `₹${Number.parseInt(digits, 10).toLocaleString("en-IN")}`;
}

function InvoiceFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [invoiceNo, setInvoiceNo] = useState("");
  const [customer, setCustomer] = useState("");
  const [area, setArea] = useState("");
  const [description, setDescription] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [date, setDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState<InvoiceRecord["status"]>("Pending");
  const [customerSuggestions, setCustomerSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCusts = getStoredCustomers();
    setCustomerSuggestions(storedCusts.map((c) => c.name));

    const all = getStoredInvoices();
    if (editingId) {
      const found = all.find((inv) => inv.id === editingId);
      if (found) {
        setInvoiceNo(found.invoiceNo);
        setCustomer(found.customer);
        setArea(found.area);
        setDescription(found.description);
        setAmountInput(found.amount.replace(/[^\d]/g, ""));
        setDate(found.date);
        setDueDate(found.dueDate);
        setStatus(found.status);
      }
    } else {
      const nextIds = generateNextInvoiceIds(all);
      setInvoiceNo(nextIds.invoiceNo);
      const now = new Date();
      const due = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      setDate(
        now.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
      setDueDate(
        due.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
    }
  }, [editingId]);

  function handleCustomerChange(val: string) {
    setCustomer(val);
    const match = getStoredCustomers().find(
      (c) => c.name.toLowerCase() === val.trim().toLowerCase()
    );
    if (match && !area) {
      setArea(match.area);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !customer.trim() ||
      !area.trim() ||
      !description.trim() ||
      !amountInput.trim()
    ) {
      setError(
        "Please fill in Customer Name, Location, Billed Description, and Amount."
      );
      return;
    }

    const existing = getStoredInvoices();
    const generated = generateNextInvoiceIds(existing);
    const record: InvoiceRecord = {
      id: editingId || generated.id,
      invoiceNo: invoiceNo.trim() || generated.invoiceNo,
      customer: customer.trim(),
      area: area.trim(),
      description: description.trim(),
      amount: formatRupees(amountInput),
      date: date.trim() || "Today",
      dueDate: dueDate.trim() || "Net 7 Days",
      status,
    };

    upsertStoredInvoice(record);
    router.push("/dealer/invoices");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <Link
          href="/dealer/invoices"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:underline mb-2"
        >
          <span className="material-symbols-outlined text-base">
            arrow_back
          </span>
          <span>Back to Invoices List</span>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {editingId ? "Edit Tax Invoice" : "Create New Invoice"}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {editingId
            ? `Updating billing record ${invoiceNo}.`
            : "Generate a GST-compliant billing record for purifier installation, spares, or AMC renewal."}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200/70 shadow-[0_2px_16px_rgba(15,23,42,0.03)] p-6 sm:p-8 space-y-6"
      >
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Invoice Number
            </label>
            <input
              type="text"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="INV-2024-0896"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              list="wz-invoice-customers"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Dr. Arvind Senthil"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
            <datalist id="wz-invoice-customers">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Location / Area <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g., Tatabad, Coimbatore"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Total Amount (₹ INR) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              min={0}
              required
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="e.g., 18500"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Billed Items &amp; AMC Description{" "}
              <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Aura Pro 9-Stage RO + 1-Year AMC"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Issue Date
            </label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Due Date
              </label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Payment Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as InvoiceRecord["status"])
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/dealer/invoices"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              receipt
            </span>
            <span>{editingId ? "Update Invoice" : "Save Invoice"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AddInvoicePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-8 text-sm text-slate-500">
          Loading invoice form...
        </div>
      }
    >
      <InvoiceFormContent />
    </Suspense>
  );
}
