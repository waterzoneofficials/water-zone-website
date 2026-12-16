import Link from "next/link";
import {
  IIROS_APPLICATIONS,
  IIROS_HERO,
  IIROS_PRODUCTS,
  IIROS_ZERO_FEATURES,
} from "@/data/iirosImploderData";

export default function IiRosHomeSection() {
  return (
    <section
      id="iiros-water-imploder"
      className="wz-iiros-sec wz-iiros-home-wrap"
    >
      <div className="wz-container">
        {/* 1. IIROS Hero Highlight Banner */}
        <div className="wz-iiros-hero-card">
          <div className="wz-iiros-hero-copy">
            <span className="wz-iiros-pill">
              <span className="wz-iiros-pill-dot" />
              <span>{IIROS_HERO.eyebrow}</span>
            </span>

            <h2 className="wz-iiros-hero-h2">{IIROS_HERO.title}</h2>
            <p className="wz-iiros-hero-sub">{IIROS_HERO.subtitle}</p>

            <div className="wz-iiros-stat-strip">
              {IIROS_HERO.highlights.map((stat) => (
                <div key={stat.label} className="wz-iiros-stat-box">
                  <span className="wz-iiros-stat-val">{stat.value}</span>
                  <span className="wz-iiros-stat-lbl">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="wz-iiros-btn-row">
              <Link
                href="/our-products#iiros-imploders"
                className="wz-iiros-btn-primary"
              >
                <span>Explore Hybrid &amp; Super Hybrid</span>
                <span className="material-symbols-outlined wz-ic-16">
                  arrow_forward
                </span>
              </Link>
              <Link href="/contact-us#schedule" className="wz-iiros-btn-green">
                <span>Book Imploder Consultation</span>
                <span className="material-symbols-outlined wz-ic-16">
                  north_east
                </span>
              </Link>
            </div>
          </div>

          <div className="wz-iiros-hero-media-grid">
            <div className="wz-iiros-device-frame">
              <img
                src={IIROS_HERO.primaryImage}
                alt="IIROS Hybrid Water Imploder unit on domestic pipe"
                className="wz-iiros-device-img"
              />
              <span className="wz-iiros-device-tag">
                Hybrid • Up to 2,000 LPH
              </span>
            </div>
            <div className="wz-iiros-device-frame">
              <img
                src={IIROS_HERO.secondaryImage}
                alt="IIROS Super Hybrid Water Imploder unit on industrial pipeline"
                className="wz-iiros-device-img"
              />
              <span className="wz-iiros-device-tag wz-iiros-device-tag-green">
                Super Hybrid • Up to 5,000 LPH
              </span>
            </div>
          </div>
        </div>

        {/* 2. Product Highlights: Hybrid vs Super Hybrid Preview */}
        <div className="wz-iiros-subhead">
          <span className="wz-iiros-kicker">IIROS Product Lineup</span>
          <h3 className="wz-iiros-h3">
            Hybrid &amp; Super Hybrid Water Imploders
          </h3>
          <p className="wz-iiros-desc">
            Non-contact dual-inductor copper conditioning systems tailored for
            residential pipes, agriculture drip lines, poultry farms, and heavy
            industrial utility plants.
          </p>
        </div>

        <div className="wz-iiros-two-col">
          {IIROS_PRODUCTS.map((prod) => (
            <div key={prod.id} className="wz-iiros-preview-card">
              <div className="wz-iiros-preview-media">
                <img
                  src={prod.image}
                  alt={prod.alt}
                  className="wz-iiros-preview-img"
                />
                <span className="wz-iiros-preview-badge">{prod.badge}</span>
              </div>
              <div className="wz-iiros-preview-body">
                <div className="wz-iiros-meta-chips">
                  <span className="wz-iiros-chip-blue">
                    {prod.capacityLabel}
                  </span>
                  <span className="wz-iiros-chip-green">{prod.tdsLabel}</span>
                </div>
                <h4 className="wz-iiros-card-title">{prod.name}</h4>
                <p className="wz-iiros-card-text">{prod.tagline}</p>
                <ul className="wz-iiros-mini-list">
                  {prod.benefits.slice(0, 2).map((b) => (
                    <li key={b} className="wz-iiros-mini-li">
                      <span className="material-symbols-outlined wz-ic-16 wz-iiros-green-ic">
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="wz-iiros-card-foot">
                  <Link
                    href={`/our-products#${prod.id}`}
                    className="wz-iiros-text-link"
                  >
                    <span>View Technical Specs</span>
                    <span className="material-symbols-outlined wz-ic-16">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Key Features & Eco Benefits ("The Zeros") */}
        <div className="wz-iiros-subhead wz-iiros-gap-top">
          <span className="wz-iiros-kicker">Zero-Waste Engineering</span>
          <h3 className="wz-iiros-h3">Why Choose IIROS Water Imploder?</h3>
          <p className="wz-iiros-desc">
            Designed in Coimbatore since 2011 to eliminate scale and soil
            pollution without salt, chemicals, replacement filters, or wasted
            water.
          </p>
        </div>

        <div className="wz-iiros-feat-grid">
          {IIROS_ZERO_FEATURES.map((feat) => (
            <div key={feat.title} className="wz-iiros-feat-card">
              <div className="wz-iiros-feat-icon">
                <span className="material-symbols-outlined wz-ic-22">
                  {feat.icon}
                </span>
              </div>
              <h4 className="wz-iiros-feat-title">{feat.title}</h4>
              <p className="wz-iiros-feat-desc">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* 4. Sector Applications */}
        <div className="wz-iiros-subhead wz-iiros-gap-top">
          <span className="wz-iiros-kicker">Multi-Sector Applications</span>
          <h3 className="wz-iiros-h3">
            Built for Homes, Farms, Poultry, Civil &amp; Industry
          </h3>
        </div>

        <div className="wz-iiros-app-grid">
          {IIROS_APPLICATIONS.map((app) => (
            <div key={app.id} className="wz-iiros-app-card">
              <div className="wz-iiros-app-media">
                <img
                  src={app.image}
                  alt={app.alt}
                  className="wz-iiros-app-img"
                />
                <span className="wz-iiros-app-sector">{app.sector}</span>
              </div>
              <div className="wz-iiros-app-body">
                <h4 className="wz-iiros-card-title">{app.title}</h4>
                <p className="wz-iiros-card-text">{app.summary}</p>
                <ul className="wz-iiros-mini-list">
                  {app.highlights.map((item) => (
                    <li key={item} className="wz-iiros-mini-li">
                      <span className="material-symbols-outlined wz-ic-15 wz-iiros-green-ic">
                        verified
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 5. Enquiry Banner */}
        <div className="wz-iiros-cta-strip">
          <div>
            <span className="wz-iiros-cta-kicker">
              IIROS Eco-Friendly Water Conditioning
            </span>
            <h3 className="wz-iiros-cta-h3">
              Upgrade Your Pipeline to Salt-Free Scale Control
            </h3>
            <p className="wz-iiros-cta-p">
              Share your pipe size, water TDS, and daily flow—our Coimbatore
              engineers will match Hybrid or Super Hybrid for your home, farm,
              or plant.
            </p>
          </div>
          <div className="wz-iiros-cta-actions">
            <Link href="/our-products#iiros-imploders" className="wz-iiros-btn-white">
              Compare Models
            </Link>
            <Link href="/contact-us" className="wz-iiros-btn-green">
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
