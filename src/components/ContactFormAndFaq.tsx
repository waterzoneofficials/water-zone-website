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
    <div id="schedule" className="wz-consult-card">
      {/* Subtle Top-Right Warm/Blue Atmospheric Glow matching reference UI */}
      <div aria-hidden="true" className="wz-consult-glow" />

      <div className="wz-consult-inner">
        {/* Title & Intro */}
        <h2 className="wz-consult-h2">Contact US</h2>
        <p className="wz-consult-intro">
          Got a question, or want to schedule a free TDS check with Water Zone?
          Choose your topic of interest, fill in your details below, and our
          Coimbatore team will get back to you promptly.
        </p>

        <form
          className={`wz-consult-form ${
            submitted ? "wz-consult-form-dim" : ""
          }`}
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          {/* Topic Pill Selector ("I'm interested in ...") */}
          <div>
            <p className="wz-consult-topics-lbl">I&apos;m interested in ...</p>
            <div className="wz-consult-pills">
              {INTEREST_TOPICS.map((topic) => {
                const isActive = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`wz-consult-pill ${
                      isActive ? "wz-consult-pill-active" : ""
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conversational Inline Underline Inputs */}
          <div className="wz-consult-sentences">
            {/* Line 1: Hello, my name is ___ */}
            <div className="wz-consult-line">
              <label htmlFor="fullName" className="wz-shrink-0">
                Hello, my name is
              </label>
              <input
                id="fullName"
                type="text"
                required
                placeholder="Full name *"
                className="wz-consult-line-input"
              />
              <span className="wz-consult-comma">,</span>
            </div>

            {/* Line 2: my phone is ___ using ___ water */}
            <div className="wz-consult-line">
              <label htmlFor="phoneNumber" className="wz-shrink-0">
                My contact number is
              </label>
              <input
                id="phoneNumber"
                type="tel"
                required
                placeholder="+91 98430 17435 *"
                className="wz-consult-line-input wz-consult-line-phone"
              />
              <label htmlFor="waterSource" className="wz-shrink-0">
                for
              </label>
              <select id="waterSource" className="wz-consult-select">
                <option value="city">City Municipal Water</option>
                <option value="borewell">Borewell &amp; Ground Water</option>
                <option value="well">Private Deep Well</option>
                <option value="rain">Rainwater / Other</option>
              </select>
              <span className="wz-consult-comma">.</span>
            </div>

            {/* Line 3: You can reach me at ___ */}
            <div className="wz-consult-line">
              <label htmlFor="emailAddress" className="wz-shrink-0">
                You can reach me at
              </label>
              <input
                id="emailAddress"
                type="email"
                required
                placeholder="Email Address *"
                className="wz-consult-line-input"
              />
            </div>

            {/* Line 4: Additional Notes */}
            <div className="wz-consult-line">
              <label htmlFor="messageBody" className="wz-shrink-0">
                Water &amp; property notes:
              </label>
              <input
                id="messageBody"
                type="text"
                placeholder="Tell us your area in Coimbatore, TDS issues, or preferred callback time"
                className="wz-consult-line-input"
              />
            </div>
          </div>

          {/* Bottom Bar: Complimentary Kit Toggle & Leaf-Cut Submit CTA */}
          <div className="wz-consult-foot">
            <label htmlFor="kitRequest" className="wz-consult-check-lbl">
              <input
                defaultChecked
                id="kitRequest"
                type="checkbox"
                className="wz-consult-checkbox"
              />
              <span>
                Include complimentary 16-parameter TDS &amp; hardness check
              </span>
            </label>

            <button
              type="submit"
              className="wz-btn-primary wz-consult-submit-btn"
            >
              <span>Send Enquiry</span>
              <span className="material-symbols-outlined wz-ic-18">east</span>
            </button>
          </div>
        </form>
      </div>

      {submitted && (
        <div className="wz-consult-overlay">
          <div className="wz-consult-overlay-icon">
            <span className="material-symbols-outlined wz-ic-30">
              check_circle
            </span>
          </div>
          <h3 className="wz-consult-overlay-h3">Enquiry Submitted</h3>
          <p className="wz-consult-overlay-p">
            Your{" "}
            <span className="wz-consult-topic-highlight">{selectedTopic}</span>{" "}
            request has been logged with our Coimbatore technical desk. A Water
            Zone engineer will contact you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="wz-btn-primary wz-consult-dismiss-btn"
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
    <div className="wz-faq-list">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="wz-faq-item">
            <button
              className="wz-faq-btn"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              type="button"
            >
              <span className="wz-faq-q">{item.q}</span>
              <span
                className={`material-symbols-outlined wz-faq-chevron ${
                  isOpen ? "wz-faq-chevron-open" : ""
                }`}
              >
                expand_more
              </span>
            </button>
            {isOpen && (
              <div className="wz-faq-ans-wrap">
                <p className="wz-faq-ans">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
