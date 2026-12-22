"use client";
import { useState } from "react";
import { quotes } from "@/lib/data";
import Icon from "../Icon";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  return (
    <section className="overflow-hidden bg-signal py-20 md:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          
          <h2 className="text-4xl font-bold leading-tight md:text-4xl">What our clients say</h2>
          <div className="mt-8 flex gap-3">
            <button onClick={() => setI((i + quotes.length - 1) % quotes.length)} aria-label="Previous quote" className="btn btn-line cursor-pointer !px-4"><Icon name="arrow" className="size-4 rotate-180" /></button>
            <button onClick={() => setI((i + 1) % quotes.length)} aria-label="Next quote" className="btn cursor-pointer bg-harbor !px-4 text-snow hover:bg-snow hover:text-harbor"><Icon name="arrow" className="size-4" /></button>
          </div>
        </div>
        <div className="relative">
          <figure key={i} aria-live="polite" className="flap relative bg-snow p-8 md:p-12">
            <span aria-hidden="true" className="absolute right-6 top-0 font-display text-9xl font-bold leading-none text-signal">&ldquo;</span>
            <blockquote className="relative font-display text-2xl font-bold leading-snug md:text-3xl">{q.text}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3"><span className="flex size-11 items-center justify-center bg-harbor font-display font-bold text-signal">{q.who.slice(-1)}</span><span><b className="block">{q.who}</b><span className="text-sm text-steel">{q.role}</span></span></figcaption>
            <div className="mt-6 flex gap-2" aria-hidden="true">{quotes.map((_, n) => <span key={n} className={`h-1.5 transition-all ${n === i ? "w-10 bg-signal" : "w-4 bg-mist"}`} />)}</div>
          </figure>
        </div>
      </div>
    </section>
  );
}
