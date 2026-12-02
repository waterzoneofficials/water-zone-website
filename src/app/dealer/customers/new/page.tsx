"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { CustomerRecord, CustomerStatus } from "../../dealerData";
import {
  generateNextCustomerId,
  getStoredCustomers,
  upsertStoredCustomer,
} from "../customerStorage";

const MODEL_OPTIONS = [
  "Aura Pro 9-Stage RO",
  "Vortex Touch Dispenser",
  "HydroGenesis Master (Whole House)",
  "AquaPure Compact RO",
  "Barista Edition Specialty RO",
  "Commercial RO 500 LPH",
];

const STATUS_OPTIONS: CustomerStatus[] = [
  "Active",
  "Inactive",
  "Filter Due",
  "AMC Expired",
];

function CustomerFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [model, setModel] = useState(MODEL_OPTIONS[0]);
  const [installDate, setInstallDate] = useState("");
  const [tdsBefore, setTdsBefore] = useState("550");
  const [tdsAfter, setTdsAfter] = useState("10");
  const [status, setStatus] = useState<CustomerStatus>("Active");
  const [error, setError] = useState("");

  useEffect(() => {
    const all = getStoredCustomers();
    if (editingId) {
      const found = all.find((c) => c.id === editingId);
      if (found) {
        setName(found.name);
        setPhone(found.phone);
        setEmail(found.email || "");
        setArea(found.area);
        setModel(found.model);
        setInstallDate(found.installDate);
        setTdsBefore(String(found.tdsBefore));
        setTdsAfter(String(found.tdsAfter));
        setStatus(found.status);
      }
    } else {
      const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setInstallDate(today);
    }
  }, [editingId]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !area.trim()) {
      setError("Please fill in Customer Name, Phone Number, and Location.");
      return;
    }

    const existing = getStoredCustomers();
    const record: CustomerRecord = {
      id: editingId || generateNextCustomerId(existing),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim() || "—",
      area: area.trim(),
      model: model.trim() || MODEL_OPTIONS[0],
      installDate: installDate.trim() || "Today",
      tdsBefore: Number.parseInt(tdsBefore, 10) || 0,
      tdsAfter: Number.parseInt(tdsAfter, 10) || 0,
      status,
    };

    upsertStoredCustomer(record);
    router.push("/dealer/customers");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <Link
            href="/dealer/customers"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:underline mb-2"
          >
            <span className="material-symbols-outlined text-base">
              arrow_back
            </span>
            <span>Back to Customer List</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {editingId ? "Edit Customer Profile" : "Add New Customer"}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {editingId
              ? `Updating customer record ${editingId}.`
              : "Register a new residential or commercial RO water purifier customer."}
          </p>
        </div>
      </div>

      {/* Customer Form Card */}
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
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rohit Sharma"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., +91 98765 43210"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email === "—" ? "" : email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., customer@gmail.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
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
              placeholder="e.g., Goundampalayam, Coimbatore"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Installed RO System / Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              {MODEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Account Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as CustomerStatus)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Installation Date
            </label>
            <input
              type="text"
              value={installDate}
              onChange={(e) => setInstallDate(e.target.value)}
              placeholder="e.g., 14 Jan 2024"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Raw TDS (PPM)
              </label>
              <input
                type="number"
                min={0}
                value={tdsBefore}
                onChange={(e) => setTdsBefore(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pure TDS (PPM)
              </label>
              <input
                type="number"
                min={0}
                value={tdsAfter}
                onChange={(e) => setTdsAfter(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/dealer/customers"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {editingId ? "save" : "person_add"}
            </span>
            <span>{editingId ? "Update Customer" : "Save Customer"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AddCustomerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-8 text-sm text-slate-500">
          Loading customer form...
        </div>
      }
    >
      <CustomerFormContent />
    </Suspense>
  );
}
