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
    image: "/hero.jpeg",
    alt: "Water Zone Complete Water Purification and Treatment Solutions",
    lead: "Pure Water. Better Living. Sustainable Future.",
    title: "Complete Water Purification & Treatment Solutions",
    subtitle:
      "From homes to industries, Water Zone delivers reliable water purification and treatment solutions designed to meet your needs. We combine advanced technologies, quality products and dedicated service to help make every drop count.",
    boldHighlight: "3,465+ Happy Homes • 4,908+ Water Projects Delivered",
    primaryLabel: "Explore Our Solutions",
    primaryHref: "/our-products",
    secondaryLabel: "Get a Free Water Test",
    secondaryHref: "/contact-us#schedule",
  },
  {
    image: "/plant.jpeg",
    alt: "Commercial and Industrial RO Plants by Water Zone Coimbatore",
    lead: "Engineered For Every Sector.",
    title: "Commercial & Industrial RO Treatment Plants",
    subtitle:
      "Customised water purification, sewage treatment (STP), effluent treatment (ETP), and water softening solutions for offices, hotels, hospitals, and industrial facilities across Coimbatore.",
    boldHighlight: "Custom Capacity Design • Installation & Ongoing Support",
    primaryLabel: "Explore Our Solutions",
    primaryHref: "/our-products",
    secondaryLabel: "Get a Free Water Test",
    secondaryHref: "/contact-us#schedule",
  },
  {
    image:
      "support.jpeg",
    alt: "Free Water Quality Testing & After-Sales Service Desk",
    lead: "From Water Analysis to the Right Solution.",
    title: "Expert Installation & Reliable Service Support",
    subtitle:
      "Every water source is different. Book a free water quality assessment with our Coimbatore team to identify the right purification or conditioning system for your home or facility.",
    boldHighlight: "Free Water Testing • Trained Technical Support Team",
    primaryLabel: "Get a Free Water Test",
    primaryHref: "/contact-us#schedule",
    secondaryLabel: "Explore Our Solutions",
    secondaryHref: "/our-products",
  },
];

export default function HeroSection({ avatarList }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="wz-hero-banner" aria-label="Water Zone Hero Banner">
      {/* Slide Background Photography + Directional Dark Blue Overlay */}
      <div className="wz-hero-bg-layer">
        <img
          src={current.image}
          alt={current.alt}
          className="wz-hero-bg-img"
        />
        <div className="wz-hero-scrim-left" />
        <div className="wz-hero-scrim-tint" />
      </div>

      {/* Main Centered Content Container (Theri Infotech banner-section-two content-box layout) */}
      <div className="wz-hero-container">
        <div className="wz-hero-content-box">
          <div className="wz-hero-inner">
            <span className="wz-hero-lead">{current.lead}</span>

            <h1 className="wz-hero-h1">{current.title}</h1>

            <p className="wz-hero-subtitle">{current.subtitle}</p>

            <p className="wz-hero-bold-note">{current.boldHighlight}</p>

            {/* Primary Pill CTA Buttons + Customer Rating Strip */}
            <div className="wz-hero-actions">
              <div className="wz-hero-btn-group">
                <Link href={current.primaryHref} className="wz-btn-hero-accent">
                  <span>{current.primaryLabel}</span>
                  <span className="material-symbols-outlined wz-ic-16">
                    arrow_forward
                  </span>
                </Link>

                <Link
                  href={current.secondaryHref}
                  className="wz-btn-hero-outline"
                >
                  <span className="material-symbols-outlined wz-ic-16">
                    water_drop
                  </span>
                  <span>{current.secondaryLabel}</span>
                </Link>
              </div>

              <div className="wz-hero-social">
                <ul className="wz-hero-avatars">
                  {avatarList.map((item, index) => (
                    <li key={index}>
                      <img
                        src={item.image}
                        alt={item.alt || `Water Zone Customer ${index + 1}`}
                        className="wz-hero-avatar-img"
                      />
                    </li>
                  ))}
                </ul>

                <div className="wz-hero-rating-col">
                  <div className="wz-hero-stars">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="wz-hero-star-svg"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="wz-hero-rating-num">4.9/5</span>
                  </div>
                  <p className="wz-hero-rating-sub">
                    Trusted by <strong>3,465+</strong> Homes &amp; Clients
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Previous / Next Slide Controls & Dots */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous hero slide"
        className="wz-hero-nav-btn wz-hero-prev"
      >
        <span className="material-symbols-outlined wz-ic-20">
          chevron_left
        </span>
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next hero slide"
        className="wz-hero-nav-btn wz-hero-next"
      >
        <span className="material-symbols-outlined wz-ic-20">
          chevron_right
        </span>
      </button>

      <div className="wz-hero-dots" role="tablist" aria-label="Hero slides">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.title}
            type="button"
            role="tab"
            aria-selected={idx === activeSlide}
            aria-label={`Slide ${idx + 1}: ${slide.title}`}
            onClick={() => setActiveSlide(idx)}
            className={`wz-hero-dot ${idx === activeSlide ? "wz-hero-dot-active" : ""
              }`}
          />
        ))}
      </div>
    </section>
  );
}
