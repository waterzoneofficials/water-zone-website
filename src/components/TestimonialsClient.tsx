"use client";

import { useCallback, useEffect, useState } from "react";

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

interface TestimonialCardItem {
  id: string;
  avatar: string;
  avatarBg: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

interface VideoTestimonialItem {
  id: string;
  videoName: string;
  videoUrl: string;
  thumbnail: string;
  avatar: string;
}

const ROW_1_TESTIMONIALS: TestimonialCardItem[] = [
  {
    id: "sarah-jenkins",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEP0WJAxPIxXon-VrqtJFoSI0ls5J6zX6eIo6LttM1wU65ZXwmrOmbQlaU3aFizAbSxliiLwq1r4-7BBnDJ0EoHVgm411bZACfF3g8d1LmTW97rCZKwy3FS0ZormUIxu3dz8Apbr6B9lZ_NmD-_9ubTMGbUk9aFOzFG2cW5OKP531N1xO67MqlapTx9FReY7lyN1dqUDeQjvc18EkMEPu1FQwiIrl8zEpbrTvv6Io",
    avatarBg: "bg-blue-100",
    name: "Sarah Jenkins",
    role: "Interior Architect • RS Puram",
    quote:
      "The aesthetic was essential for my open-concept kitchen. Aura Pro delivers pure mineral water and keeps our countertop completely clutter-free.",
    rating: 5,
  },
  {
    id: "david-k",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJbjr4hdVw-Pjhxf7fTv73X5GSRJby-sMuGS_RkvnoH9hM5NEXr3gDAFGJ3jkAImk4l46sqdlixCtZ62_jS6UfHcpcpJSGTpa2urCOqKjXGLNxn8Wc4N3Fsk7HER8bg66dN5SUFx3hSIvl5AtLgRKGPaWNH73HlzsICHyLMuDZaQNH0fCQydXOPNkG6zKNJg8ZuckGlHcWZ6OzKU6A_TGS8jvy6_AP6NGLQSdjYXY",
    avatarBg: "bg-emerald-100",
    name: "Karthik Natarajan",
    role: "Homeowner • Race Course",
    quote:
      "Our borewell TDS dropped from 480 ppm to a smooth 65 ppm. The Water Zone technician arrived on time and explained every reading clearly.",
    rating: 5,
  },
  {
    id: "antonio-rossi",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJO5SLux4R_MvWAv7-53HXvPiJuQyudfafOW2GQA9QK42D-A629dt8D10HyIHHTuk6PZwHDiguedlCF62zVGnkJhjWEUymC8gaheFy3O0QjvExk0iM_x0B3be8Y_Edbe6DCS8vHHnPRAaVP9Q4GVs9JPCoBTFXUaYesPVkgB45Eh_iTZiNAmEDCcxUa0TriwYZ1n4hNR2yHZhmrRBzNZ0Bp3Ekytu7zowYd1gAfxY",
    avatarBg: "bg-sky-100",
    name: "Chef Antonio Rossi",
    role: "Specialty Roaster & Kitchen",
    quote:
      "Water Zone delivers consistent mineral neutrality. Both our espresso extraction and kitchen prep improved noticeably from day one.",
    rating: 5,
  },
  {
    id: "robert-miller",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBLhCa-Fk4A6SKg2QkrvOxfFSwt1IcF03rZpO8zo0ezGguGTxATbK9yLYLe6oX9WPJqXv_0zrGXS87mUhabi3gPCVI-KbgbCc7_qkH7dTo7XCdX54QmOLoZ2Hyi41Egwpc5vRkD2QICigHsROltOGlbiepSwDFlQq3_doYOHgl71_RDw_alIZVxhAv4j3qKzMkPr-3rIhWtbEcff5JSD5diVpB0W21E8SgR_tbih2U",
    avatarBg: "bg-indigo-100",
    name: "Dr. Robert Miller",
    role: "Pediatrician • Peelamedu",
    quote:
      "Removing dissolved impurities and chlorine taste for our family was non-negotiable. Independent TDS lab testing exceeded all our expectations.",
    rating: 5,
  },
];

const ROW_2_TESTIMONIALS: TestimonialCardItem[] = [
  {
    id: "lakshmi-priya",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=160&auto=format&fit=crop",
    avatarBg: "bg-rose-100",
    name: "Lakshmi Priya",
    role: "Villa Owner • Vadavalli",
    quote:
      "Hardness staining vanished within the first week of installing Water Zone's whole-house purifier. Zero maintenance stress with their AMC team.",
    rating: 5,
  },
  {
    id: "arvind-senthil",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=160&auto=format&fit=crop",
    avatarBg: "bg-blue-100",
    name: "Arvind Senthil",
    role: "Plant Manager • Sulur",
    quote:
      "Our 500 LPH commercial RO setup has run seamlessly for three years. Water Zone's 24-hour doorstep response keeps our production line active.",
    rating: 5,
  },
  {
    id: "meera-krishnan",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&auto=format&fit=crop",
    avatarBg: "bg-amber-100",
    name: "Meera Krishnan",
    role: "Resident • Saravanampatti",
    quote:
      "Super crisp alkaline drinking water without buying heavy plastic cans every week. Best upgrade we made for our new apartment kitchen.",
    rating: 5,
  },
  {
    id: "prakash-raj",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
    avatarBg: "bg-teal-100",
    name: "Prakash Raj",
    role: "Café Founder • Tatabad",
    quote:
      "Working with the Tatabad service team has been effortless. Timely membrane checks, transparent spare pricing, and consistently sweet water.",
    rating: 5,
  },
];

const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: "vid-1",
    videoName: "Ananya Krishnan • Aura Pro Kitchen",
    videoUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChQjSAcDR4ZgB1yO9AtIX27NYP3AT-jON-gxorN_RgmfntwANOyRTshJbLc-0y0ztUObvYoykUYYOoFn0YCqVLQ1MEb0PhDtkGEpqFuJ6BtT4FMe3KQCUplOQApstekTFljblzCCep0FLBf-3ijEosooF-HLOaOQbsq2DclPfFHJwBppamFIpPikxiCmEJUvzSpVQr6i0Uc086Z3TsowwL3qDU69d9GpyGO3h-KNU",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=160&auto=format&fit=crop",
  },
  {
    id: "vid-2",
    videoName: "Divya Subramanian • Residence RO",
    videoUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1",
    thumbnail:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=640&auto=format&fit=crop",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&auto=format&fit=crop",
  },
  {
    id: "vid-3",
    videoName: "Marcus Vance • Café Water Calibration",
    videoUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCEkZboz21h8ps-xpFivcOMIMM5ijeb-ZVyeJ3qyFnMVfcSt-YjwYCEriu78HKFH3pSUzDdj4kMVnApUo6Wcu_Uo6u8ejvrpNkX6oi7c6Fyr-LV9lcLFfcgOW6Lw1x5E_ZrCwuDcUE62qJR8rfoV_xBoGF1ZGLSiZFY0N7KIJk0AEYKP3STjN6bYK6VebpzEj7KVOAY6j1d_hBnNIKTH0j2DjrWt2izED-_nc5I99c",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=160&auto=format&fit=crop",
  },
  {
    id: "vid-4",
    videoName: "Vikram & Family • Whole-House Filter",
    videoUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD_ALp-8AX6ijaHMIBj544O3J0eo0kQAjE2algR1pu8ArXM_FniBrNUpNMbOBe7_Hs3NSyEVRY8Xw461SDjktMWg3hqohWNaRnEwXaQdH-7pS02gKTmYFgrUAQ6VWdZu29QUBGKGzKuSDV8wzNsrf1u5Vylpeh8I3HIX2m19m8fn4dRCcglRhhORhuhuCciYZfPdMd5gjRX9DoBV096vQcZ_FvvYp9Wt2n1Eo5GGw4",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
  },
];

