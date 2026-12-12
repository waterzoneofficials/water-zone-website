"use client";

import Link from "next/link";
import { useState } from "react";

export default function UsersPortalPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<boolean | null>(null);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      setResult(true);
    }
  }

  return (
    <div className="wz-users-page">
      {/* Top Header */}
      <div className="wz-users-header">
        <Link href="/" className="wz-users-brand">
          <div className="wz-users-logo-box">
            <img
              src="/water-zone.png"
              alt="Water Zone Logo"
              className="wz-users-logo-img"
            />
          </div>
          <span className="wz-users-brand-lbl">
            Customer Self-Service Portal
          </span>
        </Link>
        <div className="wz-users-nav">
          <Link href="/dealer" className="wz-users-dealer-link">
            Dealer Login
          </Link>
          <span className="wz-users-sep">|</span>
          <Link href="/" className="wz-users-home-link">
            <span className="material-symbols-outlined wz-ic-14">
              arrow_back
            </span>
            Back to Home
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <div className="wz-users-main">
        <div className="wz-users-hero">
          <div className="wz-users-hero-icon">
            <span className="material-symbols-outlined wz-ic-30">
              account_circle
            </span>
          </div>
          <h1 className="wz-users-h1">Customer Care &amp; Service Portal</h1>
          <p className="wz-users-hero-p">
            Track your RO installation, check warranty status, or schedule your
            24-hour doorstep filter replacement visit.
          </p>
        </div>

        {/* Search Card */}
        <div className="wz-users-card">
          <form onSubmit={handleCheck} className="wz-users-form">
            <div className="wz-users-input-wrap">
              <span className="material-symbols-outlined wz-users-input-icon wz-ic-18">
                search
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Registered Mobile Number or Customer ID (e.g. 9842111200)"
                className="wz-users-input"
                required
              />
            </div>
            <button type="submit" className="wz-btn-primary wz-users-submit">
              Check Status
            </button>
          </form>

          {/* Quick Demo Hint */}
          <div className="wz-users-demo-row">
            <span>Demo Test: Click</span>
            <button
              type="button"
              onClick={() => {
                setQuery("+91 98421 11200");
                setResult(true);
              }}
              className="wz-users-demo-btn"
            >
              +91 98421 11200 (Dr. Arvind Senthil)
            </button>
          </div>

          {/* Sample Result Card */}
          {result && (
            <div className="wz-users-result">
              <div className="wz-users-res-top">
                <div>
                  <h3 className="wz-users-res-name">Dr. Arvind Senthil</h3>
                  <span className="wz-users-res-sub">
                    Customer ID: WZ-CUS-101 • Tatabad, Coimbatore
                  </span>
                </div>
                <span className="wz-users-res-pill">
                  Active 10-Year Warranty
                </span>
              </div>

              <div className="wz-users-res-grid">
                <div>
                  <span className="wz-users-res-lbl">Installed System</span>
                  <span className="wz-users-res-primary">
                    Aura Pro 9-Stage RO
                  </span>
                </div>
                <div>
                  <span className="wz-users-res-lbl">Last Service Date</span>
                  <span className="wz-users-res-val">14 Jan 2024</span>
                </div>
                <div>
                  <span className="wz-users-res-lbl">Next Filter Due</span>
                  <span className="wz-users-res-amber">In 42 Days</span>
                </div>
                <div>
                  <span className="wz-users-res-lbl">Recorded Purity</span>
                  <span className="wz-users-res-emerald">
                    008 PPM (True Pure)
                  </span>
                </div>
              </div>

              <div className="wz-users-res-actions">
                <Link
                  href="/contact-us#schedule"
                  className="wz-btn-primary wz-users-btn-book"
                >
                  Book 24-Hr Doorstep Service
                </Link>
                <a href="tel:+917867891999" className="wz-users-btn-call">
                  Call Support: +91 7867891999
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 3 Quick User Features */}
        <div className="wz-users-features">
          <div className="wz-users-feat-card">
            <span className="material-symbols-outlined wz-users-feat-icon wz-ic-30">
              support_agent
            </span>
            <h3 className="wz-users-feat-h3">24-Hour Doorstep Service</h3>
            <p className="wz-users-feat-p">
              We resolve any water purifier concern within 24 hours anywhere in
              Coimbatore.
            </p>
          </div>

          <div className="wz-users-feat-card">
            <span className="material-symbols-outlined wz-users-feat-icon wz-ic-30">
              water_drop
            </span>
            <h3 className="wz-users-feat-h3">Free Spectrometer Test</h3>
            <p className="wz-users-feat-p">
              Request a certified technician to test your raw and filtered water
              TDS, hardness, and chlorine.
            </p>
          </div>

          <div className="wz-users-feat-card">
            <span className="material-symbols-outlined wz-users-feat-icon wz-ic-30">
              verified
            </span>
            <h3 className="wz-users-feat-h3">Genuine Filter Refills</h3>
            <p className="wz-users-feat-p">
              100% authentic 9-stage semi-permeable membranes and biomineral
              rebalancing canisters.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="wz-users-footer">
        Water Zone Customer Care: +91 7867891999 • NO:12, Thirumugam Nilayam,
        Tatabad, Coimbatore - 641012
      </div>
    </div>
  );
}
