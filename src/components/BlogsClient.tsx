"use client";

import { useState } from "react";

interface Article {
  id: string;
  category: "science" | "wellness" | "tech" | "eco" | "architecture";
  categoryLabel: string;
  date: string;
  readTime: string;
  impactScore: number;
  title: string;
  excerpt: string;
  initials: string;
  author: string;
  image: string;
  fullText: string;
}

const CATEGORIES = [
  { id: "all", label: "All Dispatch" },
  { id: "science", label: "Water Science" },
  { id: "wellness", label: "Health & Wellness" },
  { id: "tech", label: "Filter Technology" },
  { id: "eco", label: "Environmental Impact" },
  { id: "architecture", label: "Home Architecture" },
] as const;

const ARTICLES: Article[] = [
  {
    id: "alkaline-vs-ro",
    category: "science",
    categoryLabel: "Water Science",
    date: "Nov 02, 2024",
    readTime: "5 min read",
    impactScore: 94,
    title: "Alkaline vs Remineralized RO Water: Debunking the Myths",
    excerpt:
      "Does a 9.5 pH actually boost cellular hydration, or does optimal gastric bioavailability rely strictly on bioavailable ionic magnesium? An in-depth clinical analysis.",
    initials: "MK",
    author: "Dr. Marcus Kwan",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoTF08hKzVARish2y7phiHDga8Z1RisogcLt1rj4kbH4At3HIwj2y9NH-dhwwkanJWV-prCpPmbRV1vuzxgBM8ZZ7xkxX7q_hnP1ugFnbNE_nO1UG26_Ubj5Id6EqloaSGeaXzGMDKHWOn18m7u97_db6aNrgFQZ5VtFw65iLUO3xyJiELS2dtFSGpKVImd6Bl3sZDZaVG8cvIXbBImDr3dlCOOdKJgcnMe7g6ZQA",
    fullText:
      "Artificially ionized high-pH water loses its alkalinity buffer upon contact with gastric acid. By contrast, remineralized reverse osmosis water calibrated to 7.8–8.2 pH via natural maifanite and magnesium-calcium beds delivers stable ionic electrolytes that directly support cellular uptake and cardiovascular hydration.",
  },
  {
    id: "specialty-coffee",
    category: "wellness",
    categoryLabel: "Health & Wellness",
    date: "Oct 28, 2024",
    readTime: "6 min read",
    impactScore: 89,
    title:
      "How Pure Water Elevates Specialty Coffee Extraction: A Barista's Deep Dive",
    excerpt:
      "Why 150 TDS water with exact bicarbonate-to-calcium ratios unlocks the delicate floral aromatics of Geisha beans while eliminating harsh chloramines.",
    initials: "SL",
    author: "Soren Lindqvist",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1LxoQP5hJdsL6zNf5u1DoxN2J4aqqqTvi4sx1nZARxppj62oPj663J1j4O9Gz7v8DL7g05GhxlnQ-UxBRl30e0CJ5KXb06vcOTmk6sFGVL1ljbUuLHpRV5bvN0YiVOODVpI2N9N15bFGQJuaGVcO6sTbeY481fgjXG8Z-k0bSBUQ-4l7CGJQ08UEXGoftpflcuJZzPdsdLPc7xgo68gf2yLyHilArwE7qJuaYnvA",
    fullText:
      "Coffee is 98.5% water. Excessive carbonate hardness mutes bright organic acids, while zero-mineral distilled water yields hollow, astringent shots. Water Zone's dual mineral gate targets 40–65 ppm magnesium hardness and 35 ppm alkalinity buffer for competition-grade extraction.",
  },
  {
    id: "city-water-report",
    category: "science",
    categoryLabel: "Water Science",
    date: "Oct 22, 2024",
    readTime: "7 min read",
    impactScore: 97,
    title:
      "How to Check Your City's Water Quality Report and What the Numbers Actually Mean",
    excerpt:
      "Consumer Confidence Reports (CCRs) frequently mask seasonal trihalomethane spikes behind annual rolling averages. Learn to decode the raw parts-per-billion metrics.",
    initials: "EV",
    author: "Dr. Elena Vance",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBFvwMaxtsai7Frj5YnqlnDJpsYQhwc0JRJPrs1B5XKC9cD72dCNu9OHaoWQ2EuLVQlRkMre8LIvpxvOfCHFymUOS5SE3vToJACIJOCj6V2rz2Qo-SYn7gJ5bqz3BMEVpzigAs6O-IN5yvwO_4FuwR14Tijsc3ABzZnN4F1N3lTk7xkR-utKPdj8qqNb1OFTvfYsn6KgtOyIWiOb502-w6eYvg1fj5Blu0VILXpZHw",
    fullText:
      "Municipal utilities report legal compliance against EPA Maximum Contaminant Levels (MCLs), which often lag behind modern toxicological thresholds—particularly for PFAS and haloacetic acids. Always examine the peak detected range rather than the annual mean.",
  },
  {
    id: "bottled-water-cost",
    category: "eco",
    categoryLabel: "Environmental Impact",
    date: "Oct 18, 2024",
    readTime: "4 min read",
    impactScore: 91,
    title:
      "The Hidden Environmental Cost of Bottled Water: 5 Shocking Statistics",
    excerpt:
      "It takes 3 liters of freshwater and 250 grams of petroleum crude simply to produce, bottle, and transport a single liter of commercial branded water.",
    initials: "AL",
    author: "Aria Leclair",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZDc-l2Z7C8VAyA5AnSlteJT4FE9ov2Xu4cAzFMv1Y2EN3qhKigDoCTeSxVcqKxu7MhnnKM72UATMvxybqxmlPCGlzYLUb-aP9efqAJCH4A043zIsGMcWXKjds2wGZPXCEz8cN3sCWURBscUCrAMLCssRByYIzW3MuHrwjwM6Wcew7gGtgGSMobO66e4lwWyrh3YnN_bnknaSAxzeGTFHF6U4_v_64xKA-iGymcm0",
    fullText:
      "Beyond landfill accumulation, thermal cycling during freight transit causes PET bottles to shed hundreds of thousands of nanoplastic particles per liter directly into the water. Point-of-use molecular RO eliminates both plastic waste and bottle-leached microplastics.",
  },
  {
    id: "undercounter-vs-countertop",
    category: "architecture",
    categoryLabel: "Home Architecture",
    date: "Oct 11, 2024",
    readTime: "6 min read",
    impactScore: 86,
    title:
      "Undercounter vs Countertop Water Purifiers: Which Fits Your Kitchen Lifestyle?",
    excerpt:
      "Evaluating mechanical footprint, acoustic isolation, and direct manifold integration for custom cabinetry versus plug-and-play minimalist dispensers.",
    initials: "RH",
    author: "Rowan Hayes",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfAuxuO3xfHot9iZi9lcyza-EDq42zBKsTJrLqZ4ALC7auuqkGVTlI0s8d0AMj4STq1W0mQBU-RfDlRF7iueUzVF-jqWoSFmlCS1Gt6Z1f8sutEhgEX0wCozLrWG7JjSo_lZeqOU4NTH9egiAYGwxT-m8KUMEOn0skzri-lLdEO_sAQl_R28R7ljbsQR53GdoWGfakhxur8IRwfEiiDAL4-6zao4-V5VuPrKqlIw",
    fullText:
      "For owned residences and custom stone islands, tankless undercounter systems like the Aura Pro preserve clean sightlines with zero countertop clutter. For apartments, rentals, or home offices, the Vortex Touch delivers instant hot and chilled pure water with zero plumbing modifications.",
  },
  {
    id: "winterizing-system",
    category: "tech",
    categoryLabel: "Filter Technology",
    date: "Oct 05, 2024",
    readTime: "9 min read",
    impactScore: 84,
    title: "Winterizing and Maintaining Your Home Water Purification System",
    excerpt:
      "How sub-ambient baseline temperatures alter membrane viscosity and osmotic throughput, accompanied by our master seasonal sanitization protocol.",
    initials: "MK",
    author: "Dr. Marcus Kwan",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2_qtVRvwI8WmUjkm1eH23n_TaLO3QyL3PfIw4sR5BwlVpJYiKKZD8odH0AFp66wskTwTp1x9l0E81vJQFBHeKFAaOfWx9A2LtTcQCJyyuSZV5LXY2mAw-AAkPoNaAhaB0n3WQH9tNPdfktrxVi1Q7qNZ9PFSHP-1fuRMT-6Cj9LLNcMOPhm6aUYQw7rSjBtGpBoGk-mVPw1yRIeKcYaii5_ldk2GFOZMKTuXdtKo",
    fullText:
      "Cold winter municipal feed water increases water viscosity, slightly reducing passive permeate flow. Water Zone's variable-speed booster pumps automatically compensate pressure to keep flow at 2.1 L/min year-round while our app tracks exact volumetric cartridge saturation.",
  },
];

