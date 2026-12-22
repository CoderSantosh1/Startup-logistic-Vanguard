"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { services } from "@/lib/data";

export default function Services() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((i + 1) % services.length), 6000);
    return () => clearTimeout(t);
  }, [i, hold]);
  const s = services[i];
  return (
    <section className="bg-fog py-20 md:py-28" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="wrap">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div><h2 className="text-4xl font-bold leading-tight md:text-4xl">Our services</h2></div>
          <Link href="/services" className="btn btn-line self-start">All services</Link>
        </div>
        <div className="grid bg-snow lg:grid-cols-[minmax(0,20rem)_1fr]">
          <div role="tablist" aria-label="Services" className="flex overflow-x-auto lg:flex-col">
            {services.map((x, n) => (
              <button key={x.slug} role="tab" aria-selected={n === i} onClick={() => setI(n)} className={`relative flex shrink-0 cursor-pointer items-center gap-3 px-5 py-4 text-left font-display text-lg font-bold transition ${n === i ? "bg-harbor text-snow" : "hover:bg-fog"}`}>
                <Icon name={x.icon} className={`size-6 ${n === i ? "text-signal" : "text-flame"}`} />{x.name}
                {n === i && !hold && <span key={i} aria-hidden="true" className="fill-x absolute bottom-0 left-0 h-1 w-full bg-signal" style={{ animationDuration: "6s" }} />}
              </button>
            ))}
          </div>
          <div role="tabpanel" key={s.slug} className="grid md:grid-cols-2">
            <div className="flex flex-col justify-between p-7 md:p-10">
              <div className="rise">
                <p className="chip">{s.days}</p>
                <h3 className="mt-4 text-4xl font-bold">{s.name}</h3>
                <p className="mt-3 text-steel">{s.line}</p>
                <ol className="mt-6 space-y-2 text-sm font-semibold">{s.steps.map((st, n) => <li key={st} className="flex items-center gap-3"><span className="flex size-6 items-center justify-center bg-signal text-xs font-bold">{n + 1}</span>{st}</li>)}</ol>
              </div>
              <Link href={`/services/${s.slug}`} className="btn btn-fill mt-8 self-start">Learn more</Link>
            </div>
            <Photo src={s.img} alt={`${s.name} in action`} className="doors min-h-72" img="kenburns" sizes="(min-width:768px) 35vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
