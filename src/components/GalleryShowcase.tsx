"use client";

import Link from "next/link";
import { useState } from "react";

interface GalleryItem {
  id: number;
  category: "kitchens" | "apartments" | "commercial" | "laboratory" | "craft";
  colSpan: string;
  minHeight: string;
  image: string;
  badges: { text: string; variant: "accent" | "light" | "container" }[];
  locationBadge?: string;
  title: string;
  shortDesc: string;
  ctaText: string;
  ctaIcon: string;
  modalCategory: string;
  modalLocation: string;
  modalModel: string;
  modalDesc: string;
}

const FILTERS = [
  { id: "all", label: "All Works" },
  { id: "kitchens", label: "Luxury Kitchens" },
  { id: "apartments", label: "Minimalist Apartments" },
  { id: "commercial", label: "Commercial & Cafés" },
  { id: "laboratory", label: "Factory & Laboratory" },
  { id: "craft", label: "Installation Craft" },
] as const;

const ITEMS: GalleryItem[] = [
  {
    id: 1,
    category: "kitchens",
    colSpan: "lg:col-span-8",
    minHeight: "min-h-[440px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqRkbkSRiFgaDGlRcyHD7c-w0bOoZAx2U6CM-jNq6RAFbXucvbNLHyMmwCAxjqGOsb8HEpasXigs6kVFuL5dnSicbGnyA8se2CfnDpITw9hUduqErUW5ls6Z1nlVUkYx1nHkR_HuJ8I6qtjA1c7r1sO-B4hxaPr3pdTidaaSdlW1gpzakX24APiM6rkD5A4EpZFcSAUqv1nd-yCIppqZ0PvXu8cynQEeMSHBY0-b4",
    badges: [
      { text: "Featured Estate", variant: "accent" },
      { text: "Model: Aura Pro Faucet", variant: "light" },
    ],
    locationBadge: "RS Puram, Coimbatore",
    title: "Monolithic Calacatta Kitchen Island",
    shortDesc:
      "Direct mineral re-enrichment with sub-ambient cooling integrated directly within architectural veined quartz.",
    ctaText: "View architectural specs",
    ctaIcon: "arrow_forward",
    modalCategory: "Luxury Kitchens",
    modalLocation: "RS Puram, Coimbatore",
    modalModel: "Aura Pro Faucet & Matrix",
    modalDesc:
      "Integrated inside a single-slab Calacatta marble monolith. The brushed matte Aura swan neck tap delivers chilled, ambient, and remineralized alkaline water at the turn of a precision dial.",
  },
  {
    id: 2,
    category: "apartments",
    colSpan: "lg:col-span-4",
    minHeight: "min-h-[440px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoV-13VCpu7biIW8P11shnfe6wZrmJBfQXQJobJ6fVwvuzrBMVJz9iSrtUPNWeLDav-TIuc0xW4xNKnbvn7NzYd_XxQMTmGcwAsB9nBIWrP6AdlLO4qz6qj-5hl3I_OYyr-CkGVbBFDdblufwjMC_BbmobnLUT8zufOJPi6alS27pXSERjfIFh9p_9qKtit6fISJpILyEuMz_gV-dgxoe5PlEd8i_td40dOtVjqqU",
    badges: [
      { text: "Model: Vortex Touch", variant: "light" },
      { text: "Race Course Residence", variant: "light" },
    ],
    title: "Modern Oak Penthouse",
    shortDesc:
      "Instant 4-stage electrolytic filtration inside a compact 14cm footprint.",
    ctaText: "Inspect compact setup",
    ctaIcon: "zoom_in",
    modalCategory: "Minimalist Apartments",
    modalLocation: "Race Course, Coimbatore",
    modalModel: "Vortex Touch Countertop",
    modalDesc:
      "Designed for compact, contemporary apartment living. Matte glacier white casing with flush sensor-driven tap and zero invasive plumbing.",
  },
  {
    id: 3,
    category: "craft",
    colSpan: "lg:col-span-4",
    minHeight: "min-h-[410px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuARqCnBfyQ4muV-BjTfLbu4nKLlgMnD53JMi7EorzbX-Zm_X0h5L0DhMOMdx_N-xMVuH82Yv9rCUwaer80HNTKFmeVugmLUwPMZrIOwR58lCgW6JpVpZHtWX3i12ge6hPPnmokXKH3lS6vaLo5FgQn0z2zLJCioRM7RBPfIvGUBmeLw5ggKaSR58uOHAteG07KC1DYOveophJji-hHlejr6VM5HxviJSQJ96MybH80",
    badges: [
      { text: "Zero-Mess Standard", variant: "container" },
      { text: "Undercounter Hub", variant: "light" },
    ],
    title: "Architectural Manifold Vault",
    shortDesc:
      "Braided steel plumbing, laser-leveled fixtures, and automated water-stop telemetry.",
    ctaText: "View plumbing map",
    ctaIcon: "settings_ethernet",
    modalCategory: "Installation Craft",
    modalLocation: "Saravanampatti, Coimbatore",
    modalModel: "Surgical Manifold Pro Hub",
    modalDesc:
      "Precision layout beneath custom cabinetry. Braided 316 stainless hoses, laser-aligned shutoffs, and active telemetry that shuts supply instantly upon moisture detection.",
  },
  {
    id: 4,
    category: "commercial",
    colSpan: "lg:col-span-4",
    minHeight: "min-h-[410px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMFKj2l50ZcjXhpQdY2lEToS6lFgp1M1UQ10afzTI7Q96HbA2eE2d_8UGDok7ug0NUJ5-qeNg_MBdiMfCHuLGa9RhlchsbmhuMZIUpjbta5GPv3puSm03tJ7h8OVd-fi_9S5-JypYUTIVUJu_ceeW42Vq3PfdCD02MHBAI2Nk5r6_TpbVR-mYZHNMaEPoS7239Rxk8v14ijTaLEz3LaFyMNAHQn6yWC816TPSIalw",
    badges: [
      { text: "Commercial Specialty", variant: "light" },
      { text: "Barista Edition Pro", variant: "light" },
    ],
    title: "Artisan Specialty Roasters",
    shortDesc:
      "Custom magnesium-to-calcium titration ratio optimized for competition espresso extraction.",
    ctaText: "View mineral profile",
    ctaIcon: "science",
    modalCategory: "Commercial & Cafés",
    modalLocation: "Ramanathapuram, Coimbatore",
    modalModel: "Barista Edition Multi-TDS",
    modalDesc:
      "Engineered for specialty cafés and dual-boiler espresso machinery. Controls total mineral content while eliminating limescale deposits.",
  },
  {
    id: 5,
    category: "apartments",
    colSpan: "lg:col-span-4",
    minHeight: "min-h-[410px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtitbOmJKem98s3j1LEiseZqtghko3le4SsM5aNGekWvrpF28UGRjgzy5nSzdSk6yn6yVTN_zzeXFP7o7OTzqoTPSpM6fvfKt4qaGNIQGZFJXaRCu59K-GLxtI1gw_6jSwIjamVNYQEpdRZwrooqF1l61Yqxk8Agum-LzXRhexHZuUhFsezuVCqKQ5ADcB82__2XIbohxGln1CYgGADelPpDrG-6x1u2lWBnNWbF4",
    badges: [
      { text: "Whole Home Matrix", variant: "light" },
      { text: "HydroGenesis Tower", variant: "light" },
    ],
    title: "Sky Villa Hydrologic Sanctum",
    shortDesc:
      "18 Gallons-per-minute whole-residence purification with zero pressure drop across 3 levels.",
    ctaText: "Explore whole-home system",
    ctaIcon: "home_work",
    modalCategory: "Architectural Estates",
    modalLocation: "Vadavalli, Coimbatore",
    modalModel: "HydroGenesis Whole-Home",
    modalDesc:
      "Aerospace aluminum twin-cylinder tower providing whole-villa soft, chlorine-free hydration across showers, kitchens, and appliances simultaneously.",
  },
  {
    id: 6,
    category: "laboratory",
    colSpan: "lg:col-span-6",
    minHeight: "min-h-[420px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNA4bAAG1uPjJY47SUXJ-PeME06Kvtm3wPjtz6fxhTfJwA8GqHKFItOK5LMaPb_xjgVTUhIWblPVS6zhxMXsf9THNgUkoV6ozOIj0F9uUBLWR7jLA7_YR4RupxusOIKIvkB7ZHm04k4NjN4q4B40UnmUZpNMDtItJNekeu2FC5z7slFzUovW0o3muSbRW4yIWfh4oVrLMTshTJJXux6qrDqqm8SS6rtTTbLKypjeM",
    badges: [
      { text: "Validation Suite", variant: "light" },
      { text: "Water Zone Lab", variant: "light" },
    ],
    title: "Molecular Spectroscopy & Trace Bio-Assay",
    shortDesc:
      "Every cartridge batch undergoes 84-point spectrometry verification before commissioning.",
    ctaText: "View lab standards",
    ctaIcon: "verified",
    modalCategory: "Factory & Laboratory",
    modalLocation: "Tatabad Hub, Coimbatore",
    modalModel: "Analytical Matrix Certified",
    modalDesc:
      "NSF/ANSI 58 and ISO verified evaluation suite. Batch membrane testing ensures strict TDS purity and zero contaminant breakthrough.",
  },
  {
    id: 7,
    category: "craft",
    colSpan: "lg:col-span-6",
    minHeight: "min-h-[420px]",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYe-96kp8iss_Z5oA5fjQaKjpTss-eh9j_IP6rnvZ8aLfOZXGEE3MS-48KlVFGFADIZgULGy8OfGnvNmk3Ol5zbV3up6s3a-_1eR4HWedxfykE9Nou7xSXQ2fHm6ftxK_ar-oX593Q7rr66PvAKbMG6tZdXTMRWQiNwIaKDju9cbBDlZie8o2ukC1W3E1xeYt51U2SpZixjLuLaWQZwbWVPc00BaplqLVIPPQdeTs",
    badges: [
      { text: "White-Glove Protocol", variant: "accent" },
      { text: "Certified Engineers", variant: "light" },
    ],
    title: "Commissioning & Calibration Standard",
    shortDesc:
      "Zero-disruption under-sink integration, baseline TDS spectrometer check, and pressure tuning.",
    ctaText: "View engineer protocol",
    ctaIcon: "play_circle",
    modalCategory: "Installation Craft",
    modalLocation: "Sulur, Coimbatore",
    modalModel: "White-Glove Commissioning",
    modalDesc:
      "Certified Water Zone engineer performing harmonic pressure balancing and electronic leak-shutoff calibration during commissioning.",
  },
];

