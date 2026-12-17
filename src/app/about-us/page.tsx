import Link from "next/link";
import type { Metadata } from "next";
import Team01 from "@/components/ui/team-01";

export const metadata: Metadata = {
  title: "About Us | Water Zone — Delivering Better Water",
  description:
    "Water Zone in Coimbatore delivers reliable Reverse Osmosis (RO) Water Purification and Water Imploder technologies for residential, commercial, agricultural, and industrial requirements.",
};

const CORPORATE_METRICS = [
  { value: "Since 2011", label: "Coimbatore Engineering Hub" },
  { value: "2 Core Techs", label: "RO Purification & Water Imploder" },
  { value: "4,900+", label: "Delivered Water Projects" },
  { value: "24-Hour", label: "Doorstep Service Support" },
];

const WHO_WE_ARE_PILLARS = [
  {
    icon: "water_drop",
    title: "Reverse Osmosis (RO) Water Purification",
    desc: "Domestic RO purifiers, commercial RO systems and industrial RO plants designed for safe drinking and process water.",
  },
  {
    icon: "bolt",
    title: "Water Imploder Conditioning",
    desc: "Electromagnetic water conditioning to help manage mineral scale formation without salt or chemical additives.",
  },
  {
    icon: "support_agent",
    title: "Application-Based Implementation & Support",
    desc: "Our approach combines technology, application-based recommendations, quality-focused implementation and customer support to help customers make informed decisions about their water requirements.",
  },
];

