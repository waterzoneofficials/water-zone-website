export interface ServiceAreaItem {
  slug: string;
  name: string;
  zoneLabel: string;
  typicalTds: string;
  dispatchWindow: string;
  mapQuery: string;
}

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    slug: "saravanampatti",
    name: "Saravanampatti",
    zoneLabel: "North-East IT Corridor & Residential Hub",
    typicalTds: "480 – 750 PPM",
    dispatchWindow: "30–45 mins",
    mapQuery: "Saravanampatti, Coimbatore, Tamil Nadu",
  },
  {
    slug: "malumachampatti",
    name: "Malumachampatti",
    zoneLabel: "South Coimbatore Industrial & Villa Belt",
    typicalTds: "520 – 820 PPM",
    dispatchWindow: "45–60 mins",
    mapQuery: "Malumichampatti, Coimbatore, Tamil Nadu",
  },
  {
    slug: "sulur",
    name: "Sulur",
    zoneLabel: "East Coimbatore Industrial & Textile Corridor",
    typicalTds: "600 – 950 PPM",
    dispatchWindow: "45 mins",
    mapQuery: "Sulur, Coimbatore, Tamil Nadu",
  },
  {
    slug: "kalangal",
    name: "Kalangal",
    zoneLabel: "Agricultural & Suburban Residential Zone",
    typicalTds: "550 – 880 PPM",
    dispatchWindow: "45–60 mins",
    mapQuery: "Kalangal, Coimbatore, Tamil Nadu",
  },
  {
    slug: "nggo-colony",
    name: "NGGO Colony",
    zoneLabel: "North Coimbatore Residential Enclave",
    typicalTds: "420 – 680 PPM",
    dispatchWindow: "25–40 mins",
    mapQuery: "NGGO Colony, Coimbatore, Tamil Nadu",
  },
  {
    slug: "thudiyalur",
    name: "Thudiyalur",
    zoneLabel: "Mettupalayam Road Commercial & Housing Hub",
    typicalTds: "460 – 740 PPM",
    dispatchWindow: "25–40 mins",
    mapQuery: "Thudiyalur, Coimbatore, Tamil Nadu",
  },
  {
    slug: "goundampalayam",
    name: "Goundampalayam",
    zoneLabel: "Central-North Growing Residential & Industrial Hub",
    typicalTds: "490 – 760 PPM",
    dispatchWindow: "20–35 mins",
    mapQuery: "Goundampalayam, Coimbatore, Tamil Nadu",
  },
  {
    slug: "edayarpalayam",
    name: "Edayarpalayam",
    zoneLabel: "West-North Suburban Residential Neighborhood",
    typicalTds: "430 – 690 PPM",
    dispatchWindow: "25–35 mins",
    mapQuery: "Edayarpalayam, Coimbatore, Tamil Nadu",
  },
  {
    slug: "vadavalli",
    name: "Vadavalli",
    zoneLabel: "West Coimbatore Foothill Residential Zone",
    typicalTds: "380 – 640 PPM",
    dispatchWindow: "30–45 mins",
    mapQuery: "Vadavalli, Coimbatore, Tamil Nadu",
  },
  {
    slug: "ramanathapuram",
    name: "Ramanathapuram",
    zoneLabel: "Central Commercial & Heritage Neighborhood",
    typicalTds: "440 – 700 PPM",
    dispatchWindow: "20–30 mins",
    mapQuery: "Ramanathapuram, Coimbatore, Tamil Nadu",
  },
  {
    slug: "selvapuram",
    name: "Selvapuram",
    zoneLabel: "South-West Dense Urban Residential Hub",
    typicalTds: "470 – 730 PPM",
    dispatchWindow: "25–35 mins",
    mapQuery: "Selvapuram, Coimbatore, Tamil Nadu",
  },
  {
    slug: "perur",
    name: "Perur",
    zoneLabel: "West Heritage & Noyyal Basin Residential Belt",
    typicalTds: "500 – 810 PPM",
    dispatchWindow: "30–45 mins",
    mapQuery: "Perur, Coimbatore, Tamil Nadu",
  },
  {
    slug: "madukarai",
    name: "Madukarai",
    zoneLabel: "South Highway Industrial & Cement Belt",
    typicalTds: "580 – 920 PPM",
    dispatchWindow: "45–60 mins",
    mapQuery: "Madukkarai, Coimbatore, Tamil Nadu",
  },
  {
    slug: "kovaipudur",
    name: "Kovaipudur",
    zoneLabel: "South-West Eco-Township & Educational Hub",
    typicalTds: "410 – 670 PPM",
    dispatchWindow: "35–50 mins",
    mapQuery: "Kovaipudur, Coimbatore, Tamil Nadu",
  },
];

export function getServiceAreaBySlug(slug: string): ServiceAreaItem | undefined {
  const normalized = slug.toLowerCase();
  if (normalized === "kavundampalayam") {
    return SERVICE_AREAS.find((item) => item.slug === "goundampalayam");
  }
  return SERVICE_AREAS.find((item) => item.slug === normalized);
}
