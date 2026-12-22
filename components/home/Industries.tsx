"use client";
import { useState } from "react";
import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { solutions } from "@/lib/data";

// Photo strips that open on hover, focus or tap. Stacked rows on small screens.
export default function Industries() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-harbor py-20 text-snow md:py-28">
      <div className="wrap">
        <h2 className="mb-10 max-w-2xl text-4xl font-extrabold leading-none md:text-6xl">Built around your industry.</h2>
        <ul className="flex h-[34rem] flex-col gap-2 md:h-[30rem] md:flex-row">
          {solutions.map((s, i) => (
            <li key={s.slug} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} className={`relative min-h-0 min-w-0 overflow-hidden transition-[flex-grow] duration-700 ${open === i ? "grow-[5]" : "grow"} basis-0`}>
              <Photo src={s.img} alt="" className="absolute inset-0" sizes="(min-width:768px) 50vw, 100vw" />
              <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t from-harbor via-harbor/30 to-transparent transition ${open === i ? "" : "bg-harbor/50"}`} />
              <Link href={`/solutions/${s.slug}`} onClick={(e) => { if (open !== i) { e.preventDefault(); setOpen(i); } }} className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                <span className={`font-display font-extrabold leading-tight ${open === i ? "text-2xl md:text-4xl" : "text-lg md:[writing-mode:vertical-rl] md:rotate-180"}`}>{s.name}</span>
                {open === i && <span className="rise mt-2 flex items-center gap-2 text-sm font-semibold text-signal">{s.line} <Icon name="arrow" className="size-4 shrink-0" /></span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
