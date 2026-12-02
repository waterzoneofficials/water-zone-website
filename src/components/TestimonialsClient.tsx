"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorPhoto?: string;
  authorUrl?: string;
  rating: number;
  relativeTime: string;
  text: string;
  publishTime?: string;
}

interface GoogleReviewsPayload {
  configured: boolean;
  placeId?: string;
  placeName: string;
  rating: number;
  totalReviews: number;
  googleMapsUrl?: string;
  fetchedAt: string;
  reviews: GoogleReviewItem[];
  error?: string;
}

interface Testimonial {
  id: string;
  category: "residential" | "healthcare" | "culinary";
  badgeIcon: string;
  badgeText: string;
  chipIcon: string;
  chipLabel: string;
  chipBefore?: string;
  chipAfter: string;
  quote: string;
  avatar: string;
  name: string;
  role: string;
  system: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "sarah-jenkins",
    category: "residential",
    badgeIcon: "check_circle",
    badgeText: "Verified Purchaser",
    chipIcon: "science",
    chipLabel: "TDS reduced from",
    chipBefore: "420 ppm",
    chipAfter: "18 ppm",
    quote:
      "“The aesthetic was essential for my open-concept kitchen. Aura Pro looks like a sculpture and the water tastes sweeter than bottled glass water. Our countertop stays entirely clutter-free.”",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEP0WJAxPIxXon-VrqtJFoSI0ls5J6zX6eIo6LttM1wU65ZXwmrOmbQlaU3aFizAbSxliiLwq1r4-7BBnDJ0EoHVgm411bZACfF3g8d1LmTW97rCZKwy3FS0ZormUIxu3dz8Apbr6B9lZ_NmD-_9ubTMGbUk9aFOzFG2cW5OKP531N1xO67MqlapTx9FReY7lyN1dqUDeQjvc18EkMEPu1FQwiIrl8zEpbrTvv6Io",
    name: "Sarah Jenkins",
    role: "Interior Architect • Denver, CO",
    system: "Aura Pro Undercounter",
  },
  {
    id: "david-k",
    category: "residential",
    badgeIcon: "check_circle",
    badgeText: "Verified Purchaser",
    chipIcon: "water_drop",
    chipLabel: "Chlorine Level:",
    chipBefore: "2.4 mg/L",
    chipAfter: "<0.01 mg/L",
    quote:
      "“Our tap water smelled of chlorine. After Water Zone installed their system, our kids drink twice as much water every day. As a runner doing 50 miles a week, my recovery and cellular hydration feel profoundly different.”",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJbjr4hdVw-Pjhxf7fTv73X5GSRJby-sMuGS_RkvnoH9hM5NEXr3gDAFGJ3jkAImk4l46sqdlixCtZ62_jS6UfHcpcpJSGTpa2urCOqKjXGLNxn8Wc4N3Fsk7HER8bg66dN5SUFx3hSIvl5AtLgRKGPaWNH73HlzsICHyLMuDZaQNH0fCQydXOPNkG6zKNJg8ZuckGlHcWZ6OzKU6A_TGS8jvy6_AP6NGLQSdjYXY",
    name: "David K.",
    role: "Father of Three & Marathoner • Austin, TX",
    system: "PureCore Whole House",
  },
  {
    id: "antonio-rossi",
    category: "culinary",
    badgeIcon: "restaurant",
    badgeText: "Master Culinary Partner",
    chipIcon: "grain",
    chipLabel: "Mineral Alkalinity:",
    chipAfter: "Stable 7.6 pH Neutral",
    quote:
      "“Water is the first ingredient in every broth and sauce. Water Zone delivers absolute consistency and mineral neutrality. The subtle notes in our espresso and reduction sauces shine like never before.”",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJO5SLux4R_MvWAv7-53HXvPiJuQyudfafOW2GQA9QK42D-A629dt8D10HyIHHTuk6PZwHDiguedlCF62zVGnkJhjWEUymC8gaheFy3O0QjvExk0iM_x0B3be8Y_Edbe6DCS8vHHnPRAaVP9Q4GVs9JPCoBTFXUaYesPVkgB45Eh_iTZiNAmEDCcxUa0TriwYZ1n4hNR2yHZhmrRBzNZ0Bp3Ekytu7zowYd1gAfxY",
    name: "Chef Antonio Rossi",
    role: "Michelin-Starred Restaurateur • Chicago, IL",
    system: "HydroGastronomy Commercial",
  },
  {
    id: "robert-miller",
    category: "healthcare",
    badgeIcon: "medical_services",
    badgeText: "Medical Verified",
    chipIcon: "biotech",
    chipLabel: "PFAS / PFOS:",
    chipAfter: "Non-Detectable (<0.02 ppt)",
    quote:
      "“As a physician, removing forever chemicals (PFAS) and microplastics from our family drinking water was non-negotiable. Tested independently by our local university lab and it exceeded all expectations.”",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLhCa-Fk4A6SKg2QkrvOxfFSwt1IcF03rZpO8zo0ezGguGTxATbK9yLYLe6oX9WPJqXv_0zrGXS87mUhabi3gPCVI-KbgbCc7_qkH7dTo7XCdX54QmOLoZ2Hyi41Egwpc5vRkD2QICigHsROltOGlbiepSwDFlQq3_doYOHgl71_RDw_alIZVxhAv4j3qKzMkPr-3rIhWtbEcff5JSD5diVpB0W21E8SgR_tbih2U",
    name: "Dr. Robert Miller",
    role: "Board Certified Pediatrician • Seattle, WA",
    system: "Aura Pro NanoFilter",
  },
];

