import Link from "next/link";
import Photo from "@/components/Photo";
import { PageHero, Section, Heading, Banner } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { jobs } from "@/lib/data";

export const metadata = { title: "Careers" };
export default function Careers() {
  return (<>
    <PageHero variant="band" title="Work where things move." text="Join planners, brokers and engineers who keep cargo on schedule." img="careers/work" trail={[["/about", "About"], [null, "Careers"]]} />
    <Section tone="snow">
      <Heading label="Open roles" title="Four sample openings" text="These roles are placeholders. Connect this list to your hiring tool." />
      <ul className="border-2 border-harbor">
        {jobs.map(([t, w, k], i) => (
          <Reveal key={t} delay={i * 70} fx="left"><li className="group flex flex-col justify-between gap-3 border-b-2 border-harbor bg-snow p-6 transition last:border-b-0 hover:bg-signal sm:flex-row sm:items-center">
            <div><h2 className="font-display text-2xl font-extrabold">{t}</h2><p className="text-sm text-steel group-hover:text-harbor">{w} · {k}</p></div>
            <Link href="/contact" className="btn btn-line !py-2 group-hover:border-harbor">Apply</Link>
          </li></Reveal>
        ))}
      </ul>
    </Section>
    <Banner img="about/team" title="Come build it with us." action={["/contact", "Apply"]} />
  </>);
}
