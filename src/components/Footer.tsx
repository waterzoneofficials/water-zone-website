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

  // Hide footer completely on Dealer pages (login & panel board)
  if (pathname?.startsWith("/dealer")) {
    return null;
  }

  return (
    <footer className="w-full bg-[#f4f8ff] text-slate-900">
      {/* Interactive Pushpin Tear Poster Footer in Water Zone Brand Colors */}
      <PushpinTearFooter
        brand="water zone."
        name="Water Zone • Water Treatment Solutions"
        logoHref="/"
        logo={
          <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white shadow-xs">
            <img
              alt="Water Zone Logo"
              src="/water-zone.png"
              className="h-5 sm:h-6 w-auto object-contain"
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
          { icon: "doc", label: "contact", href: "/contact-us" },
        ]}
        chat={{ label: "book test", href: "/contact-us#schedule" }}
        copyright="© 2021 Water Zone. All Rights Reserved."
        credit="Residential, Commercial & Industrial RO"
        handle={{ label: "Tatabad - 641012", href: "/contact-us" }}
      />

      {/* Seamless Continuation Strip on #f4f8ff Paper Surface: Office HQ & Service Areas Directory */}
      <div className="w-full bg-[#f4f8ff] border-t border-blue-200/70 py-8">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 space-y-6">
          {/* Office HQ & Quick Book Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-blue-200/60">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-widest text-primary-blue block">
                OFFICE (Head Quarters)
              </span>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                NO:12, Thirumugam Nilayam, West Power House Road, Near Post
                Office, Tatabad, Coimbatore - 641012.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:+917867891999"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-blue-200/80 text-primary-blue text-xs font-semibold hover:bg-blue-50 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">
                  call
                </span>
                <span>+91 7867891999</span>
              </a>
              <Link
                href="/contact-us#schedule"
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg bg-primary-blue hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
              >
                Book Water Test
              </Link>
            </div>
          </div>

          {/* RO Water Purifiers in: Service Areas */}
          <div>
            <span className="text-[11px] text-primary-blue uppercase tracking-widest font-bold block mb-3">
              RO Water Purifiers in:
            </span>
            <div className="flex flex-wrap gap-x-2.5 gap-y-2">
              {SERVICE_AREAS.map((area, i) => (
                <span key={area.slug} className="inline-flex items-center gap-2.5">
                  <Link
                    href={`/ro-water-purifier/${area.slug}`}
                    className="text-xs text-slate-600 hover:text-primary-blue font-medium transition-colors"
                  >
                    {area.name}
                  </Link>
                  {i < SERVICE_AREAS.length - 1 && (
                    <span className="text-slate-300 text-xs">|</span>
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
