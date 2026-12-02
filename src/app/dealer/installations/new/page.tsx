"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { InstallationRecord, InstallationStatus } from "../../dealerData";
import { getStoredCustomers } from "../../customers/customerStorage";
import {
  generateNextInstallationId,
  getStoredInstallations,
  upsertStoredInstallation,
} from "../installationStorage";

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

function InstallationFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editingId = searchParams.get("id");

  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [system, setSystem] = useState(SYSTEM_OPTIONS[0]);
  const [engineer, setEngineer] = useState("Murugan K. (Sr. Specialist)");
  const [timeSlot, setTimeSlot] = useState("");
  const [status, setStatus] = useState<InstallationStatus>("Scheduled");
  const [customerSuggestions, setCustomerSuggestions] = useState<string[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCusts = getStoredCustomers();
    setCustomerSuggestions(storedCusts.map((c) => c.name));

    const all = getStoredInstallations();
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
    const match = getStoredCustomers().find(
      (c) => c.name.toLowerCase() === val.trim().toLowerCase()
    );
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

    const existing = getStoredInstallations();
    const record: InstallationRecord = {
      id: editingId || generateNextInstallationId(existing),
      customer: customer.trim(),
      address: address.trim(),
      system: system.trim() || SYSTEM_OPTIONS[0],
      engineer: engineer.trim() || "Unassigned",
      timeSlot: timeSlot.trim(),
      status,
      step: STATUS_STEP_MAP[status] || 1,
    };

    upsertStoredInstallation(record);
    router.push("/dealer/installations");
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <Link
          href="/dealer/installations"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-blue hover:underline mb-2"
        >
          <span className="material-symbols-outlined text-base">
            arrow_back
          </span>
          <span>Back to Installations List</span>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {editingId ? "Edit Installation Job" : "Add New Installation"}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {editingId
            ? `Updating field installation schedule ${editingId}.`
            : "Assign a Water Zone engineer and schedule an RO installation slot."}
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
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              list="wz-install-customers"
              value={customer}
              onChange={(e) => handleCustomerChange(e.target.value)}
              placeholder="e.g., Naveen Kumar"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
            <datalist id="wz-install-customers">
              {customerSuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Installed RO System
            </label>
            <select
              value={system}
              onChange={(e) => setSystem(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              {SYSTEM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Installation Site Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="e.g., 74, West Power House Rd, Tatabad, Coimbatore"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Assigned Technician
            </label>
            <input
              type="text"
              value={engineer}
              onChange={(e) => setEngineer(e.target.value)}
              placeholder="e.g., Karthik S."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Scheduled Time Slot <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              placeholder="e.g., Today, 2:30 PM"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Pipeline Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as InstallationStatus)}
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

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <Link
            href="/dealer/installations"
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {editingId ? "save" : "engineering"}
            </span>
            <span>{editingId ? "Update Installation" : "Save Installation"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function AddInstallationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto p-8 text-sm text-slate-500">
          Loading installation form...
        </div>
      }
    >
      <InstallationFormContent />
    </Suspense>
  );
}
