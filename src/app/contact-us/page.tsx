import {
  ConsultationForm,
  FaqAccordion,
} from "@/components/ContactFormAndFaq";
import RealMapView from "@/components/RealMapView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Water Zone — Coimbatore Water Purification Experts",
  description:
    "Schedule a complimentary in-home TDS water audit, contact our 24/7 Coimbatore technical desk, or visit our Tatabad headquarters on the live map.",
};

export default function ContactUsPage() {
  return (
    <div className="flex flex-col w-full bg-[#f4f8ff]">
      {/* Top Atmospheric Decorative Sheen & Header */}
      <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#ebf2ff] via-[#f4f8ff] to-[#f4f8ff] border-b border-slate-200/70">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[850px] h-[380px] bg-primary-blue/10 blur-3xl pointer-events-none rounded-full" />

        <div className="relative max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 pt-12 pb-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-primary-blue">
              <span className="w-2 h-2 rounded-full bg-primary-blue animate-ping" />
              <span className="text-[11px] uppercase tracking-widest font-bold">
                Coimbatore Concierge &amp; Technical Response
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 tracking-tight leading-[1.08]">
              Let&apos;s Talk Purity. <br className="hidden sm:inline" />
              <span className="text-primary-blue">We&apos;re Here to Help.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Schedule a free doorstep TDS &amp; hardness check, request 24-hour
              RO technical support, or visit our flagship Water Zone showroom in
              Tatabad, Coimbatore.
            </p>

            {/* Rapid Response Pill Strip */}
            <div className="pt-3 flex flex-wrap justify-center items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs">
                <span className="material-symbols-outlined text-primary-blue text-[18px]">
                  verified
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Certified Water Engineers
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs">
                <span className="material-symbols-outlined text-primary-blue text-[18px]">
                  schedule
                </span>
                <span className="text-xs font-bold text-slate-800">
                  24-Hour Service Turnaround
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/80 shadow-xs">
                <span className="material-symbols-outlined text-primary-blue text-[18px]">
                  biotech
                </span>
                <span className="text-xs font-bold text-slate-800">
                  Free Doorstep TDS Testing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split-Screen Consultation & Direct Contacts Section */}
      <section className="relative w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ConsultationForm />

          {/* Right Column: Direct Lines, Emergency & Headquarters */}
          <div className="lg:col-span-5 space-y-5">
            {/* Customer Care & Direct Line Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_30px_rgba(2,49,141,0.04)] flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-primary-blue font-bold">
                    24/7 Customer Care Desk
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">
                    Water Zone Helpline
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue">
                  <span className="material-symbols-outlined">call</span>
                </div>
              </div>

              <div className="my-5">
                <a
                  className="text-3xl font-bold text-slate-900 hover:text-primary-blue transition-colors tracking-tight block"
                  href="tel:+917867891999"
                >
                  +91 7867891999
                </a>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-1.5">
                  <a href="tel:+919843017435" className="hover:text-primary-blue">
                    +91 98430 17435
                  </a>
                  <span>•</span>
                  <a href="tel:+919894188975" className="hover:text-primary-blue">
                    +91 98941 88975
                  </a>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-700">
                <span className="text-xs font-medium">Monday – Saturday</span>
                <span className="text-xs font-bold text-slate-900">
                  9:00 AM – 8:00 PM IST
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    Official Support Email
                  </span>
                  <a
                    className="text-sm text-primary-blue font-semibold hover:underline"
                    href="mailto:info@waterzone.in"
                  >
                    info@waterzone.in
                  </a>
                </div>
                <span className="text-[11px] px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                  Live Active Desk
                </span>
              </div>
            </div>

            {/* 24-Hr Rapid Service Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-primary-blue text-white shadow-[0_14px_34px_rgba(2,49,141,0.22)] relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-36 h-36 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    support_agent
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-white">
                      24-Hr Doorstep Service Dispatch
                    </h4>
                    <span className="animate-pulse w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-xs text-blue-100 mt-1.5 leading-relaxed">
                    Facing sudden TDS spikes, membrane blockage, or water pressure
                    drops? Our Coimbatore engineers dispatch within 24 hours.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-primary-blue text-xs font-bold hover:bg-blue-50 transition-all shadow-xs"
                      href="tel:+917867891999"
                    >
                      <span className="material-symbols-outlined text-[15px]">
                        phone_in_talk
                      </span>
                      <span>Call Instant Support</span>
                    </a>
                    <a
                      href="#map-view"
                      className="text-xs font-semibold text-blue-100 hover:text-white underline underline-offset-4"
                    >
                      View Live Map ↓
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Headquarters & Regional Branches */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_30px_rgba(2,49,141,0.04)]">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">
                  Office &amp; Service Hubs
                </h3>
                <span className="text-[11px] text-primary-blue uppercase font-bold tracking-wider">
                  Coimbatore
                </span>
              </div>

              <div className="space-y-3 mt-4">
                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">
                      Head Quarters — Tatabad
                    </span>
                    <span className="text-[11px] text-primary-blue font-bold">
                      Flagship Office
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    NO: 12, Thirumugam Nilayam, West Power House Road, Near Post
                    Office, Tatabad, Coimbatore - 641012
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block">
                      Saravanampatti
                    </span>
                    <span className="text-[11px] text-slate-500">
                      IT Corridor Zone
                    </span>
                    <span className="text-[10px] font-bold text-primary-blue block mt-1">
                      Open Mon–Sat
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-xs font-bold text-slate-900 block">
                      Sulur &amp; Vadavalli
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Industrial &amp; West Hubs
                    </span>
                    <span className="text-[10px] font-bold text-primary-blue block mt-1">
                      Open Mon–Sat
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL INTERACTIVE MAP VIEW SECTION */}
      <RealMapView />

      {/* Technical Inquiry & Process Visual Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-widest text-primary-blue font-bold">
                  Phase 01
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue font-bold text-xs">
                  1
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Diagnostic Consultation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We assess your local Coimbatore borewell or municipal water
                supply and match it to your home or facility plumbing layout.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-primary-blue text-xs font-semibold">
              <span className="material-symbols-outlined text-[16px]">
                check_circle
              </span>
              <span>Takes under 15 minutes</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-widest text-primary-blue font-bold">
                  Phase 02
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue font-bold text-xs">
                  2
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Molecular In-Home TDS Test
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                An accredited Water Zone technician performs instant digital
                spectrometry testing TDS, chlorine, pH balance, and calcium
                hardness right at your tap.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-primary-blue text-xs font-semibold">
              <span className="material-symbols-outlined text-[16px]">
                check_circle
              </span>
              <span>Zero-obligation analysis</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-widest text-primary-blue font-bold">
                  Phase 03
                </span>
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-primary-blue font-bold text-xs">
                  3
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Precision Installation &amp; AMC
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We configure your exact RO, UV-C, or Water Softener solution
                with calibrated mineral retention and 24-hour after-sales care.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-primary-blue text-xs font-semibold">
              <span className="material-symbols-outlined text-[16px]">
                check_circle
              </span>
              <span>Same-day &amp; next-day installation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive FAQ Accordion Section */}
      <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-14">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[11px] uppercase tracking-widest text-primary-blue font-bold">
              Clarifications &amp; Protocols
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Frequently Answered Inquiries
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Everything you need to know about our TDS testing process,
              installation protocol, and service guarantees.
            </p>
          </div>

          <FaqAccordion />

          <div className="mt-8 bg-white border border-slate-200/80 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="text-left">
              <h4 className="text-base font-bold text-slate-900">
                Need commercial or industrial RO specifications?
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Our Coimbatore engineering division prepares custom 250–2000 LPH
                plant blueprints and quotes.
              </p>
            </div>
            <a
              className="px-6 py-2.5 rounded-full bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold shrink-0 transition-all shadow-sm"
              href="mailto:info@waterzone.in"
            >
              Email Engineering Dept
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
