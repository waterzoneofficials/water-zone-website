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
    avatarBg: "wz-av-blue",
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
    avatarBg: "wz-av-emerald",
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
    avatarBg: "wz-av-sky",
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
    avatarBg: "wz-av-indigo",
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
    avatarBg: "wz-av-rose",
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
    avatarBg: "wz-av-blue",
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
    avatarBg: "wz-av-amber",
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
    avatarBg: "wz-av-teal",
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
    <article className="wz-tcard">
      <div className="wz-tcard-top">
        {/* Avatar + Name & Role */}
        <div className="wz-tcard-user">
          <div className={`wz-tcard-avatar-ring ${item.avatarBg}`}>
            <img
              src={item.avatar}
              alt={item.name}
              className="wz-tcard-avatar-img"
            />
          </div>
          <div className="wz-tcard-user-meta">
            <h3 className="wz-tcard-name">{item.name}</h3>
            <p className="wz-tcard-role">{item.role}</p>
          </div>
        </div>

        {/* Review Copy */}
        <p className="wz-tcard-quote">{item.quote}</p>
      </div>

      {/* 5 Star Rating Row */}
      <div className="wz-tcard-stars">
        {[...Array(item.rating)].map((_, idx) => (
          <span
            key={idx}
            className="material-symbols-outlined wz-ic-16 wz-ms-fill"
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
      <section className="wz-marquee-sec">
        {/* Soft Atmospheric Radial Glows behind cards */}
        <div aria-hidden="true" className="wz-marquee-glow-l" />
        <div aria-hidden="true" className="wz-marquee-glow-r" />

        <div className="wz-marquee-head">
          <span className="wz-pdetail-related-kicker">
            Real Customer Records
          </span>
          <h2 className="wz-marquee-h2">Life Before &amp; After Water Zone</h2>
        </div>

        {/* Full-bleed Counter-Sliding Rows with soft edge fade */}
        <div className="wz-marquee-rows">
          {/* Row 1: Left -> Right Auto-Slide */}
          <div className="wz-marquee-row-box">
            <div className="wz-marquee-fade-l" />
            <div className="wz-marquee-fade-r" />
            <div className="wz-marquee-track-ltr">
              <div className="wz-marquee-half">
                {ROW_1_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r1-a-${item.id}`} item={item} />
                ))}
              </div>
              <div className="wz-marquee-half" aria-hidden="true">
                {ROW_1_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r1-b-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Right -> Left Auto-Slide */}
          <div className="wz-marquee-row-box">
            <div className="wz-marquee-fade-l" />
            <div className="wz-marquee-fade-r" />
            <div className="wz-marquee-track-rtl">
              <div className="wz-marquee-half">
                {ROW_2_TESTIMONIALS.map((item) => (
                  <TestimonialMarqueeCard key={`r2-a-${item.id}`} item={item} />
                ))}
              </div>
              <div className="wz-marquee-half" aria-hidden="true">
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
      <section className="wz-vtest-sec">
        <div className="wz-container-1320">
          <h2 className="wz-vtest-h2">Hear what our customers are saying</h2>

          <div className="wz-vtest-grid">
            {VIDEO_TESTIMONIALS.map((video) => (
              <div key={video.id} className="wz-vtest-item">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="wz-vtest-thumb-btn"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.videoName}
                    className="wz-vtest-img"
                  />
                  <div className="wz-vtest-scrim" />

                  {/* Center Translucent Frosted Play Button */}
                  <div className="wz-vtest-play-wrap">
                    <div className="wz-vtest-play-circle">
                      <span className="material-symbols-outlined wz-ic-30 wz-vtest-play-icon wz-ms-fill">
                        play_arrow
                      </span>
                    </div>
                  </div>
                </button>

                {/* Avatar + Video Name Footer Row */}
                <div className="wz-vtest-foot">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="wz-vtest-name-btn"
                  >
                    <img
                      src={video.avatar}
                      alt={video.videoName}
                      className="wz-vtest-avatar"
                    />
                    <span className="wz-vtest-name">{video.videoName}</span>
                  </button>

                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${video.videoName}`}
                    className="wz-vtest-ext"
                  >
                    <span className="material-symbols-outlined wz-ic-16">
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
      <section className="wz-grev-sec">
        <div className="wz-container">
          {/* Header Bar */}
          <div className="wz-grev-head">
            <div>
              <div className="wz-grev-feed-pill">
                <span className="wz-grev-feed-dot" />
                <span>Real-Time Google Places Feed</span>
              </div>
              <h2 className="wz-grev-h2">
                {/* Official Google G Emblem */}
                <svg
                  className="wz-grev-g-svg"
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
              <p className="wz-grev-sub">
                Synced directly from Google Places API using verified Place ID
                records.
              </p>
            </div>

            {/* Live Rating Summary & Actions */}
            <div className="wz-grev-actions">
              {googleData?.configured && !googleError && (
                <div className="wz-grev-summary-pill">
                  <span className="wz-grev-summary-num">
                    {googleData.rating.toFixed(1)}
                  </span>
                  <div className="wz-grev-summary-stars">
                    {[...Array(5)].map((_, idx) => (
                      <span
                        key={idx}
                        className={`material-symbols-outlined wz-ic-16 ${
                          idx < Math.round(googleData.rating)
                            ? "wz-ms-fill"
                            : "wz-ms-outline"
                        }`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="wz-grev-summary-cnt">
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
                className="wz-btn-primary wz-grev-btn"
              >
                <span
                  className={`material-symbols-outlined wz-ic-16 ${
                    googleLoading ? "wz-spin" : ""
                  }`}
                >
                  refresh
                </span>
                <span>{googleLoading ? "Syncing..." : "Refresh Live"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowConfigForm((prev) => !prev)}
                className="wz-btn-outline wz-grev-btn"
              >
                <span className="material-symbols-outlined wz-ic-16 wz-ic-primary">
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
                  className="wz-btn-outline wz-grev-btn"
                >
                  <span>View on Google</span>
                  <span className="material-symbols-outlined wz-ic-15">
                    open_in_new
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Optional Live Place ID + Google API Key Connection Bar */}
          {(showConfigForm || (googleData && !googleData.configured)) && (
            <div className="wz-grev-config-card">
              <div className="wz-grev-config-head">
                <div>
                  <h3 className="wz-grev-config-h3">
                    Connect Google Place ID &amp; Places API Key
                  </h3>
                  <p className="wz-grev-config-p">
                    Set{" "}
                    <code className="wz-grev-code-badge">GOOGLE_PLACE_ID</code>{" "}
                    and{" "}
                    <code className="wz-grev-code-badge">
                      GOOGLE_PLACES_API_KEY
                    </code>{" "}
                    in <code className="wz-grev-code-plain">.env.local</code>,
                    or test live right here:
                  </p>
                </div>
              </div>

              <form
                className="wz-grev-config-form"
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
                  className="wz-col-span-4 wz-grev-input"
                />
                <input
                  type="password"
                  required
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  placeholder="Google Places API Key (AIza...)"
                  className="wz-col-span-5 wz-grev-input"
                />
                <button
                  type="submit"
                  disabled={googleLoading}
                  className="wz-btn-primary wz-col-span-3 wz-grev-submit"
                >
                  Fetch Live Reviews
                </button>
              </form>
            </div>
          )}

          {/* Error Banner */}
          {googleError && (
            <div className="wz-grev-error">
              <span className="material-symbols-outlined wz-ic-18 wz-shrink-0">
                error
              </span>
              <span>Google Places API Error: {googleError}</span>
            </div>
          )}

          {/* Loading Skeleton */}
          {googleLoading && (
            <div className="wz-grev-grid">
              {[...Array(3)].map((_, idx) => (
                <div key={idx} className="wz-grev-skeleton">
                  <div className="wz-skel-top">
                    <div className="wz-skel-avatar" />
                    <div className="wz-skel-meta">
                      <div className="wz-skel-line wz-skel-w50" />
                      <div className="wz-skel-line wz-skel-w33" />
                    </div>
                  </div>
                  <div className="wz-skel-lines">
                    <div className="wz-skel-line wz-skel-w100" />
                    <div className="wz-skel-line wz-skel-w83" />
                    <div className="wz-skel-line wz-skel-w66" />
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
                <div className="wz-grev-grid">
                  {googleData.reviews.map((rev) => (
                    <article key={rev.id} className="wz-grev-card">
                      <div className="wz-grev-card-body">
                        <div className="wz-grev-card-head">
                          <div className="wz-grev-user">
                            {rev.authorPhoto ? (
                              <img
                                src={rev.authorPhoto}
                                alt={rev.authorName}
                                className="wz-grev-user-photo"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="wz-grev-user-init">
                                {rev.authorName.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div className="wz-dt-av-meta">
                              <h4 className="wz-grev-user-name">
                                {rev.authorName}
                              </h4>
                              <span className="wz-grev-user-time">
                                {rev.relativeTime}
                              </span>
                            </div>
                          </div>

                          <span className="wz-grev-source-pill">Google</span>
                        </div>

                        <div className="wz-grev-stars">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`material-symbols-outlined wz-ic-17 ${
                                i < rev.rating ? "wz-ms-fill" : "wz-ms-outline"
                              }`}
                            >
                              star
                            </span>
                          ))}
                        </div>

                        <p className="wz-grev-text">{rev.text}</p>
                      </div>

                      {rev.authorUrl && (
                        <div className="wz-grev-card-foot">
                          <a
                            href={rev.authorUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="wz-grev-card-link"
                          >
                            <span>View Review on Google</span>
                            <span className="material-symbols-outlined wz-ic-14">
                              arrow_outward
                            </span>
                          </a>
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                <p className="wz-grev-sync-meta">
                  Place: <strong>{googleData.placeName}</strong> • Last synced:{" "}
                  {new Date(googleData.fetchedAt).toLocaleString()}
                </p>
              </>
            )}

          {!googleLoading &&
            googleData?.configured &&
            !googleError &&
            googleData.reviews.length === 0 && (
              <div className="wz-grev-empty">
                Connected to <strong>{googleData.placeName}</strong>, no public
                Google reviews were returned for this Place ID yet.
              </div>
            )}
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="wz-vtest-modal-backdrop"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="wz-vtest-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wz-vtest-modal-head">
              <div className="wz-vtest-modal-left">
                <img
                  src={activeVideo.avatar}
                  alt={activeVideo.videoName}
                  className="wz-vtest-modal-av"
                />
                <h3 className="wz-vtest-modal-title">
                  {activeVideo.videoName}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close video modal"
                onClick={() => setActiveVideo(null)}
                className="wz-vtest-modal-close"
              >
                <span className="material-symbols-outlined wz-ic-18">
                  close
                </span>
              </button>
            </div>

            <div className="wz-vmodal-player">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.videoName}
                className="wz-vmodal-iframe"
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
