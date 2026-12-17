"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import HeroSectionDemo from "@/components/ui/hero-01-utils/hero";
import ProductCard, { PRODUCTS } from "@/components/ProductCard";
import IiRosHomeSection from "@/components/IiRosHomeSection";
import { CircularTestimonials } from "@/components/ui/circular-testimonials";
import AppleCardCarousel, {
  type AppleCardItem,
} from "@/components/ui/carousel-08";
import WorkStepsStack from "@/components/WorkStepsStack";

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

    image:
      "https://5.imimg.com/data5/SELLER/Default/2020/8/BW/SR/VH/61354841/uv-purification-systems-500x500.jpg",
    desc: "UV Water Purifiers use a high power 11W UV lamp to harness the power of UV to disinfect water and make it free of deadly bacteria and viruses.",
  },
  {
    title: "RO Water Purifier",

    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAg3_jjg9JeFF5Z3FRXYIbfBpq_sbHdFIREpu39NtWlNRavfQAOtrok-1tftsTzuS2N7ReLjSCdFsWHNTd25SzyTffhOjPh4nb13IRLutWeuElm7yZ53V65UJyCSWSzrbKEC28J5zVpxioMSoLxWk0prczgl9-NkvuoxE-84w0LGcscSMo_M8raZDU7MuEqnm2B1QFR2GkVwaLKB4ZCj3nN4FihauJ4rNUh_ILuby4",
    desc: "RO water purifiers are based on patented Mineral RO technology that uses double purification to combine Reverse Osmosis (RO) and Ultraviolet (UV) / Ultra Filtration (UF) in a multistage filtration process.",
  },
  {
    title: "Nano Water Conditioner",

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
    tag: "Specialised",
    title: "Other Water Treatment Solutions",
    desc: "UV purification, demineralisation, water dispensers, electro-magnetic water conditioners and specialised purification technologies.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT61eWi8SQkWxx_BYWXaUgU2bF9HKwfZbjYu78-SQANLcy7kY4wA3MwOiy6&s=10",
    alt: "Specialised UV, demineralisation and water dispenser systems",
    layout: "split" as const,
  },
  {
    tag: "Residential",
    title: "Residential Water Conditioning",
    desc: "Salt-free IIROS conditioning for homes, villas and apartments—eliminating hard-water scale on taps, showers, geysers and appliances while keeping skin and hair softer.",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop",
    alt: "Modern residential bathroom and clean domestic water fixtures",
    layout: "split" as const,
  },
  {
    tag: "Agricultural",
    title: "Agricultural & Irrigation Solutions",
    desc: "Non-invasive water conditioning for farms and borewells—keeping drip emitters clear, softening compacted soil layers, accelerating germination and reducing farm water demand.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=900&auto=format&fit=crop",
    alt: "Green agricultural farmland irrigated cleanly with conditioned water",
    layout: "split" as const,
  },
];

const SOLUTION_SLIDES = SOLUTIONS.map((item) => ({
  name: item.title,
  designation: `${item.tag} • Water Zone System`,
  quote: item.desc,
  src: item.image,
}));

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
    id: "reel-1705149487921466",
    reelUrl: "https://www.facebook.com/reel/1705149487921466",
    youtubeEmbedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1705149487921466&autoplay=true&show_text=false&width=480&t=0",
    thumbnail: "/shorts/reel-1.jpg",
    title: "IIROS Water Imploder Franchise Business Opportunity",
    location: "Water Zone • Coimbatore",
    duration: "01:00",
    views: "Facebook Reel",
    description:
      "Explore franchise partnership opportunities with IIROS Water Imploder India and bring chemical-free water conditioning to your region.",
  },
  {
    id: "reel-1836543177353474",
    reelUrl: "https://www.facebook.com/reel/1836543177353474",
    youtubeEmbedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1836543177353474&autoplay=true&show_text=false&width=480&t=0",
    thumbnail: "/shorts/reel-2.jpg",
    title: "IIROS Water Imploder – Dr. Alagesan Live Customer Feedback",
    location: "Coimbatore Customer Story",
    duration: "01:15",
    views: "Facebook Reel",
    description:
      "Dr. Alagesan shares firsthand experience with IIROS Water Imploder for managing hard-water challenges and everyday water quality.",
  },
  {
    id: "reel-1420693353496359",
    reelUrl: "https://www.facebook.com/reel/1420693353496359",
    youtubeEmbedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1420693353496359&autoplay=true&show_text=false&width=480&t=0",
    thumbnail: "/shorts/reel-3.jpg",
    title: "Why Water Quality Matters in Poultry Farming – IIROS Solution",
    location: "Agricultural & Farm Sector",
    duration: "01:05",
    views: "Facebook Reel",
    description:
      "Chemical-free hard-water scale management for borewell and poultry farm water pipelines using IIROS Water Imploder.",
  },
  {
    id: "reel-2009952679676744",
    reelUrl: "https://www.facebook.com/reel/2009952679676744",
    youtubeEmbedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2009952679676744&autoplay=true&show_text=false&width=480&t=0",
    thumbnail: "/shorts/reel-4.jpg",
    title: "Understanding Water Quality & IIROS Water Testing",
    location: "Tatabad, Coimbatore",
    duration: "01:10",
    views: "Facebook Reel",
    description:
      "How water testing and electromagnetic water conditioning help select the right treatment approach for hard water.",
  },
  {
    id: "reel-3459998087504443",
    reelUrl: "https://www.facebook.com/reel/3459998087504443",
    youtubeEmbedUrl:
      "https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3459998087504443&autoplay=true&show_text=false&width=480&t=0",
    thumbnail: "/shorts/reel-5.jpg",
    title: "Smart Solution for Hard Water Problems – IIROS Imploder",
    location: "Residential & Commercial",
    duration: "01:05",
    views: "Facebook Reel",
    description:
      "Live walkthrough on tackling hard-water scaling across home and multi-application water systems with IIROS Water Imploder.",
  },
];

