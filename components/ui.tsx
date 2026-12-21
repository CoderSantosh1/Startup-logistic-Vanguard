import type { ReactNode } from "react";
import Link from "next/link";
import Photo from "./Photo";
import Icon from "./Icon";
import { Reveal } from "./Motion";

export type Trail = [string | null, string][];

export function Crumbs({ trail = [], light = false }: { trail?: Trail; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-xs font-semibold ${light ? "text-snow/70" : "text-steel"}`}>
      <Link href="/" className="hover:underline">Home</Link>
      {trail.map(([h, l]) => <span key={l}> / {h ? <Link href={h} className="hover:underline">{l}</Link> : <span aria-current="page">{l}</span>}</span>)}
    </nav>
  );
}

// Page openers. Each variant looks different so pages do not feel cloned.
type HeroProps = { title: string; text?: string; img?: string; trail?: Trail; variant?: "split" | "band" | "stripe" | "poster"; children?: ReactNode };
export function PageHero({ title, text, img, trail, variant = "split", children }: HeroProps) {
  if (variant === "poster") return (
    <section className="relative flex min-h-[26rem] items-end overflow-hidden bg-harbor text-snow md:min-h-[34rem]">
      <Photo src={img!} alt="" className="absolute inset-0" img="kenburns" priority sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-harbor via-harbor/55 to-harbor/10" />
      <div className="wrap relative pb-12 pt-32">
        <Crumbs trail={trail} light />
        <h1 className="rise mt-4 max-w-3xl text-5xl font-extrabold leading-[.95] md:text-7xl">{title}</h1>
        {text && <p className="rise mt-5 max-w-xl text-lg text-snow/85" style={{ animationDelay: ".15s" }}>{text}</p>}
        {children}
      </div>
    </section>
  );
  if (variant === "band") return (
    <section className="relative overflow-hidden bg-deep text-snow">
      <div aria-hidden="true" className="corrugated absolute inset-0" />
      <div className="wrap relative grid items-center gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
        <div>
          <Crumbs trail={trail} light />
          <h1 className="rise mt-4 text-5xl font-extrabold leading-[.95] md:text-7xl">{title}</h1>
          {text && <p className="rise mt-5 max-w-lg text-lg text-snow/80" style={{ animationDelay: ".15s" }}>{text}</p>}
          {children}
        </div>
        {img && <div className="doors relative"><Photo src={img} alt="" className="aspect-[4/3] border-4 border-signal" img="kenburns" priority sizes="(min-width:768px) 40vw, 100vw" /></div>}
      </div>
      <div aria-hidden="true" className="hazard h-2" />
    </section>
  );
  if (variant === "stripe") return (
    <section className="border-b-2 border-harbor bg-signal">
      <div className="wrap grid items-end gap-8 py-14 md:grid-cols-[2fr_1fr] md:py-20">
        <div>
          <Crumbs trail={trail} />
          <h1 className="rise mt-4 text-5xl font-extrabold leading-[.92] text-harbor md:text-8xl">{title}</h1>
        </div>
        <div>
          {text && <p className="rise text-lg font-medium" style={{ animationDelay: ".15s" }}>{text}</p>}
          {children}
        </div>
      </div>
    </section>
  );
  return (
    <section className="bg-fog">
      <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
        <div>
          <Crumbs trail={trail} />
          <h1 className="rise mt-4 text-5xl font-extrabold leading-[.95] md:text-6xl">{title}</h1>
          {text && <p className="rise mt-5 max-w-lg text-lg text-steel" style={{ animationDelay: ".15s" }}>{text}</p>}
          {children}
        </div>
        {img && (
          <div className="relative">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full bg-signal" />
            <Photo src={img} alt="" className="doors relative aspect-[4/3] border-2 border-harbor" img="kenburns" priority sizes="(min-width:768px) 50vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}

export function Section({ tone = "fog", className = "", children }: { tone?: "fog" | "snow" | "dark" | "deep" | "signal"; className?: string; children: ReactNode }) {
  const tones: Record<string, string> = { fog: "bg-fog", snow: "bg-snow", dark: "bg-harbor text-snow", deep: "bg-deep text-snow", signal: "bg-signal" };
  return <section className={`${tones[tone]} py-16 md:py-24 ${className}`}><div className="wrap">{children}</div></section>;
}

export function Heading({ label, title, text, light = false, className = "" }: { label?: string; title: string; text?: string; light?: boolean; className?: string }) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${className}`}>
      {label && <p className={`label mb-3 ${light ? "!text-signal" : ""}`}>{label}</p>}
      <h2 className="text-4xl font-extrabold leading-none md:text-5xl">{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-snow/75" : "text-steel"}`}>{text}</p>}
    </Reveal>
  );
}

