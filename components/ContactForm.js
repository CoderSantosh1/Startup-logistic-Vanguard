"use client";
import { useState } from "react";

export default function ContactForm({ button = "Send message" }) {
  const [done, setDone] = useState(false);
  if (done) return <p role="status" className="rise rounded-2xl bg-ivory p-8">Your message is ready. This demo does not send it yet, so connect the form to your email service.</p>;
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      <input required className="field" placeholder="Name" aria-label="Name" />
      <input required type="email" className="field" placeholder="Email" aria-label="Email" />
      <textarea required rows="5" className="field" placeholder="Message" aria-label="Message" />
      <button className="btn btn-fill">{button}</button>
    </form>
  );
}
