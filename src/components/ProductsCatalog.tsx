"use client";

import { useState } from "react";
import ProductCard, { PRODUCTS } from "@/components/ProductCard";
import IiRosProductsSection from "@/components/IiRosProductsSection";

const CATEGORIES = [
  { id: "all", label: "All Systems" },
  { id: "undercounter", label: "Undercounter Purifiers" },
  { id: "countertop", label: "Countertop Smart Dispensers" },
  { id: "whole-house", label: "Whole-House Systems" },
  { id: "commercial", label: "Commercial & Office" },
  { id: "filters", label: "Replacement Filters & Accessories" },
] as const;

export default function ProductsCatalog() {
  const [activeCat, setActiveCat] = useState<string>("all");
  const [modalProduct, setModalProduct] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredProducts =
    activeCat === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCat);

  function openModal(name: string) {
    setModalProduct(name);
    setSubmitted(false);
  }

  function closeModal() {
    setModalProduct(null);
    setSubmitted(false);
  }

  return (
    <>
      {/* Product Catalog Grid: Overlapping Editorial Collection Cards */}
      <section className="wz-catalog-sec">
        <div className="wz-catalog-bar">
          <div className="wz-catalog-bar-head">
            <span className="wz-eyebrow">Curated Water Systems</span>
            <h2 className="wz-catalog-sec-h2">Explore All Purification Solutions</h2>
          </div>

          <div className="wz-catalog-tabs" role="tablist" aria-label="Product categories">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCat(cat.id)}
                  className={`wz-catalog-tab ${
                    isSelected ? "wz-catalog-tab-active" : ""
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          {filteredProducts.length > 0 ? (
            <div className="wz-products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  href={`/our-products/${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="wz-catalog-empty">
              <div className="wz-catalog-empty-icon">
                <span className="material-symbols-outlined wz-ic-30">
                  autorenew
                </span>
              </div>
              <h3 className="wz-catalog-empty-h3">
                Replacement Cartridges &amp; Accessories
              </h3>
              <p className="wz-catalog-empty-p">
                Genuine Water Zone 9-Stage replacement canisters and mineral
                rebalancing cartridges are matched to your unit&apos;s serial
                number and local water profile.
              </p>
              <button
                type="button"
                onClick={() => openModal("Replacement Filter Cartridges")}
                className="wz-btn-primary wz-catalog-empty-btn"
              >
                Request Filter Refill
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          IIROS WATER IMPLODER CATALOG & COMPARISON (ADDED)
          ═══════════════════════════════════════════ */}
      <IiRosProductsSection onEnquire={openModal} />

      {/* Interactive Enquiry Modal */}
      {modalProduct && (
        <div className="wz-modal-backdrop" onClick={closeModal}>
          <div className="wz-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="wz-modal-close"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <span className="wz-modal-kicker">
              Tailored Hydrology Specification
            </span>
            <h3 className="wz-modal-h3">Enquire: {modalProduct}</h3>

            {submitted ? (
              <div className="wz-modal-success">
                <div className="wz-modal-success-icon">
                  <span className="material-symbols-outlined wz-ic-30">
                    check_circle
                  </span>
                </div>
                <p className="wz-modal-success-msg">
                  Thank you. A Water Zone Hydrologist has received your custom
                  inquiry and will reach out with a municipal analysis.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="wz-btn-primary wz-btn-sm"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="wz-modal-sub">
                  Connect with our Colorado water laboratory engineers for
                  specific water quality matching and custom installation
                  guidance.
                </p>
                <form
                  className="wz-modal-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div>
                    <label className="wz-modal-label">Full Name</label>
                    <input
                      className="wz-modal-input"
                      placeholder="Elena Rostova"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="wz-modal-label">Email Address</label>
                    <input
                      className="wz-modal-input"
                      placeholder="elena@sanctuarydesign.com"
                      required
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="wz-modal-label">
                      Primary Water Source / Zip Code
                    </label>
                    <input
                      className="wz-modal-input"
                      placeholder="Municipal Water (80302)"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="wz-modal-label">
                      Specific Hydrologic Goals or Concerns
                    </label>
                    <textarea
                      className="wz-modal-input"
                      placeholder="Hardness removal, PFAS filtration, chlorine sensitivity..."
                      rows={3}
                    />
                  </div>
                  <button
                    className="wz-btn-primary wz-modal-submit"
                    type="submit"
                  >
                    Submit Enquiry to Water Zone Lab
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
