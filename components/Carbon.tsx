"use client";
import { useState } from "react";

// Typical well-to-wheel factors in grams CO2e per tonne-km (rounded, for illustration).
const factors = { Air: 600, Road: 100, Rail: 25, Ocean: 15 };

export default function Carbon() {
  const [t, setT] = useState(10);
  const [km, setKm] = useState(5000);
  return (
    <div className="rounded-3xl border border-mist bg-snow p-8">
      <div className="grid gap-6 md:grid-cols-2">
        {([["Weight", t, setT, 1, 100, "t"], ["Distance", km, setKm, 500, 20000, "km"]] as [string, number, (n: number) => void, number, number, string][]).map(([l, v, set, min, max, u]) => (
          <label key={l} className="text-sm font-semibold">{l}: {v.toLocaleString("en-US")} {u}<input type="range" min={min} max={max} step={min} value={v} onChange={(e) => set(+e.target.value)} className="mt-3 w-full accent-flame" /></label>
        ))}
      </div>
      <div className="mt-8 space-y-4">
        {Object.entries(factors).map(([mode, f]) => (
          <div key={mode} className="grid grid-cols-[4rem_1fr_6rem] items-center gap-4 text-sm">
            <span>{mode}</span>
            <span className="h-4 rounded-full bg-mist"><span className="block h-full rounded-full bg-sea transition-all duration-500" style={{ width: `${Math.max(2, (f / 600) * 100)}%` }} /></span>
            <span className="text-right font-semibold">{((t * km * f) / 1e6).toFixed(1)} t</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-steel">Rough estimate in tonnes of CO₂e. Use an audited method for reporting.</p>
    </div>
  );
}
