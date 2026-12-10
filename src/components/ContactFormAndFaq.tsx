"use client";

import { useState } from "react";

const INTEREST_TOPICS = [
  "In-Home TDS Water Test",
  "Domestic RO Purifier",
  "Commercial / Industrial Plant",
  "Technician Support & AMC",
  "Filter Refill & Spares",
  "Dealer Partnership",
  "Other",
] as const;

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
  const [selectedTopic, setSelectedTopic] = useState<string>(INTEREST_TOPICS[0]);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      id="schedule"
      className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-[0_20px_55px_rgba(2,49,141,0.07)] p-7 sm:p-11 lg:p-14 scroll-mt-28"
    >
      {/* Subtle Top-Right Warm/Blue Atmospheric Glow matching reference UI */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(2,49,141,0.12)_0%,rgba(59,130,246,0.06)_45%,transparent_72%)]"
      />

      <div className="relative z-10 max-w-4xl">
        {/* Title & Intro */}
        <h2 className="text-3xl sm:text-5xl font-bold text-[#041436] tracking-tight">
          Contact US
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          Got a question, or want to schedule a free TDS check with Water Zone?
          Choose your topic of interest, fill in your details below, and our
          Coimbatore team will get back to you promptly.
        </p>

        <form
          className={`mt-8 sm:mt-10 space-y-8 transition-opacity ${
            submitted ? "opacity-35 pointer-events-none" : ""
          }`}
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          {/* Topic Pill Selector ("I'm interested in ...") */}
          <div>
            <p className="text-base sm:text-lg font-semibold text-[#041436] mb-3.5">
              I&apos;m interested in ...
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {INTEREST_TOPICS.map((topic) => {
                const isActive = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#041436] text-white border-[#041436] shadow-sm"
                        : "bg-white text-slate-600 border-slate-300 hover:border-primary-blue hover:text-primary-blue"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conversational Inline Underline Inputs */}
          <div className="space-y-6 text-base sm:text-xl font-medium text-[#041436]">
            {/* Line 1: Hello, my name is ___ */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <label htmlFor="fullName" className="shrink-0">
                Hello, my name is
              </label>
              <input
                id="fullName"
                type="text"
                required
                placeholder="Full name *"
                className="flex-1 min-w-[200px] sm:min-w-[280px] border-b border-slate-300 focus:border-primary-blue bg-transparent px-1 py-1.5 text-base sm:text-lg font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors"
              />
              <span className="hidden sm:inline text-slate-400">,</span>
            </div>

            {/* Line 2: my phone is ___ using ___ water */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <label htmlFor="phoneNumber" className="shrink-0">
                My contact number is
              </label>
              <input
                id="phoneNumber"
                type="tel"
                required
                placeholder="+91 98430 17435 *"
                className="flex-1 min-w-[180px] sm:min-w-[220px] border-b border-slate-300 focus:border-primary-blue bg-transparent px-1 py-1.5 text-base sm:text-lg font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors"
              />
              <label htmlFor="waterSource" className="shrink-0">
                for
              </label>
              <select
                id="waterSource"
                className="min-w-[180px] sm:min-w-[210px] border-b border-slate-300 focus:border-primary-blue bg-transparent px-1 py-1.5 text-base sm:text-lg font-normal text-slate-800 focus:outline-none cursor-pointer transition-colors"
              >
                <option value="city">City Municipal Water</option>
                <option value="borewell">Borewell &amp; Ground Water</option>
                <option value="well">Private Deep Well</option>
                <option value="rain">Rainwater / Other</option>
              </select>
              <span className="hidden sm:inline text-slate-400">.</span>
            </div>

            {/* Line 3: You can reach me at ___ */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <label htmlFor="emailAddress" className="shrink-0">
                You can reach me at
              </label>
              <input
                id="emailAddress"
                type="email"
                required
                placeholder="Email Address *"
                className="flex-1 min-w-[220px] sm:min-w-[300px] border-b border-slate-300 focus:border-primary-blue bg-transparent px-1 py-1.5 text-base sm:text-lg font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors"
              />
            </div>

            {/* Line 4: Additional Notes */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <label htmlFor="messageBody" className="shrink-0">
                Water &amp; property notes:
              </label>
              <input
                id="messageBody"
                type="text"
                placeholder="Tell us your area in Coimbatore, TDS issues, or preferred callback time"
                className="flex-1 min-w-[240px] border-b border-slate-300 focus:border-primary-blue bg-transparent px-1 py-1.5 text-base sm:text-lg font-normal text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Bottom Bar: Complimentary Kit Toggle & Leaf-Cut Submit CTA */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <label
              htmlFor="kitRequest"
              className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium cursor-pointer select-none"
            >
              <input
                defaultChecked
                id="kitRequest"
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 text-primary-blue focus:ring-0 cursor-pointer"
              />
              <span>
                Include complimentary 16-parameter TDS &amp; hardness check
              </span>
            </label>

            <button
              type="submit"
              className="wz-btn-primary px-8 py-3.5 text-sm cursor-pointer"
            >
              <span>Send Enquiry</span>
              <span className="material-symbols-outlined text-[18px]">
                east
              </span>
            </button>
          </div>
        </form>
      </div>

      {submitted && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-8 z-20">
          <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mb-4 text-primary-blue">
            <span className="material-symbols-outlined text-3xl">
              check_circle
            </span>
          </div>
          <h3 className="text-2xl font-bold text-[#041436] mb-2">
            Enquiry Submitted
          </h3>
          <p className="text-sm sm:text-base text-slate-600 max-w-md mb-6 leading-relaxed">
            Your <span className="font-semibold text-primary-blue">{selectedTopic}</span>{" "}
            request has been logged with our Coimbatore technical desk. A
            Water Zone engineer will contact you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="wz-btn-primary px-7 py-2.5 text-xs cursor-pointer"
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
