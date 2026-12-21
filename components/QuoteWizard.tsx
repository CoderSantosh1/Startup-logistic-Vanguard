"use client";
import { useState } from "react";

export default function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ from: "", to: "", weight: "", mode: "Ocean", email: "" });
  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setD({ ...d, [k]: e.target.value });
  const input = (k: keyof typeof d, label: string, props?: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block text-sm font-semibold">{label}<input required className="field mt-2" value={d[k]} onChange={set(k)} {...props} /></label>
  );
  const submit = (e: React.FormEvent) => { e.preventDefault(); setStep(step + 1); };

  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
      <div className="rounded-3xl border border-mist bg-snow p-8">
        <div className="mb-8 flex gap-2" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 flex-1 rounded transition-colors duration-500 ${i <= step ? "bg-signal" : "bg-mist"}`} />)}</div>
        {step < 3 ? (
          <form onSubmit={submit} key={step} className="rise space-y-5">
            {step === 0 && <>{input("from", "From", { placeholder: "City or port" })}{input("to", "To", { placeholder: "City or port" })}</>}
            {step === 1 && <>
              {input("weight", "Weight in kg", { type: "number", min: 1 })}
              <fieldset><legend className="text-sm font-semibold">Mode</legend>
                <div className="mt-2 flex gap-2">{["Ocean", "Air", "Road"].map((m) => <button type="button" key={m} aria-pressed={d.mode === m} onClick={() => setD({ ...d, mode: m })} className={`btn ${d.mode === m ? "btn-fill" : "btn-line"}`}>{m}</button>)}</div>
              </fieldset></>}
            {step === 2 && input("email", "Your email", { type: "email" })}
            <div className="flex gap-3">
              {step > 0 && <button type="button" className="btn btn-line" onClick={() => setStep(step - 1)}>Back</button>}
              <button className="btn btn-fill">{step === 2 ? "Request quote" : "Continue"}</button>
            </div>
          </form>
        ) : (
          <div className="rise" role="status">
            <h2 className="text-3xl font-bold">Your request is filled in</h2>
            <p className="mt-3 text-sm text-steel">This demo does not send anything yet. Connect the form to your email or CRM to receive requests.</p>
            <button className="btn btn-line mt-6" onClick={() => setStep(0)}>Start again</button>
          </div>
        )}
      </div>
      <aside className="rounded-3xl bg-harbor p-8 text-fog">
        <h2 className="text-2xl text-signal">Your manifest</h2>
        <dl className="mt-6 divide-y divide-dashed divide-fog/20 text-sm">
          {[["From", d.from], ["To", d.to], ["Weight", d.weight && `${d.weight} kg`], ["Mode", d.mode], ["Email", d.email]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3"><dt className="text-fog/60">{k}</dt><dd className="break-all text-right">{v || "Not set"}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
