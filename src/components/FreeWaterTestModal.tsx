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
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#02143d]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wz-free-test-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-[820px] grid-cols-1 overflow-hidden border border-slate-200 bg-white shadow-[0_32px_72px_-16px_rgba(2,20,62,0.45)] md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip Across Modal */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-[#02318d] via-[#e59855] to-[#d97724]"
        />

        {/* Left Corporate Brand & Assurance Panel */}
        <div className="relative flex flex-col justify-between bg-[#021c54] p-7 text-white md:col-span-5 md:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#e59855]/15 blur-2xl"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center bg-white px-3 py-1.5 shadow-xs">
              <img
                src="/water-zone.png"
                alt="Water Zone"
                className="h-6 w-auto object-contain"
              />
            </div>

            <p className="mt-6 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#e59855]">
              {isReachOut ? "Water Quality Desk" : "Coimbatore HQ • Since 2011"}
            </p>

            <h4 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-white">
              {isReachOut
                ? "On-Site TDS & Hardness Inspection"
                : "Pure Water Systems Built Around Your Source"}
            </h4>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              {isReachOut
                ? "Schedule a complimentary doorstep water assessment with calibrated instrumentation for homes, farms, and commercial plants."
                : "From residential RO purification to chemical-free IIROS electromagnetic conditioning, get clear engineering guidance."}
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/15 pt-5 text-xs text-slate-200">
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined wz-ic-16 mt-0.5 shrink-0 text-[#e59855]"
                  aria-hidden="true"
                >
                  verified
                </span>
                <span>4,900+ residential &amp; industrial installations</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined wz-ic-16 mt-0.5 shrink-0 text-[#e59855]"
                  aria-hidden="true"
                >
                  science
                </span>
                <span>Zero-obligation TDS, pH &amp; hardness check</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined wz-ic-16 mt-0.5 shrink-0 text-[#e59855]"
                  aria-hidden="true"
                >
                  support_agent
                </span>
                <span>Direct specialist callback within 2 hours</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 mt-8 border-t border-white/15 pt-4 text-[11px] text-slate-300">
            <p className="font-semibold text-white">Direct Support Desk</p>
            <p className="mt-0.5">+91 98430 17435 &bull; info@waterzone.in</p>
          </div>
        </div>

        {/* Right Structured Corporate Form Column */}
        <div className="relative flex flex-col justify-center bg-white p-6 sm:p-8 md:col-span-7 md:p-9">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form dialogue"
            className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#02318d] hover:text-[#02318d]"
          >
            <span className="material-symbols-outlined wz-ic-18">close</span>
          </button>

          <div className="pr-8">
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#d97724]">
              {isReachOut
                ? "Reach Out • Coimbatore HQ"
                : "Welcome to Water Zone & IIROS"}
            </span>
            <h3
              id="wz-free-test-modal-title"
              className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0f172a]"
            >
              {isReachOut ? "Get a Free Water Test" : "Quick Water Consultation"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              {isReachOut
                ? "Share your contact details and our water specialist team will reach out to schedule your free TDS and water quality check."
                : "Enter your contact details below so our team can assist you with the right RO purifier or Water Imploder solution."}
            </p>
          </div>

          {error && (
            <div
              className="mt-4 flex items-center gap-2 border border-[#edb582] bg-[#fcf3ea] px-3.5 py-2.5 text-xs font-semibold text-[#b45309]"
              role="alert"
            >
              <span className="material-symbols-outlined wz-ic-16">error</span>
              <span>{error}</span>
            </div>
          )}

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wz-lead-name"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600"
                >
                  Full Name <span className="text-[#d97724]">*</span>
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
                  className="w-full border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-[#0f172a] placeholder:text-slate-400 transition-colors focus:border-[#02318d] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wz-lead-mobile"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600"
                >
                  Mobile Number <span className="text-[#d97724]">*</span>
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
                  className="w-full border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-[#0f172a] placeholder:text-slate-400 transition-colors focus:border-[#02318d] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                isReachOut ? "sm:grid-cols-2" : ""
              }`}
            >
              <div>
                <label
                  htmlFor="wz-lead-email"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600"
                >
                  Email ID{" "}
                  <span className="font-normal lowercase tracking-normal text-slate-400">
                    (Optional)
                  </span>
                </label>
                <input
                  id="wz-lead-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g., name@example.com"
                  className="w-full border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-[#0f172a] placeholder:text-slate-400 transition-colors focus:border-[#02318d] focus:bg-white focus:outline-none"
                />
              </div>

              {isReachOut && (
                <div>
                  <label
                    htmlFor="wz-lead-area"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.1em] text-slate-600"
                  >
                    City / Area{" "}
                    <span className="font-normal lowercase tracking-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="wz-lead-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g., Tatabad, Coimbatore"
                    className="w-full border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-xs font-medium text-[#0f172a] placeholder:text-slate-400 transition-colors focus:border-[#02318d] focus:bg-white focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="wz-btn-primary w-full py-3 text-xs uppercase tracking-[0.08em]"
              >
                <span>
                  {isReachOut
                    ? "Submit & Request Callback"
                    : "Submit & Continue"}
                </span>
                <span
                  className="material-symbols-outlined wz-ic-16"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </button>
              <p className="mt-2.5 text-center text-[10.5px] font-medium text-slate-400">
                Trusted by 10,000+ homes, farms &amp; businesses &bull; Zero spam guarantee
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
