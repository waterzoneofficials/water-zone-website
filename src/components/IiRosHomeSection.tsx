"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IIROS_PRODUCTS, IIROS_ZERO_FEATURES } from "@/data/iirosImploderData";

const WHY_CHOOSE_WATER_ZONE = [
  {
    icon: "inventory_2",
    tag: "Full Range",
    title: "Comprehensive Portfolio",
    desc: "Comprehensive range of water purification and treatment solutions.",
    image: "/hero.jpeg",
    alt: "Comprehensive range of water purification and treatment solutions",
    accent: "orange" as const,
    href: "/our-products",
    ctaLabel: "View Product Range",
  },
  {
    icon: "domain",
    tag: "All Sectors",
    title: "Multi-Sector Reach",
    desc: "Solutions for residential, commercial and industrial applications.",
    image: "/water-purifier-plant.jpg",
    alt: "Solutions for residential, commercial and industrial applications",
    accent: "blue" as const,
    href: "/our-products",
    ctaLabel: "Explore Solutions",
  },
  {
    icon: "tune",
    tag: "Customised",
    title: "Tailored Engineering",
    desc: "Customised systems based on water quality and customer requirements.",
    image: "/iiros-super-hybrid-imploder.jpg",
    alt: "Customised systems based on water quality and customer requirements",
    accent: "orange" as const,
    href: "/contact-us#schedule",
    ctaLabel: "Book Water Assessment",
  },
  {
    icon: "verified",
    tag: "Reliable",
    title: "Dependable Performance",
    desc: "Focus on product quality and reliable performance.",
    image: "/iiros-hybrid-imploder.jpg",
    alt: "Focus on product quality and reliable performance",
    accent: "blue" as const,
    href: "/about-us",
    ctaLabel: "Our Quality Standard",
  },
  {
    icon: "engineering",
    tag: "Expert Setup",
    title: "Turnkey Installation",
    desc: "Professional installation and technical support.",
    image: "/plant.jpeg",
    alt: "Professional installation and technical support",
    accent: "orange" as const,
    href: "/contact-us",
    ctaLabel: "Consult Engineer",
  },
  {
    icon: "support_agent",
    tag: "24/7 Care",
    title: "Dedicated Care",
    desc: "Dedicated after-sales service and customer assistance.",
    image: "/support.jpeg",
    alt: "Dedicated after-sales service and customer assistance",
    accent: "blue" as const,
    href: "/contact-us",
    ctaLabel: "Request Service Support",
  },
];

const hybridProd = IIROS_PRODUCTS[0];
const superHybridProd = IIROS_PRODUCTS[1];

const IMPLODER_DECK = [
  {
    id: hybridProd.id,
    step: "01",
    tabTitle: "01 Hybrid Imploder",
    badge: hybridProd.badge,
    title: hybridProd.name,
    description: hybridProd.tagline,
    bullets: hybridProd.benefits.slice(0, 2),
    image: hybridProd.image,
    alt: hybridProd.alt,
    href: `/our-products#${hybridProd.id}`,
    ctaLabel: "View Technical Specs",
    tabBg: "bg-[#02318d]",
    statTopLabel: "Flow Capacity",
    statTopValue: hybridProd.capacityLabel,
    statRightLabel: "Hardness Tolerance",
    statRightValue: hybridProd.tdsLabel,
    statDarkChip: "Zero Salt & Waste",
    statBottomLabel: "Line Architecture",
    statBottomValue: "Single Phase • Copper Coil",
    cardTag: "10-Yr Warranty",
  },
  {
    id: superHybridProd.id,
    step: "02",
    tabTitle: "02 Super Hybrid",
    badge: superHybridProd.badge,
    title: superHybridProd.name,
    description: superHybridProd.tagline,
    bullets: superHybridProd.benefits.slice(0, 2),
    image: superHybridProd.image,
    alt: superHybridProd.alt,
    href: `/our-products#${superHybridProd.id}`,
    ctaLabel: "View Technical Specs",
    tabBg: "bg-[#2554b8]",
    statTopLabel: "High Volume",
    statTopValue: superHybridProd.capacityLabel,
    statRightLabel: "Severe Hardness",
    statRightValue: superHybridProd.tdsLabel,
    statDarkChip: "Multi-Core Nano",
    statBottomLabel: "Industrial Duty",
    statBottomValue: "440V • Zero Pressure Drop",
    cardTag: "Up to 30 Yrs",
  },
  {
    id: "four-zero-tech",
    step: "03",
    tabTitle: "03 4-Zero Tech",
    badge: "Non-Contact Conditioning",
    title: "Zero Waste, Salt, Filters or Servicing",
    description:
      "Powered by variable frequency electromagnetic oscillation and rare-earth magnets mounted externally—conditioning hard water without consumables or brine discharge.",
    bullets: [
      IIROS_ZERO_FEATURES[0].desc,
      IIROS_ZERO_FEATURES[1].desc,
    ],
    image: "/plant.jpeg",
    alt: "Non-contact pipeline water imploder installation",
    href: "/about-us",
    ctaLabel: "Explore Technology",
    tabBg: "bg-[#e59855]",
    statTopLabel: "Water Loss",
    statTopValue: "0% Wastage",
    statRightLabel: "Chemicals & Salt",
    statRightValue: "100% Free",
    statDarkChip: "Non-Invasive Fit",
    statBottomLabel: "Essential Minerals",
    statBottomValue: "Retains Ca & Mg Ions",
    cardTag: "Zero Filter Swaps",
  },
  {
    id: "multi-sector-applications",
    step: "04",
    tabTitle: "04 Sector Reach",
    badge: "Homes, Farms & Plants",
    title: "Built for Homes, Farms & Industry",
    description:
      "From protecting household plumbing and RO membranes to boosting agricultural drip irrigation efficiency and safeguarding industrial boilers and cooling towers.",
    bullets: [
      "Protects drip emitters, poultry pipelines, and agricultural soil balance",
      "Reduces scale fouling on heat exchangers, boilers, and cooling towers",
    ],
    image: "/water-purifier-plant.jpg",
    alt: "Multi-sector water treatment application engineering",
    href: "/contact-us#schedule",
    ctaLabel: "Book Free Water Test",
    tabBg: "bg-[#d97724]",
    statTopLabel: "Farm Water Saved",
    statTopValue: "Up to 15%+",
    statRightLabel: "Design Lifespan",
    statRightValue: "Up to 30 Years",
    statDarkChip: "Coimbatore Support",
    statBottomLabel: "Coverage Sectors",
    statBottomValue: "Homes • Agri • Industry",
    cardTag: "ISO-Grade Care",
  },
];

