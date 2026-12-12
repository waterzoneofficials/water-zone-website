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
      className={`wz-showcase-sec ${
        extraBottomPadding ? "wz-showcase-sec-pad-lg" : ""
      }`}
    >
      <div className="wz-showcase-inner">
        {breadcrumbCurrent && (
          <nav aria-label="Breadcrumb" className="wz-showcase-breadcrumb">
            <Link href="/" className="wz-showcase-bc-link">
              Home
            </Link>
            <span className="wz-showcase-bc-sep">/</span>
            <span>RO Water Purifiers in</span>
            <span className="wz-showcase-bc-sep">/</span>
            <span className="wz-showcase-bc-cur">{breadcrumbCurrent}</span>
          </nav>
        )}

        <div className="wz-showcase-grid">
          {/* Left Column: Clean Typography, Actions & Key Figures */}
          <div className="wz-showcase-left">
            <div className="wz-showcase-badge">
              <span className="wz-showcase-badge-dot" />
              <span className="wz-showcase-badge-txt">{badgeText}</span>
            </div>

            <h1 className="wz-showcase-h1">
              {titlePrefix}{" "}
              <span className="wz-showcase-h1-accent">{titleHighlight}</span>
              {titleSuffix ? (
                <>
                  <br className="wz-br-sm" /> {titleSuffix}
                </>
              ) : null}
            </h1>

            <p className="wz-showcase-sub">{subtitle}</p>

            <div className="wz-showcase-actions">
              <Link
                href={primaryCtaHref}
                className="wz-btn-primary wz-btn-md"
              >
                <span>{primaryCtaLabel}</span>
                <span className="material-symbols-outlined wz-ic-18">
                  arrow_forward
                </span>
              </Link>

              <Link
                href={secondaryCtaHref}
                className="wz-btn-outline wz-btn-md"
              >
                {secondaryCtaLabel}
              </Link>
            </div>

            {/* Clean Divider Key Stats */}
            <div className="wz-showcase-stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="wz-showcase-stat-val">{stat.value}</span>
                  <span className="wz-showcase-stat-lbl">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Product & Plant Showcase Frame */}
          <div className="wz-showcase-right">
            <div className="wz-showcase-frame">
              <div className="wz-showcase-img-wrap">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="wz-showcase-img"
                />
              </div>

              <div className="wz-showcase-caption-row">
                <div>
                  <span className="wz-showcase-cap-title">
                    {imageCaptionTitle}
                  </span>
                  <span className="wz-showcase-cap-sub">
                    {imageCaptionSub}
                  </span>
                </div>
                <span className="wz-showcase-iso-pill">
                  <span className="material-symbols-outlined wz-ic-14">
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
