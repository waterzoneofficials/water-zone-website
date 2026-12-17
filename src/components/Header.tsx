"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import FreeWaterTestModal, {
  type WaterTestModalMode,
} from "@/components/FreeWaterTestModal";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Products", href: "/our-products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact-us" },
];

const ANNOUNCEMENTS = [
  "Free Water Quality Assessment — Call +91 98430 17435 / +91 7867891999",
  "IIROS Stainless Steel Water Imploder Technology",
  "Domestic, Commercial & Industrial RO Systems",
  "Dealer & Franchise Support — info@waterzone.in",
  "Serving 10,000+ Homes, Farms & Industries Across India",
];

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<WaterTestModalMode>("initial");

  const isPortalRoute =
    pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleOpenFreeTest = () => {
      setMobileMenuOpen(false);
      setModalMode("reach-out");
      setModalOpen(true);
    };
    window.addEventListener("wz:open-free-test", handleOpenFreeTest);
    return () =>
      window.removeEventListener("wz:open-free-test", handleOpenFreeTest);
  }, []);

  useEffect(() => {
    if (isPortalRoute) return;
    let alreadyDone = false;
    try {
      alreadyDone =
        window.sessionStorage.getItem("wz_initial_lead_done") === "true";
    } catch {
      alreadyDone = false;
    }

    if (!alreadyDone) {
      const timer = window.setTimeout(() => {
        setModalMode("initial");
        setModalOpen(true);
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [isPortalRoute]);

  function openReachOutModal() {
    setMobileMenuOpen(false);
    setModalMode("reach-out");
    setModalOpen(true);
  }

  function closeModal() {
    if (modalMode === "initial") {
      try {
        window.sessionStorage.setItem("wz_initial_lead_done", "true");
      } catch {
        // ignore
      }
    }
    setModalOpen(false);
  }

  // Hide header completely on Dealer & Franchise pages (login & panel board)
  if (isPortalRoute) {
    return null;
  }

  return (
    <>
      <header
        className={`wz-site-header ${isScrolled ? "wz-site-header-scrolled" : ""
          }`}
      >
        {/* 1. Top Brand Marquee Ticker Strip (Above Navbar, Matching Reference Style) */}
        <div className="wz-hdr-marquee" aria-label="Water Zone Announcements">
          <div className="wz-hdr-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div key={dupIdx} className="wz-hdr-marquee-group">
                {ANNOUNCEMENTS.map((msg) => (
                  <span key={`${dupIdx}-${msg}`} className="wz-hdr-marquee-item">
                    <span className="wz-hdr-marquee-dot" aria-hidden="true" />
                    <span>{msg}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Clean Storefront White Navbar */}
        <div className="wz-header-upper">
          <div className="wz-header-upper-inner">
            {/* Left App Logo */}
            <Link href="/" className="wz-nav-logo-link">
              <img
                alt="Water Zone Logo"
                className="wz-nav-logo-img"
                src="/water-zone.png"
              />
            </Link>

            {/* Center Navigation Links */}
            <nav aria-label="Main navigation" className="wz-main-menu">
              <ul className="wz-nav-desktop-list">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href} className="wz-nav-list-item">
                      {isActive ? (
                        <span
                          aria-current="page"
                          className="wz-nav-link-active"
                        >
                          {item.label}
                        </span>
                      ) : (
                        <Link href={item.href} className="wz-nav-link">
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Action Pill Buttons + Mobile Hamburger */}
            <div className="wz-nav-outer">
              <div className="wz-hdr-actions">
                <button
                  type="button"
                  onClick={openReachOutModal}
                  className="wz-hdr-pill-solid"
                >
                  <span className="material-symbols-outlined wz-ic-15">
                    water_drop
                  </span>
                  <span>Get a Free Water Test</span>
                </button>

                <Link href="/dealer" className="wz-hdr-pill-outline">
                  <span className="material-symbols-outlined wz-ic-15">
                    storefront
                  </span>
                  <span>Dealers</span>
                </Link>

                <Link
                  href="/franchise/login"
                  className="wz-hdr-pill-outline wz-hdr-pill-accent-outline"
                >
                  <span className="material-symbols-outlined wz-ic-15">
                    apartment
                  </span>
                  <span>Franchise</span>
                </Link>
              </div>

              {/* Compact Mobile/Tablet Primary Action (< 1024px) */}
              <button
                type="button"
                onClick={openReachOutModal}
                className="wz-mobile-quick-cta"
              >
                <span className="material-symbols-outlined wz-ic-15" aria-hidden="true">
                  water_drop
                </span>
                <span>Free Test</span>
              </button>

              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="wz-mobile-menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="wz-mobile-toggle"
              >
                <span
                  className={`wz-hamburger-line ${mobileMenuOpen ? "wz-hamburger-top-open" : ""
                    }`}
                />
                <span
                  className={`wz-hamburger-line ${mobileMenuOpen ? "wz-hamburger-mid-open" : ""
                    }`}
                />
                <span
                  className={`wz-hamburger-line ${mobileMenuOpen ? "wz-hamburger-bot-open" : ""
                    }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="wz-mobile-menu" className="wz-mobile-drawer">
            <nav aria-label="Mobile navigation" className="wz-mobile-nav">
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
                      isActive ? "wz-mobile-link-active" : "wz-mobile-link"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="wz-mobile-cta-group">
                <button
                  type="button"
                  onClick={openReachOutModal}
                  className="wz-btn-primary wz-mobile-btn-primary"
                >
                  <span className="material-symbols-outlined wz-ic-18">
                    water_drop
                  </span>
                  <span>Get a Free Water Test</span>
                </button>

                <Link
                  href="/dealer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="wz-btn-outline wz-mobile-btn-outline"
                >
                  <span className="material-symbols-outlined wz-ic-16 wz-ic-primary">
                    storefront
                  </span>
                  <span>Dealer Portal Login</span>
                </Link>

                <Link
                  href="/franchise/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="wz-btn-outline wz-mobile-btn-outline"
                >
                  <span className="material-symbols-outlined wz-ic-16 wz-ic-primary">
                    apartment
                  </span>
                  <span>Franchise Portal Login</span>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <FreeWaterTestModal
        isOpen={modalOpen}
        mode={modalMode}
        onClose={closeModal}
      />
    </>
  );
}


