import { ConsultationForm } from "@/components/ContactFormAndFaq";
import RealMapView from "@/components/RealMapView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Water Zone — Coimbatore Water Purification Experts",
  description:
    "Schedule a complimentary in-home TDS water audit, send an enquiry, contact our Coimbatore helpline, or inspect our service hubs on the live map.",
};

export default function ContactUsPage() {
  return (
    <div className="wz-page-col-surface">
      {/* ═══════════════════════════════════════════
          1. SPLIT EDITORIAL HERO + CIRCULAR PHOTO + 3 INFO CARDS
          ═══════════════════════════════════════════ */}
      <section className="wz-contact-hero">
        <div className="wz-container-1160">
          <div className="wz-contact-grid">
            {/* Left Centered Editorial Details */}
            <div className="wz-contact-left">
              <h1 className="wz-contact-h1">Contact Us</h1>

              <p className="wz-contact-intro">
                We are here to support every water purification need—for homes,
                offices, and industries across Coimbatore.
              </p>

              <div className="wz-contact-rule" />

              <div className="wz-contact-lines">
                <p>
                  <span className="wz-contact-key">Phone: </span>
                  <a href="tel:+917867891999" className="wz-contact-link">
                    +91 7867891999
                  </a>
                </p>
                <p>
                  <span className="wz-contact-key">Location: </span>
                  <span>West Power House Rd, Tatabad, Coimbatore - 641012</span>
                </p>
                <p>
                  <span className="wz-contact-key">Mail: </span>
                  <a
                    href="mailto:info@waterzone.in"
                    className="wz-contact-link"
                  >
                    info@waterzone.in
                  </a>
                </p>
              </div>
            </div>

            {/* Right Clean Circular Feature Image */}
            <div className="wz-contact-right">
              <div className="wz-contact-circle">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000&auto=format&fit=crop"
                  alt="Water Zone engineering and purity consultation desk"
                  className="wz-spotlight-img"
                />
              </div>
            </div>
          </div>

          {/* 3 Rectangular Accent Info Blocks: CALL US / LOCATION / HOURS */}
          <div className="wz-contact-cards">
            <div className="wz-contact-card">
              <div className="wz-contact-card-head">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  call
                </span>
                <h2 className="wz-contact-card-h2">Call Us</h2>
              </div>
              <div className="wz-contact-card-body">
                <a href="tel:+917867891999" className="wz-contact-tel">
                  +91 7867891999,
                </a>
                <a href="tel:+919843017435" className="wz-contact-tel">
                  +91 98430 17435, +91 98941 88975
                </a>
              </div>
            </div>

            <div className="wz-contact-card">
              <div className="wz-contact-card-head">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  location_on
                </span>
                <h2 className="wz-contact-card-h2">Location</h2>
              </div>
              <p className="wz-contact-card-body">
                NO: 12, West Power House Road, Near Post Office, Tatabad,
                Coimbatore - 641012
                <span className="wz-contact-card-note">
                  Saravanampatti • Sulur • Vadavalli
                </span>
              </p>
            </div>

            <div className="wz-contact-card">
              <div className="wz-contact-card-head">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  schedule
                </span>
                <h2 className="wz-contact-card-h2">Hours</h2>
              </div>
              <p className="wz-contact-card-body">
                Mon – Sat: 9:00 AM – 8:00 PM IST,
                <span className="wz-contact-card-note">
                  24-Hour Doorstep Service Dispatch
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. CONVERSATIONAL TOPIC-PILL & INLINE CONTACT FORM
          ═══════════════════════════════════════════ */}
      <section className="wz-contact-form-sec">
        <ConsultationForm />
      </section>

      {/* ═══════════════════════════════════════════
          3. STYLISH INTERACTIVE MAP VIEW
          ═══════════════════════════════════════════ */}
      <RealMapView />
    </div>
  );
}
