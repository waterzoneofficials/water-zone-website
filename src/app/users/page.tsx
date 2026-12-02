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
    <div className="min-h-screen bg-[#F4F8FF] flex flex-col justify-between">
      {/* Top Header */}
      <div className="w-full bg-[#0F0F0F] border-b border-white/10 px-4 lg:px-10 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-9 px-2 bg-white rounded-lg flex items-center justify-center">
            <img
              src="/water-zone.png"
              alt="Water Zone Logo"
              className="h-6 w-auto object-contain"
            />
          </div>
          <span className="text-white text-[13px] font-bold tracking-wider uppercase">
            Customer Self-Service Portal
          </span>
        </Link>
        <div className="flex items-center gap-4 text-[12px]">
          <Link
            href="/dealer"
            className="text-amber-300 hover:text-white font-semibold transition-colors"
          >
            Dealer Login
          </Link>
          <span className="text-white/30">|</span>
          <Link
            href="/"
            className="text-neutral-300 hover:text-white transition-colors flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to Home
          </Link>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-4xl mx-auto w-full px-4 py-12">
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF2FF] text-primary-blue flex items-center justify-center mx-auto mb-4 shadow-xs">
            <span className="material-symbols-outlined text-3xl">account_circle</span>
          </div>
          <h1 className="text-[32px] font-bold text-slate-900 tracking-tight">
            Customer Care &amp; Service Portal
          </h1>
          <p className="text-[14px] text-slate-500 mt-2 leading-relaxed">
            Track your RO installation, check warranty status, or schedule your 24-hour doorstep filter replacement visit.
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-md border border-slate-200 mb-8">
          <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter Registered Mobile Number or Customer ID (e.g. 9842111200)"
                className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-slate-300 text-slate-900 text-[14px] focus:outline-none focus:border-primary-blue"
                required
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3.5 rounded-xl bg-primary-blue hover:bg-blue-700 text-white font-bold text-[13px] tracking-wide transition-colors cursor-pointer shrink-0"
            >
              Check Status
            </button>
          </form>

          {/* Quick Demo Hint */}
          <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
            <span>Demo Test: Click</span>
            <button
              type="button"
              onClick={() => {
                setQuery("+91 98421 11200");
                setResult(true);
              }}
              className="text-primary-blue font-bold hover:underline"
            >
              +91 98421 11200 (Dr. Arvind Senthil)
            </button>
          </div>

          {/* Sample Result Card */}
          {result && (
            <div className="mt-6 p-6 rounded-2xl bg-[#F4F8FF] border border-blue-200/80 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-100 pb-3">
                <div>
                  <h3 className="font-bold text-[16px] text-slate-900">Dr. Arvind Senthil</h3>
                  <span className="text-[12px] text-slate-500">Customer ID: WZ-CUS-101 • Tatabad, Coimbatore</span>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 self-start sm:self-center">
                  Active 10-Year Warranty
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12px]">
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Installed System</span>
                  <span className="font-bold text-primary-blue">Aura Pro 9-Stage RO</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Last Service Date</span>
                  <span className="font-medium text-slate-700">14 Jan 2024</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Next Filter Due</span>
                  <span className="font-bold text-amber-600">In 42 Days</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Recorded Purity</span>
                  <span className="font-bold text-emerald-600">008 PPM (True Pure)</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/contact-us#schedule"
                  className="px-5 py-2 rounded-lg bg-primary-blue text-white text-[12px] font-bold hover:bg-blue-700 transition-colors"
                >
                  Book 24-Hr Doorstep Service
                </Link>
                <a
                  href="tel:+917867891999"
                  className="px-5 py-2 rounded-lg bg-white border border-slate-300 text-slate-800 text-[12px] font-bold hover:bg-slate-50 transition-colors"
                >
                  Call Support: +91 7867891999
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 3 Quick User Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <span className="material-symbols-outlined text-primary-blue text-3xl mb-3 block">support_agent</span>
            <h3 className="font-bold text-[16px] text-slate-900 mb-1">24-Hour Doorstep Service</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              We resolve any water purifier concern within 24 hours anywhere in Coimbatore.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <span className="material-symbols-outlined text-primary-blue text-3xl mb-3 block">water_drop</span>
            <h3 className="font-bold text-[16px] text-slate-900 mb-1">Free Spectrometer Test</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              Request a certified technician to test your raw and filtered water TDS, hardness, and chlorine.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <span className="material-symbols-outlined text-primary-blue text-3xl mb-3 block">verified</span>
            <h3 className="font-bold text-[16px] text-slate-900 mb-1">Genuine Filter Refills</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed">
              100% authentic 9-stage semi-permeable membranes and biomineral rebalancing canisters.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full py-4 text-center text-[12px] text-slate-500 border-t border-slate-200">
        Water Zone Customer Care: +91 7867891999 • NO:12, Thirumugam Nilayam, Tatabad, Coimbatore - 641012
      </div>
    </div>
  );
}
