"use client";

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
      {/* Full-Bleed Top Banner + Centered Light Overlay Card */}
      <section className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px] overflow-hidden bg-[#041436]">
        <img
          src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1600&auto=format&fit=crop"
          alt="Water Zone visual gallery banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#041436]/35" />

        <div className="relative z-10 h-full max-w-[1320px] mx-auto px-4 md:px-6 lg:px-10 flex items-center justify-center pb-14 sm:pb-20">
          <div className="bg-[#f4f8ff]/95 backdrop-blur-xs px-7 py-5 sm:px-12 sm:py-7 border border-white/80 shadow-[0_18px_45px_rgba(4,20,54,0.24)] text-center max-w-xl">
            <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-primary-blue mb-1.5">
              Water Zone Visual Archive
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-slate-900 tracking-tight leading-[1.15]">
              Purity In Every Space{" "}
              <span className="block text-primary-blue">
                Gallery Made For You
              </span>
            </h1>
          </div>
        </div>
      </section>

      {/* Overlapping 4-Column Framed Grid (Image + Image Name Only) */}
      <section className="relative w-full bg-[#eef4ff] pb-16 sm:pb-24">
        {/* Bottom-Right Deep Navy Accent Block matching reference UI composition */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute right-0 bottom-0 w-[26%] lg:w-[22%] h-[58%] bg-[#041436]"
        />

        <div className="relative z-20 max-w-[1320px] mx-auto px-4 md:px-6 lg:px-10 -mt-16 sm:-mt-24 lg:-mt-28">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group bg-white p-3.5 sm:p-4 border border-slate-200/70 shadow-[0_14px_34px_rgba(2,49,141,0.10)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(2,49,141,0.18)] transition-all duration-300 text-left cursor-pointer flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      item.isLocal
                        ? "object-contain bg-white p-2"
                        : "object-cover"
                    }`}
                  />
                </div>

                <div className="pt-3.5 pb-1 px-0.5">
                  <h2 className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight leading-snug line-clamp-2">
                    {item.title}
                  </h2>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Lightbox Preview (Image & Image Name Only) */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white p-4 sm:p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className={`w-full h-full ${
                  selectedItem.isLocal
                    ? "object-contain bg-white p-4"
                    : "object-cover"
                }`}
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {selectedItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="wz-btn-outline px-5 py-2 text-xs self-end sm:self-auto"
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
