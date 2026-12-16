"use client";

import { useEffect, useState } from "react";

export type WaterTestModalMode = "initial" | "reach-out";

interface FreeWaterTestModalProps {
  isOpen: boolean;
  mode: WaterTestModalMode;
  onClose: () => void;
}

export default function FreeWaterTestModal({
  isOpen,
  mode,
  onClose,
}: FreeWaterTestModalProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = mobile.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your full name.");
      return;
    }

    if (digits.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      window.localStorage.setItem(
        "wz_last_enquiry",
        JSON.stringify({
          name: trimmedName,
          mobile: mobile.trim(),
          email: email.trim() || undefined,
          area: area.trim() || undefined,
          mode,
          submittedAt: new Date().toISOString(),
        })
      );
      window.sessionStorage.setItem("wz_initial_lead_done", "true");
    } catch {
      // Ignore storage errors cleanly
    }

    setName("");
    setMobile("");
    setEmail("");
    setArea("");
    setError("");
    onClose();
  }

  const isReachOut = mode === "reach-out";

  return (
    <div
      className="wz-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wz-free-test-modal-title"
      onClick={onClose}
    >
      <div className="wz-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form dialogue"
          className="wz-modal-close"
        >
          <span className="material-symbols-outlined wz-ic-20">close</span>
        </button>

        <span className="wz-modal-kicker">
          {isReachOut
            ? "Reach Out • Coimbatore HQ"
            : "Welcome to Water Zone & IIROS"}
        </span>
        <h3 id="wz-free-test-modal-title" className="wz-modal-h3">
          {isReachOut ? "Get a Free Water Test" : "Quick Water Consultation"}
        </h3>
        <p className="wz-modal-sub">
          {isReachOut
            ? "Share your contact details and our water specialist team will reach out to schedule your free TDS and water quality check."
            : "Enter your contact details below so our team can assist you with the right RO purifier or Water Imploder solution."}
        </p>

        {error && (
          <div className="wz-modal-error" role="alert">
            <span className="material-symbols-outlined wz-ic-16">error</span>
            <span>{error}</span>
          </div>
        )}

        <form className="wz-modal-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="wz-lead-name" className="wz-modal-label">
              Name <span className="wz-modal-req">*</span>
            </label>
            <input
              id="wz-lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              placeholder="Enter your full name"
              className="wz-modal-input"
            />
          </div>

          <div>
            <label htmlFor="wz-lead-mobile" className="wz-modal-label">
              Mobile Number <span className="wz-modal-req">*</span>
            </label>
            <input
              id="wz-lead-mobile"
              type="tel"
              required
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g., +91 98765 43210"
              className="wz-modal-input"
            />
          </div>

          <div>
            <label htmlFor="wz-lead-email" className="wz-modal-label">
              Email ID{" "}
              <span className="wz-modal-optional">(Optional)</span>
            </label>
            <input
              id="wz-lead-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g., name@example.com"
              className="wz-modal-input"
            />
          </div>

          {isReachOut && (
            <div>
              <label htmlFor="wz-lead-area" className="wz-modal-label">
                City / Area{" "}
                <span className="wz-modal-optional">(Optional)</span>
              </label>
              <input
                id="wz-lead-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g., Tatabad, Coimbatore"
                className="wz-modal-input"
              />
            </div>
          )}

          <button type="submit" className="wz-btn-primary wz-modal-submit">
            <span>
              {isReachOut ? "Submit & Request Callback" : "Submit & Continue"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
