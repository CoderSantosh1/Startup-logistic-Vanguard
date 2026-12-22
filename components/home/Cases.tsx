import Link from "next/link";
import Photo from "../Photo";
import Icon from "../Icon";
import { cases } from "@/lib/data";

// Cards stick and stack on top of each other while scrolling.
export default function Cases() {
  const tones = ["bg-snow", "bg-harbor text-snow", "bg-signal"];
  return (
    <section className="bg-fog py-20 md:py-28">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold leading-tight md:text-4xl">Case studies</h2>
          <Link href="/case-studies" className="btn btn-line">All case studies</Link>
        </div>
        <ul>
          {cases.map((c, i) => (
            <li key={c.title} className="sticky mb-8" style={{ top: `${7 + i * 1.5}rem` }}>
              <article className={`grid md:grid-cols-2 ${tones[i % 3]}`}>
                <div className="flex flex-col justify-between gap-6 p-7 md:p-12">
                  <span className="chip-line self-start">{c.sector}</span>
                  <div><h3 className="text-3xl font-bold leading-tight md:text-5xl">{c.result}</h3><p className="mt-3 font-semibold opacity-80">{c.title}</p></div>
                </div>
                <Photo src={c.img} alt={c.title} className="h-56 md:h-80" sizes="(min-width:768px) 50vw, 100vw" />
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
