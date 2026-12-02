"use client";

const COIMBATORE_ZONES = [
  "Tatabad",
  "Saravanampatti",
  "Malumachampatti",
  "Sulur",
  "Kalangal",
  "NGGO Colony",
  "Thudiyalur",
  "kavundampalayam",
  "Edayarpalayam",
  "Vadavalli",
  "Ramanathapuram",
  "Selvapuram",
  "Perur",
  "Madukarai",
  "Kovaipudur",
];

export default function DealerSettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          System Settings &amp; Franchise Profile
        </h1>
        <p className="text-sm text-gray-500 font-medium mt-0.5">
          Authorized franchise identity, certified technician licenses, and territory service boundaries.
        </p>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-[0_2px_10px_rgb(0,0,0,0.02)] space-y-6">
        {/* Identity with Logo */}
        <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md shadow-blue-500/10 p-2.5 border border-gray-200 shrink-0">
            <img
              src="/water-zone.png"
              alt="Water Zone Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-xl text-gray-900">Kavitha Water Systems</h2>
              <span className="material-symbols-outlined text-primary-blue text-xl">verified</span>
            </div>
            <p className="text-sm text-gray-500 font-medium">Official Master Franchise • Tatabad Central Hub</p>
            <span className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
              Tier 1 Platinum Franchise
            </span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-100">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Franchise ID
            </span>
            <span className="font-bold text-primary-blue text-base">WZ-DLR-641012</span>
          </div>

          <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-100">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Authorized Contact
            </span>
            <span className="font-semibold text-gray-900">+91 98430 17435</span>
          </div>

          <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-100">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Headquarters Location
            </span>
            <span className="font-semibold text-gray-900">Tatabad, Coimbatore - 641012</span>
          </div>

          <div className="p-4 rounded-xl bg-gray-50/70 border border-gray-100">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">
              Franchise Email
            </span>
            <span className="font-semibold text-primary-blue">dealer@waterzone.in</span>
          </div>
        </div>

        {/* Territory Tags */}
        <div className="pt-4 border-t border-gray-100">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">
            Authorized Service Zones (14 Coimbatore Hubs)
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {COIMBATORE_ZONES.map((z) => (
              <span
                key={z}
                className="px-3 py-1.5 rounded-xl bg-blue-50 text-primary-blue font-semibold border border-blue-100"
              >
                {z}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
