import {
  IIROS_COMPARISON_ROWS,
  IIROS_PRODUCTS,
} from "@/data/iirosImploderData";

interface IiRosProductsSectionProps {
  onEnquire: (productName: string) => void;
}

export default function IiRosProductsSection({
  onEnquire,
}: IiRosProductsSectionProps) {
  return (
    <section
      id="iiros-imploders"
      className="wz-iiros-sec wz-iiros-products-wrap"
    >
      <div className="wz-container">
        <div className="wz-iiros-subhead">
          <span className="wz-iiros-pill">
            <span className="wz-iiros-pill-dot" />
            <span>IIROS Water Imploder Series • Zero Waste Technology</span>
          </span>
          <h2 className="wz-iiros-hero-h2">
            Hybrid &amp; Super Hybrid Water Imploders
          </h2>
          <p className="wz-iiros-desc">
            Non-contact, salt-free electromagnetic and multi-core variable
            frequency conditioning systems for homes, farms, poultry,
            construction, commercial complexes, boilers, and cooling towers.
          </p>
        </div>

        {/* Showcase Hybrid & Super Hybrid Products Separately */}
        <div className="wz-iiros-prod-stack">
          {IIROS_PRODUCTS.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="wz-iiros-prod-card"
            >
              <div className="wz-iiros-prod-media">
                <img
                  src={product.image}
                  alt={product.alt}
                  className="wz-iiros-prod-img"
                />
                <div className="wz-iiros-prod-overlay-badges">
                  <span className="wz-iiros-chip-blue">
                    {product.capacityLabel}
                  </span>
                  <span className="wz-iiros-chip-green">
                    {product.tdsLabel}
                  </span>
                </div>
              </div>

              <div className="wz-iiros-prod-body">
                <div className="wz-iiros-prod-head">
                  <span className="wz-iiros-kicker">{product.badge}</span>
                  <h3 className="wz-iiros-prod-title">{product.name}</h3>
                  <p className="wz-iiros-prod-desc">{product.description}</p>
                </div>

                {/* Technical Specifications Grid */}
                <div className="wz-iiros-specs-box">
                  <h4 className="wz-iiros-box-lbl">Technical Specifications</h4>
                  <div className="wz-iiros-specs-grid">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="wz-iiros-spec-item">
                        <span className="wz-iiros-spec-k">{spec.label}</span>
                        <span className="wz-iiros-spec-v">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features & Benefits Split */}
                <div className="wz-iiros-fb-grid">
                  <div>
                    <h4 className="wz-iiros-box-lbl">Key Features</h4>
                    <ul className="wz-iiros-mini-list">
                      {product.features.map((feat) => (
                        <li key={feat} className="wz-iiros-mini-li">
                          <span className="material-symbols-outlined wz-ic-16 wz-iiros-blue-ic">
                            bolt
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="wz-iiros-box-lbl">Verified Benefits</h4>
                    <ul className="wz-iiros-mini-list">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="wz-iiros-mini-li">
                          <span className="material-symbols-outlined wz-ic-16 wz-iiros-green-ic">
                            check_circle
                          </span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Applications Tags & Enquiry Action */}
                <div className="wz-iiros-prod-foot">
                  <div className="wz-iiros-app-tags">
                    {product.applications.map((app) => (
                      <span key={app} className="wz-iiros-app-tag">
                        {app}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onEnquire(product.name)}
                    className="wz-iiros-btn-green"
                  >
                    <span>Enquire About {product.name}</span>
                    <span className="material-symbols-outlined wz-ic-16">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Professional Product Comparison Table */}
        <div className="wz-iiros-compare-wrap">
          <div className="wz-iiros-subhead">
            <span className="wz-iiros-kicker">Side-by-Side Comparison</span>
            <h3 className="wz-iiros-h3">
              Hybrid vs Super Hybrid Water Imploder
            </h3>
            <p className="wz-iiros-desc">
              Compare capacity, voltage, TDS tolerance, and application scale
              between the domestic Hybrid and industrial Super Hybrid variants.
            </p>
          </div>

          <div className="wz-iiros-table-scroll">
            <table className="wz-iiros-table">
              <thead>
                <tr>
                  <th>Technical Parameter</th>
                  <th>IIROS Hybrid (Domestic)</th>
                  <th className="wz-iiros-th-green">
                    IIROS Super Hybrid (Commercial / Industrial)
                  </th>
                </tr>
              </thead>
              <tbody>
                {IIROS_COMPARISON_ROWS.map((row) => (
                  <tr key={row.parameter}>
                    <td className="wz-iiros-td-param">{row.parameter}</td>
                    <td>{row.hybrid}</td>
                    <td className="wz-iiros-td-super">{row.superHybrid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
