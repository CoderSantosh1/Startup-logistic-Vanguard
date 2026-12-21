"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { menu, brand, type MenuItem } from "@/lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [progress, setProgress] = useState(0);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const onScroll = () => setProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDoc = (e: PointerEvent) => { if (bar.current && !bar.current.contains(e.target as Node)) setOpen(null); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDoc);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDoc); };
  }, []);

  const active = (item: MenuItem) => item.href ? path === item.href : item.items!.some(([h]) => path === h || (h !== "/" && path.startsWith(h + "/")));

  return (
    <header ref={bar} className="sticky top-0 z-50">
      <div className="hidden bg-harbor text-xs text-snow/80 md:block">
        <div className="wrap flex items-center justify-between py-2">
          <p>Freight, customs and warehousing in 140+ countries</p>
          <p className="flex gap-6"><a href={`mailto:${brand.email}`} className="hover:text-signal">{brand.email}</a><Link href="/tracking" className="font-bold text-signal">Track a shipment</Link></p>
        </div>
      </div>
      <div className="relative border-b-2 border-harbor bg-snow">
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <Link href="/" aria-label={`${brand.name} home`} className="flex shrink-0 items-center gap-3"><Logo className="size-12" /><span className="font-display text-lg font-extrabold leading-[1.05] sm:text-xl">{brand.name.split(" ")[0]}<span className="block text-xs font-bold tracking-[.22em] text-flame">{brand.name.split(" ").slice(1).join(" ").toUpperCase()}</span></span></Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {menu.map((item) => item.href ? (
              <Link key={item.label} href={item.href} aria-current={path === item.href ? "page" : undefined} className={`px-4 py-2 text-sm font-bold ${active(item) ? "text-flame" : "hover:text-flame"}`}>{item.label}</Link>
            ) : (
              <div key={item.label} className="relative" onMouseEnter={() => setOpen(item.label)} onMouseLeave={() => setOpen(null)}>
                <button aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className={`flex cursor-pointer items-center gap-1 px-4 py-2 text-sm font-bold ${active(item) ? "text-flame" : "hover:text-flame"}`}>
                  {item.label}<svg viewBox="0 0 12 12" className={`size-2.5 transition ${open === item.label ? "rotate-180" : ""}`} aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
                </button>
                {open === item.label && (
                  <ul className={`flash absolute left-0 top-full z-10 w-60 border-2 border-harbor bg-snow p-2 shadow-[6px_6px_0_var(--color-signal)] ${item.items!.length > 7 ? "max-h-[70vh] overflow-auto" : ""}`}>
                    {item.items!.map(([h, l]) => <li key={h}><Link href={h} className={`block px-3 py-2 text-sm font-semibold hover:bg-fog hover:text-flame ${path === h ? "bg-fog text-flame" : ""}`}>{l}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-fill hidden !py-2 lg:inline-flex">Contact</Link>
            <button onClick={() => setMobile(!mobile)} aria-expanded={mobile} className="btn btn-line cursor-pointer !px-4 !py-2 lg:!hidden">{mobile ? "Close" : "Menu"}</button>
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-[-2px] h-[2px] origin-left bg-signal" style={{ transform: `scaleX(${progress})` }} />
      </div>
      {mobile && (
        <nav aria-label="Mobile" className="flash max-h-[calc(100svh-4.5rem)] overflow-auto border-b-2 border-harbor bg-snow lg:hidden">
          <ul className="wrap py-3">
            {menu.map((item) => (
              <li key={item.label} className="border-b border-mist">
                {item.href ? <Link href={item.href} className="block py-3 font-bold">{item.label}</Link> : (
                  <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-bold">{item.label}<span aria-hidden="true">+</span></summary>
                    <ul className="pb-3 pl-3">{item.items!.map(([h, l]) => <li key={h}><Link href={h} className="block py-1.5 text-sm text-steel">{l}</Link></li>)}</ul>
                  </details>
                )}
              </li>
            ))}
            <li className="py-4"><Link href="/contact" className="btn btn-fill w-full">Contact</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
