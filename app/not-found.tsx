import Link from "next/link";
import Logo from "@/components/Logo";

export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-harbor text-snow">
      <div aria-hidden="true" className="corrugated absolute inset-0" />
      <div className="wrap relative grid items-center gap-10 py-20 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="chip rise !bg-signal !text-harbor">Error 404</p>
          <h1 className="rise mt-5 text-6xl font-bold leading-tight md:text-4xl">Page not found</h1>
          <p className="rise mt-5 max-w-md text-lg text-snow/80" style={{ animationDelay: ".15s" }}>The page you asked for moved or never existed. Try one of these routes.</p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}><Link href="/" className="btn btn-fill">Back home</Link><Link href="/services" className="btn btn-light">Services</Link><Link href="/tracking" className="btn btn-light">Track a shipment</Link></div>
        </div>
        <div className="float relative mx-auto w-64 bg-deep p-3 md:w-80"><div className="corrugated flex aspect-[4/3] items-center justify-center bg-harbor"><span className="font-display text-8xl font-bold text-signal">404</span></div><div className="mt-3 flex justify-between"><Logo className="size-9" /><span className="font-display text-xs font-bold text-snow/60">VG-000000-0</span></div></div>
      </div>
    </section>
  );
}
