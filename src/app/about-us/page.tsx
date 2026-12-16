import Link from "next/link";
import type { Metadata } from "next";
import IiRosAboutSection from "@/components/IiRosAboutSection";

export const metadata: Metadata = {
  title: "About Us | Water Zone — Delivering Better Water",
  description:
    "Water Zone in Coimbatore delivers reliable, efficient, and innovative water purification and treatment systems for residential, commercial, and industrial requirements.",
};

interface AboutSectionStep {
  icon: string;
  badgeTint: string;
  title: string;
  paragraphs: string[];
  bullets?: { label: string; desc: string }[];
  image: string;
  alt: string;
  isLocal: boolean;
}

const ABOUT_STEPS: AboutSectionStep[] = [
  {
    icon: "water_drop",
    badgeTint: "wz-tint-blue",
    title: "Who We Are",
    paragraphs: [
      "Water Zone specialises in the design, supply, installation and support of a comprehensive range of water purification and treatment systems.",
      "Our product portfolio includes domestic and commercial RO water purifiers, industrial RO plants, UV water purifiers, water softeners, water conditioners, sewage treatment plants and effluent treatment plants.",
      "We understand that every water source and application comes with different requirements. That's why we focus on understanding customer needs and recommending suitable treatment solutions that deliver dependable results.",
    ],
    image: "/water-purifier-plant.jpg",
    alt: "Water Zone RO water purifiers and water treatment systems",
    isLocal: true,
  },
  {
    icon: "precision_manufacturing",
    badgeTint: "wz-tint-sky",
    title: "What We Do",
    paragraphs: [
      "We provide end-to-end water treatment solutions for homes, businesses, institutions and industries. Our solutions cover:",
    ],
    bullets: [
      {
        label: "Residential Water Purification",
        desc: "Advanced RO, UV and other purification systems for everyday drinking water needs.",
      },
      {
        label: "Commercial Water Treatment",
        desc: "Reliable purification systems for offices, hotels, restaurants and commercial establishments.",
      },
      {
        label: "Industrial RO Plants",
        desc: "Customised water purification systems designed for industrial applications and varying water requirements.",
      },
      {
        label: "Water Softening & Conditioning",
        desc: "Solutions to address hardness and other water quality concerns.",
      },
      {
        label: "Wastewater Treatment",
        desc: "Sewage and effluent treatment solutions that support responsible water management.",
      },
      {
        label: "Water Management Solutions",
        desc: "Specialised systems including rainwater harvesting and demineralisation.",
      },
    ],
    image:
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?q=80&w=900&auto=format&fit=crop",
    alt: "Commercial and industrial water treatment systems",
    isLocal: false,
  },
  {
    icon: "verified",
    badgeTint: "wz-tint-indigo",
    title: "Our Commitment to Quality",
    paragraphs: [
      "Quality is at the centre of everything we do. We focus on providing dependable products, appropriate treatment technologies and professional installation practices.",
      "From product selection to system implementation, we aim to maintain consistent standards and deliver solutions that meet the specific requirements of every customer.",
    ],
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Water Zone quality standards and installation inspection",
    isLocal: false,
  },
  {
    icon: "support_agent",
    badgeTint: "wz-tint-blue",
    title: "Customer Support & After-Sales Service",
    paragraphs: [
      "Our relationship with customers does not end with installation.",
      "We believe that reliable after-sales support is just as important as the product itself. Our trained service team is committed to providing installation assistance, maintenance support, troubleshooting and timely service to help keep water treatment systems operating efficiently.",
      "Customer satisfaction remains one of our primary priorities.",
    ],
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=900&auto=format&fit=crop",
    alt: "Clean treated water and dedicated after-sales service",
    isLocal: false,
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: "inventory_2",
    text: "Comprehensive range of water purification and treatment solutions.",
  },
  {
    icon: "domain",
    text: "Solutions for residential, commercial and industrial applications.",
  },
  {
    icon: "tune",
    text: "Customised systems based on water quality and customer requirements.",
  },
  {
    icon: "verified",
    text: "Focus on product quality and reliable performance.",
  },
  {
    icon: "engineering",
    text: "Professional installation and technical support.",
  },
  {
    icon: "support_agent",
    text: "Dedicated after-sales service and customer assistance.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="wz-page-col-white">
      {/* ═══════════════════════════════════════════
          1. CENTERED HERO TITLE & WIDE BANNER IMAGE
          ═══════════════════════════════════════════ */}
      <section className="wz-about-hero">
        <div className="wz-container-1200">
          <div className="wz-about-hero-head">
            <span className="wz-about-eyebrow">
              About Water Zone • Coimbatore
            </span>

            <h1 className="wz-about-h1">
              Delivering Better Water.{" "}
              <span className="wz-about-h1-sub">
                Building a Healthier Tomorrow.
              </span>
            </h1>

            <div className="wz-about-intro-stack">
              <p className="wz-about-intro">
                At Water Zone, we believe that access to clean and safe water is
                essential for a healthier life and a sustainable future. We are a
                water purification and treatment solutions provider based in
                Coimbatore, committed to delivering reliable, efficient and
                innovative water treatment systems for residential, commercial and
                industrial requirements.
              </p>
              <p className="wz-about-intro">
                With expertise across water purification technologies, we offer
                solutions designed to address different water quality challenges.
                From everyday drinking water purification to large-scale
                industrial water treatment, our focus is on delivering solutions
                that combine quality, performance and long-term reliability.
              </p>
            </div>
          </div>

          {/* Wide Centered Showcase Image */}
          <div className="wz-about-banner-card">
            <div className="wz-about-banner-frame">
              <img
                src="https://ionexchangeglobal.com/images/footer-industrial-bg.jpg"
                alt="Clean and safe drinking water by Water Zone"
                className="wz-about-banner-img"
              />
              <div className="wz-about-banner-scrim" />
              <div className="wz-about-banner-overlay">
                <div>
                  <span className="wz-about-banner-tag">
                    Water Zone • Coimbatore
                  </span>
                  <p className="wz-about-banner-stats">
                    Residential, Commercial &amp; Industrial Water Treatment Solutions
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="wz-btn-primary wz-about-banner-cta"
                >
                  <span>Get in Touch</span>
                  <span className="material-symbols-outlined wz-ic-16">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. MISSION & VISION CARDS
          ═══════════════════════════════════════════ */}
      <section className="wz-mv-sec">
        <div className="wz-container-1200">
          <div className="wz-mv-head">
            <span className="wz-eyebrow">Purpose &amp; Direction</span>
            <h2 className="wz-mv-h2">Our Mission &amp; Our Vision</h2>
            <p className="wz-mv-sub">
              Delivering sustainable, efficient, and dependable water treatment
              solutions tailored to every requirement.
            </p>
          </div>

          <div className="wz-mv-grid">
            {/* Our Mission Card */}
            <div className="wz-mv-card-mission">
              <div>
                <div className="wz-mv-top">
                  <div className="wz-mv-icon-outline">
                    <span className="material-symbols-outlined wz-ic-22">
                      flag
                    </span>
                  </div>
                  <span className="wz-mv-pill-soft">Mission Statement</span>
                </div>

                <h3 className="wz-mv-title">Our Mission</h3>
                <p className="wz-mv-desc">
                  To make quality water purification and treatment solutions
                  accessible through reliable products, innovative technologies
                  and customer-focused service.
                </p>

                <ul className="wz-mv-list">
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      check_circle
                    </span>
                    <span>Reliable water purification &amp; treatment products</span>
                  </li>
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      check_circle
                    </span>
                    <span>Innovative technologies for varied water qualities</span>
                  </li>
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      check_circle
                    </span>
                    <span>Customer-focused installation &amp; ongoing support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Our Vision Card */}
            <div className="wz-mv-card-vision">
              <div>
                <div className="wz-mv-top">
                  <div className="wz-mv-icon-solid">
                    <span className="material-symbols-outlined wz-ic-22">
                      visibility
                    </span>
                  </div>
                  <span className="wz-mv-pill-blue">Vision Statement</span>
                </div>

                <h3 className="wz-mv-title">Our Vision</h3>
                <p className="wz-mv-desc">
                  To become a trusted name in the water treatment industry by
                  delivering sustainable, efficient and dependable solutions that
                  contribute to healthier communities and better water management.
                </p>

                <ul className="wz-mv-list">
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      verified
                    </span>
                    <span>Sustainable and efficient treatment systems</span>
                  </li>
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      verified
                    </span>
                    <span>Dependable solutions across residential &amp; industrial sites</span>
                  </li>
                  <li className="wz-mv-li">
                    <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                      verified
                    </span>
                    <span>Healthier communities through responsible water management</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. WHO WE ARE, WHAT WE DO, QUALITY & SUPPORT (SERPENTINE S-CURVE TIMELINE)
          ═══════════════════════════════════════════ */}
      <section className="wz-journey-sec">
        <div className="wz-container-1160">
          <div className="wz-journey-head">
            <span className="wz-journey-eyebrow">End-to-End Water Treatment</span>
            <h2 className="wz-mv-h2">Who We Are &amp; What We Do</h2>
            <p className="wz-journey-desc">
              Design, supply, installation, and after-sales support for homes,
              businesses, institutions, and industries across Coimbatore.
            </p>
          </div>

          {/* Alternating Serpentine Story Blocks */}
          <div className="wz-journey-list">
            {ABOUT_STEPS.map((item, idx) => {
              const isLeftImage = idx % 2 === 0;
              const isLast = idx === ABOUT_STEPS.length - 1;

              return (
                <div
                  key={item.title}
                  className={`wz-journey-step ${idx > 0 ? "wz-journey-step-overlap" : ""
                    }`}
                >
                  {/* Desktop Serpentine U-Turn Curve */}
                  <div
                    aria-hidden="true"
                    className={`wz-journey-uturn ${isLeftImage
                      ? "wz-journey-uturn-left"
                      : "wz-journey-uturn-right"
                      }`}
                  />

                  {/* Desktop Horizontal Bridge Between Consecutive U-Turns (or Trailing Tail on Last Row) */}
                  <div
                    aria-hidden="true"
                    className={`wz-journey-bridge ${isLast
                      ? isLeftImage
                        ? "wz-journey-bridge-end-l"
                        : "wz-journey-bridge-end-r"
                      : "wz-journey-bridge-mid"
                      }`}
                  />

                  {/* Row Content Grid */}
                  <div
                    className={`wz-journey-row ${isLeftImage
                      ? "wz-journey-row-left"
                      : "wz-journey-row-right"
                      }`}
                  >
                    {/* Image Column */}
                    <div
                      className={`wz-journey-img-col ${isLeftImage ? "wz-order-1" : "wz-order-2"
                        }`}
                    >
                      <div className="wz-journey-img-frame">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className={
                            item.isLocal
                              ? "wz-journey-img-contain"
                              : "wz-journey-img-cover"
                          }
                        />
                      </div>
                    </div>

                    {/* Text & Circular Icon Badge Column */}
                    <div
                      className={`wz-journey-txt-col ${isLeftImage ? "wz-order-2" : "wz-order-1"
                        }`}
                    >
                      <div className="wz-journey-txt-box">
                        <div className={`wz-journey-badge ${item.badgeTint}`}>
                          <span className="material-symbols-outlined wz-ic-20">
                            {item.icon}
                          </span>
                        </div>
                        <h3 className="wz-journey-title">{item.title}</h3>
                        <div className="wz-journey-copy-stack">
                          {item.paragraphs.map((paragraph) => (
                            <p key={paragraph} className="wz-journey-copy">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                        {item.bullets && (
                          <ul className="wz-journey-bullets">
                            {item.bullets.map((bullet) => (
                              <li key={bullet.label} className="wz-journey-bullet">
                                <span className="material-symbols-outlined wz-ic-16 wz-ic-primary wz-shrink-0">
                                  check_circle
                                </span>
                                <div>
                                  <span className="wz-journey-bullet-label">
                                    {bullet.label}
                                  </span>
                                  <span>{bullet.desc}</span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3B. IIROS WATER IMPLODER PROFILE & TECH (ADDED)
          ═══════════════════════════════════════════ */}
      <IiRosAboutSection />

      {/* ═══════════════════════════════════════════
          4. WHY CHOOSE WATER ZONE & SOLUTION CTA
          ═══════════════════════════════════════════ */}
      <section className="wz-team-sec">
        <div className="wz-container-1160">
          <div className="wz-team-head">
            <span className="wz-eyebrow">Trusted Water Partner</span>
            <h2 className="wz-team-h2">Why Choose Water Zone?</h2>
          </div>

          <div className="wz-team-grid">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.text} className="wz-about-why-card">
                <div className="wz-about-why-icon">
                  <span className="material-symbols-outlined wz-ic-20">
                    {item.icon}
                  </span>
                </div>
                <p className="wz-about-why-text">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Closing Solution Finder Card */}
          <div className="wz-about-cta-card">
            <span className="wz-eyebrow">Get Started</span>
            <h2 className="wz-about-cta-title">
              Let&apos;s Find the Right Water Solution for You
            </h2>
            <p className="wz-about-cta-copy">
              Whether you need a water purifier for your home, a commercial
              purification system or a customised industrial water treatment
              plant, Water Zone is here to help.
            </p>
            <p className="wz-about-cta-copy wz-about-cta-copy-gap">
              Get in touch with our team to explore the right water treatment
              solution for your requirements.
            </p>

            <div className="wz-team-cta-row">
              <Link
                href="/contact-us"
                className="wz-btn-primary wz-about-cta-btn"
              >
                <span>Get in Touch</span>
                <span className="material-symbols-outlined wz-ic-18">
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/our-products"
                className="wz-btn-outline wz-about-cta-btn"
              >
                Explore Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
