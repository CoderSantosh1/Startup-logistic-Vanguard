const paths: Record<string, string> = {
  ship: "M3 17l2 4h14l2-4-9-3-9 3zM6 15V9h12v6M9 9V5h6v4",
  plane: "M10 14L3 11l1-2 8 1 5-6c1.5-1.5 4-.5 3 2l-5 6 1 8-2 1-3-7-3 3v3l-2 1-1-4-4-1 1-2h3z",
  truck: "M2 6h12v10H2zM14 10h4l4 4v2h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z",
  rail: "M6 3h12a2 2 0 012 2v10a3 3 0 01-3 3H7a3 3 0 01-3-3V5a2 2 0 012-2zM4 11h16M8 21l2-3M16 21l-2-3M8 15h.01M16 15h.01",
  box: "M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9",
  parcel: "M3 7h18v13H3zM3 7l3-4h12l3 4M9 7v4h6V7",
  stamp: "M5 21h14M6 17h12v-3h-4c-1-3 2-4 2-7a4 4 0 00-8 0c0 3 3 4 2 7H6z",
  leaf: "M5 19C4 9 11 4 20 4c0 10-6 16-13 14M4 21c3-6 7-9 11-11",
  arrow: "M4 12h16M14 6l6 6-6 6",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  person: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 3.5-7 8-7s8 3 8 7",
  chip: "M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3",
  pin: "M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z",
  check: "M5 12l5 5 9-10",
  plus: "M12 5v14M5 12h14",
};
export default function Icon({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
