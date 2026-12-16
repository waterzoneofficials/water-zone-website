export type CustomerStatus = "Active" | "Inactive" | "Filter Due" | "AMC Expired";

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  area: string;
  model: string;
  installDate: string;
  tdsBefore: number;
  tdsAfter: number;
  status: CustomerStatus;
}

export const INITIAL_FRANCHISE_CUSTOMERS: CustomerRecord[] = [
  {
    id: "WZ-FRN-201",
    name: "Raghavan Menon",
    phone: "+91 98422 33410",
    email: "raghavan.menon@gmail.com",
    area: "RS Puram, Coimbatore",
    model: "Aura Pro 9-Stage RO",
    installDate: "19 Jan 2024",
    tdsBefore: 610,
    tdsAfter: 10,
    status: "Active",
  },
  {
    id: "WZ-FRN-202",
    name: "Sangeetha Balaji",
    phone: "+91 97891 45210",
    email: "sangeetha.b@outlook.com",
    area: "Peelamedu, Coimbatore",
    model: "Vortex Touch Dispenser",
    installDate: "04 Mar 2024",
    tdsBefore: 540,
    tdsAfter: 11,
    status: "Active",
  },
  {
    id: "WZ-FRN-203",
    name: "Kovai Precision Foundry",
    phone: "+91 98940 61200",
    email: "stores@kovaifoundry.in",
    area: "Kurichi Industrial Estate",
    model: "HydroGenesis Master (Whole House)",
    installDate: "16 Nov 2023",
    tdsBefore: 920,
    tdsAfter: 14,
    status: "Filter Due",
  },
  {
    id: "WZ-FRN-204",
    name: "Nandini Venkatesh",
    phone: "+91 94431 72019",
    email: "nandini.v@gmail.com",
    area: "Race Course, Coimbatore",
    model: "AquaPure Compact RO",
    installDate: "12 Apr 2024",
    tdsBefore: 485,
    tdsAfter: 8,
    status: "Active",
  },
  {
    id: "WZ-FRN-205",
    name: "Green Leaf Bistro",
    phone: "+91 98432 88104",
    email: "ops@greenleafbistro.in",
    area: "Saibaba Colony, Coimbatore",
    model: "Barista Edition Specialty RO",
    installDate: "21 Sep 2023",
    tdsBefore: 530,
    tdsAfter: 42,
    status: "AMC Expired",
  },
];

export type FollowupPriority = "High" | "Medium" | "Routine";
export type FollowupStatus =
  | "Pending Call"
  | "Scheduled"
  | "In Progress"
  | "Completed";

export interface FollowupRecord {
  id: string;
  customer: string;
  phone?: string;
  type: string;
  date: string;
  area: string;
  priority: FollowupPriority;
  status: FollowupStatus;
  notes?: string;
}

export const INITIAL_FRANCHISE_FOLLOWUPS: FollowupRecord[] = [
  {
    id: "FF-01",
    customer: "Kovai Precision Foundry",
    phone: "+91 98940 61200",
    type: "Membrane Replacement Due",
    date: "Today, 3:30 PM",
    area: "Kurichi",
    priority: "High",
    status: "Pending Call",
    notes: "TDS risen to 44 ppm on commercial pre-treatment stage.",
  },
  {
    id: "FF-02",
    customer: "Green Leaf Bistro",
    phone: "+91 98432 88104",
    type: "AMC Annual Renewal",
    date: "Tomorrow, 11:00 AM",
    area: "Saibaba Colony",
    priority: "Medium",
    status: "Scheduled",
    notes: "Quote prepared for Barista Edition annual AMC package.",
  },
  {
    id: "FF-03",
    customer: "Raghavan Menon",
    phone: "+91 98422 33410",
    type: "6-Month TDS Checkup",
    date: "01 Dec 2024",
    area: "RS Puram",
    priority: "Routine",
    status: "Completed",
    notes: "Verified output at 10 ppm TDS and 8.1 pH.",
  },
  {
    id: "FF-04",
    customer: "Apex Tech Heights",
    phone: "+91 98429 66102",
    type: "Commercial RO 500 LPH Quote",
    date: "04 Dec 2024",
    area: "Peelamedu",
    priority: "High",
    status: "In Progress",
    notes: "Site plumbing layout review completed.",
  },
];

export type InstallationStatus =
  | "Out for Installation"
  | "Parts Dispatched"
  | "Scheduled"
  | "Completed";