function TestimonialMarqueeCard({ item }: { item: TestimonialCardItem }) {
  return (
    <article className="w-[300px] sm:w-[350px] shrink-0 rounded-2xl bg-white p-5 sm:p-6 border border-slate-100 shadow-[0_8px_28px_rgba(2,49,141,0.06)] flex flex-col justify-between gap-4">
      <div className="space-y-3.5">
        {/* Avatar + Name & Role */}
        <div className="flex items-center gap-3.5">
          <div
            className={`w-11 h-11 rounded-full overflow-hidden shrink-0 p-0.5 ${item.avatarBg}`}
          >
            <img
              src={item.avatar}
              alt={item.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 truncate">
              {item.name}
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium truncate">
              {item.role}
            </p>
          </div>
        </div>

        {/* Review Copy */}
        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3">
          {item.quote}
        </p>
      </div>

      {/* 5 Star Rating Row */}
      <div className="flex items-center gap-0.5 text-amber-400 pt-1">
        {[...Array(item.rating)].map((_, idx) => (
          <span
            key={idx}
            className="material-symbols-outlined text-[16px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
        ))}
      </div>
    </article>
  );
}

export default function TestimonialsClient() {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonialItem | null>(
    null
  );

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

  return (
    <>
      {/* ═══════════════════════════════════════════
          1. COUNTER-SLIDING DUAL-ROW TESTIMONIAL MARQUEE
             Row 1: Auto-slides Left -> Right
             Row 2: Auto-slides Right -> Left
          ═══════════════════════════════════════════ */}
      <section className="relative w-full py-14 sm:py-18 overflow-hidden bg-gradient-to-b from-[#f4f8ff] via-white to-[#f4f8ff] border-y border-slate-200/70">
        {/* Soft Atmospheric Radial Glows behind cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[420px] h-[320px] rounded-full bg-blue-200/35 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[420px] h-[320px] rounded-full bg-amber-100/45 blur-[90px]"
        />

        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 mb-10 text-center relative z-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary-blue block mb-1.5">
            Real Customer Records
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#041436] tracking-tight">
            Life Before &amp; After Water Zone
          </h2>
        </div>

        {/* Full-bleed Counter-Sliding Rows with soft edge fade */}
        <div className="relative z-10 space-y-5 sm:space-y-6">
          {/* Row 1: Left -> Right Auto-Slide */}
          <div className="group relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#f4f8ff] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#f4f8ff] to-transparent z-10" />
            <div className="flex w-max animate-wz-marquee-ltr group-hover:[animation-play-state:paused]">
              <div className="flex shrink-0 gap-5 pr-5">
                {ROW_1_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r1-a-${item.id}`} item={item} />
                ))}
              </div>
              <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
                {ROW_1_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r1-b-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Right -> Left Auto-Slide */}
          <div className="group relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#f4f8ff] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#f4f8ff] to-transparent z-10" />
            <div className="flex w-max animate-wz-marquee-rtl group-hover:[animation-play-state:paused]">
              <div className="flex shrink-0 gap-5 pr-5">
                {ROW_2_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r2-a-${item.id}`} item={item} />
                ))}
              </div>
              <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
                {ROW_2_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r2-b-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. VIDEO TESTIMONIALS — PORTRAIT CARDS (Video Name + Video URL)
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white py-14 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#041436] tracking-tight mb-8">
            Hear what our customers are saying
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VIDEO_TESTIMONIALS.map((video) => (
              <div key={video.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer text-left"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.videoName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors" />

                  {/* Center Translucent Frosted Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center text-[#041436] shadow-lg group-hover:scale-110 group-hover:bg-white transition-all">
                      <span
                        className="material-symbols-outlined text-3xl translate-x-0.5"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        play_arrow
                      </span>
                    </div>
                  </div>
                </button>

                {/* Avatar + Video Name Footer Row */}
                <div className="mt-3 flex items-center justify-between gap-2.5 px-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group/name"
                  >
                    <img
                      src={video.avatar}
                      alt={video.videoName}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                    />
                    <span className="text-xs sm:text-[13px] font-semibold text-slate-800 group-hover/name:text-primary-blue truncate transition-colors">
                      {video.videoName}
                    </span>
                  </button>

                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${video.videoName}`}
                    className="text-slate-400 hover:text-primary-blue shrink-0 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. REAL-TIME GOOGLE REVIEWS SECTION
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-[#f4f8ff] py-16">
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
                <svg
                  className="w-7 h-7 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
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
                <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-white border border-slate-200/80">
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
                className="wz-btn-primary px-4 py-2.5 text-xs disabled:opacity-60"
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
                className="wz-btn-outline px-4 py-2.5 text-xs"
              >
                <span className="material-symbols-outlined text-[16px] text-primary-blue">
                  key
                </span>
                <span>
                  {showConfigForm ? "Hide API Setup" : "Place ID & Key"}
                </span>
              </button>

              {googleData?.googleMapsUrl && (
                <a
                  href={googleData.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-btn-outline px-4 py-2.5 text-xs"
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
            <div className="mb-8 p-6 rounded-2xl bg-white border border-blue-200/80 shadow-xs">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Connect Google Place ID &amp; Places API Key
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Set{" "}
                    <code className="px-1.5 py-0.5 rounded bg-slate-50 border border-slate-200 text-primary-blue">
                      GOOGLE_PLACE_ID
                    </code>{" "}
                    and{" "}
                    <code className="px-1.5 py-0.5 rounded bg-slate-50 border border-slate-200 text-primary-blue">
                      GOOGLE_PLACES_API_KEY
                    </code>{" "}
                    in <code className="text-slate-800">.env.local</code>, or
                    test live right here:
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
                  className="md:col-span-4 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                />
                <input
                  type="password"
                  required
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  placeholder="Google Places API Key (AIza...)"
                  className="md:col-span-5 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                />
                <button
                  type="submit"
                  disabled={googleLoading}
                  className="wz-btn-primary md:col-span-3 py-2.5 px-5 text-xs disabled:opacity-60"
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
                  className="p-6 rounded-2xl bg-white border border-slate-200/80 animate-pulse space-y-4"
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
                      className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-primary-blue/40 hover:shadow-lg transition-all"
                    >
                      <div className="space-y-3.5">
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

                          <span className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-600 shrink-0">
                            Google
                          </span>
                        </div>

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

                        <p className="text-sm text-slate-700 leading-relaxed line-clamp-5">
                          {rev.text}
                        </p>
                      </div>

                      {rev.authorUrl && (
                        <div className="pt-4 mt-4 border-t border-slate-100">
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
                  Place:{" "}
                  <strong className="text-slate-600">
                    {googleData.placeName}
                  </strong>{" "}
                  • Last synced:{" "}
                  {new Date(googleData.fetchedAt).toLocaleString()}
                </p>
              </>
            )}

          {!googleLoading &&
            googleData?.configured &&
            !googleError &&
            googleData.reviews.length === 0 && (
              <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center text-sm text-slate-600">
                Connected to <strong>{googleData.placeName}</strong>, no public
                Google reviews were returned for this Place ID yet.
              </div>
            )}
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#041436] text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={activeVideo.avatar}
                  alt={activeVideo.videoName}
                  className="w-7 h-7 rounded-full object-cover border border-white/25 shrink-0"
                />
                <h3 className="text-sm sm:text-base font-bold truncate">
                  {activeVideo.videoName}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close video modal"
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.videoName}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
