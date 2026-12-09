// All copy and imagery for the landing page lives here so it can be edited
// without touching layout code.

const unsplash = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const usgs = (path: string) =>
  `https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/full_width/public/${path}`;

export const IMAGES = {
  openPit: unsplash("photo-1690897606066-0aa88b849203", 1400),
  aerialMine: unsplash("photo-1570979872224-a1ea9f1248b0"),
  moltenCopper: usgs("media/images/MCS2026CarouselCover.jpg.JPG?itok=F68oMxkJ"),
  portNight: unsplash("photo-1772541224848-fe94ba571376"),
  cathodeBundles: "/images/cathode-1600.jpg",
  cassiterite: usgs("thumbnails/image/Cassiterite09.jpg?itok=oRw0H93r"),
  coltan: usgs("media/images/columbium_tantalum_columbite_tantalite_1_1.jpg?itok=3rBh6Sp7"),
  wolframite: usgs("media/images/tungsten_wolframite_0.jpg?itok=ULFfS7u1"),
};

/**
 * Public contact address shown on the page. Leave null until the mailbox
 * exists: the page then points people to the request form instead.
 */
/** Responsive candidates so phones download small files. Keyed by the src above. */
const unsplashSet = (id: string) =>
  [640, 1024, 1600].map((w) => `${unsplash(id, w)} ${w}w`).join(", ");

export const SRCSET: Record<string, string> = {
  [IMAGES.openPit]: unsplashSet("photo-1690897606066-0aa88b849203"),
  [IMAGES.aerialMine]: unsplashSet("photo-1570979872224-a1ea9f1248b0"),
  [IMAGES.portNight]: unsplashSet("photo-1772541224848-fe94ba571376"),
  [IMAGES.cathodeBundles]: "/images/cathode-800.jpg 800w, /images/cathode-1600.jpg 1600w",
};

export const CONTACT_EMAIL: string | null = null;

export const NAV_LINKS = [
  { href: "#commodities", label: "Commodities" },
  { href: "#process", label: "Process" },
  { href: "#compliance", label: "Compliance" },
  { href: "#markets", label: "Markets" },
];

export type Element = {
  sym: string;
  num: number;
  weight: string;
  name: string;
  ore: string;
};

/** The four metals the desk trades, shown as periodic-table tiles. */
export const ELEMENTS: Element[] = [
  { sym: "Cu", num: 29, weight: "63.546", name: "Copper", ore: "Cathode" },
  { sym: "Sn", num: 50, weight: "118.71", name: "Tin", ore: "Cassiterite" },
  { sym: "Ta", num: 73, weight: "180.95", name: "Tantalum", ore: "Coltan" },
  { sym: "W", num: 74, weight: "183.84", name: "Tungsten", ore: "Wolframite" },
];

export const CLOCKS = [
  { city: "London", tz: "Europe/London" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "Nairobi", tz: "Africa/Nairobi" },
  { city: "Shanghai", tz: "Asia/Shanghai" },
];

export const SOURCES = ["Central African Copperbelt", "Great Lakes region"];

export const MARKETS = ["Europe", "The Gulf", "India", "China and East Asia", "North America"];

export const PILLARS = [
  {
    title: "Known counterparties",
    body: "Company registration, beneficial ownership, export licences and sanctions screening are checked before a seller lists or a buyer bids.",
  },
  {
    title: "Independently inspected cargo",
    body: "An independent inspection company confirms sampling, assay and weight at loading, so nobody has to take the seller's word for it.",
  },
  {
    title: "Bank-to-bank settlement",
    body: "Trades settle through letters of credit or documentary collection between the parties' banks. Lynzi never holds client funds.",
  },
];

