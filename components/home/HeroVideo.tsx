"use client";
import { useEffect, useRef } from "react";

// Silent looping clip. Visitors who ask for reduced motion keep the still poster.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  return <video ref={ref} src="/videos/hero-ship.webm" poster="/videos/hero-ship.jpg" muted loop playsInline preload="auto" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />;
}
