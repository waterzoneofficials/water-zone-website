import { ConsultationForm } from "@/components/ContactFormAndFaq";
import RealMapView from "@/components/RealMapView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Water Zone — Coimbatore Water Purification Experts",
  description:
    "Schedule a complimentary in-home TDS water audit, send an enquiry, contact our Coimbatore helpline, or inspect our service hubs on the live map.",
};

export default function ContactUsPage() {
  return (
    <div className="flex flex-col w-full bg-[#f4f8ff]">
      {/* ═══════════════════════════════════════════
          1. SPLIT EDITORIAL HERO + CIRCULAR PHOTO + 3 INFO CARDS
          ═══════════════════════════════════════════ */}
      <section className="w-full bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-slate-200/70">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Centered Editorial Details */}
            <div className="lg:col-span-6 text-center max-w-md mx-auto space-y-4">
              <h1 className="text-4xl sm:text-5xl font-bold text-[#041436] tracking-tight uppercase">
                Contact Us
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-sm mx-auto">
                We are here to support every water purification need—for homes,
                offices, and industries across Coimbatore.
              </p>

              <div className="w-60 sm:w-72 h-[2px] bg-[#02318d]/30 mx-auto my-3" />

              <div className="space-y-2 text-sm sm:text-[15px] text-slate-800 pt-1">
                <p>
                  <span className="font-bold text-[#041436]">Phone: </span>
                  <a
                    href="tel:+917867891999"
                    className="underline underline-offset-4 decoration-[#02318d]/50 text-primary-blue hover:text-[#041436] transition-colors"
                  >
                    +91 7867891999
                  </a>
                </p>
                <p>
                  <span className="font-bold text-[#041436]">Location: </span>
                  <span>West Power House Rd, Tatabad, Coimbatore - 641012</span>
                </p>
                <p>
                  <span className="font-bold text-[#041436]">Mail: </span>
                  <a
                    href="mailto:info@waterzone.in"
                    className="underline underline-offset-4 decoration-[#02318d]/50 text-primary-blue hover:text-[#041436] transition-colors"
                  >
                    info@waterzone.in
                  </a>
                </p>
              </div>
            </div>

            {/* Right Clean Circular Feature Image */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] lg:w-[410px] lg:h-[410px] rounded-full overflow-hidden shadow-[0_18px_45px_rgba(2,49,141,0.12)] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1000&auto=format&fit=crop"
                  alt="Water Zone engineering and purity consultation desk"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Rectangular Accent Info Blocks: CALL US / LOCATION / HOURS */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#dce6f8] px-6 py-7 sm:px-7 sm:py-8">
              <div className="flex items-center gap-2 text-[#041436] mb-3">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  call
                </span>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
                  Call Us
                </h2>
              </div>
              <div className="space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                <a
                  href="tel:+917867891999"
                  className="block hover:text-primary-blue transition-colors"
                >
                  +91 7867891999,
                </a>
                <a
                  href="tel:+919843017435"
                  className="block hover:text-primary-blue transition-colors"
                >
                  +91 98430 17435, +91 98941 88975
                </a>
              </div>
            </div>

            <div className="bg-[#dce6f8] px-6 py-7 sm:px-7 sm:py-8">
              <div className="flex items-center gap-2 text-[#041436] mb-3">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  location_on
                </span>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
                  Location
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                NO: 12, West Power House Road, Near Post Office, Tatabad,
                Coimbatore - 641012
                <span className="block text-primary-blue font-semibold mt-1">
                  Saravanampatti • Sulur • Vadavalli
                </span>
              </p>
            </div>

            <div className="bg-[#dce6f8] px-6 py-7 sm:px-7 sm:py-8">
              <div className="flex items-center gap-2 text-[#041436] mb-3">
                <span className="material-symbols-outlined text-[18px] text-primary-blue">
                  schedule
                </span>
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em]">
                  Hours
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Mon – Sat: 9:00 AM – 8:00 PM IST,
                <span className="block text-primary-blue font-semibold mt-1">
                  24-Hour Doorstep Service Dispatch
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. CONVERSATIONAL TOPIC-PILL & INLINE CONTACT FORM
          ═══════════════════════════════════════════ */}
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 pt-12 pb-6">
        <ConsultationForm />
      </section>

      {/* ═══════════════════════════════════════════
          3. STYLISH INTERACTIVE MAP VIEW
          ═══════════════════════════════════════════ */}
      <RealMapView />
    </div>
  );
}
