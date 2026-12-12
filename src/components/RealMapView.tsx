"use client";

import { useState } from "react";

interface HubLocation {
  id: string;
  name: string;
  badge: string;
  address: string;
  phone: string;
  hours: string;
  eta: string;
  mapQuery: string;
}

const HUB_LOCATIONS: HubLocation[] = [
  {
    id: "tatabad-hq",
    name: "Tatabad Headquarters",
    badge: "Flagship Showroom",
    address:
      "NO: 12, Thirumugam Nilayam, West Power House Road, Near Post Office, Tatabad, Coimbatore - 641012",
    phone: "+91 7867891999",
    hours: "Mon – Sat: 9:00 AM – 8:00 PM",
    eta: "15–30 min dispatch",
    mapQuery: "West Power House Road, Tatabad, Coimbatore, Tamil Nadu 641012",
  },
  {
    id: "saravanampatti",
    name: "Saravanampatti Hub",
    badge: "IT Corridor Zone",
    address:
      "Sathy Main Road, Near CHIL SEZ IT Park, Saravanampatti, Coimbatore - 641035",
    phone: "+91 98430 17435",
    hours: "Mon – Sat: 9:00 AM – 7:30 PM",
    eta: "30–45 min dispatch",
    mapQuery: "Saravanampatti, Coimbatore, Tamil Nadu 641035",
  },
  {
    id: "sulur",
    name: "Sulur Industrial Depot",
    badge: "Commercial & RO Plants",
    address:
      "Trichy Main Road, Sulur Industrial Estate, Coimbatore - 641402",
    phone: "+91 98941 88975",
    hours: "Mon – Sat: 8:30 AM – 7:00 PM",
    eta: "45 min industrial team",
    mapQuery: "Sulur, Coimbatore, Tamil Nadu 641402",
  },
  {
    id: "vadavalli",
    name: "Vadavalli Service Center",
    badge: "West Coimbatore",
    address: "Marudhamalai Main Road, Vadavalli, Coimbatore - 641041",
    phone: "+91 98430 17435",
    hours: "Mon – Sat: 9:00 AM – 7:30 PM",
    eta: "30–45 min dispatch",
    mapQuery: "Vadavalli, Coimbatore, Tamil Nadu 641041",
  },
];

