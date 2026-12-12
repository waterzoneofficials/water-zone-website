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
    <section className="wz-brands-sec">
      <div className="wz-brands-inner">
        <div className="wz-brands-stack">
          {/* Top Divider Caption */}
          <div className="wz-brands-caption-row">
            <div className="wz-brands-line-l" />
            <p className="wz-brands-caption">
              Trusted by <span className="wz-brands-caption-bold">4,900+</span>{" "}
              homes, hospitals &amp; industries across Coimbatore
            </p>
            <div className="wz-brands-line-r" />
          </div>

          {/* Smooth Horizontal Marquee Strip */}
          <div className="wz-brands-viewport">
            {/* Edge fade overlays */}
            <div className="wz-brands-fade-l" />
            <div className="wz-brands-fade-r" />

            <div className="wz-brands-track">
              {[...brandList, ...brandList].map((brand, index) => (
                <div key={`${brand.name}-${index}`} className="wz-brand-chip">
                  <span className="material-symbols-outlined wz-ic-20 wz-ic-primary">
                    {brand.icon}
                  </span>
                  <div className="wz-brand-chip-text">
                    <span className="wz-brand-chip-name">{brand.name}</span>
                    <span className="wz-brand-chip-tag">{brand.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
