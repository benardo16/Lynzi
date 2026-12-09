// All copy and imagery for the landing page lives here so it can be edited
// without touching layout code.

const unsplash = (id: string, w = 1600, q = 75) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const usgs = (path: string) =>
  `https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/full_width/public/${path}`;

export const HERO_IMAGE = unsplash("photo-1596005554384-d293674c91d7", 2400);

export const IMAGES = {
  hero: HERO_IMAGE,
  openPit: unsplash("photo-1690897606066-0aa88b849203", 1400),
  aerialMine: unsplash("photo-1570979872224-a1ea9f1248b0"),
  aerialMineBg: unsplash("photo-1570979872224-a1ea9f1248b0", 2000, 60),
  moltenCopper: usgs("media/images/MCS2026CarouselCover.jpg.JPG?itok=F68oMxkJ"),
  portNight: unsplash("photo-1772541224848-fe94ba571376"),
  cathodeBundles:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Bundles_of_cathode_copper.png/1920px-Bundles_of_cathode_copper.png",
  cassiterite: usgs("thumbnails/image/Cassiterite09.jpg?itok=oRw0H93r"),
  coltan: usgs("media/images/columbium_tantalum_columbite_tantalite_1_1.jpg?itok=3rBh6Sp7"),
  wolframite: usgs("media/images/tungsten_wolframite_0.jpg?itok=ULFfS7u1"),
  nairobiDay: unsplash("photo-1693902997450-7e912c0d3554", 1800, 72),
};

export const CONTACT_EMAIL = "desk@lynzi.io";

export const NAV_LINKS = [
  { href: "#commodities", label: "Commodities" },
  { href: "#process", label: "Process" },
  { href: "#compliance", label: "Compliance" },
  { href: "#nairobi", label: "Nairobi" },
];

export const DESK_BAR = [
  { sym: "Cu", name: "Copper cathode" },
  { sym: "Sn", name: "Tin · cassiterite" },
  { sym: "Ta", name: "Tantalum · coltan" },
  { sym: "W", name: "Tungsten · wolframite" },
];

export const CLOCKS = [
  { code: "NBO", tz: "Africa/Nairobi" },
  { code: "LDN", tz: "Europe/London" },
  { code: "SHA", tz: "Asia/Shanghai" },
];

export const PILLARS = [
  {
    tag: "Known counterparties",
    title: "Every party vetted before a trade.",
    body: "Company registration, beneficial ownership, export licences and sanctions screening are checked before a seller lists or a buyer bids.",
  },
  {
    tag: "Inspected cargo",
    title: "Metal checked by an independent inspector.",
    body: "Sampling, assay and weight are confirmed by an independent inspection company at loading, not taken on the seller's word.",
  },
  {
    tag: "Bank settlement",
    title: "Payment through banks, not intermediaries.",
    body: "Trades settle through letters of credit or documentary collection between the parties' banks. Lynzi never holds client funds.",
  },
];

export const CHAIN = [
  {
    step: "01 · Extract",
    title: "At the source",
    body: "Mine-site documentation and licences gathered before a single lot is offered.",
    img: IMAGES.aerialMine,
    alt: "Aerial view of a mine site with haul roads and settling ponds",
    position: "50% 50%",
  },
  {
    step: "02 · Refine",
    title: "Through the smelter",
    body: "Refined to Grade A cathode, then sampled and assayed by an independent inspector.",
    img: IMAGES.moltenCopper,
    alt: "Molten copper pouring into anode moulds at a smelter",
    position: "45% 60%",
  },
  {
    step: "03 · Ship",
    title: "To the vessel",
    body: "Loaded against a bill of lading and settled bank to bank on shipping documents.",
    img: IMAGES.portNight,
    alt: "Container port cranes lit amber across water at night",
    position: "30% 50%",
  },
];

export type Spec = { label: string; value: string };

export const COPPER = {
  sym: "Cu",
  num: 29,
  name: "Copper cathode",
  desc: "Electrolytic copper cathode from SX-EW and refinery producers, in full plates, strapped and marked by lot.",
  specs: [
    { label: "Grade", value: "Grade A · Cu ≥ 99.99%" },
    { label: "Standard", value: "BS EN 1978 Cu-CATH-1 or equivalent" },
    { label: "Packing", value: "Bundled, strapped, lot-marked" },
    { label: "Documents", value: "Certificate of analysis · origin · weight" },
  ] as Spec[],
  img: IMAGES.cathodeBundles,
  alt: "Rows of strapped copper cathode bundles at a refinery yard, ready for transport",
  caption: "Fig. 1 — Strapped Grade A cathode bundles awaiting dispatch",
};

export const THREE_T = [
  {
    sym: "Sn",
    num: 50,
    name: "Tin",
    desc: "Cassiterite concentrate, the primary ore of tin, used in solder across electronics.",
    grade: "Sn % by assay",
    img: IMAGES.cassiterite,
    alt: "Cassiterite tin ore specimen with dark crystals",
    caption: "Fig. 2 — Cassiterite",
  },
  {
    sym: "Ta",
    num: 73,
    name: "Tantalum",
    desc: "Coltan concentrate, the ore behind capacitors in nearly every electronic device.",
    grade: "Ta₂O₅ % by assay",
    img: IMAGES.coltan,
    alt: "Columbite-tantalite (coltan) mineral specimen",
    caption: "Fig. 3 — Columbite-tantalite",
  },
  {
    sym: "W",
    num: 74,
    name: "Tungsten",
    desc: "Wolframite concentrate for processors serving tooling, aerospace and electronics.",
    grade: "WO₃ % by assay",
    img: IMAGES.wolframite,
    alt: "Wolframite tungsten ore specimen with metallic lustre",
    caption: "Fig. 4 — Wolframite",
  },
];

export const STEPS = [
  { title: "Due diligence", body: "KYC and KYB on both sides: registration, ownership, licences and sanctions screening." },
  { title: "Provenance", body: "Mine-site documentation and chain-of-custody records, gathered before a lot is offered." },
  { title: "Contract", body: "Agreed price basis, Incoterms, assay and weight terms, and the inspection company, all in writing." },
  { title: "Inspection", body: "Independent sampling, assay and weighing at loading, with certificates shared with both parties." },
  { title: "Settlement", body: "Bank-to-bank via letter of credit or documentary collection against shipping documents." },
];

export const FRAMEWORKS = [
  { code: "OECD", title: "Due Diligence Guidance", body: "For responsible supply chains of minerals from conflict-affected and high-risk areas." },
  { code: "EU 2017/821", title: "Conflict Minerals Regulation", body: "Supply-chain due diligence for EU importers of tin, tantalum, tungsten and gold." },
  { code: "US §1502", title: "Dodd-Frank Act", body: "Disclosure for companies using 3T minerals sourced from the DRC and adjoining countries." },
  { code: "ICGLR", title: "Regional Certification Mechanism", body: "Certification of mineral exports within the Great Lakes region." },
];

export const ROLES = [
  { value: "buyer", short: "I'm buying", long: "Buyer — refiner, smelter, trader or manufacturer" },
  { value: "seller", short: "I'm selling", long: "Seller — producer, mine or exporter" },
  { value: "other", short: "Other", long: "Other — logistics, finance, inspection" },
] as const;

export const INTERESTS = [
  { value: "copper", label: "Copper cathode" },
  { value: "tin", label: "Tin" },
  { value: "tantalum", label: "Tantalum" },
  { value: "tungsten", label: "Tungsten" },
] as const;
