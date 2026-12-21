"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

const modes = [
  { name: "Ocean", slug: "ocean-freight", icon: "ship", speed: 20, cost: 20, co2: 12 },
  { name: "Road", slug: "road-transport", icon: "truck", speed: 55, cost: 45, co2: 40 },
  { name: "Air", slug: "air-freight", icon: "plane", speed: 96, cost: 92, co2: 98 },
];

export default function Comparer() {
  const [urgency, setUrgency] = useState(30);
  const pick = urgency < 34 ? 0 : urgency < 68 ? 1 : 2;
  return (
    <div className="rounded-3xl border border-mist bg-snow p-6 md:p-10">
      <label htmlFor="urgency" className="font-semibold">How urgent is it?</label>
      <input id="urgency" type="range" min="0" max="100" value={urgency} onChange={(e) => setUrgency(+e.target.value)} className="mt-4 w-full accent-flame" />
      <div className="flex justify-between text-xs text-steel"><span>Can wait</span><span>Needed yesterday</span></div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {modes.map((m, i) => (
          <div key={m.name} className={`rounded-2xl border p-5 transition duration-500 ${i === pick ? "border-signal bg-signal/10 md:-translate-y-2" : "border-mist opacity-60"}`}>
            <div className="flex items-center gap-3"><Icon name={m.icon} /><h3 className="text-xl font-bold">{m.name}</h3></div>
            {([["Speed", m.speed], ["Cost", m.cost], ["CO₂", m.co2]] as [string, number][]).map(([k, v]) => (
              <div key={k} className="mt-3 flex items-center gap-3 text-xs">
                <span className="w-10 text-steel">{k}</span>
                <span className="h-1.5 flex-1 rounded bg-mist"><span className="block h-full rounded bg-harbor transition-all duration-700" style={{ width: `${i === pick ? v : v * 0.6}%` }} /></span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm" aria-live="polite">
        Suggested: <Link className="font-semibold text-flame underline" href={`/services/${modes[pick].slug}`}>{modes[pick].name}</Link>. Bars are relative, not measured values.
      </p>
    </div>
  );
}