export function Cta({ title = "Tell us what you are moving", text = "Get a quote within one working day.", variant = "bar" }: { title?: string; text?: string; variant?: "bar" | "photo" }) {
  if (variant === "photo") return (
    <section className="relative overflow-hidden bg-harbor py-20 text-center text-snow">
      <Photo src="home/port" alt="" className="absolute inset-0 opacity-30" img="par" sizes="100vw" />
      <div className="wrap relative"><h2 className="mx-auto max-w-2xl text-4xl font-extrabold md:text-6xl">{title}</h2><p className="mx-auto mt-4 max-w-md text-snow/80">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/quote" className="btn btn-fill">Get a quote</Link><Link href="/contact" className="btn btn-light">Contact us</Link></div></div>
    </section>
  );
  return (
    <section className="border-y-2 border-harbor bg-signal">
      <div className="wrap flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
        <div><h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2><p className="mt-1 font-medium">{text}</p></div>
        <Link href="/quote" className="btn bg-harbor text-snow hover:bg-snow hover:text-harbor">Get a quote <Icon name="arrow" className="size-4" /></Link>
      </div>
    </section>
  );
}

// Delivery-note card used for facts: label on top, value below.
export function Spec({ items }: { items: string[][] }) {
  return (
    <dl className="grid border-2 border-harbor bg-snow sm:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k} className="border-b-2 border-harbor p-5 last:border-b-0 sm:border-b-0 sm:border-r-2 sm:last:border-r-0">
          <dt className="label">{k}</dt><dd className="mt-1 font-display text-xl font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal key={s} delay={i * 90} fx="zoom">
          <li className="relative h-full border-2 border-harbor bg-snow p-5 pt-8">
            <span className="absolute -top-4 left-4 flex size-8 items-center justify-center bg-harbor text-sm font-bold text-signal">{i + 1}</span>
            <p className="font-display text-xl font-bold">{s}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

// Full-width photo band with one short line. Use it to break up pages with a picture instead of text.
export function Banner({ img, title, tall = false, action }: { img: string; title?: string; tall?: boolean; action?: [string, string] }) {
  return (
    <section className={`relative flex items-end overflow-hidden bg-harbor text-snow ${tall ? "min-h-[34rem]" : "min-h-[22rem]"}`}>
      <Photo src={img} alt="" className="absolute inset-0" img="par" sizes="100vw" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-harbor/80 via-harbor/20 to-transparent" />
      {title && (
        <div className="wrap relative flex items-end justify-between gap-6 pb-8">
          <Reveal fx="left"><p className="max-w-xl font-display text-3xl font-extrabold leading-none md:text-5xl">{title}</p></Reveal>
          {action && <Link href={action[0]} className="btn btn-fill hidden sm:inline-flex">{action[1]} <Icon name="arrow" className="size-4" /></Link>}
        </div>
      )}
    </section>
  );
}

// A row of photos that slides sideways without stopping.
export function PhotoRail({ imgs }: { imgs: string[] }) {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y-2 border-harbor bg-harbor py-2">
      <div className="marquee flex w-max gap-2">
        {[...imgs, ...imgs, ...imgs, ...imgs].map((p, i) => <Photo key={i} src={p} alt="" sizes="320px" className="h-44 w-72 shrink-0 md:h-56 md:w-96" img="transition duration-700 hover:scale-110" />)}
      </div>
    </div>
  );
}
