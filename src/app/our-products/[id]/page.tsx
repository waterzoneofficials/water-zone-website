import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import ProductDetailEnquiry from "@/components/ProductDetailEnquiry";

const CATEGORY_LABELS: Record<string, string> = {
  undercounter: "Undercounter Purifier",
  countertop: "Countertop Smart Dispenser",
  "whole-house": "Whole-House System",
  commercial: "Commercial & Office",
};

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found | Water Zone",
    };
  }

  return {
    title: `${product.title} — ${product.subtitle} | Water Zone`,
    description: product.description,
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[60vh] bg-[#f4f8ff] flex items-center justify-center text-sm font-semibold text-slate-500">
          Loading product specifications...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    4
  );

  return (
    <div className="flex flex-col w-full bg-[#f4f8ff]">
      {/* Breadcrumb Strip */}
      <section className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-primary-blue transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/our-products"
              className="hover:text-primary-blue transition-colors"
            >
              Our Products
            </Link>
            <span>/</span>
            <span className="text-[#041436] font-semibold">
              {product.title}
            </span>
          </nav>

          <Link
            href="/our-products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-blue hover:underline"
          >
            <span className="material-symbols-outlined text-[16px]">
              arrow_back
            </span>
            <span>All Systems</span>
          </Link>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="w-full bg-white border-b border-slate-200/80 py-10 sm:py-14">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Arched Product Image Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[340px] aspect-[1/1.28] rounded-[170px] overflow-hidden bg-slate-100 border-4 border-[#eef4ff] shadow-[0_22px_55px_rgba(2,49,141,0.14)]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041436]/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="px-3.5 py-1 rounded-full bg-primary-blue text-white text-[11px] font-bold shadow-md">
                    {product.badgeLeft}
                  </span>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#041436] text-xs font-bold shadow-md">
                    <span className="material-symbols-outlined text-[16px] text-primary-blue">
                      {product.imageOverlayIcon}
                    </span>
                    <span>{product.imageOverlayText}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Specification & Overview */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-blue text-[11px] font-bold uppercase tracking-wider">
                  {CATEGORY_LABELS[product.category] ?? product.category}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                  {product.badgeRight}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-bold text-[#041436] tracking-tight leading-[1.1]">
                  {product.title}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-primary-blue mt-1.5">
                  {product.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                {product.description}
              </p>

              {/* Price & Perk Bar */}
              <div className="rounded-2xl bg-[#f4f8ff] border border-blue-100 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    System Investment
                  </span>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-3xl font-bold text-[#041436]">
                      {product.price}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {product.monthly}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 text-xs font-bold text-primary-blue shadow-2xs">
                  <span className="material-symbols-outlined text-[17px]">
                    {product.perkIcon}
                  </span>
                  <span>{product.perkText}</span>
                </div>
              </div>

              {/* Technical Spec Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      {spec.label}
                    </span>
                    <span className="text-base font-bold text-[#041436] mt-1 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#enquire"
                  className="wz-btn-primary px-7 py-3.5 text-sm"
                >
                  <span>Book Installation &amp; Quote</span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="tel:+917867891999"
                  className="wz-btn-outline px-6 py-3.5 text-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    call
                  </span>
                  <span>Call +91 7867891999</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <ProductDetailEnquiry productTitle={product.title} />

      {/* Related Purification Systems */}
      <section className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 pt-4 pb-16">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary-blue block mb-1">
              Explore More Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#041436] tracking-tight">
              Other Water Zone Systems
            </h2>
          </div>

          <Link
            href="/our-products"
            className="wz-btn-outline px-5 py-2 text-xs shrink-0"
          >
            View Full Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((rel) => (
            <div
              key={rel.id}
              className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-[0_10px_28px_rgba(2,49,141,0.05)] hover:border-primary-blue/35 hover:shadow-[0_18px_40px_rgba(2,49,141,0.12)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
            >
              <ProductCard
                product={rel}
                href={`/our-products/${rel.id}`}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