export interface InstallationRecord {
  id: string;
  customer: string;
  address: string;
  system: string;
  engineer: string;
  timeSlot: string;
  status: InstallationStatus;
  step: number;
}

export const INITIAL_FRANCHISE_INSTALLATIONS: InstallationRecord[] = [
  {
    id: "FINS-501",
    customer: "Deepak Narayanan",
    address: "28, Diwan Bahadur Rd, RS Puram",
    system: "Aura Pro 9-Stage RO",
    engineer: "Suresh B. (Lead Tech)",
    timeSlot: "Today, 2:00 PM",
    status: "Out for Installation",
    step: 3,
  },
  {
    id: "FINS-502",
    customer: "Peelamedu Dental Care",
    address: "Avinashi Road, Peelamedu",
    system: "Arctic Stream Bottleless Cooler (2 Units)",
    engineer: "Arun Kumar",
    timeSlot: "Tomorrow, 10:30 AM",
    status: "Parts Dispatched",
    step: 2,
  },
  {
    id: "FINS-503",
    customer: "harishankar M.",
    address: "41, Bharathi Park Rd, Saibaba Colony",
    system: "HydroGenesis Master (Whole House)",
    engineer: "Unassigned",
    timeSlot: "05 Dec 2024, 4:00 PM",
    status: "Scheduled",
    step: 1,
  },
];

export interface InvoiceRecord {
  id: string;
  invoiceNo: string;
  customer: string;
  area: string;
  description: string;
  amount: string;
  date: string;
  dueDate: string;
  status: "Paid" | "Pending" | "Overdue";
}

export const INITIAL_FRANCHISE_INVOICES: InvoiceRecord[] = [
  {
    id: "FINV-101",
    invoiceNo: "FINV-2024-0411",
    customer: "Raghavan Menon",
    area: "RS Puram, Coimbatore",
    description: "Aura Pro 9-Stage RO + 1-Year AMC",
    amount: "₹18,500",
    date: "23 Nov 2024",
    dueDate: "30 Nov 2024",
    status: "Paid",
  },
  {
    id: "FINV-102",
    invoiceNo: "FINV-2024-0412",
    customer: "Kovai Precision Foundry",
    area: "Kurichi Industrial Estate",
    description: "Industrial RO 500 LPH Membrane Replacement",
    amount: "₹44,500",
    date: "25 Nov 2024",
    dueDate: "02 Dec 2024",
    status: "Pending",
  },
  {
    id: "FINV-103",
    invoiceNo: "FINV-2024-0408",
    customer: "Green Leaf Bistro",
    area: "Saibaba Colony, Coimbatore",
    description: "Barista Edition Commercial RO AMC Renewal",
    amount: "₹12,900",
    date: "14 Nov 2024",
    dueDate: "24 Nov 2024",
    status: "Overdue",
  },
  {
    id: "FINV-104",
    invoiceNo: "FINV-2024-0415",
    customer: "Peelamedu Dental Care",
    area: "Peelamedu, Coimbatore",
    description: "Arctic Stream Bottleless Coolers (2 Units)",
    amount: "₹36,000",
    date: "28 Nov 2024",
    dueDate: "05 Dec 2024",
    status: "Paid",
  },
];

export interface FranchiseImageItem {
  id: string;
  title: string;
  category: "Installations" | "Products" | "Spares" | "Certificates";
  location: string;
  date: string;
  imageUrl: string;
}

export const INITIAL_FRANCHISE_IMAGES: FranchiseImageItem[] = [
  {
    id: "FIMG-01",
    title: "Aura Pro Countertop Kitchen Installation",
    category: "Installations",
    location: "RS Puram, Coimbatore",
    date: "25 Nov 2024",
    imageUrl: "/hero.jpeg",
  },
  {
    id: "FIMG-02",
    title: "HydroGenesis Commercial Tankless Unit",
    category: "Products",
    location: "Kurichi Industrial Estate",
    date: "21 Nov 2024",
    imageUrl: "/water-purifier-plant.jpg",
  },
  {
    id: "FIMG-03",
    title: "0.0001 Micron OEM Membrane Pack",
    category: "Spares",
    location: "Franchise Stockroom",
    date: "18 Nov 2024",
    imageUrl: "/iiros-hybrid-imploder.jpg",
  },
  {
    id: "FIMG-04",
    title: "Water Zone Regional Franchise Certificate",
    category: "Certificates",
    location: "RS Puram Franchise Hub",
    date: "05 Jan 2024",
    imageUrl: "/water-zone.png",
  },
];

