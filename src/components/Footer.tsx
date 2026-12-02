"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SERVICE_AREAS } from "@/data/serviceAreas";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Products", href: "/our-products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Footer() {
  const pathname = usePathname();

  // Hide footer completely on Dealer pages (login & panel board)
  if (pathname?.startsWith("/dealer")) {
    return null;
  }

  return (
    <footer className="w-full bg-[#0F0F0F]">
      {/* Blue accent top bar */}
      <div className="w-full h-1 bg-primary-blue" />

      <div className="max-w-[1440px] mx-auto px-4 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">

          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <div className="h-10 px-2.5 bg-white rounded-lg flex items-center justify-center">
                <img
                  alt="Water Zone Logo"
                  className="h-7 w-auto object-contain"
                  src="/water-zone.png"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[20px] font-bold text-white tracking-tight">Water Zone</span>
                <span className="text-[9px] font-bold text-[#60A5FA] tracking-[0.18em] uppercase">Water Treatment Solutions</span>
              </div>
            </Link>

            <p className="text-[13px] text-neutral-400 leading-relaxed max-w-xs">
              Water Zone is the global leader in helping home and industrial customers protect and
              improve the world&apos;s most fundamental natural resource — water.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                aria-label="Water Zone on YouTube"
                href="https://www.youtube.com"
                rel="noopener noreferrer"
                target="_blank"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary-blue hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                aria-label="Water Zone on Instagram"
                href="https://www.instagram.com"
                rel="noopener noreferrer"
                target="_blank"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary-blue hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                </svg>
              </a>
              <a
                aria-label="Water Zone on Facebook"
                href="https://www.facebook.com"
                rel="noopener noreferrer"
                target="_blank"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary-blue hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-[14px] font-bold text-white uppercase tracking-widest mb-1 border-b border-white/10 pb-2">
              Explore
            </h4>
            {EXPLORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] text-neutral-400 hover:text-[#60A5FA] transition-colors flex items-center gap-1.5"
              >
                <span className="text-primary-blue text-xs">›</span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Head Quarters */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[14px] font-bold text-white uppercase tracking-widest mb-1 border-b border-white/10 pb-2">
              OFFICE (Head Quarters)
            </h4>
            <p className="text-[13px] text-neutral-400 leading-relaxed">
              NO:12, Thirumugam Nilayam,<br />
              West Power House Road, Near Post Office,<br />
              Tatabad, Coimbatore- 641012.
            </p>
            <div className="pt-1">
              <span className="text-[11px] text-neutral-500 uppercase tracking-wider block mb-1">E-Mail</span>
              <a href="mailto:info@waterzone.in" className="text-[13px] text-[#60A5FA] hover:text-white transition-colors">
                info@waterzone.in
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-[14px] font-bold text-white uppercase tracking-widest mb-1 border-b border-white/10 pb-2">
              Direct Contact
            </h4>
            <div>
              <span className="text-[11px] text-neutral-500 uppercase tracking-wider block mb-1">Phone</span>
              <div className="flex flex-col gap-1">
                <a href="tel:+919843017435" className="text-[13px] text-neutral-300 hover:text-white transition-colors">
                  +91 98430 17435
                </a>
                <a href="tel:+919894188975" className="text-[13px] text-neutral-300 hover:text-white transition-colors">
                  +91 98941 88975
                </a>
              </div>
            </div>
            <div className="pt-1">
              <span className="text-[11px] text-neutral-500 uppercase tracking-wider block mb-1">Customer Care</span>
              <a href="tel:+917867891999" className="text-[18px] text-[#60A5FA] hover:text-white transition-colors font-bold">
                +91 7867891999
              </a>
            </div>
            <Link
              href="/contact-us#schedule"
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 bg-primary-blue text-white text-[13px] font-semibold rounded-lg hover:bg-blue-500 transition-colors"
            >
              Book Water Test
            </Link>
          </div>
        </div>

        {/* Service Areas */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <span className="text-[11px] text-neutral-500 uppercase tracking-widest font-bold block mb-3">
            RO Water Purifiers in:
          </span>
          <div className="flex flex-wrap gap-x-2 gap-y-1.5">
            {SERVICE_AREAS.map((area, i) => (
              <span key={area.slug} className="inline-flex items-center gap-2">
                <Link
                  href={`/ro-water-purifier/${area.slug}`}
                  className="text-[12px] text-neutral-400 hover:text-[#60A5FA] transition-colors"
                >
                  {area.name}
                </Link>
                {i < SERVICE_AREAS.length - 1 && (
                  <span className="text-neutral-700 text-xs">|</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-neutral-500">
            © 2021 Water Zone. All Rights Reserved.
          </p>
          <p className="text-[12px] text-neutral-600">
            Residential, Commercial &amp; Industrial RO Solutions — Coimbatore
          </p>
        </div>
      </div>
    </footer>
  );
}
