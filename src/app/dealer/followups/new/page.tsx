"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type {
  FollowupPriority,
  FollowupRecord,
  FollowupStatus,
} from "../../dealerData";
import { getStoredCustomers } from "../../customers/customerStorage";
import {
  generateNextFollowupId,
  getStoredFollowups,
  upsertStoredFollowup,
} from "../followupStorage";

const TYPE_OPTIONS = [
  "Membrane Replacement Due",
  "AMC Annual Renewal",
  "6-Month TDS Checkup",
  "Filter Cartridge Service",
  "Commercial RO Plant Quote",
  "Installation Follow-up",
];

const PRIORITY_OPTIONS: FollowupPriority[] = ["High", "Medium", "Routine"];

const STATUS_OPTIONS: FollowupStatus[] = [
  "Pending Call",
  "Scheduled",
  "In Progress",
  "Completed",
];

function FollowupFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState(TYPE_OPTIONS[0]);
  const [date, setDate] = useState("");
  const [area, setArea] = useState("");
  const [priority, setPriority] = useState<FollowupPriority>("High");
  const [status, setStatus] = useState<FollowupStatus>("Pending Call");
  const [notes, setNotes] = useState("");
  const [customerSuggestions, setCustomerSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCusts = getStoredCustomers();
    setCustomerSuggestions(storedCusts.map((c) => c.name));

    const allFollowups = getStoredFollowups();
    if (editingId) {
      const found = allFollowups.find((f) => f.id === editingId);
      if (found) {
        setCustomer(found.customer);
        setPhone(found.phone || "");
        setType(found.type);
        setDate(found.date);
        setArea(found.area);
        setPriority(found.priority);
        setStatus(found.status);
        setNotes(found.notes || "");
      }
    } else {
      const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setDate(today);
    }
  }, [editingId]);

  function handleCustomerChange(val: string) {
    setCustomer(val);
    const match = getStoredCustomers().find(
      (c) => c.name.toLowerCase() === val.trim().toLowerCase()
    );
    if (match) {
      if (!phone) setPhone(match.phone);
      if (!area) setArea(match.area);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !area.trim() || !date.trim()) {
      setError("Please fill in Customer Name, Due Date, and Area.");
      return;
    }

    const existing = getStoredFollowups();
    const record: FollowupRecord = {
      id: editingId || generateNextFollowupId(existing),
      customer: customer.trim(),
      phone: phone.trim() || undefined,
      type: type.trim() || TYPE_OPTIONS[0],
      date: date.trim(),
      area: area.trim(),
      priority,
      status,
      notes: notes.trim() || undefined,
    };

    upsertStoredFollowup(record);
    router.push("/dealer/followups");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <div>
          <Link
            href="/dealer/followups"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:underline mb-2"
          >
            <span className="material-symbols-outlined text-base">
              arrow_back
            </span>
            <span>Back to Follow-ups List</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {editingId ? "Edit Follow-up Task" : "Add New Follow-up"}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {editingId
              ? `Updating follow-up schedule ${editingId}.`
              : "Schedule a membrane replacement reminder, AMC renewal call, or TDS service visit."}
          </p>
        </div>
      </div>

      {/* Follow-up Form Card */}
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
              list="wz-customer-suggestions"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Dr. Arvind Senthil"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
            <datalist id="wz-customer-suggestions">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., +91 98421 11200"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Follow-up Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Due Date / Schedule <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g., Tomorrow, 11:30 AM"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Area / Location <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g., Sulur, Coimbatore"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as FollowupPriority)
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
              >
                {PRIORITY_OPTIONS.map((pr) => (
                  <option key={pr} value={pr}>
                    {pr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as FollowupStatus)}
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

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Service Notes / Remarks
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional instructions for technician or reminder call details..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15 resize-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/dealer/followups"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {editingId ? "save" : "add_task"}
            </span>
            <span>{editingId ? "Update Followup" : "Save Followup"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AddFollowupPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-8 text-sm text-slate-500">
          Loading follow-up form...
        </div>
      }
    >
      <FollowupFormContent />
    </Suspense>
  );
}
