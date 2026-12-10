"use client";

import { useState } from "react";

export default function ProductDetailEnquiry({
  productTitle,
}: {
  productTitle: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="enquire"
      className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 py-10 scroll-mt-24"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-[0_14px_40px_rgba(2,49,141,0.06)] p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary-blue block">
              Coimbatore Technical Desk
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#041436] tracking-tight">
              Book Free TDS Check &amp; Quote for {productTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your area in Coimbatore and water source. Our technician
              will verify raw water TDS at your tap and confirm installation
              compatibility within 24 hours.
            </p>
            <div className="pt-2 space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  check_circle
                </span>
                <span>Complimentary on-site TDS &amp; hardness check</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  check_circle
                </span>
                <span>Genuine multi-brand membranes &amp; spares</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  check_circle
                </span>
                <span>24-hour doorstep installation &amp; AMC support</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl bg-[#f4f8ff] border border-blue-100 p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-white border border-blue-100 text-primary-blue flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <span className="material-symbols-outlined text-3xl">
                    check_circle
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#041436] mb-1.5">
                  Request Received for {productTitle}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-5">
                  Our Tatabad engineering desk has logged your inquiry and will
                  contact you shortly to schedule a water check.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="wz-btn-outline px-6 py-2 text-xs"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Karthik Subramanian"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98430 17435"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Water Source &amp; Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Borewell — Tatabad, Coimbatore"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Installation Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder={`Preferred installation date or questions about ${productTitle}...`}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary-blue resize-none"
                  />
                </div>
                <div className="sm:col-span-2 pt-1">
                  <button
                    type="submit"
                    className="wz-btn-primary w-full sm:w-auto px-8 py-3 text-sm"
                  >
                    <span>Request Free Site Check &amp; Quote</span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
