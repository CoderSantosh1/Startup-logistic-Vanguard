"use client";
import { useState } from "react";

// SAMPLE TEXT ONLY. Replace with real, approved client quotes before going live.
const quotes = [
  ["We could see each handover and stopped chasing emails for updates.", "Sample client A", "Retail company"],
  ["Our documents were checked early, so nothing sat waiting at the border.", "Sample client B", "Manufacturer"],
  ["One coordinator handled sea and air together. It made planning simple.", "Sample client C", "Healthcare supplier"],
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  return (
    <section className="wrap pt-32 text-center" aria-labelledby="voices-title">
      <h2 id="voices-title" className="text-4xl font-bold md:text-5xl">Testimonials</h2>
      <p className="mt-3 text-sm text-mute">Sample quotes. Replace them with real client feedback.</p>
      <div className="relative mx-auto mt-12 grid max-w-2xl">
        {quotes.map(([text, name, role], i) => {
          const pos = (i - active + quotes.length) % quotes.length;
          return (
            <figure key={name} aria-hidden={pos !== 0} className="col-start-1 row-start-1 rounded-[2.5rem] border border-sand bg-ivory px-8 py-12 shadow-xl shadow-plum/5 transition-all duration-700 md:px-14"
              style={{ zIndex: quotes.length - pos, transform: `translateY(${pos * 18}px) scale(${1 - pos * 0.06}) rotate(${pos ? (pos === 1 ? 2.5 : -2.5) : 0}deg)` }}>
              <div className={pos ? "opacity-0 transition" : "opacity-100 transition delay-200"}>
                <span aria-hidden="true" className="font-display text-7xl leading-none text-rose">“</span>
                <blockquote className="font-display text-2xl leading-snug md:text-3xl">{text}</blockquote>
                <figcaption className="mt-6 flex items-center justify-center gap-3 text-left">
                  <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-plum font-display text-lg text-cream">{name.at(-1)}</span>
                  <span><span className="block text-sm font-bold">{name}</span><span className="block text-xs text-mute">{role}</span></span>
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>
      <div className="mt-14 flex justify-center gap-3">
        {quotes.map((q, i) => <button key={q[1]} aria-label={`Show quote ${i + 1}`} aria-pressed={i === active} onClick={() => setActive(i)} className={`h-3 cursor-pointer rounded-full transition-all duration-500 ${i === active ? "w-10 bg-rose-deep" : "w-3 bg-sand"}`} />)}
      </div>
    </section>
  );
}
