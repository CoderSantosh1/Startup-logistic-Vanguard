"use client";
import { useEffect, useRef } from "react";

const cities = [[19, 72.8], [51.9, 4.5], [1.3, 103.8], [31.2, 121.5], [25.2, 55.3], [40.7, -74], [-23.9, -46.3], [34, -118], [-33.9, 151], [-33.9, 18.4]];
const lanes = [[0, 4], [4, 1], [1, 5], [0, 2], [2, 3], [3, 7], [5, 6], [2, 8], [6, 9], [9, 0]];
const vec = ([lat, lon]) => {
  const a = (lat * Math.PI) / 180, o = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.sin(o), Math.sin(a), Math.cos(a) * Math.cos(o)];
};

export default function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from({ length: 900 }, (_, i) => {
      const y = 1 - (i / 899) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    let rot = -1.2, drag = null, raf;
    const project = ([px, py, pz], lift = 1) => {
      const R = c.width * 0.4;
      const rx = px * Math.cos(rot) + pz * Math.sin(rot), rz = pz * Math.cos(rot) - px * Math.sin(rot);
      return [c.width / 2 + rx * R * lift, c.height / 2 - py * R * lift, rz];
    };
    const draw = (t) => {
      x.clearRect(0, 0, c.width, c.height);
      for (const d of dots) {
        const [sx, sy, z] = project(d);
        x.fillStyle = `rgba(156,79,71,${z > 0 ? 0.45 + z * 0.45 : 0.12})`;
        x.fillRect(sx, sy, 4, 4);
      }
      lanes.forEach(([a, b], i) => {
        const A = vec(cities[a]), B = vec(cities[b]);
        const at = (k) => {
          const m = A.map((v, j) => v * (1 - k) + B[j] * k), len = Math.hypot(...m);
          return project(m.map((v) => v / len), 1 + Math.sin(k * Math.PI) * 0.16);
        };
        x.strokeStyle = "rgba(45,27,35,.45)";
        x.lineWidth = 1.5;
        for (let s = 0; s < 40; s++) {
          const p = at(s / 40), q = at((s + 1) / 40);
          if (p[2] > 0) { x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }
        }
        const m = at((t / 4000 + i * 0.13) % 1);
        if (m[2] > 0) { x.fillStyle = "#2d1b23"; x.beginPath(); x.arc(m[0], m[1], 5, 0, 7); x.fill(); }
      });
      cities.forEach((city) => {
        const [sx, sy, z] = project(vec(city));
        if (z > 0) { x.fillStyle = "#d8938a"; x.beginPath(); x.arc(sx, sy, 7, 0, 7); x.fill(); }
      });
      if (!still && drag === null) rot += 0.0022;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const down = (e) => { drag = e.clientX; c.setPointerCapture(e.pointerId); };
    const move = (e) => { if (drag !== null) { rot += (e.clientX - drag) * 0.006; drag = e.clientX; } };
    const up = () => (drag = null);
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
    };
  }, []);
  return <canvas ref={ref} width="900" height="900" className="mx-auto aspect-square w-full max-w-lg cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label="Rotating globe showing freight lanes between major ports. Drag to turn it." />;
}
