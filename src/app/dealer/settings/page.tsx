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
    <div className="df-form-page">
      <div className="df-header-card">
        <div>
          <h1 className="df-header-title">Profile Settings</h1>
          <p className="df-header-subtitle">
            Update your Water Zone franchise profile and contact details.
          </p>
        </div>
      </div>

      {savedBanner && (
        <div className="df-toast-success df-toast-success-lg">
          <div className="df-toast-left">
            <span className="material-symbols-outlined df-ic-20 df-ic-emerald">
              check_circle
            </span>
            <span>
              Profile updated successfully for {profile.franchiseName}.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSavedBanner(false)}
            className="df-toast-dismiss"
          >
            Dismiss
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="df-form-card">
        <div className="df-identity-banner">
          <div className="df-identity-logo">
            <img
              src="/water-zone.png"
              alt="Water Zone Logo"
              className="df-identity-logo-img"
            />
          </div>
          <div>
            <div className="df-identity-title-row">
              <h2 className="df-identity-title">{profile.franchiseName}</h2>
              <span className="material-symbols-outlined df-ic-20 df-ic-primary">
                verified
              </span>
            </div>
            <p className="df-identity-sub">
              Official Master Franchise • {profile.hqAddress}
            </p>
            <span className="df-identity-tier">Tier 1 Platinum Franchise</span>
          </div>
        </div>

        <div className="df-form-grid">
          <div>
            <label className="df-field-label">Franchise Name</label>
            <input
              type="text"
              required
              value={profile.franchiseName}
              onChange={(e) =>
                setProfile({ ...profile, franchiseName: e.target.value })
              }
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Franchise Code / ID</label>
            <input
              type="text"
              required
              value={profile.franchiseId}
              onChange={(e) =>
                setProfile({ ...profile, franchiseId: e.target.value })
              }
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Operations Manager</label>
            <input
              type="text"
              required
              value={profile.managerName}
              onChange={(e) =>
                setProfile({ ...profile, managerName: e.target.value })
              }
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Authorized Contact Phone</label>
            <input
              type="tel"
              required
              value={profile.contactPhone}
              onChange={(e) =>
                setProfile({ ...profile, contactPhone: e.target.value })
              }
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Franchise Email</label>
            <input
              type="email"
              required
              value={profile.franchiseEmail}
              onChange={(e) =>
                setProfile({ ...profile, franchiseEmail: e.target.value })
              }
              className="df-input"
            />
          </div>

          <div>
            <label className="df-field-label">Guaranteed Service SLA</label>
            <select
              value={profile.serviceSla}
              onChange={(e) =>
                setProfile({ ...profile, serviceSla: e.target.value })
              }
              className="df-select"
            >
              <option value="12 Hours">12 Hours (Express)</option>
              <option value="24 Hours">24 Hours (Standard SLA)</option>
              <option value="48 Hours">48 Hours (Extended)</option>
            </select>
          </div>

          <div className="df-form-full">
            <label className="df-field-label">Headquarters Address</label>
            <input
              type="text"
              required
              value={profile.hqAddress}
              onChange={(e) =>
                setProfile({ ...profile, hqAddress: e.target.value })
              }
              className="df-input"
            />
          </div>
        </div>

        <div className="df-form-actions">
          <button
            type="button"
            onClick={() => persistProfile(DEFAULT_PROFILE)}
            className="df-btn-outline df-btn-md"
          >
            Reset Defaults
          </button>
          <button type="submit" className="df-btn-primary df-btn-lg">
            <span className="material-symbols-outlined df-ic-18">save</span>
            <span>Update Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
}
