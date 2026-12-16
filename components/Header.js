"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand, menu } from "@/lib/data";
import Logo from "./Logo";

const Chevron = ({ open }) => (
  <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
);

const underline = "relative py-2 text-sm font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-rose after:transition-transform hover:after:scale-x-100";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState(null); // open dropdown label
  const [progress, setProgress] = useState(0);

  useEffect(() => { setOpen(false); setDrop(null); }, [path]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") { setDrop(null); setOpen(false); } };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, [path]);

  const active = (m) => (m.href ? path === m.href : m.items.some(([href]) => href === path));
  const sub = (href, label) => (
    <li key={href}>
      <Link href={href} onClick={() => { setDrop(null); setOpen(false); }} aria-current={path === href ? "page" : undefined}
        className="block rounded-lg px-3 py-2 text-sm transition hover:bg-rose/20 aria-[current=page]:bg-rose/30 aria-[current=page]:font-semibold">{label}</Link>
    </li>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-cream">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`${brand.name} home`} className="shrink-0"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {menu.map((m) => m.href ? (
            <Link key={m.label} href={m.href} aria-current={active(m) ? "page" : undefined} className={`${underline} ${active(m) ? "after:scale-x-100" : ""}`}>{m.label}</Link>
          ) : (
            <div key={m.label} className="relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && setDrop(m.label)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setDrop(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(null)}>
              <button aria-expanded={drop === m.label} onClick={() => setDrop(drop === m.label ? null : m.label)}
                className={`${underline} flex cursor-pointer items-center gap-1.5 ${active(m) ? "after:scale-x-100" : ""}`}>
                {m.label}<Chevron open={drop === m.label} />
              </button>
              {drop === m.label && (
                <div className="absolute left-1/2 top-full w-64 -translate-x-1/2 pt-4">
                  <ul className="rise rounded-2xl border border-sand bg-ivory p-2 shadow-xl shadow-plum/10" style={{ animationDuration: ".25s" }}>
                    {m.items.map(([href, label]) => sub(href, label))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn btn-fill !py-2.5">Contact</Link>
        </nav>

        <button className="btn btn-line !px-4 !py-2 lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-sand lg:hidden">
          <div className="wrap py-3">
            {menu.map((m) => m.href ? (
              <Link key={m.label} href={m.href} onClick={() => setOpen(false)} className="block border-b border-sand py-3 font-display text-lg font-bold">{m.label}</Link>
            ) : (
              <details key={m.label} name="mobile-menu" className="group border-b border-sand py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-bold">{m.label}<span aria-hidden="true" className="text-rose-deep transition-transform group-open:rotate-45">+</span></summary>
                <ul className="mt-2">{m.items.map(([href, label]) => sub(href, label))}</ul>
              </details>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-fill mt-4 w-full">Contact</Link>
          </div>
        </nav>
      )}
      <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-rose-deep" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
