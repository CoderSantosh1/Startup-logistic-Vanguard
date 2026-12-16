import { faqs } from "@/lib/data";
export default function Faq() {
  return (
    <div className="max-w-2xl">
      {faqs.map(([q, a]) => (
        <details key={q} name="faq" className="group border-b border-sand py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold">{q}<span aria-hidden="true" className="text-rose-deep transition-transform group-open:rotate-45">+</span></summary>
          <p className="rise mt-3 text-sm text-mute">{a}</p>
        </details>
      ))}
    </div>
  );
}
