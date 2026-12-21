import Photo from "@/components/Photo";
import { PageHero, Cta, Banner } from "@/components/ui";
import { Reveal } from "@/components/Motion";
import { team } from "@/lib/data";

export const metadata = { title: "Our team" };

export default function Team() {
  return (<>
    <PageHero variant="poster" title="The people behind your cargo." img="about/team" trail={[["/about", "About"], [null, "Our team"]]} />
    <section className="bg-snow py-16 md:py-24">
      <div className="wrap">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((p, i) => (
            <Reveal key={p.role} delay={(i % 3) * 100} fx="zoom" className={i % 3 === 1 ? "lg:mt-12" : ""}>
              <article className="group relative aspect-[3/4] overflow-hidden border-2 border-harbor bg-harbor text-snow">
                <Photo src={p.img} alt={`${p.role}: ${p.area}`} className="absolute inset-0" img={`${p.pos} transition duration-700 group-hover:scale-110`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-harbor via-harbor/30 to-transparent transition group-hover:from-harbor/95" />
                <span aria-hidden="true" className="absolute left-0 top-0 h-2 w-0 bg-signal transition-all duration-500 group-hover:w-full" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h2 className="text-3xl font-extrabold leading-none">{p.role}</h2>
                  <p className="mt-2 translate-y-2 text-sm text-snow/80 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">{p.area}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-steel">Sample photos. Replace them with portraits of your own team in public/images/team.</p>
      </div>
    </section>
    <Banner img="services/fulfilment" title="Hundreds more on the floor, road and phones." />
    <Cta title="Want to join them?" text="See open roles." />
  </>);
}
