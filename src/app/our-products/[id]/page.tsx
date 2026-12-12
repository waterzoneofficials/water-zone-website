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
        <div className="wz-suspense-fallback">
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
    <div className="wz-page-col-surface">
      {/* Breadcrumb Strip */}
      <section className="wz-pdetail-bc-strip">
        <div className="wz-pdetail-bc-inner">
          <nav aria-label="Breadcrumb" className="wz-pdetail-bc-nav">
            <Link href="/" className="wz-showcase-bc-link">
              Home
            </Link>
            <span>/</span>
            <Link href="/our-products" className="wz-showcase-bc-link">
              Our Products
            </Link>
            <span>/</span>
            <span className="wz-pdetail-bc-cur">{product.title}</span>
          </nav>

          <Link href="/our-products" className="wz-pdetail-back">
            <span className="material-symbols-outlined wz-ic-16">
              arrow_back
            </span>
            <span>All Systems</span>
          </Link>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="wz-pdetail-hero">
        <div className="wz-container-1280">
          <div className="wz-pdetail-grid">
            {/* Left Arched Product Image Showcase */}
            <div className="wz-pdetail-left">
              <div className="wz-pdetail-arch">
                <img
                  src={product.image}
                  alt={product.title}
                  className="wz-spotlight-img"
                />
                <div className="wz-pdetail-scrim" />

                <div className="wz-pdetail-badge-top-wrap">
                  <span className="wz-pdetail-badge-top">
                    {product.badgeLeft}
                  </span>
                </div>

                <div className="wz-pdetail-badge-bot-wrap">
                  <div className="wz-pdetail-badge-bot">
                    <span className="material-symbols-outlined wz-ic-16 wz-ic-primary">
                      {product.imageOverlayIcon}
                    </span>
                    <span>{product.imageOverlayText}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Specification & Overview */}
            <div className="wz-pdetail-right">
              <div className="wz-pdetail-tags">
                <span className="wz-pdetail-tag-primary">
                  {CATEGORY_LABELS[product.category] ?? product.category}
                </span>
                <span className="wz-pdetail-tag-sub">{product.badgeRight}</span>
              </div>

              <div>
                <h1 className="wz-pdetail-h1">{product.title}</h1>
                <p className="wz-pdetail-sub">{product.subtitle}</p>
              </div>

              <p className="wz-pdetail-desc">{product.description}</p>

              {/* Price & Perk Bar */}
              <div className="wz-pdetail-price-bar">
                <div>
                  <span className="wz-pdetail-invest-lbl">
                    System Investment
                  </span>
                  <div className="wz-pdetail-price-row">
                    <span className="wz-pdetail-price">{product.price}</span>
                    <span className="wz-pdetail-monthly">
                      {product.monthly}
                    </span>
                  </div>
                </div>

                <div className="wz-pdetail-perk">
                  <span className="material-symbols-outlined wz-ic-17">
                    {product.perkIcon}
                  </span>
                  <span>{product.perkText}</span>
                </div>
              </div>

              {/* Technical Spec Cards */}
              <div className="wz-pdetail-specs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="wz-pdetail-spec-card">
                    <span className="wz-pdetail-spec-lbl">{spec.label}</span>
                    <span className="wz-pdetail-spec-val">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="wz-pdetail-actions">
                <a
                  href="#enquire"
                  className="wz-btn-primary wz-pdetail-cta-primary"
                >
                  <span>Book Installation &amp; Quote</span>
                  <span className="material-symbols-outlined wz-ic-18">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="tel:+917867891999"
                  className="wz-btn-outline wz-pdetail-cta-outline"
                >
                  <span className="material-symbols-outlined wz-ic-18">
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
      <section className="wz-pdetail-related-sec">
        <div className="wz-pdetail-related-head">
          <div>
            <span className="wz-pdetail-related-kicker">
              Explore More Models
            </span>
            <h2 className="wz-pdetail-related-h2">Other Water Zone Systems</h2>
          </div>

          <Link
            href="/our-products"
            className="wz-btn-outline wz-pdetail-related-btn"
          >
            View Full Catalog
          </Link>
        </div>

        <div className="wz-pdetail-related-grid">
          {relatedProducts.map((rel) => (
            <div key={rel.id} className="wz-pdetail-related-card">
              <ProductCard product={rel} href={`/our-products/${rel.id}`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
