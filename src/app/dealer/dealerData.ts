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

export const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "WZ-CUS-101",
    name: "Dr. Arvind Senthil",
    phone: "+91 98421 11200",
    email: "arvind.senthil@gmail.com",
    area: "Tatabad, Coimbatore",
    model: "Aura Pro 9-Stage RO",
    installDate: "14 Jan 2024",
    tdsBefore: 640,
    tdsAfter: 8,
    status: "Active",
  },
  {
    id: "WZ-CUS-102",
    name: "Meenakshi Sundaram",
    phone: "+91 97890 22345",
    email: "meenakshi.s@outlook.com",
    area: "Saravanampatti, Coimbatore",
    model: "Vortex Touch Dispenser",
    installDate: "28 Feb 2024",
    tdsBefore: 580,
    tdsAfter: 12,
    status: "Active",
  },
  {
    id: "WZ-CUS-103",
    name: "Sri Lakshmi Textiles Ltd",
    phone: "+91 98941 77650",
    email: "purchase@srilakshmitextiles.in",
    area: "Sulur Industrial Area",
    model: "HydroGenesis Master (Whole House)",
    installDate: "10 Nov 2023",
    tdsBefore: 890,
    tdsAfter: 15,
    status: "Filter Due",
  },
  {
    id: "WZ-CUS-104",
    name: "Kavitha Rajendran",
    phone: "+91 94432 99811",
    email: "kavitha.r@gmail.com",
    area: "Vadavalli, Coimbatore",
    model: "AquaPure Compact RO",
    installDate: "05 Mar 2024",
    tdsBefore: 470,
    tdsAfter: 6,
    status: "Active",
  },
  {
    id: "WZ-CUS-105",
    name: "Cafe Artisan Roasters",
    phone: "+91 98430 44512",
    email: "orders@cafeartisan.in",
    area: "Ramanathapuram, Coimbatore",
    model: "Barista Edition Specialty RO",
    installDate: "18 Aug 2023",
    tdsBefore: 510,
    tdsAfter: 45,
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

export const FOLLOWUP_ITEMS: FollowupRecord[] = [
  {
    id: "F-01",
    customer: "Sri Lakshmi Textiles Ltd",
    phone: "+91 98941 77650",
    type: "Membrane Replacement Due",
    date: "Today, 3:00 PM",
    area: "Sulur",
    priority: "High",
    status: "Pending Call",
  },
  {
    id: "F-02",
    customer: "Cafe Artisan Roasters",
    phone: "+91 98430 44512",
    type: "AMC Annual Renewal",
    date: "Tomorrow, 11:30 AM",
    area: "Ramanathapuram",
    priority: "Medium",
    status: "Scheduled",
  },
  {
    id: "F-03",
    customer: "Dr. Arvind Senthil",
    phone: "+91 98421 11200",
    type: "6-Month TDS Checkup",
    date: "02 Dec 2024",
    area: "Tatabad",
    priority: "Routine",
    status: "Completed",
  },
  {
    id: "F-04",
    customer: "Vasanth Builders Site #4",
    phone: "+91 98422 55890",
    type: "Commercial RO 500 LPH Quote",
    date: "03 Dec 2024",
    area: "NGGO Colony",
    priority: "High",
    status: "In Progress",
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

export const INSTALLATION_QUEUE: InstallationRecord[] = [
  {
    id: "INS-901",
    customer: "Naveen Kumar",
    address: "74, West Power House Rd, Tatabad",
    system: "Aura Pro 9-Stage RO",
    engineer: "Murugan K. (Sr. Specialist)",
    timeSlot: "Today, 2:30 PM",
    status: "Out for Installation",
    step: 3,
  },
  {
    id: "INS-902",
    customer: "Kovai Tech Academy",
    address: "SF-210, IT Corridor, Saravanampatti",
    system: "Arctic Stream Bottleless Cooler (2 Units)",
    engineer: "Karthik S.",
    timeSlot: "Tomorrow, 10:00 AM",
    status: "Parts Dispatched",
    step: 2,
  },
  {
    id: "INS-903",
    customer: "Praveen V.",
    address: "Plot 18, Perur Main Road",
    system: "Water Softener & Conditioning Unit",
    engineer: "Unassigned",
    timeSlot: "04 Dec 2024, 4:00 PM",
    status: "Scheduled",
    step: 1,
  },
];

export const MOST_SELLING_PRODUCTS = [
  {
    id: "2441310",
    name: "Aura Pro 9-Stage RO",
    category: "Residential RO",
    sales: "128 Sales",
    image: "/purifier.png",
  },
  {
    id: "1241318",
    name: "HydroGenesis Master",
    category: "Whole House Softener",
    sales: "401 Sales",
    image: "/purifier.png",
  },
  {
    id: "1942104",
    name: "Nano Water Conditioner",
    category: "Commercial Scale",
    sales: "1K+ Sales",
    image: "/purifier.png",
  },
];

export const RECENT_ORDERS_TABLE = [
  {
    product: "Aura Pro 9-Stage RO",
    customer: "Naveen Kumar",
    orderId: "WZ-ORD-9410",
    date: "29 Nov 2024",
    status: "Dispatched",
    statusColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    product: "Arctic Stream Cooler",
    customer: "Kovai Tech Academy",
    orderId: "WZ-ORD-9411",
    date: "29 Nov 2024",
    status: "In Transit",
    statusColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    product: "Water Softener Unit",
    customer: "Praveen V.",
    orderId: "WZ-ORD-9412",
    date: "28 Nov 2024",
    status: "Scheduled",
    statusColor: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    product: "UV Ballast 11W Lamp",
    customer: "Dr. Arvind Senthil",
    orderId: "WZ-ORD-9408",
    date: "27 Nov 2024",
    status: "Completed",
    statusColor: "bg-purple-50 text-purple-700 border-purple-200",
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

export const INVOICES_DATA: InvoiceRecord[] = [
  {
    id: "INV-101",
    invoiceNo: "INV-2024-0891",
    customer: "Dr. Arvind Senthil",
    area: "Tatabad, Coimbatore",
    description: "Aura Pro 9-Stage RO + 1-Year AMC",
    amount: "₹18,500",
    date: "24 Nov 2024",
    dueDate: "01 Dec 2024",
    status: "Paid",
  },
  {
    id: "INV-102",
    invoiceNo: "INV-2024-0892",
    customer: "Sri Lakshmi Textiles Ltd",
    area: "Sulur Industrial Area",
    description: "Industrial RO 500 LPH Membrane Replacement",
    amount: "₹42,000",
    date: "26 Nov 2024",
    dueDate: "03 Dec 2024",
    status: "Pending",
  },
  {
    id: "INV-103",
    invoiceNo: "INV-2024-0888",
    customer: "Cafe Artisan Roasters",
    area: "Ramanathapuram, Coimbatore",
    description: "Specialty Commercial RO Annual Service Contract",
    amount: "₹12,400",
    date: "15 Nov 2024",
    dueDate: "25 Nov 2024",
    status: "Overdue",
  },
  {
    id: "INV-104",
    invoiceNo: "INV-2024-0894",
    customer: "Kovai Tech Academy",
    area: "Saravanampatti, Coimbatore",
    description: "Arctic Stream Bottleless Coolers (2 Units)",
    amount: "₹34,800",
    date: "28 Nov 2024",
    dueDate: "05 Dec 2024",
    status: "Paid",
  },
  {
    id: "INV-105",
    invoiceNo: "INV-2024-0895",
    customer: "Kavitha Rajendran",
    area: "Vadavalli, Coimbatore",
    description: "AquaPure Compact RO Semi-Annual Filter Set",
    amount: "₹4,200",
    date: "29 Nov 2024",
    dueDate: "06 Dec 2024",
    status: "Pending",
  },
];

export interface DealerImageItem {
  id: string;
  title: string;
  category: "Installations" | "Products" | "Spares" | "Certificates";
  location: string;
  date: string;
  imageUrl: string;
}

export const DEALER_IMAGES_DATA: DealerImageItem[] = [
  {
    id: "IMG-01",
    title: "Aura Pro 9-Stage Kitchen Counter Setup",
    category: "Installations",
    location: "Tatabad, Coimbatore",
    date: "26 Nov 2024",
    imageUrl: "/purifier.png",
  },
  {
    id: "IMG-02",
    title: "HydroGenesis Master Whole House Softener",
    category: "Installations",
    location: "Sulur Industrial Complex",
    date: "24 Nov 2024",
    imageUrl: "/purifier.png",
  },
  {
    id: "IMG-03",
    title: "Arctic Stream Dual-Spout Water Cooler",
    category: "Products",
    location: "Saravanampatti IT Park",
    date: "22 Nov 2024",
    imageUrl: "/purifier.png",
  },
  {
    id: "IMG-04",
    title: "11W High-Output UV Quartz Chamber & Ballast",
    category: "Spares",
    location: "Central Parts Store",
    date: "18 Nov 2024",
    imageUrl: "/purifier.png",
  },
  {
    id: "IMG-05",
    title: "0.001 Micron Nano Membrane Filter Cartridges",
    category: "Spares",
    location: "Central Warehouse Hub",
    date: "15 Nov 2024",
    imageUrl: "/purifier.png",
  },
  {
    id: "IMG-06",
    title: "Authorized Franchise Distribution License",
    category: "Certificates",
    location: "Coimbatore Hub Office",
    date: "01 Jan 2024",
    imageUrl: "/water-zone.png",
  },
];
