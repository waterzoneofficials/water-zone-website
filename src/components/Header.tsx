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
        className={`wz-site-header ${
          isScrolled ? "wz-site-header-scrolled" : ""
        }`}
      >
      {/* 1. Solid Brand Blue Header Top Bar (Theri Infotech header-top style) */}
      <div className="wz-header-top">
        <div className="wz-header-top-inner">
          <div className="wz-header-top-left">
            <a href="tel:+919843017435" className="wz-htop-item">
              <span className="material-symbols-outlined wz-ic-15">call</span>
              <span className="wz-htop-strong">+91 98430 17435</span>
            </a>

            <span className="wz-htop-sep" aria-hidden="true">|</span>

            <a href="tel:+917867891999" className="wz-htop-item">
              <span className="material-symbols-outlined wz-ic-15">
                support_agent
              </span>
              <span>
                Call:{" "}
                <strong className="wz-htop-strong">+91 7867891999</strong>
              </span>
            </a>

            <span className="wz-htop-sep wz-htop-hide-md" aria-hidden="true">
              |
            </span>
            <a
              href="mailto:info@waterzone.in"
              className="wz-htop-item wz-htop-hide-md"
            >
              <span className="material-symbols-outlined wz-ic-15">mail</span>
              <span>info@waterzone.in</span>
            </a>
          </div>

          <div className="wz-header-top-right">
            <div className="wz-portal-switcher">
              <Link href="/" className="wz-switcher-active">
                <img src="https://cdn-icons-png.flaticon.com/128/3178/3178285.png" alt="website" height={15} width={15} />
                <span>Website</span>
              </Link>
              <Link href="/dealer" className="wz-switcher-link">
                <img src="https://cdn-icons-png.flaticon.com/128/726/726498.png" alt="Dealers" height={15} width={15} />
                <span>Dealers</span>
              </Link>
              <Link href="/franchise/login" className="wz-switcher-link">
                <img src="https://cdn-icons-png.flaticon.com/128/2275/2275973.png" alt="Franchise" height={15} width={15} />
                <span>Franchise</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Silver-White Upper Navigation Bar (Theri Infotech header-upper style) */}
      <div className="wz-header-upper">
        <div className="wz-header-upper-inner">
          {/* Top-Left App Logo (No Outer Background Box) */}
          <Link href="/" className="wz-nav-logo-link">
            <img
              alt="Water Zone Logo"
              className="wz-nav-logo-img"
              src="/water-zone.png"
            />
          </Link>

          {/* Desktop Navigation & Right Action Button */}
          <div className="wz-nav-outer">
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

            <button
              type="button"
              onClick={openReachOutModal}
              className="wz-btn-primary wz-header-cta"
            >
              <span>Get a Free Water Test</span>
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
