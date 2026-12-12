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
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/dealer/customers" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Customer List</span>
          </Link>
          <h1 className="df-header-title">
            {editingId ? "Edit Customer Profile" : "Add New Customer"}
          </h1>
          <p className="df-header-subtitle">
            {editingId
              ? `Updating customer record ${editingId}.`
              : "Register a new residential or commercial RO water purifier customer."}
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
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Rohit Sharma"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Phone Number <span className="df-required">*</span>
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., +91 98765 43210"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Email Address</label>
            <input
              type="email"
              value={email === "—" ? "" : email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., customer@gmail.com"
              className="df-input"
            />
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
              placeholder="e.g., Goundampalayam, Coimbatore"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Installed RO System / Model
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="df-select"
            >
              {MODEL_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="df-field-label">Account Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as CustomerStatus)}
              className="df-select"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="df-field-label">Installation Date</label>
            <input
              type="text"
              value={installDate}
              onChange={(e) => setInstallDate(e.target.value)}
              placeholder="e.g., 14 Jan 2024"
              className="df-input"
            />
          </div>

          <div className="df-form-two-col">
            <div>
              <label className="df-field-label">Raw TDS (PPM)</label>
              <input
                type="number"
                min={0}
                value={tdsBefore}
                onChange={(e) => setTdsBefore(e.target.value)}
                className="df-input"
              />
            </div>

            <div>
              <label className="df-field-label">Pure TDS (PPM)</label>
              <input
                type="number"
                min={0}
                value={tdsAfter}
                onChange={(e) => setTdsAfter(e.target.value)}
                className="df-input"
              />
            </div>
          </div>
        </div>

        <div className="df-form-actions">
          <Link href="/dealer/customers" className="df-btn-outline df-btn-md">
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-18">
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
        <div className="df-loading-box">Loading customer form...</div>
      }
    >
      <CustomerFormContent />
    </Suspense>
  );
}
