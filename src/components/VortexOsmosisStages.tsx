"use client";

import { useState } from "react";

interface StageInfo {
  id: number;
  num: string;
  badge: string;
  title: string;
  shortDesc: string;
  category: string;
  desc: string;
  micron: string;
  eff: string;
  cert: string;
}

const STAGES: StageInfo[] = [
  {
    id: 1,
    num: "01",
    badge: "STAGE 01",
    title: "Sediment Hydro-Centrifuge",
    shortDesc:
      "Extracts micro-particulates, sand, rust, and silt down to 5 microns using kinetic spin.",
    category: "Mechanical",
    desc: "The primary defense envelope utilizes centrifugal hydrodynamic force to separate suspended solids, sand, and particulate rust without restricting mainline water pressure.",
    micron: "5.0 μm",
    eff: "99.8%",
    cert: "NSF/ANSI Standard 42",
  },
  {
    id: 2,
    num: "02",
    badge: "STAGE 02",
    title: "Catalytic Carbon Block",
    shortDesc:
      "High-density coconut carbon absorbs chlorine, chloramines, volatile organics, and odors.",
    category: "Adsorption",
    desc: "Engineered from sustainable activated coconut carbon with over 1,200 m²/g surface porosity to bind chlorine, volatile organic compounds, trihalomethanes, and artificial odors.",
    micron: "1.0 μm",
    eff: "99.2%",
    cert: "NSF/ANSI Standard 53",
  },
  {
    id: 3,
    num: "03",
    badge: "STAGE 03",
    title: "KDF-85 Redox Matrix",
    shortDesc:
      "Electrolytic copper-zinc alloy neutralizes heavy metals, nickel, and prevents microbial scale.",
    category: "Redox",
    desc: "High-purity granulated copper-zinc redox media that creates an electro-chemical reaction to convert harmful free chlorine to soluble chloride ions and safely entrap heavy metals.",
    micron: "0.5 μm",
    eff: "98.9%",
    cert: "WQA Gold Seal Certified",
  },
  {
    id: 4,
    num: "04",
    badge: "STAGE 04",
    title: "Sub-Micron Porous Ceramic",
    shortDesc:
      "Diatomaceous thermal barrier halts cysts, cryptosporidium, and micro-algae.",
    category: "Micro-Barrier",
    desc: "Diatomaceous micro-pore structure impervious to microscopic cysts, Giardia, and turbidity, providing physical defense upstream of the hyper-osmosis barrier.",
    micron: "0.2 μm",
    eff: "99.95%",
    cert: "ISO 11133 Standards",
  },
  {
    id: 5,
    num: "05",
    badge: "STAGE 05",
    title: "Patented Vortex Osmosis™ Core",
    shortDesc:
      "0.0001 micron hyper-filtration rejecting PFAS forever chemicals, arsenic, and nitrates.",
    category: "Membrane",
    desc: "Cross-flow cyclonic spiral wound membrane operating under micro-vortices. Removes synthetic chemicals, pharmaceuticals, microplastics, arsenic, and PFAS down to 0.0001 microns.",
    micron: "0.0001 μm",
    eff: "99.98%",
    cert: "NSF/ANSI Standard 58",
  },
  {
    id: 6,
    num: "06",
    badge: "STAGE 06",
    title: "UV-C Quantum LED Reactor",
    shortDesc:
      "275nm cold-state ultraviolet sterilization eradicates 99.999% of viral and bacterial pathogens.",
    category: "Photonic",
    desc: "High-frequency 275nm cold-state ultraviolet LED arrays disrupt bacterial and viral DNA strands instantly, ensuring 100% biological sterility without heating the water.",
    micron: "Sterilization",
    eff: "99.999%",
    cert: "EPA Est. Ultraviolet Standard",
  },
  {
    id: 7,
    num: "07",
    badge: "STAGE 07",
    title: "Alpine Mineral Infusion",
    shortDesc:
      "Restores bio-available Calcium, Magnesium, Potassium, and essential trace minerals.",
    category: "Mineral Balance",
    desc: "Replenishes beneficial calcium carbonate, magnesium bicarbonate, and essential ionic electrolytes to calibrate an ideal human metabolic pH between 7.5 and 8.0.",
    micron: "Ionic Matrix",
    eff: "Optimum pH",
    cert: "Codex Alimentarius Compliant",
  },
  {
    id: 8,
    num: "08",
    badge: "STAGE 08",
    title: "Far-Infrared Resonance",
    shortDesc:
      "Micro-clusters water molecules through bio-ceramic resonance for optimal intracellular hydration.",
    category: "Resonance",
    desc: "Specially formulated natural tourmaline and jade biospheres emit gentle 8-14μm far-infrared waves, decreasing water cluster size for immediate cellular bioavailability.",
    micron: "Resonance",
    eff: "+42% Cell Uptake",
    cert: "Proprietary Bio-Tech",
  },
  {
    id: 9,
    num: "09",
    badge: "STAGE 09",
    title: "Pure-Air Polishing Cell",
    shortDesc:
      "Final degasification chamber delivers crisp, silky alpine taste at natural spring mouthfeel.",
    category: "Polishing",
    desc: "Dual post-carbon microporous vacuum polisher eliminates any remnant dissolved atmospheric gases, yielding pristine crisp mountain runoff texture and refreshing sweetness.",
    micron: "Polishing",
    eff: "100% Clarity",
    cert: "Master Sommelier Approved",
  },
];

