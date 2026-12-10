"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Products", href: "/our-products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide header completely on Dealer pages (login & panel board)
  if (pathname?.startsWith("/dealer")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Utility Bar */}
      <div className="w-full bg-gradient-to-r from-[#040d1f] via-[#071836] to-[#040d1f] text-slate-300 border-b border-blue-400/15 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 h-10 sm:h-11 flex items-center justify-between gap-2 text-[11px] sm:text-[11.5px] font-medium">
          {/* Left: Premium Website & Dealers Switcher + Location/Email */}
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md shadow-inner shrink-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#02318d] to-[#1d4ed8] text-white text-[11px] font-semibold shadow-[0_2px_10px_rgba(2,49,141,0.5)] transition-all"
              >
                <span className="material-symbols-outlined text-[13px]! leading-none text-blue-100">
                  language
                </span>
                <span>Website</span>
              </Link>
              <Link
                href="/dealer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-blue-100/90 hover:text-white hover:bg-white/10 text-[11px] font-semibold transition-all"
              >
                <span className="material-symbols-outlined text-[13px]! leading-none text-[#60A5FA]">
                  storefront
                </span>
                <span>Dealers</span>
              </Link>
            </div>

            <span className="hidden sm:inline-block h-3.5 w-px bg-white/15" />

            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300/90">
              <span className="material-symbols-outlined text-[14px]! leading-none text-[#60A5FA]">
                location_on
              </span>
              <span>Tatabad, Coimbatore - 641012</span>
            </span>

            <a
              href="mailto:info@waterzone.in"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-300/90 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]! leading-none text-[#60A5FA]">
                mail
              </span>
              <span>info@waterzone.in</span>
            </a>
          </div>

          {/* Right: Direct Line & 24/7 Customer Care */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:+919843017435"
              className="hidden lg:inline-flex items-center gap-1.5 text-slate-300/90 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]! leading-none text-[#60A5FA]">
                call
              </span>
              <span>+91 98430 17435</span>
            </a>

            <span className="hidden lg:inline-block h-3.5 w-px bg-white/15" />

            <a
              href="tel:+917867891999"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-semibold transition-all"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-blue-200 font-normal hidden sm:inline">
                24/7 Care:
              </span>
              <span>+91 7867891999</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${isScrolled
          ? "bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.12)]"
          : "bg-white/98 backdrop-blur-md border-slate-200/70 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]"
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
          >
            <img
              alt="Water Zone Logo"
              className="h-9 sm:h-10 lg:h-11 w-auto max-w-[160px] sm:max-w-[190px] lg:max-w-[220px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              src="/water-zone.png"
            />
          </Link>

          {/* Desktop Segmented Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 bg-slate-100/85 p-1.5 rounded-full border border-slate-200/70"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-4 py-1.5 rounded-full bg-primary-blue text-white text-[13px] font-semibold shadow-sm shadow-blue-600/25 transition-all"
                      : "px-4 py-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-white/90 text-[13px] font-medium transition-all"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact-us#schedule"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-tl-[18px] rounded-br-[18px] rounded-tr-[2px] rounded-bl-[2px] bg-gradient-to-r from-[#02318d] to-[#0b46b5] hover:from-[#022770] hover:to-[#02318d] text-white font-semibold shadow-[0_6px_18px_-4px_rgba(2,49,141,0.4)] hover:shadow-[0_10px_24px_-4px_rgba(2,49,141,0.5)] hover:-translate-y-0.5 transition-all duration-200 px-5 py-2.5 text-[13px]"
            >
              <span className="material-symbols-outlined text-[16px]! leading-none">
                water_drop
              </span>
              <span>Book Water Test</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 flex items-center justify-center hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full bg-white/98 backdrop-blur-xl border-b border-slate-200 shadow-xl px-4 py-4 max-h-[calc(100dvh-100px)] overflow-y-auto">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    isActive
                      ? "px-4 py-2.5 rounded-xl bg-primary-blue text-white text-[13.5px] font-semibold shadow-xs"
                      : "px-4 py-2.5 rounded-xl text-slate-700 hover:bg-slate-100 hover:text-slate-900 text-[13.5px] font-medium transition-colors"
                  }
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-2 mt-1 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href="/contact-us#schedule"
                onClick={() => setMobileMenuOpen(false)}
                className="wz-btn-primary w-full py-3 text-[13.5px]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  water_drop
                </span>
                <span>Book Water Test</span>
              </Link>

              <Link
                href="/dealer"
                onClick={() => setMobileMenuOpen(false)}
                className="wz-btn-outline w-full py-2.5 text-[13px]"
              >
                <span className="material-symbols-outlined text-[16px] text-primary-blue">
                  storefront
                </span>
                <span>Dealer Portal Login</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
