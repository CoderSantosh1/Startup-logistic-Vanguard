import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { Reveal } from "../Motion";

export default function About() {
  return (
    <section className="bg-fog py-20 md:py-28">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1fr_1.1fr]">
        <Reveal fx="left" className="relative">
          <Photo src="home/warehouse" alt="Warehouse aisle with stacked pallets" className="aspect-[4/5] border-2 border-harbor" img="kenburns" sizes="(min-width:768px) 40vw, 100vw" />
          <Photo src="about/handshake" alt="Two people shaking hands over a desk" className="absolute -bottom-8 -right-4 hidden aspect-square w-2/5 border-4 border-fog md:block" sizes="20vw" />
          <p className="absolute left-0 top-6 bg-signal px-4 py-2 font-display text-lg font-extrabold">Since Year 1</p>
        </Reveal>
        <Reveal>
          <p className="label mb-3">About us</p>
          <h2 className="text-4xl font-extrabold leading-none md:text-6xl">We move cargo like it is our own.</h2>
          <p className="mt-5 max-w-lg text-lg text-steel">A freight team with its own customs desk, warehouses and tracking tools. You get one plan for the whole journey.</p>
          <ul className="mt-8 grid gap-px border-2 border-harbor bg-harbor sm:grid-cols-3">
            {[["ship", "Sea, air, rail, road"], ["stamp", "In-house customs"], ["box", "Own warehouses"]].map(([i, t]) => (
              <li key={t} className="group flex items-center gap-3 bg-snow p-4 transition hover:bg-signal"><Icon name={i} className="size-7 shrink-0 text-flame group-hover:text-harbor" /><span className="text-sm font-bold">{t}</span></li>
            ))}
          </ul>
          <Link href="/about" className="btn btn-line mt-8">Read our story <Icon name="arrow" className="size-4" /></Link>
        </Reveal>
      </div>
    </section>
  );
}