const WHAT_WE_DO_ROWS = [
  {
    title: "RO Water Purification",
    description:
      "We provide water purification solutions for residential, commercial and industrial applications. Our range includes domestic RO purifiers, commercial RO systems and industrial RO plants designed according to different water quality and usage requirements.",
    image:
      "https://www.pureitwater.com/media/mageplaza/blog/post/h/o/how-does-ro-work-what-are-the-stages-of-ro_uv-water-purifiers-2_1.jpg",
    alt: "Residential, commercial, and industrial RO water purification plants",
    href: "/our-products",
    ctaLabel: "EXPLORE RO SYSTEMS",
  },
  {
    title: "Water Imploder – Electromagnetic Water Conditioning",
    description:
      "We offer an innovative electromagnetic water-conditioning solution designed to help manage mineral scale formation associated with hard water. It operates without salt or chemical additives and is intended for suitable residential, commercial, agricultural and industrial applications.",
    image: "/iiros-super-hybrid-imploder.jpg",
    alt: "Water Imploder electromagnetic hard-water conditioning unit",
    href: "/our-products#iiros-imploders",
    ctaLabel: "EXPLORE WATER IMPLODER",
  },
  {
    title: "Our Commitment to Quality",
    description:
      "Quality is at the centre of everything we do. We focus on providing dependable products, appropriate treatment technologies and professional installation practices. From product selection to system implementation, we aim to maintain consistent standards for every customer.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Water Zone quality standards and installation inspection",
    href: "/our-products",
    ctaLabel: "VIEW OUR SOLUTIONS",
  },
  {
    title: "Customer Support & After-Sales Service",
    description:
      "Our relationship with customers does not end with installation. We believe that reliable after-sales support is just as important as the product itself. Our trained service team provides installation assistance, maintenance support, troubleshooting and timely service.",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=900&auto=format&fit=crop",
    alt: "Clean treated water and dedicated after-sales service",
    href: "/contact-us",
    ctaLabel: "BOOK SERVICE SUPPORT",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: "inventory_2",
    title: "Comprehensive Portfolio",
    text: "Comprehensive range of water purification and treatment solutions.",
  },
  {
    icon: "domain",
    title: "Multi-Sector Reach",
    text: "Solutions for residential, commercial and industrial applications.",
  },
  {
    icon: "tune",
    title: "Tailored Engineering",
    text: "Customised systems based on water quality and customer requirements.",
  },
  {
    icon: "verified",
    title: "Dependable Performance",
    text: "Focus on product quality and reliable performance.",
  },
  {
    icon: "engineering",
    title: "Turnkey Installation",
    text: "Professional installation and technical support.",
  },
  {
    icon: "support_agent",
    title: "Dedicated Care",
    text: "Dedicated after-sales service and customer assistance.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="w-full bg-white text-[#0f172a]">
      {/* ═══════════════════════════════════════════
          1. EDITORIAL STORY COLLAGE HERO SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden border-b border-slate-200/80 bg-white py-12 sm:py-16 lg:py-20">
        {/* Continuous Sweeping Curved Thread SVG (Desktop Editorial Accent) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 1380"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
        >
          <path
            d="M 960 110 C 760 220, 720 380, 770 430 C 810 470, 700 410, 620 490 C 500 610, 210 660, 80 790 C -20 890, 260 950, 560 880 C 820 820, 720 960, 580 1050 C 410 1160, 140 1180, 280 1330"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1220px] px-4 md:px-6 lg:px-10">
          {/* Block 1: Our Story Card (Top Left) + Tall Showcase Photo (Top Right) */}
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10">
            <div className="bg-[#f7f9fc] p-8 sm:p-11 lg:p-14 md:col-span-6">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#e59855]">
                About Water Zone • Coimbatore
              </span>
              <h1 className="mt-3 text-3xl font-medium tracking-tight text-[#02318d] sm:text-4xl">
                Our Story
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Water Zone is a Coimbatore-based water solutions provider focused
                on delivering reliable Reverse Osmosis (RO) Water Purification
                and Water Imploder conditioning technologies for homes, farms,
                commercial spaces, and industries.
              </p>
            </div>

            <div className="md:col-span-5 md:col-start-8">
              <div className="overflow-hidden bg-slate-100 shadow-sm">
                <img
                  src="https://img.magnific.com/free-photo/indian-woman-posing-cute-stylish-outfit-camera-smiling_482257-122351.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Pure mineral-balanced drinking water by Water Zone"
                  className="aspect-[4/4.4] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Block 2: Overlapping Dual Portraits (Left/Center) + White Founder Story Card (Right) */}
          <div className="relative mt-12 grid grid-cols-1 items-center gap-8 md:mt-16 md:grid-cols-12 md:gap-0">
            <div className="relative md:col-span-6 md:col-start-2">
              <div className="relative mx-auto max-w-md md:mx-0">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
                  alt="Arun Kumar — Founder of Water Zone Coimbatore"
                  className="aspect-[4/4.8] w-full object-cover shadow-md"
                />
                <div className="mt-4 w-48 overflow-hidden border-4 border-white bg-white shadow-lg sm:w-56 md:absolute md:-bottom-10 md:-left-12 md:mt-0">
                  <img
                    src="/iiros-super-hybrid-imploder.jpg"
                    alt="Water Imploder electromagnetic conditioning system"
                    className="aspect-[4/4.4] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="relative z-20 border border-slate-100 bg-white p-8 shadow-[0_20px_50px_-18px_rgba(2,49,141,0.12)] sm:p-10 md:col-span-5 md:col-start-7 md:-ml-10">
              <h2 className="text-2xl font-medium tracking-tight text-[#02318d] sm:text-3xl">
                The Vision
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Since 2011, our engineering team in Tatabad, Coimbatore has
                focused on matching every water source with the right treatment.
                From compact domestic RO purifiers to non-invasive Water
                Imploder conditioners for borewells and industrial lines, quality
                and reliability guide every installation.
              </p>
              <Link
                href="#who-we-are"
                className="mt-6 inline-flex items-center gap-2 bg-[#02318d] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#e59855]"
              >
                <span>Discover More</span>
                <span className="material-symbols-outlined wz-ic-15" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          {/* Block 3: White Engineering Card (Left) + Showcase Collage (Right) */}
          <div className="relative mt-16 grid grid-cols-1 items-start gap-8 md:mt-24 md:grid-cols-12 md:gap-0">
            <div className="relative z-20 border border-slate-100 bg-white p-8 shadow-[0_20px_50px_-18px_rgba(2,49,141,0.12)] sm:p-10 md:col-span-5 md:col-start-2 md:mt-8">
              <h2 className="text-2xl font-medium tracking-tight text-[#02318d] sm:text-3xl">
                Engineering &amp; Care
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                Delivering clean water is only the first step. Our specialists
                assess raw TDS, recommend tailored RO or conditioning systems,
                and back every deployment with prompt after-sales support across
                residential, commercial, and industrial sites.
              </p>
              <Link
                href="/our-products"
                className="mt-6 inline-flex items-center gap-2 bg-[#02318d] px-6 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#e59855]"
              >
                <span>Explore Solutions</span>
                <span className="material-symbols-outlined wz-ic-15" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="md:col-span-6 md:col-start-6">
              <div className="overflow-hidden bg-slate-100 shadow-sm">
                <img
                  src="/water-purifier-plant.jpg"
                  alt="Water Zone industrial and commercial RO water treatment systems"
                  className="aspect-[4/3.4] w-full bg-white object-contain p-4"
                />
              </div>

              <div className="relative z-20 mt-4 grid grid-cols-2 gap-4 md:-mt-12 md:pl-8">
                <img
                  src="https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?q=80&w=700&auto=format&fit=crop"
                  alt="Commercial water treatment plant installation"
                  className="aspect-[4/4.3] w-full border-4 border-white object-cover shadow-md"
                />
                <img
                  src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=700&auto=format&fit=crop"
                  alt="Clean treated water quality testing"
                  className="mt-6 aspect-[4/4.3] w-full border-4 border-white object-cover shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Clean 4-Cell Corporate KPI Bar */}
          <div className="mt-14 grid grid-cols-2 divide-y divide-slate-200 border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {CORPORATE_METRICS.map((metric) => (
              <div key={metric.label} className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-lg font-extrabold tracking-tight text-[#02318d] sm:text-xl">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. MISSION & VISION (INFOGRAPHIC POCKET CARDS)
          ═══════════════════════════════════════════ */}
      <section className="w-full border-b border-slate-200/80 bg-[#eef2f6] py-16 sm:py-22">
        <div className="mx-auto max-w-[1120px] px-4 md:px-6 lg:px-10">
          {/* Centered Infographic Header + Dual-Color Bar */}
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-xl font-bold uppercase tracking-[0.14em] text-[#334155] sm:text-2xl">
              Our Mission &amp; Our Vision
            </h2>
            <div className="mx-auto mt-3 flex items-center justify-center gap-1.5" aria-hidden="true">
              <span className="h-[3px] w-7 rounded-full bg-[#e59855]" />
              <span className="h-[3px] w-7 rounded-full bg-[#02318d]" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Delivering sustainable, efficient and dependable water treatment
              solutions tailored to every requirement.
            </p>
          </div>

          {/* 01 Mission & 02 Vision Cradle Cards */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-12 md:grid-cols-2 md:gap-10 lg:gap-14">
            {/* 01 MISSION */}
            <div className="group flex flex-col items-center">
              <div className="relative flex w-full max-w-[440px] flex-1 flex-col pb-12">
                {/* Orange Cradle Backdrop with Bottom Number Tab */}
                <svg
                  viewBox="0 0 400 220"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] w-full drop-shadow-[0_12px_18px_rgba(217, 119, 36,0.22)]"
                >
                  <defs>
                    <linearGradient id="wz-mission-cradle" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#edb582" />
                      <stop offset="100%" stopColor="#d97724" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 0 L 28 28 L 28 172 L 372 172 L 372 28 L 400 0 L 400 172 Q 400 194 378 194 L 274 194 L 254 220 L 146 220 L 126 194 L 22 194 Q 0 194 0 172 Z"
                    fill="url(#wz-mission-cradle)"
                  />
                </svg>

                {/* White Inner Card */}
                <div className="relative z-10 mx-4 flex flex-1 flex-col items-center rounded-2xl border border-slate-100 bg-white px-7 py-9 text-center shadow-[0_14px_34px_rgba(15,23,42,0.12)] transition-transform duration-300 group-hover:-translate-y-1 sm:mx-5 sm:px-9 sm:py-10">
                  {/* Target + Arrow Line-Art SVG Icon */}
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 text-[#0f172a]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="28" cy="36" r="18" />
                    <circle cx="28" cy="36" r="11" stroke="#e59855" />
                    <circle cx="28" cy="36" r="4.5" fill="#e59855" stroke="#0f172a" />
                    <path d="M28 36 52 12" />
                    <path d="M44 12h8v8" />
                    <path d="M49 9v6h6" />
                  </svg>

                  <h3 className="mt-4 text-lg font-bold uppercase tracking-[0.14em] text-[#0f172a] sm:text-xl">
                    Mission
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    To make quality water purification and treatment solutions
                    accessible through reliable products, innovative
                    technologies and customer-focused service.
                  </p>

                  <ul className="mt-5 w-full space-y-2 border-t border-slate-100 pt-4 text-left text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#e59855]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Reliable water purification &amp; treatment products</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#e59855]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Innovative technologies for varied water qualities</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#e59855]" aria-hidden="true">
                        check_circle
                      </span>
                      <span>Customer-focused installation &amp; ongoing support</span>
                    </li>
                  </ul>
                </div>

                {/* Bottom Step Number "01" */}
                <span className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 -translate-x-1/2 text-lg font-extrabold tracking-widest text-white">
                  01
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-2.5 w-44 rounded-full bg-slate-900/12 blur-[3px]"
              />
            </div>

            {/* 02 VISION */}
            <div className="group flex flex-col items-center">
              <div className="relative flex w-full max-w-[440px] flex-1 flex-col pb-12">
                {/* Blue Cradle Backdrop with Bottom Number Tab */}
                <svg
                  viewBox="0 0 400 220"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] w-full drop-shadow-[0_12px_18px_rgba(2,49,141,0.22)]"
                >
                  <defs>
                    <linearGradient id="wz-vision-cradle" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1d4ed8" />
                      <stop offset="100%" stopColor="#02318d" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 0 L 28 28 L 28 172 L 372 172 L 372 28 L 400 0 L 400 172 Q 400 194 378 194 L 274 194 L 254 220 L 146 220 L 126 194 L 22 194 Q 0 194 0 172 Z"
                    fill="url(#wz-vision-cradle)"
                  />
                </svg>

                {/* White Inner Card */}
                <div className="relative z-10 mx-4 flex flex-1 flex-col items-center rounded-2xl border border-slate-100 bg-white px-7 py-9 text-center shadow-[0_14px_34px_rgba(15,23,42,0.12)] transition-transform duration-300 group-hover:-translate-y-1 sm:mx-5 sm:px-9 sm:py-10">
                  {/* Glowing Lightbulb Line-Art SVG Icon */}
                  <svg
                    viewBox="0 0 64 64"
                    className="h-14 w-14 text-[#0f172a]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M32 8v4M16 14l3 3M48 14l-3 3M10 30h4M50 30h4" stroke="#02318d" />
                    <path d="M23 42c0-4-5-6.5-5-13a14 14 0 1 1 28 0c0 6.5-5 9-5 13H23Z" />
                    <path d="M25 47h14M27 52h10" />
                    <path d="M32 24v12M28 29l4 4 4-4" stroke="#02318d" />
                  </svg>

                  <h3 className="mt-4 text-lg font-bold uppercase tracking-[0.14em] text-[#0f172a] sm:text-xl">
                    Vision
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    To become a trusted name in the water treatment industry by
                    delivering sustainable, efficient and dependable solutions
                    that contribute to healthier communities and better water
                    management.
                  </p>

                  <ul className="mt-5 w-full space-y-2 border-t border-slate-100 pt-4 text-left text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#02318d]" aria-hidden="true">
                        verified
                      </span>
                      <span>Sustainable and efficient treatment systems</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#02318d]" aria-hidden="true">
                        verified
                      </span>
                      <span>Dependable solutions across residential &amp; industrial sites</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined wz-ic-16 text-[#02318d]" aria-hidden="true">
                        verified
                      </span>
                      <span>Healthier communities through responsible water management</span>
                    </li>
                  </ul>
                </div>

                {/* Bottom Step Number "02" */}
                <span className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 -translate-x-1/2 text-lg font-extrabold tracking-widest text-white">
                  02
                </span>
              </div>
              <div
                aria-hidden="true"
                className="mt-2 h-2.5 w-44 rounded-full bg-slate-900/12 blur-[3px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. WHO WE ARE (WHITE BG + STAGGERED DUAL PHOTO LAYOUT)
          ═══════════════════════════════════════════ */}
      <section
        id="who-we-are"
        className="w-full border-b border-slate-200/80 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 md:px-6 lg:px-10">
          <div className="rounded-3xl bg-white p-2 sm:p-4 lg:p-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Blue Headings + Black Descriptions + Blue Square Icon List */}
              <div className="lg:col-span-6">
                <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#000000] sm:text-3xl lg:text-[2.15rem]">
                  Who We Are — Reliable Water Purification &amp; Conditioning
                </h2>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#0f172a] sm:text-[15px]">
                  <p>
                    Water Zone is a water solutions provider focused on
                    delivering reliable technologies for water purification and
                    conditioning.
                  </p>
                  <p>
                    We understand that water requirements vary depending on the
                    source, application and intended use. A household requiring
                    safe drinking water has different needs from a commercial
                    establishment or an industrial facility managing large
                    volumes of water.
                  </p>
                </div>

                <h3 className="mt-7 text-lg font-bold tracking-tight text-[#000000] sm:text-xl">
                  Our Key Technologies &amp; Approach
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#0f172a] sm:text-[15px]">
                  With this understanding, we focus on offering suitable
                  solutions through two key technologies: Reverse Osmosis (RO)
                  Water Purification and Water Imploder.
                </p>

                <div className="mt-6 space-y-5">
                  {WHO_WE_ARE_PILLARS.map((pillar) => (
                    <div key={pillar.title} className="flex items-start gap-4">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#02318d] text-white shadow-[0_6px_16px_-4px_rgba(2,49,141,0.35)]">
                        <span
                          className="material-symbols-outlined wz-ic-20"
                          aria-hidden="true"
                        >
                          {pillar.icon}
                        </span>
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-[#02318d] sm:text-[15px]">
                          {pillar.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#0f172a] sm:text-sm">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Overlapping Dual Rounded Photos */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-[560px] pb-4">
                  <div className="ml-auto w-[84%] overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-14px_rgba(2,49,141,0.2)] sm:w-[80%]">
                    <img
                      src="/plant.jpeg"
                      alt="Water Zone purification plant and conditioning systems"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  <div className="relative z-10 -mt-16 w-[66%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_20px_44px_-14px_rgba(15,23,42,0.24)] sm:-mt-24 sm:w-[60%]">
                    <img
                      src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop"
                      alt="Water Zone engineering diagnostics and quality testing"
                      className="aspect-[4/3.25] w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. WHAT WE DO — ALTERNATING EDITORIAL ROWS (WHITE BG + BLACK COPY)
          ═══════════════════════════════════════════ */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1140px] px-4 md:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#02318d]">
              What We Do
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Our Areas of Expertise
            </h2>
            <p className="mt-2.5 text-sm text-[#0f172a] sm:text-base">
              We focus on two essential areas of water management.
            </p>
          </div>

          <div className="mt-14 space-y-16 sm:space-y-24">
            {WHAT_WE_DO_ROWS.map((row, idx) => {
              const imageFirst = idx % 2 === 0;
              return (
                <div
                  key={row.title}
                  className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12 lg:gap-16"
                >
                  <div
                    className={`md:col-span-6 ${imageFirst ? "md:order-1" : "md:order-2"
                      }`}
                  >
                    <div className="overflow-hidden bg-slate-100">
                      <img
                        src={row.image}
                        alt={row.alt}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div
                    className={`md:col-span-6 ${imageFirst ? "md:order-2" : "md:order-1"
                      }`}
                  >
                    <h3 className="text-2xl font-bold leading-snug tracking-tight text-[#0f172a] sm:text-[1.85rem]">
                      {row.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#0f172a] sm:text-[15px]">
                      {row.description}
                    </p>
                    <Link
                      href={row.href}
                      className="group mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f172a] transition-colors hover:text-[#02318d]"
                    >
                      <span>{row.ctaLabel}</span>
                      <span
                        className="text-sm leading-none text-[#e59855] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. TEAM SECTION (TEAM CARD UI — UNCHANGED)
          ═══════════════════════════════════════════ */}
      <Team01 />

      {/* ═══════════════════════════════════════════
          6. TRUSTED WATER PARTNER & CORPORATE CTA (WHITE BG + BLACK COPY)
          ═══════════════════════════════════════════ */}
      <section className="w-full border-t border-slate-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1140px] px-4 md:px-6 lg:px-10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#02318d]">
              Trusted Water Partner
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Why Choose Water Zone?
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.text}
                className="border-t border-slate-200 pt-6 transition-colors hover:border-[#02318d]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined wz-ic-20 text-[#02318d]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <h3 className="text-base font-bold text-[#0f172a]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0f172a]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