export default function VortexOsmosisStages() {
  const [activeId, setActiveId] = useState(1);
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
      {/* Interactive Stage Selector / List */}
      <div className="lg:col-span-7 flex flex-col gap-space-xs">
        {STAGES.map((stage) => {
          const isActive = stage.id === activeId;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`w-full text-left p-space-md rounded-2xl shadow-sm cursor-pointer transition-all duration-300 hover:bg-surface-container-low ${
                isActive
                  ? "bg-surface-container-low"
                  : "bg-surface-container-lowest"
              }`}
            >
              <div className="flex items-center justify-between gap-space-sm">
                <div className="flex items-center gap-space-md">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-label-sm text-label-sm shrink-0 transition-colors ${
                      isActive
                        ? "bg-primary-container text-on-primary"
                        : "bg-surface-container text-primary"
                    }`}
                  >
                    {stage.num}
                  </span>
                  <div>
                    <h4 className="font-headline-sm text-headline-sm text-primary">
                      {stage.title}
                    </h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {stage.shortDesc}
                    </p>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-secondary uppercase shrink-0 hidden sm:inline">
                  {stage.category}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Stage Detailed Telemetry Preview Panel (Sticky) */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <div className="p-5 sm:p-space-lg lg:p-space-xl rounded-3xl bg-surface-container-lowest shadow-xl flex flex-col gap-5 sm:gap-space-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-space-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
              <span className="font-label-sm text-label-sm text-outline uppercase">
                Active Stage Inspection
              </span>
            </div>
            <span className="px-space-md py-1 rounded-full bg-secondary-container/30 font-label-sm text-label-sm text-secondary font-semibold">
              {activeStage.badge}
            </span>
          </div>

          <div className="flex flex-col gap-space-xs">
            <h3 className="font-headline-md text-headline-md text-primary">
              {activeStage.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {activeStage.desc}
            </p>
          </div>

          {/* Molecular Visualization SVG */}
          <div className="w-full h-36 sm:h-48 rounded-2xl bg-surface-container-low/60 flex items-center justify-center p-4 sm:p-space-md relative overflow-hidden">
            <svg
              key={activeStage.id}
              className="w-full h-full text-secondary transition-all duration-500"
              viewBox="0 0 300 120"
            >
              <circle
                className="animate-spin"
                cx="150"
                cy="60"
                fill="none"
                r="45"
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeWidth="2"
                style={{
                  animationDuration: "12s",
                  transformOrigin: "center",
                }}
              />
              <circle
                cx="150"
                cy="60"
                fill="currentColor"
                fillOpacity="0.15"
                r="28"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="150" cy="60" fill="currentColor" r="8" />
              <path
                d="M 20 60 L 100 60"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <path
                d="M 200 60 L 280 60"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <circle cx="50" cy="60" fill="currentColor" r="3" />
              <circle cx="80" cy="60" fill="currentColor" r="4" />
              <circle cx="220" cy="60" fill="currentColor" r="2" />
              <circle cx="250" cy="60" fill="currentColor" r="2" />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-space-xs">
            <div className="p-space-md rounded-xl bg-surface flex flex-col">
              <span className="font-label-sm text-label-sm text-outline uppercase">
                Micron Rating
              </span>
              <span className="font-headline-sm text-headline-sm text-primary">
                {activeStage.micron}
              </span>
            </div>
            <div className="p-space-md rounded-xl bg-surface flex flex-col">
              <span className="font-label-sm text-label-sm text-outline uppercase">
                Efficiency Rate
              </span>
              <span className="font-headline-sm text-headline-sm text-secondary">
                {activeStage.eff}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-space-xs">
            <span className="font-label-sm text-label-sm text-outline uppercase">
              Certified Protocol:
            </span>
            <span className="font-label-md text-label-md text-primary">
              {activeStage.cert}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
