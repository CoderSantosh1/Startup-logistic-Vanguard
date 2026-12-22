import Logo from "./Logo";
import { brand } from "@/lib/data";

// Logo followed by the company name. The first word is large; the rest sits under it
// between two route lines. "light" is for dark backgrounds.
export default function Brand({ light = false }: { light?: boolean }) {
  const [first, ...rest] = brand.name.toUpperCase().split(" ");
  return (
    <span className="brand flex items-center gap-3">
      <span className={light ? "rounded-full bg-snow p-0.5" : ""}><Logo className="size-12 sm:size-14" /></span>
      <span aria-hidden="true" className={`border-l-2 pl-3 ${light ? "border-snow/25" : "border-harbor/15"}`}>
        <span className="flex font-display text-[1.35rem] font-extrabold leading-none tracking-[.04em] sm:text-[1.65rem]">
          {[...first].map((c, i) => <span key={i} className="brand-letter" style={{ animationDelay: `${i * 60}ms`, transitionDelay: `${i * 30}ms` }}>{c}</span>)}
        </span>
        <span className="mt-1 flex items-center gap-1.5">
          <span className="brand-rule h-0.5 w-3 bg-signal" />
          <span className={`text-[.6rem] font-bold leading-none tracking-[.42em] sm:text-[.68rem] ${light ? "text-signal" : "text-flame"}`}>{rest.join(" ")}</span>
          <span className="brand-rule h-0.5 flex-1 bg-signal" />
        </span>
      </span>
    </span>
  );
}
