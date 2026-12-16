"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import { CountUp } from "../Motion";
import { stats } from "@/lib/data";

// Add, remove or replace slides here. Use wide photos (1920px or more) with open sky for the text.
const slides = [
  { img: "slide-1", eyebrow: "Supply chain logistics", title: "Global Freight", alt: "Container ship and tugboat on calm water", pos: "object-center" },
  { img: "slide-2", eyebrow: "Ports and terminals", title: "Smooth Handover", alt: "Harbour cranes above stacked containers", pos: "object-bottom" },
  { img: "slide-3", eyebrow: "Connected network", title: "Every Coast", alt: "Aerial view of a large container port", pos: "object-center" },
  { img: "slide-4", eyebrow: "Yard and road", title: "Last Mile Ready", alt: "Container handler lifting a box in a yard", pos: "object-center" },
];
const TIME = 6000;

export default function Hero() {
  const [{ active, prev }, setSlide] = useState({ active: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const go = (n) => setSlide((s) => ({ active: n, prev: s.active }));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go((active + 1) % slides.length), TIME);
    return () => clearTimeout(t);
  }, [active, paused]);

  const slide = slides[active];
  return (
    <section aria-roledescription="carousel" aria-label="Highlights" className="relative flex min-h-[max(38rem,calc(100svh-4.5rem))] flex-col overflow-hidden">
      {slides.map((s, i) => (
        <div key={s.img} aria-hidden={i !== active} className={`absolute inset-0 ${i === active ? "z-[2]" : i === prev ? "z-[1]" : "invisible z-0"} ${i === active && prev !== null ? "arch-open" : ""}`}>
          <Image src={`/images/home/${s.img}.jpg`} alt={s.alt} fill priority={i === 0} sizes="100vw" className={`object-cover ${s.pos} ${i === active ? "hero-zoom" : ""}`} />
        </div>
      ))}
      <div aria-hidden="true" className="absolute inset-0 z-[3] bg-gradient-to-b from-cream/95 via-cream/35 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[3] h-56 bg-gradient-to-t from-plum/85 to-transparent" />

      <div key={slide.title} className="relative z-10 px-6 pt-14 text-center md:pt-20">
        <p className="rise text-sm font-semibold uppercase tracking-[.2em] text-rose-deep md:text-lg">{slide.eyebrow}</p>
        <h1 aria-label={slide.title} className="mt-3 text-[clamp(3rem,9vw,8rem)] font-bold leading-none">
          {slide.title.split(" ").map((word, w, all) => (
            <span key={word} aria-hidden="true">
              <span className="inline-block whitespace-nowrap">
              {[...word].map((c, i) => <span key={i} className="letter inline-block" style={{ animationDelay: `${(all.slice(0, w).join("").length + i) * 45}ms` }}>{c}</span>)}
              </span>
              {w < all.length - 1 && " "}
            </span>
          ))}
        </h1>
      </div>

      <div className="rise relative z-10 mt-7 flex flex-wrap justify-center gap-3 px-6" style={{ animationDelay: ".5s" }}>
        <Link href="/solutions" className="btn btn-fill">Explore Solutions</Link>
        <Link href="/quote" className="btn btn-line">Get a Freight Quote <Icon name="arrow" className="size-4" /></Link>
      </div>

      <div className="wrap relative z-10 mt-auto flex flex-col gap-6 pb-7 pt-24 text-cream md:flex-row md:items-end md:justify-between">
        <dl className="flex divide-x divide-cream/30">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-5 first:pl-0">
              <dt className="text-xs text-cream/80">{s.label}</dt>
              <dd className="font-display text-3xl font-bold"><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-3">
          {slides.map((s, i) => (
            <button key={s.img} onClick={() => go(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === active} className="h-8 w-12 cursor-pointer md:w-16">
              <span className="block h-1 overflow-hidden rounded bg-cream/35">
                {i === active && <span key={`${active}-${paused}`} className={`block h-full bg-rose ${paused ? "" : "fill-x"}`} />}
              </span>
            </button>
          ))}
          <button onClick={() => setPaused(!paused)} aria-pressed={paused} className="btn cursor-pointer border-cream/60 !px-4 !py-1.5 text-cream hover:bg-cream hover:text-plum">{paused ? "Play" : "Pause"}</button>
        </div>
      </div>
    </section>
  );
}
