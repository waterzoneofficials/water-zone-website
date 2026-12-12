"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PushpinTearFooter from "@/components/ui/pushpin-tear-footer";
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

  // Hide footer completely on Dealer & Franchise pages (login & panel board)
  if (pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise")) {
    return null;
  }

  return (
    <footer className="wz-footer">
      {/* Interactive Pushpin Tear Poster Footer in Water Zone Brand Colors */}
      <PushpinTearFooter
        brand="water zone."
        name="Water Zone – Your Partner in Pure Water & Smart Water Treatment Solutions."
        logoHref="/"
        logo={
          <span className="wz-footer-logo-badge">
            <img
              alt="Water Zone Logo"
              src="/water-zone.png"
              className="wz-footer-logo-img"
            />
          </span>
        }
        sheet="#02318d"
        paper="#f4f8ff"
        sheetInk="#ffffff"
        paperInk="#02318d"
        fontSans='"Space Grotesk", sans-serif'
        seed={7}
        email="info@waterzone.in"
        newsletter={{
          label: "water purity tips, TDS guides & AMC alerts",
          placeholder: "your@email.com",
        }}
        status={{
          label: "24/7 Customer Care: +91 7867891999",
          href: "tel:+917867891999",
        }}
        mark="TATABAD • COIMBATORE"
        timeZone="Asia/Kolkata"
        timeLabel="IST"
        socials={[
          {
            icon: "yt",
            label: "Water Zone on YouTube",
            href: "https://www.youtube.com",
          },
          {
            icon: "ig",
            label: "Water Zone on Instagram",
            href: "https://www.instagram.com",
          },
          {
            icon: "fb",
            label: "Water Zone on Facebook",
            href: "https://www.facebook.com",
          },
        ]}
        columns={[
          {
            title: "explore",
            links: EXPLORE_LINKS,
            cta: { label: "book test.", href: "/contact-us#schedule" },
          },
          {
            title: "direct contact",
            links: [
              { label: "+91 98430 17435", href: "tel:+919843017435" },
              { label: "+91 98941 88975", href: "tel:+919894188975" },
              { label: "Care: +91 7867891999", href: "tel:+917867891999" },
              { label: "info@waterzone.in", href: "mailto:info@waterzone.in" },
              { label: "Tatabad HQ, Coimbatore", href: "/contact-us#map" },
            ],
            cta: { label: "book now.", href: "/contact-us#schedule" },
          },
        ]}
        sideLinks={[
          { icon: "shield", label: "dealers", href: "/dealer" },
          { icon: "shield", label: "franchise", href: "/franchise/login" },
          { icon: "doc", label: "contact", href: "/contact-us" },
        ]}
        chat={{ label: "book test", href: "/contact-us#schedule" }}
        copyright="© 2021 Water Zone. All Rights Reserved."
        credit="Residential, Commercial & Industrial RO"
      />

      {/* Seamless Continuation Strip on #f4f8ff Paper Surface: Office HQ & Service Areas Directory */}
      <div className="wz-footer-strip">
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
    </footer>
  );
}
