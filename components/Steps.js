import { Reveal } from "./Motion";

// A different step layout for each service.
export default function Steps({ layout, steps }) {
  const num = (i) => <span className="font-display text-3xl text-rose">{i + 1}</span>;
  if (layout === "ocean-freight") return (
    <>
      <svg viewBox="0 0 1200 100" className="hidden w-full md:block" aria-hidden="true">
        <path className="flow" d="M150 50C250 0 350 0 450 50S650 100 750 50s200-50 300 0" fill="none" stroke="#d8938a" strokeWidth="3" />
        {[150, 450, 750, 1050].map((x) => <circle key={x} cx={x} cy="50" r="10" fill="#2d1b23" />)}
      </svg>
      <ol className="grid gap-6 md:grid-cols-4 md:text-center">{steps.map((s, i) => <li key={s}><Reveal delay={i * 120}>{num(i)}<h3 className="text-lg font-bold">{s}</h3></Reveal></li>)}</ol>
    </>
  );
  if (layout === "air-freight") return (
    <ol className="grid items-end gap-4 md:grid-cols-4">
      {steps.map((s, i) => <li key={s} style={{ marginBottom: `${i * 2}rem` }}><Reveal fx="left" delay={i * 150}><div className="rounded-full border border-sand bg-ivory px-7 py-6">{num(i)}<h3 className="text-lg font-bold">{s}</h3></div></Reveal></li>)}
    </ol>
  );
  if (layout === "road-transport") return (
    <ol className="relative space-y-6">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-12 rounded-full bg-plum md:left-1/2 md:-translate-x-1/2"><span className="absolute inset-y-4 left-1/2 border-l-2 border-dashed border-cream/70" /></span>
      {steps.map((s, i) => <li key={s} className={`relative pl-20 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}><Reveal fx={i % 2 ? "right" : "left"}>{num(i)}<h3 className="pb-6 text-xl font-bold">{s}</h3></Reveal></li>)}
    </ol>
  );
  if (layout === "warehousing") return (
    <ol className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {steps.map((s, i) => <li key={s}><Reveal fx="flip" delay={i * 180}><div className="flex aspect-square flex-col justify-between rounded-lg border-2 border-oak bg-sand p-6 transition hover:-translate-y-2 hover:rotate-2">{num(i)}<h3 className="text-xl font-bold">{s}</h3></div></Reveal></li>)}
    </ol>
  );
  return (
    <ol className="grid gap-8 md:grid-cols-4">
      {steps.map((s, i) => <li key={s}><Reveal fx="zoom" delay={i * 180}><div className="mx-auto grid size-44 -rotate-12 place-content-center rounded-full border-4 border-double border-rose-deep p-4 text-center text-rose-deep transition duration-500 hover:rotate-0">{num(i)}<h3 className="text-base font-bold">{s}</h3></div></Reveal></li>)}
    </ol>
  );
}
