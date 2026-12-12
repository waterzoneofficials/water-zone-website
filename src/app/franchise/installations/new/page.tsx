"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type {
  InstallationRecord,
  InstallationStatus,
} from "../../franchiseData";
import {
  franchiseCustomersStore,
  franchiseInstallationsStore,
  generateNextPrefixedId,
} from "../../franchiseStorage";

const SYSTEM_OPTIONS = [
  "Aura Pro 9-Stage RO",
  "Vortex Touch Dispenser",
  "HydroGenesis Master (Whole House)",
  "AquaPure Compact RO",
  "Arctic Stream Bottleless Cooler (2 Units)",
  "Water Softener & Conditioning Unit",
  "Commercial RO 500 LPH Plant",
];

const STATUS_OPTIONS: InstallationStatus[] = [
  "Scheduled",
  "Parts Dispatched",
  "Out for Installation",
  "Completed",
];

const STATUS_STEP_MAP: Record<InstallationStatus, number> = {
  Scheduled: 1,
  "Parts Dispatched": 2,
  "Out for Installation": 3,
  Completed: 4,
};

function FranchiseInstallationFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [system, setSystem] = useState(SYSTEM_OPTIONS[0]);
  const [engineer, setEngineer] = useState("Suresh B. (Lead Tech)");
  const [timeSlot, setTimeSlot] = useState("");
  const [status, setStatus] = useState<InstallationStatus>("Scheduled");
  const [customerSuggestions, setCustomerSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCusts = franchiseCustomersStore.getAll();
    setCustomerSuggestions(storedCusts.map((c) => c.name));

    const all = franchiseInstallationsStore.getAll();
    if (editingId) {
      const found = all.find((item) => item.id === editingId);
      if (found) {
        setCustomer(found.customer);
        setAddress(found.address);
        setSystem(found.system);
        setEngineer(found.engineer);
        setTimeSlot(found.timeSlot);
        setStatus(found.status);
      }
    } else {
      const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setTimeSlot(`${today}, 11:00 AM`);
    }
  }, [editingId]);

  function handleCustomerChange(val: string) {
    setCustomer(val);
    const match = franchiseCustomersStore
      .getAll()
      .find((c) => c.name.toLowerCase() === val.trim().toLowerCase());
    if (match && !address) {
      setAddress(match.area);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !address.trim() || !timeSlot.trim()) {
      setError("Please fill in Customer Name, Site Address, and Time Slot.");
      return;
    }

    const existing = franchiseInstallationsStore.getAll();
    const record: InstallationRecord = {
      id:
        editingId ||
        generateNextPrefixedId(existing, "FINS-", 500),
      customer: customer.trim(),
      address: address.trim(),
      system: system.trim() || SYSTEM_OPTIONS[0],
      engineer: engineer.trim() || "Unassigned",
      timeSlot: timeSlot.trim(),
      status,
      step: STATUS_STEP_MAP[status] || 1,
    };

    franchiseInstallationsStore.upsert(record);
    router.push("/franchise/installations");
  }

  return (
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <Link href="/franchise/installations" className="df-back-link">
            <span className="material-symbols-outlined df-ic-16">
              arrow_back
            </span>
            <span>Back to Installations List</span>
          </Link>
          <h1 className="df-header-title">
            {editingId ? "Edit Installation Job" : "Add New Installation"}
          </h1>
          <p className="df-header-subtitle">
            {editingId
              ? `Updating field installation schedule ${editingId}.`
              : "Assign a Water Zone franchise engineer and schedule an RO installation slot."}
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
              list="wz-franchise-install-customers"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Deepak Narayanan"
              className="df-input"
            />
            <datalist id="wz-franchise-install-customers">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="df-field-label">RO Purifier System</label>
            <select
              value={system}
              onChange={(e) => setSystem(e.target.value)}
              className="df-select"
            >
              {SYSTEM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="df-form-full">
            <label className="df-field-label">
              Site Address <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g., 28, Diwan Bahadur Rd, RS Puram, Coimbatore"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Assigned Technician</label>
            <input
              type="text"
              value={engineer}
              onChange={(e) => setEngineer(e.target.value)}
              placeholder="Suresh B. (Lead Tech)"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">
              Scheduled Time Slot <span className="df-required">*</span>
            </label>
            <input
              type="text"
              required
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              placeholder="e.g., Today, 2:00 PM"
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Installation Status</label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as InstallationStatus)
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

        <div className="df-form-actions">
          <Link
            href="/franchise/installations"
            className="df-btn-outline df-btn-md"
          >
            Cancel
          </Link>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-16">save</span>
            <span>
              {editingId ? "Update Installation" : "Save Installation"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function NewFranchiseInstallationPage() {
  return (
    <Suspense
      fallback={
        <div className="df-loading-box">Loading installation form...</div>
      }
    >
      <FranchiseInstallationFormContent />
    </Suspense>
  );
}
