import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { Reveal, CountUp } from "../Motion";
import { stats, timeline } from "@/lib/data";

// Editorial spread: wide headline, three-photo collage with figures, then the company timeline.
export default function About() {
  return (
    <section className="bg-snow py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal fx="left"><p className="label mb-3">About us</p><h2 className="max-w-3xl text-5xl font-extrabold leading-[.95] md:text-7xl">We move cargo like it is our own.</h2></Reveal>
          <Link href="/about" className="btn btn-fill self-start md:self-auto">Read our story <Icon name="arrow" className="size-4" /></Link>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 md:grid-rows-[15rem_15rem]">
          <Reveal fx="wipe" className="md:col-span-5 md:row-span-2"><Photo src="home/warehouse" alt="Warehouse aisle with stacked pallets" className="h-80 md:h-full" img="kenburns" sizes="(min-width:768px) 40vw, 100vw" /></Reveal>
          <Reveal fx="wipe" delay={120} className="md:col-span-7"><Photo src="home/port" alt="Containers and cranes at a port" className="h-60 md:h-full" img="object-bottom" sizes="(min-width:768px) 58vw, 100vw" /></Reveal>
          <ul className="grid grid-cols-3 gap-px bg-snow/20 md:col-span-4 md:grid-cols-1">
            {stats.map((s) => (
              <li key={s.label} className="flex flex-col justify-center bg-harbor px-4 py-3 text-snow md:flex-row md:items-center md:justify-between md:px-6">
                <b className="font-display text-2xl font-extrabold text-signal sm:text-3xl md:text-4xl"><CountUp value={s.value} suffix={s.suffix} /></b><span className="text-sm font-semibold">{s.label}</span>
              </li>
            ))}
          </ul>
          <Reveal fx="wipe" delay={240} className="md:col-span-3"><Photo src="about/office" alt="Planning team at work" className="h-60 md:h-full" img="kenburns" sizes="(min-width:768px) 25vw, 100vw" /></Reveal>
        </div>

        <div className="relative mt-16">
          <span aria-hidden="true" className="grow-line absolute left-0 top-2 h-1 w-full bg-signal" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map(([year, text]) => (
              <li key={year} className="group relative pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0 size-5 border-4 border-harbor bg-snow transition group-hover:rotate-45 group-hover:bg-signal" />
                <h3 className="text-3xl font-extrabold">{year}</h3>
                <p className="mt-1 max-w-[16rem] text-sm text-steel">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
