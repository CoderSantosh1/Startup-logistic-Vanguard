"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";

const lanes = [
  { from: "Mumbai", to: "Rotterdam", icon: "ship", mode: "Ocean freight", img: "services/ocean-freight" },
  { from: "Shanghai", to: "Los Angeles", icon: "ship", mode: "Ocean freight", img: "network/port" },
  { from: "Dubai", to: "New York", icon: "plane", mode: "Air freight", img: "services/air-freight-2" },
  { from: "Singapore", to: "Sydney", icon: "plane", mode: "Air freight", img: "insights/choosing-ocean-or-air" },
];

// The photo follows the selected route; routes also advance on their own until the pointer is over them.
export default function Network() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % lanes.length), 5000);
    return () => clearTimeout(t);
  }, [i, hold]);
  const lane = lanes[i];
  return (
    <section className="corrugated-dark bg-snow py-20 md:py-28" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative mb-6">
          <div aria-hidden="true" className="absolute inset-0 -translate-x-3 translate-y-3 bg-signal md:-translate-x-5 md:translate-y-5" />
          {/* All photos are stacked and cross-faded, so there is never an empty frame between routes. */}
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-harbor bg-harbor lg:aspect-[5/4]">
            {lanes.map((l, n) => (
              <Photo key={l.img} src={l.img} alt={n === i ? `${l.mode} from ${l.from} to ${l.to}` : ""} className={`absolute inset-0 transition duration-700 ${n === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} sizes="(min-width:1024px) 52vw, 100vw" />
            ))}
          </div>
          <div key={lane.from} className="rise absolute -bottom-8 left-4 right-4 border-2 border-harbor bg-harbor p-4 text-snow md:left-8 md:right-8 md:p-5">
            <p className="text-xs font-semibold text-signal">{lane.mode}</p>
            <div className="mt-2 flex items-center gap-3 font-display text-lg font-extrabold md:text-2xl">
              {lane.from}
              <span className="relative mx-1 h-7 flex-1">
                <span aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-snow/40" />
                <span key={hold ? "held" : "run"} aria-hidden="true" className="fill-x absolute inset-x-0 top-1/2 border-t-2 border-signal" style={{ animationDuration: "5s" }} />
                <Icon name={lane.icon} className="absolute left-1/2 top-0 size-7 -translate-x-1/2 bg-harbor px-0.5 text-signal" />
              </span>
              {lane.to}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-extrabold leading-none md:text-6xl">One network, every coast.</h2>
          <ul className="mt-8 space-y-2">
            {lanes.map((l, n) => (
              <li key={l.from}>
                <button onClick={() => setI(n)} onMouseEnter={() => setI(n)} aria-pressed={n === i} className={`flex w-full cursor-pointer items-center gap-4 border-2 border-harbor p-2 pr-4 text-left font-display text-lg font-bold transition sm:text-xl ${n === i ? "translate-x-2 bg-harbor text-snow" : "bg-snow hover:bg-fog"}`}>
                  <Photo src={l.img} alt="" className="size-14 shrink-0" sizes="4rem" />
                  <span className="flex-1">{l.from} to {l.to}</span>
                  <Icon name={l.icon} className={`size-6 shrink-0 ${n === i ? "text-signal" : "text-flame"}`} />
                </button>
              </li>
            ))}
          </ul>
          <Link href="/network" className="btn btn-fill mt-8">See the network <Icon name="arrow" className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}