export const CHAIN = [
  {
    step: "Extract",
    title: "At the source",
    body: "Mine-site documentation and licences are gathered before a single lot is offered.",
    img: IMAGES.aerialMine,
    alt: "Aerial view of a mine site with haul roads and settling ponds",
    position: "50% 50%",
  },
  {
    step: "Refine",
    title: "Through the smelter",
    body: "Refined to Grade A cathode, then sampled and assayed by an independent inspector.",
    img: IMAGES.moltenCopper,
    alt: "Molten copper pouring into anode moulds at a smelter",
    position: "45% 60%",
  },
  {
    step: "Ship",
    title: "To the vessel",
    body: "Loaded against a bill of lading and settled bank to bank on shipping documents.",
    img: IMAGES.portNight,
    alt: "Container port cranes lit amber across water at night",
    position: "30% 50%",
  },
];

export type Spec = { label: string; value: string };

export const COPPER = {
  element: ELEMENTS[0],
  name: "Copper cathode",
  desc: "Electrolytic copper cathode from SX-EW and refinery producers, in full plates, strapped and marked by lot.",
  specs: [
    { label: "Grade", value: "Grade A, Cu ≥ 99.99%" },
    { label: "Standard", value: "BS EN 1978 Cu-CATH-1 or equivalent" },
    { label: "Packing", value: "Bundled, strapped and lot-marked" },
    { label: "Documents", value: "Certificates of analysis, origin and weight" },
  ] as Spec[],
  img: IMAGES.cathodeBundles,
  alt: "Rows of strapped copper cathode bundles at a refinery yard, ready for transport",
  caption: "Strapped Grade A cathode bundles awaiting dispatch.",
};

export const THREE_T = [
  {
    element: ELEMENTS[1],
    desc: "Cassiterite concentrate, the primary ore of tin, used in solder across electronics.",
    grade: "Sn % by assay",
    img: IMAGES.cassiterite,
    alt: "Cassiterite tin ore specimen with dark crystals",
  },
  {
    element: ELEMENTS[2],
    desc: "Coltan concentrate, the ore behind capacitors in nearly every electronic device.",
    grade: "Ta₂O₅ % by assay",
    img: IMAGES.coltan,
    alt: "Columbite-tantalite (coltan) mineral specimen",
  },
  {
    element: ELEMENTS[3],
    desc: "Wolframite concentrate for processors serving tooling, aerospace and electronics.",
    grade: "WO₃ % by assay",
    img: IMAGES.wolframite,
    alt: "Wolframite tungsten ore specimen with metallic lustre",
  },
];

export const STEPS = [
  { title: "Due diligence", body: "KYC and KYB on both sides: registration, ownership, licences and sanctions screening." },
  { title: "Provenance", body: "Mine-site documentation and chain-of-custody records, gathered before a lot is offered." },
  { title: "Contract", body: "Price basis, Incoterms, assay and weight terms, and the inspection company, all agreed in writing." },
  { title: "Inspection", body: "Independent sampling, assay and weighing at loading, with certificates shared with both parties." },
  { title: "Settlement", body: "Bank to bank by letter of credit or documentary collection, against shipping documents." },
];

export const FRAMEWORKS = [
  { code: "OECD", title: "Due Diligence Guidance", body: "For responsible supply chains of minerals from conflict-affected and high-risk areas." },
  { code: "EU 2017/821", title: "Conflict Minerals Regulation", body: "Supply-chain due diligence for EU importers of tin, tantalum, tungsten and gold." },
  { code: "US §1502", title: "Dodd-Frank Act", body: "Disclosure for companies using 3T minerals sourced from the DRC and adjoining countries." },
  { code: "ICGLR", title: "Regional Certification Mechanism", body: "Certification of mineral exports within the Great Lakes region." },
];

export const ROLES = [
  { value: "buyer", short: "I'm buying", long: "Buyer (refiner, smelter, trader or manufacturer)", desc: "Refiner, smelter, trader or manufacturer" },
  { value: "seller", short: "I'm selling", long: "Seller (producer, mine or exporter)", desc: "Producer, mine or exporter" },
  { value: "other", short: "Other", long: "Other (logistics, finance or inspection)", desc: "Logistics, finance or inspection" },
] as const;

export const INTERESTS = [
  { value: "copper", label: "Copper cathode" },
  { value: "tin", label: "Tin" },
  { value: "tantalum", label: "Tantalum" },
  { value: "tungsten", label: "Tungsten" },
] as const;
