"use client";

import Link from "next/link";
import { useState } from "react";

interface GalleryItem {
  id: number;
  title: string;
  image: string;
  isLocal?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: "Monolithic Calacatta Kitchen Island",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqRkbkSRiFgaDGlRcyHD7c-w0bOoZAx2U6CM-jNq6RAFbXucvbNLHyMmwCAxjqGOsb8HEpasXigs6kVFuL5dnSicbGnyA8se2CfnDpITw9hUduqErUW5ls6Z1nlVUkYx1nHkR_HuJ8I6qtjA1c7r1sO-B4hxaPr3pdTidaaSdlW1gpzakX24APiM6rkD5A4EpZFcSAUqv1nd-yCIppqZ0PvXu8cynQEeMSHBY0-b4",
  },
  {
    id: 2,
    title: "Modern Oak Penthouse",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoV-13VCpu7biIW8P11shnfe6wZrmJBfQXQJobJ6fVwvuzrBMVJz9iSrtUPNWeLDav-TIuc0xW4xNKnbvn7NzYd_XxQMTmGcwAsB9nBIWrP6AdlLO4qz6qj-5hl3I_OYyr-CkGVbBFDdblufwjMC_BbmobnLUT8zufOJPi6alS27pXSERjfIFh9p_9qKtit6fISJpILyEuMz_gV-dgxoe5PlEd8i_td40dOtVjqqU",
  },
  {
    id: 3,
    title: "Architectural Manifold Vault",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuARqCnBfyQ4muV-BjTfLbu4nKLlgMnD53JMi7EorzbX-Zm_X0h5L0DhMOMdx_N-xMVuH82Yv9rCUwaer80HNTKFmeVugmLUwPMZrIOwR58lCgW6JpVpZHtWX3i12ge6hPPnmokXKH3lS6vaLo5FgQn0z2zLJCioRM7RBPfIvGUBmeLw5ggKaSR58uOHAteG07KC1DYOveophJji-hHlejr6VM5HxviJSQJ96MybH80",
  },
  {
    id: 4,
    title: "Artisan Specialty Roasters",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDMFKj2l50ZcjXhpQdY2lEToS6lFgp1M1UQ10afzTI7Q96HbA2eE2d_8UGDok7ug0NUJ5-qeNg_MBdiMfCHuLGa9RhlchsbmhuMZIUpjbta5GPv3puSm03tJ7h8OVd-fi_9S5-JypYUTIVUJu_ceeW42Vq3PfdCD02MHBAI2Nk5r6_TpbVR-mYZHNMaEPoS7239Rxk8v14ijTaLEz3LaFyMNAHQn6yWC816TPSIalw",
  },
  {
    id: 5,
    title: "Sky Villa Hydrologic Sanctum",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBtitbOmJKem98s3j1LEiseZqtghko3le4SsM5aNGekWvrpF28UGRjgzy5nSzdSk6yn6yVTN_zzeXFP7o7OTzqoTPSpM6fvfKt4qaGNIQGZFJXaRCu59K-GLxtI1gw_6jSwIjamVNYQEpdRZwrooqF1l61Yqxk8Agum-LzXRhexHZuUhFsezuVCqKQ5ADcB82__2XIbohxGln1CYgGADelPpDrG-6x1u2lWBnNWbF4",
  },
  {
    id: 6,
    title: "Molecular Spectroscopy & Trace Bio-Assay",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNA4bAAG1uPjJY47SUXJ-PeME06Kvtm3wPjtz6fxhTfJwA8GqHKFItOK5LMaPb_xjgVTUhIWblPVS6zhxMXsf9THNgUkoV6ozOIj0F9uUBLWR7jLA7_YR4RupxusOIKIvkB7ZHm04k4NjN4q4B40UnmUZpNMDtItJNekeu2FC5z7slFzUovW0o3muSbRW4yIWfh4oVrLMTshTJJXux6qrDqqm8SS6rtTTbLKypjeM",
  },
  {
    id: 7,
    title: "Commissioning & Calibration Standard",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCYe-96kp8iss_Z5oA5fjQaKjpTss-eh9j_IP6rnvZ8aLfOZXGEE3MS-48KlVFGFADIZgULGy8OfGnvNmk3Ol5zbV3up6s3a-_1eR4HWedxfykE9Nou7xSXQ2fHm6ftxK_ar-oX593Q7rr66PvAKbMG6tZdXTMRWQiNwIaKDju9cbBDlZie8o2ukC1W3E1xeYt51U2SpZixjLuLaWQZwbWVPc00BaplqLVIPPQdeTs",
  },
  {
    id: 8,
    title: "Commercial RO & Booster Plant",
    image: "/water-purifier-plant.jpg",
    isLocal: true,
  },
];