export default function RealMapView() {
  const [selectedHub, setSelectedHub] = useState<HubLocation>(HUB_LOCATIONS[0]);
  const [mapType, setMapType] = useState<"m" | "k">("m");

  const encodedQuery = encodeURIComponent(selectedHub.mapQuery);
  const embedSrc = `https://maps.google.com/maps?q=${encodedQuery}&t=${mapType}&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section id="map-view" className="wz-map-sec">
      <div className="wz-map-shell">
        {/* Atmospheric Ambient Glows */}
        <div aria-hidden="true" className="wz-map-glow-tr" />
        <div aria-hidden="true" className="wz-map-glow-bl" />

        {/* Header Row + Map Style Switcher */}
        <div className="wz-map-head">
          <div className="wz-map-head-left">
            <div className="wz-map-pill">
              <span className="wz-map-pill-dot" />
              <span className="wz-map-pill-txt">
                Live Coimbatore Service Map
              </span>
            </div>
            <h2 className="wz-map-h2">
              Visit Our Headquarters &amp; Service Hubs
            </h2>
            <p className="wz-map-sub">
              Select a Coimbatore hub to preview live map coordinates, dispatch
              windows, and turn-by-turn directions.
            </p>
          </div>

          <div className="wz-map-controls">
            {/* Map / Satellite Frosted Switch */}
            <div className="wz-map-switch">
              <button
                type="button"
                onClick={() => setMapType("m")}
                className={`wz-map-tab ${
                  mapType === "m" ? "wz-map-tab-active" : ""
                }`}
              >
                <span className="material-symbols-outlined wz-ic-15">map</span>
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setMapType("k")}
                className={`wz-map-tab ${
                  mapType === "k" ? "wz-map-tab-active" : ""
                }`}
              >
                <span className="material-symbols-outlined wz-ic-15">
                  satellite_alt
                </span>
                <span>Satellite</span>
              </button>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wz-btn-inverse wz-map-dir-btn"
            >
              <span className="material-symbols-outlined wz-ic-16">
                directions
              </span>
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Interactive Split: Left Hub Selector Stack + Right Framed Live Map */}
        <div className="wz-map-split">
          {/* Hub Selector Cards Stack */}
          <div className="wz-map-hubs">
            {HUB_LOCATIONS.map((hub) => {
              const isSelected = hub.id === selectedHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`wz-map-hub-btn ${
                    isSelected ? "wz-map-hub-btn-active" : ""
                  }`}
                >
                  <div className="wz-map-hub-top">
                    <span
                      className={`wz-map-hub-badge ${
                        isSelected ? "wz-map-hub-badge-active" : ""
                      }`}
                    >
                      {hub.badge}
                    </span>
                    <span
                      className={`material-symbols-outlined wz-ic-18 ${
                        isSelected ? "wz-ic-primary" : "wz-ic-blue-light"
                      }`}
                    >
                      {isSelected ? "my_location" : "location_on"}
                    </span>
                  </div>
                  <h3 className="wz-map-hub-name">{hub.name}</h3>
                  <p
                    className={`wz-map-hub-addr ${
                      isSelected ? "wz-map-hub-addr-active" : ""
                    }`}
                  >
                    {hub.address}
                  </p>
                  <div
                    className={`wz-map-hub-foot ${
                      isSelected ? "wz-map-hub-foot-active" : ""
                    }`}
                  >
                    <span>{hub.eta}</span>
                    <span>{hub.phone}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stylish Embedded Google Map Container */}
          <div className="wz-map-frame-wrap">
            <iframe
              key={`${selectedHub.id}-${mapType}`}
              title={`Water Zone Map - ${selectedHub.name}`}
              src={embedSrc}
              className="wz-map-iframe"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Active Hub Details Pill Overlay (Desktop) */}
            <div className="wz-map-float-card">
              <div className="wz-map-float-top">
                <div>
                  <div className="wz-map-float-live">
                    <span className="wz-map-float-dot" />
                    <span className="wz-map-float-badge">
                      {selectedHub.badge}
                    </span>
                  </div>
                  <h4 className="wz-map-float-title">{selectedHub.name}</h4>
                </div>
                <span className="wz-map-float-eta">{selectedHub.eta}</span>
              </div>
              <p className="wz-map-float-hours">{selectedHub.hours}</p>
              <div className="wz-map-float-actions">
                <a
                  href={`tel:${selectedHub.phone.replace(/\s+/g, "")}`}
                  className="wz-btn-outline wz-map-float-btn"
                >
                  <span className="material-symbols-outlined wz-ic-14 wz-ic-primary">
                    call
                  </span>
                  <span>Call Hub</span>
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-btn-primary wz-map-float-btn"
                >
                  <span className="material-symbols-outlined wz-ic-14">
                    open_in_new
                  </span>
                  <span>Open Map</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Coverage Bar */}
        <div className="wz-map-coverage">
          <div>
            <span className="wz-map-cov-lbl">Service Coverage</span>
            <span className="wz-map-cov-val">14+ Zones</span>
          </div>
          <div>
            <span className="wz-map-cov-lbl">Water Profiling</span>
            <span className="wz-map-cov-val">12,000+ TDS Logs</span>
          </div>
          <div>
            <span className="wz-map-cov-lbl">First-Visit Fix</span>
            <span className="wz-map-cov-val wz-map-cov-val-emerald">98.4%</span>
          </div>
          <div>
            <span className="wz-map-cov-lbl">Response SLA</span>
            <span className="wz-map-cov-val">24-Hr Dispatch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
