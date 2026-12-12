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
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/dealer/invoices" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Invoices List</span>
          </Link>
          <h1 className="df-header-title">
            {editingId ? "Edit Tax Invoice" : "Create New Invoice"}
          </h1>
          <p className="df-header-subtitle">
            {editingId
              ? `Updating billing record ${invoiceNo}.`
              : "Generate a GST-compliant billing record for purifier installation, spares, or AMC renewal."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="df-form-card">
        {error && (
          <div className="df-form-error">
            <span className="material-symbols-outlined df-ic-16">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="df-form-grid">
          <div>
            <label className="df-field-label">Invoice Number</label>
            <input
              type="text"
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="INV-2024-0896"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Customer Name <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              list="wz-invoice-customers"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Dr. Arvind Senthil"
              className="df-input"
            />
            <datalist id="wz-invoice-customers">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="df-field-label">
              Location / Area <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g., Tatabad, Coimbatore"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Total Amount (₹ INR) <span className="df-required">*</span>
            </label>
            <input
              type="number"
              min={0}
              required
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              placeholder="e.g., 18500"
              className="df-input"
            />
          </div>

          <div className="df-form-full">
            <label className="df-field-label">
              Billed Items &amp; AMC Description{" "}
              <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Aura Pro 9-Stage RO + 1-Year AMC"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Issue Date</label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="df-input"
            />
          </div>

          <div className="df-form-two-col">
            <div>
              <label className="df-field-label">Due Date</label>
              <input
                type="text"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">Payment Status</label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as InvoiceRecord["status"])
                }
                className="df-select"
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

        <div className="df-form-actions">
          <Link href="/dealer/invoices" className="df-btn-outline df-btn-md">
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-18">receipt</span>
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
        <div className="df-loading-box">Loading invoice form...</div>
      }
    >
      <InvoiceFormContent />
    </Suspense>
  );
}
