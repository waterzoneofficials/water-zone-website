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
    address: "Sathy Main Road, Near CHIL SEZ IT Park, Saravanampatti, Coimbatore - 641035",
    phone: "+91 98430 17435",
    hours: "Mon – Sat: 9:00 AM – 7:30 PM",
    eta: "30–45 min dispatch",
    mapQuery: "Saravanampatti, Coimbatore, Tamil Nadu 641035",
  },
  {
    id: "sulur",
    name: "Sulur Industrial Depot",
    badge: "Commercial & RO Plants",
    address: "Trichy Main Road, Sulur Industrial Estate, Coimbatore - 641402",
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
  const [mapType, setMapType] = useState<"m" | "k">("m"); // 'm' = Map, 'k' = Satellite

  const encodedQuery = encodeURIComponent(selectedHub.mapQuery);
  const embedSrc = `https://maps.google.com/maps?q=${encodedQuery}&t=${mapType}&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  return (
    <section
      id="map-view"
      className="w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-10 py-12"
    >
      <div className="p-6 lg:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-[0_12px_40px_rgba(2,49,141,0.06)]">
        {/* Section Header + Map Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-primary-blue mb-2">
              <span className="material-symbols-outlined text-lg">
                location_on
              </span>
              <span className="text-[11px] uppercase tracking-widest font-bold">
                Live Coimbatore Service Map
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              Visit Our Headquarters &amp; Service Hubs
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Select a Coimbatore service hub below to inspect the live location
              on the map, check technician dispatch windows, or get instant
              Google Maps directions.
            </p>
          </div>

          {/* Hub Selector Pills + Map/Satellite Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* Map / Satellite Switch */}
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setMapType("m")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  mapType === "m"
                    ? "bg-primary-blue text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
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
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  mapType === "k"
                    ? "bg-primary-blue text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold shadow-md shadow-primary-blue/20 transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">
                directions
              </span>
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Location Tabs Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {HUB_LOCATIONS.map((hub) => {
            const isSelected = hub.id === selectedHub.id;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => setSelectedHub(hub)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-primary-blue text-white border-primary-blue shadow-lg shadow-primary-blue/20"
                    : "bg-slate-50/80 hover:bg-slate-100 text-slate-900 border-slate-200/80"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-blue-50 text-primary-blue border border-blue-100"
                    }`}
                  >
                    {hub.badge}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      isSelected ? "text-white" : "text-primary-blue"
                    }`}
                  >
                    {isSelected ? "my_location" : "location_on"}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-snug">{hub.name}</h3>
                <p
                  className={`text-[11px] mt-1 line-clamp-1 ${
                    isSelected ? "text-blue-100" : "text-slate-500"
                  }`}
                >
                  {hub.eta}
                </p>
              </button>
            );
          })}
        </div>

        {/* Real Embedded Interactive Google Map Container */}
        <div className="relative w-full h-[320px] sm:h-[460px] lg:h-[500px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
          <iframe
            key={`${selectedHub.id}-${mapType}`}
            title={`Water Zone Map - ${selectedHub.name}`}
            src={embedSrc}
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Floating Active Hub Details Card (Bottom Left on Desktop) */}
          <div className="hidden md:flex flex-col gap-3 absolute bottom-5 left-5 max-w-sm bg-white/95 backdrop-blur-xl p-5 rounded-2xl border border-slate-200/90 shadow-2xl z-10">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary-blue">
                    {selectedHub.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {selectedHub.name}
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary-blue flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  storefront
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedHub.address}
            </p>

            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100">
              <span className="font-medium">{selectedHub.hours}</span>
              <span className="font-bold text-emerald-700">{selectedHub.eta}</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={`tel:${selectedHub.phone.replace(/\s+/g, "")}`}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px] text-primary-blue">
                  call
                </span>
                <span>Call Hub</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 rounded-xl bg-primary-blue hover:bg-primary-blue/90 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">
                  open_in_new
                </span>
                <span>Open Map</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Selected Hub Info Card (visible on small screens) */}
        <div className="md:hidden mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              {selectedHub.name}
            </h3>
            <span className="text-[11px] font-bold text-emerald-700">
              {selectedHub.eta}
            </span>
          </div>
          <p className="text-xs text-slate-600">{selectedHub.address}</p>
          <div className="flex items-center gap-2 pt-2">
            <a
              href={`tel:${selectedHub.phone.replace(/\s+/g, "")}`}
              className="flex-1 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs font-bold text-center"
            >
              Call {selectedHub.phone}
            </a>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2 rounded-xl bg-primary-blue text-white text-xs font-bold text-center"
            >
              Directions
            </a>
          </div>
        </div>

        {/* Bottom Coverage Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Service Coverage
            </span>
            <span className="text-2xl font-bold text-slate-900 mt-0.5 block">
              14+ Zones
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Full Coimbatore metropolitan &amp; industrial reach
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Water Profiling
            </span>
            <span className="text-2xl font-bold text-slate-900 mt-0.5 block">
              12,000+
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Borewell &amp; municipal TDS reports cataloged
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              First-Visit Fix
            </span>
            <span className="text-2xl font-bold text-primary-blue mt-0.5 block">
              98.4%
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Service vans stocked with genuine RO spares
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Warranty Backing
            </span>
            <span className="text-2xl font-bold text-slate-900 mt-0.5 block">
              24-Hr SLA
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Certified doorstep engineering response
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
