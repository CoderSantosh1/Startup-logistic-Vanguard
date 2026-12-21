"use client";
import { useState } from "react";
import Link from "next/link";

const plans: [string, number | null, string[]][] = [["Starter", 0, ["Instant quote requests", "Shipment tracking", "Email support"]], ["Growth", 149, ["Everything in Starter", "Dedicated coordinator", "Monthly reports"]], ["Enterprise", null, ["Everything in Growth", "Custom integrations", "Contract rates"]]];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="mb-10 inline-flex rounded-full border border-mist bg-snow p-1">
        {([["Monthly", false], ["Yearly, 2 months free", true]] as [string, boolean][]).map(([l, v]) => <button key={l} aria-pressed={yearly === v} onClick={() => setYearly(v)} className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${yearly === v ? "bg-signal" : ""}`}>{l}</button>)}
      </div>
      <div className="grid items-end gap-5 md:grid-cols-3">
        {plans.map(([name, price, list], i) => (
          <div key={name} className={`arch border px-8 pb-8 pt-20 text-center transition hover:-translate-y-2 ${i === 1 ? "border-harbor bg-harbor text-fog md:pb-14" : "border-mist bg-snow"}`}>
            <h2 className="text-2xl font-bold">{name}</h2>
            <p key={String(yearly)} className="rise mt-4 font-display text-4xl text-signal">{price === null ? "Custom" : `$${yearly ? (price ?? 0) * 10 : price}`}</p>
            <p className="text-xs opacity-70">{price === null ? "Talk to us" : yearly ? "per year" : "per month"}</p>
            <ul className="mt-6 space-y-2 text-sm">{list.map((x) => <li key={x}>{x}</li>)}</ul>
            <Link href="/contact" className="btn btn-fill mt-8">Choose {name}</Link>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-steel">Sample prices. Replace them with yours. Freight charges are quoted separately.</p>
    </>
  );
}
