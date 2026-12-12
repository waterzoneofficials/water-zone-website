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

  const leadArticle: Article = {
    id: "lead-pfas",
    category: "science",
    categoryLabel: "Water Science",
    date: "Oct 14, 2024",
    readTime: "8 min read",
    impactScore: 99,
    title:
      "PFAS and Microplastics in Municipal Tap Water: What Modern Homeowners Need to Know in 2025",
    excerpt:
      "Per- and polyfluoroalkyl substances persistently elude standard municipal chlorination cycles. Dr. Vance synthesizes five basin audits to examine membrane pore-density.",
    initials: "EV",
    author: "Dr. Elena Vance",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgxXUXG8aANK-VJPQi0vhrqi4-DeOQUNuJzpL8BZgs2vkodvfQIa3-ls_gl2pGHPtL8FjJfIumQ3HrBm2HFKUd1n7I2p65GGAbUa7x7oRRK60IrrPRCytXO9EZKUilWtE8tI7vp0AJHFbfuKJTwvX2MXFJaFGac6BleL2QULKNjzYM89723kOjdd-SGk4CIoMtcg977SeDxMIcNPY-CWKH2U4cLCg-8TSTElw7dow",
    fullText:
      "Per- and polyfluoroalkyl substances (PFAS) persistently elude standard municipal chlorination cycles. Across five national water basin audits, thin-film composite reverse osmosis membranes rated at 0.0001 microns achieved 99.87% elimination of PFOS/PFOA congeners and 100% interception of microplastic fibers.",
  };

  return (
    <div className="wz-blog-page">
      {/* ═══════════════════════════════════════════
          1. JOURNAL HEADER & FEATURED HERO BANNER
          ═══════════════════════════════════════════ */}
      <section className="wz-blog-top-sec">
        <div className="wz-blog-ambient-ring" aria-hidden="true" />

        <div className="wz-container wz-blog-top-inner">
          {/* Breadcrumb Tag Pill Bar */}
          <div className="wz-blog-crumb-bar">
            <span className="wz-blog-crumb-parent">Resources</span>
            <span className="material-symbols-outlined wz-blog-crumb-arrow">
              arrow_forward
            </span>
            <span className="wz-blog-crumb-pill">
              Hydration &amp; Water Science
            </span>
          </div>

          <h1 className="wz-blog-h1">The Hydration &amp; Purity Journal</h1>
          <p className="wz-blog-sub">
            Evidence-based research on drinking water science, mineral
            bioavailability, TDS toxicology, and modern architectural
            purification systems.
          </p>

          {/* Featured Editorial Lead Banner Card */}
          <article
            onClick={() => setSelectedArticle(leadArticle)}
            className="wz-blog-lead-banner"
          >
            <div className="wz-blog-lead-img-wrap">
              <img
                src={leadArticle.image}
                alt={leadArticle.title}
                className="wz-blog-lead-img"
              />
              <div className="wz-blog-lead-overlay" />
            </div>

            <div className="wz-blog-lead-content">
              <h2 className="wz-blog-lead-h2">{leadArticle.title}</h2>
              <p className="wz-blog-lead-mob-excerpt">{leadArticle.excerpt}</p>

              <div className="wz-blog-lead-meta-row">
                <div className="wz-blog-lead-meta-left">
                  {/* Author Block */}
                  <div className="wz-blog-lead-meta-col">
                    <span className="wz-blog-lead-meta-lbl">Written by</span>
                    <div className="wz-blog-lead-author-row">
                      <img
                        alt="Dr. Elena Vance"
                        className="wz-blog-author-img"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuoty6HASk8YAsaujb1wynXQJAhXyhdlknE8iBbG4qtOwuxgYeiA98TLnyyxar41KZFDpyj51O4qBYFc8EY2r7nYYWffN2hnE5V4AR7dWvA5sCk5s1yyI8fbZZrcgOHg0LrAOBmorhz2pDHZpqcXvqYpk2PW2ZcFe4B9zySAgGS0D_Ax73g5uw6TZw0n1jJVvjAYIxXq5SilAki6pwnjK4fb4FzyJv0ZVSJZD1dMA"
                      />
                      <span className="wz-blog-lead-author-name">
                        {leadArticle.author}
                      </span>
                      <span className="wz-blog-lead-mob-dot">•</span>
                      <span className="wz-blog-lead-mob-date">
                        {leadArticle.date}
                      </span>
                    </div>
                  </div>

                  {/* Date Block (Desktop) */}
                  <div className="wz-blog-lead-meta-col wz-blog-lead-date-col">
                    <span className="wz-blog-lead-meta-lbl">Published on</span>
                    <span className="wz-blog-lead-date-val">
                      {leadArticle.date}
                    </span>
                  </div>
                </div>

                {/* File under pills (Desktop) */}
                <div className="wz-blog-lead-meta-col wz-blog-lead-tags-col">
                  <span className="wz-blog-lead-meta-lbl">File under</span>
                  <div className="wz-blog-lead-tag-row">
                    <span className="wz-blog-lead-tag">Water Science</span>
                    <span className="wz-blog-lead-tag">Toxicology</span>
                    <span className="wz-blog-lead-tag">RO Membranes</span>
                    <span className="wz-blog-lead-tag">
                      {leadArticle.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. FEATURED BLOG POSTS & ARCHIVE GRID
          ═══════════════════════════════════════════ */}
      <section id="featured-posts" className="wz-blog-grid-sec">
        <div className="wz-container">
          <div className="wz-blog-grid-head">
            <h2 className="wz-blog-grid-h2">Featured blog posts</h2>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
                setSortBy("recent");
              }}
              className="wz-blog-view-all-btn"
            >
              View all posts
            </button>
          </div>

          {/* Minimal Filter & Search Toolbar */}
          <div className="wz-blog-toolbar">
            <div className="wz-blog-cat-scroll scrollbar-none">
              <div className="wz-blog-cat-pill-group">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`wz-blog-cat-btn ${
                        isActive ? "wz-blog-cat-btn-active" : ""
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="wz-blog-toolbar-right">
              <div className="wz-blog-search-box">
                <span className="material-symbols-outlined wz-blog-search-icon wz-ic-18">
                  search
                </span>
                <input
                  className="wz-blog-search-input"
                  placeholder="Search articles..."
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="wz-blog-clear-btn"
                  >
                    <span className="material-symbols-outlined wz-ic-15">
                      close
                    </span>
                  </button>
                )}
              </div>

              <div className="wz-blog-sort-bar">
                <button
                  type="button"
                  onClick={() => setSortBy("recent")}
                  className={`wz-blog-sort-btn ${
                    sortBy === "recent" ? "wz-blog-sort-btn-active" : ""
                  }`}
                >
                  Recent
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy("impact")}
                  className={`wz-blog-sort-btn ${
                    sortBy === "impact" ? "wz-blog-sort-btn-active" : ""
                  }`}
                >
                  Top Impact
                </button>
              </div>
            </div>
          </div>

          {sorted.length > 0 ? (
            <div className="wz-blog-grid">
              {sorted.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="wz-blog-card"
                >
                  <div className="wz-blog-card-media">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="wz-blog-cover-img"
                    />
                  </div>

                  <div className="wz-blog-card-body">
                    <div>
                      <div className="wz-blog-card-meta">
                        <span className="wz-blog-card-cat">
                          {article.categoryLabel}
                        </span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="wz-blog-card-h3">{article.title}</h3>
                      <p className="wz-blog-card-excerpt">{article.excerpt}</p>
                    </div>

                    <div className="wz-blog-card-foot">
                      <div className="wz-blog-avatar-row">
                        <span className="wz-blog-initials">
                          {article.initials}
                        </span>
                        <span className="wz-blog-author-short">
                          {article.author}
                        </span>
                        <span className="wz-blog-author-dot">•</span>
                        <span className="wz-blog-author-date">
                          {article.date}
                        </span>
                      </div>

                      <span className="material-symbols-outlined wz-ic-16 wz-blog-card-arrow">
                        arrow_forward
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="wz-blog-empty">
              <span className="material-symbols-outlined wz-blog-empty-icon">
                article
              </span>
              <p className="wz-blog-empty-title">No matching articles found</p>
              <p className="wz-blog-empty-desc">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="wz-btn-primary wz-blog-reset-btn"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. RIGHT SIDEBAR ARTICLE READER DRAWER
          ═══════════════════════════════════════════ */}
      {selectedArticle && (
        <div
          className="wz-blog-drawer-backdrop"
          onClick={() => setSelectedArticle(null)}
        >
          <aside
            className="wz-blog-drawer-panel"
            aria-label={selectedArticle.title}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wz-blog-drawer-header">
              <div className="wz-blog-drawer-head-tags">
                <span className="wz-blog-crumb-pill">
                  {selectedArticle.categoryLabel}
                </span>
                <span className="wz-blog-drawer-head-meta">
                  Impact {selectedArticle.impactScore}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close article sidebar"
                onClick={() => setSelectedArticle(null)}
                className="wz-blog-drawer-close"
              >
                <span className="material-symbols-outlined wz-ic-20">
                  close
                </span>
              </button>
            </div>

            <div className="wz-blog-drawer-scroll">
              <div className="wz-blog-drawer-img-box">
                <img
                  alt={selectedArticle.title}
                  src={selectedArticle.image}
                  className="wz-blog-drawer-img"
                />
              </div>

              <div className="wz-blog-drawer-meta">
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h3 className="wz-blog-drawer-h3">{selectedArticle.title}</h3>
              <p className="wz-blog-drawer-p">{selectedArticle.excerpt}</p>
              <div className="wz-blog-drawer-divider" />
              <p className="wz-blog-drawer-full">{selectedArticle.fullText}</p>
            </div>

            <div className="wz-blog-drawer-foot">
              <div className="wz-blog-avatar-row">
                <span className="wz-blog-initials">
                  {selectedArticle.initials}
                </span>
                <div className="wz-blog-drawer-author-col">
                  <span className="wz-blog-drawer-author-lbl">Written by</span>
                  <span className="wz-blog-author-short">
                    {selectedArticle.author}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="wz-btn-primary wz-blog-drawer-close-btn"
              >
                Close
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
