"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export type IntroViewState = "collapsed" | "card" | "video";

interface IntroVideoCardProps {
  viewState?: IntroViewState;
  onViewChange?: (next: IntroViewState) => void;
}

interface VideoChapter {
  startSec: number;
  endSec: number;
  kicker: string;
  headline: string;
  caption: string;
  visualImage: string;
}

const TOTAL_SECONDS = 45;

const ARUN_AVATAR_URL =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=320&auto=format&fit=crop";

const INTRO_CHAPTERS: VideoChapter[] = [
  {
    startSec: 0,
    endSec: 11,
    kicker: "01 • Welcome",
    headline: "Meet Arun Kumar — Water Zone Coimbatore",
    caption:
      "Hi, I'm Arun Kumar. Since 2011, our Coimbatore engineering team has helped thousands of homes, farms, and industries solve hard water and drinking purity challenges.",
    visualImage: "/hero.jpeg",
  },
  {
    startSec: 11,
    endSec: 23,
    kicker: "02 • IIROS Imploder",
    headline: "Salt-Free Hard Water Scale Control",
    caption:
      "Our Hybrid & Super Hybrid Stainless Steel Water Imploders condition water non-invasively up to 7,000 PPM — with 0% water wastage and zero chemicals.",
    visualImage: "/iiros-super-hybrid-imploder.jpg",
  },
  {
    startSec: 23,
    endSec: 35,
    kicker: "03 • Domestic RO",
    headline: "Safe Drinking Water for Every Family",
    caption:
      "From compact under-sink RO purifiers to 9-stage mineral-balanced systems, Water Zone keeps your family's daily hydration crisp, balanced, and healthy.",
    visualImage: "/iiros-hybrid-imploder.jpg",
  },
  {
    startSec: 35,
    endSec: 45,
    kicker: "04 • Free Water Test",
    headline: "Book Your Free Doorstep Water Check",
    caption:
      "Unsure about your borewell or tap water TDS? Schedule a free water quality test with our Coimbatore team or tap below to explore our solutions.",
    visualImage: "/plant.jpeg",
  },
];

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.min(TOTAL_SECONDS, Math.floor(sec)));
  return `00:${String(s).padStart(2, "0")}`;
}

