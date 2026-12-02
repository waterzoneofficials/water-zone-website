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
        <div className="w-full min-h-[60vh] bg-[#f4f8ff] flex items-center justify-center text-sm font-semibold text-slate-500">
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
    <div className="flex flex-col w-full bg-[#f4f8ff]">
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
      <section className="relative z-20 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 w-full -mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_40px_rgba(2,49,141,0.08)] p-4 sm:p-5">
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
            <div
              key={stat.title}
              className="flex items-center gap-3.5 p-2 sm:p-3 rounded-xl hover:bg-[#f4f8ff] transition-colors"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary-blue flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">
                  {stat.icon}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {stat.title}
                </h3>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. EDITORIAL SPLIT FEATURE & BENEFITS
          ═══════════════════════════════════════════ */}
      <section className="w-full py-14">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Numbered Service & Purity Pillars + Daily Uses */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-1.5">
                  Why Choose Water Zone in {place}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
                  Pure Mineralized Drinking Water Delivered to Your Doorstep
                </h2>
              </div>

              <div className="space-y-4">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.step}
                    className="group bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs hover:border-primary-blue/50 hover:shadow-lg transition-all flex items-start gap-5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary-blue font-bold text-sm flex items-center justify-center shrink-0 group-hover:bg-primary-blue group-hover:text-white transition-colors">
                      {pillar.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Daily Pure Water Applications */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-4">
                  Filtered Pure Water Ideal For Every Daily Use in {place}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {USAGE_APPLICATIONS.map((app) => (
                    <div
                      key={app.label}
                      className="p-3.5 rounded-xl bg-[#f4f8ff] border border-blue-100 flex flex-col items-center text-center"
                    >
                      <span className="material-symbols-outlined text-primary-blue text-2xl mb-1.5">
                        {app.icon}
                      </span>
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        {app.label}
                      </span>
                      <span className="text-[10px] font-semibold text-primary-blue mt-1">
                        {app.sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: High-Contrast Best Price + Domestic/Industrial Stack */}
            <div className="lg:col-span-5 space-y-6">
              {/* Best Price Featured Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#061124] via-primary-blue to-[#0b2a6d] text-white p-7 sm:p-8 shadow-[0_20px_50px_rgba(2,49,141,0.22)] relative overflow-hidden">
                <div className="absolute -right-12 -bottom-12 w-52 h-52 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                    <span className="material-symbols-outlined text-sm">
                      sell
                    </span>
                    <span>Best Value in {place}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white leading-snug">
                    Water Purifier at Best Price in {place}
                  </h3>

                  <p className="text-sm text-blue-100 leading-relaxed">
                    As a leader in Water Purifier distribution across
                    Coimbatore, Water Zone brings you the finest quality RO, UV,
                    and conditioning systems at transparent, competitive pricing.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/our-products"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-primary-blue text-xs font-bold hover:bg-blue-50 transition-colors shadow-sm"
                    >
                      <span>Explore All Models</span>
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </Link>
                    <Link
                      href="/contact-us#schedule"
                      className="text-xs font-bold text-white underline underline-offset-4 hover:text-blue-200"
                    >
                      Get Quote Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Domestic & Industrial Card */}
              <div className="rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-primary-blue flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">
                        precision_manufacturing
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue block">
                        Residential &amp; Commercial
                      </span>
                      <h3 className="text-lg font-bold text-slate-900">
                        Domestic &amp; Industrial RO in {place}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {place} is a growing hub facing evolving groundwater and
                  drinking water purity challenges. Water Zone recommends
                  combining Reverse Osmosis (RO) to remove maximum dissolved
                  contaminants with UV disinfection to eliminate pathogens—giving
                  your home or industrial facility healthy, mineralized water.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {SOLUTIONS_TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full bg-[#f4f8ff] border border-blue-100 text-primary-blue text-[11px] font-bold"
                    >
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
      <section className="w-full bg-white border-y border-slate-200/80 py-14">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-1">
                Coimbatore Service Mesh
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Live Map Coverage &amp; Service Directory: {place}
              </h2>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold transition-colors w-fit shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">
                directions
              </span>
              <span>Open {place} in Google Maps</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Interactive Map Column */}
            <div className="lg:col-span-7 relative h-[380px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
              <iframe
                title={`Water Zone Service Map - ${place}`}
                src={mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-md flex items-center gap-2 text-xs font-bold text-slate-900">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Active Service Zone: {place}</span>
              </div>
            </div>

            {/* Service Locations Switcher Panel */}
            <div className="lg:col-span-5 bg-[#f4f8ff] rounded-3xl border border-slate-200/80 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  RO Water Purifiers Across Coimbatore
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Select any neighborhood to explore Water Zone&apos;s doorstep
                  RO installation and maintenance availability:
                </p>

                <div className="flex flex-wrap gap-2">
                  {SERVICE_AREAS.map((item) => {
                    const isCurrent = item.slug === area.slug;
                    return (
                      <Link
                        key={item.slug}
                        href={`/ro-water-purifier/${item.slug}`}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          isCurrent
                            ? "bg-primary-blue text-white shadow-sm"
                            : "bg-white border border-slate-200 hover:border-primary-blue text-slate-700 hover:text-primary-blue"
                        }`}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/80 space-y-2 text-xs text-slate-600">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue block">
                  Coimbatore Central Dispatch Hub
                </span>
                <p className="font-medium text-slate-800">
                  NO: 12, Thirumugam Nilayam, West Power House Road, Tatabad,
                  Coimbatore - 641012
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 font-bold text-slate-900">
                  <a href="tel:+917867891999" className="hover:text-primary-blue">
                    Customer Care: +91 7867891999
                  </a>
                  <a href="mailto:info@waterzone.in" className="text-primary-blue hover:underline">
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
      <section className="w-full py-12">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#061124] via-primary-blue to-[#0b2a6d] text-white p-8 sm:p-10 lg:p-12 overflow-hidden shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />
            <div className="relative z-10 text-center lg:text-left max-w-xl">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-widest block mb-2">
                Door-Step Installation &amp; Free Water Check
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight mb-2">
                Book Your RO Water Purifier in {place} Today
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                Schedule a complimentary TDS water audit at your home or
                industrial facility in {place} with 24-hour doorstep support.
              </p>
            </div>
            <div className="relative z-10 flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact-us#schedule"
                className="px-7 py-3.5 rounded-full bg-white hover:bg-blue-50 text-primary-blue text-xs sm:text-sm font-bold text-center transition-colors shadow-md"
              >
                Schedule Free TDS Test
              </Link>
              <a
                href="tel:+917867891999"
                className="px-7 py-3.5 rounded-full border border-white/40 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold text-center transition-colors"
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
