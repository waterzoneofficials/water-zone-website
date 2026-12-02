import GalleryShowcase from "@/components/GalleryShowcase";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Water Zone — Architectural Installations",
  description:
    "Explore how Water Zone purifiers integrate into modern luxury kitchens, high-end residences, architectural estates, and commercial spaces.",
};

export default function GalleryPage() {
  return (
    <div className="flex flex-col w-full bg-[#f4f8ff]">
      {/* Stylish Architectural Gallery Hero */}
      <section className="relative w-full pt-12 pb-10 lg:pt-16 lg:pb-12 px-6 sm:px-10 lg:px-16 xl:px-20 overflow-hidden bg-gradient-to-b from-[#ebf2ff] via-[#f4f8ff] to-[#f4f8ff] border-b border-slate-200/70">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-primary-blue/10 blur-[110px] pointer-events-none rounded-full" />
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-primary-blue text-[11px] font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-blue animate-ping" />
            <span>Architectural Hydrology in Situ</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-slate-900 tracking-tight leading-[1.08] max-w-4xl">
            Purity in Every Space.{" "}
            <span className="text-primary-blue">Visual Showcase.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore how Water Zone purification systems seamlessly integrate
            into modern kitchens, residences, commercial cafés, and industrial
            water laboratories.
          </p>

          {/* Architectural Stat Ribbon */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl p-3 rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_30px_rgba(2,49,141,0.05)]">
            <div className="p-3 flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                1,420+
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                Estates Installed
              </span>
            </div>
            <div className="p-3 flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold text-primary-blue">
                0.0001 μm
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                Sub-Micron Clarity
              </span>
            </div>
            <div className="p-3 flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                99.98%
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                TDS Reduction
              </span>
            </div>
            <div className="p-3 flex flex-col items-center">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                100%
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                Food-Grade 316L Core
              </span>
            </div>
          </div>
        </div>
      </section>

      <GalleryShowcase />
    </div>
  );
}