export default function GalleryShowcase() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <>
      {/* Architectural White Editorial Gallery Hero */}
      <section className="relative w-full overflow-hidden border-b border-slate-200 bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#eef4ff]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#fcf3ea]/65 blur-3xl"
        />

        <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-20">
          {/* Left Typography, Stats & Corporate CTAs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 border border-[#02318d]/15 bg-[#eef4ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#02318d]">
              <span className="h-2 w-2 rounded-full bg-[#e59855]" aria-hidden="true" />
              <span>Water Zone Visual Archive</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0f172a] sm:text-4xl lg:text-[3rem]">
              Purity In Every Space{" "}
              <span className="mt-1 block text-[#02318d]">
                Gallery Made For You
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore residential kitchens, architectural RO manifolds, precision
              water testing setups, and commercial utility plants engineered by
              Water Zone across Coimbatore and Tamil Nadu.
            </p>

            {/* Clean Architectural Metrics Bar */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-slate-200 py-4 sm:max-w-lg">
              <div>
                <p className="text-lg font-extrabold text-[#02318d] sm:text-xl">
                  {GALLERY_ITEMS.length}+
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Featured Sites
                </p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-lg font-extrabold text-[#d97724] sm:text-xl">
                  4,900+
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Plants Delivered
                </p>
              </div>
              <div className="border-l border-slate-200 pl-4">
                <p className="text-lg font-extrabold text-[#0f172a] sm:text-xl">
                  15+ Yrs
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  Engineering Craft
                </p>
              </div>
            </div>

          </div>

          {/* Right Framed Installation Collage */}
          <div className="relative pt-6 sm:pt-8 lg:col-span-5">
            <div className="relative ml-auto w-[86%] border-[6px] border-white bg-white shadow-[0_24px_56px_-16px_rgba(2,49,141,0.18)] ring-1 ring-slate-200/80">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThePKRoAQKA09U08zowqw-uhXmtMN60cA9A76w3NcYyK7g4PW2LPVs-qb-&s=10"
                alt="Water Zone visual gallery installation highlight"
                className="aspect-[4/4.2] w-full object-cover"
              />
            </div>

            <div className="absolute left-0 top-0 z-10 w-[42%] border-[5px] border-white bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.22)] ring-1 ring-slate-200/80">
              <img
                src="/water-purifier-plant.jpg"
                alt="Commercial RO & Booster Plant"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-2 z-10 flex items-center gap-2.5 border border-slate-200 bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-xs">
              <span className="flex h-8 w-8 items-center justify-center bg-[#02318d] text-white">
                <span className="material-symbols-outlined wz-ic-16" aria-hidden="true">
                  photo_library
                </span>
              </span>
              <div>
                <p className="text-[11px] font-bold text-[#0f172a]">
                  Verified Installations
                </p>
                <p className="text-[10px] font-medium text-[#d97724]">
                  Homes &amp; Commercial Plants
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-Column Framed Gallery Grid (Card UI Unchanged) */}
      <section className="wz-gal-grid-sec">
        <div className="wz-gal-grid-wrap">
          <div className="wz-gal-grid">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="wz-gal-card"
              >
                <div className="wz-gal-thumb-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={
                      item.isLocal ? "wz-gal-img-contain" : "wz-gal-img-cover"
                    }
                  />
                </div>

                <div className="wz-gal-card-title-wrap">
                  <h2 className="wz-gal-card-title">{item.title}</h2>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Lightbox Preview (Image & Image Name Only) */}
      {selectedItem && (
        <div
          className="wz-lightbox-backdrop"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="wz-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wz-lightbox-stage">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className={
                  selectedItem.isLocal
                    ? "wz-lightbox-img-contain"
                    : "wz-lightbox-img-cover"
                }
              />
            </div>

            <div className="wz-lightbox-foot">
              <h3 className="wz-lightbox-title">{selectedItem.title}</h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="wz-btn-outline wz-lightbox-close"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
