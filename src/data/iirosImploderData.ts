export interface ImploderSpecItem {
  label: string;
  value: string;
}

export interface ImploderProduct {
  id: "hybrid-water-imploder" | "super-hybrid-water-imploder";
  badge: string;
  segment: string;
  name: string;
  tagline: string;
  description: string;
  capacityLabel: string;
  tdsLabel: string;
  image: string;
  alt: string;
  specs: ImploderSpecItem[];
  features: string[];
  benefits: string[];
  applications: string[];
}

export interface ImploderComparisonRow {
  parameter: string;
  hybrid: string;
  superHybrid: string;
}

export interface ImploderApplicationCard {
  id: string;
  sector: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const IIROS_HERO = {
  eyebrow: "IIROS Water Imploder • Make in India Since 2011",
  title: "Non-Contact Hard Water Conditioning Without Salt or Waste",
  subtitle:
    "Powered by Multi-Core Nanotechnology, Rare Earth Magnets, and Dual Copper Inductor Variable Frequency Oscillation to neutralize scale and condition water up to 7,000 PPM — with 0% water wastage.",
  primaryImage: "/iiros-hybrid-imploder.jpg",
  secondaryImage: "/iiros-super-hybrid-imploder.jpg",
  highlights: [
    { value: "0%", label: "Water Wastage" },
    { value: "Up to 7,000 PPM", label: "Hardness Tolerance" },
    { value: "Up to 30 Yrs", label: "Design Lifespan" },
    { value: "10 Years", label: "Manufacturer Warranty" },
  ],
};

export const IIROS_ZERO_FEATURES = [
  {
    icon: "water_drop",
    title: "Zero Water Wastage",
    desc: "Unlike traditional resin softeners that flush brine, 100% of incoming water is usable.",
  },
  {
    icon: "science_off",
    title: "Zero Chemicals & Salt",
    desc: "Eco-friendly physical conditioning with no salt bags, resin regeneration, or soil pollution.",
  },
  {
    icon: "filter_alt_off",
    title: "Zero Filters or Media",
    desc: "Non-contact external pipeline coils eliminate cartridge clogging and periodic media swaps.",
  },
  {
    icon: "handyman",
    title: "Zero Maintenance",
    desc: "Proprietary microcontroller-based variable oscillation runs continuously with zero recurring labor.",
  },
  {
    icon: "plumbing",
    title: "Non-Invasive Retrofit",
    desc: "Mounts onto existing domestic, farm, or industrial pipelines without cutting plumbing.",
  },
  {
    icon: "eco",
    title: "Retains Essential Minerals",
    desc: "Modifies hardness crystallization behavior while keeping natural calcium and magnesium beneficial.",
  },
];

export const IIROS_PRODUCTS: ImploderProduct[] = [
  {
    id: "hybrid-water-imploder",
    badge: "Domestic & Small Commercial",
    segment: "Up to 2,000 LPH • Up to 2,000 PPM",
    name: "IIROS Hybrid Water Imploder",
    tagline:
      "Non-contact domestic water conditioner engineered for individual homes, villas, apartments, and small farms.",
    description:
      "Designed for residential main water lines and light utility circuits, the IIROS Hybrid Water Imploder uses a dual-inductor copper pulsing unit and microcontroller-driven variable frequency oscillator with rare earth magnets to eliminate limescale buildup without salt or water loss.",
    capacityLabel: "Up to 2,000 Liters",
    tdsLabel: "Up to 2,000 PPM",
    image: "/iiros-hybrid-imploder.jpg",
    alt: "IIROS Hybrid Water Imploder non-contact domestic pipe conditioning unit",
    specs: [
      { label: "System Type", value: "Non-Contact-Type (Non-Invasive)" },
      {
        label: "Working Mechanism",
        value: "Variable Frequency Oscillator / Electromagnetic / Rare Earth Magnets",
      },
      { label: "Flow Capacity", value: "Up to 2,000 Liters" },
      { label: "Hardness / TDS Tolerance", value: "Up to 2,000 PPM" },
      { label: "Supply Voltage", value: "Single Phase – 220–230V AC, 50Hz" },
      { label: "Power Consumption", value: "Approx. 40W @ 230V AC" },
      { label: "Output Pulsing Unit", value: "Dual Inductor Type" },
      { label: "Material of Construction (MOC)", value: "Copper" },
      {
        label: "Oscillating Type",
        value: "Proprietary Microcontroller-Based Variable System",
      },
      { label: "Warranty & Lifespan", value: "10-Year Warranty • Up to 30 Years Life" },
    ],
    features: [
      "Non-invasive wrap-around installation with zero pipe cutting",
      "0% water wastage and zero chemical or salt brine discharge",
      "Dual-inductor copper coils with variable frequency oscillation",
      "Zero replacement filters, zero cartridges, zero recurring maintenance",
    ],
    benefits: [
      "Prevents limescale deposits in home plumbing, geysers, washing machines, and taps",
      "Improves soap lather and reduces hard-water hair fall and dry skin irritation",
      "Protects household RO membranes and appliances from premature mineral fouling",
    ],
    applications: [
      "Individual Homes & Villas",
      "Apartments & Overhead Tanks",
      "Small Agriculture & Poultry",
      "Small Boilers & Cooling Towers",
    ],
  },
  {
    id: "super-hybrid-water-imploder",
    badge: "Commercial, Agri & Industrial",
    segment: "Up to 5,000 LPH • Up to 7,000 PPM",
    name: "IIROS Super Hybrid Water Imploder",
    tagline:
      "Heavy-duty multi-core water imploder for large apartments, agriculture irrigation, poultry, and industrial plants.",
    description:
      "Built for demanding high-hardness water up to 7,000 PPM and capacities up to 5,000 Liters, the IIROS Super Hybrid Water Imploder delivers high-output multi-core electromagnetic conditioning for commercial complexes, agricultural drip networks, boilers, heat exchangers, and cooling towers.",
    capacityLabel: "Up to 5,000 Liters",
    tdsLabel: "Up to 7,000 PPM",
    image: "/iiros-super-hybrid-imploder.jpg",
    alt: "IIROS Super Hybrid Water Imploder heavy-duty commercial and industrial pipeline conditioner",
    specs: [
      { label: "System Type", value: "Non-Contact-Type (Non-Invasive)" },
      {
        label: "Working Mechanism",
        value: "Multi-Core Nanotechnology / Imploder / Electromagnetic / Rare Earth Magnets",
      },
      { label: "Flow Capacity", value: "Up to 5,000 Liters" },
      { label: "Hardness / TDS Tolerance", value: "Up to 7,000 PPM" },
      {
        label: "Supply Voltage",
        value: "Three Phase – 440V AC, 50Hz (Industrial Variants)",
      },
      {
        label: "Power Profile",
        value: "Low-Power Commercial Variable Oscillator Architecture",
      },
      { label: "Output Pulsing Unit", value: "Dual Inductor Type" },
      { label: "Material of Construction (MOC)", value: "Copper" },
      {
        label: "Oscillating Type",
        value: "Proprietary Microcontroller-Based Variable System",
      },
      { label: "Warranty & Lifespan", value: "10-Year Warranty • Up to 30 Years Life" },
    ],
    features: [
      "Engineered for severe hard water up to 7,000 PPM TDS",
      "High-volume throughput up to 5,000 Liters with zero pressure drop",
      "Zero chemical descaling, zero brine pollution, zero manual servicing",
      "Rugged copper dual-inductor construction for 24/7 commercial & farm duty",
    ],
    benefits: [
      "Prevents hard-water clogging in agricultural drip lines, sprinklers, and pivots",
      "Protects boiler fire tubes, heat exchangers, chillers, and cooling towers from scale",
      "Reduces energy loss, maintenance downtime, and up to 15%+ farm water consumption",
    ],
    applications: [
      "Commercial Complexes & Multi-Story Apartments",
      "Agriculture & Drip Irrigation",
      "Poultry Farms & Livestock",
      "Industrial Boilers, Cooling Towers & Construction",
    ],
  },
];

export const IIROS_COMPARISON_ROWS: ImploderComparisonRow[] = [
  {
    parameter: "Primary Application",
    hybrid: "Individual Homes, Villas & Small Apartments",
    superHybrid:
      "Commercial Buildings, Large Agriculture, Poultry, Cooling Towers & Boilers",
  },
  {
    parameter: "Water Flow Capacity",
    hybrid: "Up to 2,000 Liters",
    superHybrid: "Up to 5,000 Liters",
  },
  {
    parameter: "Hardness / TDS Tolerance",
    hybrid: "Up to 2,000 PPM",
    superHybrid: "Up to 7,000 PPM",
  },
  {
    parameter: "System Type",
    hybrid: "Non-Contact-Type (Non-Invasive)",
    superHybrid: "Non-Contact-Type (Non-Invasive)",
  },
  {
    parameter: "Core Technology",
    hybrid: "Variable Frequency Oscillator / Electromagnetic / Rare Earth Magnets",
    superHybrid: "Multi-Core Nanotechnology / Imploder / Electromagnetic / Rare Earth Magnets",
  },
  {
    parameter: "Supply Voltage",
    hybrid: "Single Phase – 220–230V AC, 50Hz",
    superHybrid: "Three Phase – 440V AC, 50Hz (Industrial Variants)",
  },
  {
    parameter: "Power Consumption",
    hybrid: "Approx. 40W @ 230V AC",
    superHybrid: "Low-Power Commercial Variable Layout",
  },
  {
    parameter: "Output Unit & MOC",
    hybrid: "Dual Inductor Type • Copper MOC",
    superHybrid: "Dual Inductor Type • Copper MOC",
  },
  {
    parameter: "Oscillating System",
    hybrid: "Proprietary Microcontroller-Based Variable System",
    superHybrid: "Proprietary Microcontroller-Based Variable System",
  },
  {
    parameter: "Wastage, Salt & Maintenance",
    hybrid: "0% Water Wastage • Zero Salt • Zero Maintenance",
    superHybrid: "0% Water Wastage • Zero Salt • Zero Maintenance",
  },
];

export const IIROS_APPLICATIONS: ImploderApplicationCard[] = [
  {
    id: "residential",
    sector: "Residential",
    title: "Homes, Villas & Apartments",
    summary:
      "Eliminates hard-water scaling on taps, showers, geysers, and appliances while keeping skin and hair softer.",
    highlights: [
      "Prevents scale in home pipelines & water heaters",
      "Better soap lather & reduced hair fall / skin dryness",
    ],
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=900&auto=format&fit=crop",
    alt: "Modern residential bathroom and clean domestic water fixtures",
  },
  {
    id: "agriculture",
    sector: "Agriculture",
    title: "Farming & Drip Irrigation",
    summary:
      "Keeps drip emitters clear, softens compacted soil layers, accelerates germination, and lowers water and fertilizer demand.",
    highlights: [
      "Clears hard-water scale on drip lines & sprinklers",
      "Improves crop yield & lowers water use by up to 15%+",
    ],
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=900&auto=format&fit=crop",
    alt: "Green agricultural farmland irrigated cleanly with conditioned water",
  },
  {
    id: "poultry-construction",
    sector: "Poultry & Construction",
    title: "Poultry Farms & Civil Works",
    summary:
      "Improves livestock hydration and bird weight gain in poultry farms while strengthening concrete bonding in construction.",
    highlights: [
      "Higher broiler weight gain & lower mortality in poultry",
      "Stronger concrete compressive strength & steel protection",
    ],
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=900&auto=format&fit=crop",
    alt: "Civil construction site utilizing conditioned hard water for strong concrete",
  },
  {
    id: "industrial",
    sector: "Industrial",
    title: "Boilers, Chillers & Cooling Towers",
    summary:
      "Prevents stubborn limescale buildup on fire tubes, heat exchangers, valves, and industrial cooling pipelines.",
    highlights: [
      "Sustains thermal heat transfer & energy efficiency",
      "Zero chemical descaling shutdowns on heavy utility lines",
    ],
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=900&auto=format&fit=crop",
    alt: "Industrial piping and water conditioning utility equipment",
  },
];

export const IIROS_ABOUT_PROFILE = {
  heritageYear: "2011",
  location:
    "#12, Thirumugam Nilayam, West Power House Road, Near Sathya Narayana Hall, Tatabad, Coimbatore – 641012, Tamil Nadu, India",
  phone: "+91 98430 17435",
  carePhone: "+91 78678 91999",
  email: "info@iiroswaterimploder.com",
  history:
    "Headquartered in Coimbatore, Tamil Nadu—known as the Manchester of South India—IIROS began researching and engineering eco-friendly hard-water treatment solutions in 2011. Recognizing that conventional resin-based softeners discharge polluting salt brine and waste large volumes of water, IIROS developed a Make in India non-contact Water Imploder lineup for homes, farms, poultry, construction, and industry.",
  vision:
    "To make farmers economically stronger and more productive through healthier cultivation, higher crop yields, richer soil fertility, and stronger poultry performance, while minimizing hard-water damage across residential, commercial, boiler, and cooling tower systems.",
  mission:
    "To protect Mother Earth with eco-friendly physical water conditioning that prevents water and soil pollution—solving stubborn hard-water scaling without chemicals, salt brine, water wastage, or recurring maintenance overheads.",
  technologyNotes: [
    "Non-contact electromagnetic & imploder conditioning built around dual copper inductors and rare earth magnets.",
    "Microcontroller-based variable frequency oscillator alters mineral crystallization so hardness passes harmlessly without adhering to pipes or equipment.",
    "Up to 30-year operational lifespan backed by a 10-year manufacturer warranty and zero consumable filter costs.",
  ],
  achievements: [
    { metric: "Since 2011", label: "Coimbatore R&D & Engineering" },
    { metric: "Make in India", label: "Indigenous Multi-Core Nano Tech" },
    { metric: "0% Waste", label: "Salt-Free & Chemical-Free Design" },
    { metric: "10 Years", label: "Warranty • Up to 30 Yrs Life" },
  ],
};
