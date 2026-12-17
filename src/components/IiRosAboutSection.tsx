import Link from "next/link";
import { IIROS_ABOUT_PROFILE, IIROS_HERO } from "@/data/iirosImploderData";

export default function IiRosAboutSection() {
  return (
    <section id="iiros-profile" className="wz-iiros-sec wz-iiros-about-wrap">
      <div className="wz-container-1200">
        {/* Header & History Card */}
        <div className="wz-iiros-subhead">
          <span className="wz-iiros-pill">
            <span className="wz-iiros-pill-dot" />
            <span>IIROS Water Imploder Division â€¢ Coimbatore</span>
          </span>
          <h2 className="wz-iiros-hero-h2">
            Pioneering Non-Contact Water Conditioning Since{" "}
            {IIROS_ABOUT_PROFILE.heritageYear}
          </h2>
          <p className="wz-iiros-desc">{IIROS_ABOUT_PROFILE.history}</p>
        </div>

        {/* Achievements Metrics Strip */}
        <div className="wz-iiros-achieve-grid">
          {IIROS_ABOUT_PROFILE.achievements.map((item) => (
            <div key={item.metric} className="wz-iiros-achieve-card">
              <span className="wz-iiros-achieve-val">{item.metric}</span>
              <span className="wz-iiros-achieve-lbl">{item.label}</span>
            </div>
          ))}
        </div>

        {/* IIROS Vision & Mission Cards */}
        <div className="wz-iiros-two-col wz-iiros-gap-top">
          <div className="wz-iiros-vm-card wz-iiros-vm-blue">
            <div className="wz-iiros-vm-head">
              <div className="wz-iiros-feat-icon">
                <span className="material-symbols-outlined wz-ic-22">
                  visibility
                </span>
              </div>
              <span className="wz-iiros-chip-blue">IIROS Vision</span>
            </div>
            <h3 className="wz-iiros-card-title">
              Agricultural &amp; Industrial Hard-Water Resilience
            </h3>
            <p className="wz-iiros-card-text">{IIROS_ABOUT_PROFILE.vision}</p>
          </div>

          <div className="wz-iiros-vm-card wz-iiros-vm-green">
            <div className="wz-iiros-vm-head">
              <div className="wz-iiros-feat-icon wz-iiros-feat-icon-green">
                <span className="material-symbols-outlined wz-ic-22">eco</span>
              </div>
              <span className="wz-iiros-chip-green">IIROS Mission</span>
            </div>
            <h3 className="wz-iiros-card-title">
              Protecting Mother Earth With Zero Discharge
            </h3>
            <p className="wz-iiros-card-text">{IIROS_ABOUT_PROFILE.mission}</p>
          </div>
        </div>

        {/* Technology & Device Showcase */}
        <div className="wz-iiros-tech-card wz-iiros-gap-top">
          <div className="wz-iiros-tech-copy">
            <span className="wz-iiros-kicker">
              Multi-Core Implosion &amp; Electromagnetic Conditioning
            </span>
            <h3 className="wz-iiros-h3">
              How Non-Contact Copper Coil Conditioning Works
            </h3>
            <ul className="wz-iiros-tech-list">
              {IIROS_ABOUT_PROFILE.technologyNotes.map((note) => (
                <li key={note} className="wz-iiros-mini-li">
                  <span className="material-symbols-outlined wz-ic-18 wz-iiros-green-ic">
                    check_circle
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="wz-iiros-hq-note">
              <strong>Manufacturing &amp; Support HQ:</strong>{" "}
              {IIROS_ABOUT_PROFILE.location}
            </p>
            <div className="wz-iiros-btn-row">
              <Link
                href="/our-products#iiros-imploders"
                className="wz-iiros-btn-primary"
              >
                <span>View Hybrid &amp; Super Hybrid</span>
                <span className="material-symbols-outlined wz-ic-16">
                  arrow_forward
                </span>
              </Link>
              <Link href="/contact-us" className="wz-iiros-btn-green">
                Contact Technical Team
              </Link>
            </div>
          </div>

          <div className="wz-iiros-hero-media-grid">
            <div className="wz-iiros-device-frame">
              <img
                src={IIROS_HERO.primaryImage}
                alt="IIROS Hybrid copper coil domestic water conditioner"
                className="wz-iiros-device-img"
              />
              <span className="wz-iiros-device-tag">Hybrid Conditioning</span>
            </div>
            <div className="wz-iiros-device-frame">
              <img
                src={IIROS_HERO.secondaryImage}
                alt="IIROS Super Hybrid industrial pipeline water imploder"
                className="wz-iiros-device-img"
              />
              <span className="wz-iiros-device-tag wz-iiros-device-tag-green">
                Super Hybrid Industrial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