export default function IntroVideoCard({
  viewState: controlledState,
  onViewChange,
}: IntroVideoCardProps) {
  const pathname = usePathname();
  const [internalState, setInternalState] = useState<IntroViewState>("collapsed");
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  const viewState = controlledState ?? internalState;

  function updateView(next: IntroViewState) {
    if (next === "video") {
      setElapsed(0);
      setIsPlaying(true);
    }
    if (onViewChange) {
      onViewChange(next);
    } else {
      setInternalState(next);
    }
  }

  const shouldHide =
    pathname?.startsWith("/dealer") || pathname?.startsWith("/franchise");

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (viewState === "video") {
        if (onViewChange) onViewChange("card");
        else setInternalState("card");
      } else if (viewState === "card") {
        if (onViewChange) onViewChange("collapsed");
        else setInternalState("collapsed");
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewState, onViewChange]);

  useEffect(() => {
    if (viewState !== "video" || !isPlaying) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= TOTAL_SECONDS) {
          setIsPlaying(false);
          return TOTAL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [viewState, isPlaying]);

  if (shouldHide) {
    return null;
  }

  const activeChapter =
    INTRO_CHAPTERS.find(
      (ch) => elapsed >= ch.startSec && elapsed < ch.endSec
    ) ?? INTRO_CHAPTERS[INTRO_CHAPTERS.length - 1];

  function handlePlayPauseToggle() {
    if (elapsed >= TOTAL_SECONDS) {
      setElapsed(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  }

  return (
    <div className="wz-intro-root" aria-live="polite">
      {/* 1. Expanded Widescreen Video Card (Matches Uploaded Screenshot 1) */}
      {viewState === "video" && (
        <section
          className="wz-intro-video-card"
          aria-label="Arun Kumar Welcome Video"
        >
          <button
            type="button"
            onClick={() => updateView("collapsed")}
            aria-label="Close welcome video"
            className="wz-intro-video-close"
          >
            <span className="material-symbols-outlined wz-ic-18">close</span>
          </button>

          <div className="wz-intro-video-frame">
            {/* Soft Background Slide Visual */}
            <img
              src={activeChapter.visualImage}
              alt={activeChapter.headline}
              className="wz-intro-stage-bg"
            />
            <div className="wz-intro-stage-scrim" />

            {/* Top Water Zone Badge & Presenter Indicator */}
            <div className="wz-intro-stage-top">
              <div className="wz-intro-brand-mark">
                <img
                  src="/water-zone.png"
                  alt="Water Zone"
                  className="wz-intro-brand-logo"
                />
                <span>Water Zone • IIROS</span>
              </div>
              <button
                type="button"
                onClick={() => updateView("card")}
                className="wz-intro-back-pill"
              >
                <span className="material-symbols-outlined wz-ic-14">
                  arrow_back
                </span>
                <span>Intro</span>
              </button>
            </div>

            {/* Center Presenter Spotlight */}
            <div className="wz-intro-stage-center">
              <div
                className={`wz-intro-presenter-ring ${
                  isPlaying ? "wz-intro-presenter-speaking" : ""
                }`}
              >
                <img
                  src={ARUN_AVATAR_URL}
                  alt="Arun Kumar"
                  className="wz-intro-presenter-img"
                />
              </div>

              <div className="wz-intro-stage-copy">
                <span className="wz-intro-chapter-kicker">
                  {activeChapter.kicker}
                </span>
                <h3 className="wz-intro-chapter-title">
                  {activeChapter.headline}
                </h3>
                <p className="wz-intro-chapter-caption">
                  {activeChapter.caption}
                </p>
              </div>
            </div>

            {/* Bottom Player Controls + Interactive Timeline */}
            <div className="wz-intro-player-bar">
              <progress
                className="wz-intro-progress-bar"
                value={elapsed}
                max={TOTAL_SECONDS}
                aria-label="Welcome video progress"
              />

              <div className="wz-intro-controls-row">
                <div className="wz-intro-controls-left">
                  <button
                    type="button"
                    onClick={handlePlayPauseToggle}
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                    className="wz-intro-ctrl-btn"
                  >
                    <span className="material-symbols-outlined wz-ic-18 wz-ms-fill">
                      {elapsed >= TOTAL_SECONDS
                        ? "replay"
                        : isPlaying
                          ? "pause"
                          : "play_arrow"}
                    </span>
                  </button>
                  <span className="wz-intro-timer">
                    {formatSeconds(elapsed)} / 00:{TOTAL_SECONDS}
                  </span>
                </div>

                <div className="wz-intro-controls-right">
                  {INTRO_CHAPTERS.map((ch, idx) => {
                    const isCurrent = ch.kicker === activeChapter.kicker;
                    return (
                      <button
                        key={ch.kicker}
                        type="button"
                        onClick={() => {
                          setElapsed(ch.startSec);
                          setIsPlaying(true);
                        }}
                        title={ch.headline}
                        aria-label={`Jump to chapter ${idx + 1}`}
                        className={`wz-intro-chap-dot ${
                          isCurrent ? "wz-intro-chap-dot-active" : ""
                        }`}
                      />
                    );
                  })}
                  <Link
                    href="/contact-us#schedule"
                    onClick={() => updateView("collapsed")}
                    className="wz-intro-stage-cta"
                  >
                    Free Test
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Welcome Introduction Card (Matches Uploaded Screenshot 2) */}
      {viewState === "card" && (
        <section
          className="wz-intro-card"
          aria-label="Introduction from Arun Kumar"
        >
          <button
            type="button"
            onClick={() => updateView("collapsed")}
            aria-label="Minimize introduction card"
            className="wz-intro-card-close"
          >
            <span className="material-symbols-outlined wz-ic-18">close</span>
          </button>

          <button
            type="button"
            onClick={() => updateView("video")}
            aria-label="Play welcome video from Arun Kumar"
            className="wz-intro-avatar-btn"
          >
            <img
              src={ARUN_AVATAR_URL}
              alt="Arun Kumar"
              className="wz-intro-avatar-img"
            />
            <span className="wz-intro-play-badge">
              <span className="material-symbols-outlined wz-ic-16 wz-ms-fill">
                play_arrow
              </span>
            </span>
          </button>

          <h2 className="wz-intro-heading">
            Hi, I&apos;m <span className="wz-intro-name">Arun Kumar</span> 👋
          </h2>

          <p className="wz-intro-copy">
            Welcome to Water Zone &amp; IIROS. Watch my 45-second introduction to
            know how our water solutions can help you.
          </p>

          <button
            type="button"
            onClick={() => updateView("video")}
            className="wz-intro-play-btn"
          >
            <span className="material-symbols-outlined wz-ic-18 wz-ms-fill">
              play_circle
            </span>
            <span>Play Welcome Video</span>
          </button>
        </section>
      )}

      {/* 3. Collapsed Circular Avatar Launcher (Matches Uploaded Screenshot 3) */}
      {viewState === "collapsed" && (
        <button
          type="button"
          onClick={() => updateView("card")}
          aria-label="Open introduction card from Arun Kumar"
          className="wz-intro-fab"
        >
          <img
            src={ARUN_AVATAR_URL}
            alt="Arun Kumar"
            className="wz-intro-fab-img"
          />
          <span className="wz-intro-fab-badge">
            <span className="material-symbols-outlined wz-ic-14 wz-ms-fill">
              play_arrow
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
