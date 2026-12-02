import ProductsCatalog from "@/components/ProductsCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | Water Zone — Purification Systems",
  description:
    "Explore Water Zone's architectural-grade undercounter, countertop, whole-house, and commercial water purification systems.",
};

export default function OurProductsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Atmospheric Page Title & Metric Strip */}
      <section className="relative w-full overflow-hidden px-4 md:px-6 lg:px-10 pt-12 pb-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-secondary-fixed/30 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-space-md py-1 rounded-full bg-surface-container-low text-secondary font-label-sm text-label-sm tracking-widest uppercase mb-space-sm shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed-dim animate-ping" />
            Molecular-Grade Filtration Engineering
          </div>
          <h1 className="font-display text-display-mobile lg:text-display text-primary tracking-tight max-w-4xl mx-auto">
            Hydrologic Purity,{" "}
            <span className="font-light italic text-secondary">Redefined.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-space-sm">
            Architectural-grade purification architectures engineered with
            medical-standard reverse osmosis, dynamic remineralization, and
            real-time elemental telemetry.
          </p>

        </div>
      </section>
      <ProductsCatalog />
    </div>
  );
}
