import Link from "next/link";

export interface ShowcaseHeroStat {
  value: string;
  label: string;
}

export interface ShowcaseHeroProps {
  breadcrumbCurrent?: string;
  badgeText: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  stats: ShowcaseHeroStat[];
  imageSrc?: string;
  imageAlt?: string;
  imageCaptionTitle: string;
  imageCaptionSub: string;
  extraBottomPadding?: boolean;
}

export default function ShowcaseHero({
  breadcrumbCurrent,
  badgeText,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  stats,
  imageSrc = "/water-purifier-plant.jpg",
  imageAlt = "Water Zone Industrial and Domestic RO Water Purification System",
  imageCaptionTitle,
  imageCaptionSub,
  extraBottomPadding = false,
}: ShowcaseHeroProps) {
  return (
    <section
      className={`relative w-full bg-gradient-to-b from-[#eaf2ff] via-[#f4f8ff] to-[#f4f8ff] border-b border-slate-200/70 pt-10 lg:pt-14 ${
        extraBottomPadding ? "pb-20 lg:pb-24" : "pb-12 lg:pb-16"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10">
        {breadcrumbCurrent && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-6"
          >
            <Link href="/" className="hover:text-primary-blue transition-colors">
              Home
            </Link>
            <span className="text-slate-300">/</span>
            <span>RO Water Purifiers in</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-semibold">
              {breadcrumbCurrent}
            </span>
          </nav>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Typography, Actions & Key Figures */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-primary-blue">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-blue" />
              <span className="text-[11px] uppercase tracking-wider font-bold">
                {badgeText}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-bold text-slate-900 tracking-tight leading-[1.12]">
              {titlePrefix}{" "}
              <span className="text-primary-blue">{titleHighlight}</span>
              {titleSuffix ? (
                <>
                  <br className="hidden sm:inline" /> {titleSuffix}
                </>
              ) : null}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href={primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-blue hover:bg-primary-blue/90 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <span>{primaryCtaLabel}</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </Link>

              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold border border-slate-300/90 transition-colors"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            {/* Clean Divider Key Stats */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-lg">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight block">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-500 font-medium block mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Product & Plant Showcase Frame */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_40px_rgba(2,49,141,0.06)] p-5 sm:p-8">
              <div className="flex items-center justify-center bg-white rounded-xl py-2">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full max-w-[360px] h-[220px] sm:h-[330px] object-contain mx-auto"
                />
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div>
                  <span className="text-sm font-bold text-slate-900 block">
                    {imageCaptionTitle}
                  </span>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    {imageCaptionSub}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary-blue text-[11px] font-bold shrink-0">
                  <span className="material-symbols-outlined text-[14px]">
                    verified
                  </span>
                  ISO Standard
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
