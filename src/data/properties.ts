export interface Property {
  id: string;
  title: string;
  tagline: string;
  price: number;
  formattedPrice: string;
  purpose: "buy" | "rent" | "commercial" | "plot";
  propertyType: "Apartment" | "Duplex" | "Penthouse" | "Villa" | "Commercial" | "Plot";
  location: {
    area: string;
    city: string;
    address: string;
    coordinates?: { lat: number; lng: number };
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    areaSqFt: number;
    parkingSpaces: number;
    floorLevel?: string;
    completionYear: number;
  };
  amenities: string[];
  images: string[];
  featured: boolean;
  verified: boolean;
  isNew: boolean;
  agent: {
    name: string;
    phone: string;
    whatsapp: string;
    email: string;
    avatar: string;
    title: string;
  };
  description: string;
}

export const SAMPLE_PROPERTIES: Property[] = [
  {
    id: "nd-001",
    title: "The Grand Horizon Penthouse",
    tagline: "Ultra-Luxury 360-Degree Panoramic View Residence",
    price: 45000000,
    formattedPrice: "৳4.50 Crore",
    purpose: "buy",
    propertyType: "Penthouse",
    location: {
      area: "Gulshan 2",
      city: "Dhaka",
      address: "Road 71, Block NW, Gulshan 2, Dhaka",
    },
    features: {
      bedrooms: 4,
      bathrooms: 5,
      areaSqFt: 4800,
      parkingSpaces: 3,
      floorLevel: "18th & 19th Floor (Duplex Penthouse)",
      completionYear: 2025,
    },
    amenities: [
      "Private Rooftop Pool",
      "Private Elevator Access",
      "24/7 Smart Security & Concierge",
      "Gym & Spa Suite",
      "100% Full Power Backup Generator",
      "Central VRF Air Conditioning",
      "Double Height Living Lounge",
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    verified: true,
    isNew: true,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      title: "Senior Luxury Real Estate Consultant",
    },
    description:
      "The Grand Horizon Penthouse sets a new standard for high-end urban living in Gulshan 2. Featuring 4,800 sq.ft. of meticulously crafted architectural elegance, floor-to-ceiling soundproof glass facades, private rooftop terrace with dip pool, and custom imported Italian marble finishes.",
  },
  {
    id: "nd-002",
    title: "Emerald Waters Park Residence",
    tagline: "Serene Park View Modern Family Apartment",
    price: 26500000,
    formattedPrice: "৳2.65 Crore",
    purpose: "buy",
    propertyType: "Apartment",
    location: {
      area: "Banani",
      city: "Dhaka",
      address: "Block E, Lake Drive, Banani, Dhaka",
    },
    features: {
      bedrooms: 3,
      bathrooms: 4,
      areaSqFt: 2950,
      parkingSpaces: 2,
      floorLevel: "9th Floor",
      completionYear: 2024,
    },
    amenities: [
      "Lakeview Balconies",
      "Fitted Gourmet Kitchen",
      "Rooftop Community Garden",
      "Fitness Center",
      "Intercom & CCTV Surveillance",
      "Driver Waiting Lounge",
    ],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    verified: true,
    isNew: false,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      title: "Residential Property Specialist",
    },
    description:
      "Situated directly overlooking the Banani Lake, Emerald Waters offers tranquility alongside immediate access to top international schools, dining hubs, and corporate offices. Bright open layout with cross-ventilation and master suite walk-in closet.",
  },
  {
    id: "nd-003",
    title: "Skyline Heights Luxury Rental Unit",
    tagline: "Fully Furnished Executive Suite in Diplomatic Zone",
    price: 180000,
    formattedPrice: "৳1.80 Lakh / Mo",
    purpose: "rent",
    propertyType: "Apartment",
    location: {
      area: "Baridhara Diplomatic Zone",
      city: "Dhaka",
      address: "Road 5, Baridhara, Dhaka",
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      areaSqFt: 2400,
      parkingSpaces: 2,
      floorLevel: "6th Floor",
      completionYear: 2023,
    },
    amenities: [
      "Fully Furnished Designer Furniture",
      "High Speed Optical Fiber Internet",
      "Housekeeping & Maintenance On-call",
      "Diplomatic Security Perimeter",
      "Rooftop BBQ Lounge",
    ],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    verified: true,
    isNew: true,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      title: "Senior Luxury Real Estate Consultant",
    },
    description:
      "Immaculately decorated 3-bedroom residence designed specifically for diplomats, expatriates, and corporate executives. Includes high-end Bosch kitchen appliances, king-sized organic plush mattresses, and smart home automation.",
  },
  {
    id: "nd-004",
    title: "Purbachal Smart Green City Plot",
    tagline: "Prime South-Facing Residential Land Plot",
    price: 32000000,
    formattedPrice: "৳3.20 Crore",
    purpose: "plot",
    propertyType: "Plot",
    location: {
      area: "Purbachal New Town",
      city: "Dhaka",
      address: "Sector 17, Road 302, Purbachal, Dhaka",
    },
    features: {
      bedrooms: 0,
      bathrooms: 0,
      areaSqFt: 3600, // 5 Katha
      parkingSpaces: 0,
      completionYear: 2026,
    },
    amenities: [
      "Corner Plot Advantage",
      "60ft Wide Frontage Road",
      "RAJUK Approved Allotment",
      "Immediate Registration Ready",
      "Near 300ft Expressway & Metro Station",
    ],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    verified: true,
    isNew: false,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      title: "Land Allotment & Investment Specialist",
    },
    description:
      "A rare opportunity to own a 5 Katha south-facing corner plot in Sector 17 of Purbachal Smart City. Perfectly positioned for building a high-yield residential apartment building or private family mansion.",
  },
  {
    id: "nd-005",
    title: "Crown Tower Corporate Office Floor",
    tagline: "Grade-A Commercial Space in Financial District",
    price: 350000,
    formattedPrice: "৳3.50 Lakh / Mo",
    purpose: "commercial",
    propertyType: "Commercial",
    location: {
      area: "Kawran Bazar / Motijheel",
      city: "Dhaka",
      address: "Kazi Nazrul Islam Avenue, Dhaka",
    },
    features: {
      bedrooms: 0,
      bathrooms: 4,
      areaSqFt: 3800,
      parkingSpaces: 4,
      floorLevel: "11th Floor",
      completionYear: 2024,
    },
    amenities: [
      "High-Speed Express Passenger Lifts",
      "Central Chilled Water HVAC System",
      "BPA Compliant Fire Safety System",
      "Double Glazed Low-E Glass Facade",
      "Dedicated Basement Visitor Parking",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: false,
    verified: true,
    isNew: true,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      title: "Residential Property Specialist",
    },
    description:
      "3,800 sq.ft. clear-span open office floor ready for corporate customization. Ideal for tech firms, financial institutions, or multinational headquarters seeking prestige and maximum accessibility.",
  },
  {
    id: "nd-006",
    title: "The Oasis Villa & Garden Compound",
    tagline: "Exclusive Private Gated Family Mansion",
    price: 68000000,
    formattedPrice: "৳6.80 Crore",
    purpose: "buy",
    propertyType: "Villa",
    location: {
      area: "Uttara Model Town Sector 4",
      city: "Dhaka",
      address: "Road 12, Sector 4, Uttara, Dhaka",
    },
    features: {
      bedrooms: 5,
      bathrooms: 6,
      areaSqFt: 6200,
      parkingSpaces: 4,
      floorLevel: "Triple Storey Villa",
      completionYear: 2025,
    },
    amenities: [
      "Landscaped Private Courtyard & Lawn",
      "Solar Panel Clean Energy System",
      "Smart Home Security Perimeter",
      "Servant Quarters & Separate Kitchen",
      "Home Theater Room",
      "Jacuzzi Master Suite",
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    featured: true,
    verified: true,
    isNew: true,
    agent: {
      name: "Hasibul Munim",
      phone: "+880 1941-911517",
      whatsapp: "8801941911517",
      email: "munimm247@gmail.com",
      avatar:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      title: "Senior Luxury Real Estate Consultant",
    },
    description:
      "A masterpiece of modern tropical architecture in Uttara Sector 4. The Oasis Villa combines contemporary concrete minimalism with lush indoor greenery, high ceilings, private swimming pool capability, and utmost privacy.",
  },
];

