"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";

const events = [["box", "Picked up", "Mumbai"], ["stamp", "Export cleared", "Nhava Sheva"], ["ship", "On the water", "Arabian Sea"], ["truck", "Out for delivery", "Rotterdam"]];

export default function Tracker() {
  const [ref, setRef] = useState("VG-48213");
  const [shown, setShown] = useState<string | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase();
    if (q) { setRef(q); setShown(q); }
  }, []);
  const at = shown ? ([...shown].reduce((a, c) => a + c.charCodeAt(0), 0) % 4) : 0;
  return (
    <div className="rounded-3xl bg-snow p-6 md:p-10">
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); setShown(ref.trim().toUpperCase()); }}>
        <label className="sr-only" htmlFor="ref">Shipment reference</label>
        <input id="ref" required className="field" value={ref} onChange={(e) => setRef(e.target.value)} />
        <button className="btn btn-fill shrink-0">Track shipment</button>
      </form>
      <p className="mt-3 text-xs text-steel">Demo data: the result is made up from the reference you type.</p>
      {shown && (
        <div key={shown} className="rise mt-10">
          <h2 className="text-2xl font-bold">{shown}: {events[at][1]}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {events.map(([icon, name, place], i) => (
              <li key={name} className={i > at ? "opacity-40" : ""}>
                <div className="h-1.5 overflow-hidden rounded bg-mist">{i <= at && <div className="rise h-full bg-signal" style={{ animationDelay: `${i * 0.2}s` }} />}</div>
                <Icon name={icon} className="mt-4 size-7 text-flame" />
                <h3 className="mt-2 font-bold">{name}</h3>
                <p className="text-sm text-steel">{place}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
