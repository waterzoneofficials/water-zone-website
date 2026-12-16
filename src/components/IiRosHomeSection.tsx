import Link from "next/link";
import { IIROS_PRODUCTS } from "@/data/iirosImploderData";

const WHY_CHOOSE_WATER_ZONE = [
  {
    icon: "tune",
    tag: "Custom Fit",
    title: "Application-Based Recommendations",
    desc: "Solutions selected according to water quality, usage and requirements.",
    image: "/hero.jpeg",
    alt: "Application-based water purification recommendations",
    accent: "orange" as const,
    href: "/contact-us#schedule",
    ctaLabel: "Book Water Assessment",
  },
  {
    icon: "bolt",
    tag: "RO + EMF",
    title: "Advanced Technologies",
    desc: "RO purification and innovative electromagnetic water conditioning.",
    image: "/iiros-super-hybrid-imploder.jpg",
    alt: "RO purification and electromagnetic water conditioning systems",
    accent: "blue" as const,
    href: "/our-products",
    ctaLabel: "Explore Technologies",
  },
  {
    icon: "apartment",
    tag: "All Scales",
    title: "Residential to Industrial Solutions",
    desc: "Technologies designed for different scales and applications.",
    image: "/water-purifier-plant.jpg",
    alt: "Residential, commercial and industrial water treatment systems",
    accent: "orange" as const,
    href: "/our-products",
    ctaLabel: "View Product Range",
  },
  {
    icon: "verified",
    tag: "ISO Grade",
    title: "Quality-Focused Approach",
    desc: "Emphasis on dependable products and suitable system implementation.",
    image: "/iiros-hybrid-imploder.jpg",
    alt: "Quality-focused water treatment product implementation",
    accent: "blue" as const,
    href: "/about-us",
    ctaLabel: "Our Quality Standard",
  },
  {
    icon: "engineering",
    tag: "Tech Help",
    title: "Technical Assistance",
    desc: "Guidance with product selection, installation and technical requirements.",
    image: "/plant.jpeg",
    alt: "Technical installation and product selection guidance",
    accent: "orange" as const,
    href: "/contact-us",
    ctaLabel: "Consult Engineer",
  },
  {
    icon: "support_agent",
    tag: "AMC Care",
    title: "After-Sales Support",
    desc: "Ongoing service and maintenance assistance.",
    image: "/support.jpeg",
    alt: "Dedicated after-sales water system maintenance and support",
    accent: "blue" as const,
    href: "/contact-us",
    ctaLabel: "Request Service Support",
  },
];

export default function IiRosHomeSection() {
  return (
    <section
      id="iiros-water-imploder"
      className="wz-iiros-sec wz-iiros-home-wrap"
    >
      <div className="wz-container">
        {/* 1. IIROS Product Lineup — Minimalist Professional Split Cards */}
        <div className="wz-iiros-subhead">
          <h3 className="wz-iiros-h3">
            Hybrid &amp; Super Hybrid Water Imploders
          </h3>
        </div>

        <div className="wz-iiros-two-col">
          {IIROS_PRODUCTS.map((prod) => (
            <article key={prod.id} className="wz-iiros-preview-card">
              <div className="wz-iiros-preview-media">
                <img
                  src={prod.image}
                  alt={prod.alt}
                  className="wz-iiros-preview-img"
                />
                <span className="wz-iiros-preview-badge">{prod.badge}</span>
              </div>

              <div className="wz-iiros-preview-body">
                <div>
                  <div className="wz-iiros-meta-chips">
                    <span className="wz-iiros-chip-blue">
                      {prod.capacityLabel}
                    </span>
                    <span className="wz-iiros-chip-orange">{prod.tdsLabel}</span>
                  </div>
                  <h4 className="wz-iiros-card-title">{prod.name}</h4>
                  <p className="wz-iiros-card-text">{prod.tagline}</p>

                  <ul className="wz-iiros-mini-list">
                    {prod.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="wz-iiros-mini-li">
                        <span className="material-symbols-outlined wz-ic-16 wz-iiros-blue-ic">
                          check_circle
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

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
            </article>
          ))}
        </div>

        {/* 2. Why Choose Water Zone? (Bookmark-Ribbon Framed Card Grid) */}
        <div className="wz-iiros-subhead wz-iiros-gap-top">
          <h3 className="wz-iiros-h3">Why Choose Water Zone?</h3>
        </div>

        <div className="wz-wc-grid">
          {WHY_CHOOSE_WATER_ZONE.map((item) => {
            const isOrange = item.accent === "orange";
            return (
              <div key={item.title} className="wz-wc-card">
                {/* Top-Right Swallowtail Bookmark Ribbon (Icon Only, Zero Count) */}
                <div
                  className={`wz-wc-ribbon ${
                    isOrange ? "wz-wc-ribbon-orange" : "wz-wc-ribbon-blue"
                  }`}
                >
                  <span
                    className="material-symbols-outlined wz-wc-ribbon-ic"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>

                {/* Inner Framed Thumbnail Container */}
                <div className="wz-wc-media-frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="wz-wc-media-img"
                  />
                </div>

                {/* Middle Clean Copy & Tag Row (Zero Stars / Sub-notes) */}
                <div className="wz-wc-body">
                  <div>
                    <h4 className="wz-wc-title">{item.title}</h4>
                    <p className="wz-wc-desc">{item.desc}</p>
                  </div>

                  <div className="wz-wc-meta-row">
                    <span
                      className={`wz-wc-tag ${
                        isOrange ? "wz-wc-tag-orange" : "wz-wc-tag-blue"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Flush Full-Width Colored Bottom Bar */}
                <Link
                  href={item.href}
                  className={`wz-wc-foot-bar ${
                    isOrange ? "wz-wc-foot-orange" : "wz-wc-foot-blue"
                  }`}
                >
                  <span>{item.ctaLabel}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