export const NEIGHBORHOODS = [
  {
    name: "Gulshan",
    city: "Dhaka",
    tagline: "Diplomatic Enclave & Ultra Luxury Living",
    avgPricePerSqFt: "৳18,500 / sq.ft",
    availableListings: 42,
    image:
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80",
    popularFor: ["Penthouse Apartments", "Diplomatic Zone", "High-end Dining & Boutiques"],
  },
  {
    name: "Banani",
    city: "Dhaka",
    tagline: "Vibrant Lifestyle & Lakeview Residences",
    avgPricePerSqFt: "৳15,200 / sq.ft",
    availableListings: 38,
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    popularFor: ["Lakefront Living", "Commercial Hubs", "International Schools"],
  },
  {
    name: "Uttara",
    city: "Dhaka",
    tagline: "Spacious Planned Suburb with Metro Connectivity",
    avgPricePerSqFt: "৳11,000 / sq.ft",
    availableListings: 65,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    popularFor: ["Family Villas", "Airport & Metro Proximity", "Parks & Playgrounds"],
  },
  {
    name: "Purbachal",
    city: "Dhaka",
    tagline: "The Future Smart Mega City of Bangladesh",
    avgPricePerSqFt: "৳8,500 / katha",
    availableListings: 80,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    popularFor: ["Land Plot Allotments", "Iconic Skyscrapers", "Green Belt Living"],
  },
];
