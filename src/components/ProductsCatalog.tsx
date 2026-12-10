"use client";

import { useState } from "react";
import ProductCard, { PRODUCTS } from "@/components/ProductCard";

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


      {/* Product Catalog Grid: Stadium / Arched Capsule Cards */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 pt-10 pb-16">
        <div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  href={`/our-products/${product.id}`}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-surface-container-lowest p-space-xl text-center shadow-sm max-w-2xl mx-auto">
              <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-secondary mx-auto mb-space-md">
                <span className="material-symbols-outlined text-3xl">
                  autorenew
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">
                Replacement Cartridges &amp; Accessories
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                Genuine Water Zone 9-Stage replacement canisters and mineral
                rebalancing cartridges are matched to your unit&apos;s serial
                number and local water profile.
              </p>
              <button
                type="button"
                onClick={() => openModal("Replacement Filter Cartridges")}
                className="wz-btn-primary px-space-xl py-space-sm text-sm"
              >
                Request Filter Refill
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Enquiry Modal */}
      {modalProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="bg-surface-container-lowest rounded-3xl p-space-lg lg:p-space-xl max-w-lg w-full shadow-[0_24px_48px_rgba(0,0,0,0.18)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-outline hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase block mb-1">
              Tailored Hydrology Specification
            </span>
            <h3 className="font-headline-md text-headline-md text-primary">
              Enquire: {modalProduct}
            </h3>

            {submitted ? (
              <div className="py-space-lg text-center">
                <div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto mb-space-sm">
                  <span className="material-symbols-outlined text-3xl">
                    check_circle
                  </span>
                </div>
                <p className="font-body-md text-body-md text-primary font-medium mb-space-md">
                  Thank you. A Water Zone Hydrologist has received your custom
                  inquiry and will reach out with a municipal analysis.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="wz-btn-primary px-space-lg py-2 text-xs"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-space-md">
                  Connect with our Colorado water laboratory engineers for
                  specific water quality matching and custom installation
                  guidance.
                </p>
                <form
                  className="flex flex-col gap-space-sm"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div>
                    <label className="font-label-sm text-label-sm text-outline uppercase block mb-1">
                      Full Name
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm text-primary placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="Elena Rostova"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="font-label-sm text-label-sm text-outline uppercase block mb-1">
                      Email Address
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm text-primary placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="elena@sanctuarydesign.com"
                      required
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="font-label-sm text-label-sm text-outline uppercase block mb-1">
                      Primary Water Source / Zip Code
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm text-primary placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="Municipal Water (80302)"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="font-label-sm text-label-sm text-outline uppercase block mb-1">
                      Specific Hydrologic Goals or Concerns
                    </label>
                    <textarea
                      className="w-full px-space-md py-2.5 rounded-xl bg-surface-container-low text-body-sm font-body-sm text-primary placeholder:text-outline focus:outline-none focus:ring-1 focus:ring-secondary"
                      placeholder="Hardness removal, PFAS filtration, chlorine sensitivity..."
                      rows={3}
                    />
                  </div>
                  <button
                    className="wz-btn-primary w-full py-3 text-sm mt-space-xs"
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
