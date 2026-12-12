"use client";

import { useState } from "react";

export default function ProductDetailEnquiry({
  productTitle,
}: {
  productTitle: string;
}) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="enquire" className="wz-enq-sec">
      <div className="wz-enq-card">
        <div className="wz-enq-grid">
          <div className="wz-enq-left">
            <span className="wz-pdetail-related-kicker">
              Coimbatore Technical Desk
            </span>
            <h2 className="wz-enq-h2">
              Book Free TDS Check &amp; Quote for {productTitle}
            </h2>
            <p className="wz-enq-copy">
              Share your area in Coimbatore and water source. Our technician
              will verify raw water TDS at your tap and confirm installation
              compatibility within 24 hours.
            </p>
            <div className="wz-enq-bullets">
              <div className="wz-enq-bullet">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  check_circle
                </span>
                <span>Complimentary on-site TDS &amp; hardness check</span>
              </div>
              <div className="wz-enq-bullet">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  check_circle
                </span>
                <span>Genuine multi-brand membranes &amp; spares</span>
              </div>
              <div className="wz-enq-bullet">
                <span className="material-symbols-outlined wz-ic-18 wz-ic-primary">
                  check_circle
                </span>
                <span>24-hour doorstep installation &amp; AMC support</span>
              </div>
            </div>
          </div>

          <div className="wz-enq-right">
            {submitted ? (
              <div className="wz-enq-success">
                <div className="wz-enq-success-icon">
                  <span className="material-symbols-outlined wz-ic-30">
                    check_circle
                  </span>
                </div>
                <h3 className="wz-enq-success-h3">
                  Request Received for {productTitle}
                </h3>
                <p className="wz-enq-success-p">
                  Our Tatabad engineering desk has logged your inquiry and will
                  contact you shortly to schedule a water check.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="wz-btn-outline wz-btn-xs"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form
                className="wz-enq-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="wz-enq-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Karthik Subramanian"
                    className="wz-enq-input"
                  />
                </div>
                <div>
                  <label className="wz-enq-label">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98430 17435"
                    className="wz-enq-input"
                  />
                </div>
                <div>
                  <label className="wz-enq-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="wz-enq-input"
                  />
                </div>
                <div>
                  <label className="wz-enq-label">
                    Water Source &amp; Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Borewell — Tatabad, Coimbatore"
                    className="wz-enq-input"
                  />
                </div>
                <div className="wz-enq-full">
                  <label className="wz-enq-label">
                    Installation Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder={`Preferred installation date or questions about ${productTitle}...`}
                    className="wz-enq-input wz-enq-textarea"
                  />
                </div>
                <div className="wz-enq-full wz-enq-submit-wrap">
                  <button
                    type="submit"
                    className="wz-btn-primary wz-enq-submit-btn"
                  >
                    <span>Request Free Site Check &amp; Quote</span>
                    <span className="material-symbols-outlined wz-ic-18">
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
