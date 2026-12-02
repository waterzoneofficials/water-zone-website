import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Water Zone — Who We Are & Our Company",
  description:
    "Water Zone is a trusted leader helping residential, commercial, and industrial clients achieve pure water through advanced RO purification, turnkey engineering, and 24-hour doorstep service.",
};

const FAST_FACTS = [
  { value: "2012", label: "Founded in Coimbatore" },
  { value: "3,465+", label: "Active Homes & Clients" },
  { value: "4,908+", label: "Water Projects Delivered" },
  { value: "24 Hr", label: "Doorstep Service SLA" },
];

const COMMITMENTS = [
  {
    step: "01",
    icon: "verified",
    title: "Quality Assurance",
    desc: "Water Zone designs and manufactures reliable, robust reverse osmosis purifier systems paired with advanced pre-treatment and multimedia mixed-bed formulations for residential, commercial, and industrial scale implementation.",
    footer: "ISO-aligned engineering & testing",
    highlight: false,
  },
  {
    step: "02",
    icon: "sentiment_satisfied",
    title: "Customer Satisfaction",
    desc: "We believe in building lasting customer trust over short-term profit. Every Water Zone team member is trained to uphold strict engineering and hospitality standards across every installation.",
    footer: "High repeat-client referral rate",
    highlight: false,
  },
  {
    step: "03",
    icon: "support_agent",
    title: "After Sales Service",
    desc: "24 hours is our guaranteed turnaround time for doorstep after-sales service. We treat maintenance, filter replacements, and TDS checks as top priorities.",
    footer: "24-hour doorstep guarantee",
    highlight: true,
  },
];

const SUPPORT_FEATURES = [
  {
    icon: "engineering",
    title: "Trained Engineers & Technicians",
    desc: "Committed installation and commissioning teams trained to rigorous purity and plumbing benchmarks across every Coimbatore neighborhood.",
  },
  {
    icon: "inventory_2",
    title: "Well-Stocked Service Centers",
    desc: "Every branch maintains a full-fledged service center stocked with genuine membranes, UV-C lamps, and OEM spare assemblies.",
  },
  {
    icon: "loyalty",
    title: "Trusted by Repeat Customers",
    desc: "Competent, courteous personnel dedicated to transparent service—the majority of our clientele stay with us for years.",
  },
];

