import Link from "next/link";
import Photo from "./Photo";
import { Reveal } from "./Motion";

export function Section({ title, className = "", children }) {
  return (
    <section className={`wrap pt-24 ${className}`}>
      {title && <h2 className="mb-10 max-w-xl text-3xl font-bold md:text-4xl">{title}</h2>}
      {children}
    </section>
  );
}

const quoteBtn = <Link href="/quote" className="btn border-plum bg-plum text-cream hover:bg-cream hover:text-plum">Get a Freight Quote</Link>;

export function Cta({ title = "Ready to move something?", variant = "ticket" }) {
  const heading = <h2 className="text-3xl font-bold md:text-5xl">{title}</h2>;
  if (variant === "photo") return (
    <Section>
      <Reveal fx="zoom">
        <div className="relative overflow-hidden rounded-[2.5rem] text-cream">
          <Photo src="home/port" alt="" className="!absolute inset-0" img="par" sizes="100vw" />
          <div className="absolute inset-0 bg-plum/70" />
          <div className="relative px-8 py-20 text-center">{heading}<div className="mt-8">{quoteBtn}</div></div>
        </div>
      </Reveal>
    </Section>
  );
  if (variant === "ribbon") return (
    <section className="mt-24 overflow-hidden">
      <div className="-rotate-2 bg-plum py-3 text-cream" aria-hidden="true">
        <div className="marquee flex w-max whitespace-nowrap font-display text-2xl">{[0, 1].map((k) => <span key={k}>{Array(6).fill("Pick up · Clear · Ship · Deliver · ").join("")}</span>)}</div>
      </div>
      <div className="wrap py-16 text-center">{heading}<div className="mt-8">{quoteBtn}</div></div>
    </section>
  );
  return (
    <Section>
      <Reveal>
        <div className="relative grid overflow-hidden rounded-3xl bg-rose md:grid-cols-[1fr_auto]">
          <div className="p-10 md:p-14">{heading}<p className="mt-3 text-sm">Tell us the route and the weight. We plan the rest.</p></div>
          <div className="relative flex items-center border-t-2 border-dashed border-cream p-10 md:border-l-2 md:border-t-0">
            <span aria-hidden="true" className="absolute -left-4 -top-4 size-8 rounded-full bg-cream" />
            <span aria-hidden="true" className="absolute -bottom-4 -left-4 hidden size-8 rounded-full bg-cream md:block" />
            {quoteBtn}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
