import { PageHero, Section, Cta } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { team } from "@/lib/data";

export const metadata = { title: "Our team" };
export default function Team() {
  return (<>
    <PageHero variant="stripe" title="Our team" text="Six leaders. Hundreds of coordinators, drivers, brokers and engineers behind them." trail={[["/about", "About"], [null, "Our team"]]} />
    <Section tone="snow">
      <p className="mb-8 max-w-xl text-sm text-steel">Sample roles. Add names and photos of real people when you have them.</p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((p, i) => (
          <Reveal key={p.role} delay={(i % 3) * 90} fx="flip">
            <article className="group h-full border-2 border-harbor bg-fog p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_var(--color-signal)]">
              <div className="flex size-24 items-center justify-center bg-harbor font-display text-4xl font-extrabold text-signal transition group-hover:bg-signal group-hover:text-harbor">{p.role[0].toUpperCase()}</div>
              <h2 className="mt-5 text-2xl font-extrabold">{p.role}</h2>
              <p className="text-steel">{p.area}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
    <Cta title="Want to join them?" text="See open roles." />
  </>);
}
