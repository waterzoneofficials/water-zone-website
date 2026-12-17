"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import DitheredFooter, {
  type FooterColumn,
  type FooterSocial,
} from "@/components/ui/dithered-footer";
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

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: EXPLORE_LINKS.map((item) => ({
      ...item,
      icon: "chevron_right",
    })),
  },
  {
    title: "Direct Contact",
    links: [
      { label: "+91 98430 17435", href: "tel:+919843017435", icon: "call" },
      { label: "+91 98941 88975", href: "tel:+919894188975", icon: "call" },
      {
        label: "Care: +91 7867891999",
        href: "tel:+917867891999",
        icon: "support_agent",
      },
      { label: "info@waterzone.in", href: "mailto:info@waterzone.in", icon: "mail" },
      {
        label: "Tatabad HQ, Coimbatore",
        href: "/contact-us#map",
        icon: "location_on",
      },
    ],
  },
  {
    title: "Portals & Care",
    links: [
      { label: "Dealers", href: "/dealer", icon: "storefront" },
      { label: "Franchise", href: "/franchise/login", icon: "apartment" },
      { label: "Customer Portal", href: "/users", icon: "account_circle" },
      {
        label: "Book Water Test",
        href: "/contact-us#schedule",
        icon: "water_drop",
      },
    ],
  },
];

const FOOTER_SOCIALS: FooterSocial[] = [
  {
    label: "Water Zone on YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
  {
    label: "Water Zone on Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    ),
  },
  {
    label: "Water Zone on Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V5a21.5 21.5 0 0 0-2.34-.12c-2.31 0-3.9 1.41-3.9 4v2.12H7.7v3h2.66v8h3.14z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const pathname = usePathname();

  // Hide footer completely on Dealer & Franchise pages (login & panel board)
  if (pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise")) {
    return null;
  }

  return (
    <div className="wz-footer bg-white">
      {/* Office HQ & Service Areas Directory on White Surface */}
      <div className="wz-footer-strip bg-white">
        <div className="wz-footer-strip-inner">
          {/* Office HQ & Quick Book Row */}
          <div className="wz-footer-hq-row">
            <div className="wz-footer-hq-info">
              <span className="wz-footer-hq-eyebrow">
                OFFICE (Head Quarters)
              </span>
              <p className="wz-footer-hq-addr">
                NO:12, Thirumugam Nilayam, West Power House Road, Near Post
                Office, Tatabad, Coimbatore - 641012.
              </p>
            </div>

            <div className="wz-footer-hq-actions">
              <a
                href="tel:+917867891999"
                className="wz-btn-outline wz-footer-btn-call"
              >
                <span className="material-symbols-outlined wz-ic-15">call</span>
                <span>+91 7867891999</span>
              </a>
              <Link
                href="/contact-us#schedule"
                className="wz-btn-primary wz-footer-btn-book"
              >
                Book Water Test
              </Link>
            </div>
          </div>

          {/* RO Water Purifiers in: Service Areas */}
          <div>
            <span className="wz-footer-areas-label">
              RO Water Purifiers in:
            </span>
            <div className="wz-footer-areas-list">
              {SERVICE_AREAS.map((area, i) => (
                <span key={area.slug} className="wz-footer-area-item">
                  <Link
                    href={`/ro-water-purifier/${area.slug}`}
                    className="wz-footer-area-link"
                  >
                    {area.name}
                  </Link>
                  {i < SERVICE_AREAS.length - 1 && (
                    <span className="wz-footer-area-sep">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom White-Background Dithered Footer UI */}
      <DitheredFooter
        brand="water zone."
        logo={
          <span className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-xs ring-1 ring-slate-200">
            <img
              alt="Water Zone Logo"
              src="/water-zone.png"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </span>
        }
        brandHref="/"
        tagline="Water Zone – Your Partner in Pure Water & Smart Water Treatment Solutions."
        newsletterLabel="Water Purity Newsletter"
        newsletterPlaceholder="Enter mail address"
        columns={FOOTER_COLUMNS}
        socials={FOOTER_SOCIALS}
        legal={[{ label: "Contact", href: "/contact-us" }]}
        copyright="© 2021 Water Zone. All Rights Reserved."
        status={{ label: "Call: +91 7867891999", href: "tel:+917867891999" }}
        accent="#02318d"
      />
    </div>
  );
}
