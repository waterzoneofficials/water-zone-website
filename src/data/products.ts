export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  category: "undercounter" | "countertop" | "whole-house" | "commercial";
  badgeLeft: string;
  badgeRight: string;
  image: string;
  imageOverlayIcon: string;
  imageOverlayText: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  specs: ProductSpec[];
  price: string;
  monthly: string;
  perkIcon: string;
  perkText: string;
  enquiryName: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "aura-pro",
    category: "undercounter",
    badgeLeft: "Best Seller",
    badgeRight: "Zero Waste 1:1",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAg3_jjg9JeFF5Z3FRXYIbfBpq_sbHdFIREpu39NtWlNRavfQAOtrok-1tftsTzuS2N7ReLjSCdFsWHNTd25SzyTffhOjPh4nb13IRLutWeuElm7yZ53V65UJyCSWSzrbKEC28J5zVpxioMSoLxWk0prczgl9-NkvuoxE-84w0LGcscSMo_M8raZDU7MuEqnm2B1QFR2GkVwaLKB4ZCj3nN4FihauJ4rNUh_ILuby4",
    imageOverlayIcon: "wifi",
    imageOverlayText: "Smart Live App Sync",
    icon: "water_drop",
    title: "Water Zone Aura Pro",
    subtitle: "9-Stage RO",
    description:
      "Under-sink architectural purifier featuring integrated mineral balancing, tankless instantaneous delivery, and digital brushed-nickel faucet.",
    specs: [
      { label: "Flow Rate", value: "800 GPD" },
      { label: "Profile", value: "Tankless Slim" },
      { label: "Alkalinity", value: "8.2 pH Balance" },
    ],
    price: "$1,299",
    monthly: "or $45/mo",
    perkIcon: "verified",
    perkText: "Free Pro Install",
    enquiryName: "Water Zone Aura Pro",
  },
  {
    id: "vortex-touch",
    category: "countertop",
    badgeLeft: "Smart Connected",
    badgeRight: "UV-C Constant Steril",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDJFNddoaSCmayO4NqM4dis4haG5qzU1ljrUjBfsu-qOxAR8neDc6b0PiikCheJNis4DvMV_IfcgHcmGRlVAooeF6FxtVnrSK-8dJfyFu7ao01sywChrQYBd6_AKD8LbrnhFKM6zLTv-GjRcEcJ-w9jGYZ1CTZHe3CsjMJXuW8HP9LsmsAuJNwDQplxT0tQ0uP9V7ArhfSgk5vlCP8-Q3LOVY37_NAtt3HutMTOKlE",
    imageOverlayIcon: "thermostat",
    imageOverlayText: "3s Flash Heat",
    icon: "thermostat",
    title: "Vortex Touch Dispenser",
    subtitle: "Countertop",
    description:
      "Zero-plumbing instant hot, chilled, and ambient hydration hub with mercury-free UV-C self-sterilization reactor.",
    specs: [
      { label: "Modes", value: "4 Preset Temps" },
      { label: "Sanitation", value: "275nm UV-C" },
      { label: "Reservoir", value: "5L Borosilicate" },
    ],
    price: "$899",
    monthly: "or $32/mo",
    perkIcon: "bolt",
    perkText: "Plug & Play",
    enquiryName: "Water Zone Vortex Touch",
  },
  {
    id: "hydrogenesis-master",
    category: "whole-house",
    badgeLeft: "Flagship Whole-Estate",
    badgeRight: "Zero Salt Scale Guard",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBJU0QgapwawZ25sr2fRg-hcUzR0zN7NMs_ZXcUvr7Vq6VbZglMdcl9yx7kg1bAzgZqOnnNj7s3-gPT-XewjNFBTX_KkSbHaJhf_72K6Z7U_h3TsWG5oQVx7DkAAv-CPLpUoFW56iKQMr9K6FAzG4bUpmbDO59XQ6i-23pXH3bbtpXsWF-8L9QFsq-SO6C6NYicM1TPkRCrMmZMGHkk9w9TVijXbl_SATQepOUa_O4",
    imageOverlayIcon: "house",
    imageOverlayText: "Full Dwelling Protection",
    icon: "villa",
    title: "HydroGenesis Master",
    subtitle: "Estate Grade",
    description:
      "Complete residential perimeter 3-stage whole-home purification matrix paired with catalytic template-assisted crystallization water softener.",
    specs: [
      { label: "Capacity", value: "1,500,000 Gal" },
      { label: "Peak Flow", value: "18 GPM" },
      { label: "Longevity", value: "10-Year Media" },
    ],
    price: "$2,499",
    monthly: "or $89/mo",
    perkIcon: "shield",
    perkText: "Certified Tech Install",
    enquiryName: "HydroGenesis Master",
  },
  {
    id: "aquapure-compact",
    category: "undercounter",
    badgeLeft: "Apartment Ideal",
    badgeRight: "Zero Tank Space",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBXEBZHZmbo6iDtwa1a1qziqXVLKyOBRv4cN0Iu_qLmajQ9IXoHDoQFZHWEc6NtVEYUy1ZOpq7M66wmkYr-K5gvxk3GzibVp_ePVtXK328hElyyGoPKvM1lFFR0g2TTR3zls-XtZ_oX1d6U3zzLQU_EGjZraAWsychD5G3Sz_bcmyWwASfXLl4ZZtyQ9YlFjizHgFa_93Gjv9Utg_LfCNvnKCn07FZylTE2TSmFhg",
    imageOverlayIcon: "straighten",
    imageOverlayText: "5.3-inch Slim Profile",
    icon: "apartment",
    title: "AquaPure Compact",
    subtitle: "Under-Sink RO",
    description:
      "Engineered for urban condominiums and bespoke apartments. High-velocity 5-stage filtration with quick-twist 3-second cartridge replacement.",
    specs: [
      { label: "Flow Rate", value: "600 GPD" },
      { label: "Footprint", value: "70% Smaller" },
      { label: "Recovery", value: "1.5:1 Eco-Drain" },
    ],
    price: "$649",
    monthly: "or $22/mo",
    perkIcon: "local_shipping",
    perkText: "Free 48-Hour Ship",
    enquiryName: "AquaPure Compact",
  },
  {
    id: "barista-edition",
    category: "commercial",
    badgeLeft: "SCA Specialty Standard",
    badgeRight: "Custom Mineral Dial",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDpyQOKauEtqa9yqzUO92GMM_QtoVhJM8oH-V5OLKlCuMB6Dg9j2cL1LaQCs_BCdbmmsJiaFnPWAXqwNzTz5hY60aySY-7tHBFNiMZnbXpJm2PfE4LVacHla9EuQlqZ7xfh__0mnSP1PnmosBP0ywFhyReqRzr6GGZ0drmxRYXadDxOJtoqdSktE5hPpl2l4hOXYuiIMKf9Y39VEA7T0LSyK96sGEbh--20_Pmr49I",
    imageOverlayIcon: "tune",
    imageOverlayText: "Dial-In Magnesium/Calcium",
    icon: "local_cafe",
    title: "Barista Edition RO",
    subtitle: "Specialty Brewing",
    description:
      "Precision remineralizing RO engineered specifically for high-end espresso machines, pourover labs, and culinary flavor extraction.",
    specs: [
      { label: "Extraction", value: "SCA Target TDS" },
      { label: "Anti-Scale", value: "Boiler Armor" },
      { label: "Blending", value: "Dual Mineral Gate" },
    ],
    price: "$1,450",
    monthly: "or $52/mo",
    perkIcon: "coffee",
    perkText: "Sensory Calibrated",
    enquiryName: "Water Zone Barista Edition",
  },
  {
    id: "arctic-stream",
    category: "commercial",
    badgeLeft: "Commercial Grade",
    badgeRight: "Zero Plastic Jugs",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD3E36j5qEbLhpqfl2KynT6UGE-HNHvICZmCiaXGc3yHAZqIEmP74W71rVJEhCv8JoR1wiqwAoza8kCtcc7EUKVYEXkeKmjln7O60fVEGolQVISWuAAf5eYoccLd2iHsUisVg0tT7yQPvYtUuaYRUckaWb1MOoKz9dDEGgFxR3sgKxnCAF3Q_2uFR7-PJWWtGOJDykVh56x7tDPx_po-Bbo9dP9kAPHbdKXGUianQQ",
    imageOverlayIcon: "sensors",
    imageOverlayText: "Touchless Sensor Dispense",
    icon: "corporate_fare",
    title: "Arctic Stream Tower",
    subtitle: "Bottleless Cooler",
    description:
      "High-capacity touchless commercial hydration station designed for architectural offices, wellness studios, and medical practices.",
    specs: [
      { label: "Cooling", value: "IceCore Active" },
      { label: "Sanitation", value: "Continuous O3" },
      { label: "Throughput", value: "120 Users/Day" },
    ],
    price: "$1,150",
    monthly: "or $39/mo",
    perkIcon: "corporate_fare",
    perkText: "Commercial B2B Lease",
    enquiryName: "Arctic Stream Bottleless Cooler",
  },
];
