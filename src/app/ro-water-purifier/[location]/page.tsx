import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ShowcaseHero from "@/components/ShowcaseHero";
import { SERVICE_AREAS, getServiceAreaBySlug } from "@/data/serviceAreas";

export function generateStaticParams() {
  const params = SERVICE_AREAS.map((area) => ({ location: area.slug }));
  params.push({ location: "kavundampalayam" });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const area = getServiceAreaBySlug(location);
  const placeName = area?.name || "Coimbatore";

  return {
    title: `RO Water Purifier in ${placeName} | Water Zone Coimbatore`,
    description: `Searching for the best RO water purifiers in ${placeName}? Water Zone offers doorstep RO installation, service, domestic & industrial water purifiers at the best price in ${placeName}.`,
  };
}

export default function ServiceLocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="wz-suspense-fallback">
          Loading regional water purification details...
        </div>
      }
    >
      <ServiceLocationContent params={params} />
    </Suspense>
  );
}

async function ServiceLocationContent({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const area = getServiceAreaBySlug(location);

  if (!area) {
    notFound();
  }

  const place = area.name;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    area.mapQuery
  )}&t=m&z=14&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    area.mapQuery
  )}`;

  const PILLARS = [
    {
      step: "01",
      title: "Pure Day-to-Day Drinking Water",
      desc: `Drinking water is one of the most essential natural resources in day-to-day life. Access to consistently pure water is challenging today—Water Zone brings the purest mineralized water directly to your home with doorstep RO service in ${place}.`,
    },
    {
      step: "02",
      title: "Removes Contaminants, Pathogens & Fluoride",
      desc: `Most waterborne health issues trace back to impure water. Our multi-stage RO filtration eliminates dissolved contaminants, disease-causing agents, and municipal additives such as excess fluoride for safe daily consumption.`,
    },
    {
      step: "03",
      title: `Leading Dealers & Distributors in ${place}`,
      desc: `Water Zone is among the premier water purifier dealers and distributors serving ${place} and all of Coimbatore—providing rapid installation, spare parts, and scheduled maintenance right at your doorstep.`,
    },
  ];

  const USAGE_APPLICATIONS = [
    { icon: "local_drink", label: "Pure Drinking Water", sub: "TDS < 25 PPM" },
    { icon: "soup_kitchen", label: "Food Preparation", sub: "Zero Chlorine" },
    { icon: "local_cafe", label: "Beverages & Coffee", sub: "Balanced pH" },
    { icon: "ac_unit", label: "Cooking & Ice Making", sub: "Crystal Clear" },
  ];

  const SOLUTIONS_TAGS = [
    "Residential Kitchen RO",
    "Apartment Compact Systems",
    "Commercial & Café RO",
    "Industrial Treatment Plants",
  ];

  return (
    <div className="wz-page-col-surface">
      {/* ═══════════════════════════════════════════
          1. SERVICE AREA HERO
          ═══════════════════════════════════════════ */}
      <ShowcaseHero
        breadcrumbCurrent={place}
        badgeText={`Doorstep RO Sales & Service • ${place}`}
        titlePrefix="RO Water Purifier"
        titleHighlight={`in ${place}`}
        subtitle={`Searching for reliable RO water purifiers in ${place}? Get clean, mineralized drinking water for your home or facility with certified installation and doorstep maintenance.`}
        primaryCtaLabel={`Book RO Service in ${place}`}
        primaryCtaHref="/contact-us#schedule"
        secondaryCtaLabel="Explore RO Models"
        secondaryCtaHref="/our-products"
        stats={[
          { value: area.typicalTds, label: "Local Raw TDS" },
          { value: "< 25 PPM", label: "Filtered Purity" },
          { value: area.dispatchWindow, label: `${place} Dispatch` },
        ]}
        imageSrc="/water-purifier-plant.jpg"
        imageAlt={`RO Water Purifier System in ${place} — Water Zone`}
        imageCaptionTitle={`Water Zone RO Systems — ${place}`}
        imageCaptionSub="Domestic & Industrial Purification Units"
        extraBottomPadding
      />

      {/* ═══════════════════════════════════════════
          2. FLOATING CREDENTIALS RIBBON
          ═══════════════════════════════════════════ */}
      <section className="wz-loc-ribbon-sec">
        <div className="wz-loc-ribbon-card">
          {[
            {
              icon: "verified",
              title: "Best Dealer Price",
              desc: `Direct distribution across ${place}`,
            },
            {
              icon: "biotech",
              title: "Free Doorstep TDS Test",
              desc: "Digital water purity inspection",
            },
            {
              icon: "engineering",
              title: "RO + UV + Mineral",
              desc: "Eliminates fluoride & pathogens",
            },
            {
              icon: "inventory_2",
              title: "Domestic & Industrial",
              desc: "Homes, apartments & factories",
            },
          ].map((stat) => (
            <div key={stat.title} className="wz-loc-ribbon-item">
              <div className="wz-loc-ribbon-icon">
                <span className="material-symbols-outlined wz-ic-20">
                  {stat.icon}
                </span>
              </div>
              <div className="wz-dt-av-meta">
                <h3 className="wz-loc-ribbon-title">{stat.title}</h3>
                <p className="wz-loc-ribbon-desc">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. EDITORIAL SPLIT FEATURE & BENEFITS
          ═══════════════════════════════════════════ */}
      <section className="wz-loc-split-sec">
        <div className="wz-container">
          <div className="wz-loc-split-grid">
            {/* Left Column: Numbered Service & Purity Pillars + Daily Uses */}
            <div className="wz-loc-left">
              <div>
                <span className="wz-loc-eyebrow">
                  Why Choose Water Zone in {place}
                </span>
                <h2 className="wz-loc-h2">
                  Pure Mineralized Drinking Water Delivered to Your Doorstep
                </h2>
              </div>

              <div className="wz-loc-pillars">
                {PILLARS.map((pillar) => (
                  <div key={pillar.step} className="wz-loc-pillar-card">
                    <div className="wz-loc-pillar-num">{pillar.step}</div>
                    <div>
                      <h3 className="wz-loc-pillar-h3">{pillar.title}</h3>
                      <p className="wz-loc-pillar-p">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Daily Pure Water Applications */}
              <div className="wz-loc-usage-card">
                <span className="wz-loc-usage-lbl">
                  Filtered Pure Water Ideal For Every Daily Use in {place}
                </span>
                <div className="wz-loc-usage-grid">
                  {USAGE_APPLICATIONS.map((app) => (
                    <div key={app.label} className="wz-loc-usage-tile">
                      <span className="material-symbols-outlined wz-loc-usage-icon">
                        {app.icon}
                      </span>
                      <span className="wz-loc-usage-name">{app.label}</span>
                      <span className="wz-loc-usage-sub">{app.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: High-Contrast Best Price + Domestic/Industrial Stack */}
            <div className="wz-loc-right">
              {/* Best Price Featured Card */}
              <div className="wz-loc-best-card">
                <div className="wz-loc-best-glow" />
                <div className="wz-loc-best-inner">
                  <div className="wz-loc-best-badge">
                    <span className="material-symbols-outlined wz-ic-14">
                      sell
                    </span>
                    <span>Best Value in {place}</span>
                  </div>

                  <h3 className="wz-loc-best-h3">
                    Water Purifier at Best Price in {place}
                  </h3>

                  <p className="wz-loc-best-p">
                    As a leader in Water Purifier distribution across
                    Coimbatore, Water Zone brings you the finest quality RO, UV,
                    and conditioning systems at transparent, competitive pricing.
                  </p>

                  <div className="wz-loc-best-actions">
                    <Link href="/our-products" className="wz-loc-best-cta">
                      <span>Explore All Models</span>
                      <span className="material-symbols-outlined wz-ic-14">
                        arrow_forward
                      </span>
                    </Link>
                    <Link
                      href="/contact-us#schedule"
                      className="wz-loc-best-quote"
                    >
                      Get Quote Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Domestic & Industrial Card */}
              <div className="wz-loc-ind-card">
                <div className="wz-loc-ind-head">
                  <div className="wz-loc-ind-icon">
                    <span className="material-symbols-outlined">
                      precision_manufacturing
                    </span>
                  </div>
                  <div>
                    <span className="wz-loc-ind-kicker">
                      Residential &amp; Commercial
                    </span>
                    <h3 className="wz-loc-ind-h3">
                      Domestic &amp; Industrial RO in {place}
                    </h3>
                  </div>
                </div>

                <p className="wz-loc-ind-p">
                  {place} is a growing hub facing evolving groundwater and
                  drinking water purity challenges. Water Zone recommends
                  combining Reverse Osmosis (RO) to remove maximum dissolved
                  contaminants with UV disinfection to eliminate pathogens—giving
                  your home or industrial facility healthy, mineralized water.
                </p>

                <div className="wz-loc-tags">
                  {SOLUTIONS_TAGS.map((tag) => (
                    <span key={tag} className="wz-loc-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. SPLIT COVERAGE MAP & SERVICE AREAS DIRECTORY
          ═══════════════════════════════════════════ */}
      <section className="wz-loc-map-sec">
        <div className="wz-container">
          <div className="wz-loc-map-head">
            <div>
              <span className="wz-eyebrow">Coimbatore Service Mesh</span>
              <h2 className="wz-loc-map-h2">
                Live Map Coverage &amp; Service Directory: {place}
              </h2>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wz-btn-primary wz-loc-map-btn"
            >
              <span className="material-symbols-outlined wz-ic-16">
                directions
              </span>
              <span>Open {place} in Google Maps</span>
            </a>
          </div>

          <div className="wz-loc-map-grid">
            {/* Interactive Map Column */}
            <div className="wz-loc-map-col">
              <iframe
                title={`Water Zone Service Map - ${place}`}
                src={mapEmbedUrl}
                className="wz-loc-map-iframe"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="wz-loc-map-pill">
                <span className="wz-map-float-dot" />
                <span>Active Service Zone: {place}</span>
              </div>
            </div>

            {/* Service Locations Switcher Panel */}
            <div className="wz-loc-areas-col">
              <div>
                <h3 className="wz-loc-areas-h3">
                  RO Water Purifiers Across Coimbatore
                </h3>
                <p className="wz-loc-areas-sub">
                  Select any neighborhood to explore Water Zone&apos;s doorstep
                  RO installation and maintenance availability:
                </p>

                <div className="wz-loc-area-chips">
                  {SERVICE_AREAS.map((item) => {
                    const isCurrent = item.slug === area.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/ro-water-purifier/${item.slug}`}
                        className={`wz-loc-area-chip ${
                          isCurrent ? "wz-loc-area-chip-active" : ""
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="wz-loc-hub-footer">
                <span className="wz-loc-ind-kicker">
                  Coimbatore Central Dispatch Hub
                </span>
                <p className="wz-loc-hub-addr">
                  NO: 12, Thirumugam Nilayam, West Power House Road, Tatabad,
                  Coimbatore - 641012
                </p>
                <div className="wz-loc-hub-links">
                  <a href="tel:+917867891999" className="wz-loc-hub-tel">
                    Customer Care: +91 7867891999
                  </a>
                  <a href="mailto:info@waterzone.in" className="wz-loc-hub-mail">
                    info@waterzone.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. FLOATING ARCHITECTURAL CTA BANNER
          ═══════════════════════════════════════════ */}
      <section className="wz-loc-cta-sec">
        <div className="wz-container">
          <div className="wz-loc-cta-banner">
            <div className="wz-loc-cta-glow" />
            <div className="wz-loc-cta-copy">
              <span className="wz-cta-eyebrow">
                Door-Step Installation &amp; Free Water Check
              </span>
              <h2 className="wz-loc-cta-h2">
                Book Your RO Water Purifier in {place} Today
              </h2>
              <p className="wz-loc-cta-p">
                Schedule a complimentary TDS water audit at your home or
                industrial facility in {place} with 24-hour doorstep support.
              </p>
            </div>
            <div className="wz-loc-cta-btns">
              <Link
                href="/contact-us#schedule"
                className="wz-btn-inverse wz-loc-cta-btn"
              >
                Schedule Free TDS Test
              </Link>
              <a
                href="tel:+917867891999"
                className="wz-btn-inverse-outline wz-loc-cta-btn"
              >
                Call +91 7867891999
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
