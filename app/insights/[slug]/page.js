import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import { Cta, Section } from "@/components/Blocks";
import { Reveal } from "@/components/Motion";
import { posts } from "@/lib/data";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const i = posts.findIndex((x) => x.slug === slug);
  const p = posts[i];
  if (!p) notFound();
  return (
    <>
      <Hero variant={i ? "porthole" : "band"} photo={`insights/${slug}`} alt="" title={p.title} text={p.date} />
      <Section>
        <article className="mx-auto max-w-xl space-y-8 text-lg leading-relaxed">
          {p.body.map((t, k) => <Reveal key={t} fx={k % 2 ? "right" : "left"}><p className={k === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-none first-letter:text-rose-deep" : ""}>{t}</p></Reveal>)}
          <Link href="/insights" className="btn btn-line">All insights</Link>
        </article>
      </Section>
      <Cta variant={i ? "photo" : "ribbon"} />
    </>
  );
}
