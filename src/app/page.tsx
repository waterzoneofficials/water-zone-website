"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import HeroSection, { type AvatarList } from "@/components/ui/hero-01-utils/hero";
import BrandSlider, { type BrandList } from "@/components/ui/hero-01-utils/brand-slider";
import ProductCard, { PRODUCTS } from "@/components/ProductCard";

function AnimatedCounter({ end, duration = 2200 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}

const COUNTER_STATS = [
  { value: 3465, label: "Happy Customers", icon: "sentiment_satisfied" },
  { value: 4908, label: "Delivered Projects", icon: "verified" },
  { value: 12307, label: "Consultations Done", icon: "support_agent" },
  { value: 9643, label: "Cups Of Coffee", icon: "local_cafe" },
];

const CORE_WATER_TECHNOLOGIES = [
  {
    title: "UV Water Purifier",
    link: "https://www.waterzone.in/index.html",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=800&auto=format&fit=crop",
    desc: "UV Water Purifiers use a high power 11W UV lamp to harness the power of UV to disinfect water and make it free of deadly bacteria and viruses.",
  },
  {
    title: "RO Water Purifier",
    link: "https://www.waterzone.in/ro.html",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAg3_jjg9JeFF5Z3FRXYIbfBpq_sbHdFIREpu39NtWlNRavfQAOtrok-1tftsTzuS2N7ReLjSCdFsWHNTd25SzyTffhOjPh4nb13IRLutWeuElm7yZ53V65UJyCSWSzrbKEC28J5zVpxioMSoLxWk0prczgl9-NkvuoxE-84w0LGcscSMo_M8raZDU7MuEqnm2B1QFR2GkVwaLKB4ZCj3nN4FihauJ4rNUh_ILuby4",
    desc: "RO water purifiers are based on patented Mineral RO technology that uses double purification to combine Reverse Osmosis (RO) and Ultraviolet (UV) / Ultra Filtration (UF) in a multistage filtration process.",
  },
  {
    title: "Water Softener",
    link: "https://www.waterzone.in/watersoftener.html",
    image:
      "https://images.unsplash.com/photo-1584774347714-a95796df993d?q=80&w=800&auto=format&fit=crop",
    desc: "The presence of excess minerals such as calcium and magnesium makes water hard. Hard water leads to a variety of problems such as foul plumbing, and increases galvanic corrosion.",
  },
  {
    title: "Nano Water Conditioner",
    link: "https://www.waterzone.in/index.html",
    image:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=800&auto=format&fit=crop",
    desc: "Nano Water Conditioner is a liquid separation membrane technology positioned between reverse osmosis (RO) and ultrafiltration (UF) A nanofiltration filter has a pore size around 0.001 micron.",
  },
];

const SOLUTIONS = [
  {
    tag: "Household",
    title: "Domestic RO Water Purifiers",
    desc: "Advanced purification systems designed to provide clean and safe drinking water for everyday household needs.",
    image:
      "https://m.media-amazon.com/images/I/41oCWtsZnNL._AC_UF1000,1000_QL80_.jpg",
    alt: "Domestic RO water purifier for clean household drinking water",
    layout: "split" as const,
  },
  {
    tag: "Commercial",
    title: "Commercial RO Plants",
    desc: "Efficient water purification systems for hotels, restaurants, offices, hospitals and commercial establishments.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqfkrVU5ugaTov0_JmQLUoNiRV52EB8tbzgCZZy5dwWbNSDcRKE3E-M-o&s=10",
    alt: "Commercial RO purification plant system",
    layout: "split" as const,
  },
  {
    tag: "Industrial",
    title: "Industrial RO Plants",
    desc: "Customised water treatment solutions designed to support industrial processes and large-scale water requirements.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn-x3Vt69XY2i3-YEJTuaeKmcjpghok6qvGu3qfqx2DkSysCstyusOQnII&s=10",
    alt: "Industrial RO water treatment machinery",
    layout: "vertical" as const,
  },
  {
    tag: "Conditioning",
    title: "Water Softeners & Conditioners",
    desc: "Solutions that address hard water and help reduce mineral-related problems in water systems.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYArzWlPJGZLjx1zPVqNJ1kzkC4ynZtXpzXYEbRlii8CaM-zEirmm0kevN&s=10",
    alt: "Water softener and mineral conditioning system",
    layout: "vertical" as const,
  },
  {
    tag: "Specialised",
    title: "Other Water Treatment Solutions",
    desc: "UV purification, demineralisation, water dispensers, electro-magnetic water conditioners and specialised purification technologies.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT61eWi8SQkWxx_BYWXaUgU2bF9HKwfZbjYu78-SQANLcy7kY4wA3MwOiy6&s=10",
    alt: "Specialised UV, demineralisation and water dispenser systems",
    layout: "split" as const,
  },
];

const WHY_CHOOSE = [
  {
    icon: "inventory_2",
    title: "Comprehensive Product Range",
    desc: "A wide selection of purification and treatment systems for different applications.",
  },
  {
    icon: "tune",
    title: "Application-Based Solutions",
    desc: "Systems recommended according to water quality, usage and treatment requirements.",
  },
  {
    icon: "verified",
    title: "Quality-Focused Approach",
    desc: "We prioritise reliable products, suitable technologies and quality installation practices.",
  },
  {
    icon: "engineering",
    title: "Technical Expertise",
    desc: "A dedicated team to assist with product selection, installation and technical requirements.",
  },
  {
    icon: "support_agent",
    title: "After-Sales Support",
    desc: "Ongoing maintenance and service assistance to help keep your systems performing efficiently.",
  },
];


const WORK_STEPS = [
  {
    step: "01",
    kicker: "Consultation",
    title: "Understand Your Requirements",
    desc: "We understand your water source, usage and specific purification or treatment needs.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7l9CVjTh7aBrIIGGHtz5Fu3BNeFBa7P96WO9vGON8MEDowuY_QSomjgo&s=10",
    alt: "Understanding water treatment requirements",
    layout: "split" as const,
  },
  {
    step: "02",
    kicker: "Diagnostics",
    title: "Water Quality Assessment",
    desc: "We help assess your water quality to identify the appropriate treatment requirements.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Water quality testing and laboratory assessment",
    layout: "vertical" as const,
  },
  {
    step: "03",
    kicker: "Engineering",
    title: "Recommend the Right System",
    desc: "Our team suggests a suitable purification or treatment solution based on your requirements.",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=900&auto=format&fit=crop",
    alt: "Water treatment engineering and system design",
    layout: "vertical" as const,
  },
  {
    step: "04",
    kicker: "Deployment",
    title: "Installation & Implementation",
    desc: "We assist with system installation and implementation to ensure proper operation.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpkCFPrWG0z7v-EDXcB2Ab3yZglxsB2H9l-9Q1xdC4dIob0DmMCW_Sb7I&s=10",
    alt: "Professional industrial equipment installation",
    layout: "split" as const,
  },
  {
    step: "05",
    kicker: "Lifecycle Care",
    title: "Service & Maintenance",
    desc: "We provide ongoing technical assistance and maintenance support.",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2025/3/496066199/YL/HQ/XJ/164189805/ro-purifier-repair-service.jpg",
    alt: "Technical service and maintenance support",
    layout: "split" as const,
  },
];


const INSTALLATION_VIDEOS = [
  {
    id: "video-1",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    thumbnail:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=800&auto=format&fit=crop",
    title: "Step-by-Step 9-Stage RO Installation & Membrane Flushing",
    location: "Tatabad Service Center, Coimbatore",
    duration: "08:45",
    views: "18.4K views",
    description:
      "Certified Water Zone engineer demonstrates drilling-free under-counter mounting, quick-connect John Guest fittings, and initial TDS benchmark testing.",
  },
  {
    id: "video-2",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    thumbnail:
      "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?q=80&w=800&auto=format&fit=crop",
    title: "Commercial 500 LPH RO Plant Setup & Commissioning",
    location: "Saravanampatti Tech Park, Coimbatore",
    duration: "12:20",
    views: "24.1K views",
    description:
      "Watch our industrial engineering division assemble raw water pre-filtration sand beds, high-pressure multistage pumps, and automatic backwash control valves.",
  },
  {
    id: "video-3",
    youtubeEmbedUrl: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1",
    thumbnail:
      "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=800&auto=format&fit=crop",
    title: "Before vs After Live Spectrometer Test: 680 PPM to 8 PPM",
    location: "Vadavalli Residence, Coimbatore",
    duration: "05:15",
    views: "31.9K views",
    description:
      "Real doorstep customer demo: verifying heavy metals elimination, microplastics clearance, and alkalinity calibration to pH 8.2 with portable spectrometer.",
  },
];

const HERO_AVATARS: AvatarList[] = [
  {
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=160&auto=format&fit=crop",
    alt: "Coimbatore Homeowner",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=160&auto=format&fit=crop",
    alt: "Industrial Facility Lead",
  },
  {
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&auto=format&fit=crop",
    alt: "Cafe Partner",
  },
  {
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
    alt: "Residential Client",
  },
];

const WATER_ZONE_BRANDS: BrandList[] = [
  {
    name: "Aura Pro 9-Stage RO",
    tag: "Molecular Filtration",
    icon: "water_drop",
  },
  {
    name: "HydroGenesis Master",
    tag: "Whole-House Softener",
    icon: "villa",
  },
  {
    name: "UV-C LED Sterilizer",
    tag: "Zero Mercury Tech",
    icon: "wb_iridescent",
  },
  {
    name: "ISO 9001:2015 Certified",
    tag: "Quality Engineered",
    icon: "verified",
  },
  {
    name: "Biomineral pH 8.2",
    tag: "Alkaline Infusion",
    icon: "science",
  },
  {
    name: "Nano Water Conditioner",
    tag: "0.001 Micron Mesh",
    icon: "filter_alt",
  },
  {
    name: "24-Hr Coimbatore Care",
    tag: "Doorstep Engineers",
    icon: "support_agent",
  },
];

export default function HomePage() {
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null);
  return (
    <div className="wz-page-col wz-home-page">

      {/* ═══════════════════════════════════════════
          1. HERO SECTION (MAIN BANNER)
          ═══════════════════════════════════════════ */}
      <HeroSection avatarList={HERO_AVATARS} />
      <BrandSlider brandList={WATER_ZONE_BRANDS} />

      {/* ═══════════════════════════════════════════
          2. ANIMATED STATS COUNTER STRIP
          ═══════════════════════════════════════════ */}
      <section className="wz-counters-sec">
        <div className="wz-container">
          <div className="wz-counters-grid">
            {COUNTER_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`wz-counter-cell ${i % 2 === 0 ? "wz-counter-br-even" : "wz-counter-br-lg"
                  } ${i < 2 ? "wz-counter-bb-top" : ""} ${i === 3 ? "wz-counter-last" : ""
                  }`}
              >
                <div className="wz-counter-top">
                  <span className="material-symbols-outlined wz-counter-icon">
                    {stat.icon}
                  </span>
                  <span className="wz-counter-val">
                    <AnimatedCounter end={stat.value} />
                  </span>
                </div>
                <span className="wz-counter-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2B. INTRODUCTION SECTION
          ═══════════════════════════════════════════ */}
      <section className="wz-home-intro-sec">
        <div className="wz-container">
          <div className="wz-spotlight-card">
            <div className="wz-spotlight-media">
              <div className="wz-spotlight-img-box">
                <img
                  alt="Water Zone Purification and Treatment Systems in Coimbatore"
                  src="/water-purifier-plant.jpg"
                  className="wz-spotlight-img"
                />
              </div>
            </div>

            <div className="wz-spotlight-body">
              <div className="wz-home-intro-body">
                <span className="wz-eyebrow">
                  Water Zone • Coimbatore
                </span>
                <h2 className="wz-sec-h2">
                  Your Trusted Partner in Water Treatment Solutions
                </h2>
                <p className="wz-home-intro-p">
                  Water is essential to life, health and every successful
                  business. At Water Zone, we are committed to making clean,
                  safe and quality water accessible through innovative
                  purification and treatment technologies.
                </p>
                <p className="wz-home-intro-p">
                  Based in Coimbatore, we offer a comprehensive range of water
                  treatment solutions for residential, commercial and
                  industrial applications.
                </p>
                <p className="wz-home-intro-p">
                  Whether you need a drinking water purifier for your home, a
                  commercial RO system for your business or a customised
                  industrial water treatment plant, we help you find the right
                  solution.
                </p>
                <div className="wz-home-btn-row">
                  <Link
                    href="/about-us"
                    className="wz-btn-primary wz-home-action-btn"
                  >
                    <span>Discover Water Zone</span>
                    <span className="material-symbols-outlined wz-ic-16">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2C. CORE WATER PURIFICATION TECHNOLOGIES (BRUSH-STROKE IMAGE UI STYLE)
          ═══════════════════════════════════════════ */}
      <section className="wz-tech-sec">
        <div className="wz-container">
          <div className="wz-sec-head-center">
            <span className="wz-eyebrow">Advanced Filtration Architectures</span>
            <h2 className="wz-sec-h2">Core Water Treatment Solutions</h2>
            <p className="wz-sec-desc">
              Explore specialized UV disinfection, patented Mineral RO, hard water softening, and 0.001 micron nanofiltration systems.
            </p>
          </div>

          <div className="wz-tech-grid">
            {CORE_WATER_TECHNOLOGIES.map((item) => (
              <div key={item.title} className="wz-tech-card">
                {/* Distressed / Brush-Stroke Edge Image Frame */}
                <div className="wz-brush-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="wz-brush-img"
                  />
                  {/* Organic Painted Brush Frame Overlay */}
                  <div className="wz-brush-overlay">
                    <svg className="wz-brush-top" viewBox="0 0 400 16" preserveAspectRatio="none">
                      <path d="M0,0 L400,0 L400,8 C370,2 340,11 300,4 C260,13 220,3 180,10 C140,2 100,11 60,3 C30,12 10,5 0,9 Z" />
                    </svg>
                    <svg className="wz-brush-bottom" viewBox="0 0 400 16" preserveAspectRatio="none">
                      <path d="M0,16 L400,16 L400,8 C370,14 340,5 300,12 C260,3 220,13 180,6 C140,14 100,5 60,13 C30,4 10,11 0,7 Z" />
                    </svg>
                    <svg className="wz-brush-left" viewBox="0 0 16 300" preserveAspectRatio="none">
                      <path d="M0,0 L0,300 L8,300 C2,270 11,240 4,200 C13,160 3,120 10,80 C2,40 11,10 4,0 Z" />
                    </svg>
                    <svg className="wz-brush-right" viewBox="0 0 16 300" preserveAspectRatio="none">
                      <path d="M16,0 L16,300 L8,300 C14,270 5,240 12,200 C3,160 13,120 6,80 C14,40 5,10 12,0 Z" />
                    </svg>
                  </div>
                </div>

                {/* Title */}
                <h3 className="wz-tech-title">{item.title}</h3>

                {/* Description */}
                <p className="wz-tech-desc">{item.desc}</p>

                {/* Yellow Painted Brush Button */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-brush-cta"
                >
                  <svg
                    className="wz-brush-cta-svg"
                    viewBox="0 0 140 38"
                    preserveAspectRatio="none"
                  >
                    <path d="M5,4 C25,1 60,6 95,2 C120,5 136,1 138,8 C140,15 137,25 138,32 C132,36 100,34 75,37 C45,35 20,38 6,34 C1,28 3,18 2,11 C2,6 3,5 5,4 Z" />
                  </svg>
                  <span className="wz-brush-cta-label">View Packages</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. OUR SOLUTIONS
          ═══════════════════════════════════════════ */}
      <section id="our-solutions" className="wz-solutions-sec">
        <div className="wz-container">
          <div className="wz-sec-head-center">
            <span className="wz-eyebrow">Our Solutions</span>
            <h2 className="wz-sec-h2">
              Comprehensive Water Treatment Solutions
            </h2>
            <p className="wz-sec-desc">
              We offer a wide range of water purification and treatment systems
              designed to address different water quality requirements.
            </p>
          </div>

          <div className="wz-sol-bento">
            {SOLUTIONS.map((item) => {
              const isSplit = item.layout === "split";
              return (
                <div
                  key={item.title}
                  className={`wz-ed-card ${isSplit
                    ? "wz-ed-card-split wz-ed-span-6"
                    : "wz-ed-card-vert wz-ed-span-3"
                    }`}
                >
                  <div
                    className={`wz-ed-media ${isSplit ? "wz-ed-media-split" : "wz-ed-media-vert"
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="wz-ed-img"
                    />
                  </div>
                  <div className="wz-ed-body">
                    <div>
                      <div className="wz-ed-kicker-row">
                        <span className="wz-ed-kicker">{item.tag}</span>
                      </div>
                      <h3 className="wz-ed-title">{item.title}</h3>
                      <p className="wz-ed-desc">{item.desc}</p>
                    </div>
                    <div className="wz-ed-foot">
                      <span className="wz-ed-foot-label">
                        Water Zone System
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="wz-solutions-cta-wrap">
            <Link
              href="/our-products"
              className="wz-btn-primary wz-home-action-btn"
            >
              <span>View All Products</span>
              <span className="material-symbols-outlined wz-ic-16">
                north_east
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. FEATURED PRODUCTS — Arched Stadium / Capsule Cards
          ═══════════════════════════════════════════ */}
      <section className="wz-featured-sec">
        <div className="wz-container">
          <div className="wz-featured-head">
            <div>
              <span className="wz-eyebrow">Water Zone Collection</span>
              <h2 className="wz-sec-h2">
                Explore Flagship Purification Systems
              </h2>
            </div>
            <Link
              href="/our-products"
              className="wz-btn-primary wz-featured-btn"
            >
              <span>View Full Catalog</span>
              <span className="material-symbols-outlined wz-ic-16">
                north_east
              </span>
            </Link>
          </div>

          {/* Stadium / Arched Capsule Product Cards */}
          <div className="wz-products-grid">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                href={`/our-products/${product.id}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4B. YOUTUBE VIDEO CARDS — WATER PURIFIER INSTALLATIONS
          ═══════════════════════════════════════════ */}
      <section className="wz-yt-sec">
        <div className="wz-container">
          <div className="wz-yt-head">
            <div>
              <div className="wz-yt-pill">
                <svg className="wz-yt-svg-sm" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Real Field Deployments • YouTube Channel
              </div>
              <h2 className="wz-sec-h2">
                Water Purifier Installation Demonstrations
              </h2>
              <p className="wz-yt-desc">
                Watch certified Water Zone engineers execute precision under-sink installations,
                multimedia sand-bed plant assemblies, and live TDS spectrometer quality testing across Coimbatore.
              </p>
            </div>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="wz-btn-primary wz-yt-more-btn"
            >
              <svg className="wz-yt-svg-md" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>Watch More on YouTube</span>
            </a>
          </div>

          {/* YouTube Video Cards Grid */}
          <div className="wz-yt-grid">
            {INSTALLATION_VIDEOS.map((video) => (
              <div key={video.id} className="wz-yt-card">
                <div
                  className="wz-yt-thumb-wrap"
                  onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="wz-yt-thumb-img"
                  />
                  <div className="wz-yt-thumb-scrim" />

                  <div className="wz-yt-badge-tl">
                    <svg className="wz-yt-svg-xs" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    YouTube
                  </div>

                  <div className="wz-yt-dur">{video.duration}</div>

                  <div className="wz-yt-play-center">
                    <div className="wz-yt-play-btn">
                      <svg className="wz-yt-play-tri" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="wz-yt-body">
                  <div>
                    <div className="wz-yt-meta">
                      <span className="wz-yt-loc">
                        <span className="material-symbols-outlined wz-ic-15">
                          location_on
                        </span>
                        {video.location}
                      </span>
                      <span className="wz-yt-views">{video.views}</span>
                    </div>

                    <h3
                      className="wz-yt-title"
                      onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                    >
                      {video.title}
                    </h3>

                    <p className="wz-yt-copy">{video.description}</p>
                  </div>

                  <div className="wz-yt-foot">
                    <button
                      type="button"
                      onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                      className="wz-yt-watch-btn"
                    >
                      <span>Play Installation Video</span>
                      <span className="material-symbols-outlined wz-ic-14">
                        play_circle
                      </span>
                    </button>
                    <span className="wz-yt-verified">
                      <span className="wz-yt-verified-dot" />
                      Verified Site
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="YouTube Video Player"
          className="wz-vmodal-backdrop"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="wz-vmodal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wz-vmodal-head">
              <span className="wz-vmodal-title">{activeVideo.title}</span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="wz-vmodal-close"
              >
                ✕
              </button>
            </div>
            <div className="wz-vmodal-player">
              <iframe
                src={activeVideo.url}
                title={activeVideo.title}
                className="wz-vmodal-iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════
          5. WHY CHOOSE WATER ZONE? — Alternating Dark Section
          ═══════════════════════════════════════════ */}
      <section className="wz-why-sec">
        <div className="wz-container">
          <div className="wz-sec-head-center">
            <span className="wz-eyebrow-sky">Why Choose Water Zone?</span>
            <h2 className="wz-sec-h2 wz-sec-h2-white">
              The Right Technology. The Right Solution. The Right Support.
            </h2>
            <p className="wz-sec-desc wz-why-sub-dark">
              Choosing a water treatment system is an important decision. At
              Water Zone, we focus on understanding your requirements and
              providing solutions that deliver dependable performance.
            </p>
          </div>

          <div className="wz-why-grid-5">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="wz-why-card">
                <div className="wz-why-icon">
                  <span className="material-symbols-outlined wz-ic-24">
                    {item.icon}
                  </span>
                </div>
                <h3 className="wz-why-title">{item.title}</h3>
                <p className="wz-why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. HOW WE WORK
          ═══════════════════════════════════════════ */}
      <section className="wz-how-sec">
        <div className="wz-container">
          <div className="wz-sec-head-center">
            <span className="wz-eyebrow">How We Work</span>
            <h2 className="wz-sec-h2">
              From Water Analysis to the Right Solution
            </h2>
            <p className="wz-sec-desc">
              We follow a customer-focused approach to help you identify and
              implement the right water treatment system.
            </p>
          </div>

          <div className="wz-how-bento">
            {WORK_STEPS.map((item) => {
              const isSplit = item.layout === "split";
              return (
                <div
                  key={item.step}
                  className={`wz-ed-card ${isSplit
                    ? "wz-ed-card-split wz-ed-span-6"
                    : "wz-ed-card-vert wz-ed-span-3"
                    }`}
                >
                  <div
                    className={`wz-ed-media ${isSplit ? "wz-ed-media-split" : "wz-ed-media-vert"
                      }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="wz-ed-img"
                    />
                  </div>
                  <div className="wz-ed-body">
                    <div>
                      <div className="wz-ed-kicker-row">
                        <span className="wz-ed-kicker">{item.kicker}</span>
                        <span className="wz-ed-step-num">Step {item.step}</span>
                      </div>
                      <h3 className="wz-ed-title">
                        {item.step}. {item.title}
                      </h3>
                      <p className="wz-ed-desc">{item.desc}</p>
                    </div>
                    <div className="wz-ed-foot">
                      <span className="wz-ed-foot-label">Process Stage</span>
                      <span className="material-symbols-outlined wz-ic-16 wz-ed-foot-arrow">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. OUR COMMITMENT
          ═══════════════════════════════════════════ */}
      <section className="wz-home-commit-sec">
        <div className="wz-container">
          <div className="wz-spotlight-card">
            <div className="wz-spotlight-body">
              <div className="wz-home-intro-body">
                <span className="wz-eyebrow">Our Commitment</span>
                <h2 className="wz-sec-h2">
                  Better Water Today. A Better Tomorrow.
                </h2>
                <p className="wz-home-intro-p">
                  At Water Zone, our commitment goes beyond supplying water
                  purification equipment. We aim to contribute to healthier
                  living, efficient industrial operations and responsible water
                  management.
                </p>
                <p className="wz-home-intro-p">
                  Through continuous improvement, appropriate technologies and
                  customer-focused service, we strive to make water treatment
                  more accessible, reliable and sustainable.
                </p>
              </div>
            </div>

            <div className="wz-spotlight-media">
              <div className="wz-spotlight-img-box">
                <img
                  alt="Clean water and responsible water treatment commitment"
                  src="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=1000&auto=format&fit=crop"
                  className="wz-spotlight-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          8. FREE WATER TESTING SECTION
          ═══════════════════════════════════════════ */}
      <section id="free-water-testing" className="wz-test-sec">
        <div className="wz-container">
          <div className="wz-test-card">
            <span className="wz-eyebrow">Free Water Testing</span>
            <h2 className="wz-test-title">
              Not Sure About Your Water Quality?
            </h2>
            <p className="wz-test-copy">
              Every water source is different. Understanding your water quality
              is the first step towards choosing the right purification system.
            </p>
            <p className="wz-test-copy wz-test-copy-gap">
              Get in touch with Water Zone to enquire about our free water
              testing service. Our team will help you understand your water
              treatment requirements and recommend a suitable solution.
            </p>
            <div className="wz-test-btn-wrap">
              <Link
                href="/contact-us#schedule"
                className="wz-btn-primary wz-home-action-btn"
              >
                <span>Book Your Free Water Test</span>
                <span className="material-symbols-outlined wz-ic-16">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          9. CALL-TO-ACTION SECTION
          ═══════════════════════════════════════════ */}
      <section className="wz-cta-sec">
        <div className="wz-container">
          <div className="wz-cta-inner">
            <div className="wz-cta-copy">
              <span className="wz-cta-eyebrow">
                Water Zone • Smart Water Management
              </span>
              <h2 className="wz-cta-h2">
                Looking for the Right Water Treatment Solution?
              </h2>
              <p className="wz-cta-desc">
                Whether it&apos;s for your home, business or industry, Water
                Zone is ready to help you find the right solution. Let&apos;s
                work together towards cleaner water and smarter water
                management.
              </p>
            </div>
            <div className="wz-cta-actions">
              <Link
                href="/contact-us"
                className="wz-btn-inverse wz-cta-btn"
              >
                Contact Us
              </Link>
              <Link
                href="/contact-us#schedule"
                className="wz-btn-inverse-outline wz-cta-btn"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
