import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Water Zone — Who We Are & Our Company",
  description:
    "Discover Water Zone in Coimbatore — our journey story, Mission and Vision, multi-manufacturer RO engineering, turnkey solutions, and 24-hour doorstep service.",
};

const JOURNEY_STEPS = [
  {
    icon: "water_drop",
    badgeTint: "bg-blue-50 text-primary-blue border-blue-100",
    title: "From Humble Beginnings",
    desc: "Founded in 2012 in Coimbatore with a focused workshop and a clear mission: bringing reliable reverse osmosis purification and honest TDS testing to local homes. Through word-of-mouth trust and disciplined engineering, Water Zone grew into a city-wide residential, commercial, and industrial partner.",
    image: "/water-purifier-plant.jpg",
    alt: "Water Zone RO water purifier and turnkey plant hardware",
    isLocal: true,
  },
  {
    icon: "verified",
    badgeTint: "bg-sky-50 text-primary-blue border-sky-100",
    title: "Milestones and Achievements",
    desc: "Water Zone designs, supplies, and commissions robust RO systems paired with advanced pre-treatment and multimedia mixed-bed formulations. Across 3,465+ homes and 4,908+ completed water projects, every unit is verified for mineral balance and long-term reliability.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Water Zone certified engineering and TDS calibration inspection",
    isLocal: false,
  },
  {
    icon: "precision_manufacturing",
    badgeTint: "bg-blue-50 text-primary-blue border-blue-100",
    title: "Innovation and Growth",
    desc: "Unlike single-franchise dealers, Water Zone partners independently with multiple leading membrane and component manufacturers. As filtration science advances, we integrate next-generation UV-C, copper-alkaline, and high-recovery modules immediately—without franchise lock-in.",
    image:
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?q=80&w=900&auto=format&fit=crop",
    alt: "Commercial water treatment plant piping and installation engineering",
    isLocal: false,
  },
  {
    icon: "apartment",
    badgeTint: "bg-indigo-50 text-primary-blue border-indigo-100",
    title: "Residential & Industrial Reach",
    desc: "Water Zone operates as a single-window technical hub delivering design, supply, commissioning, and chemicals across Residential, Commercial, Processing, Food, Pharma, Chemical, and Packaged Drinking Water sectors throughout Coimbatore.",
    image:
      "https://images.unsplash.com/photo-1584774347714-a95796df993d?q=80&w=900&auto=format&fit=crop",
    alt: "Pure mineralized drinking water for homes, cafes, and facilities",
    isLocal: false,
  },
  {
    icon: "support_agent",
    badgeTint: "bg-blue-50 text-primary-blue border-blue-100",
    title: "Looking Ahead — 24-Hour Care",
    desc: "Our promise remains anchored in rapid after-sales care: a 24-hour guaranteed turnaround time for doorstep service, well-stocked OEM branch centers, and sustainable filtration architecture empowering plastic-free hydration.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=900&auto=format&fit=crop",
    alt: "Crystal clear pure drinking water recovery and future outlook",
    isLocal: false,
  },
];

const TEAM_DIVISIONS = [
  {
    title: "Field Installation Engineers",
    role: "Turnkey Commissioning & Plumbing",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Water Zone field installation engineering team",
  },
  {
    title: "OEM Service Specialists",
    role: "Genuine Membranes & Well-Stocked Centers",
    image: "/water-purifier-plant.jpg",
    alt: "Water Zone OEM purifier spare assemblies and RO hardware",
  },
  {
    title: "24-Hour Doorstep Care Desk",
    role: "TDS Diagnostics & Scheduled AMC",
    image:
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?q=80&w=900&auto=format&fit=crop",
    alt: "Water Zone rapid industrial and residential maintenance team",
  },
];

