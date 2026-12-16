"use client";
import { useState } from "react";
import Link from "next/link";

const plans = [["Starter", 0, ["Instant quote requests", "Shipment tracking", "Email support"]], ["Growth", 149, ["Everything in Starter", "Dedicated coordinator", "Monthly reports"]], ["Enterprise", null, ["Everything in Growth", "Custom integrations", "Contract rates"]]];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="mb-10 inline-flex rounded-full border border-sand bg-ivory p-1">
        {[["Monthly", false], ["Yearly, 2 months free", true]].map(([l, v]) => <button key={l} aria-pressed={yearly === v} onClick={() => setYearly(v)} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${yearly === v ? "bg-rose" : ""}`}>{l}</button>)}
      </div>
      <div className="grid items-end gap-5 md:grid-cols-3">
        {plans.map(([name, price, list], i) => (
          <div key={name} className={`arch border px-8 pb-8 pt-20 text-center transition hover:-translate-y-2 ${i === 1 ? "border-plum bg-plum text-cream md:pb-14" : "border-sand bg-ivory"}`}>
            <h2 className="text-2xl font-bold">{name}</h2>
            <p key={String(yearly)} className="rise mt-4 font-display text-4xl text-rose">{price === null ? "Custom" : `$${yearly ? price * 10 : price}`}</p>
            <p className="text-xs opacity-70">{price === null ? "Talk to us" : yearly ? "per year" : "per month"}</p>
            <ul className="mt-6 space-y-2 text-sm">{list.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link href="/contact" className="btn btn-fill mt-8">Choose {name}</Link>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-mute">Sample prices. Replace them with yours. Freight charges are quoted separately.</p>
    </>
  );
}