const VIDEO_STORIES = [
  {
    id: "harrison",
    badge: "02:45 Mini-Doc",
    dotColor: "bg-error animate-pulse",
    location: "Boulder, Colorado",
    quote: "“No more plastic bottle deliveries ever.”",
    author: "The Harrison Family • Aura Pro Dual Stage",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChQjSAcDR4ZgB1yO9AtIX27NYP3AT-jON-gxorN_RgmfntwANOyRTshJbLc-0y0ztUObvYoykUYYOoFn0YCqVLQ1MEb0PhDtkGEpqFuJ6BtT4FMe3KQCUplOQApstekTFljblzCCep0FLBf-3ijEosooF-HLOaOQbsq2DclPfFHJwBppamFIpPikxiCmEJUvzSpVQr6i0Uc086Z3TsowwL3qDU69d9GpyGO3h-KNU",
  },
  {
    id: "marcus-vance",
    badge: "03:12 Partner Story",
    dotColor: "bg-secondary",
    location: "Portland, Oregon",
    quote: "“Dialing water hardness unlocked our roast notes.”",
    author: "Marcus Vance, Lead Roaster",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEkZboz21h8ps-xpFivcOMIMM5ijeb-ZVyeJ3qyFnMVfcSt-YjwYCEriu78HKFH3pSUzDdj4kMVnApUo6Wcu_Uo6u8ejvrpNkX6oi7c6Fyr-LV9lcLFfcgOW6Lw1x5E_ZrCwuDcUE62qJR8rfoV_xBoGF1ZGLSiZFY0N7KIJk0AEYKP3STjN6bYK6VebpzEj7KVOAY6j1d_hBnNIKTH0j2DjrWt2izED-_nc5I99c",
  },
  {
    id: "thorne",
    badge: "01:50 Quick Review",
    dotColor: "bg-secondary",
    location: "Scottsdale, Arizona",
    quote: "“Hard water ruined our skin. In one week: solved.”",
    author: "Elena & Mark Thorne • Whole House HydroShield",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_ALp-8AX6ijaHMIBj544O3J0eo0kQAjE2algR1pu8ArXM_FniBrNUpNMbOBe7_Hs3NSyEVRY8Xw461SDjktMWg3hqohWNaRnEwXaQdH-7pS02gKTmYFgrUAQ6VWdZu29QUBGKGzKuSDV8wzNsrf1u5Vylpeh8I3HIX2m19m8fn4dRCcglRhhORhuhuCciYZfPdMd5gjRX9DoBV096vQcZ_FvvYp9Wt2n1Eo5GGw4",
  },
];

