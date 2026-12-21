"use client";
import { useState } from "react";
import { quotes, partners } from "@/lib/data";
import Icon from "../Icon";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  return (
    <section className="overflow-hidden bg-signal py-20 md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="label !text-harbor mb-3">Testimonials</p>
          <h2 className="text-4xl font-extrabold leading-none md:text-6xl">Heard on the dock.</h2>
          <p className="mt-4 max-w-sm font-medium">Sample quotes. Swap in approved words from real customers.</p>
          <div className="mt-8 flex gap-3">
            <button onClick={() => setI((i + quotes.length - 1) % quotes.length)} aria-label="Previous quote" className="btn btn-line cursor-pointer !px-4"><Icon name="arrow" className="size-4 rotate-180" /></button>
            <button onClick={() => setI((i + 1) % quotes.length)} aria-label="Next quote" className="btn cursor-pointer bg-harbor !px-4 text-snow hover:bg-snow hover:text-harbor"><Icon name="arrow" className="size-4" /></button>
          </div>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 bg-harbor" />
          <figure key={i} aria-live="polite" className="flap relative border-2 border-harbor bg-snow p-8 md:p-12">
            <span aria-hidden="true" className="absolute right-6 top-0 font-display text-9xl font-extrabold leading-none text-signal">&ldquo;</span>
            <blockquote className="relative font-display text-2xl font-bold leading-snug md:text-3xl">{q.text}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3"><span className="flex size-11 items-center justify-center bg-harbor font-display font-bold text-signal">{q.who.slice(-1)}</span><span><b className="block">{q.who}</b><span className="text-sm text-steel">{q.role}</span></span></figcaption>
            <div className="mt-6 flex gap-2" aria-hidden="true">{quotes.map((_, n) => <span key={n} className={`h-1.5 transition-all ${n === i ? "w-10 bg-signal" : "w-4 bg-mist"}`} />)}</div>
          </figure>
        </div>
      </div>
      <div aria-hidden="true" className="mt-16 overflow-hidden border-y-2 border-harbor bg-harbor py-3 text-snow">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-lg font-bold">
          {[...partners, ...partners, ...partners, ...partners].map((p, n) => <span key={n} className="flex items-center gap-12">{p.group}<span className="text-signal">/</span></span>)}
        </div>
      </div>
    </section>
  );
}
