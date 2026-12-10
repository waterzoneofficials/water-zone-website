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
    <section
      id="map-view"
      className="w-full max-w-[1240px] mx-auto px-4 md:px-6 lg:px-10 py-10 sm:py-14 scroll-mt-24"
    >
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#041436] via-[#071f52] to-[#02318d] text-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_60px_rgba(4,20,54,0.22)]">
        {/* Atmospheric Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400/10 blur-3xl"
        />

        {/* Header Row + Map Style Switcher */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] uppercase tracking-[0.16em] font-bold">
                Live Coimbatore Service Map
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Visit Our Headquarters &amp; Service Hubs
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/85 mt-2 leading-relaxed">
              Select a Coimbatore hub to preview live map coordinates, dispatch
              windows, and turn-by-turn directions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Map / Satellite Frosted Switch */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setMapType("m")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  mapType === "m"
                    ? "bg-white text-[#041436] shadow-xs"
                    : "text-blue-100 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">
                  map
                </span>
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setMapType("k")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  mapType === "k"
                    ? "bg-white text-[#041436] shadow-xs"
                    : "text-blue-100 hover:text-white"
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">
                  satellite_alt
                </span>
                <span>Satellite</span>
              </button>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="wz-btn-inverse px-5 py-2.5 text-xs"
            >
              <span className="material-symbols-outlined text-[16px]">
                directions
              </span>
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Interactive Split: Left Hub Selector Stack + Right Framed Live Map */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Hub Selector Cards Stack */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {HUB_LOCATIONS.map((hub) => {
              const isSelected = hub.id === selectedHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(hub)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-slate-900 border-white shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
                      : "bg-white/[0.07] hover:bg-white/[0.12] text-white border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-blue-50 text-primary-blue border border-blue-100"
                          : "bg-white/10 text-blue-200"
                      }`}
                    >
                      {hub.badge}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        isSelected ? "text-primary-blue" : "text-blue-200"
                      }`}
                    >
                      {isSelected ? "my_location" : "location_on"}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold leading-snug">{hub.name}</h3>
                  <p
                    className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${
                      isSelected ? "text-slate-600" : "text-blue-100/75"
                    }`}
                  >
                    {hub.address}
                  </p>
                  <div
                    className={`mt-2 pt-2 border-t flex items-center justify-between text-[11px] font-semibold ${
                      isSelected
                        ? "border-slate-100 text-emerald-700"
                        : "border-white/10 text-emerald-300"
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
          <div className="lg:col-span-8 relative min-h-[340px] sm:min-h-[450px] rounded-2xl overflow-hidden border border-white/20 bg-slate-900 shadow-2xl">
            <iframe
              key={`${selectedHub.id}-${mapType}`}
              title={`Water Zone Map - ${selectedHub.name}`}
              src={embedSrc}
              className="w-full h-full min-h-[340px] sm:min-h-[450px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Active Hub Details Pill Overlay (Desktop) */}
            <div className="hidden sm:flex flex-col gap-2.5 absolute bottom-4 left-4 right-4 md:right-auto md:max-w-sm bg-white/95 backdrop-blur-xl text-slate-900 p-4 rounded-2xl border border-slate-200/90 shadow-2xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue">
                      {selectedHub.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                    {selectedHub.name}
                  </h4>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 shrink-0">
                  {selectedHub.eta}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {selectedHub.hours}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={`tel:${selectedHub.phone.replace(/\s+/g, "")}`}
                  className="wz-btn-outline flex-1 py-1.5 px-3 text-xs"
                >
                  <span className="material-symbols-outlined text-[14px] text-primary-blue">
                    call
                  </span>
                  <span>Call Hub</span>
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wz-btn-primary flex-1 py-1.5 px-3 text-xs"
                >
                  <span className="material-symbols-outlined text-[14px]">
                    open_in_new
                  </span>
                  <span>Open Map</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Coverage Bar */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-5 mt-8 pt-6 border-t border-white/15">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80 block">
              Service Coverage
            </span>
            <span className="text-xl sm:text-2xl font-bold text-white mt-0.5 block">
              14+ Zones
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80 block">
              Water Profiling
            </span>
            <span className="text-xl sm:text-2xl font-bold text-white mt-0.5 block">
              12,000+ TDS Logs
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80 block">
              First-Visit Fix
            </span>
            <span className="text-xl sm:text-2xl font-bold text-emerald-300 mt-0.5 block">
              98.4%
            </span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80 block">
              Response SLA
            </span>
            <span className="text-xl sm:text-2xl font-bold text-white mt-0.5 block">
              24-Hr Dispatch
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