export default function TestimonialsClient() {
  const [filter, setFilter] = useState<string>("all");
  const [rating, setRating] = useState<number>(5);
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Real-Time Google Reviews State
  const [googleData, setGoogleData] = useState<GoogleReviewsPayload | null>(null);
  const [googleLoading, setGoogleLoading] = useState<boolean>(true);
  const [googleError, setGoogleError] = useState<string | null>(null);
  const [showConfigForm, setShowConfigForm] = useState<boolean>(false);
  const [customPlaceId, setCustomPlaceId] = useState<string>("");
  const [customApiKey, setCustomApiKey] = useState<string>("");

  const fetchLiveGoogleReviews = useCallback(
    async (overridePlaceId?: string, overrideApiKey?: string) => {
      setGoogleLoading(true);
      setGoogleError(null);
      try {
        const useOverride = Boolean(overridePlaceId && overrideApiKey);
        const res = await fetch("/api/google-reviews", {
          method: useOverride ? "POST" : "GET",
          headers: useOverride
            ? { "Content-Type": "application/json" }
            : undefined,
          body: useOverride
            ? JSON.stringify({
                placeId: overridePlaceId,
                apiKey: overrideApiKey,
              })
            : undefined,
          cache: "no-store",
        });
        const data: GoogleReviewsPayload = await res.json();
        setGoogleData(data);
        if (!res.ok || (data.error && data.error !== "MISSING_CREDENTIALS")) {
          setGoogleError(data.error || "Unable to fetch Google Reviews.");
        }
      } catch (err) {
        setGoogleError(
          err instanceof Error ? err.message : "Network error fetching reviews."
        );
      } finally {
        setGoogleLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchLiveGoogleReviews();
  }, [fetchLiveGoogleReviews]);

  const visibleTestimonials =
    filter === "all"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.category === filter);

  return (
    <>
      {/* Verified Customer Testimonial Grid */}
      <section className="w-full bg-surface-container-low/40 py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
                Real Customer Records
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary mt-1">
                Life Before &amp; After Water Zone
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 p-1 bg-surface-container-lowest rounded-full shadow-sm">
              {[
                { id: "all", label: "All Stories" },
                { id: "residential", label: "Residential" },
                { id: "healthcare", label: "Healthcare" },
                { id: "culinary", label: "Culinary" },
              ].map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all cursor-pointer ${isActive
                      ? "bg-primary-container text-on-primary"
                      : "text-on-surface-variant hover:text-primary"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {visibleTestimonials.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between p-5 sm:p-8 rounded-2xl bg-surface-container-lowest shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-secondary">
                      {[...Array(5)].map((_, idx) => (
                        <span
                          key={idx}
                          className="material-symbols-outlined text-lg"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-container-low text-secondary font-label-sm text-label-sm font-semibold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">
                        {item.badgeIcon}
                      </span>{" "}
                      {item.badgeText}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-container-high/40 text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-base">
                      {item.chipIcon}
                    </span>
                    <span className="font-label-md text-label-md">
                      {item.chipLabel}{" "}
                      {item.chipBefore && (
                        <>
                          <strong className="text-error">
                            {item.chipBefore}
                          </strong>{" "}
                          {item.id === "sarah-jenkins" ? "to " : "→ "}
                        </>
                      )}
                      <strong className="text-secondary font-bold">
                        {item.chipAfter}
                      </strong>
                    </span>
                  </div>

                  <p className="font-body-lg text-body-lg text-on-surface italic leading-relaxed pt-2">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-8 mt-6 border-t border-surface-container-low gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      alt={item.name}
                      className="w-14 h-14 rounded-full object-cover shadow-sm"
                      src={item.avatar}
                    />
                    <div>
                      <h4 className="font-headline-sm text-headline-sm text-primary">
                        {item.name}
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {item.role}
                      </p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="font-label-sm text-label-sm text-outline block uppercase tracking-wider">
                      System
                    </span>
                    <span className="font-label-md text-label-md text-primary font-bold">
                      {item.system}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-Time Google Reviews Section (via Place ID & Google Places API Key) */}
      <section className="w-full bg-white border-y border-slate-200/80 py-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
          {/* Header Bar */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-primary-blue text-[11px] font-bold uppercase tracking-widest mb-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Real-Time Google Places Feed</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
                {/* Official Google G Emblem */}
                <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>Live Google Customer Reviews</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
                Synced directly from Google Places API using verified Place ID
                records.
              </p>
            </div>

            {/* Live Rating Summary & Actions */}
            <div className="flex flex-wrap items-center gap-3">
              {googleData?.configured && !googleError && (
                <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#f4f8ff] border border-slate-200/80">
                  <span className="text-xl font-bold text-slate-900">
                    {googleData.rating.toFixed(1)}
                  </span>
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-[16px]"
                        style={{
                          fontVariationSettings:
                            idx < Math.round(googleData.rating)
                              ? "'FILL' 1"
                              : "'FILL' 0",
                        }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    ({googleData.totalReviews.toLocaleString()} Google reviews)
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  fetchLiveGoogleReviews(
                    customPlaceId || undefined,
                    customApiKey || undefined
                  )
                }
                disabled={googleLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                <span
                  className={`material-symbols-outlined text-[16px] ${
                    googleLoading ? "animate-spin" : ""
                  }`}
                >
                  refresh
                </span>
                <span>{googleLoading ? "Syncing..." : "Refresh Live"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowConfigForm((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] text-primary-blue">
                  key
                </span>
                <span>{showConfigForm ? "Hide API Setup" : "Place ID & Key"}</span>
              </button>

              {googleData?.googleMapsUrl && (
                <a
                  href={googleData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:border-primary-blue text-slate-800 hover:text-primary-blue text-xs font-bold transition-all"
                >
                  <span>View on Google</span>
                  <span className="material-symbols-outlined text-[15px]">
                    open_in_new
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Optional Live Place ID + Google API Key Connection Bar */}
          {(showConfigForm || (googleData && !googleData.configured)) && (
            <div className="mb-8 p-6 rounded-2xl bg-[#f4f8ff] border border-blue-200/80">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Connect Google Place ID &amp; Places API Key
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Set <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-primary-blue">GOOGLE_PLACE_ID</code> and{" "}
                    <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-primary-blue">GOOGLE_PLACES_API_KEY</code> in{" "}
                    <code className="text-slate-800">.env.local</code>, or test live right here:
                  </p>
                </div>
              </div>

              <form
                className="grid grid-cols-1 md:grid-cols-12 gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchLiveGoogleReviews(customPlaceId, customApiKey);
                }}
              >
                <input
                  type="text"
                  required
                  value={customPlaceId}
                  onChange={(e) => setCustomPlaceId(e.target.value)}
                  placeholder="Google Place ID (e.g. ChIJ...)"
                  className="md:col-span-4 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary-blue"
                />
                <input
                  type="password"
                  required
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  placeholder="Google Places API Key (AIza...)"
                  className="md:col-span-5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary-blue"
                />
                <button
                  type="submit"
                  disabled={googleLoading}
                  className="md:col-span-3 py-2.5 px-5 rounded-xl bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-60"
                >
                  Fetch Live Reviews
                </button>
              </form>
            </div>
          )}

          {/* Error Banner */}
          {googleError && (
            <div className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-medium flex items-center gap-2.5">
              <span className="material-symbols-outlined text-lg shrink-0">
                error
              </span>
              <span>Google Places API Error: {googleError}</span>
            </div>
          )}

          {/* Loading Skeleton */}
          {googleLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 animate-pulse space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-slate-200" />
                    <div className="space-y-1.5 flex-1">
                      <div className="h-3.5 bg-slate-200 rounded w-1/2" />
                      <div className="h-2.5 bg-slate-200 rounded w-1/3" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-5/6" />
                    <div className="h-3 bg-slate-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Real-Time Google Reviews Grid */}
          {!googleLoading &&
            googleData?.configured &&
            googleData.reviews.length > 0 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {googleData.reviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="flex flex-col justify-between p-6 rounded-2xl bg-[#f4f8ff] border border-slate-200/80 hover:border-primary-blue/40 hover:shadow-lg transition-all"
                    >
                      <div className="space-y-3.5">
                        {/* Reviewer Header */}
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            {rev.authorPhoto ? (
                              <img
                                src={rev.authorPhoto}
                                alt={rev.authorName}
                                className="w-11 h-11 rounded-full object-cover border border-white shadow-xs shrink-0"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-11 h-11 rounded-full bg-primary-blue text-white flex items-center justify-center font-bold text-sm shrink-0">
                                {rev.authorName.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div className="min-w-0">
                              <h4 className="text-sm font-bold text-slate-900 truncate">
                                {rev.authorName}
                              </h4>
                              <span className="text-[11px] text-slate-500 font-medium block">
                                {rev.relativeTime}
                              </span>
                            </div>
                          </div>

                          <span className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shrink-0">
                            Google
                          </span>
                        </div>

                        {/* Star Rating */}
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className="material-symbols-outlined text-[17px]"
                              style={{
                                fontVariationSettings:
                                  i < rev.rating ? "'FILL' 1" : "'FILL' 0",
                              }}
                            >
                              star
                            </span>
                          ))}
                        </div>

                        {/* Review Text */}
                        <p className="text-sm text-slate-700 leading-relaxed line-clamp-5">
                          {rev.text}
                        </p>
                      </div>

                      {rev.authorUrl && (
                        <div className="pt-4 mt-4 border-t border-slate-200/70">
                          <a
                            href={rev.authorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-bold text-primary-blue hover:underline inline-flex items-center gap-1"
                          >
                            <span>View Review on Google</span>
                            <span className="material-symbols-outlined text-[14px]">
                              arrow_outward
                            </span>
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                <p className="mt-5 text-[11px] text-slate-400 font-medium text-right">
                  Place: <strong className="text-slate-600">{googleData.placeName}</strong> • Last synced:{" "}
                  {new Date(googleData.fetchedAt).toLocaleString()}
                </p>
              </>
            )}

          {/* Configured but 0 reviews returned */}
          {!googleLoading &&
            googleData?.configured &&
            !googleError &&
            googleData.reviews.length === 0 && (
              <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
                Connected to <strong>{googleData.placeName}</strong>, no public
                Google reviews were returned for this Place ID yet.
              </div>
            )}
        </div>
      </section>

      {/* Video Testimonials Carousel Preview */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-20 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">
              In Their Own Words
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary mt-1">
              Watch Real Family Transformations
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous video"
              onClick={() =>
                carouselRef.current?.scrollBy({
                  left: -320,
                  behavior: "smooth",
                })
              }
              className="w-12 h-12 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              type="button"
              aria-label="Next video"
              onClick={() =>
                carouselRef.current?.scrollBy({ left: 320, behavior: "smooth" })
              }
              className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto no-scrollbar"
        >
          {VIDEO_STORIES.map((v) => (
            <div
              key={v.id}
              className="relative group rounded-2xl overflow-hidden aspect-[4/5] bg-primary cursor-pointer shadow-lg"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${v.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-primary group-hover:scale-110 transition-transform shadow-xl">
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    play_arrow
                  </span>
                </div>
              </div>
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest/90 backdrop-blur-md font-label-sm text-label-sm text-primary font-semibold flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${v.dotColor}`} />{" "}
                  {v.badge}
                </span>
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider block mb-1">
                  {v.location}
                </span>
                <h4 className="font-headline-sm text-headline-sm font-semibold">
                  {v.quote}
                </h4>
                <p className="font-body-sm text-body-sm text-surface-variant mt-1">
                  {v.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
