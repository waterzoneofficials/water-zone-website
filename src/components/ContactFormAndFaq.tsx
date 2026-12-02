"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "How long does an in-home water purity audit take?",
    a: "A standard comprehensive in-home purity test takes approximately 30 to 45 minutes. Our certified technician conducts a multi-stage assay right at your sink, testing for Total Dissolved Solids (TDS), disinfectant byproducts, heavy metals, chlorine/chloramine, pH, and hardness. You receive immediate printed and digital results with transparent explanations.",
  },
  {
    q: "What is the typical duration for complete system installation?",
    a: "Under-sink point-of-use systems (such as the HydroZero series) take approximately 90 minutes with zero structural alterations. Whole-estate multi-stage systems generally require between 3 and 5 hours, executed by a two-person licensed plumbing team. We pressure-test all joints and flush the mineral cartridges before sign-off.",
  },
  {
    q: "What is covered under the Water Zone Purity Warranty?",
    a: "Every Water Zone system includes our 10-Year Architectural Integrity Warranty covering mechanical valves, housings, electronic sensors, and plumbing manifolds. The RO membrane carries a 5-year replacement guarantee, and all installations include our 1-year Zero-Drop Leak Guarantee backed by comprehensive insurance.",
  },
  {
    q: "Can Water Zone systems be installed in luxury rentals or historic properties?",
    a: "Yes. We offer drill-free, modular configurations specifically calibrated for luxury rental properties and historic residences. Our non-invasive quick-connect bypass valves ensure you can demount the unit in less than 30 minutes when moving, leaving existing fixtures completely unblemished.",
  },
  {
    q: "How often do mineral cores and filtration membranes need replacement?",
    a: "Pre-carbon and sediment stages are replaced once every 12 months. The bio-compatible remineralization cartridge lasts 12 to 18 months, while the core semi-permeable RO membrane is rated for 3 to 5 full years. Our smart faucets and mobile concierge track gallon usage and automatically ship refills before filtration quality drops.",
  },
];

export function ConsultationForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      id="schedule"
      className="lg:col-span-7 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-[0_12px_40px_rgba(14,59,67,0.04)] relative scroll-mt-28"
    >
      <div className="flex items-center justify-between pb-space-md mb-space-md border-b border-slate-100">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-blue font-bold block">
            Direct Consultation Dispatch
          </span>
          <h2 className="font-headline-md text-headline-md text-slate-900 font-bold mt-0.5">
            Schedule or Inquire
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-primary-blue animate-pulse" />
          <span className="font-label-sm text-label-sm text-primary-blue font-bold">
            Priority Queue Active
          </span>
        </div>
      </div>

      <form
        className={`space-y-space-md transition-opacity ${
          submitted ? "opacity-40 pointer-events-none" : ""
        }`}
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div className="flex flex-col space-y-1">
            <label
              className="font-label-md text-label-md text-primary"
              htmlFor="fullName"
            >
              Full Legal Name *
            </label>
            <input
              className="w-full px-space-md py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-on-surface font-body-md text-body-md placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue transition-all"
              id="fullName"
              placeholder="Dr. Arvind Senthil"
              required
              type="text"
            />
          </div>
          <div className="flex flex-col space-y-1">
            <label
              className="font-label-md text-label-md text-primary"
              htmlFor="phoneNumber"
            >
              Phone Number *
            </label>
            <input
              className="w-full px-space-md py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-on-surface font-body-md text-body-md placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue transition-all"
              id="phoneNumber"
              placeholder="+91 98430 17435"
              required
              type="tel"
            />
          </div>
        </div>

        <div className="flex flex-col space-y-1">
          <label
            className="font-label-md text-label-md text-primary"
            htmlFor="emailAddress"
          >
            Email Address *
          </label>
          <input
            className="w-full px-space-md py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-on-surface font-body-md text-body-md placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue transition-all"
            id="emailAddress"
            placeholder="name@company.com"
            required
            type="email"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div className="flex flex-col space-y-1">
            <label
              className="font-label-md text-label-md text-primary"
              htmlFor="serviceCategory"
            >
              Service of Interest
            </label>
            <select
              className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-all cursor-pointer"
              id="serviceCategory"
            >
              <option value="test">In-Home Water Testing &amp; Audit</option>
              <option value="consult">Product Architecture Consultation</option>
              <option value="tech">Technician Support &amp; Calibration</option>
              <option value="commercial">
                Commercial &amp; Architectural Systems
              </option>
              <option value="filters">Membrane &amp; Mineral Filter Refill</option>
            </select>
          </div>
          <div className="flex flex-col space-y-1">
            <label
              className="font-label-md text-label-md text-primary"
              htmlFor="waterSource"
            >
              Current Water Source
            </label>
            <select
              className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-all cursor-pointer"
              id="waterSource"
            >
              <option value="city">City Municipal Water</option>
              <option value="well">Private Mountain/Deep Well</option>
              <option value="borewell">Borewell &amp; Ground Basin</option>
              <option value="rain">Rainwater Harvesting / Other</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col space-y-1">
          <label
            className="font-label-md text-label-md text-primary"
            htmlFor="messageBody"
          >
            Describe Your Residence or Filtration Goals
          </label>
          <textarea
            className="w-full px-space-md py-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:bg-surface-container transition-all resize-none"
            id="messageBody"
            placeholder="Detail any existing hardness, chlorine scent, piping issues, or specific architectural requirements (e.g. under-sink, whole-estate, point-of-entry)..."
            rows={4}
          />
        </div>

        <div className="p-space-md rounded-lg bg-surface-container-low/70 flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-secondary">
              science
            </span>
            <div>
              <p className="font-label-md text-label-md text-primary">
                Complimentary Test Kit Included
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Includes 16-parameter heavy metal &amp; dissolved solids strip
                test.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              defaultChecked
              className="w-4 h-4 rounded text-primary-container focus:ring-0 cursor-pointer"
              id="kitRequest"
              type="checkbox"
            />
            <label
              className="font-label-sm text-label-sm text-primary cursor-pointer select-none"
              htmlFor="kitRequest"
            >
              Ship to my address
            </label>
          </div>
        </div>

        <button
          className="w-full py-4 px-space-lg rounded-full bg-primary-container hover:bg-primary text-on-primary font-headline-sm text-headline-sm transition-all shadow-[0_8px_24px_rgba(14,59,67,0.18)] flex items-center justify-center gap-3 cursor-pointer"
          type="submit"
        >
          <span>Send Message &amp; Request Free Test Kit</span>
          <span className="material-symbols-outlined">east</span>
        </button>
      </form>

      {submitted && (
        <div className="absolute inset-0 bg-surface-container-lowest/95 backdrop-blur-md rounded-xl flex flex-col items-center justify-center text-center p-space-xl z-20">
          <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center mb-space-sm text-on-secondary-container">
            <span className="material-symbols-outlined text-3xl">
              check_circle
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">
            Request Transmitted
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-space-md">
            Our senior water engineer in your regional zone has received your
            specifications. You will receive an SMS confirmation and digital
            dispatch tracking within 15 minutes.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-space-lg py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-space-sm">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden transition-all"
          >
            <button
              className="w-full px-space-lg py-space-md text-left flex items-center justify-between gap-space-md focus:outline-none cursor-pointer"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              type="button"
            >
              <span className="font-headline-sm text-headline-sm text-primary">
                {item.q}
              </span>
              <span
                className={`material-symbols-outlined text-secondary transition-transform duration-300 transform shrink-0 ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>
            {isOpen && (
              <div className="px-space-lg">
                <p className="font-body-md text-body-md text-on-surface-variant pb-space-md">
                  {item.a}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
