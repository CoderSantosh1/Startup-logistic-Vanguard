import Link from "next/link";
import { notFound } from "next/navigation";
import Photo from "@/components/Photo";
import { PageHero, Section, Heading, Spec, Steps, Cta } from "@/components/ui";
import { services } from "@/lib/data";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const s = services.find((x) => x.slug === slug); return { title: s?.name }; }

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = services.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const s = services[i], next = services[(i + 1) % services.length];
  const variants = ["split", "band", "poster"] as const;
  return (<>
    <PageHero variant={variants[i % 3]} title={s.name} text={s.line} img={s.img} trail={[["/services", "Services"], [null, s.name]]} />
    <Section><Spec items={s.specs} /></Section>
    <Section tone="snow"><Heading label="How it works" title="Four steps from booking to delivery" /><Steps steps={s.steps} /></Section>
    <Section tone="deep">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Photo src={s.img2} alt={`${s.name} operations`} className="aspect-[4/3] border-4 border-signal" img="kenburns" />
        <div><Heading light label="Typical transit" title={s.days} text="Times vary by lane and season. Your coordinator confirms dates before you book." className="!mb-6" /><div className="flex flex-wrap gap-3"><Link href="/quote" className="btn btn-fill">Get a quote</Link><Link href="/tracking" className="btn btn-light">Track a shipment</Link></div></div>
      </div>
    </Section>
    <Cta title={`Next: ${next.name}`} text={next.line} />
  </>);
}
