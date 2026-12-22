// All site text lives here. Change the brand, numbers and copy in one place.
export const brand = { name: "Vanguard Logistics", email: "hello@example.com", phone: "+1 000 000 0000" };

export const stats = [
  { value: 140, suffix: "+", label: "Countries" },
  { value: 99.8, suffix: "%", label: "On-time" },
  { value: 24, suffix: "/7", label: "Tracking" },
];

export const services = [
  { slug: "ocean-freight", name: "Ocean freight", line: "Full and shared containers on the main trade lanes.", days: "18–35 days", icon: "ship", img: "services/ocean-freight", img2: "services/ocean-freight-2",
    steps: ["Book space", "Load at origin", "Sail and track", "Clear and deliver"],
    specs: [["Load types", "FCL, LCL, reefer"], ["Best for", "Heavy, planned volume"], ["Cut-off", "5 days before sailing"]] },
  { slug: "air-freight", name: "Air freight", line: "Time-critical cargo, airport to airport or door to door.", days: "2–6 days", icon: "plane", img: "services/air-freight-2", img2: "insights/choosing-ocean-or-air",
    steps: ["Quote", "Pick up", "Fly", "Last mile"],
    specs: [["Load types", "General, pharma, dangerous goods"], ["Best for", "Urgent, high value"], ["Cut-off", "Same day"]] },
  { slug: "road-transport", name: "Road transport", line: "Cross-border trucking with live position updates.", days: "1–8 days", icon: "truck", img: "services/road-transport", img2: "services/road-transport-2",
    steps: ["Assign truck", "Load", "Cross border", "Proof of delivery"],
    specs: [["Load types", "FTL, LTL, temperature"], ["Best for", "Regional routes"], ["Cut-off", "24 hours"]] },
  { slug: "rail-freight", name: "Rail freight", line: "Steady, lower-carbon container trains between inland hubs.", days: "8–18 days", icon: "rail", img: "services/rail-freight", img2: "services/rail-freight-2",
    steps: ["Book a slot", "Truck to terminal", "Ride the rails", "Truck to door"],
    specs: [["Load types", "Containers, swap bodies"], ["Best for", "Long inland routes"], ["Cut-off", "3 days before departure"]] },
  { slug: "warehousing", name: "Warehousing", line: "Store goods close to your buyers, with stock you can see.", days: "Flexible terms", icon: "box", img: "services/warehousing", img2: "services/warehousing-2",
    steps: ["Receive", "Check and shelve", "Count and report", "Release"],
    specs: [["Space", "Shared or dedicated"], ["Best for", "Seasonal stock"], ["Stock report", "Updated daily"]] },
  { slug: "fulfilment", name: "Fulfilment", line: "Pick, pack and ship orders straight to your customers.", days: "Same-day dispatch", icon: "parcel", img: "services/fulfilment", img2: "services/fulfilment-2",
    steps: ["Order arrives", "Pick", "Pack", "Hand to carrier"],
    specs: [["Channels", "Web shop, marketplace, B2B"], ["Best for", "Growing online brands"], ["Order cut-off", "2 pm local"]] },
  { slug: "customs", name: "Customs clearance", line: "Paperwork checked before your cargo reaches the border.", days: "Hours, not weeks", icon: "stamp", img: "services/customs", img2: "services/customs-2",
    steps: ["Collect documents", "Classify goods", "File entry", "Release"],
    specs: [["Covers", "Import, export, transit"], ["Best for", "New markets"], ["Send us", "Invoice and packing list"]] },
];

export const solutions = [
  { slug: "retail", name: "Retail and e-commerce", line: "Restock fast before the season peaks.", img: "solutions/retail", points: ["Peak-season space booked early", "Returns handled in one flow", "Stock visible per store"] },
  { slug: "healthcare", name: "Healthcare", line: "Cold chain with temperature you can prove.", img: "solutions/healthcare", points: ["2–8 °C and frozen lanes", "Sensor log with every shipment", "Priority customs handling"] },
  { slug: "manufacturing", name: "Manufacturing", line: "Parts arrive when the line needs them.", img: "solutions/manufacturing", points: ["Just-in-time delivery windows", "Oversize and project cargo", "Backup routes planned upfront"] },
  { slug: "automotive", name: "Automotive", line: "Parts and vehicles moved in the right order.", img: "solutions/automotive", points: ["Sequenced line-side delivery", "Returnable rack tracking", "Port to dealer transfers"] },
  { slug: "food-and-fresh", name: "Food and fresh", line: "Short shelf life, so every hour counts.", img: "solutions/food", points: ["Reefer containers and trucks", "Early-morning market delivery", "Inspection paperwork ready"] },
];

export const posts = [
  { slug: "choosing-ocean-or-air", title: "Ocean or air: how to choose", date: "2 December 2026", img: "insights/choosing-ocean-or-air", body: [
    "Start with the date your buyer needs the goods, then work backwards. If ocean transit plus clearance fits, it is usually the cheaper choice.",
    "For launches and stock-outs, split the order. Fly the first few weeks of stock and sail the rest.",
    "Check chargeable weight. Light, bulky boxes cost more by air than their scale weight suggests." ] },
  { slug: "customs-documents", title: "The three documents that delay cargo", date: "18 November 2026", img: "insights/customs-documents", body: [
    "Commercial invoice, packing list and certificate of origin cause most holds when they disagree with each other.",
    "Use the same product descriptions and quantities on all three.",
    "Send drafts before the goods leave. Fixing a typo at origin is easy. Fixing it at the port costs storage fees." ] },
  { slug: "last-mile-basics", title: "Last mile: where deliveries are won", date: "4 November 2026", img: "insights/last-mile", body: [
    "The final stretch is a small part of the distance and a large part of the customer's memory.",
    "Give people a delivery window, not a day. Send one message when the driver is close.",
    "Photograph the drop. A clear proof of delivery ends most disputes before they start." ] },
  { slug: "rail-or-road", title: "Rail or road for inland freight?", date: "21 October 2026", img: "insights/rail-or-road", body: [
    "Rail wins on long, steady routes and on carbon. Road wins on flexibility and short lead times.",
    "Many shippers combine them: truck to the terminal, train across the country, truck to the door.",
    "Compare door-to-door time, not just the time on the rails." ] },
];

