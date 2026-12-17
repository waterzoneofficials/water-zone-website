"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface WorkStepItem {
  step: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
}

interface WorkStepsStackProps {
  heading: string;
  steps: WorkStepItem[];
}

export default function WorkStepsStack({ heading, steps }: WorkStepsStackProps) {
  const [visibleSteps, setVisibleSteps] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const stepId = entry.target.getAttribute("data-step");
          if (stepId && entry.isIntersecting) {
            setVisibleSteps((prev) =>
              prev[stepId] ? prev : { ...prev, [stepId]: true }
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [steps.length]);

  return (
    <section className="relative w-full border-t border-b border-slate-200/80 bg-[#f4f6f9] py-16 sm:py-24">
      <div className="wz-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#e59855]">
            Process Stage
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
            {heading}
          </h2>
        </div>

        {/* Sequential Scroll-Stacking Cards (One by One on Scroll) */}
        <div className="mx-auto mt-12 max-w-[1040px] space-y-12 pb-6 sm:mt-16 sm:space-y-16">
          {steps.map((item, idx) => {
            const isVisible = Boolean(visibleSteps[item.step]);
            const topOffsetPx = 96 + idx * 14;

            return (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-step={item.step}
                style={{ top: `${topOffsetPx}px`, zIndex: idx + 10 }}
                className={`sticky transition-all duration-700 ease-out ${isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
                  }`}
              >
                <div className="relative mx-auto">
                  {/* Subtle Stacked Paper Layer Accents Behind Card (Matching Reference Depth) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 left-5 right-5 top-3 hidden rounded-sm border border-slate-200/80 bg-white/75 shadow-sm sm:block"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 left-10 right-10 top-6 hidden rounded-sm border border-slate-200/60 bg-white/50 sm:block"
                  />

                  {/* Main White Editorial Card */}
                  <div className="relative overflow-hidden rounded-sm border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.18)] sm:p-10 lg:p-14">
                    {/* Subtle Top Bar Accent */}
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                      {/* Left Typography & CTA Column */}
                      <div className="relative z-20 lg:col-span-6">
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className="h-[3px] w-14 bg-[#e59855]"
                          />
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#d97724]">
                            Step {item.step}
                          </span>
                        </div>

                        <h3 className="mt-5 text-2xl font-extrabold uppercase leading-[1.15] tracking-[0.06em] text-[#0f172a] sm:text-3xl lg:text-[2.15rem]">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-lg font-light uppercase tracking-[0.12em] text-slate-700 sm:text-2xl">
                          {item.kicker}
                        </p>

                        <p className="mt-5 max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {item.desc}
                        </p>

                        <div className="mt-7 flex items-center">
                          <Link
                            href="/contact-us#schedule"
                            className="inline-flex items-center rounded-none bg-[#02318d] px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_8px_18px_-6px_rgba(2,49,141,0.36)] transition-all duration-200 hover:bg-gradient-to-r hover:from-[#e59855] hover:to-[#d97724]"
                          >
                            Learn More
                          </Link>
                          <span
                            aria-hidden="true"
                            className="-ml-2 h-px w-8 bg-[#0f172a]"
                          />
                        </div>
                      </div>

                      {/* Right Framed Image Column with Warm Gradient Corner Accent */}
                      <div className="relative lg:col-span-6">
                        <div className="relative pt-4 pl-4 sm:pt-5 sm:pl-5">
                          {/* L-Shaped Warm Gradient Frame Accent Behind Top-Left of Photo */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute left-0 top-0 h-[72%] w-[88%] bg-gradient-to-r from-[#e59855] via-[#edb582] to-transparent"
                          />
                          <div className="relative z-10 overflow-hidden bg-slate-100 shadow-[0_14px_32px_-12px_rgba(15,23,42,0.22)]">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
