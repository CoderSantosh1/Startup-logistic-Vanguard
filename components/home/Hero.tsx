"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Icon from "../Icon";
import { CountUp } from "../Motion";
import { stats } from "@/lib/data";

// Add, remove or replace slides here. Use wide photos (1920px or more).
const slides = [
  { img: "slide-1", eyebrow: "Supply chain logistics", title: "Global Freight", alt: "Container ship and tugboat on calm water" },
  { img: "slide-2", eyebrow: "Ports and terminals", title: "Smooth Handover", alt: "Harbour cranes above stacked containers" },
  { img: "slide-3", eyebrow: "Connected network", title: "Every Coast", alt: "Aerial view of a large container port" },
  { img: "slide-4", eyebrow: "Yard and road", title: "Last Mile Ready", alt: "Container handler lifting a box in a yard" },
];
const TIME = 6500;
const legs = [["Picked up", "Mumbai"], ["Export cleared", "Nhava Sheva"], ["On the water", "Arabian Sea"], ["Delivered", "Rotterdam"]];
const ROUTE = "M40 360 C 160 60, 420 20, 560 130";

export default function Hero() {
  const [{ active, prev }, setSlide] = useState<{ active: number; prev: number | null }>({ active: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const [leg, setLeg] = useState(0);
  const bg = useRef<HTMLDivElement>(null);
  const go = (n: number) => setSlide((s) => ({ active: n, prev: s.active }));

  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go((active + 1) % slides.length), TIME);
    return () => clearTimeout(t);
  }, [active, paused]);
  useEffect(() => {
    const t = setInterval(() => setLeg((l) => (l + 1) % legs.length), 2600);
    return () => clearInterval(t);
  }, []);

  // The photo drifts slightly against the pointer, like looking through a window.
  const onMove = (e: React.PointerEvent) => {
    if (!bg.current) return;
    const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
    bg.current.style.transform = `translate3d(${x * -26}px, ${y * -16}px, 0) scale(1.06)`;
  };

  const slide = slides[active];
  return (
    <section aria-roledescription="carousel" aria-label="Highlights" onPointerMove={onMove} className="relative flex min-h-[max(40rem,calc(100svh-7.5rem))] flex-col overflow-hidden bg-harbor text-snow">
      <div ref={bg} className="absolute inset-0 transition-transform duration-500 ease-out">
        {slides.map((s, i) => (
          <div key={s.img} aria-hidden={i !== active} className={`absolute inset-0 ${i === active ? "z-[2]" : i === prev ? "z-[1]" : "invisible z-0"} ${i === active && prev !== null ? "doors" : ""}`}>
            <Image src={`/images/home/${s.img}.jpg`} alt={s.alt} fill priority={i === 0} sizes="100vw" className={`object-cover ${i === active ? "hero-zoom" : ""}`} />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 z-[3] bg-gradient-to-r from-harbor/90 via-harbor/55 to-harbor/10" />
      <div aria-hidden="true" className="absolute inset-0 z-[3] bg-gradient-to-t from-harbor/80 via-transparent to-transparent" />

      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-24 z-[4] hidden w-[46%] lg:block">
        <svg viewBox="0 0 600 420" className="w-full overflow-visible">
          <path d={ROUTE} fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth="2" className="flow" />
          {[[40, 360], [560, 130]].map(([x, y]) => (
            <g key={x}><circle cx={x} cy={y} r="7" fill="#ff5a1f" /><circle cx={x} cy={y} r="7" fill="none" stroke="#ff5a1f" strokeWidth="2" className="ping" /></g>
          ))}
          <g className="route-dot"><path transform="translate(-18 -18) scale(1.5)" d="M10 14L3 11l1-2 8 1 5-6c1.5-1.5 4-.5 3 2l-5 6 1 8-2 1-3-7-3 3v3l-2 1-1-4-4-1 1-2h3z" fill="#ff5a1f" stroke="#0c1b2a" strokeWidth=".8" /></g>
        </svg>
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-center py-16 md:py-24">
        <div key={slide.title}>
          <p className="chip rise !bg-signal !text-harbor">{slide.eyebrow}</p>
          <h1 aria-label={slide.title} className="mt-5 max-w-4xl text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[.88]">
            {slide.title.split(" ").map((word, w, all) => (
              <span key={word} aria-hidden="true" className="block">
                {[...word].map((c, i) => <span key={i} className="letter inline-block" style={{ animationDelay: `${(all.slice(0, w).join("").length + i) * 45}ms` }}>{c}</span>)}
              </span>
            ))}
          </h1>
          <p className="rise mt-6 max-w-md text-lg text-snow/85" style={{ animationDelay: ".5s" }}>Ocean, air, rail and road. One plan, one tracking page.</p>
         
        </div>
      </div>

      <div className="float absolute bottom-36 right-[6%] z-[5] hidden w-72 border-2 border-harbor bg-snow p-4 text-harbor shadow-[6px_6px_0_var(--color-signal)] md:block">
        <p className="flex items-center gap-2 text-xs font-bold text-flame"><span className="pulse-dot size-2.5 rounded-full bg-signal" />LIVE SAMPLE SHIPMENT</p>
        <p className="mt-1 font-display text-lg font-extrabold">Mumbai to Rotterdam</p>
        <ol className="mt-3 space-y-1.5">
          {legs.map(([a, b], n) => (
            <li key={a} className={`flex items-center gap-2 text-sm transition ${n <= leg ? "font-bold" : "text-steel/60"}`}>
              <span className={`flex size-5 items-center justify-center text-[10px] ${n < leg ? "bg-harbor text-signal" : n === leg ? "bg-signal" : "bg-mist"}`}>{n < leg ? "✓" : n + 1}</span>{a}<span className="ml-auto text-xs font-normal text-steel">{b}</span>
            </li>
          ))}
        </ol>
      </div>

    </section>
  );
}
