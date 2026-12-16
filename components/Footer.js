import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import { brand, services, solutions } from "@/lib/data";

const cols = [
  ["Services", services.map((s) => [`/services/${s.slug}`, s.name])],
  ["Solutions", solutions.map((s) => [`/solutions/${s.slug}`, s.name])],
  ["Tools", [["/quote", "Get a quote"], ["/tracking", "Tracking"], ["/technology", "Technology"], ["/pricing", "Pricing"], ["/faq", "FAQ"]]],
  ["Company", [["/about", "About"], ["/careers", "Careers"], ["/case-studies", "Case studies"], ["/insights", "Insights"], ["/contact", "Contact"]]],
];

export default function Footer() {
  return (
    <footer className="mt-28">
      <div aria-hidden="true" className="relative h-10 overflow-hidden">
        <span className="cross absolute bottom-0 left-0 text-rose-deep"><Icon name="truck" className="size-10" /></span>
        <span className="absolute inset-x-0 bottom-0.5 border-b-2 border-dashed border-oak/50" />
      </div>
      <div className="rounded-t-[2.5rem] bg-plum text-cream">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 border-b border-cream/15 py-12">
          <h2 className="max-w-md text-3xl font-bold md:text-4xl">Ready to move your cargo?</h2>
          <Link href="/quote" className="btn btn-fill hover:!border-cream hover:!bg-cream hover:!text-plum">Get a Freight Quote</Link>
        </div>
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Link href="/" aria-label={`${brand.name} home`} className="inline-block"><Logo className="size-20" /></Link>
            <p className="mt-5 max-w-52 text-sm text-cream/70">Freight, customs and warehousing across borders.</p>
            <p className="mt-4 text-sm"><a href={`mailto:${brand.email}`} className="hover:text-rose">{brand.email}</a></p>
          </div>
          {cols.map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-lg font-bold text-rose">{title}</h3>
              <ul className="space-y-2 text-sm text-cream/75">
                {links.map(([href, label]) => <li key={href}><Link href={href} className="inline-block transition hover:translate-x-1 hover:text-rose">{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-t border-cream/10 py-5 text-center text-xs text-cream/60">© 2026</p>
      </div>
    </footer>
  );
}
