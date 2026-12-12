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
      <section className="wz-gal-banner">
        <img
          src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1600&auto=format&fit=crop"
          alt="Water Zone visual gallery banner"
          className="wz-gal-banner-img"
        />
        <div className="wz-gal-banner-scrim" />

        <div className="wz-gal-banner-inner">
          <div className="wz-gal-overlay-card">
            <span className="wz-gal-kicker">Water Zone Visual Archive</span>
            <h1 className="wz-gal-h1">
              Purity In Every Space{" "}
              <span className="wz-gal-h1-accent">Gallery Made For You</span>
            </h1>
          </div>
        </div>
      </section>

      {/* Overlapping 4-Column Framed Grid (Image + Image Name Only) */}
      <section className="wz-gal-grid-sec">
        {/* Bottom-Right Deep Navy Accent Block matching reference UI composition */}
        <div aria-hidden="true" className="wz-gal-navy-accent" />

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