const DECK_ANIM_CSS = `
@keyframes wz-deck-enter {
  from {
    opacity: 0;
    transform: translate3d(18px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes wz-chip-rise {
  from {
    opacity: 0;
    transform: translate3d(0, 10px, 0) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

.wz-deck-body-anim {
  animation: wz-deck-enter 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  will-change: transform, opacity;
}

.wz-deck-chip-1 {
  animation: wz-chip-rise 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.06s both;
}

.wz-deck-chip-2 {
  animation: wz-chip-rise 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both;
}

.wz-deck-chip-3 {
  animation: wz-chip-rise 0.42s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
}

@media (prefers-reduced-motion: reduce) {
  .wz-deck-body-anim,
  .wz-deck-chip-1,
  .wz-deck-chip-2,
  .wz-deck-chip-3 {
    animation: none;
  }
}
`;

export default function IiRosHomeSection() {
  const deckTrackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = deckTrackRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % IMPLODER_DECK.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isVisible, isPaused]);

  const handleTabSelect = (idx: number) => {
    setActiveIndex(idx);
  };

  const activeCard = IMPLODER_DECK[activeIndex];

  return (
    <section
      id="iiros-water-imploder"
      className="wz-iiros-sec wz-iiros-home-wrap"
    >
      <style>{DECK_ANIM_CSS}</style>
      <div className="wz-container">
        {/* 1. IIROS Product Lineup — GPU-Animated Stacked Tabbed Card Deck */}
        <div
          ref={deckTrackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`relative mb-12 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:mb-16 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-4 sm:mb-6">
              <div>
                <span className="wz-eyebrow">IIROS Water Imploder Series</span>
                <h3 className="wz-iiros-h3">
                  Hybrid &amp; Super Hybrid Water Imploders
                </h3>
              </div>

              <div className="hidden items-center gap-3 text-xs font-bold tracking-[0.12em] text-slate-500 lg:flex">
                <div className="flex items-center gap-1.5">
                  {IMPLODER_DECK.map((d, i) => (
                    <button
                      key={d.id}
                      type="button"
                      aria-label={`Jump to ${d.tabTitle}`}
                      onClick={() => handleTabSelect(i)}
                      className={`h-1.5 cursor-pointer transition-all duration-300 ${
                        i === activeIndex
                          ? "w-7 bg-[#02318d]"
                          : "w-2 bg-slate-300 hover:bg-[#e59855]"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#02318d]">{activeCard.step}</span>
                <span>/</span>
                <span>0{IMPLODER_DECK.length}</span>
              </div>
            </div>

            {/* Mobile / Tablet Selector + Card View (< lg) */}
            <div className="rounded-3xl bg-[#eef4ff] p-4 sm:p-6 lg:hidden">
              <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {IMPLODER_DECK.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`px-3 py-2.5 text-left text-[11px] font-bold tracking-[0.04em] transition-colors ${
                        isCurrent
                          ? "bg-[#02318d] text-white"
                          : "bg-white text-[#0f172a] hover:bg-[#fcf3ea]"
                      }`}
                    >
                      {item.tabTitle}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-hidden rounded-2xl bg-white p-5 shadow-[0_18px_44px_-16px_rgba(2,49,141,0.16)] sm:p-7">
                <div className="relative mb-6 overflow-hidden rounded-2xl bg-[#f4f8ff] p-3">
                  <img
                    src={activeCard.image}
                    alt={activeCard.alt}
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#02318d] px-3 py-2 text-white">
                      <span className="block text-[10px] opacity-80">
                        {activeCard.statTopLabel}
                      </span>
                      <span className="text-xs font-extrabold">
                        {activeCard.statTopValue}
                      </span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[#0f172a]">
                      <span className="block text-[10px] text-slate-500">
                        {activeCard.statRightLabel}
                      </span>
                      <span className="text-xs font-extrabold text-[#02318d]">
                        {activeCard.statRightValue}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#d97724]">
                  {activeCard.badge}
                </span>
                <h4 className="mt-1.5 text-xl font-extrabold text-[#0f172a]">
                  {activeCard.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {activeCard.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {activeCard.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <span className="material-symbols-outlined wz-ic-16 mt-0.5 text-[#02318d]">
                        check_circle
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href={activeCard.href}
                    className="wz-btn-primary px-5 py-2.5 text-xs uppercase tracking-[0.08em]"
                  >
                    <span>{activeCard.ctaLabel}</span>
                    <span className="material-symbols-outlined wz-ic-15">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Desktop Scroll-Animated Horizontal Stacked Folder Deck (lg+) */}
            <div className="hidden rounded-[28px] bg-[#eef4ff] p-5 shadow-[0_24px_60px_-24px_rgba(2,49,141,0.18)] lg:block xl:p-7">
              <div className="flex min-h-[450px] w-full overflow-hidden rounded-[24px] bg-white shadow-[0_18px_50px_-18px_rgba(2,49,141,0.18)]">
                {IMPLODER_DECK.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const isAfterActive = idx > activeIndex;

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (!isActive) handleTabSelect(idx);
                      }}
                      className={`relative flex overflow-hidden transition-colors duration-300 ${
                        isActive
                          ? "flex-[1_1_0%] bg-white"
                          : `w-14 shrink-0 cursor-pointer xl:w-[60px] ${item.tabBg} hover:brightness-110 ${
                              isAfterActive
                                ? "rounded-l-[22px] shadow-[-6px_0_20px_-8px_rgba(15,23,42,0.28)]"
                                : "border-r border-white/20"
                            }`
                      }`}
                    >
                      {/* Collapsed Tab Spine */}
                      {!isActive && (
                        <div className="flex h-full w-full items-end justify-center pb-8">
                          <span className="-rotate-90 origin-center whitespace-nowrap text-[11.5px] font-bold tracking-[0.06em] text-white">
                            {item.tabTitle}
                          </span>
                        </div>
                      )}

                      {/* Expanded Active Folder Card */}
                      {isActive && (
                        <div className="wz-deck-body-anim flex min-h-[450px] w-full items-stretch">
                          {/* Left Vertical Spine Inside Active White Card */}
                          <div className="flex w-12 shrink-0 items-end justify-center border-r border-slate-100 pb-8">
                            <span className="-rotate-90 origin-center whitespace-nowrap text-[11px] font-bold tracking-[0.06em] text-[#0f172a]">
                              {item.tabTitle}
                            </span>
                          </div>

                          {/* Center-Left Visual UI Vignette with Floating Layered Stat Cards */}
                          <div className="relative flex w-[44%] shrink-0 items-center justify-center p-5 xl:p-6">
                            <div className="relative flex h-[325px] w-[245px] flex-col items-center justify-center rounded-[28px] border border-[#dbe4f0] bg-gradient-to-b from-[#f4f8ff] to-white p-3.5 shadow-xs">
                              <img
                                src={item.image}
                                alt={item.alt}
                                className="h-[210px] w-full rounded-2xl object-cover shadow-xs"
                              />

                              <div className="mt-3 flex w-full items-center justify-between px-1">
                                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#02318d]">
                                  Water Zone
                                </span>
                                <span className="text-[10px] font-bold text-[#d97724]">
                                  {item.cardTag}
                                </span>
                              </div>

                              {/* Floating Card 1 (Top-Left Primary Metric) */}
                              <div className="wz-deck-chip-1 absolute -left-7 top-6 rounded-xl bg-[#02318d] px-3.5 py-2 text-white shadow-[0_14px_26px_-8px_rgba(2,49,141,0.45)]">
                                <span className="block text-[9.5px] font-medium text-white/75">
                                  {item.statTopLabel}
                                </span>
                                <span className="text-xs font-extrabold">
                                  {item.statTopValue}
                                </span>
                              </div>

                              {/* Floating Card 2 (Top-Right Soft Blue Card) */}
                              <div className="wz-deck-chip-2 absolute -right-7 top-16 rounded-xl border border-[#dbe4f0] bg-[#eef4ff] px-3.5 py-2 text-[#0f172a] shadow-[0_12px_24px_-8px_rgba(15,23,42,0.16)]">
                                <span className="block text-[9.5px] font-medium text-slate-500">
                                  {item.statRightLabel}
                                </span>
                                <span className="text-xs font-extrabold text-[#02318d]">
                                  {item.statRightValue}
                                </span>
                              </div>

                              {/* Floating Dark Chip */}
                              <div className="wz-deck-chip-2 absolute left-3 top-[58%] rounded-full bg-[#0f172a] px-3.5 py-1.5 text-[10.5px] font-bold text-white shadow-md">
                                {item.statDarkChip}
                              </div>

                              {/* Floating Card 3 (Bottom-Left Warm Tint Card) */}
                              <div className="wz-deck-chip-3 absolute -left-7 bottom-6 rounded-xl border border-[#fed7aa] bg-[#fcf3ea] px-3.5 py-2 text-[#0f172a] shadow-[0_12px_24px_-8px_rgba(217,119,36,0.22)]">
                                <span className="block text-[9.5px] font-medium text-[#d97724]">
                                  {item.statBottomLabel}
                                </span>
                                <span className="text-[11px] font-bold text-[#0f172a]">
                                  {item.statBottomValue}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Right Content Copy & Corporate CTA (Self-Aligned, Never Clipped) */}
                          <div className="flex flex-1 flex-col justify-between py-7 pl-2 pr-7 xl:pr-9">
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d97724]">
                                {item.badge}
                              </span>

                              <h4 className="mt-2 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#0f172a] xl:text-[1.85rem]">
                                {item.title}
                              </h4>

                              <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                                {item.description}
                              </p>

                              <ul className="mt-4 space-y-2">
                                {item.bullets.map((b) => (
                                  <li
                                    key={b}
                                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700"
                                  >
                                    <span
                                      className="material-symbols-outlined wz-ic-16 mt-0.5 shrink-0 text-[#02318d]"
                                      aria-hidden="true"
                                    >
                                      check_circle
                                    </span>
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="mt-6 pt-2">
                              <Link
                                href={item.href}
                                className="wz-btn-primary inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.08em]"
                              >
                                <span>{item.ctaLabel}</span>
                                <span
                                  className="material-symbols-outlined wz-ic-15"
                                  aria-hidden="true"
                                >
                                  arrow_forward
                                </span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Why Choose Water Zone? (Bookmark-Ribbon Framed Card Grid) */}
        <div className="wz-iiros-subhead wz-iiros-gap-top">
          <span className="wz-eyebrow">Trusted Water Partner</span>
          <h3 className="wz-iiros-h3">Why Choose Water Zone?</h3>
        </div>

        <div className="wz-wc-grid">
          {WHY_CHOOSE_WATER_ZONE.map((item) => {
            const isOrange = item.accent === "orange";
            return (
              <div key={item.title} className="wz-wc-card">
                {/* Top-Right Swallowtail Bookmark Ribbon (Icon Only, Zero Count) */}
                <div
                  className={`wz-wc-ribbon ${
                    isOrange ? "wz-wc-ribbon-orange" : "wz-wc-ribbon-blue"
                  }`}
                >
                  <span
                    className="material-symbols-outlined wz-wc-ribbon-ic"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>

                {/* Inner Framed Thumbnail Container */}
                <div className="wz-wc-media-frame">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="wz-wc-media-img"
                  />
                </div>

                {/* Middle Clean Copy & Tag Row (Zero Stars / Sub-notes) */}
                <div className="wz-wc-body">
                  <div>
                    <h4 className="wz-wc-title">{item.title}</h4>
                    <p className="wz-wc-desc">{item.desc}</p>
                  </div>

                  <div className="wz-wc-meta-row">
                    <span
                      className={`wz-wc-tag ${
                        isOrange ? "wz-wc-tag-orange" : "wz-wc-tag-blue"
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Flush Full-Width Colored Bottom Bar */}
                <Link
                  href={item.href}
                  className={`wz-wc-foot-bar ${
                    isOrange ? "wz-wc-foot-orange" : "wz-wc-foot-blue"
                  }`}
                >
                  <span>{item.ctaLabel}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
