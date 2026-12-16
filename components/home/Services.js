"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "../Icon";
import Photo from "../Photo";
import { services } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % services.length), 6000);
    return () => clearTimeout(t);
  }, [active, paused]);
  const s = services[active];

  return (
    <section className="wrap pt-32" aria-labelledby="services-title" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 id="services-title" className="text-4xl font-bold md:text-5xl">Our services</h2>
        <Link href="/services" className="btn btn-line">All services</Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <ul>
          {services.map((x, i) => (
            <li key={x.slug}>
              <button onClick={() => setActive(i)} onPointerEnter={() => setActive(i)} aria-pressed={i === active}
                className={`relative flex w-full cursor-pointer items-center gap-4 border-b border-sand py-5 text-left transition-all duration-500 ${i === active ? "pl-4" : "opacity-60"}`}>
                <span className={`grid size-12 place-items-center rounded-full transition ${i === active ? "bg-rose" : "bg-sand"}`}><Icon name={x.icon} /></span>
                <span className="font-display text-2xl font-bold">{x.name}</span>
                {i === active && !paused && <span aria-hidden="true" className="fill-x absolute inset-x-0 -bottom-px h-0.5 bg-rose-deep" />}
              </button>
            </li>
          ))}
        </ul>
        <div className="relative min-h-[26rem] overflow-hidden rounded-3xl text-cream">
          {services.map((x, i) => <Photo key={x.slug} src={`services/${x.slug}`} alt="" className={`!absolute inset-0 transition-all duration-700 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />)}
          <div className="absolute inset-0 bg-gradient-to-t from-plum via-plum/30 to-transparent" />
          <div key={s.slug} className="rise absolute inset-x-0 bottom-0 p-8">
            <p className="text-sm text-rose">{s.days}</p>
            <p className="mt-2 max-w-md font-display text-2xl">{s.line}</p>
            <Link href={`/services/${s.slug}`} className="btn btn-fill mt-5">View {s.name}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
