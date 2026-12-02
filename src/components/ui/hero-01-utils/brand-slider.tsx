"use client";

export interface BrandList {
  name: string;
  tag: string;
  icon: string;
}

interface BrandSliderProps {
  brandList: BrandList[];
}

export default function BrandSlider({ brandList }: BrandSliderProps) {
  return (
    <section className="w-full bg-white py-10 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative flex flex-col items-center text-center gap-6">
          {/* Top Divider Caption */}
          <div className="flex items-center justify-center gap-4 w-full max-w-xl">
            <div className="hidden sm:block h-px flex-1 bg-gradient-to-l from-slate-300 to-transparent" />
            <p className="text-xs sm:text-sm font-medium text-slate-500">
              Trusted by <span className="text-slate-900 font-bold">4,900+</span> homes, hospitals &amp; industries across Coimbatore
            </p>
            <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-slate-300 to-transparent" />
          </div>

          {/* Smooth Horizontal Marquee Strip */}
          <div className="relative w-full overflow-hidden py-2">
            {/* Edge fade overlays */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="flex w-max animate-wz-marquee hover:[animation-play-state:paused] gap-6 sm:gap-10">
              {[...brandList, ...brandList].map((brand, index) => (
                <div
                  key={`${brand.name}-${index}`}
                  className="flex items-center gap-3 px-5 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200/70 shrink-0 transition-colors hover:border-blue-200 hover:bg-blue-50/50"
                >
                  <span className="material-symbols-outlined text-[20px] text-primary-blue">
                    {brand.icon}
                  </span>
                  <div className="flex flex-col text-left leading-tight">
                    <span className="text-sm font-bold text-slate-800 tracking-tight whitespace-nowrap">
                      {brand.name}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      {brand.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes wz-marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-wz-marquee {
          animation: wz-marquee 26s linear infinite;
        }
      `}</style>
    </section>
  );
}
