"use client";
import { useEffect, useRef, useState } from "react";

export function Reveal({ children, className = "", delay = 0, fx = "up" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("js-reveal", "fx-" + fx);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [fx]);
  return <div ref={ref} className={className} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

export function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(value * (1 - (1 - p) ** 3));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n.toFixed(Number.isInteger(value) ? 0 : 1)}{suffix}</span>;
}