export type PurchaseOrderStatus = "Delivered" | "In Transit" | "Processing";

export interface PurchaseHistoryRecord {
  id: string;
  poNumber: string;
  productName: string;
  sku: string;
  category: string;
  quantity: number;
  unitLabel: string;
  purchaseDate: string;
  unitPrice: number;
  totalAmount: number;
  supplier: string;
  paymentRef: string;
  status: PurchaseOrderStatus;
  notes?: string;
}

export const INITIAL_PURCHASE_HISTORY: PurchaseHistoryRecord[] = [
  {
    id: "PUR-101",
    poNumber: "PO-ADM-2024-081",
    productName: "Water Zone Aura Pro 9-Stage RO System",
    sku: "WZ-AURA-9S",
    category: "Undercounter Purifiers",
    quantity: 10,
    unitLabel: "Units",
    purchaseDate: "04 Dec 2024",
    unitPrice: 12500,
    totalAmount: 125000,
    supplier: "Water Zone Admin Hub • Tatabad",
    paymentRef: "NEFT-HDFC-88412",
    status: "Delivered",
    notes: "Delivered with brass tee connectors and digital TDS meters.",
  },
  {
    id: "PUR-102",
    poNumber: "PO-ADM-2024-079",
    productName: "HydroGenesis Master Whole-House Vessel",
    sku: "WZ-HYD-2000",
    category: "Whole-House Systems",
    quantity: 3,
    unitLabel: "Units",
    purchaseDate: "29 Nov 2024",
    unitPrice: 38000,
    totalAmount: 114000,
    supplier: "Water Zone Admin Hub • Tatabad",
    paymentRef: "RTGS-SBI-44901",
    status: "Delivered",
    notes: "Includes CAT resin media bags and pressure relief manifold.",
  },
  {
    id: "PUR-103",
    poNumber: "PO-ADM-2024-075",
    productName: "0.0001 Micron RO Membrane OEM Box",
    sku: "WZ-MEM-800G",
    category: "OEM Spares & Filters",
    quantity: 25,
    unitLabel: "Packs",
    purchaseDate: "24 Nov 2024",
    unitPrice: 1450,
    totalAmount: 36250,
    supplier: "Water Zone Admin Central Warehouse",
    paymentRef: "UPI-CORP-90211",
    status: "Delivered",
    notes: "Batch-tested by Water Zone Coimbatore Lab.",
  },
  {
    id: "PUR-104",
    poNumber: "PO-ADM-2024-084",
    productName: "Arctic Stream Bottleless Commercial Cooler",
    sku: "WZ-ARC-120",
    category: "Commercial & Office",
    quantity: 4,
    unitLabel: "Units",
    purchaseDate: "06 Dec 2024",
    unitPrice: 24500,
    totalAmount: 98000,
    supplier: "Water Zone Admin Hub • Tatabad",
    paymentRef: "NEFT-HDFC-91204",
    status: "In Transit",
    notes: "Dispatched via Coimbatore regional logistics van.",
  },
  {
    id: "PUR-105",
    poNumber: "PO-ADM-2024-086",
    productName: "11W UV-C Quartz Sterilizer & Ballast Kit",
    sku: "WZ-UVC-11W",
    category: "OEM Spares & Filters",
    quantity: 18,
    unitLabel: "Kits",
    purchaseDate: "08 Dec 2024",
    unitPrice: 1850,
    totalAmount: 33300,
    supplier: "Water Zone Admin Central Warehouse",
    paymentRef: "Pending Settlement (Net 7)",
    status: "Processing",
    notes: "Scheduled for allocation from central stock.",
  },
  {
    id: "PUR-106",
    poNumber: "PO-ADM-2024-071",
    productName: "Vortex Touch Countertop Smart Dispenser",
    sku: "WZ-VTX-05",
    category: "Countertop Dispensers",
    quantity: 6,
    unitLabel: "Units",
    purchaseDate: "15 Nov 2024",
    unitPrice: 15200,
    totalAmount: 91200,
    supplier: "Water Zone Admin Hub • Tatabad",
    paymentRef: "NEFT-ICICI-73208",
    status: "Delivered",
    notes: "Includes borosilicate carafes and 1-year warranty cards.",
  },
];
