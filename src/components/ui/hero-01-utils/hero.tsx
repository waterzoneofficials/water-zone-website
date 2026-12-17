"use client";

import Link from "next/link";
import React from "react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const HERO_ANIMATION_STYLES = `
@keyframes wz-hero2-fade-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes wz-hero2-clip {
  from {
    clip-path: polygon(100% 0, 100% 0, 100% 100%, 100% 100%);
  }
  to {
    clip-path: polygon(25% 0, 100% 0, 100% 100%, 0% 100%);
  }
}

.wz-hero2-item {
  opacity: 0;
  animation: wz-hero2-fade-up 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.wz-hero2-d1 { animation-delay: 0.15s; }
.wz-hero2-d2 { animation-delay: 0.28s; }
.wz-hero2-d3 { animation-delay: 0.38s; }
.wz-hero2-d4 { animation-delay: 0.48s; }
.wz-hero2-d5 { animation-delay: 0.58s; }
.wz-hero2-d6 { animation-delay: 0.68s; }

.wz-hero2-media {
  clip-path: polygon(25% 0, 100% 0, 100% 100%, 0% 100%);
  animation: wz-hero2-clip 1.1s cubic-bezier(0, 0.55, 0.45, 1) both;
}

@media (prefers-reduced-motion: reduce) {
  .wz-hero2-item {
    opacity: 1;
    animation: none;
  }
  .wz-hero2-media {
    animation: none;
  }
}
`;

// Icon component for contact details
const InfoIcon = ({ type }: { type: "website" | "phone" | "address" }) => {
  const icons = {
    website: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-[#02318d]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="2" x2="22" y1="12" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    phone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-[#02318d]"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    address: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 text-[#02318d]"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  };
  return <div className="mr-2 flex-shrink-0">{icons[type]}</div>;
};

export interface HeroSectionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  slogan?: string;
  title: React.ReactNode;
  subtitle: string;
  callToAction: {
    text: string;
    href: string;
  };
  secondaryAction?: {
    text: string;
    href: string;
  };
  backgroundImage: string;
  contactInfo: {
    website: string;
    phone: string;
    address: string;
  };
}

const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  (
    {
      className,
      slogan,
      title,
      subtitle,
      callToAction,
      secondaryAction,
      backgroundImage,
      contactInfo,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        aria-label="Water Zone Hero Banner"
        className={cn(
          "relative flex w-full flex-col overflow-hidden bg-background text-foreground md:min-h-[560px] md:flex-row lg:min-h-[620px]",
          className
        )}
        {...props}
      >
        <style>{HERO_ANIMATION_STYLES}</style>

        {/* Left Side: Content */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between px-4 py-10 md:w-1/2 md:px-10 md:py-12 lg:w-3/5 lg:px-16 lg:py-14">
          {/* Top Section: Logo & Main Content */}
          <div>
            <header className="wz-hero2-item wz-hero2-d1 mb-6">
              {slogan && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#02318d]/15 bg-[#eef4ff] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#02318d]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e59855]" aria-hidden="true" />
                  {slogan}
                </span>
              )}
            </header>

            <div>
              <h1 className="wz-hero2-item wz-hero2-d2 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-[3.25rem]">
                {title}
              </h1>

              <div className="wz-hero2-item wz-hero2-d3 my-6 h-1 w-20 rounded-full bg-[#e59855]" />

              <p className="wz-hero2-item wz-hero2-d4 mb-8 max-w-xl text-base leading-relaxed text-muted-foreground">
                {subtitle}
              </p>

              <div className="wz-hero2-item wz-hero2-d5 flex flex-wrap items-center gap-5">
                <Link
                  href={callToAction.href}
                  className="wz-btn-primary px-6 py-3 text-sm tracking-wider"
                >
                  <span>{callToAction.text}</span>
                  <span
                    className="material-symbols-outlined wz-ic-16"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>

                {secondaryAction && (
                  <Link
                    href={secondaryAction.href}
                    className="wz-btn-outline px-6 py-3 text-sm tracking-wider"
                  >
                    <span
                      className="material-symbols-outlined wz-ic-16"
                      aria-hidden="true"
                    >
                      water_drop
                    </span>
                    <span>{secondaryAction.text}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Section: Contact Info */}
          <div className="wz-hero2-item wz-hero2-d6 mt-12 w-full border-t border-border/70 pt-6">
            <div className="grid grid-cols-1 gap-4 text-xs font-medium text-muted-foreground sm:grid-cols-3 sm:gap-6">
              <div className="flex items-center">
                <InfoIcon type="website" />
                <span>{contactInfo.website}</span>
              </div>
              <a
                href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`}
                className="flex items-center transition-colors hover:text-[#02318d]"
              >
                <InfoIcon type="phone" />
                <span>{contactInfo.phone}</span>
              </a>
              <div className="flex items-center">
                <InfoIcon type="address" />
                <span>{contactInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Image with Diagonal Clip Path Animation */}
        <div
          aria-hidden="true"
          className="wz-hero2-media min-h-[320px] w-full bg-cover bg-top md:min-h-full md:w-1/2 lg:w-2/5"
          style={{
            backgroundImage: `url(${backgroundImage})`,
          }}
        />
      </section>
    );
  }
);

HeroSection.displayName = "HeroSection";

export { HeroSection };

export default function HeroSectionDemo() {
  return (
    <div className="w-full">
      <HeroSection
        slogan=""
        title={
          <>
            Smarter Water Conditioning <br />
            <span className="text-[#02318d]">Pure Living Every Day</span>
          </>
        }
        subtitle="Founded in Coimbatore, Water Zone delivers Reverse Osmosis (RO) Water Purification and electromagnetic Water Imploder conditioning—helping households, farms, and businesses enjoy clean, balanced water every day."
        callToAction={{
          text: "EXPLORE OUR STORY",
          href: "/about-us",
        }}
        secondaryAction={{
          text: "GET A FREE WATER TEST",
          href: "/contact-us#schedule",
        }}
        backgroundImage="https://www.iiroswaterimploder.com/assets/images/about/wepik.png"
        contactInfo={{
          website: "www.waterzone.in",
          phone: "+91 98430 17435",
          address: "Tatabad, Coimbatore - 641012",
        }}
      />
    </div>
  );
}