const TAGS = [
  "#ForeverChemicals",
  "#TotalDissolvedSolids",
  "#CellularOsmosis",
  "#Microplastics",
  "#Remineralization",
  "#KitchenArchitecture",
  "#NSFStandards",
];

export default function BlogsClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState<"recent" | "impact">("recent");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [digestEmail, setDigestEmail] = useState("");
  const [digestSubmitted, setDigestSubmitted] = useState(false);

  const filtered = ARTICLES.filter((a) => {
    const matchesCat = activeCategory === "all" || a.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.categoryLabel.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const sorted =
    sortBy === "impact"
      ? [...filtered].sort((a, b) => b.impactScore - a.impactScore)
      : filtered;

  return (
    <div className="w-full bg-[#f4f8ff]">
      {/* ═══════════════════════════════════════════
          1. EDITORIAL JOURNAL HEADER
          ═══════════════════════════════════════════ */}
      <section className="relative w-full pt-12 pb-10 overflow-hidden bg-gradient-to-b from-[#ebf2ff] via-[#f4f8ff] to-[#f4f8ff] border-b border-slate-200/70">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-primary-blue/10 blur-[110px] pointer-events-none rounded-full" />

        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 text-primary-blue text-[11px] font-bold uppercase tracking-widest shadow-xs">
              <span className="w-2 h-2 rounded-full bg-primary-blue animate-ping" />
              <span>Water Zone Publications</span>
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Volume IV • Issue 24 • Peer-Reviewed Research
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 tracking-tight leading-[1.08] mb-3">
                The Hydration &amp;{" "}
                <span className="text-primary-blue">Purity Journal</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Evidence-based research on drinking water science, mineral
                bioavailability, TDS toxicology, and modern architectural
                purification systems.
              </p>
            </div>

            {/* Search Input Pill */}
            <div className="w-full lg:w-[400px] flex flex-col gap-2">
              <div className="relative flex items-center bg-white border border-slate-200 focus-within:border-primary-blue focus-within:ring-4 focus-within:ring-primary-blue/10 rounded-full shadow-sm px-4 py-2.5 transition-all">
                <span className="material-symbols-outlined text-primary-blue mr-2.5 shrink-0 text-[20px]">
                  search
                </span>
                <input
                  className="w-full bg-transparent text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  placeholder="Search toxicology, RO, minerals..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="text-slate-400 hover:text-slate-800 transition-colors p-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">
                      close
                    </span>
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between px-2 text-[11px]">
                <span className="text-slate-500 font-medium">
                  Showing curated research briefs
                </span>
                <span className="text-primary-blue font-bold">
                  Updated Bi-weekly
                </span>
              </div>
            </div>
          </div>

          {/* Segmented Category Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${isActive
                      ? "bg-primary-blue text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. FEATURED LEAD ARTICLE
          ═══════════════════════════════════════════ */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-10">
        <div className="relative w-full rounded-3xl bg-white border border-slate-200/80 shadow-[0_16px_48px_rgba(2,49,141,0.06)] overflow-hidden transition-all hover:shadow-[0_24px_60px_rgba(2,49,141,0.1)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Image Side */}
            <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] lg:min-h-[480px] overflow-hidden group">
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCgxXUXG8aANK-VJPQi0vhrqi4-DeOQUNuJzpL8BZgs2vkodvfQIa3-ls_gl2pGHPtL8FjJfIumQ3HrBm2HFKUd1n7I2p65GGAbUa7x7oRRK60IrrPRCytXO9EZKUilWtE8tI7vp0AJHFbfuKJTwvX2MXFJaFGac6BleL2QULKNjzYM89723kOjdd-SGk4CIoMtcg977SeDxMIcNPY-CWKH2U4cLCg-8TSTElw7dow')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:hidden" />
              <div className="absolute top-5 left-5 z-10 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-primary-blue text-[11px] font-bold tracking-widest uppercase shadow-sm">
                  Featured Investigation
                </span>
                <span className="px-3 py-1.5 rounded-full bg-primary-blue text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  Toxicology Report
                </span>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="text-primary-blue font-bold tracking-wider uppercase">
                    Water Science
                  </span>
                  <span>•</span>
                  <span>Published Oct 14, 2024</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <span className="material-symbols-outlined text-[15px]">
                      schedule
                    </span>
                    <span>8 min read</span>
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
                  PFAS and Microplastics in Municipal Tap Water: What Modern
                  Homeowners Need to Know in 2025
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3">
                  Per- and polyfluoroalkyl substances (PFAS) persistently elude
                  standard municipal chlorination cycles. Dr. Vance synthesizes
                  five national water basin audits to dissect the physiological
                  toll and the membrane pore-density required for complete
                  particulate rejection.
                </p>

                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 mt-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="material-symbols-outlined text-primary-blue text-base">
                      verified_user
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-slate-900 font-bold">
                      Laboratory Benchmark
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    99.87% elimination of PFOS/PFOA congeners demonstrated when
                    utilizing multi-pass polyamide thin-film composite
                    membranes.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    alt="Dr. Elena Vance"
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 shadow-xs"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuoty6HASk8YAsaujb1wynXQJAhXyhdlknE8iBbG4qtOwuxgYeiA98TLnyyxar41KZFDpyj51O4qBYFc8EY2r7nYYWffN2hnE5V4AR7dWvA5sCk5s1yyI8fbZZrcgOHg0LrAOBmorhz2pDHZpqcXvqYpk2PW2ZcFe4B9zySAgGS0D_Ax73g5uw6TZw0n1jJVvjAYIxXq5SilAki6pwnjK4fb4FzyJv0ZVSJZD1dMA"
                  />
                  <div className="flex flex-col leading-tight">
                    <span className="text-sm font-bold text-slate-900">
                      Dr. Elena Vance
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Lead Toxicologist &amp; Fellow
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedArticle({
                      id: "lead-pfas",
                      category: "science",
                      categoryLabel: "Water Science",
                      date: "Oct 14, 2024",
                      readTime: "8 min read",
                      impactScore: 99,
                      title:
                        "PFAS and Microplastics in Municipal Tap Water: What Modern Homeowners Need to Know in 2025",
                      excerpt:
                        "Per- and polyfluoroalkyl substances (PFAS) persistently elude standard municipal chlorination cycles.",
                      initials: "EV",
                      author: "Dr. Elena Vance",
                      image:
                        "https://lh3.googleusercontent.com/aida-public/AB6AXuCgxXUXG8aANK-VJPQi0vhrqi4-DeOQUNuJzpL8BZgs2vkodvfQIa3-ls_gl2pGHPtL8FjJfIumQ3HrBm2HFKUd1n7I2p65GGAbUa7x7oRRK60IrrPRCytXO9EZKUilWtE8tI7vp0AJHFbfuKJTwvX2MXFJaFGac6BleL2QULKNjzYM89723kOjdd-SGk4CIoMtcg977SeDxMIcNPY-CWKH2U4cLCg-8TSTElw7dow",
                      fullText:
                        "Per- and polyfluoroalkyl substances (PFAS) persistently elude standard municipal chlorination cycles. Across five national water basin audits, thin-film composite reverse osmosis membranes rated at 0.0001 microns achieved 99.87% elimination of PFOS/PFOA congeners and 100% interception of microplastic fibers.",
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold rounded-full shadow-md shadow-primary-blue/20 transition-all cursor-pointer shrink-0"
                >
                  <span>Read Full Article</span>
                  <span className="material-symbols-outlined text-sm">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. CURATED ARTICLE GRID
          ═══════════════════════════════════════════ */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-primary-blue font-bold block">
              Curated Archives
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              Peer-Reviewed Field Studies &amp; Design Notes
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200/80 shadow-xs">
            <span className="text-xs font-medium text-slate-400 pl-3 pr-1">
              Sort:
            </span>
            <button
              type="button"
              onClick={() => setSortBy("recent")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${sortBy === "recent"
                ? "bg-primary-blue text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Most Recent
            </button>
            <button
              type="button"
              onClick={() => setSortBy("impact")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${sortBy === "impact"
                ? "bg-primary-blue text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Highest Impact
            </button>
          </div>
        </div>

        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {sorted.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="flex flex-col rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-primary-blue/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${article.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-primary-blue shadow-xs">
                      {article.categoryLabel}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-[10px] font-bold text-white">
                      Impact {article.impactScore}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-2">
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary-blue transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-xs text-primary-blue font-bold">
                        {article.initials}
                      </span>
                      <span className="text-xs text-slate-700 font-semibold">
                        {article.author}
                      </span>
                    </div>

                    <span className="text-primary-blue group-hover:translate-x-0.5 transition-all inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider">
                      <span>Read</span>
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">
              article
            </span>
            <p className="text-base font-bold text-slate-800">
              No matching articles found
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="mt-4 px-5 py-2 rounded-full bg-primary-blue text-white text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════
          7. ARTICLE READER MODAL
          ═══════════════════════════════════════════ */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close article"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-slate-900 flex items-center justify-center hover:bg-slate-100 cursor-pointer shadow-md"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="h-60 w-full relative bg-slate-100">
              <img
                alt={selectedArticle.title}
                src={selectedArticle.image}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-primary-blue uppercase font-bold tracking-wider">
                <span>{selectedArticle.categoryLabel}</span>
                <span>•</span>
                <span className="text-slate-500">{selectedArticle.date}</span>
                <span>•</span>
                <span className="text-slate-500">{selectedArticle.readTime}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                {selectedArticle.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedArticle.excerpt}
              </p>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                {selectedArticle.fullText}
              </p>
              <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700">
                  By {selectedArticle.author}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Close Brief
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
