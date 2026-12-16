// All site text lives here. Change the brand, numbers and copy in one place.
export const brand = {
  name: "Vanguard Logistics",
  email: "hello@example.com",
  phone: "+1 000 000 0000",
};

export const stats = [
  { value: 140, suffix: "+", label: "Countries" },
  { value: 99.8, suffix: "%", label: "On-Time" },
  { value: 24, suffix: "/7", label: "Global Tracking" },
];

export const services = [
  { slug: "ocean-freight", name: "Ocean Freight", line: "Full and shared containers on the main trade lanes.", days: "18–35 days", icon: "ship",
    steps: ["Book space", "Load at origin", "Sail and track", "Clear and deliver"],
    specs: [["Load types", "FCL, LCL, reefer"], ["Best for", "Heavy, planned volume"], ["Cut-off", "5 days before sailing"]] },
  { slug: "air-freight", name: "Air Freight", line: "Time-critical cargo, airport to airport or door to door.", days: "2–6 days", icon: "plane",
    steps: ["Quote", "Pick up", "Fly", "Last mile"],
    specs: [["Load types", "General, pharma, dangerous goods"], ["Best for", "Urgent, high value"], ["Cut-off", "Same day"]] },
  { slug: "road-transport", name: "Road Transport", line: "Cross-border trucking with live position updates.", days: "1–8 days", icon: "truck",
    steps: ["Assign truck", "Load", "Cross border", "Proof of delivery"],
    specs: [["Load types", "FTL, LTL, temperature"], ["Best for", "Regional routes"], ["Cut-off", "24 hours"]] },
  { slug: "warehousing", name: "Warehousing", line: "Store, pick, pack and ship close to your buyers.", days: "Same-day dispatch", icon: "box",
    steps: ["Receive", "Shelve", "Pick and pack", "Dispatch"],
    specs: [["Space", "Shared or dedicated"], ["Best for", "Online and retail stock"], ["Order cut-off", "2 pm local"]] },
  { slug: "customs", name: "Customs Clearance", line: "Paperwork checked before your cargo reaches the border.", days: "Hours, not weeks", icon: "stamp",
    steps: ["Collect documents", "Classify goods", "File entry", "Release"],
    specs: [["Covers", "Import, export, transit"], ["Best for", "New markets"], ["Send us", "Invoice and packing list"]] },
];

export const solutions = [
  { slug: "retail", name: "Retail and e-commerce", line: "Restock fast before the season peaks.", points: ["Peak-season space booked early", "Returns handled in one flow", "Stock visible per store"] },
  { slug: "healthcare", name: "Healthcare", line: "Cold chain with temperature you can prove.", points: ["2–8 °C and frozen lanes", "Sensor log with every shipment", "Priority customs handling"] },
  { slug: "manufacturing", name: "Manufacturing", line: "Parts arrive when the line needs them.", points: ["Just-in-time delivery windows", "Oversize and project cargo", "Backup routes planned upfront"] },
];

export const posts = [
  { slug: "choosing-ocean-or-air", title: "Ocean or air: how to choose", date: "2 December 2026", body: [
    "Start with the date your buyer needs the goods, then work backwards. If ocean transit plus clearance fits, it is usually the cheaper choice.",
    "For launches and stock-outs, split the order. Fly the first few weeks of stock and sail the rest.",
    "Check chargeable weight. Light, bulky boxes cost more by air than their scale weight suggests." ] },
  { slug: "customs-documents", title: "The three documents that delay cargo", date: "18 November 2026", body: [
    "Commercial invoice, packing list and certificate of origin cause most holds when they disagree with each other.",
    "Use the same product descriptions and quantities on all three.",
    "Send drafts before the goods leave. Fixing a typo at origin is easy. Fixing it at the port costs storage fees." ] },
];

export const faqs = [
  ["How do I get a quote?", "Fill in the quote form with origin, destination and weight."],
  ["Can I track a shipment?", "Yes. Enter your reference on the Tracking page."],
  ["Do you handle customs?", "Yes, for import, export and transit."],
  ["What is the smallest shipment?", "One pallet by road or ocean. A single box by air."],
  ["Is cargo insured?", "Cover can be added to any booking."],
];

const list = (base, items, key = "name") => items.map((i) => [`${base}/${i.slug}`, i[key]]);

// Every page of the site, grouped for the header menu.
export const menu = [
  { label: "Home", href: "/" },
  { label: "About", items: [["/about", "About us"], ["/careers", "Careers"], ["/case-studies", "Case studies"], ["/faq", "FAQ"]] },
  { label: "Services", items: [["/services", "All services"], ...list("/services", services)] },
  { label: "Solutions", items: [["/solutions", "All solutions"], ...list("/solutions", solutions)] },
  { label: "Platform", items: [["/technology", "Technology"], ["/tracking", "Tracking"], ["/quote", "Get a quote"], ["/pricing", "Pricing"], ["/network", "Global Network"], ["/sustainability", "Sustainability"]] },
  { label: "Insights", items: [["/insights", "All insights"], ...list("/insights", posts, "title")] },
];
