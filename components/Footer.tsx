import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import { brand, menu } from "@/lib/data";

const columns: [string, [string, string][]][] = [
  ["Company", [["/about", "About us"], ["/team", "Our team"], ["/partners", "Partners"], ["/careers", "Careers"], ["/case-studies", "Case studies"], ["/faq", "FAQ"]]],
  ["Services", menu[2].items!.slice(1, 8)],
  ["Solutions", menu[3].items!.slice(0, 6)],
  ["Platform", [["/tracking", "Tracking"], ["/quote", "Get a quote"], ["/pricing", "Pricing"], ["/network", "Global network"], ["/why-choose-us", "Why choose us"], ["/testimonials", "Testimonials"], ["/insights", "Insights"], ["/contact", "Contact"]]],
];

export default function Footer() {
  return (
    <footer className="bg-harbor text-snow">
      <div aria-hidden="true" className="hazard h-2" />
      <div className="relative overflow-hidden border-b border-snow/15">
        <div aria-hidden="true" className="corrugated absolute inset-0" />
        <div className="wrap relative flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <h2 className="max-w-xl text-4xl font-extrabold md:text-5xl">Ready to move your cargo?</h2>
          <div className="flex flex-wrap gap-3"><Link href="/quote" className="btn btn-fill">Get a freight quote <Icon name="arrow" className="size-4" /></Link><Link href="/contact" className="btn btn-light">Talk to us</Link></div>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-full overflow-hidden"><div className="cross h-full w-20 bg-signal" /></div>
      </div>
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.2fr_repeat(4,1fr)]">
        <div>
          <div className="flex items-center gap-3"><span className="rounded-md bg-snow p-1"><Logo className="size-11" /></span><span className="font-display text-lg font-extrabold leading-tight">{brand.name}</span></div>
          <p className="mt-4 max-w-xs text-sm text-snow/70">Freight, customs and warehousing, planned around your dates.</p>
          <p className="mt-4 text-sm text-snow/70">{brand.email}<br />{brand.phone}</p>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h3 className="text-sm font-bold text-signal">{title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-snow/75">{links.map(([h, l]) => <li key={h}><Link href={h} className="hover:text-snow hover:underline">{l}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-snow/15">
        <div className="wrap flex flex-col justify-between gap-2 py-5 text-xs text-snow/60 sm:flex-row">
          <p>© 2026 {brand.name}. Sample content for a demo site.</p>
          <p className="flex gap-5"><Link href="/privacy" className="hover:text-snow">Privacy</Link><Link href="/terms" className="hover:text-snow">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
