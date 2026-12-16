"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export interface AvatarList {
  image: string;
  alt?: string;
}

interface HeroSectionProps {
  avatarList: AvatarList[];
}

const HERO_SLIDES = [
  {
    image: "/iiros-super-hybrid-imploder.jpg",
    alt: "IIROS Stainless Steel Water Imploder conditioning technology",
    lead: "IIROS Water Imploder Technology",
    title: "Smarter Water Conditioning Starts Here",
    subtitle:
      "Discover IIROS Stainless Steel Water Imploder technology, designed to help manage hard-water-related scaling in residential, agricultural and commercial applications.",
    boldHighlight: "Residential • Agricultural • Commercial Applications",
    primaryLabel: "Explore Water Imploder",
    primaryHref: "/our-products#iiros-imploders",
    secondaryLabel: "Get a Free Water Test",
    secondaryHref: "/contact-us#schedule",
  },
  {
    image: "/hero.jpeg",
    alt: "WATERZONE domestic RO water purifiers for clean family drinking water",
    lead: "WATERZONE Domestic RO Purifiers",
    title: "Pure Drinking Water for Your Family",
    subtitle:
      "Make everyday drinking water a priority with WATERZONE domestic RO water purifiers. Explore practical home water purification solutions designed for your family's daily needs.",
    boldHighlight: "Practical Home Water Purification for Daily Needs",
    primaryLabel: "Explore RO Purifiers",
    primaryHref: "/our-products",
    secondaryLabel: "Get a Free Water Test",
    secondaryHref: "/contact-us#schedule",
  },
  {
    image: "/plant.jpeg",
    alt: "Complete IIROS and WATERZONE water solutions for homes, farms and businesses",
    lead: "IIROS & WATERZONE Water Solutions",
    title: "Complete Water Solutions for Every Need",
    subtitle:
      "From hard-water conditioning to domestic drinking-water purification, IIROS and WATERZONE bring together water solutions for homes, farms and businesses. Find the right solution for your water requirements.",
    boldHighlight: "Homes • Farms • Commercial & Industrial Solutions",
    primaryLabel: "Explore Our Solutions",
    primaryHref: "/our-products",
    secondaryLabel: "Get a Free Water Test",
    secondaryHref: "/contact-us#schedule",
  },
];

export default function HeroSection(props: HeroSectionProps) {
  void props.avatarList;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="wz-hero-banner"
      aria-label="Water Zone Hero Banner"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Multi-Slide Photographic Stage with Smooth Crossfade & Motion */}
      <div className="wz-hero-slides" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.title}
            className={`wz-hero-slide ${
              idx === activeSlide ? "wz-hero-slide-active" : ""
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="wz-hero-slide-img"
            />
          </div>
        ))}
        <div className="wz-hero-scrim" />
      </div>

      {/* Main Centered Hero Overlay Content (Clean Millets-Style Full-Bleed Hero) */}
      <div className="wz-hero-container">
        <div className="wz-hero-content">
          <span className="wz-hero-lead">{current.lead}</span>

          <h1 className="wz-hero-h1">{current.title}</h1>

          <p className="wz-hero-subtitle">{current.subtitle}</p>

          <p className="wz-hero-bold-note">{current.boldHighlight}</p>

          <div className="wz-hero-actions">
            <div className="wz-hero-btn-group">
              <Link href={current.primaryHref} className="wz-btn-hero-accent">
                <span>{current.primaryLabel}</span>
                <span className="material-symbols-outlined wz-ic-16" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>

              <Link href={current.secondaryHref} className="wz-btn-hero-outline">
                <span className="material-symbols-outlined wz-ic-16" aria-hidden="true">
                  water_drop
                </span>
                <span>{current.secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp White Circular Edge Navigation Arrows (Matching Reference Screenshot) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous hero slide"
        className="wz-hero-nav-btn wz-hero-prev"
      >
        <span className="material-symbols-outlined wz-ic-20">chevron_left</span>
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next hero slide"
        className="wz-hero-nav-btn wz-hero-next"
      >
        <span className="material-symbols-outlined wz-ic-20">chevron_right</span>
      </button>

      {/* Clean Minimal Bottom Dots Indicator */}
      <div className="wz-hero-dots" role="tablist" aria-label="Hero slides">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.title}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Slide ${idx + 1}: ${slide.title}`}
            onClick={() => setActiveSlide(idx)}
            className={`wz-hero-dot ${
              idx === activeSlide ? "wz-hero-dot-active" : ""
            }`}
          />
        ))}
      </div>
    </section>
  );
}
