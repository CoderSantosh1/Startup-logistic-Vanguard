import Icon from "../Icon";
import { Reveal, CountUp } from "../Motion";
import { reasons } from "@/lib/data";

export default function Why() {
  return (
    <section className="relative overflow-hidden bg-harbor py-20 text-snow md:py-28">
      <div aria-hidden="true" className="corrugated absolute inset-0" />
      <div className="wrap relative">
        <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <Reveal><p className="label !text-signal mb-3">Why choose us</p><h2 className="text-4xl font-extrabold leading-none md:text-6xl">Four things we never skip.</h2></Reveal>
          <Reveal delay={120}><div className="flex items-end gap-4 border-l-4 border-signal pl-5"><p className="font-display text-7xl font-extrabold leading-none text-signal"><CountUp value={99.8} suffix="%" /></p><p className="pb-1 text-sm text-snow/75">of shipments arrived on the promised date last year (sample figure).</p></div></Reveal>
        </div>
        <ul className="mt-14 grid gap-px bg-snow/20 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 90} fx="flip" className="bg-harbor">
              <li className="group relative h-full overflow-hidden p-7 transition hover:bg-deep">
                <span aria-hidden="true" className="absolute right-3 top-0 font-display text-8xl font-extrabold text-snow/5 transition group-hover:text-signal/20">{i + 1}</span>
                <Icon name={r.icon} className="size-10 text-signal transition group-hover:-translate-y-1" />
                <h3 className="mt-8 text-2xl font-bold leading-tight">{r.title}</h3>
                <p className="mt-3 text-sm text-snow/70">{r.text}</p>
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-signal transition-all duration-500 group-hover:w-full" />
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
