"use client";

import Link from "next/link";

export interface AvatarList {
  image: string;
  alt?: string;
}

interface HeroSectionProps {
  avatarList: AvatarList[];
}

export default function HeroSection({ avatarList }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#ebf2ff] via-[#f4f8ff] to-white pt-14 sm:pt-20 pb-12 sm:pb-16">
      {/* Subtle Radial Atmospheric Glows (Brand Blue Accent) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-primary-blue/12 blur-[110px]" />
        <div className="absolute top-20 right-[10%] w-[280px] h-[280px] rounded-full bg-[#60A5FA]/20 blur-[90px]" />
        <div className="absolute top-28 left-[10%] w-[240px] h-[240px] rounded-full bg-[#93C5FD]/20 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-5 sm:gap-6">
          {/* Top Status Badge */}
          <span className="text-xs sm:text-sm font-medium text-slate-600">
            Architectural Hydro-Purification • Tatabad, Coimbatore
          </span>

          {/* Hero Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[64px] font-bold text-[#0f172a] tracking-tight leading-[1.1] sm:leading-[1.08]">
            Pure Drinking Water,{" "}
            <span className="italic font-medium text-primary-blue">
              Engineered
            </span>{" "}
            for Modern Living
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl leading-relaxed">
            At Water Zone, we design 9-stage molecular RO, UV-C sterilization,
            and biomineral rebalancing purifiers that turn hard tap water into
            crisp, pH 8.2 alkaline hydration—backed by 24-hour doorstep service.
          </p>

          {/* CTA Buttons + Social Proof Row (hero-01 signature layout) */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            {/* Primary Signature Pill CTA with Inner Circle Arrow */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact-us#schedule"
                className="group relative inline-flex items-center gap-4 bg-primary-blue hover:bg-blue-700 text-white font-semibold text-sm pl-6 pr-2 py-2 rounded-full shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all duration-300"
              >
                <span>Book Free Water Test</span>
                <span className="w-9 h-9 rounded-full bg-white text-primary-blue flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_outward
                  </span>
                </span>
              </Link>

              <Link
                href="/our-products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold border border-slate-200 shadow-xs hover:border-blue-300 transition-all"
              >
                <span>Explore Purifiers</span>
                <span className="material-symbols-outlined text-[17px] text-primary-blue">
                  water_drop
                </span>
              </Link>
            </div>

            {/* Avatar List + 5-Star Rating */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 text-left">
              <ul className="flex -space-x-2.5">
                {avatarList.map((item, index) => (
                  <li key={index} className="shrink-0">
                    <img
                      src={item.image}
                      alt={item.alt || `Water Zone Customer ${index + 1}`}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-xs"
                    />
                  </li>
                ))}
              </ul>

              <div className="flex flex-col">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-1 text-xs font-bold text-slate-900">
                    4.9/5
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Trusted by <strong className="text-slate-800">3,465+</strong>{" "}
                  Homes &amp; Clients
                </p>
              </div>
            </div>
          </div>

          {/* Water Zone Quick Telemetry Highlights */}
          <div className="mt-4 pt-6 border-t border-slate-200/80 w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3.5 border border-slate-200/70 shadow-2xs flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-blue flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">
                  filter_alt
                </span>
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">
                  0.0001 µm
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  Molecular Membrane
                </span>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3.5 border border-slate-200/70 shadow-2xs flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">
                  science
                </span>
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">
                  8.2 pH
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  Biomineral Balance
                </span>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3.5 border border-slate-200/70 shadow-2xs flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">
                  wb_iridescent
                </span>
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">
                  11W UV-C
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  99.99% Sterilization
                </span>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-3.5 border border-slate-200/70 shadow-2xs flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg">
                  support_agent
                </span>
              </div>
              <div>
                <span className="text-sm font-bold text-slate-900 block leading-none">
                  24-Hour
                </span>
                <span className="text-[11px] text-slate-500 font-medium mt-1 block">
                  Doorstep Service
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
