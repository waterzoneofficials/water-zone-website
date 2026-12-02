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
      <div className="w-full bg-[#061124] text-slate-300 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 h-9 flex items-center justify-between gap-2 text-[11px] sm:text-[11.5px] font-medium">
          {/* Left: Portal Switches & Location/Email */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
              >
                <span className="material-symbols-outlined text-[14px] text-[#60A5FA]">
                  language
                </span>
                <span>Website</span>
              </Link>
              <span className="text-white/20">|</span>
              <Link
                href="/dealer"
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-blue/20 hover:bg-primary-blue text-blue-200 hover:text-white border border-primary-blue/40 font-semibold transition-all"
              >
                <span className="material-symbols-outlined text-[13px]">
                  storefront
                </span>
                <span>Dealers</span>
              </Link>
            </div>

            <span className="hidden sm:inline-block text-white/20">|</span>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
              <span className="material-symbols-outlined text-[14px] text-[#60A5FA]">
                location_on
              </span>
              <span>Tatabad, Coimbatore - 641012</span>
            </span>

            <a
              href="mailto:info@waterzone.in"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-[#60A5FA]">
                mail
              </span>
              <span>info@waterzone.in</span>
            </a>
          </div>

          {/* Right: Direct Line & 24/7 Customer Care */}
          <div className="flex items-center gap-3.5">
            <a
              href="tel:+919843017435"
              className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-[#60A5FA]">
                call
              </span>
              <span>+91 98430 17435</span>
            </a>

            <span className="hidden lg:inline-block text-white/20">|</span>

            <a
              href="tel:+917867891999"
              className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-blue-200 transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-slate-300 font-normal hidden sm:inline">
                Customer Care:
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
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-[13px] font-semibold shadow-md shadow-primary-blue/20 hover:shadow-lg hover:shadow-primary-blue/30 hover:-translate-y-0.5 transition-all"
            >
              <span className="material-symbols-outlined text-[17px]">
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
                className="w-full py-3 rounded-xl bg-primary-blue hover:bg-blue-700 text-white text-center text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">
                  water_drop
                </span>
                <span>Book Water Test</span>
              </Link>

              <Link
                href="/dealer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-center text-[13px] font-semibold flex items-center justify-center gap-1.5"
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


