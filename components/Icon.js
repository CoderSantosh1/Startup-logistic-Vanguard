const paths = {
  ship: "M3 17l2 4h14l2-4-9-3-9 3zM6 15V9h12v6M9 9V5h6v4",
  plane: "M10 14L3 11l1-2 8 1 5-6c1.5-1.5 4-.5 3 2l-5 6 1 8-2 1-3-7-3 3v3l-2 1-1-4-4-1 1-2h3z",
  truck: "M2 6h12v10H2zM14 10h4l4 4v2h-8M6 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z",
  box: "M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9",
  stamp: "M5 21h14M6 17h12v-3h-4c-1-3 2-4 2-7a4 4 0 00-8 0c0 3 3 4 2 7H6z",
  leaf: "M5 19C4 9 11 4 20 4c0 10-6 16-13 14M4 21c3-6 7-9 11-11",
  arrow: "M4 12h16M14 6l6 6-6 6",
};
export default function Icon({ name, className = "size-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
