"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Photo from "./Photo";

const stops = [
  ["box", "Picked up", "We collect from your door and seal the load.", "services/warehousing"],
  ["stamp", "Cleared", "Documents are filed before arrival.", "services/customs"],
  ["ship", "In transit", "The best mode for your date and budget.", "services/ocean-freight"],
  ["truck", "Delivered", "Signed proof lands in your inbox.", "services/road-transport"],
];

export default function Journey() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const r = ref.current.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const active = Math.min(3, Math.floor(p * 4));
  const [icon, title, text] = stops[active];

  return (
    <section ref={ref} className="relative mt-24 h-[260vh] bg-plum text-cream">
      <div className="sticky top-18 flex h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden">
        {stops.map((s, i) => <Photo key={s[3]} src={s[3]} alt="" sizes="100vw" className={`!absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-35" : "opacity-0"}`} />)}
        <div className="wrap relative">
          <h2 className="text-3xl font-bold md:text-5xl">Follow one shipment</h2>
          <p className="mt-3 text-sm text-cream/60">Keep scrolling.</p>
          <div className="relative mt-20 h-1 rounded bg-cream/15">
            <div className="h-full rounded bg-rose" style={{ width: `${p * 100}%` }} />
            {stops.map((s, i) => (
              <span key={s[1]} className={`absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-rose ${p >= i / 3 - 0.01 ? "bg-rose" : "bg-plum"}`} style={{ left: `${(i / 3) * 100}%` }} />
            ))}
            <span className="absolute -top-14 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-cream text-plum" style={{ left: `${p * 100}%` }}>
              <Icon name={icon} />
            </span>
          </div>
          <div key={title} className="rise mt-14 max-w-sm">
            <h3 className="text-2xl text-rose">{title}</h3>
            <p className="mt-2 text-cream/75">{text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
