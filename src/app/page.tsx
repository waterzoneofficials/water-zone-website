"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import HouseholdCalculator from "@/components/HouseholdCalculator";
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

const PILLARS = [
  {
    icon: "layers",
    title: "9-Stage Molecular RO",
    desc: "High-flux membranes intercept microplastics, PFAS chemicals, heavy metals, and chlorine down to 0.0001 microns.",
    metric: "99.99% Efficacy",
  },
  {
    icon: "science",
    title: "Biomineral Infusion",
    desc: "Natural mineral beds re-introduce essential Magnesium, Calcium, and Potassium, balancing alkalinity to pH 8.2.",
    metric: "Optimal pH 8.2",
  },
  {
    icon: "wb_iridescent",
    title: "Nano-UV Sterilization",
    desc: "Mercury-free UV-C LEDs trigger instantaneous cellular disruption of waterborne viruses and bacteria at point-of-dispense.",
    metric: "Zero Mercury",
  },
  {
    icon: "sensors",
    title: "Real-Time Telemetry",
    desc: "Live tracking of volumetric consumption, automated replacement alerts, leak-shutoff, and continuous hardness monitoring.",
    metric: "24/7 Monitoring",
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

const WHY_CHOOSE = [
  { icon: "support_agent", title: "24-Hr After Sales Service", desc: "24 hours is the turnaround time for doorstep service. We take service very seriously." },
  { icon: "verified", title: "Quality Assurance", desc: "Designs and manufactures the most reliable RO systems with advanced pre-treatment formulations." },
  { icon: "sentiment_satisfied", title: "Customer Satisfaction", desc: "Highly trained staff that adhere to highest quality standards — most clients are repeat customers." },
  { icon: "engineering", title: "Trained Engineers", desc: "Full-fledged service centers stocked with spare parts and manned by certified engineers." },
  { icon: "public", title: "Multi-Scale Solutions", desc: "Residential, commercial, and industrial water treatment under one roof at competitive pricing." },
  { icon: "workspace_premium", title: "Independent Advantage", desc: "Not a franchise — we use many manufacturers so you receive the best product and price available." },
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
    <div className="flex flex-col w-full">

      {/* ═══════════════════════════════════════════
          1. WATER ZONE HERO SECTION (SHADCN HERO-01 ARCHITECTURE)
          ═══════════════════════════════════════════ */}
      <HeroSection avatarList={HERO_AVATARS} />
      <BrandSlider brandList={WATER_ZONE_BRANDS} />


      {/* ═══════════════════════════════════════════
          2. ANIMATED STATS COUNTER STRIP
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {COUNTER_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-7 px-3 sm:py-10 sm:px-8 flex flex-col items-center text-center ${
                  i % 2 === 0 ? "border-r border-slate-200" : "lg:border-r lg:border-slate-200"
                } ${i < 2 ? "border-b border-slate-200 lg:border-b-0" : ""} ${
                  i === 3 ? "lg:border-r-0" : ""
                }`}
              >
                <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 text-primary-blue">
                  <span className="material-symbols-outlined text-xl sm:text-2xl text-primary-blue">
                    {stat.icon}
                  </span>
                  <span className="text-[26px] sm:text-[36px] lg:text-[44px] font-bold text-primary-blue leading-none tracking-tight">
                    <AnimatedCounter end={stat.value} />
                  </span>
                </div>
                <span className="text-xs sm:text-[14px] text-slate-600 font-semibold tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2B. CORE WATER PURIFICATION TECHNOLOGIES (BRUSH-STROKE IMAGE UI STYLE)
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-2">
              Advanced Filtration Architectures
            </span>
            <h2 className="text-2xl sm:text-[32px] lg:text-[42px] font-normal text-[#0F0F0F] tracking-tight leading-tight">
              Core Water Treatment Solutions
            </h2>
            <p className="text-[15px] text-slate-500 mt-2 leading-relaxed">
              Explore specialized UV disinfection, patented Mineral RO, hard water softening, and 0.001 micron nanofiltration systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {CORE_WATER_TECHNOLOGIES.map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col justify-between items-center text-center"
              >
                {/* Distressed / Brush-Stroke Edge Image Frame (Matching Uploaded Image) */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Organic Painted Brush Frame Overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    {/* Top brush edge */}
                    <svg className="absolute top-0 left-0 w-full h-3 text-white fill-current" viewBox="0 0 400 16" preserveAspectRatio="none">
                      <path d="M0,0 L400,0 L400,8 C370,2 340,11 300,4 C260,13 220,3 180,10 C140,2 100,11 60,3 C30,12 10,5 0,9 Z" />
                    </svg>
                    {/* Bottom brush edge */}
                    <svg className="absolute bottom-0 left-0 w-full h-3 text-white fill-current" viewBox="0 0 400 16" preserveAspectRatio="none">
                      <path d="M0,16 L400,16 L400,8 C370,14 340,5 300,12 C260,3 220,13 180,6 C140,14 100,5 60,13 C30,4 10,11 0,7 Z" />
                    </svg>
                    {/* Left brush edge */}
                    <svg className="absolute top-0 left-0 w-3 h-full text-white fill-current" viewBox="0 0 16 300" preserveAspectRatio="none">
                      <path d="M0,0 L0,300 L8,300 C2,270 11,240 4,200 C13,160 3,120 10,80 C2,40 11,10 4,0 Z" />
                    </svg>
                    {/* Right brush edge */}
                    <svg className="absolute top-0 right-0 w-3 h-full text-white fill-current" viewBox="0 0 16 300" preserveAspectRatio="none">
                      <path d="M16,0 L16,300 L8,300 C14,270 5,240 12,200 C3,160 13,120 6,80 C14,40 5,10 12,0 Z" />
                    </svg>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-[18px] text-slate-900 mb-2 group-hover:text-primary-blue transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[13px] text-slate-500 leading-relaxed mb-6 flex-1">
                  {item.desc}
                </p>

                {/* Yellow Painted Brush Button (Matching Uploaded Image) */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center justify-center px-7 py-2.5 text-white font-bold text-[12px] tracking-wide transition-transform hover:scale-105 cursor-pointer mt-auto"
                >
                  <svg
                    className="absolute inset-0 w-full h-full text-[#F59E0B] hover:text-[#d97706] fill-current drop-shadow-xs transition-colors"
                    viewBox="0 0 140 38"
                    preserveAspectRatio="none"
                  >
                    <path d="M5,4 C25,1 60,6 95,2 C120,5 136,1 138,8 C140,15 137,25 138,32 C132,36 100,34 75,37 C45,35 20,38 6,34 C1,28 3,18 2,11 C2,6 3,5 5,4 Z" />
                  </svg>
                  <span className="relative z-10 drop-shadow-xs">View Packages</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. FOUR ENGINEERING PILLARS
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F4F8FF] py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-2">
              Elemental Precision
            </span>
            <h2 className="text-[32px] lg:text-[42px] font-bold text-[#0F0F0F] tracking-tight leading-tight">
              Hydrologic Engineering, Decoded.
            </h2>
            <p className="text-[15px] text-slate-500 mt-3 leading-relaxed">
              Four interconnected proprietary stages calibrate municipal and borewell water back to pristine purity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-primary-blue hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 rounded-xl bg-[#EBF2FF] flex items-center justify-center text-primary-blue mb-5 group-hover:bg-primary-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-2xl">{pillar.icon}</span>
                </div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  Stage 0{i + 1}
                </div>
                <h3 className="text-[18px] font-bold text-[#0F0F0F] mb-3">{pillar.title}</h3>
                <p className="text-[13px] text-slate-500 leading-relaxed flex-1">{pillar.desc}</p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-primary-blue uppercase tracking-wider">{pillar.metric}</span>
                  <span className="material-symbols-outlined text-primary-blue text-base" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. FEATURED PRODUCTS — Arched Stadium / Capsule Cards (Matching Our Products Page)
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-4 border-b border-slate-200/80 pb-6">
            <div>
              <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-1">
                Water Zone Collection
              </span>
              <h2 className="text-[32px] lg:text-[44px] font-normal text-slate-900 tracking-tight leading-tight">
                Explore Flagship Purification Systems
              </h2>
            </div>
            <Link
              href="/our-products"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#18263E] text-white text-[13px] font-bold hover:bg-[#111c2e] transition-colors shrink-0"
            >
              <span>View Full Catalog</span>
              <span className="material-symbols-outlined text-base">north_east</span>
            </Link>
          </div>

          {/* Stadium / Arched Capsule Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                href="/our-products"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4B. YOUTUBE VIDEO CARDS — WATER PURIFIER INSTALLATIONS
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F4F8FF] py-20 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-600 font-label-sm text-[11px] uppercase tracking-wider font-bold mb-3">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                Real Field Deployments • YouTube Channel
              </div>
              <h2 className="text-[32px] lg:text-[42px] font-normal text-[#0F0F0F] tracking-tight leading-tight">
                Water Purifier Installation Demonstrations
              </h2>
              <p className="text-[15px] text-slate-500 mt-2 max-w-2xl leading-relaxed">
                Watch certified Water Zone engineers execute precision under-sink installations,
                multimedia sand-bed plant assemblies, and live TDS spectrometer quality testing across Coimbatore.
              </p>
            </div>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-red-600 hover:bg-red-700 text-white text-[13px] font-bold rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>Watch More on YouTube</span>
            </a>
          </div>

          {/* YouTube Video Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INSTALLATION_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-primary-blue hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Video Thumbnail with YouTube Red Play Button */}
                <div
                  className="relative w-full aspect-video bg-slate-900 cursor-pointer overflow-hidden"
                  onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />

                  {/* YouTube Badge Top Left */}
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm flex items-center gap-1 shadow-sm">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    YouTube
                  </div>

                  {/* Video Duration Badge Bottom Right */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[11px] font-bold px-2 py-0.5 rounded-sm shadow-sm">
                    {video.duration}
                  </div>

                  {/* Center YouTube Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-600 group-hover:bg-red-700 text-white flex items-center justify-center shadow-2xl group-hover:scale-115 transition-transform duration-300">
                      <svg className="w-6 h-6 fill-current translate-x-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Video Info Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location & Views Badge */}
                    <div className="flex items-center justify-between text-[12px] text-slate-500 mb-2">
                      <span className="flex items-center gap-1 text-primary-blue font-semibold">
                        <span className="material-symbols-outlined text-[15px]">location_on</span>
                        {video.location}
                      </span>
                      <span className="text-slate-400">{video.views}</span>
                    </div>

                    <h3
                      className="font-bold text-[17px] text-[#0F0F0F] group-hover:text-primary-blue transition-colors leading-snug mb-2 cursor-pointer"
                      onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                    >
                      {video.title}
                    </h3>

                    <p className="text-[13px] text-slate-500 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  {/* Card Action Link */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActiveVideo({ title: video.title, url: video.youtubeEmbedUrl })}
                      className="inline-flex items-center gap-1.5 text-[12px] font-bold text-primary-blue hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <span>Play Installation Video</span>
                      <span className="material-symbols-outlined text-sm">play_circle</span>
                    </button>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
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
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 bg-[#0F0F0F] text-white border-b border-white/10">
              <span className="text-[14px] font-bold truncate max-w-xl">{activeVideo.title}</span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={activeVideo.url}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════
          5. WHY CHOOSE US — Alternating Dark Section
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#0F0F0F] py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] font-bold text-[#60A5FA] uppercase tracking-widest block mb-2">
              Why Choose Us?
            </span>
            <h2 className="text-[32px] lg:text-[42px] font-bold text-white tracking-tight leading-tight">
              Built on Service. Backed by Expertise.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.title}
                className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary-blue/10 hover:border-primary-blue/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-blue/20 flex items-center justify-center text-[#60A5FA] mb-5 group-hover:bg-primary-blue group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <h3 className="text-[17px] font-bold text-white mb-2">{item.title}</h3>
                <p className="text-[13px] text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. COMPARISON TABLE
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F4F8FF] py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold text-primary-blue uppercase tracking-widest block mb-2">
              Laboratory Benchmarking
            </span>
            <h2 className="text-[32px] lg:text-[42px] font-bold text-[#0F0F0F] tracking-tight leading-tight">
              The Molecular Distinction
            </h2>
            <p className="text-[15px] text-slate-500 mt-3">
              Compare municipal supply and consumer pitcher filters against Water Zone&apos;s 9-Stage Molecular architecture.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-slate-200 shadow-sm">
            <table className="w-full text-left min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 px-6 text-[12px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50">Parameter</th>
                  <th className="py-4 px-6 text-[12px] font-bold text-slate-600 uppercase tracking-wider bg-slate-50">Tap Water</th>
                  <th className="py-4 px-6 text-[12px] font-bold text-slate-600 uppercase tracking-wider bg-slate-50">Carbon Filter</th>
                  <th className="py-4 px-6 text-[12px] font-bold text-white uppercase tracking-wider bg-primary-blue">Water Zone 9-Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["TDS (Total Dissolved Solids)", "220–480 PPM", "170–320 PPM", "002–008 PPM (True Pure)"],
                  ["PFAS & Forever Chemicals", "Frequent Detection", "Partial ~40% Reduction", ">99.8% Removal (NSF P473)"],
                  ["Microplastics (<5mm)", "Unfiltered Ingestion", "Traps Large Particles Only", "100% Interception (0.0001µm)"],
                  ["Mineral Profile & pH", "Uncontrolled 6.5–7.2", "Depletes / Acidic Shift", "Biomineral Calibrated 8.2 pH"],
                  ["Disinfection Byproducts", "Chlorine & THMs", "Chlorine Taste Only", "Absolute Zero Residual Odor"],
                ].map(([param, tap, pitcher, wz]) => (
                  <tr key={param} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-6 text-[14px] font-semibold text-[#0F0F0F]">{param}</td>
                    <td className="py-4 px-6 text-[13px] text-red-500">{tap}</td>
                    <td className="py-4 px-6 text-[13px] text-slate-500">{pitcher}</td>
                    <td className="py-4 px-6 text-[13px] font-bold text-primary-blue bg-[#EBF2FF]">{wz}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. SAVINGS CALCULATOR
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-20">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
          <HouseholdCalculator />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          8. TESTIMONIAL SPOTLIGHT
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#F4F8FF] py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 lg:p-12 shadow-sm">
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  alt="Satisfied Water Zone customer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoKR1ehujqUmRmgNjKqqI_zahxk4u62wIxXUpizG7_YUIRaXaUq5AdOda8pzOd6JsJgK3AALGoyXXLNDEW5WRJqMRWesqsk91eoeD7Ge-6_mL-hPibUC_T-6PhRcLOAQ8h3v31GeZZqVBs9Z_6pvNY58S3X5_cgG3qaSv_zdhXKNd6N6jCr4qq_q6BelRbZ3homkpQLI2zyLkCR225i9eTTFUzUmF_1OKiD_b_Gc"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="flex items-center gap-1 text-primary-blue mb-4">
                {[...Array(5)].map((_, idx) => (
                  <span key={idx} className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
              </div>
              <blockquote className="text-lg sm:text-[22px] lg:text-[28px] font-semibold text-[#0F0F0F] leading-snug tracking-tight mb-6">
                "Water Zone fundamentally elevated how our family lives and cooks. The sheer crispness
                makes bottled water taste lifeless. The undercounter Aura system is completely silent
                and seamlessly integrated."
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-blue">
                  <img
                    alt="Julian and Katherine Vance"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOlTyAaBjmfzfb6A3sJW-4hdS2EkXgjHg8E2GlYgLo9l824HVdE3SqtkTvmDLyncoFGSw2Sf7nva7lMi4tfBF2X0_3RpEL_obxMgzPca5lGN7FoeIAuzQmkYnFEEwOohK87mp4h95VRW3yjgqOJyGAcYd8KD7FHmPeG705uJhHbGTnggZQScv2tA21QTbL--Fs-ejWOs7HJtq9Vn7O1Vuo_ROxclmPUNOV_h0kMTY"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-[15px] font-bold text-[#0F0F0F]">Julian &amp; Katherine Vance</div>
                  <div className="text-[12px] text-slate-500">Residential Designers • Verified Installation</div>
                </div>
              </div>
              <div className="mt-6">
                <Link href="/testimonials" className="inline-flex items-center gap-2 text-[13px] font-semibold text-primary-blue hover:text-blue-700 transition-colors">
                  Read More Reviews
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          9. FULL-WIDTH CTA BANNER
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-primary-blue py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            <div className="text-center lg:text-left max-w-2xl">
              <span className="text-[11px] font-bold text-blue-200 uppercase tracking-widest block mb-2">
                Municipal &amp; Borewell Analysis Program
              </span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[42px] font-bold text-white tracking-tight leading-tight mb-3">
                Schedule a Free On-Site Water Quality Test
              </h2>
              <p className="text-sm sm:text-[15px] text-blue-100 leading-relaxed">
                Our certified technicians provide comprehensive spectrometer readings for TDS, hardness,
                heavy metals, and chlorine at zero cost.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact-us#schedule"
                className="w-full sm:w-auto text-center px-8 py-3.5 sm:py-4 bg-white text-primary-blue text-[14px] font-bold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
              >
                Book On-Site Water Test
              </Link>
              <Link
                href="/our-products"
                className="w-full sm:w-auto text-center px-8 py-3.5 sm:py-4 bg-transparent border-2 border-white text-white text-[14px] font-bold rounded-lg hover:bg-white/10 transition-colors"
              >
                View All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
