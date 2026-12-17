"use client";

import * as React from "react";

export interface AppleCardItem {
  id: string;
  category: string;
  title: React.ReactNode;
  src: string;
  alt?: string;
}

interface AppleCardCarouselProps {
  heading?: string;
  cards: AppleCardItem[];
  onCardSelect?: (card: AppleCardItem) => void;
}

export default function AppleCardCarousel({
  heading = "Our Shorts",
  cards,
  onCardSelect,
}: AppleCardCarouselProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(cards.length > 1);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, cards.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.7));
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="w-full py-6 sm:py-10">
      {/* Header */}
      <div className="wz-container mb-6 sm:mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.6rem]">
          {heading}
        </h2>
      </div>

      {/* Horizontal Scroll Card Strip */}
      <div className="wz-container">
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-4"
        >
          {cards.map((card) => {
            const label =
              card.alt ||
              (typeof card.title === "string" ? card.title : card.category);
            return (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => onCardSelect?.(card)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onCardSelect?.(card);
                  }
                }}
                aria-label={`Play short: ${label}`}
                className="group relative flex h-[350px] w-[220px] shrink-0 snap-start cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border-0 bg-[#02143d] p-5 shadow-md transition-transform duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02318d] sm:h-[385px] sm:w-[240px] sm:p-6 lg:h-[420px] lg:w-[260px]"
              >
                <img
                  src={card.src}
                  alt={label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/55"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    <span
                      className="material-symbols-outlined wz-ic-15 wz-ms-fill text-[#edb582]"
                      aria-hidden="true"
                    >
                      play_circle
                    </span>
                    <span>Watch Short</span>
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0f172a] shadow-xs transition-colors group-hover:bg-[#e59855] group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 will-change-transform"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom-right controls */}
        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous short"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-[#02318d] shadow-xs transition hover:border-[#02318d] hover:bg-[#eef4ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m12 19-7-7 7-7M19 12H5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollNext}
            aria-label="Next short"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-[#02318d] shadow-xs transition hover:border-[#02318d] hover:bg-[#eef4ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
