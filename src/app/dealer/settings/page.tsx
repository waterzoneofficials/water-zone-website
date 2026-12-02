"use client";

import { useEffect, useState } from "react";

interface ProfileSettingsState {
  franchiseName: string;
  franchiseId: string;
  managerName: string;
  contactPhone: string;
  franchiseEmail: string;
  hqAddress: string;
  serviceSla: string;
}

const DEFAULT_PROFILE: ProfileSettingsState = {
  franchiseName: "Kavitha Water Systems",
  franchiseId: "WZ-DLR-641012",
  managerName: "Kavitha Rajendran",
  contactPhone: "+91 98430 17435",
  franchiseEmail: "dealer@waterzone.in",
  hqAddress: "Tatabad, Coimbatore - 641012",
  serviceSla: "24 Hours",
};

const STORAGE_KEY = "wz_dealer_settings_v1";

export default function DealerSettingsPage() {
  const [profile, setProfile] =
    useState<ProfileSettingsState>(DEFAULT_PROFILE);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProfileSettingsState>;
        setProfile((prev) => ({
          ...prev,
          franchiseName: parsed.franchiseName ?? prev.franchiseName,
          franchiseId: parsed.franchiseId ?? prev.franchiseId,
          managerName: parsed.managerName ?? prev.managerName,
          contactPhone: parsed.contactPhone ?? prev.contactPhone,
          franchiseEmail: parsed.franchiseEmail ?? prev.franchiseEmail,
          hqAddress: parsed.hqAddress ?? prev.hqAddress,
          serviceSla: parsed.serviceSla ?? prev.serviceSla,
        }));
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  function persistProfile(nextState: ProfileSettingsState) {
    setProfile(nextState);
    try {
      const existingRaw = window.localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...existing, ...nextState })
      );
    } catch {
      // ignore storage quota errors
    }
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    persistProfile(profile);
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Profile Settings
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Update your Water Zone franchise profile and contact details.
        </p>
      </div>

      {/* Saved Confirmation Toast */}
      {savedBanner && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-emerald-600">
              check_circle
            </span>
            <span>Profile updated successfully for {profile.franchiseName}.</span>
          </div>
          <button
            type="button"
            onClick={() => setSavedBanner(false)}
            className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Profile Update Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-[0_2px_16px_rgba(15,23,42,0.03)] space-y-6"
      >
        {/* Identity Banner */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm p-2.5 border border-slate-200 shrink-0">
            <img
              src="/water-zone.png"
              alt="Water Zone Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-xl text-slate-900">
                {profile.franchiseName}
              </h2>
              <span className="material-symbols-outlined text-primary-blue text-xl">
                verified
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Official Master Franchise • {profile.hqAddress}
            </p>
            <span className="inline-block mt-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700">
              Tier 1 Platinum Franchise
            </span>
          </div>
        </div>

        {/* Profile Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Franchise Name
            </label>
            <input
              type="text"
              required
              value={profile.franchiseName}
              onChange={(e) =>
                setProfile({ ...profile, franchiseName: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Franchise Code / ID
            </label>
            <input
              type="text"
              required
              value={profile.franchiseId}
              onChange={(e) =>
                setProfile({ ...profile, franchiseId: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Operations Manager
            </label>
            <input
              type="text"
              required
              value={profile.managerName}
              onChange={(e) =>
                setProfile({ ...profile, managerName: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Authorized Contact Phone
            </label>
            <input
              type="tel"
              required
              value={profile.contactPhone}
              onChange={(e) =>
                setProfile({ ...profile, contactPhone: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Franchise Email
            </label>
            <input
              type="email"
              required
              value={profile.franchiseEmail}
              onChange={(e) =>
                setProfile({ ...profile, franchiseEmail: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Guaranteed Service SLA
            </label>
            <select
              value={profile.serviceSla}
              onChange={(e) =>
                setProfile({ ...profile, serviceSla: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            >
              <option value="12 Hours">12 Hours (Express)</option>
              <option value="24 Hours">24 Hours (Standard SLA)</option>
              <option value="48 Hours">48 Hours (Extended)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Headquarters Address
            </label>
            <input
              type="text"
              required
              value={profile.hqAddress}
              onChange={(e) =>
                setProfile({ ...profile, hqAddress: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-primary-blue focus:ring-2 focus:ring-blue-500/15"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => persistProfile(DEFAULT_PROFILE)}
            className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            Reset Defaults
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            <span>Update Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}
