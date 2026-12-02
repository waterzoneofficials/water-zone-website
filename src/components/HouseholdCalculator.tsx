"use client";

import Link from "next/link";
import { useState } from "react";

export default function HouseholdCalculator() {
  const [occupants, setOccupants] = useState(4);
  const [dailyIntake, setDailyIntake] = useState(0.75);

  const totalGallonsPerDay = occupants * dailyIntake;
  const annualBottles = Math.round(totalGallonsPerDay * 365 * 7.5);
  const annualBottledCost = annualBottles * 0.35;
  const fiveYearBottledCost = annualBottledCost * 5;
  const fiveYearPurifierCost = 1350 + 120 * 4;
  const netSavings = Math.max(
    0,
    Math.round(fiveYearBottledCost - fiveYearPurifierCost)
  );

  const bottleBarPercent = Math.min(100, Math.round((annualBottles / 12000) * 100));

  return (
    <div className="relative rounded-3xl overflow-hidden bg-primary-container text-on-primary p-5 sm:p-space-lg lg:p-space-xl shadow-[0_24px_64px_rgba(14,59,67,0.2)]">
      {/* Background Wave Radial Accent */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary/30 blur-3xl pointer-events-none" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-desktop items-center relative z-10">
        <div className="lg:col-span-6">
          <span className="px-space-sm py-1 rounded-full bg-secondary-fixed/20 text-secondary-fixed font-label-sm text-label-sm uppercase tracking-widest inline-block mb-space-xs">
            Hydrologic Economic Index
          </span>
          <h2 className="text-2xl sm:text-headline-md lg:text-headline-lg font-light tracking-tight text-on-primary mb-space-sm leading-tight">
            Calculate Your Home&apos;s Plastic &amp; Capital Savings
          </h2>
          <p className="font-body-md text-body-md text-on-primary-container max-w-lg mb-space-lg">
            Transitioning an average family of four from delivered or bottled
            single-use water to an on-demand architectural filtration system
            eliminates hundreds of pounds of environmental plastic waste while
            saving thousands annually.
          </p>
          {/* Dynamic Visualizer Chart */}
          <div className="p-space-md rounded-2xl bg-primary/60 backdrop-blur-md max-w-md">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-sm text-label-sm text-secondary-fixed uppercase">
                Bottles Diverted Annually
              </span>
              <span className="font-headline-sm text-headline-sm text-on-primary font-bold">
                {annualBottles.toLocaleString()} units
              </span>
            </div>
            <div className="w-full bg-surface/20 rounded-full h-2 overflow-hidden">
              <div
                className="bg-secondary-fixed-dim h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.max(12, bottleBarPercent)}%` }}
              />
            </div>
            <div className="flex justify-between font-label-sm text-label-sm text-on-primary-container mt-2">
              <span>0 lbs Plastic Landfill</span>
              <span>100% Pure Alpine Tap</span>
            </div>
          </div>
        </div>

        {/* Interactive Calculator Widget */}
        <div className="lg:col-span-6 bg-surface-container-lowest/90 backdrop-blur-2xl text-on-surface rounded-3xl p-5 sm:p-space-lg shadow-xl">
          <div className="flex items-center justify-between mb-space-xs">
            <h3 className="font-headline-sm text-headline-sm text-primary font-medium">
              Household Estimator
            </h3>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary px-2.5 py-1 rounded-full bg-surface-container font-semibold">
              Live Modeling
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
            Adjust your household profile to compute your 5-year savings.
          </p>
          <div className="flex flex-col gap-space-md">
            <div>
              <div className="flex justify-between items-center mb-1">
                <label
                  className="font-label-md text-label-md text-primary font-medium"
                  htmlFor="householdMembers"
                >
                  Household Occupants
                </label>
                <span className="font-body-md text-body-md font-bold text-secondary">
                  {occupants} {occupants === 1 ? "Person" : "Persons"}
                </span>
              </div>
              <input
                className="w-full accent-secondary cursor-pointer h-2 bg-surface-container-low rounded-lg"
                id="householdMembers"
                max={10}
                min={1}
                type="range"
                value={occupants}
                onChange={(e) => setOccupants(parseInt(e.target.value, 10))}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label
                  className="font-label-md text-label-md text-primary font-medium"
                  htmlFor="dailyIntake"
                >
                  Daily Water Consumption per Person
                </label>
                <span className="font-body-md text-body-md font-bold text-secondary">
                  {dailyIntake.toFixed(2)} Gallons
                </span>
              </div>
              <input
                className="w-full accent-secondary cursor-pointer h-2 bg-surface-container-low rounded-lg"
                id="dailyIntake"
                max={2.0}
                min={0.5}
                step={0.25}
                type="range"
                value={dailyIntake}
                onChange={(e) => setDailyIntake(parseFloat(e.target.value))}
              />
            </div>

            <div className="p-space-md rounded-2xl bg-surface-container-low/60 flex flex-wrap sm:flex-nowrap items-center justify-between gap-space-sm mt-space-xs">
              <div>
                <span className="font-label-sm text-label-sm text-outline block uppercase tracking-wider font-semibold">
                  Estimated 5-Year Savings
                </span>
                <span className="font-headline-md text-headline-md font-bold text-primary tracking-tight">
                  ${netSavings.toLocaleString()}
                </span>
              </div>
              <Link
                className="w-full sm:w-auto text-center px-space-md py-space-sm rounded-full bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-all shrink-0 shadow-sm"
                href="/contact-us#schedule"
              >
                Claim Free Water Test
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
