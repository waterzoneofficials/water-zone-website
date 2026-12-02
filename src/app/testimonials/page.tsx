import TestimonialsClient from "@/components/TestimonialsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials | Water Zone — Verified Client Stories",
  description:
    "Read authentic stories from over 85,000 families, pediatricians, and master chefs who transitioned to Water Zone molecular purification.",
};

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Atmospheric Glow Effect Background Accents */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 -right-24 w-[32rem] h-[32rem] rounded-full bg-surface-container/60 blur-[120px] pointer-events-none" />

        {/* Hero / Social Proof Overview Section */}
        <section className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 pt-12 pb-20 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-bold">
              Independent Lab Certified • EPA &amp; NSF Approved
            </span>

            <h1 className="font-display text-display-mobile lg:text-display text-primary tracking-tight max-w-3xl">
              Trusted by Over{" "}
              <span className="text-secondary font-medium">85,000</span>{" "}
              Families and Culinary Masters.
            </h1>

            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Read authentic stories from homeowners, pediatricians, and master
              chefs who transitioned to cellular-grade water clarity and
              restorative mineral balance.
            </p>

            {/* Metric Floating Bar */}
            <div className="w-full mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-surface-container-lowest shadow-xl shadow-primary-container/5">
              <div className="flex items-center justify-center gap-4 py-2">
                <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <div className="text-left">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline-md text-headline-md text-primary font-bold">
                      4.9 / 5
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      AVERAGE
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    3,420+ Verified Lab Reviews
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 py-2 border-y md:border-y-0 md:border-x border-surface-container-high/60">
                <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-2xl">
                    verified_user
                  </span>
                </div>
                <div className="text-left">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline-md text-headline-md text-primary font-bold">
                      99.4%
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      SATISFACTION
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Recommended by 9 out of 10 clients
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 py-2">
                <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-2xl">
                    shield
                  </span>
                </div>
                <div className="text-left">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline-md text-headline-md text-primary font-bold">
                      0.00%
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      PFAS • LEAD
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Zero microplastics detected post-filtration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <TestimonialsClient />
    </div>
  );
}
