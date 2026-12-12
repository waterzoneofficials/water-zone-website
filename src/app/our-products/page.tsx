import ProductsCatalog from "@/components/ProductsCatalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | Water Zone — Purification Systems",
  description:
    "Explore Water Zone's architectural-grade undercounter, countertop, whole-house, and commercial water purification systems.",
};

export default function OurProductsPage() {
  return (
    <div className="wz-page-col">
      {/* Atmospheric Page Title & Metric Strip */}
      <section className="wz-pcat-hero">
        <div className="wz-pcat-glow" />
        <div className="wz-pcat-hero-inner">
          <div className="wz-pcat-pill">
            <span className="wz-pcat-pill-dot" />
            Molecular-Grade Filtration Engineering
          </div>
          <h1 className="wz-pcat-h1">
            Hydrologic Purity,{" "}
            <span className="wz-pcat-h1-accent">Redefined.</span>
          </h1>
          <p className="wz-pcat-sub">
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