export const faqs = [
  ["How do I get a quote?", "Fill in the quote form with origin, destination and weight."],
  ["Can I track a shipment?", "Yes. Enter your reference on the Tracking page."],
  ["Do you handle customs?", "Yes, for import, export and transit."],
  ["What is the smallest shipment?", "One pallet by road or ocean. A single box by air."],
  ["Is cargo insured?", "Cover can be added to any booking."],
];

export const reasons = [
  { icon: "clock", title: "Dates you can plan around", text: "Every booking shows cut-offs and arrival windows before you pay." },
  { icon: "eye", title: "One live view", text: "Ocean, air, rail and road legs sit on one tracking page." },
  { icon: "stamp", title: "Clean paperwork", text: "Customs documents are checked against each other before departure." },
  { icon: "person", title: "A named coordinator", text: "One person knows your account and answers the phone." },
];

// Sample quotes. Replace with real, approved customer words.
export const quotes = [
  { text: "Our peak-season stock landed a week earlier than the year before.", who: "Sample client A", role: "Retail operations" },
  { text: "The temperature log came with every shipment. Audits became simple.", who: "Sample client B", role: "Healthcare supply" },
  { text: "One tracking page for sea, rail and road. Our team stopped chasing emails.", who: "Sample client C", role: "Manufacturing planner" },
];

export const partners = [
  { group: "Ocean carriers", text: "Space agreements with major container lines on main east-west and north-south lanes.", icon: "ship" },
  { group: "Airlines", text: "Allocation on freighters and belly cargo across all continents.", icon: "plane" },
  { group: "Rail operators", text: "Container trains linking ports with inland hubs.", icon: "rail" },
  { group: "Trucking partners", text: "Vetted fleets with live position data.", icon: "truck" },
  { group: "Customs brokers", text: "Licensed brokers in each country we serve.", icon: "stamp" },
  { group: "Technology", text: "Carrier, port and sensor data brought into one view.", icon: "chip" },
];

export const team = [
  { role: "Chief executive", area: "Strategy and partners", img: "team/strategy-2", pos: "object-center" },
  { role: "Head of operations", area: "Every shipment, every day", img: "team/operations-2", pos: "object-top" },
  { role: "Head of customs", area: "Documents and compliance", img: "team/customs-2", pos: "object-top" },
  { role: "Head of technology", area: "Tracking and tools", img: "team/technology-2", pos: "object-top" },
  { role: "Head of customer care", area: "Coordinators and support", img: "team/care-2", pos: "object-top" },
  { role: "Head of sustainability", area: "Emissions and reporting", img: "team/sustainability-2", pos: "object-center" },
];

export const jobs = [
  ["Operations coordinator", "Hub city", "Full time"],
  ["Customs specialist", "Port city", "Full time"],
  ["Software engineer", "Remote", "Full time"],
  ["Customer care agent", "Hub city", "Shifts"],
];

export const cases = [
  { title: "Seasonal restock for a retail chain", result: "Stock on shelves 9 days sooner", sector: "Retail", img: "case-studies/retail" },
  { title: "Cold chain for a vaccine maker", result: "Zero temperature breaks in a year", sector: "Healthcare", img: "case-studies/health" },
  { title: "Line-side parts for a plant", result: "Idle line time cut by half", sector: "Manufacturing", img: "case-studies/factory" },
];

export const timeline = [
  ["Year 1", "Founded with two trucks and one customs desk."],
  ["Year 4", "First ocean contracts on the main trade lanes."],
  ["Year 8", "Tracking platform launched for all customers."],
  ["Today", "Offices and partners in 140+ countries."],
];

type Named = { slug: string; name?: string; title?: string };
const list = (base: string, items: Named[], key: "name" | "title" = "name"): [string, string][] => items.map((i) => [`${base}/${i.slug}`, i[key] as string]);

// Every page of the site, grouped for the header menu.
export type MenuItem = { label: string; href?: string; items?: [string, string][] };
export const menu: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "About", items: [["/about", "About us"], ["/team", "Our team"], ["/partners", "Partners"], ["/case-studies", "Case studies"], ["/careers", "Careers"], ["/faq", "FAQ"]] },
  { label: "Services", items: [["/services", "All services"], ...list("/services", services)] },
  { label: "Solutions", items: [["/solutions", "All solutions"], ...list("/solutions", solutions)] },
  { label: "Platform", items: [["/technology", "Technology"], ["/tracking", "Tracking"], ["/quote", "Get a quote"], ["/pricing", "Pricing"], ["/network", "Global network"], ["/sustainability", "Sustainability"], ["/why-choose-us", "Why choose us"], ["/testimonials", "Testimonials"]] },
  { label: "Insights", items: [["/insights", "All insights"], ...list("/insights", posts, "title")] },
];

// Photos used in the sliding photo rails.
export const railImgs = ["services/ocean-freight", "services/air-freight-2", "services/rail-freight", "services/road-transport", "services/warehousing", "services/fulfilment", "services/customs", "home/port"];
