import TestimonialsClient from "@/components/TestimonialsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials | Water Zone — Verified Client Stories",
  description:
    "Read authentic stories from over 85,000 families, pediatricians, and master chefs who transitioned to Water Zone molecular purification.",
};

export default function TestimonialsPage() {
  return (
    <div className="wz-page-col">
      {/* Atmospheric Glow Effect Background Accents */}
      <div className="wz-testi-hero-wrap">
        <div className="wz-testi-glow-l" />
        <div className="wz-testi-glow-r" />

        {/* Hero / Social Proof Overview Section */}
        <section className="wz-testi-hero-sec">
          <div className="wz-testi-hero-stack">
            <span className="wz-testi-eyebrow">
              Independent Lab Certified • EPA &amp; NSF Approved
            </span>

            <h1 className="wz-testi-h1">
              Trusted by Over{" "}
              <span className="wz-testi-h1-accent">85,000</span> Families and
              Culinary Masters.
            </h1>

            <p className="wz-testi-hero-sub">
              Read authentic stories from homeowners, pediatricians, and master
              chefs who transitioned to cellular-grade water clarity and
              restorative mineral balance.
            </p>

            {/* Metric Floating Bar */}
            <div className="wz-testi-metrics-bar">
              <div className="wz-testi-metric-cell">
                <div className="wz-testi-metric-icon">
                  <span className="material-symbols-outlined wz-ic-24 wz-ms-fill">
                    star
                  </span>
                </div>
                <div className="wz-testi-metric-txt">
                  <div className="wz-testi-metric-top">
                    <span className="wz-testi-metric-val">4.9 / 5</span>
                    <span className="wz-testi-metric-tag">AVERAGE</span>
                  </div>
                  <p className="wz-testi-metric-sub">
                    3,420+ Verified Lab Reviews
                  </p>
                </div>
              </div>

              <div className="wz-testi-metric-cell wz-testi-metric-cell-mid">
                <div className="wz-testi-metric-icon">
                  <span className="material-symbols-outlined wz-ic-24">
                    verified_user
                  </span>
                </div>
                <div className="wz-testi-metric-txt">
                  <div className="wz-testi-metric-top">
                    <span className="wz-testi-metric-val">99.4%</span>
                    <span className="wz-testi-metric-tag">SATISFACTION</span>
                  </div>
                  <p className="wz-testi-metric-sub">
                    Recommended by 9 out of 10 clients
                  </p>
                </div>
              </div>

              <div className="wz-testi-metric-cell">
                <div className="wz-testi-metric-icon">
                  <span className="material-symbols-outlined wz-ic-24">
                    shield
                  </span>
                </div>
                <div className="wz-testi-metric-txt">
                  <div className="wz-testi-metric-top">
                    <span className="wz-testi-metric-val">0.00%</span>
                    <span className="wz-testi-metric-tag">PFAS • LEAD</span>
                  </div>
                  <p className="wz-testi-metric-sub">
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