const SECTORS = [
  { name: "Processing", icon: "precision_manufacturing" },
  { name: "Food Industry", icon: "restaurant" },
  { name: "Pharma", icon: "biotech" },
  { name: "Chemical", icon: "science" },
  { name: "Packaged Drinking Water", icon: "local_drink" },
  { name: "Residential & Commercial", icon: "apartment" },
];

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full bg-white text-neutral-900">
      {/* ═══════════════════════════════════════════
          1. EDITORIAL HERO & BENTO PHOTO GALLERY
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-primary-blue">
              About Water Zone • Coimbatore
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold text-neutral-900 tracking-tight leading-[1.08]">
              Clean water engineered for{" "}
              <span className="text-primary-blue">every home &amp; industry.</span>
            </h1>

            <p className="text-base sm:text-xl text-neutral-600 leading-relaxed font-normal max-w-2xl">
              Since 2012, Water Zone has helped families, cafés, hospitals, and
              manufacturing facilities across Coimbatore achieve dependable water
              purity backed by 24-hour doorstep care.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact-us#schedule"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue/90 text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <span>Schedule Free Water Test</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>

              <Link
                href="/our-products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-semibold border border-neutral-300 transition-colors"
              >
                Explore Purifiers
              </Link>
            </div>
          </div>

          {/* Airbnb-style Asymmetric Photo Collage */}
          <div className="mt-10 lg:mt-12 grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
            {/* Large Lifestyle Image */}
            <div className="md:col-span-6 relative h-[280px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden bg-neutral-100">
              <img
                src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1200&auto=format&fit=crop"
                alt="Fresh mineralized drinking water"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <span className="text-xs font-medium text-white/85 block">
                    Everyday Hydration
                  </span>
                  <span className="text-base sm:text-lg font-semibold">
                    Mineral-balanced pH 8.2 drinking water
                  </span>
                </div>
              </div>
            </div>

            {/* Real RO Plant Hardware Showcase Card */}
            <div className="md:col-span-3 relative h-[280px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden bg-white border border-neutral-200 p-5 flex flex-col justify-between">
              <div className="flex-1 flex items-center justify-center min-h-0">
                <img
                  src="/water-purifier-plant.jpg"
                  alt="Water Zone Commercial RO & Booster System"
                  className="max-h-[250px] sm:max-h-[290px] w-auto object-contain"
                />
              </div>
              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-neutral-900 block">
                    Turnkey RO Hardware
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Domestic &amp; Industrial Plants
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  verified
                </span>
              </div>
            </div>

            {/* Right Dual Stacked Tiles */}
            <div className="md:col-span-3 grid grid-rows-2 gap-3.5 sm:gap-4 h-[340px] sm:h-[380px] lg:h-[420px]">
              <div className="relative rounded-2xl overflow-hidden bg-neutral-100">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop"
                  alt="Water Zone engineering technician inspection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-3.5 left-4 text-xs font-semibold text-white">
                  Certified Field Engineers
                </span>
              </div>

              <div className="rounded-2xl bg-[#F7F7F7] border border-neutral-200/80 p-5 sm:p-6 flex flex-col justify-between">
                <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-primary-blue">
                  <span className="material-symbols-outlined text-[20px]">
                    schedule
                  </span>
                </div>
                <div>
                  <span className="text-2xl sm:text-3xl font-semibold text-neutral-900 tracking-tight block">
                    24 Hours
                  </span>
                  <span className="text-xs text-neutral-600 leading-snug block mt-1">
                    Guaranteed doorstep service response across Coimbatore.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. FAST FACTS STRIP
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-10 border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-neutral-200">
            {FAST_FACTS.map((fact, idx) => (
              <div
                key={fact.label}
                className={idx === 0 ? "lg:pr-8" : "lg:px-8"}
              >
                <span className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight block">
                  {fact.value}
                </span>
                <span className="text-sm text-neutral-600 block mt-1.5">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. OUR MISSION & OUR VISION
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F7F7F7] py-16 lg:py-20 border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.14em] block mb-2">
                Purpose &amp; Direction
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight">
                Our Mission &amp; Our Vision
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md">
              Guided by engineering integrity, measurable water purity, and
              long-term care for every community we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Our Mission */}
            <div className="rounded-3xl bg-white border border-neutral-200/90 p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div className="w-12 h-12 rounded-full bg-[#F7F7F7] border border-neutral-200 text-primary-blue flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      flag
                    </span>
                  </div>
                  <span className="text-xs font-medium px-3.5 py-1 rounded-full bg-[#F7F7F7] text-neutral-700 border border-neutral-200">
                    Mission Statement
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-neutral-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-7">
                  To deliver reliable, high-precision Reverse Osmosis, UV-C
                  sterilization, and water softening systems tailored to every
                  home and industrial facility—backed by transparent TDS
                  testing, genuine spare parts, and 24-hour doorstep service.
                </p>

                <ul className="space-y-3 text-sm text-neutral-800 pt-5 border-t border-neutral-100">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      check_circle
                    </span>
                    <span>Pure, mineral-balanced drinking water at every tap</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      check_circle
                    </span>
                    <span>Transparent pre- and post-installation TDS audits</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      check_circle
                    </span>
                    <span>Responsive 24-hour engineering &amp; AMC support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Our Vision */}
            <div className="rounded-3xl bg-white border border-neutral-200/90 p-8 sm:p-10 shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)] transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-primary-blue flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      visibility
                    </span>
                  </div>
                  <span className="text-xs font-medium px-3.5 py-1 rounded-full bg-blue-50 text-primary-blue border border-blue-100">
                    Future Outlook
                  </span>
                </div>

                <h3 className="text-2xl font-semibold text-neutral-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-7">
                  To be the most trusted water purification engineering partner
                  across Coimbatore and India—empowering households, cafés,
                  hospitals, and industries to replace packaged plastic water
                  with sustainable, zero-compromise filtration architecture.
                </p>

                <ul className="space-y-3 text-sm text-neutral-800 pt-5 border-t border-neutral-100">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      verified
                    </span>
                    <span>Plastic-free pure hydration for homes &amp; offices</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      verified
                    </span>
                    <span>Best-in-class multi-brand membrane innovation</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[18px] text-primary-blue">
                      verified
                    </span>
                    <span>Eco-conscious water recovery across every plant</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. CORE COMMITMENTS — 3 CLEAN CARDS
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-16 lg:py-20 border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.14em] block mb-2">
                What Drives Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight">
                Our Core Commitments
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md">
              Built on precision engineering, long-term client relationships,
              and rapid on-site technical care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {COMMITMENTS.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl p-8 flex flex-col justify-between gap-6 border transition-all duration-200 ${
                  item.highlight
                    ? "bg-[#F7F9FF] border-primary-blue/30 shadow-[0_8px_28px_rgba(2,49,141,0.06)]"
                    : "bg-white border-neutral-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.05)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        item.highlight
                          ? "bg-primary-blue text-white"
                          : "bg-[#F7F7F7] border border-neutral-200 text-neutral-900"
                      }`}
                    >
                      <span className="material-symbols-outlined text-[22px]">
                        {item.icon}
                      </span>
                    </div>
                    <span className="text-xs font-medium text-neutral-400">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 text-xs font-semibold text-primary-blue flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>{item.footer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. WHY CHOOSE US — EDITORIAL FEATURE LIST
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-16 lg:py-20 border-b border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.14em] block mb-2">
                  Why Choose Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight leading-tight">
                  Dedicated Product Support &amp; Field Care
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  Our responsive after-sales service has earned lasting goodwill
                  across Coimbatore and surrounding regions. We maintain
                  committed field teams strictly trained for installation
                  excellence and water purity benchmarks.
                </p>
                <p>
                  Every branch operates well-stocked service centers with
                  genuine membranes, UV-C lamps, and spare assemblies staffed by
                  qualified technicians—reflected by the fact that most of our
                  clients are long-term repeat customers.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-semibold transition-colors"
                >
                  <span>Contact Our Team</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-neutral-200">
              {SUPPORT_FEATURES.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-5 py-6 first:pt-0 last:pb-0"
                >
                  <div className="w-12 h-12 rounded-full bg-[#F7F7F7] border border-neutral-200 flex items-center justify-center text-primary-blue shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[22px]">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. OUR COMPANY & TURNKEY SOLUTIONS
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F7F7F7] py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.14em] block mb-2">
                Turnkey Engineering &amp; Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-neutral-900 tracking-tight leading-tight mb-6">
                Our Company &amp; Capabilities
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p className="text-base sm:text-lg text-neutral-900 font-medium">
                  Water Zone is a technical engineering group delivering
                  complete water and wastewater treatment solutions under one
                  roof.
                </p>
                <p>
                  Our setup was established to engineer, supply, and maintain
                  water treatment systems, precision purification equipment, and
                  treatment chemicals—undertaking turnkey contracts as well as
                  custom plant design.
                </p>
                <p>
                  We deliver end-to-end consultancy covering design, supply,
                  installation, commissioning, and ongoing plant operations
                  across specialized sectors:
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {SECTORS.map((sector) => (
                  <div
                    key={sector.name}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-neutral-200 text-neutral-800 text-xs font-semibold shadow-2xs"
                  >
                    <span className="material-symbols-outlined text-[17px] text-primary-blue">
                      {sector.icon}
                    </span>
                    <span>{sector.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-[0_6px_24px_rgba(0,0,0,0.03)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#F7F7F7] flex items-center justify-center text-primary-blue">
                    <span className="material-symbols-outlined text-[20px]">
                      inventory
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    Single-House Availability &amp; Support
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">
                  Water Zone serves as a single-window destination where all
                  filtration equipment is available for immediate procurement and
                  rapid installation at competitive pricing with assured quality.
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  We support residential, commercial, and industrial systems by
                  combining high-grade equipment with disciplined technical
                  service.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-primary-blue/25 shadow-[0_8px_28px_rgba(2,49,141,0.05)]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary-blue">
                    <span className="material-symbols-outlined text-[20px]">
                      workspace_premium
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    Independent Multi-Manufacturer Advantage
                  </h3>
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">
                  We are not restricted to a single franchise brand. We partner
                  with multiple leading component manufacturers and suppliers so
                  you receive the best filtration technology and value available.
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed mb-3">
                  As membrane and purification science advances every day, Water
                  Zone integrates next-generation components immediately—without
                  multi-year franchise lock-in delays.
                </p>
                <p className="text-sm font-semibold text-primary-blue">
                  Every installation is backed by dependable parts availability
                  and dedicated service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. CLEAN MINIMAL CTA SECTION
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-14 lg:py-16 border-t border-neutral-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="rounded-3xl bg-[#F7F7F7] border border-neutral-200 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.14em] block mb-2">
                Water Zone Engineering
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-neutral-900 tracking-tight leading-tight mb-3">
                Complete Water &amp; Treatment Solutions Under One Roof.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Speak with our engineering and service team for residential,
                commercial, or industrial water purification projects in
                Coimbatore.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact-us#schedule"
                className="px-7 py-3.5 rounded-xl bg-primary-blue hover:bg-primary-blue/90 text-white text-sm font-semibold text-center transition-colors shadow-xs"
              >
                Schedule Free Water Test
              </Link>
              <Link
                href="/our-products"
                className="px-7 py-3.5 rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-900 text-sm font-semibold text-center transition-colors"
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