export default function AboutUsPage() {
  return (
    <div className="flex flex-col w-full bg-white text-neutral-900">
      {/* ═══════════════════════════════════════════
          1. CENTERED HERO TITLE & WIDE BANNER IMAGE
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-primary-blue">
              About Water Zone • Coimbatore
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-bold text-neutral-900 tracking-tight leading-[1.15]">
              Discover Water Zone –{" "}
              <span className="block text-primary-blue mt-1">
                Where Purity Meets Engineering
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto">
              Trusted since 2012 for residential, commercial, and industrial RO
              purification systems, turnkey water plants, and 24-hour doorstep
              care across Coimbatore.
            </p>
          </div>

          {/* Wide Centered Showcase Image */}
          <div className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200/80 shadow-[0_14px_40px_rgba(2,49,141,0.08)] bg-neutral-100">
            <div className="relative h-[230px] sm:h-[360px] lg:h-[430px] w-full">
              <img
                src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1400&auto=format&fit=crop"
                alt="Fresh mineral-balanced drinking water by Water Zone"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041436]/55 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-200 block">
                    Coimbatore&apos;s Pure Water Partner
                  </span>
                  <p className="text-sm sm:text-lg font-semibold">
                    3,465+ Homes • 4,908+ Water Projects • 24-Hour Service SLA
                  </p>
                </div>
                <Link
                  href="/contact-us#schedule"
                  className="wz-btn-primary px-5 py-2.5 text-xs sm:text-sm"
                >
                  <span>Schedule Free Water Test</span>
                  <span className="material-symbols-outlined text-[16px]">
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
      <section className="w-full bg-[#F7F9FF] py-12 sm:py-16 border-y border-blue-100/80">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.16em] block mb-2">
              Purpose &amp; Direction
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Our Mission &amp; Our Vision
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2.5">
              Guided by engineering integrity, measurable water purity, and
              long-term care for every household and facility we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Our Mission Card */}
            <div className="rounded-3xl bg-white border border-neutral-200/90 p-7 sm:p-9 shadow-[0_8px_28px_rgba(2,49,141,0.05)] hover:shadow-[0_14px_36px_rgba(2,49,141,0.09)] transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 text-primary-blue flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      flag
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#F7F9FF] text-primary-blue border border-blue-100">
                    Mission Statement
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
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

            {/* Our Vision Card */}
            <div className="rounded-3xl bg-white border border-primary-blue/25 p-7 sm:p-9 shadow-[0_8px_28px_rgba(2,49,141,0.07)] hover:shadow-[0_14px_36px_rgba(2,49,141,0.11)] transition-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-[22px]">
                      visibility
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-blue-50 text-primary-blue border border-blue-200">
                    Future Outlook
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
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
          3. THE WATER ZONE JOURNEY STORY (SERPENTINE S-CURVE TIMELINE)
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-[0.14em] block mb-2">
              Water Zone Crafting
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              The Water Zone Journey Story
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-3 max-w-xl mx-auto">
              The Water Zone journey: transforming raw water sources with RO
              engineering, multi-brand filtration, and dedicated after-sales
              service for every residential and industrial need.
            </p>
          </div>

          {/* Alternating Serpentine Story Blocks */}
          <div className="flex flex-col gap-6 md:gap-0">
            {JOURNEY_STEPS.map((item, idx) => {
              const isLeftImage = idx % 2 === 0;
              const isLast = idx === JOURNEY_STEPS.length - 1;

              return (
                <div
                  key={item.title}
                  className={`relative rounded-2xl border border-blue-100 bg-white p-5 shadow-xs md:shadow-none md:border-0 md:rounded-none md:bg-transparent md:p-0 ${
                    idx > 0 ? "md:-mt-[4px]" : ""
                  }`}
                >
                  {/* Desktop Serpentine U-Turn Curve */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block pointer-events-none absolute inset-y-0 w-[46%] border-[#02318d] border-t-[4px] border-b-[4px] ${
                      isLeftImage
                        ? "left-0 border-l-[4px] rounded-l-full"
                        : "right-0 border-r-[4px] rounded-r-full"
                    }`}
                  />

                  {/* Desktop Horizontal Bridge Between Consecutive U-Turns (or Trailing Tail on Last Row) */}
                  <div
                    aria-hidden="true"
                    className={`hidden md:block pointer-events-none absolute bottom-0 h-[4px] bg-[#02318d] ${
                      isLast
                        ? isLeftImage
                          ? "left-[46%] right-0 rounded-r-full"
                          : "right-[46%] left-0 rounded-l-full"
                        : "left-[46%] right-[46%]"
                    }`}
                  />

                  {/* Row Content Grid */}
                  <div
                    className={`relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-10 md:py-8 ${
                      isLeftImage
                        ? "md:pl-20 lg:pl-24 md:pr-6"
                        : "md:pr-20 lg:pr-24 md:pl-6"
                    }`}
                  >
                    {/* Image Column */}
                    <div
                      className={`md:col-span-5 ${
                        isLeftImage ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-sm flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.alt}
                          className={`w-full h-full ${
                            item.isLocal
                              ? "object-contain bg-white p-2"
                              : "object-cover"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Text & Circular Icon Badge Column */}
                    <div
                      className={`md:col-span-7 ${
                        isLeftImage ? "md:order-2" : "md:order-1"
                      }`}
                    >
                      <div className="max-w-lg mx-auto md:mx-0">
                        <div
                          className={`w-10 h-10 rounded-full border flex items-center justify-center mb-4 ${item.badgeTint}`}
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            {item.icon}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2.5 tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                          {item.desc}
                        </p>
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
          4. OUR DEDICATED ENGINEERING TEAM & SUPPORT
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F8FAFC] py-14 sm:py-18 border-t border-neutral-200/80">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-semibold text-primary-blue uppercase tracking-[0.16em] block mb-2">
              Service Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Our Dedicated Engineering Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_DIVISIONS.map((member) => (
              <div
                key={member.title}
                className="rounded-2xl overflow-hidden bg-white border border-neutral-200/80 shadow-[0_8px_24px_rgba(2,49,141,0.05)] flex flex-col"
              >
                <div className="h-56 w-full bg-neutral-100 overflow-hidden flex items-center justify-center">
                  <img
                    src={member.image}
                    alt={member.alt}
                    className={`w-full h-full ${
                      member.image.startsWith("/")
                        ? "object-contain bg-white p-4"
                        : "object-cover"
                    }`}
                  />
                </div>
                <div className="bg-primary-blue text-white px-5 py-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug">
                      {member.title}
                    </h3>
                    <p className="text-[11px] text-blue-100 mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-[20px] text-blue-200 shrink-0">
                    verified
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Clean Action Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact-us#schedule"
              className="wz-btn-primary px-7 py-3 text-sm"
            >
              <span>Schedule Free Water Test</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </Link>
            <Link
              href="/our-products"
              className="wz-btn-outline px-7 py-3 text-sm"
            >
              Explore Purifiers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
