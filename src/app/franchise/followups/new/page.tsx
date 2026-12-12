"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type {
  FollowupPriority,
  FollowupRecord,
  FollowupStatus,
} from "../../franchiseData";
import {
  franchiseCustomersStore,
  franchiseFollowupsStore,
  generateNextPrefixedId,
} from "../../franchiseStorage";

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

function FranchiseFollowupFormContent() {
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
    const storedCusts = franchiseCustomersStore.getAll();
    setCustomerSuggestions(storedCusts.map((c) => c.name));

    const allFollowups = franchiseFollowupsStore.getAll();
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
    const match = franchiseCustomersStore
      .getAll()
      .find((c) => c.name.toLowerCase() === val.trim().toLowerCase());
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

    const existing = franchiseFollowupsStore.getAll();
    const record: FollowupRecord = {
      id:
        editingId ||
        generateNextPrefixedId(existing, "FF-", 4, 2),
      customer: customer.trim(),
      phone: phone.trim() || undefined,
      type: type.trim() || TYPE_OPTIONS[0],
      date: date.trim(),
      area: area.trim(),
      priority,
      status,
      notes: notes.trim() || undefined,
    };

    franchiseFollowupsStore.upsert(record);
    router.push("/franchise/followups");
  }

  return (
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/franchise/followups" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Follow-ups List</span>
          </Link>
          <h1 className="df-header-title">
            {editingId ? "Edit Follow-up Task" : "Add New Follow-up"}
          </h1>
          <p className="df-header-subtitle">
            {editingId
              ? `Updating follow-up schedule ${editingId}.`
              : "Schedule a membrane replacement reminder, AMC renewal call, or TDS service visit."}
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
            <label className="df-field-label">
              Customer Name <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              list="wz-franchise-followup-customers"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Kovai Precision Foundry"
              className="df-input"
            />
            <datalist id="wz-franchise-followup-customers">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="df-field-label">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98940 61200"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Follow-up Task</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="df-select"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="df-field-label">
              Due Date <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g., Tomorrow, 11:00 AM"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Area / Location <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g., RS Puram, Coimbatore"
              className="df-input"
            />
          </div>

          <div className="df-form-two-col">
            <div>
              <label className="df-field-label">Priority</label>
              <select
                value={priority}
                onChange={(e) =>
                  setPriority(e.target.value as FollowupPriority)
                }
                className="df-input-sm"
              >
                {PRIORITY_OPTIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="df-field-label">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as FollowupStatus)}
                className="df-input-sm"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="df-form-full">
            <label className="df-field-label">Service Notes</label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Technician instructions or TDS context..."
              className="df-textarea"
            />
          </div>
        </div>

        <div className="df-form-actions">
          <Link href="/franchise/followups" className="df-btn-outline df-btn-md">
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-16">save</span>
            <span>{editingId ? "Update Follow-up" : "Save Follow-up"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function NewFranchiseFollowupPage() {
  return (
    <Suspense
      fallback={<div className="df-loading-box">Loading follow-up form...</div>}
    >
      <FranchiseFollowupFormContent />
    </Suspense>
  );
}
