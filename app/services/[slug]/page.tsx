import { notFound } from "next/navigation";
import { PageHero, Section, Heading, Spec, Steps, Cta, Banner } from "@/components/ui";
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
    <Banner img={s.img2} title={`Typical transit: ${s.days}`} tall action={["/quote", "Get a quote"]} />
    <Cta title={`Next: ${next.name}`} text={next.line} />
  </>);
}
