// The mark: an arched gateway, a rising sun, a folded "V" route that becomes an arrow,
// and a parcel of light that keeps travelling around the arch.
const arch = "M6 58V32a26 26 0 0152 0v26z";

export default function Logo({ className = "size-12" }) {
  return (
    <svg viewBox="0 0 64 64" className={`logo overflow-visible ${className}`} aria-hidden="true">
      <path d={arch} fill="#2d1b23" />
      <g className="logo-sun"><circle cx="32" cy="30" r="11" fill="#f2c9a5" opacity=".28" /></g>
      <g fill="none" stroke="#faf7f2" strokeOpacity=".16">
        <path d="M32 6v52M6 44h52M14 58c0-30 6-52 18-52s18 22 18 52" />
      </g>
      <g className="logo-mark">
        <path d="M15 26h10l9 21-5 8z" fill="#d8938a" />
        <path d="M29 55l5-8 9-21h9L37 55z" fill="#f0bcb2" />
        <g className="logo-tip"><path d="M39 27l10-13 8 15-9-3z" fill="#f0bcb2" /></g>
      </g>
      <path d={arch} fill="none" stroke="#c9a37f" strokeWidth="2" />
      <path className="logo-comet" d={arch} pathLength="1" fill="none" stroke="#fff3df" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