const SHORTS_CARDS: AppleCardItem[] = INSTALLATION_VIDEOS.map((video) => ({
  id: video.id,
  category: video.location,
  title: video.title,
  src: video.thumbnail,
  alt: video.title,
}));

export default function HomePage() {
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    url: string;
    externalUrl?: string;
  } | null>(null);
  return (
    <div className="wz-page-col wz-home-page">

      {/* ═══════════════════════════════════════════
          1. HERO SECTION (MAIN BANNER)
          ═══════════════════════════════════════════ */}
      <HeroSectionDemo />

      {/* ═══════════════════════════════════════════
          2. COIMBATORE'S TRUSTED WATER PARTNER — CLEAN CIRCULAR STATS
          ═══════════════════════════════════════════ */}
      <section className="w-full border-b border-slate-200/80 bg-white py-16 sm:py-22">
        <div className="wz-container">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-medium tracking-tight text-[#0f172a] sm:text-3xl">
              Coimbatore&apos;s Trusted Water Partner
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Transforming water quality across homes, farms, and industries
              with 15+ years of purification excellence in Coimbatore.
            </p>
            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-px w-48 bg-slate-200"
            />
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-4">
            {COUNTER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="group flex flex-col items-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#02318d] text-white shadow-[0_10px_22px_-8px_rgba(2,49,141,0.45)] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#e59855] group-hover:shadow-[0_12px_24px_-8px_rgba(229, 152, 85,0.45)]">
                  <span
                    className="material-symbols-outlined wz-ic-24"
                    aria-hidden="true"
                  >
                    {stat.icon}
                  </span>
                </div>

                <span className="mt-4 text-xl font-extrabold tracking-tight text-[#0f172a] sm:text-2xl">
                  <AnimatedCounter end={stat.value} />+
                </span>
                <span className="mt-1 text-xs font-medium text-slate-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2B. INTRODUCTION SECTION — EDITORIAL COLLAGE STYLE
          ═══════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden border-b border-slate-200/80 bg-[#fafafa] py-16 sm:py-24">
        {/* Right-Edge Subtle Vertical Watermark Typography */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/2 hidden -translate-y-1/2 -rotate-90 select-none text-[5.25rem] font-black uppercase tracking-[0.14em] text-slate-900/[0.04] lg:block"
        >
          WATER ZONE
        </span>

        <div className="wz-container relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Typography & Zero-Radius Corporate Actions */}
            <div className="flex flex-col lg:col-span-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#e59855]">
                Since 2011 &bull; Coimbatore HQ
              </span>

              <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-[#1e293b] sm:text-4xl lg:text-[2.75rem]">
                Your Trusted Partner in{" "}
                <span className="text-[#02318d]">Water Treatment Solutions</span>
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                <p>
                  Water is essential to life, health and every successful
                  business. At Water Zone, we are committed to making clean,
                  safe and quality water accessible through innovative
                  purification and treatment technologies.
                </p>
                <p>
                  Based in Coimbatore, we engineer end-to-end solutions across
                  residential, agricultural, commercial and industrial
                  applications—from domestic drinking purifiers to commercial RO
                  plants and salt-free water conditioning.
                </p>
              </div>

              {/* Minimalist Hairline Sector Strip */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-slate-200 py-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-bold text-[#02318d]">Residential</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    Domestic RO &amp; salt-free home conditioning
                  </p>
                </div>
                <div className="sm:border-l sm:border-slate-200 sm:pl-4">
                  <p className="text-xs font-bold text-[#d97724]">Agricultural</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    Drip-line protection &amp; farm yield care
                  </p>
                </div>
                <div className="sm:border-l sm:border-slate-200 sm:pl-4">
                  <p className="text-xs font-bold text-[#0f172a]">
                    Commercial &amp; Industrial
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    Custom RO &amp; high-capacity utility plants
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/about-us"
                  className="wz-btn-primary px-6 py-3.5 text-xs uppercase tracking-[0.1em]"
                >
                  <span>Discover More</span>
                  <span className="material-symbols-outlined wz-ic-15" aria-hidden="true">
                    open_in_new
                  </span>
                </Link>
                <Link
                  href="/contact-us#schedule"
                  className="wz-btn-outline px-6 py-3.5 text-xs uppercase tracking-[0.1em]"
                >
                  <span>Book Free Water Test</span>
                </Link>
              </div>
            </div>

            {/* Right Staggered Dual-Framed Editorial Photo Collage */}
            <div className="relative pt-8 sm:pt-10 lg:col-span-6 lg:pr-6">
              {/* Larger Right Portrait Framed Image */}
              <div className="relative ml-auto w-[84%] border-[6px] border-white bg-white shadow-[0_24px_56px_-14px_rgba(2,49,141,0.18)] sm:w-[78%]">
                <img
                  alt="Water Zone Purification and Treatment Systems in Coimbatore"
                  src="/water-purifier-plant.jpg"
                  className="aspect-[4/4.5] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              {/* Smaller Overlapping Top-Left Framed Inset Photo */}
              <div className="absolute left-0 top-0 z-10 w-[39%] border-[6px] border-white bg-white shadow-[0_18px_40px_-10px_rgba(15,23,42,0.22)] sm:w-[36%]">
                <img
                  alt="IIROS Non-Contact Water Conditioning Technology"
                  src="/iiros-super-hybrid-imploder.jpg"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2C. CORE WATER PURIFICATION TECHNOLOGIES
          ═══════════════════════════════════════════ */}
      <section className="wz-tech-sec">
        <div className="wz-container">
          <div className="wz-sec-head-center">
            <span className="wz-eyebrow">Pure Water Engineering</span>
            <h2 className="wz-sec-h2">Core Water Treatment Solutions</h2>
          </div>

          <div className="wz-tech-grid mt-8">
            {CORE_WATER_TECHNOLOGIES.map((item, idx) => (
              <article key={item.title} className="wz-tech-card">
                <div className="wz-brush-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="wz-brush-img"
                  />
                </div>

                <span className="mb-2 inline-block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#d97724]">
                  Technology 0{idx + 1}
                </span>

                {/* Title */}
                <h3 className="wz-tech-title">{item.title}</h3>

                {/* Description */}
                <p className="wz-tech-desc">{item.desc}</p>
              </article>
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
            <h2 className="wz-sec-h2">
              Comprehensive Water Treatment Solutions
            </h2>
          </div>

          <div className="mt-8 rounded-2xl bg-[#f4f8ff] p-4 sm:p-8 lg:p-12">
            <CircularTestimonials
              testimonials={SOLUTION_SLIDES}
              autoplay={true}
              colors={{
                name: "#02318d",
                designation: "#e59855",
                testimony: "#334155",
                arrowBackground: "#02318d",
                arrowForeground: "#ffffff",
                arrowHoverBackground: "#e59855",
              }}
              fontSizes={{
                name: "28px",
                designation: "14px",
                quote: "18px",
              }}
            />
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
          4B. OUR SHORTS — APPLE CARD CAROUSEL
          ═══════════════════════════════════════════ */}
      <section className="wz-yt-sec">
        <AppleCardCarousel
          heading="Our Shorts"
          cards={SHORTS_CARDS}
          onCardSelect={(card) => {
            const matched = INSTALLATION_VIDEOS.find((v) => v.id === card.id);
            if (matched) {
              setActiveVideo({
                title: matched.title,
                url: matched.youtubeEmbedUrl,
                externalUrl: matched.reelUrl,
              });
            }
          }}
        />
      </section>


      {/* Shorts Video Modal Player */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Our Shorts Video Player"
          className="wz-vmodal-backdrop"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="wz-vmodal-card !w-[min(92vw,calc(82vh*9/16))] !max-w-[480px] !border-0 !bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wz-vmodal-head !border-b-0 !bg-black/95 !px-4 !py-3">
              <span className="wz-vmodal-title">{activeVideo.title}</span>
              <div className="flex shrink-0 items-center gap-2">
                {activeVideo.externalUrl && (
                  <a
                    href={activeVideo.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-white/25 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    <span>Facebook</span>
                    <span className="material-symbols-outlined wz-ic-13" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="wz-vmodal-close"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="wz-vmodal-player !aspect-[9/16] !w-full">
              <iframe
                key={activeVideo.url}
                src={activeVideo.url}
                title={activeVideo.title}
                scrolling="no"
                className="wz-vmodal-iframe"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════
          6. HOW WE WORK — STACKED SCROLLING CARDS
          ═══════════════════════════════════════════ */}
      <WorkStepsStack
        heading="From Water Analysis to the Right Solution"
        steps={WORK_STEPS}
      />

      {/* ═══════════════════════════════════════════
          7. OUR COMMITMENT — ENHANCED CORPORATE SHOWCASE
          ═══════════════════════════════════════════ */}
      <section className="wz-home-commit-sec py-16 sm:py-20">
        <div className="wz-container">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#ffffff] via-[#f8fafc] to-[#fcf3ea]/45 p-6 shadow-[0_24px_60px_-20px_rgba(2,49,141,0.12)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Left Copy, Commitment Pillars & CTA */}
            <div className="flex flex-col lg:col-span-7">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#e59855]" aria-hidden="true" />
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#02318d]">
                  Our Commitment
                </span>
              </div>

              <h2 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl">
                Better Water Today.{" "}
                <span className="text-[#02318d]">A Better Tomorrow.</span>
              </h2>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                <p>
                  At Water Zone, our commitment goes beyond supplying water
                  purification equipment. We aim to contribute to healthier
                  living, efficient industrial operations and responsible water
                  management.
                </p>
                <p>
                  Through continuous improvement, appropriate technologies and
                  customer-focused service, we strive to make water treatment
                  more accessible, reliable and sustainable.
                </p>
              </div>

              {/* 3 Commitment Pillars */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div className="border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <span
                    className="material-symbols-outlined wz-ic-20 text-[#02318d]"
                    aria-hidden="true"
                  >
                    health_and_safety
                  </span>
                  <p className="mt-2 text-xs font-bold text-[#0f172a]">
                    Healthier Living
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                    Clean, mineral-balanced drinking water for families.
                  </p>
                </div>

                <div className="border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <span
                    className="material-symbols-outlined wz-ic-20 text-[#d97724]"
                    aria-hidden="true"
                  >
                    precision_manufacturing
                  </span>
                  <p className="mt-2 text-xs font-bold text-[#0f172a]">
                    Efficient Operations
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                    Reliable, scale-free performance across commercial plants.
                  </p>
                </div>

                <div className="border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <span
                    className="material-symbols-outlined wz-ic-20 text-[#02318d]"
                    aria-hidden="true"
                  >
                    eco
                  </span>
                  <p className="mt-2 text-xs font-bold text-[#0f172a]">
                    Sustainable Future
                  </p>
                  <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                    Low-waste conditioning built for responsible water care.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/about-us"
                  className="wz-btn-primary px-6 py-3 text-xs uppercase tracking-[0.08em]"
                >
                  <span>Explore Our Vision</span>
                  <span
                    className="material-symbols-outlined wz-ic-15"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/contact-us#schedule"
                  className="wz-btn-outline px-6 py-3 text-xs uppercase tracking-[0.08em]"
                >
                  <span>Schedule Consultation</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Showcase Card */}
            <div className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_22px_52px_-16px_rgba(2,49,141,0.2)] ring-1 ring-slate-200">
                <img
                  alt="Clean water and responsible water treatment commitment"
                  src="https://m.media-amazon.com/images/I/41oCWtsZnNL._AC_UF1000,1000_QL80_.jpg"
                  className="aspect-[4/4.2] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#d97724]">
                      Water Zone Promise
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#0f172a]">
                      Accessible &bull; Reliable &bull; Sustainable
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef4ff] text-[#02318d]">
                    <span
                      className="material-symbols-outlined wz-ic-20"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                  </span>
                </div>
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
          8B. IIROS WATER IMPLODER SHOWCASE (ADDED)
          ═══════════════════════════════════════════ */}
      <IiRosHomeSection />

      {/* ═══════════════════════════════════════════
          9. CALL-TO-ACTION SECTION
          ═══════════════════════════════════════════ */}
      <section className="wz-cta-sec">
        <div className="wz-container">
          <div className="wz-cta-inner">
            <div className="wz-cta-copy">
              <span className="wz-cta-eyebrow">
                Water Zone &bull; Smart Water Management
              </span>
              <h2 className="wz-cta-h2">
                Let&apos;s Find the Right Water Solution for You
              </h2>
              <p className="wz-cta-desc">
                Whether you need a drinking water purifier for your home, an
                industrial RO plant for your business or an advanced solution for
                hard-water conditioning, Water Zone is ready to assist.
              </p>
              <p className="wz-cta-desc wz-cta-desc-gap">
                Connect with our team today and take the first step towards
                smarter water management.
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