export default function GalleryShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const visibleItems =
    activeFilter === "all"
      ? ITEMS
      : ITEMS.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Segmented Filter Pill Strip */}
      <section className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-8 pb-8">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-primary-blue text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Bento & Masonry Visual Showcase */}
      <section className="w-full pb-12 px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
            {visibleItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`group relative ${
                  activeFilter === "all" ? item.colSpan : "lg:col-span-6"
                } rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/60 shadow-[0_14px_40px_rgba(2,49,141,0.08)] cursor-pointer ${
                  item.minHeight
                } flex flex-col justify-end transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />
                {/* Deep Slate-Blue Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A]/95 via-[#040D1A]/40 to-transparent" />

                {/* Top Right Expand Icon Pill */}
                <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-slate-900 flex items-center justify-center shadow-md opacity-90 group-hover:bg-primary-blue group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[18px]">
                    zoom_in
                  </span>
                </div>

                {/* Card Content */}
                <div className="relative z-10 p-6 sm:p-7 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.badges.map((b) => (
                      <span
                        key={b.text}
                        className={
                          b.variant === "accent"
                            ? "px-3 py-1 rounded-full bg-primary-blue text-white text-[11px] font-bold shadow-xs"
                            : "px-3 py-1 rounded-full bg-white/90 text-slate-900 text-[11px] font-semibold backdrop-blur-md"
                        }
                      >
                        {b.text}
                      </span>
                    ))}
                    {item.locationBadge && (
                      <span className="px-3 py-1 rounded-full bg-white/85 text-slate-900 text-[11px] font-semibold backdrop-blur-md inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-primary-blue">
                          location_on
                        </span>
                        <span>{item.locationBadge}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 max-w-xl line-clamp-2 leading-relaxed">
                    {item.shortDesc}
                  </p>

                  <div className="pt-1 flex items-center gap-2 text-[#93C5FD] text-xs font-bold">
                    <span>{item.ctaText}</span>
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                      {item.ctaIcon}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Refraction Spec Strip */}
      <section className="w-full py-12 px-6 sm:px-10 lg:px-16 xl:px-20 bg-white border-y border-slate-200/80">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-[11px] text-primary-blue uppercase tracking-widest font-bold">
              Standard Across Every Installation
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              The 0.0001 Micron Benchmark.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-1">
              Unlike basic carbon sieves, every installation showcased above
              utilizes our synchronized reverse-osmosis matrix, eliminating
              microplastics and dissolved heavy metals while re-infusing balanced
              minerals.
            </p>
          </div>

          <div className="w-full lg:w-auto p-6 sm:p-7 rounded-3xl bg-[#f4f8ff] border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center gap-7">
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-slate-200"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="text-primary-blue stroke-current"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    strokeDasharray="99.9, 100"
                    strokeLinecap="round"
                    strokeWidth="3"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xl font-bold text-slate-900">99.9%</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold">
                    Purity Rate
                  </span>
                </div>
              </div>
              <span className="mt-2 text-xs text-slate-800 font-bold">
                Contaminant Removal
              </span>
            </div>

            <div className="h-20 w-px bg-slate-200 hidden sm:block" />

            <div className="flex flex-col gap-3 min-w-[230px] w-full sm:w-auto">
              <div>
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-slate-600 font-medium">
                    Lead &amp; Heavy Metals
                  </span>
                  <span className="text-primary-blue font-bold">
                    100% Cleared
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-blue h-full rounded-full w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-slate-600 font-medium">
                    Active Chlorine &amp; VOCs
                  </span>
                  <span className="text-primary-blue font-bold">99.98%</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-blue h-full rounded-full w-[99%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-slate-600 font-medium">
                    Healthy Remineralization
                  </span>
                  <span className="text-slate-900 font-bold">7.8 – 8.2 pH</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-blue h-full rounded-full w-[85%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Submit Your Space Community Showcase Banner */}
      <section className="w-full py-12 px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="max-w-[1440px] mx-auto rounded-3xl bg-gradient-to-br from-[#061124] via-primary-blue to-[#0b2a6d] text-white p-7 sm:p-10 lg:p-12 relative overflow-hidden shadow-xl">
          <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-blue-400/20 blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-blue-100 w-max">
                <span className="material-symbols-outlined text-sm">stars</span>
                <span className="text-[11px] uppercase tracking-wider font-bold">
                  Curated Resident Showcase
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-snug">
                Have a Water Zone in Your Sanctuary?
              </h2>
              <p className="text-sm sm:text-base text-blue-100 max-w-xl leading-relaxed">
                Submit photographs of your kitchen, residence, or commercial
                installation. Featured projects receive a complimentary{" "}
                <strong className="text-white font-bold">
                  annual filter maintenance credit
                </strong>{" "}
                and architect/designer showcase attribution.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-blue-100 font-medium">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Architect &amp; Designer credits included</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Residential &amp; Commercial entries welcome</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-6 shadow-2xl">
              <h4 className="text-lg font-bold text-slate-900 mb-1">
                Submit Your Installation
              </h4>
              <p className="text-xs text-slate-500 mb-4">
                Upload your kitchen or space capture to begin curatorial review.
              </p>
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Full Name or Studio
                  </label>
                  <input
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-medium focus:outline-none focus:border-primary-blue"
                    placeholder="e.g. Studio Coimbatore Architecture"
                    required
                    type="text"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-medium focus:outline-none focus:border-primary-blue"
                      placeholder="name@company.com"
                      required
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                      Installed Model
                    </label>
                    <select className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs font-medium focus:outline-none focus:border-primary-blue">
                      <option>Aura Pro Undercounter</option>
                      <option>Vortex Touch Countertop</option>
                      <option>HydroGenesis Whole-Home</option>
                      <option>Barista Edition Commercial</option>
                      <option>Custom Architectural</option>
                    </select>
                  </div>
                </div>
                <label className="border-2 border-dashed border-slate-200 hover:border-primary-blue rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-slate-50/70">
                  <input type="file" accept="image/*" multiple className="hidden" />
                  <span className="material-symbols-outlined text-primary-blue text-2xl">
                    add_photo_alternate
                  </span>
                  <span className="text-xs text-slate-900 mt-1 font-bold">
                    Drop 1 to 5 images here
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">
                    JPEG or PNG up to 25MB each
                  </span>
                </label>
                <button
                  disabled={submitted}
                  className={`w-full mt-1 py-2.5 px-5 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer ${
                    submitted ? "opacity-50 pointer-events-none" : ""
                  }`}
                  type="submit"
                >
                  <span>Submit Installation Photos</span>
                  <span className="material-symbols-outlined text-sm">
                    send
                  </span>
                </button>
                {submitted && (
                  <p className="text-center text-xs text-emerald-700 font-bold pt-1">
                    ✓ Submission received! Our curatorial team will contact you
                    shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 text-slate-900 flex items-center justify-center hover:bg-slate-100 transition-colors shadow-md cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="lg:w-3/5 h-80 lg:h-auto min-h-[380px] relative bg-slate-900">
              <img
                alt={selectedItem.title}
                className="w-full h-full object-cover"
                src={selectedItem.image}
              />
            </div>

            <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-white">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-blue text-[11px] font-bold">
                    {selectedItem.modalCategory}
                  </span>
                  <span className="text-xs text-slate-500 font-medium inline-flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-primary-blue">
                      pin_drop
                    </span>
                    <span>{selectedItem.modalLocation}</span>
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                  {selectedItem.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedItem.modalDesc}
                </p>

                <div className="mt-1 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col gap-2">
                  <span className="text-[10px] text-slate-900 uppercase font-bold tracking-wider">
                    Installation Parameters
                  </span>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Model Installed:</span>
                    <span className="font-bold text-slate-900">
                      {selectedItem.modalModel}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Operating Pressure:</span>
                    <span className="font-bold text-slate-900">
                      62 PSI Balanced
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Chamber Flow:</span>
                    <span className="font-bold text-slate-900">
                      3.2 L / min
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Tested Purity:</span>
                    <span className="font-bold text-primary-blue">
                      99.98% Total Purity
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex items-center gap-3">
                <Link
                  className="flex-1 py-2.5 px-4 text-center rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold transition-all shadow-sm"
                  href="/contact-us#schedule"
                >
                  Request Similar Setup
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
