import React, { useState, useEffect } from 'react';
import {
  Trees,
  CheckCircle2,
  MapPin,
  Calendar,
  QrCode,
  ShieldCheck,
  ArrowRight,
  Info,
  Sparkles,
  Building2,
  Home,
  Wrench,
  Award,
  Send,
  Sliders,
  Check,
  Play,
  Pause,
  Menu,
  X,
  Users
} from 'lucide-react';

/* ==========================================================================
   CUSTOM INLINE SVG ILLUSTRATIONS (Crafted specifically for SLT)
   ========================================================================== */

const TreeEmblem = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="46" fill="#0B1E17" />
    <circle cx="50" cy="50" r="38" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6 4" />
    <path d="M50 82V35M50 35L34 50M50 35L66 50M50 22L40 34M50 22L60 34M50 52L36 64M50 52L64 64" stroke="#34D399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="50" cy="50" r="5" fill="#F59E0B" />
  </svg>
);

const Stage1FelledSVG = () => (
  <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 170V90H50V170H80V60H110V170H140V100H170V170H200V80H230V170H260V110H290V170" fill="#E8EFEB" />
    <path d="M30 100H40V110H30V100ZM60 70H70V80H60V70ZM90 80H100V90H90V80ZM150 110H160V120H150V110ZM210 90H220V100H210V90ZM270 120H280V130H270V120Z" fill="#A7F3D0" />
    <rect x="0" y="170" width="320" height="30" fill="#064E3B" />
    <line x1="0" y1="170" x2="320" y2="170" stroke="#10B981" strokeWidth="2" />
    <path d="M50 165 C 100 162, 180 158, 260 160 L 265 142 C 185 140, 105 144, 52 148 Z" fill="#D97706" stroke="#92400E" strokeWidth="2" />
    <path d="M60 152 C 120 150, 180 148, 250 150" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="8 4" />
    <path d="M30 170 L35 150 L52 148 L50 165 L45 170 Z" fill="#B45309" />
    <ellipse cx="43.5" cy="149" rx="8.5" ry="3.5" transform="rotate(-15 43.5 149)" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
    <circle cx="43.5" cy="149" r="3" fill="#D97706" />
    <line x1="210" y1="30" x2="200" y2="145" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 2" />
    <circle cx="210" cy="30" r="8" fill="#0B1E17" stroke="#F59E0B" strokeWidth="2" />
    <circle cx="130" cy="130" r="6" fill="#10B981" />
    <path d="M124 148 C 124 138, 136 138, 136 148 L 136 160 L 124 160 Z" fill="#0B1E17" />
  </svg>
);

const Stage2LoggedSVG = () => (
  <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="320" height="200" fill="#ECFDF5" />
    <circle cx="140" cy="100" r="75" fill="#D97706" stroke="#92400E" strokeWidth="3" />
    <circle cx="140" cy="100" r="65" fill="#FDE68A" />
    <circle cx="140" cy="100" r="53" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="12 4" />
    <circle cx="140" cy="100" r="40" stroke="#B45309" strokeWidth="2" />
    <circle cx="140" cy="100" r="28" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="140" cy="100" r="15" fill="#D97706" />
    <rect x="180" y="65" width="105" height="70" rx="6" fill="#0B1E17" stroke="#10B981" strokeWidth="2.5" />
    <path d="M192 80 H204 V92 H192 Z M210 80 H214 V92 H210 Z M218 80 H226 V92 H218 Z M192 98 H200 V110 H192 Z M204 98 H216 V110 H204 Z" fill="#F4F8F5" />
    <path d="M236 78 L272 78 M236 88 L265 88 M236 98 L270 98 M236 108 L255 108" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M165 85 L180 85" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
    <circle cx="165" cy="85" r="4" fill="#F59E0B" />
    <rect x="25" y="145" width="110" height="36" rx="18" fill="#064E3B" />
    <text x="40" y="168" fill="#ECFDF5" fontSize="11" fontFamily="monospace" fontWeight="bold">GPS: 52.35°N</text>
  </svg>
);

const Stage3SawmillSVG = () => (
  <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="320" height="200" fill="#E8EFEB" />
    <path d="M40 70 L160 30 L280 70 V170 H40 V70 Z" fill="#D1FAE5" stroke="#10B981" strokeWidth="2" />
    <path d="M60 62 L155 31 L260 62" stroke="#064E3B" strokeWidth="4" />
    <rect x="110" y="40" width="35" height="18" transform="skewX(-20)" fill="#0B1E17" stroke="#F59E0B" strokeWidth="1" />
    <rect x="155" y="40" width="35" height="18" transform="skewX(20)" fill="#0B1E17" stroke="#F59E0B" strokeWidth="1" />
    <circle cx="160" cy="115" r="38" fill="#F4F8F5" stroke="#064E3B" strokeWidth="3" strokeDasharray="8 6" />
    <circle cx="160" cy="115" r="12" fill="#0B1E17" />
    <rect x="40" y="130" width="240" height="24" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
    <line x1="50" y1="138" x2="270" y2="138" stroke="#F59E0B" strokeWidth="1.5" />
    <line x1="50" y1="146" x2="270" y2="146" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="145" cy="125" r="2.5" fill="#059669" />
    <circle cx="175" cy="122" r="3" fill="#059669" />
  </svg>
);

const Stage4CraftingSVG = () => (
  <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="320" height="200" fill="#F4F8F5" />
    <rect x="40" y="130" width="240" height="16" fill="#D97706" stroke="#92400E" strokeWidth="2" />
    <rect x="60" y="146" width="16" height="40" fill="#B45309" />
    <rect x="244" y="146" width="16" height="40" fill="#B45309" />
    <line x1="76" y1="166" x2="244" y2="166" stroke="#B45309" strokeWidth="6" />
    <rect x="70" y="95" width="180" height="35" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" />
    <path d="M120 108 L126 105 V119 L120 116 Z M132 108 L126 105 V119 L132 116 Z" fill="#064E3B" />
    <path d="M190 108 L196 105 V119 L190 116 Z M202 108 L196 105 V119 L202 116 Z" fill="#064E3B" />
    <path d="M210 82 H235 V95 H210 Z" fill="#0B1E17" />
    <circle cx="215" cy="78" r="4" fill="#10B981" />
    <path d="M90 75 L102 95" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Stage5PublicSpaceSVG = () => (
  <svg viewBox="0 0 320 200" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="320" height="200" fill="#E8EFEB" />
    <circle cx="70" cy="70" r="45" fill="#064E3B" />
    <circle cx="100" cy="85" r="35" fill="#047857" />
    <path d="M75 110 V170" stroke="#B45309" strokeWidth="8" strokeLinecap="round" />
    <rect x="0" y="170" width="320" height="30" fill="#047857" />
    <path d="M120 170 Q 200 185 320 175 V200 H120 Z" fill="#D1FAE5" />
    <rect x="140" y="135" width="130" height="12" rx="3" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
    <rect x="140" y="120" width="130" height="10" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
    <path d="M155 147 L150 170 M255 147 L260 170" stroke="#0B1E17" strokeWidth="4" strokeLinecap="round" />
    <rect x="195" y="138" width="20" height="6" fill="#F59E0B" />
    <circle cx="180" cy="102" r="7" fill="#0B1E17" />
    <path d="M170 120 C 170 112, 190 112, 190 120 V 135 H 170 Z" fill="#0B1E17" />
  </svg>
);

/* ==========================================================================
   DATA STRUCTURES (Exactly ALIGNED WITH OFFICIAL PROJECT DOCUMENT)
   ========================================================================== */

const JOURNEY_STAGES = [
  {
    id: 1,
    title: "1. Felled in the City",
    subtitle: "Rescuing urban trees at the end of their standing life",
    caption: "Instead of being chipped for mulch or burned for low-value firewood, diseased, storm-damaged, or infrastructure-displaced street trees are assessed and salvaged by certified urban arborists.",
    svg: Stage1FelledSVG,
    details: {
      process: "Before felling, arborists assess heartwood soundness. Trees over 40cm DBH with grade-A or B timber potential are rigged with protective slings to prevent micro-fractures during descent, preserving valuable timber.",
      carbonImpact: "Carbon Stock Conservation: Prevents the rapid atmospheric release of CO₂ that occurs during combustion or mulch decomposition by preparing the timber for long-lasting reuse.",
      custodyStep: "Initial logging permit logged; digital NFC tree tag affixed directly to the root butt before cross-cutting."
    },
    stat: "94% Landfill Diversion"
  },
  {
    id: 2,
    title: "2. Logged & Tagged",
    subtitle: "Digital tree passports embedded at the stump",
    caption: "Each salvaged log receives a tamper-proof NFC/RFID tag recording its exact GPS felling coordinates, species, estimated age, felling reason, and historical street origin.",
    svg: Stage2LoggedSVG,
    details: {
      process: "Using the SLT field workflow, the felling team registers the log into our circular inventory. The passport generates an open data record accessible via QR code by future buyers and citizens.",
      carbonImpact: "Precision calculation of dry biomass weight and carbon dioxide equivalent (CO₂e) sequestered during the tree's urban lifetime.",
      custodyStep: "Unique ID generated (e.g., #SLT-2026-PAR-084). Chain of custody transfer to regional timber logistics."
    },
    stat: "100% Traceable Provenance"
  },
  {
    id: 3,
    title: "3. Milled Locally",
    subtitle: "Certified urban sawmills within regional boundaries",
    caption: "Logs are transported to certified local sawmill partners where master sawyers custom-mill slabs to highlight unique urban grain patterns, followed by moisture-controlled seasoning.",
    svg: Stage3SawmillSVG,
    details: {
      process: "High-frequency metal detection clears embedded historical nails before band-sawing. Slabs are seasoned and solar-dried to optimal moisture content (8–10%) for interior and architectural stability.",
      carbonImpact: "Cascading Use of Wood: Adheres to the principle of prioritizing high-value solid material reuse over low-value energy recovery. Minimal transport distances (<30 km).",
      custodyStep: "Each milled slab is stamped with the parent log ID and graded according to circular timber standards."
    },
    stat: "Regional Value Retained"
  },
  {
    id: 4,
    title: "4. Crafted by Regional Makers",
    subtitle: "High-value joinery by master local furniture designers",
    caption: "Our network of accredited regional furniture makers and design workshops transform seasoned urban slabs into durable, commercial, and community design pieces.",
    svg: Stage4CraftingSVG,
    details: {
      process: "Artisans utilize our Commercial & Public Design Banks, pairing natural character with precision mechanical joinery and 100% VOC-free natural plant oils for safe indoor/outdoor air quality and repairability.",
      carbonImpact: "Extends product useful life beyond 40+ years. Design for Disassembly principles allow future repair without material degradation.",
      custodyStep: "Maker registers finished furniture serial numbers against the parent log ID and embeds the permanent brass QR medallion."
    },
    stat: "Local Craftsmanship"
  },
  {
    id: 5,
    title: "5. Living on in Public Space",
    subtitle: "Returned to schools, offices, parks, and citizens",
    caption: "The tree returns to its civic home as a communal dining table, school desk, public bench, or architectural planter—carrying its provenance story for generations to come.",
    svg: Stage5PublicSpaceSVG,
    details: {
      process: "Delivered with an official 'Certificate of Second Life'. Every piece features an engraved brass medallion where citizens can scan with their smartphone to discover the tree's original street location, species history, and carbon savings.",
      carbonImpact: "Permanent carbon sink established in public institutions and homes. Serves as a daily physical testament to municipal climate action and circularity.",
      custodyStep: "Final placement registered on the SLT Public Canopy Map. Fosters community capacity building and stakeholder stewardship."
    },
    stat: "Civic Heritage Capital"
  }
];


const WBS_PACKAGES = [
  {
    id: "1",
    title: "1. Organization & Operations",
    activitiesCount: "4 Activities",
    color: "bg-[#2C3A2C] text-[#E3A857]",
    items: [
      "Legally register the NGO (statutes, executive board, bank account)",
      "Set up internal processes and CRM for partner/customer management",
      "Acquire software and internal tracking infrastructure",
      "Set up pilot tracking and reporting systems"
    ]
  },
  {
    id: "2",
    title: "2. Municipal & Regulatory Approval",
    activitiesCount: "2 Activities",
    color: "bg-[#7D5C34] text-[#FAF8F5]",
    items: [
      "Establish partnership and formal authorization with the municipality",
      "Establish active relationships with forestry service and regional governing body"
    ]
  },
  {
    id: "3",
    title: "3. Capital Investment & Funding",
    activitiesCount: "2 Activities",
    color: "bg-[#5C4224] text-[#D4B583]",
    items: [
      "Apply for EU regional development / environmental grants",
      "Apply for regional government and municipal sustainability funding"
    ]
  },
  {
    id: "4",
    title: "4. Supply Chain & Logistics",
    activitiesCount: "3 Activities",
    color: "bg-[#3A4D3A] text-[#FAF8F5]",
    items: [
      "Certify and onboard local sawmill partner",
      "Certify and onboard local manufacturers/furniture makers (Target: 3 partners)",
      "Set up timber logistics workflow with forestry service (from felled tree to sawmill)"
    ]
  },
  {
    id: "5",
    title: "5. Customer & Service Line",
    activitiesCount: "2 Activities",
    color: "bg-[#8E8371] text-[#FAF8F5]",
    items: [
      "Launch tree-removal service for private homeowners (acquiring individual customers)",
      "Acquire municipal/public-space customers (schools, offices, parks)"
    ]
  },
  {
    id: "6",
    title: "6. Design Banks",
    activitiesCount: "2 Activities",
    color: "bg-[#4A351D] text-[#E3A857]",
    items: [
      "Build commercial design bank (for offices, architectural fit-outs, private buyers)",
      "Build public/community design bank (for schools, libraries, civic parks)"
    ]
  },
  {
    id: "7",
    title: "7. Website & Marketing",
    activitiesCount: "2 Activities",
    color: "bg-[#1D211C] text-[#E3A857]",
    items: [
      "Build and populate official single-page website with provenance gallery",
      "Set up social media presence (Facebook, Instagram, LinkedIn) and regional media contacts (newspapers, podcasts)"
    ]
  }
];


const PROVENANCE_PRODUCTS = [
  {
    id: "linden-bench",
    name: "The 'Linden' Curved Barrel-Frame Sofa Suite",
    category: "Public Seating",
    species: "Tilia cordata (Littleleaf Linden)",
    origin: "Boulevard de la Bastille, Sector 11",
    city: "Paris Metropolitan Region",
    fellingDate: "October 14, 2025",
    fellingReason: "Metro Line 15 Station Excavation",
    treeAge: "~68 years (Est. 1957)",
    sawmill: "Seine Urban Sawmill & Solar Kiln",
    maker: "Atelier Bois Urbain (Master Joiner: L. Moreau)",
    dimensions: "220cm × 85cm × 78cm",
    carbonLocked: "+142 kg CO₂e",
    passportId: "#SLT-2025-PAR-114",
    gps: "48.8512° N, 2.3688° E",
    description: "Constructed from thick live-edge Paris linden slabs joined with curved barrel joinery and finished with warm golden velvet cushioning. Includes a matching solid-linden glass-topped coffee table.",
    imageColor: "bg-[#7D5C34]",
    imageUrl: "/furniture/sofa-set.jpg"
  },
  {
    id: "oak-table",
    name: "The 'Vondel Oak' 6-Seater Dining Suite & Bench",
    category: "Community & Dining",
    species: "Quercus robur (English Oak)",
    origin: "Vondelpark East Gate, Sector 4",
    city: "Amsterdam Circular Hub",
    fellingDate: "November 28, 2025",
    fellingReason: "Severe Storm Damage Recovery (Storm Ciarán)",
    treeAge: "~92 years (Est. 1933)",
    sawmill: "Amstel Timber Guild",
    maker: "Studio Hout & Staal (Master Joiner: S. van den Berg)",
    dimensions: "210cm × 100cm × 76cm",
    carbonLocked: "+318 kg CO₂e",
    passportId: "#SLT-2025-AMS-089",
    gps: "52.3580° N, 4.8686° E",
    description: "A monumental 6-person family and community dining table from our Commercial Design Bank. Features sturdy mortise-and-tenon joinery, a matching 3-seater bench, and 4 high-back ergonomic slatted chairs.",
    imageColor: "bg-[#5C4224]",
    imageUrl: "/furniture/dining-suite.jpg"
  },
  {
    id: "elm-desk",
    name: "The 'Elm' Slatted Lounge & Magazine Table Suite",
    category: "Educational",
    species: "Ulmus minor (Field Elm)",
    origin: "Karl-Marx-Allee, Friedrichshain",
    city: "Berlin Urban Canopy",
    fellingDate: "January 19, 2026",
    fellingReason: "Preventative Canopy Thinning & Solar Access",
    treeAge: "~54 years (Est. 1972)",
    sawmill: "Spree Woodcraft & Solar Kiln",
    maker: "Kindergarten Design Kollektiv",
    dimensions: "190cm × 80cm × 74cm",
    carbonLocked: "+186 kg CO₂e",
    passportId: "#SLT-2026-BER-042",
    gps: "52.5168° N, 13.4350° E",
    description: "Clean architectural slatted-frame lounge seating with built-in side magazine slots, paired with a double-tier low coffee table crafted from tight-grain Berlin field elm.",
    imageColor: "bg-[#8E8371]",
    imageUrl: "/furniture/lounge-suite.jpg"
  },
  {
    id: "plane-planter",
    name: "The 'Plane Tree' Slatted Media Credenza",
    category: "Architectural",
    species: "Platanus × acerifolia (London Plane)",
    origin: "Piazza della Repubblica, Centro",
    city: "Milan Regional Pilot",
    fellingDate: "February 04, 2026",
    fellingReason: "Root Rot Hazard Mitigation",
    treeAge: "~76 years (Est. 1950)",
    sawmill: "Lombardi Eco-Mill",
    maker: "Master Joiner Marco Rossi & Apprentices",
    dimensions: "180cm × 45cm × 52cm",
    carbonLocked: "+164 kg CO₂e",
    passportId: "#SLT-2026-MIL-015",
    gps: "45.4780° N, 9.1980° E",
    description: "Low-profile acoustic media credenza featuring sliding tambour slatted doors and open center shelving, celebrating the flecked ray figure of Milanese London Plane wood.",
    imageColor: "bg-[#4A351D]",
    imageUrl: "/furniture/credenza.webp"
  },
  {
    id: "ash-bookshelf",
    name: "The 'Ash' Staggered Geometric Open Bookshelf",
    category: "Educational",
    species: "Fraxinus excelsior (European Ash)",
    origin: "Rue de Rivoli, Sector 4",
    city: "Paris Metropolitan Region",
    fellingDate: "March 11, 2026",
    fellingReason: "Ash Dieback Containment & Canopy Renewal",
    treeAge: "~62 years (Est. 1964)",
    sawmill: "Seine Urban Sawmill & Solar Kiln",
    maker: "Atelier Bois Urbain (Master Joiner: L. Moreau)",
    dimensions: "160cm × 38cm × 185cm",
    carbonLocked: "+198 kg CO₂e",
    passportId: "#SLT-2026-PAR-208",
    gps: "48.8566° N, 2.3522° E",
    description: "Freestanding architectural open display system with alternating staggered vertical dividers. Ideal for municipal libraries, architectural studios, and residential collections.",
    imageColor: "bg-[#7D5C34]",
    imageUrl: "/furniture/bookshelf.webp"
  },
  {
    id: "walnut-table",
    name: "The 'Walnut' Geometric Hourglass Side Table",
    category: "Architectural",
    species: "Juglans regia (English Walnut)",
    origin: "Prinsengracht Canal West",
    city: "Amsterdam Circular Hub",
    fellingDate: "April 02, 2026",
    fellingReason: "Canal Quay Wall Stabilization",
    treeAge: "~84 years (Est. 1942)",
    sawmill: "Amstel Timber Guild",
    maker: "Studio Hout & Staal (Master Joiner: S. van den Berg)",
    dimensions: "45cm × 45cm × 55cm",
    carbonLocked: "+68 kg CO₂e",
    passportId: "#SLT-2026-AMS-142",
    gps: "52.3676° N, 4.8833° E",
    description: "A sculptural geometric twisted-hourglass end table milled from a single heartwood walnut trunk section. Finished with raw tung oil revealing chocolate grain ribbons.",
    imageColor: "bg-[#4A351D]",
    imageUrl: "/furniture/sculptural-table.webp"
  }
];

const STUDIO_STYLES = [
  {
    id: "table",
    name: "6-Seater Family Dining Suite & Bench",
    category: "Commercial Bank",
    leadTime: "5–6 Weeks",
    basePrice: "€2,600",
    carbonBonus: "+318 kg CO₂e",
    desc: "A monumental live-edge or chamfered hardwood dining table with matching 3-seater bench and 4 high-back slatted chairs.",
    imageUrl: "/furniture/dining-suite.jpg"
  },
  {
    id: "sofa",
    name: "Curved Barrel-Frame Sofa & Table Suite",
    category: "Commercial Bank",
    leadTime: "4–5 Weeks",
    basePrice: "€2,450",
    carbonBonus: "+142 kg CO₂e",
    desc: "Ergonomic curved barrel-frame seating set upholstered in warm golden velvet, accompanied by a matching glass-topped urban timber coffee table.",
    imageUrl: "/furniture/sofa-set.jpg"
  },
  {
    id: "lounge",
    name: "Slatted Frame Lounge & Magazine Table",
    category: "Commercial Bank",
    leadTime: "4–5 Weeks",
    basePrice: "€2,100",
    carbonBonus: "+186 kg CO₂e",
    desc: "Clean architectural slatted frame seating set with integrated side magazine slots, paired with a double-tier low coffee table.",
    imageUrl: "/furniture/lounge-suite.jpg"
  },
  {
    id: "credenza",
    name: "Tambour Slatted Media Credenza",
    category: "Public/Community Bank",
    leadTime: "5–6 Weeks",
    basePrice: "€1,650",
    carbonBonus: "+164 kg CO₂e",
    desc: "Versatile low-profile acoustic credenza with sliding tambour slatted doors, ideal for municipal libraries or residential living rooms.",
    imageUrl: "/furniture/credenza.webp"
  },
  {
    id: "bookshelf",
    name: "Staggered Geometric Open Bookshelf",
    category: "Public/Community Bank",
    leadTime: "3–4 Weeks",
    basePrice: "€1,450",
    carbonBonus: "+198 kg CO₂e",
    desc: "Freestanding architectural open display system with alternating vertical dividers for displaying civic artifacts and books.",
    imageUrl: "/furniture/bookshelf.webp"
  },
  {
    id: "side-table",
    name: "Geometric Hourglass Side Table",
    category: "Architectural Accent",
    leadTime: "2–3 Weeks",
    basePrice: "€480",
    carbonBonus: "+68 kg CO₂e",
    desc: "A sculptural twisted-hourglass end table milled from a single heartwood trunk section and sealed with raw tung oil.",
    imageUrl: "/furniture/sculptural-table.webp"
  }
];

const READY_CATALOG_ITEMS = [
  {
    id: "cat-dining",
    title: "The 'Vondel Oak' 6-Seater Dining Suite & Bench",
    price: "€2,600",
    dimensions: "210cm × 100cm × 76cm",
    species: "Quercus robur (English Oak)",
    origin: "Vondelpark East Gate, Amsterdam",
    passportId: "#SLT-2025-AMS-089",
    carbon: "+318 kg CO₂e Permanently Locked",
    leadTime: "In Stock (Ready for Dispatch)",
    imageUrl: "/furniture/dining-suite.jpg",
    desc: "Milled from storm-salvaged Vondelpark oak. Includes main dining table, matching 3-seater bench, and 4 high-back slatted chairs. Finished with natural matte bio-oil.",
    fellingStreet: "Vondelpark East Gate, Sector 4",
    city: "Amsterdam Circular Hub",
    fellingDate: "November 28, 2025",
    fellingReason: "Severe Storm Damage Recovery (Storm Ciarán)",
    treeAge: "~92 years (Est. 1933)",
    sawmill: "Amstel Timber Guild",
    maker: "Studio Hout & Staal (Master Joiner: S. van den Berg)",
    gps: "52.3580° N, 4.8686° E"
  },
  {
    id: "cat-sofa",
    title: "The 'Linden' Curved Barrel-Frame Sofa Suite",
    price: "€2,450",
    dimensions: "220cm × 85cm × 78cm",
    species: "Tilia cordata (Littleleaf Linden)",
    origin: "Boulevard de la Bastille, Paris",
    passportId: "#SLT-2025-PAR-114",
    carbon: "+142 kg CO₂e Permanently Locked",
    leadTime: "In Stock (Ready for Dispatch)",
    imageUrl: "/furniture/sofa-set.jpg",
    desc: "Handcrafted from Paris linden logs with curved barrel joinery and high-density foam cushions in golden honey velvet. Includes matching coffee table.",
    fellingStreet: "Boulevard de la Bastille, Sector 11",
    city: "Paris Metropolitan Region",
    fellingDate: "October 14, 2025",
    fellingReason: "Metro Line 15 Station Excavation",
    treeAge: "~68 years (Est. 1957)",
    sawmill: "Seine Urban Sawmill & Solar Kiln",
    maker: "Atelier Bois Urbain (Master Joiner: L. Moreau)",
    gps: "48.8512° N, 2.3688° E"
  },
  {
    id: "cat-lounge",
    title: "The 'Elm' Slatted Lounge & Magazine Table Suite",
    price: "€2,100",
    dimensions: "190cm × 80cm × 74cm",
    species: "Ulmus minor (Field Elm)",
    origin: "Karl-Marx-Allee, Berlin",
    passportId: "#SLT-2026-BER-042",
    carbon: "+186 kg CO₂e Permanently Locked",
    leadTime: "In Stock (Ready for Dispatch)",
    imageUrl: "/furniture/lounge-suite.jpg",
    desc: "Ergonomic slatted frame seating set with integrated side magazine/book storage pockets, paired with a double-tier slatted low table from Berlin field elm.",
    fellingStreet: "Karl-Marx-Allee, Friedrichshain",
    city: "Berlin Urban Canopy",
    fellingDate: "January 19, 2026",
    fellingReason: "Preventative Canopy Thinning & Solar Access",
    treeAge: "~54 years (Est. 1972)",
    sawmill: "Spree Woodcraft & Solar Kiln",
    maker: "Kindergarten Design Kollektiv",
    gps: "52.5168° N, 13.4350° E"
  },
  {
    id: "cat-credenza",
    title: "The 'Plane Tree' Tambour Slatted Media Credenza",
    price: "€1,650",
    dimensions: "180cm × 45cm × 52cm",
    species: "Platanus × acerifolia (London Plane)",
    origin: "Piazza della Repubblica, Milan",
    passportId: "#SLT-2026-MIL-015",
    carbon: "+164 kg CO₂e Permanently Locked",
    leadTime: "Made to Order (3 Weeks)",
    imageUrl: "/furniture/credenza.webp",
    desc: "Architectural low credenza featuring sliding slatted tambour doors and open central shelving revealing the London Plane's dramatic flecked ray figure.",
    fellingStreet: "Piazza della Repubblica, Centro",
    city: "Milan Regional Pilot",
    fellingDate: "February 04, 2026",
    fellingReason: "Root Rot Hazard Mitigation",
    treeAge: "~76 years (Est. 1950)",
    sawmill: "Lombardi Eco-Mill",
    maker: "Master Joiner Marco Rossi & Apprentices",
    gps: "45.4780° N, 9.1980° E"
  },
  {
    id: "cat-bookshelf",
    title: "The 'Ash' Staggered Geometric Open Bookshelf",
    price: "€1,450",
    dimensions: "160cm × 38cm × 185cm",
    species: "Fraxinus excelsior (European Ash)",
    origin: "Rue de Rivoli, Paris",
    passportId: "#SLT-2026-PAR-208",
    carbon: "+198 kg CO₂e Permanently Locked",
    leadTime: "In Stock (Ready for Dispatch)",
    imageUrl: "/furniture/bookshelf.webp",
    desc: "Freestanding open architectural shelving unit with alternating staggered vertical dividers. Ideal for residential living rooms, offices, and libraries.",
    fellingStreet: "Rue de Rivoli, Sector 4",
    city: "Paris Metropolitan Region",
    fellingDate: "March 11, 2026",
    fellingReason: "Ash Dieback Containment & Canopy Renewal",
    treeAge: "~62 years (Est. 1964)",
    sawmill: "Seine Urban Sawmill & Solar Kiln",
    maker: "Atelier Bois Urbain (Master Joiner: L. Moreau)",
    gps: "48.8566° N, 2.3522° E"
  },
  {
    id: "cat-sculptural",
    title: "The 'Walnut' Geometric Hourglass Side Table",
    price: "€480",
    dimensions: "45cm × 45cm × 55cm",
    species: "Juglans regia (English Walnut)",
    origin: "Prinsengracht Canal West, Amsterdam",
    passportId: "#SLT-2026-AMS-142",
    carbon: "+68 kg CO₂e Permanently Locked",
    leadTime: "In Stock (Ready for Dispatch)",
    imageUrl: "/furniture/sculptural-table.webp",
    desc: "Sculptural geometric hourglass end table carved from a single heartwood walnut trunk section. Finished with 4 coats of raw tung oil.",
    fellingStreet: "Prinsengracht Canal West",
    city: "Amsterdam Circular Hub",
    fellingDate: "April 02, 2026",
    fellingReason: "Canal Quay Wall Stabilization",
    treeAge: "~84 years (Est. 1942)",
    sawmill: "Amstel Timber Guild",
    maker: "Studio Hout & Staal (Master Joiner: S. van den Berg)",
    gps: "52.3676° N, 4.8833° E"
  }
];


const STUDIO_BASES = [
  {
    id: "trestle-steel",
    name: "Powder-Coated Steel Trestle",
    tag: "Modern Industrial",
    desc: "Sleek matte-black or architectural bronze structural steel legs providing high stability and striking visual contrast against natural timber."
  },
  {
    id: "hardwood-carved",
    name: "Matching Hand-Carved Hardwood Legs",
    tag: "Heirloom Traditional",
    desc: "Solid wood legs crafted from the same salvaged urban log, joined using traditional mortise-and-tenon craftsmanship without exposed metal."
  },
  {
    id: "ebonized-pedestal",
    name: "Ebonized Charred Pedestal (Shou Sugi Ban)",
    tag: "Architectural Statement",
    desc: "Deeply charred and wire-brushed pedestal base offering natural waterproofing and dramatic texture alongside golden heartwood slabs."
  },
  {
    id: "civic-anchor",
    name: "Heavy-Duty Municipal Concrete/Steel Anchor",
    tag: "Public Space Grade",
    desc: "Anti-vandalism, tamper-proof structural anchors engineered specifically for high-traffic city parks, university campuses, and public promenades."
  }
];

const STUDIO_FINISHES = [
  {
    id: "tung-oil-live",
    name: "Natural Live Edge • Raw Tung Bio-Oil",
    tag: "Organic & Tactile",
    desc: "Preserves the tree's authentic organic bark contour, finished with 4 hand-rubbed coats of food-safe natural tung and linseed oil."
  },
  {
    id: "hardwax-chamfered",
    name: "Chamfered Modern Edge • Honey Amber Hardwax",
    tag: "Clean & Contemporary",
    desc: "Precision 45-degree chamfered edges sealed with a durable micro-porous hardwax oil that resists spills and highlights golden grain patterns."
  },
  {
    id: "waterfall-butterfly",
    name: "Rounded Waterfall Edge • Brass Butterfly Keys",
    tag: "Master Joinery Spec",
    desc: "Continuous flowing waterfall edge joint paired with hand-inlaid brass or contrasting dark-elm butterfly keys across natural wind-cracks."
  }
];




const TEAM_MEMBERS = [
  {
    name: "Ade",
    role: "Co-Founder — Organization, Operations & CRM Lead",
    bio: "Spearheads NGO registration, legal statutes, internal workflows, and partner/customer relationship management (CRM) across European municipal networks.",
    badge: "Operations Lead"
  },
  {
    name: "Gagan",
    role: "Co-Founder — Municipal & Regulatory Relations Lead",
    bio: "Manages formal authorizations with city councils, public forestry services, and regional governing bodies to establish seamless urban timber rescue protocols.",
    badge: "Municipal Lead"
  },
  {
    name: "Tofael",
    role: "Co-Founder — Circular Supply Chain & Logistics Lead",
    bio: "Oversees the onboarding and certification of regional sawmills, coordinates log transport workflows from felling sites, and manages timber grading.",
    badge: "Supply Chain Lead"
  },
  {
    name: "Filip",
    role: "Co-Founder — Design Banks & Maker Guild Lead",
    bio: "Curates the Commercial and Public/Community Design Banks, accredits master local furniture makers, and ensures zero-VOC joinery standards.",
    badge: "Design & Craft Lead"
  }
];

/* ==========================================================================
   INTERACTIVE VISUAL FURNITURE ASSEMBLY STUDIO (Drag & Click to Build)
   ========================================================================== */
function VisualAssemblyStudio({
  studioStyle,
  setStudioStyle,
  studioLog,
  setStudioLog,
  studioBase,
  setStudioBase,
  studioFinish,
  setStudioFinish,
  studioEngraving,
  setStudioEngraving,
  onReserve
}) {
  const [viewCameraMode, setViewCameraMode] = useState("3d-perspective"); // '3d-perspective' | 'front-elevation' | 'top-grain'
  const [dragHover, setDragHover] = useState(false);
  const [activeTabLayer, setActiveTabLayer] = useState("slabs"); // 'slabs' | 'legs' | 'finishes' | 'styles'
  const [isHovering3D, setIsHovering3D] = useState(false);

  const currentStyleObj = STUDIO_STYLES.find(s => s.id === studioStyle) || STUDIO_STYLES[0];
  const currentLogObj = PROVENANCE_PRODUCTS.find(p => p.id === studioLog) || PROVENANCE_PRODUCTS[0];
  const currentBaseObj = STUDIO_BASES.find(b => b.id === studioBase) || STUDIO_BASES[0];
  const currentFinishObj = STUDIO_FINISHES.find(f => f.id === studioFinish) || STUDIO_FINISHES[0];

  const handleDropItem = (type, itemId) => {
    if (type === "log") setStudioLog(itemId);
    if (type === "base") setStudioBase(itemId);
    if (type === "finish") setStudioFinish(itemId);
    if (type === "style") setStudioStyle(itemId);
  };

  // Wood Texture / Color mappings for realistic rendering based on selected rescued log
  const getWoodTextureStyle = () => {
    const species = currentLogObj.species.toLowerCase();
    if (species.includes("oak")) {
      return {
        background: "linear-gradient(135deg, #A0522D 0%, #CD853F 45%, #8B4513 100%)",
        borderColor: "#5C4033",
        grainColor: "#5C4033"
      };
    } else if (species.includes("walnut")) {
      return {
        background: "linear-gradient(135deg, #4A3525 0%, #6E473B 50%, #3E2723 100%)",
        borderColor: "#2D1E18",
        grainColor: "#2D1E18"
      };
    } else if (species.includes("elm")) {
      return {
        background: "linear-gradient(135deg, #B86B3D 0%, #D27D46 45%, #8B4A2B 100%)",
        borderColor: "#6B381C",
        grainColor: "#6B381C"
      };
    } else if (species.includes("linden")) {
      return {
        background: "linear-gradient(135deg, #DEB887 0%, #E6D5AC 50%, #C8B085 100%)",
        borderColor: "#A08A60",
        grainColor: "#A08A60"
      };
    } else {
      return {
        background: "linear-gradient(135deg, #C19A6B 0%, #D2B48C 45%, #967117 100%)",
        borderColor: "#6D5316",
        grainColor: "#6D5316"
      };
    }
  };

  const woodStyle = getWoodTextureStyle();

  // Finish optical sheen mapping
  const getFinishSheenFilter = () => {
    if (studioFinish === "matte-bio") return "contrast(102%) brightness(100%) saturate(105%)";
    if (studioFinish === "raw-tung") return "contrast(115%) brightness(105%) saturate(135%) drop-shadow(0 20px 30px rgba(0,0,0,0.35))";
    if (studioFinish === "smoked-hardwax") return "contrast(125%) brightness(88%) saturate(110%) sepia(25%)";
    return "none";
  };

  return (
    <div className="glass-panel bg-white/95 rounded-3xl border-2 border-[#10B981]/40 p-6 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between">
      {/* Top Header & 3D Camera Angles */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#10B981]/20 mb-8 relative z-10">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#059669] block flex items-center gap-1.5 mb-1">
            <Sparkles className="w-4 h-4 text-[#F59E0B]" />
            <span>Photorealistic 3D Customizer Studio • Live Material Physics</span>
          </span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#0B1E17]">
            Realistic 3D Configuration Stage
          </h3>
          <p className="text-xs text-[#0F231C]/70 mt-1">
            Select an angle below or drag parts from the palette directly onto the 3D model.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 bg-[#E8EFEB] p-1.5 rounded-2xl border border-[#10B981]/30 shadow-inner">
          <button
            type="button"
            onClick={() => setViewCameraMode("3d-perspective")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewCameraMode === "3d-perspective"
                ? "bg-[#064E3B] text-white shadow-md transform scale-[1.02]"
                : "text-[#0B1E17] hover:bg-white/70"
            }`}
          >
            <span>🛋️ 3D Studio Perspective</span>
          </button>
          <button
            type="button"
            onClick={() => setViewCameraMode("front-elevation")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewCameraMode === "front-elevation"
                ? "bg-[#064E3B] text-white shadow-md transform scale-[1.02]"
                : "text-[#0B1E17] hover:bg-white/70"
            }`}
          >
            <span>📐 Front Architecture</span>
          </button>
          <button
            type="button"
            onClick={() => setViewCameraMode("top-grain")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              viewCameraMode === "top-grain"
                ? "bg-[#064E3B] text-white shadow-md transform scale-[1.02]"
                : "text-[#0B1E17] hover:bg-white/70"
            }`}
          >
            <span>🪵 Aerial Grain View</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          REALISTIC 3D STUDIO STAGE & CAMERA VIEWPORT
          ===================================================================== */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragHover(true); }}
        onDragLeave={() => setDragHover(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragHover(false);
          const data = e.dataTransfer.getData("application/json");
          if (data) {
            try {
              const parsed = JSON.parse(data);
              handleDropItem(parsed.type, parsed.id);
            } catch {}
          }
        }}
        onMouseEnter={() => setIsHovering3D(true)}
        onMouseLeave={() => setIsHovering3D(false)}
        className={`relative w-full h-96 sm:h-[450px] rounded-3xl border-2 transition-all duration-500 overflow-hidden flex items-center justify-center p-6 bg-gradient-to-b from-[#FAF8F5] via-[#E8EFEB] to-[#D1FAE5]/30 shadow-inner [perspective:1400px] ${
          dragHover ? "border-[#F59E0B] bg-[#ECFDF5] scale-[1.01]" : "border-[#10B981]/40"
        }`}
      >
        {/* Studio Lighting Backdrop & Radial Spotlights */}
        <div className="absolute inset-0 bg-[radial-gradient(#10B981_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-[#FBBF24]/20 via-[#10B981]/15 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 rounded-full bg-black/10 blur-2xl pointer-events-none" />

        {/* 3D Rotating Stage & Assembly Container */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: viewCameraMode === "3d-perspective"
              ? isHovering3D
                ? "rotateX(14deg) rotateY(-18deg) rotateZ(1deg) scale(1.02)"
                : "rotateX(18deg) rotateY(-14deg) rotateZ(0deg)"
              : viewCameraMode === "front-elevation"
              ? "rotateX(2deg) rotateY(0deg) scale(0.98)"
              : "rotateX(52deg) rotateZ(-12deg) scale(0.95)",
            filter: getFinishSheenFilter()
          }}
          className="relative z-10 w-full max-w-xl mx-auto transition-transform duration-700 ease-out flex flex-col items-center justify-center cursor-pointer"
        >
          {viewCameraMode !== "top-grain" ? (
            /* =================================================================
               3D PERSPECTIVE OR FRONT ELEVATION RENDERING
               ================================================================= */
            <div className="relative w-full flex flex-col items-center [transform-style:preserve-3d]">
              
              {/* Floating Real Photographic Furniture Model Card in 3D Space */}
              <div 
                style={{ transform: "translateZ(30px)" }}
                className="w-full sm:w-11/12 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-white/40 mb-6 flex items-center gap-4 transition-all duration-300 transform group"
              >
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shadow-md flex-shrink-0 relative border-2 border-[#10B981]/30">
                  <img
                    src={currentStyleObj.imageUrl}
                    alt={currentStyleObj.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-1 right-1 bg-[#064E3B] text-[#FDE68A] text-[9px] font-mono font-bold px-1.5 py-0.5 rounded">
                    3D Model
                  </div>
                </div>
                <div className="space-y-1 text-left flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded border border-[#10B981]/20">
                      {currentLogObj.species} • {currentFinishObj.tag}
                    </span>
                    <span className="text-xs font-bold font-mono text-[#0B1E17] bg-[#E8EFEB] px-2 py-0.5 rounded">
                      {currentStyleObj.basePrice}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-base sm:text-lg text-[#0B1E17] line-clamp-1">
                    {currentStyleObj.name}
                  </h4>
                  <p className="text-xs text-[#0F231C]/80 line-clamp-2 italic">
                    Joined with {currentBaseObj.name} + {currentFinishObj.name}
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-[11px] font-bold text-[#064E3B]">
                    <span>📍 Provenance: {currentLogObj.origin}</span>
                  </div>
                </div>
              </div>

              {/* LAYER 1: 3D TIMBER SLAB TOP (With Realistic Grain & Edge Depth) */}
              <div
                style={{
                  background: woodStyle.background,
                  borderBottom: `14px solid ${woodStyle.borderColor}`,
                  borderRight: `8px solid ${woodStyle.borderColor}`,
                  transform: "translateZ(50px)"
                }}
                className="relative w-full sm:w-11/12 h-20 sm:h-24 rounded-2xl shadow-2xl flex items-center justify-between px-6 sm:px-8 transition-all duration-500 cursor-pointer group"
              >
                {/* Wood Grain Overlay Physics */}
                <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#000000_2px,transparent_2px)] [background-size:12px_12px] rounded-2xl pointer-events-none" />
                <div className="absolute inset-x-0 top-0 h-2 bg-white/25 rounded-t-2xl pointer-events-none" />

                <div className="flex flex-col relative z-10 text-white drop-shadow-md text-left">
                  <span className="font-serif font-bold text-sm sm:text-lg tracking-wide flex items-center gap-2">
                    <span>🪵 {currentLogObj.name}</span>
                    <span className="text-[10px] font-mono bg-black/50 text-[#FDE68A] px-2 py-0.5 rounded-full border border-white/20">
                      NFC: {currentLogObj.passportId}
                    </span>
                  </span>
                  <span className="text-[11px] text-white/90 font-mono mt-0.5">
                    Surface: {currentFinishObj.name} ({currentFinishObj.tag})
                  </span>
                </div>

                {/* LAYER 2: 3D EMBEDDED BRASS MEDALLION IN 3D SPACE */}
                <div
                  style={{ transform: "translateZ(25px)" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    const next = prompt("Customize your 3D engraved brass medallion text:", studioEngraving);
                    if (next !== null) setStudioEngraving(next);
                  }}
                  title="Click to customize engraved brass medallion"
                  className="relative z-20 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FFFBEB] via-[#FBBF24] to-[#B45309] text-[#0B1E17] font-mono font-extrabold text-xs shadow-2xl border-2 border-[#92400E] max-w-[180px] truncate hover:scale-105 transition-transform flex items-center gap-1.5 group-hover:ring-2 ring-white/50"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#92400E] flex-shrink-0" />
                  <span className="truncate">{studioEngraving || "PROVENANCE PLAQUE"}</span>
                </div>
              </div>

              {/* LAYER 3: REALISTIC ARCHITECTURAL JOINERY LEGS IN 3D SPACE */}
              <div 
                style={{ transform: "translateZ(15px)" }}
                className="w-4/5 flex justify-between px-8 sm:px-14 -mt-3 relative z-0" 
                title={`Active Base Architecture: ${currentBaseObj.name}`}
              >
                {studioBase === "trestle-steel" && (
                  <>
                    <div className="w-8 h-44 bg-gradient-to-b from-gray-700 via-gray-900 to-black rounded-b-xl transform -skew-x-12 shadow-2xl border-r-4 border-gray-600 flex flex-col items-center justify-center text-[9px] font-mono text-white/70 font-bold">
                      <span>STEEL</span><span>X-BEAM</span>
                    </div>
                    <div className="w-8 h-44 bg-gradient-to-b from-gray-700 via-gray-900 to-black rounded-b-xl transform skew-x-12 shadow-2xl border-l-4 border-gray-600 flex flex-col items-center justify-center text-[9px] font-mono text-white/70 font-bold">
                      <span>STEEL</span><span>X-BEAM</span>
                    </div>
                  </>
                )}
                {studioBase === "hardwood-carved" && (
                  <>
                    <div 
                      style={{ background: woodStyle.background }}
                      className="w-10 h-44 rounded-b-2xl border-4 border-[#5C4033] shadow-2xl flex flex-col items-center justify-between py-3 text-white text-[10px] font-serif font-bold drop-shadow-md"
                    >
                      <span>🪵</span><span>Mortise</span><span>Leg</span>
                    </div>
                    <div 
                      style={{ background: woodStyle.background }}
                      className="w-10 h-44 rounded-b-2xl border-4 border-[#5C4033] shadow-2xl flex flex-col items-center justify-between py-3 text-white text-[10px] font-serif font-bold drop-shadow-md"
                    >
                      <span>🪵</span><span>Tenon</span><span>Leg</span>
                    </div>
                  </>
                )}
                {studioBase === "ebonized-pedestal" && (
                  <>
                    <div className="w-14 h-44 bg-gradient-to-r from-black via-gray-800 to-black rounded-b-3xl shadow-2xl border-2 border-gray-700 flex items-center justify-center text-[9px] text-gray-300 font-mono font-bold">
                      COLUMN
                    </div>
                    <div className="w-14 h-44 bg-gradient-to-r from-black via-gray-800 to-black rounded-b-3xl shadow-2xl border-2 border-gray-700 flex items-center justify-center text-[9px] text-gray-300 font-mono font-bold">
                      COLUMN
                    </div>
                  </>
                )}
                {studioBase === "civic-anchor" && (
                  <>
                    <div className="w-16 h-44 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-600 rounded-b-2xl shadow-2xl border-4 border-gray-200 flex flex-col items-center justify-center font-mono text-[9px] text-gray-900 font-extrabold">
                      <span>CIVIC</span><span>ANCHOR</span>
                    </div>
                    <div className="w-16 h-44 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-600 rounded-b-2xl shadow-2xl border-4 border-gray-200 flex flex-col items-center justify-center font-mono text-[9px] text-gray-900 font-extrabold">
                      <span>CIVIC</span><span>ANCHOR</span>
                    </div>
                  </>
                )}
              </div>

              {/* LAYER 4: STUDIO DIFFUSED FLOOR SHADOW PLANE */}
              <div 
                style={{ transform: "rotateX(80deg) translateZ(-60px)" }}
                className="w-11/12 h-16 rounded-full bg-black/45 blur-2xl -mt-6"
              />
            </div>
          ) : (
            /* =================================================================
               TOP-DOWN WOOD GRAIN & AERIAL PROVENANCE PERSPECTIVE
               ================================================================= */
            <div 
              style={{
                background: woodStyle.background,
                border: `16px solid ${woodStyle.borderColor}`
              }}
              className="relative w-full max-w-lg h-64 sm:h-72 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8 transition-all duration-500 overflow-hidden text-white"
            >
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#000000_3px,transparent_3px)] [background-size:20px_20px] pointer-events-none" />
              <div className="absolute top-0 inset-x-0 h-4 bg-white/30 rounded-t-2xl pointer-events-none" />
              
              <div className="text-center relative z-10 space-y-3 bg-black/45 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-2xl max-w-sm">
                <span className="text-[11px] uppercase tracking-widest font-mono font-bold px-3 py-1 rounded-full bg-white/15 text-[#FDE68A] border border-white/20 block w-fit mx-auto">
                  🪵 TOP-DOWN TIMBER GRAIN PERSPECTIVE
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl font-extrabold text-white drop-shadow-md">
                  {currentLogObj.species}
                </h4>
                <p className="text-xs font-mono text-[#A7F3D0]">
                  📍 Salvaged Origin: {currentLogObj.origin} ({currentLogObj.city})
                </p>
                <div 
                  onClick={(e) => {
                    e.stopPropagation();
                    const next = prompt("Customize brass medallion text:", studioEngraving);
                    if (next !== null) setStudioEngraving(next);
                  }}
                  className="inline-block mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FFFBEB] via-[#FBBF24] to-[#B45309] text-[#0B1E17] font-mono font-black text-xs shadow-xl border border-yellow-600 cursor-pointer hover:scale-105 transition-transform"
                >
                  ⚜️ Click to Engrave Brass Medallion: "{studioEngraving || "PROVENANCE EDITION"}"
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drag Drop & Sheen Status Floating Badges */}
        <div className="absolute bottom-4 left-6 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-[#0B1E17] border border-[#10B981]/30 shadow-md flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
          <span>Optical Sheen: {currentFinishObj.name}</span>
        </div>

        <div className="absolute bottom-4 right-6 bg-[#064E3B] text-[#FDE68A] px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5">
          <span>💡 Tip: Drag parts from the palette below right onto this 3D model!</span>
        </div>
      </div>

      {/* =====================================================================
          INTERACTIVE 3D PALETTE BAR (SELECT OR DRAG-AND-DROP TO EQUIP)
          ===================================================================== */}
      <div className="mt-8 pt-6 border-t border-[#10B981]/25">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#064E3B] flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#D97706]" />
            <span>Interactive Material Palette: Click or Drag to Equip in 3D</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTabLayer("slabs")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTabLayer === "slabs" ? "bg-[#064E3B] text-white shadow-md transform scale-[1.03]" : "bg-[#E8EFEB] text-[#0B1E17] hover:bg-white"
              }`}
            >
              🪵 Timber Slabs (5)
            </button>
            <button
              type="button"
              onClick={() => setActiveTabLayer("legs")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTabLayer === "legs" ? "bg-[#064E3B] text-white shadow-md transform scale-[1.03]" : "bg-[#E8EFEB] text-[#0B1E17] hover:bg-white"
              }`}
            >
              📐 Joinery Legs (4)
            </button>
            <button
              type="button"
              onClick={() => setActiveTabLayer("finishes")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTabLayer === "finishes" ? "bg-[#064E3B] text-white shadow-md transform scale-[1.03]" : "bg-[#E8EFEB] text-[#0B1E17] hover:bg-white"
              }`}
            >
              ✨ Bio-Oil Finishes (3)
            </button>
            <button
              type="button"
              onClick={() => setActiveTabLayer("styles")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTabLayer === "styles" ? "bg-[#064E3B] text-white shadow-md transform scale-[1.03]" : "bg-[#E8EFEB] text-[#0B1E17] hover:bg-white"
              }`}
            >
              🛋️ Blueprints (6)
            </button>
          </div>
        </div>

        {/* Part Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
          {activeTabLayer === "slabs" &&
            PROVENANCE_PRODUCTS.slice(0, 5).map((log) => {
              const isSelected = studioLog === log.id;
              return (
                <div
                  key={log.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("application/json", JSON.stringify({ type: "log", id: log.id }));
                  }}
                  onClick={() => setStudioLog(log.id)}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isSelected
                      ? "bg-gradient-to-br from-[#0B1E17] to-[#064E3B] text-white border-[#10B981] scale-[1.02]"
                      : "bg-[#F4F8F5] text-[#0B1E17] border-[#10B981]/25 hover:bg-white hover:border-[#10B981]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-mono text-[#FBBF24] font-bold truncate">{log.species}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />}
                  </div>
                  <span className="text-xs font-bold truncate">{log.name.split(' ')[0]} Slab</span>
                  <span className="text-[10px] text-[#A7F3D0] font-mono mt-1 block">🔒 {log.carbonLocked.split(' ')[0]} kg CO₂</span>
                </div>
              );
            })}

          {activeTabLayer === "legs" &&
            STUDIO_BASES.map((base) => {
              const isSelected = studioBase === base.id;
              return (
                <div
                  key={base.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("application/json", JSON.stringify({ type: "base", id: base.id }));
                  }}
                  onClick={() => setStudioBase(base.id)}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isSelected
                      ? "bg-gradient-to-br from-[#0B1E17] to-[#064E3B] text-white border-[#10B981] scale-[1.02]"
                      : "bg-[#F4F8F5] text-[#0B1E17] border-[#10B981]/25 hover:bg-white hover:border-[#10B981]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold uppercase text-[#FBBF24]">{base.tag.split(' ')[0]}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />}
                  </div>
                  <span className="text-xs font-bold truncate">{base.name.split('(')[0]}</span>
                  <span className="text-[10px] text-[#A7F3D0] font-mono mt-1 block">Architectural Joinery</span>
                </div>
              );
            })}

          {activeTabLayer === "finishes" &&
            STUDIO_FINISHES.map((finish) => {
              const isSelected = studioFinish === finish.id;
              return (
                <div
                  key={finish.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("application/json", JSON.stringify({ type: "finish", id: finish.id }));
                  }}
                  onClick={() => setStudioFinish(finish.id)}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isSelected
                      ? "bg-gradient-to-br from-[#0B1E17] to-[#064E3B] text-white border-[#10B981] scale-[1.02]"
                      : "bg-[#F4F8F5] text-[#0B1E17] border-[#10B981]/25 hover:bg-white hover:border-[#10B981]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold uppercase text-[#FBBF24]">{finish.tag}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />}
                  </div>
                  <span className="text-xs font-bold truncate">{finish.name.split('•')[0]}</span>
                  <span className="text-[10px] text-[#A7F3D0] font-mono mt-1 block">Zero-VOC Sealer</span>
                </div>
              );
            })}

          {activeTabLayer === "styles" &&
            STUDIO_STYLES.map((st) => {
              const isSelected = studioStyle === st.id;
              return (
                <div
                  key={st.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("application/json", JSON.stringify({ type: "style", id: st.id }));
                  }}
                  onClick={() => setStudioStyle(st.id)}
                  className={`p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isSelected
                      ? "bg-gradient-to-br from-[#0B1E17] to-[#064E3B] text-white border-[#10B981] scale-[1.02]"
                      : "bg-[#F4F8F5] text-[#0B1E17] border-[#10B981]/25 hover:bg-white hover:border-[#10B981]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-mono text-[#FBBF24] font-bold truncate">{st.basePrice}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#FBBF24] flex-shrink-0" />}
                  </div>
                  <span className="text-xs font-bold truncate">{st.name.split(' ')[0]} Suite</span>
                  <span className="text-[10px] text-[#A7F3D0] font-mono mt-1 block">{st.category.split(' ')[0]}</span>
                </div>
              );
            })}
        </div>
      </div>

      {/* Carbon Sequestered Badge & Action CTA */}
      <div className="mt-8 pt-5 border-t border-[#10B981]/25 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#064E3B] text-[#FBBF24] flex items-center justify-center font-bold text-xl shadow-lg flex-shrink-0">
            🔒
          </div>
          <div>
            <span className="text-xs uppercase font-bold text-[#064E3B] block">Guaranteed Circular Storage</span>
            <span className="text-base sm:text-lg font-extrabold text-[#0B1E17] font-mono">
              {currentLogObj.carbonLocked} Sequestered
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
          <div className="text-right">
            <span className="text-xs text-[#0F231C]/70 block font-bold">Estimated Base Price</span>
            <span className="font-serif text-2xl font-bold text-[#064E3B]">{currentStyleObj.basePrice}</span>
          </div>
          <button
            onClick={onReserve}
            className="py-4 px-8 rounded-full bg-gradient-to-r from-[#064E3B] via-[#059669] to-[#10B981] text-white font-serif font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl shadow-[#064E3B]/30 hover:from-[#059669] hover:to-[#064E3B] transition-all cursor-pointer flex items-center gap-2.5 transform hover:-translate-y-0.5 flex-shrink-0"
          >
            <span>Lock & Reserve 3D Design</span>
            <ArrowRight className="w-5 h-5 text-[#FDE68A]" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   MAIN APPLICATION COMPONENT
   ========================================================================== */

export default function App() {
  // Navigation & UI State
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Journey Section State
  const [activeStage, setActiveStage] = useState(0);
  const [autoPlayJourney, setAutoPlayJourney] = useState(false);
  const [showRealLifeExample, setShowRealLifeExample] = useState(true);
  
  // Stakeholder Section State
  const [activeStakeholderMatrixModalOpen, setActiveStakeholderMatrixModalOpen] = useState(false);

  // Impact Section State (Economic vs Sustainability Graphs)
  const [activeImpactTab, setActiveImpactTab] = useState("all"); // 'all' | 'economic' | 'sustainability'

  // Roadmap & WBS State
  const [activeWbsTab, setActiveWbsTab] = useState("all");
  const [activeNetworkModalOpen, setActiveNetworkModalOpen] = useState(false);
  
  // Contact Form & Modal State
  const [contactAudience, setContactAudience] = useState("municipality");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    city: "",
    treeSpecies: "",
    message: ""
  });
  
  // Homeowner Modal State (Direct CTA trigger)
  const [treeRemovalModalOpen, setTreeRemovalModalOpen] = useState(false);

  // Bespoke Furniture Customizer Studio State
  const [activeStudioTab, setActiveStudioTab] = useState("catalog"); // 'catalog' | 'customizer'
  const [selectedCatalogItem, setSelectedCatalogItem] = useState(READY_CATALOG_ITEMS[0]);
  const [studioStyle, setStudioStyle] = useState("table");
  const [studioLog, setStudioLog] = useState("linden-bench");
  const [studioBase, setStudioBase] = useState("trestle-steel");
  const [studioFinish, setStudioFinish] = useState("tung-oil-live");
  const [studioEngraving, setStudioEngraving] = useState("PARIS OAK 2025 • HEIRLOOM EDITION");
  const [commissionModalOpen, setCommissionModalOpen] = useState(false);
  const [commissionSubmitted, setCommissionSubmitted] = useState(false);

  // Scroll Header Listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Journey Auto-Play Interval
  useEffect(() => {
    let interval;
    if (autoPlayJourney) {
      interval = setInterval(() => {
        setActiveStage((prev) => (prev + 1) % JOURNEY_STAGES.length);
      }, 4500);
    }
    return () => clearInterval(interval);
  }, [autoPlayJourney]);

  // Flowy Scroll Reveal IntersectionObserver (Inspired by photoyoshi.com)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("flow-in-view");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const elements = document.querySelectorAll("[data-flow]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeStudioTab, activeWbsTab]);

  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (id === 'provenance') {
      setActiveStudioTab('catalog');
      const element = document.getElementById('studio');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", organization: "", city: "", treeSpecies: "", message: "" });
    }, 5000);
  };

  const filteredWbs = activeWbsTab === "all"
    ? WBS_PACKAGES
    : WBS_PACKAGES.filter(w => w.id === activeWbsTab);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1D211C] flex flex-col font-sans">
      
      {/* =====================================================================
          STICKY HEADER & NAVIGATION
          ===================================================================== */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/85 backdrop-blur-xl border-b border-[#10B981]/20 shadow-md py-3' 
          : 'bg-[#F4F8F5]/90 backdrop-blur-md py-5 border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a 
            href="#top" 
            onClick={(e) => { e.preventDefault(); scrollToSection('top'); }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <TreeEmblem className="w-9 h-9 transition-transform duration-500 group-hover:rotate-12" />
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#0B1E17] leading-none">
                Second Life <span className="text-[#D97706] font-normal italic">for</span> Urban Trees
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#059669] font-semibold mt-0.5">
                Circular Timber Initiative • Team: Ade, Gagan, Tofael, Filip
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 sm:gap-2 text-sm font-medium text-[#0F231C]">
            <button onClick={() => scrollToSection('explanation')} className="px-3 py-1.5 rounded-full bg-[#10B981]/15 text-[#064E3B] font-bold hover:bg-[#10B981]/25 transition-all cursor-pointer border border-[#10B981]/30">
              Overview & SDGs
            </button>
            <button onClick={() => scrollToSection('journey')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              The Journey
            </button>
            <button onClick={() => scrollToSection('stakeholders')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer font-bold text-[#064E3B]">
              Stakeholders
            </button>
            <button onClick={() => scrollToSection('impact')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer font-bold text-[#064E3B]">
              Impact Graphs
            </button>
            <button onClick={() => scrollToSection('studio')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              Custom Studio ✨
            </button>
            <button onClick={() => scrollToSection('provenance')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              Tree Passports
            </button>
            <button onClick={() => scrollToSection('roadmap')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              WBS & Budget
            </button>
            <button onClick={() => scrollToSection('about')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              Team & Comms
            </button>
            <button onClick={() => scrollToSection('contact')} className="px-3 py-1.5 rounded-full hover:bg-[#10B981]/10 hover:text-[#059669] transition-all cursor-pointer">
              Contact
            </button>
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => scrollToSection('studio')}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#064E3B] to-[#059669] text-[#ECFDF5] text-xs sm:text-sm font-semibold hover:from-[#059669] hover:to-[#10B981] shadow-lg shadow-[#059669]/20 hover:shadow-[#10B981]/30 transition-all duration-300 cursor-pointer flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>Design Furniture</span>
              <Sparkles className="w-4 h-4 text-[#FDE68A]" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#064E3B] hover:bg-[#10B981]/15 rounded-xl transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white/95 backdrop-blur-2xl border-b border-[#10B981]/20 px-6 py-6 shadow-2xl animate-fadeIn">
            <div className="flex flex-col gap-3 text-base font-medium text-[#0B1E17]">
              <button onClick={() => scrollToSection('explanation')} className="text-left py-2 px-3 rounded-xl bg-[#ECFDF5] text-[#064E3B] font-bold border border-[#10B981]/30 transition-colors">Project Overview & SDGs (First Page)</button>
              <button onClick={() => scrollToSection('journey')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">The Journey of a Tree</button>
              <button onClick={() => scrollToSection('stakeholders')} className="text-left py-2 px-3 rounded-xl bg-[#10B981]/15 text-[#064E3B] font-bold transition-colors">Beneficiaries & Stakeholders</button>
              <button onClick={() => scrollToSection('impact')} className="text-left py-2 px-3 rounded-xl bg-[#10B981]/15 text-[#064E3B] font-bold transition-colors">Expected Impact Graphs (Economic & Health)</button>
              <button onClick={() => scrollToSection('studio')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">✨ Bespoke Customizer Studio</button>
              <button onClick={() => scrollToSection('provenance')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">Provenance Showcase (Tree Passports)</button>
              <button onClick={() => scrollToSection('roadmap')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">WBS Roadmap & Financial Budget (€4.5k–8.5k)</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">Founding Team (Ade, Gagan, Tofael, Filip) & Comms Plan</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-2 px-3 rounded-xl hover:bg-[#10B981]/10 hover:text-[#059669] transition-colors">Contact & Inquiries</button>
              <div className="pt-4 border-t border-[#10B981]/15 flex flex-col gap-3 mt-2">
                <button
                  onClick={() => { setTreeRemovalModalOpen(true); setMobileMenuOpen(false); }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-bold text-center shadow-lg shadow-[#F59E0B]/25"
                >
                  Remove My Tree (Service)
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3.5 rounded-xl bg-[#064E3B] text-[#ECFDF5] font-bold text-center shadow-lg shadow-[#064E3B]/25"
                >
                  Partner With Us
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          HERO SECTION (Bold Statement + Priority Audience CTAs)
          ===================================================================== */}
      <section id="top" className="relative overflow-hidden pt-14 pb-28 md:pt-24 md:pb-36 bg-gradient-to-b from-[#E8EFEB] via-[#F4F8F5] to-[#F4F8F5]">
        {/* Ambient Glowing Orbs */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#10B981]/15 to-transparent blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute top-1/4 left-0 -ml-40 w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#F59E0B]/15 to-transparent blur-3xl pointer-events-none animate-float-medium" />
        <div className="absolute bottom-10 right-1/3 w-[400px] h-[400px] rounded-full bg-gradient-to-t from-[#059669]/10 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            
            {/* EU & Circular Economy Alignment Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#10B981]/25 text-[#064E3B] text-xs sm:text-sm font-semibold mb-8 shadow-md animate-float">
              <Sparkles className="w-4 h-4 text-[#F59E0B]" />
              <span>Aligned with EU Green Deal, CEAP & SDGs 11, 12, 13, 15</span>
            </div>

            {/* Bold Primary Statement */}
            <h1 data-flow="up" className="flow-reveal-up font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0B1E17] leading-[1.12] mb-6">
              Every felled city tree deserves a <span className="text-gradient-amber italic underline decoration-[#10B981]/40 decoration-wavy underline-offset-8">second life</span>.
            </h1>

            {/* Subtitle & Value Proposition */}
            <p data-flow="up" className="flow-reveal-up flow-delay-100 text-lg sm:text-xl md:text-2xl text-[#0F231C]/85 leading-relaxed max-w-3xl mx-auto font-normal mb-12">
              As urban trees are removed, valuable timber is often thrown away or reduced to firewood. We connect municipalities, arborists, sawmills, and regional makers into <span className="font-semibold text-[#0B1E17] bg-[#10B981]/10 px-2 py-0.5 rounded-md">one circular value chain</span> to craft locally made, high-value furniture for schools, parks, and homes.
            </p>

            {/* THREE PRIMARY AUDIENCE CTAS (In Priority Order) */}
            <div data-flow="up" className="flow-reveal-up flow-delay-200 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto mb-16">
              
              {/* CTA 1: Municipalities */}
              <button
                onClick={() => {
                  setContactAudience('municipality');
                  scrollToSection('stakeholders');
                }}
                className="p-6 rounded-3xl bg-[#064E3B] text-[#ECFDF5] hover:bg-[#0B1E17] shadow-xl hover:shadow-2xl shadow-[#064E3B]/20 transition-all duration-400 flex flex-col items-center text-center group cursor-pointer border border-[#10B981]/30 transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F59E0B]/20 flex items-center justify-center mb-4 text-[#FBBF24] group-hover:scale-110 transition-transform shadow-inner">
                  <Building2 className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-wider font-bold text-[#FBBF24] mb-1.5">1. For Municipalities</span>
                <span className="font-serif text-lg font-bold text-white group-hover:text-[#FBBF24] transition-colors">Partner With Us</span>
                <span className="text-xs text-[#A7F3D0] mt-2.5 leading-relaxed">Zero tipping costs & verified SDG impact metrics</span>
              </button>

              {/* CTA 2: Homeowners */}
              <button
                onClick={() => setTreeRemovalModalOpen(true)}
                className="p-6 rounded-3xl bg-gradient-to-br from-[#D97706] to-[#B45309] text-white hover:from-[#B45309] hover:to-[#92400E] shadow-xl hover:shadow-2xl shadow-[#D97706]/20 transition-all duration-400 flex flex-col items-center text-center group cursor-pointer border border-[#FDE68A]/30 transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform shadow-inner">
                  <Home className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-wider font-bold text-[#FDE68A] mb-1.5">2. For Homeowners</span>
                <span className="font-serif text-lg font-bold text-white transition-colors">Remove My Tree</span>
                <span className="text-xs text-[#FEF3C7] mt-2.5 leading-relaxed">Salvage your garden tree into heirloom timber</span>
              </button>

              {/* CTA 3: Citizens & Buyers */}
              <button
                onClick={() => scrollToSection('studio')}
                className="p-6 rounded-3xl glass-card text-[#0B1E17] hover:bg-white shadow-lg hover:shadow-2xl transition-all duration-400 flex flex-col items-center text-center group cursor-pointer border-2 border-[#10B981]/25 transform hover:-translate-y-2"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#064E3B]/10 flex items-center justify-center mb-4 text-[#059669] group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-wider font-bold text-[#059669] mb-1.5">3. For Citizens & Buyers</span>
                <span className="font-serif text-lg font-bold text-[#0B1E17] group-hover:text-[#059669] transition-colors">Customize Furniture</span>
                <span className="text-xs text-[#0F231C]/70 mt-2.5 leading-relaxed">Pair felled city trees with bespoke joinery</span>
              </button>
            </div>

            {/* Quick Pilot Target Highlights Banner */}
            <div className="pt-8 border-t border-[#10B981]/15 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs sm:text-sm text-[#0F231C]/80">
              <div className="flex items-center gap-2 bg-white/60 px-3.5 py-1.5 rounded-full border border-[#10B981]/10">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span><strong className="text-[#0B1E17] font-semibold">100%</strong> Cascading Wood Valorization</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 px-3.5 py-1.5 rounded-full border border-[#10B981]/10">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span><strong className="text-[#0B1E17] font-semibold">&lt; €8,500</strong> Replicable Setup</span>
              </div>
              <div className="flex items-center gap-2 bg-white/60 px-3.5 py-1.5 rounded-full border border-[#10B981]/10">
                <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                <span><strong className="text-[#0B1E17] font-semibold">4 Pillars:</strong> Sustainability, Teamwork, Innovation, Impact</span>
              </div>
            </div>

          </div>
        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Explanation (#explanation) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C150,90 350,-40 500,50 C650,140 900,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          PROJECT EXPLANATION & SDG FRAMEWORK (#explanation - FIRST PAGE)
          ===================================================================== */}
      <section id="explanation" className="relative py-20 md:py-32 bg-[#FAF8F5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span data-flow="up" className="flow-reveal-up text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25 block w-max mx-auto mb-3 shadow-2xs">
              Project Overview & Framework
            </span>
            <h2 data-flow="up" className="flow-reveal-up flow-delay-100 font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-4">
              What Our Project Is: Aim, Objectives & SDGs
            </h2>
            <p data-flow="up" className="flow-reveal-up flow-delay-200 text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
              We turn urban tree removals into a replicable circular model that creates green local value chains, locks urban carbon, and directly supports European sustainability targets.
            </p>
          </div>

          {/* PART 1: Aim & Objectives Grid (From Image 2) */}
          <div data-flow="up" className="flow-reveal-up flow-delay-300 mb-20">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#064E3B] mb-8 text-center flex items-center justify-center gap-2.5">
              <Sparkles className="w-6 h-6 text-[#D97706]" />
              <span>Aim & Objectives</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              
              {/* Box 1: Mission */}
              <div className="p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-xl text-[#064E3B]">Mission</h4>
                    <span className="text-[10px] font-mono uppercase bg-[#064E3B] text-white px-2.5 py-1 rounded-md font-bold">Core Purpose</span>
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Give trees a second life</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Reduce environmental waste</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Recycle an urban resource</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Box 2: Vision */}
              <div className="p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-xl text-[#064E3B]">Vision</h4>
                    <span className="text-[10px] font-mono uppercase bg-[#064E3B] text-white px-2.5 py-1 rounded-md font-bold">Long-Term Horizon</span>
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Greener circular cities</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Sustainable urban resource</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Long-term public benefits</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Box 3: Values */}
              <div className="p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-xl text-[#064E3B]">Values</h4>
                    <span className="text-[10px] font-mono uppercase bg-[#064E3B] text-white px-2.5 py-1 rounded-md font-bold">Guiding Tenets</span>
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Environmental sustainability</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Collaborative partnerships</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Innovation and community</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Box 4: Objectives */}
              <div className="p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-xl text-[#064E3B]">Objectives</h4>
                    <span className="text-[10px] font-mono uppercase bg-[#064E3B] text-white px-2.5 py-1 rounded-md font-bold">Key Milestones</span>
                  </div>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Transform timber furniture</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Support local businesses</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#059669] flex-shrink-0 mt-0.5" />
                      <span>Replicable circular model</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* PART 2: Project Framework & SDGs Followed Chain (From Image 1) */}
          <div data-flow="up" className="flow-reveal-up mb-20">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#064E3B] mb-8 text-center flex items-center justify-center gap-2.5">
              <CheckCircle2 className="w-6 h-6 text-[#10B981]" />
              <span>The Strategic Problem-to-Impact Chain</span>
            </h3>

            {/* 4 Connected Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              
              {/* Card 1: The Problem */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-lg text-[#064E3B]">The Problem</h4>
                    <span className="w-7 h-7 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center">01</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Urban wood wasted</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Low-value wood use</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Linear cut-discard model</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span>Lost community model</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 2: EU Green */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-lg text-[#064E3B]">EU Green</h4>
                    <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center">02</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Urban wood to products</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Supports EU GREEN goals</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Builds local low-carbon value chains</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Connects cities, SMEs and citizens</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 3: SDGs */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-lg text-[#064E3B]">SDGs</h4>
                    <span className="w-7 h-7 rounded-full bg-emerald-200 text-[#064E3B] font-bold text-xs flex items-center justify-center">03</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-[#D97706] font-bold">•</span>
                      <span><strong>SDG 11:</strong> Sustainable cities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D97706] font-bold">•</span>
                      <span><strong>SDG 12:</strong> Circular production</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D97706] font-bold">•</span>
                      <span><strong>SDG 13:</strong> Climate action</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#D97706] font-bold">•</span>
                      <span><strong>SDG 15:</strong> Life on land</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Card 4: Supporting causes */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#D1FAE5]/60 border-2 border-[#10B981]/40 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#10B981]/25">
                    <h4 className="font-serif font-bold text-lg text-[#064E3B]">Supporting causes</h4>
                    <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center">04</span>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0B1E17] font-medium">
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Promotes circular economy</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Reduces landfill waste</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#059669] font-bold">•</span>
                      <span>Creates local jobs</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>



        </div>

        {/* Organic Flow SVG Wave Divider transitioning into The Journey (#journey) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#F4F8F5]">
            <path d="M0,0 C200,80 400,-30 650,60 C900,150 1100,20 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          THE JOURNEY OF A TREE (CENTERPIECE: Interactive 5-Stage Sequence)
          ===================================================================== */}
      <section id="journey" className="relative py-20 md:py-32 bg-[#F4F8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span data-flow="up" className="flow-reveal-up text-xs uppercase font-bold tracking-widest text-[#059669] bg-[#10B981]/15 px-4 py-1.5 rounded-full border border-[#10B981]/25 block w-max mx-auto mb-3 shadow-2xs">
              The Circular Value Chain
            </span>
            <h2 data-flow="up" className="flow-reveal-up flow-delay-100 font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-4">
              The Journey of a Tree
            </h2>
            <p data-flow="up" className="flow-reveal-up flow-delay-200 text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
              From aging street timber to permanent civic landmark. Follow our 5-stage interactive supply chain that preserves urban carbon and regional craftsmanship.
            </p>

            <div data-flow="up" className="flow-reveal-up flow-delay-300 mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => setAutoPlayJourney(!autoPlayJourney)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold border transition-all duration-300 cursor-pointer shadow-sm ${
                  autoPlayJourney
                    ? 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white border-[#F59E0B] shadow-[#F59E0B]/30'
                    : 'bg-white/80 text-[#064E3B] border-[#10B981]/30 hover:bg-[#10B981]/15 hover:border-[#10B981]/50'
                }`}
              >
                {autoPlayJourney ? <Pause className="w-3.5 h-3.5 fill-current animate-pulse" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{autoPlayJourney ? 'Auto-Playing Sequence (Pause)' : 'Auto-Play Journey Sequence'}</span>
              </button>
            </div>
          </div>

          {/* Flowing Timeline Progress Bar */}
          <div data-flow="up" className="flow-reveal-up relative mb-8 hidden sm:block">
            <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-[#E8EFEB] -translate-y-1/2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#10B981] via-[#F59E0B] to-[#D97706] transition-all duration-700 rounded-full"
                style={{ width: `${((activeStage + 1) / JOURNEY_STAGES.length) * 100}%` }}
              />
            </div>
          </div>

          {/* 5-Stage Interactive Tabs */}
          <div data-flow="up" className="flow-reveal-up flow-delay-100 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 mb-12 relative z-10">
            {JOURNEY_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => { setActiveStage(idx); setAutoPlayJourney(false); }}
                  className={`p-4 sm:p-5 rounded-2xl text-left transition-all duration-400 cursor-pointer border relative flex flex-col justify-between overflow-hidden ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white border-[#10B981] shadow-xl shadow-[#064E3B]/25 -translate-y-2'
                      : 'glass-card text-[#0B1E17] hover:border-[#10B981]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg transition-colors ${
                      isSelected ? 'bg-[#F59E0B] text-[#0B1E17]' : 'bg-[#10B981]/15 text-[#064E3B]'
                    }`}>
                      Stage 0{stage.id}
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-[#FBBF24]" />}
                  </div>
                  <span className={`font-serif font-bold text-sm sm:text-base leading-tight break-words ${
                    isSelected ? 'text-white' : 'text-[#0B1E17]'
                  }`}>
                    {stage.title.split('. ')[1]}
                  </span>
                  <span className={`text-xs mt-1.5 font-semibold leading-snug break-words ${
                    isSelected ? 'text-[#A7F3D0]' : 'text-[#D97706]'
                  }`}>
                    {stage.stat}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Panel */}
          {(() => {
            const current = JOURNEY_STAGES[activeStage];
            const SvgComponent = current.svg;
            return (
              <div data-flow="up" className="flow-reveal-up flow-delay-200 glass-panel bg-white/90 backdrop-blur-2xl rounded-3xl border-2 border-[#10B981]/25 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all duration-500">
                
                {/* Left Column: Custom Inline SVG Illustration with horizontal sliding entrance */}
                <div key={`left-${activeStage}`} className="animate-slide-left lg:col-span-7 bg-gradient-to-br from-[#E8EFEB] to-[#ECFDF5] p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#10B981]/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D97706] text-white text-xs font-bold tracking-wide shadow-md">
                      <span>STAGE {current.id} OF 5</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#064E3B] bg-white px-3.5 py-1.5 rounded-xl border border-[#10B981]/30 shadow-sm">
                      {current.stat}
                    </span>
                  </div>

                  <div className="my-auto py-6 flex items-center justify-center max-h-[360px] overflow-hidden transform hover:scale-102 transition-transform duration-500">
                    <SvgComponent />
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#10B981]/20 flex items-center justify-between text-xs text-[#064E3B] font-medium">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                      Verified Circular Chain of Custody
                    </span>
                    <span>Click tabs or arrows to navigate</span>
                  </div>
                </div>

                {/* Right Column: Deep-Dive Details & Specifications with horizontal sliding entrance */}
                <div key={`right-${activeStage}`} className="animate-slide-right lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-white/80">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
                      Stage {current.id} Deep Dive
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17] mt-1 mb-2">
                      {current.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#D97706] mb-4">
                      {current.subtitle}
                    </p>
                    <p className="text-base text-[#0F231C]/85 leading-relaxed mb-6 bg-[#ECFDF5] p-4 rounded-2xl border border-[#10B981]/20 shadow-inner">
                      {current.caption}
                    </p>

                    <div className="space-y-4 text-sm">
                      <div className="p-4 rounded-2xl bg-white border border-[#10B981]/20 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 font-bold text-[#0B1E17] mb-1.5">
                          <Sliders className="w-4 h-4 text-[#D97706]" />
                          <span>In-Depth Technical Process</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#0F231C]/80 leading-relaxed">
                          {current.details.process}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#064E3B]/5 border border-[#064E3B]/20 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 font-bold text-[#064E3B] mb-1.5">
                          <Trees className="w-4 h-4 text-[#064E3B]" />
                          <span>Carbon Stock & Climate Benefit</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#064E3B] font-medium leading-relaxed">
                          {current.details.carbonImpact}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#F59E0B]/5 border border-[#F59E0B]/20 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-2 font-bold text-[#D97706] mb-1.5">
                          <QrCode className="w-4 h-4 text-[#D97706]" />
                          <span>Digital Chain of Custody Step</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#B45309] leading-relaxed">
                          {current.details.custodyStep}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#10B981]/15 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setActiveStage((prev) => (prev - 1 + JOURNEY_STAGES.length) % JOURNEY_STAGES.length);
                        setAutoPlayJourney(false);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#E8EFEB] hover:bg-[#D1FAE5] text-xs font-bold text-[#064E3B] transition-colors cursor-pointer flex items-center gap-1.5"
                    >
                      <span>← Previous Stage</span>
                    </button>
                    
                    <span className="text-xs font-mono font-bold text-[#D97706]">
                      {activeStage + 1} / {JOURNEY_STAGES.length}
                    </span>

                    <button
                      onClick={() => {
                        setActiveStage((prev) => (prev + 1) % JOURNEY_STAGES.length);
                        setAutoPlayJourney(false);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#0B1E17] text-xs font-bold text-white transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                    >
                      <span>Next Stage →</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })()}

          {/* =================================================================
              REAL-LIFE IMPLEMENTATION EXAMPLE TOGGLE & SHOWCASE (Frankfurt am Main)
              ================================================================= */}
          <div className="mt-16 pt-10 border-t-2 border-[#10B981]/20 text-center">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25 block w-max mx-auto mb-4">
              From Concept To Reality
            </span>
            
            <button
              type="button"
              onClick={() => setShowRealLifeExample(!showRealLifeExample)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#064E3B] via-[#0F231C] to-[#064E3B] hover:from-[#0B1E17] hover:to-[#10B981] text-white font-serif font-bold text-lg sm:text-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border-2 border-[#FBBF24]/40"
            >
              <span className="text-2xl animate-bounce">🏙️</span>
              <span>{showRealLifeExample ? "Real-Life Example: Frankfurt am Main" : "📍 View Real-Life Example: Frankfurt am Main & Regional Partners"}</span>
              <span className="text-xs uppercase bg-[#FBBF24] text-[#0B1E17] px-3 py-1 rounded-full font-mono font-extrabold ml-2">
                Case Study
              </span>
            </button>
            <p className="text-xs text-[#0F231C]/70 mt-2 max-w-xl mx-auto font-medium">
              See how the 5-stage urban circular timber model is actively operationalized with exact city demographics and verified regional partners in Germany.
            </p>
          </div>

          {showRealLifeExample && (
            <div className="mt-10 glass-panel bg-white/95 rounded-3xl border-2 border-[#10B981]/35 shadow-2xl p-6 sm:p-12 relative overflow-hidden animate-fadeIn">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#10B981]/10 via-[#F59E0B]/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="text-center max-w-3xl mx-auto mb-12 pb-8 border-b border-gray-200">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#064E3B] text-xs font-bold uppercase tracking-wider mb-3 border border-[#10B981]/30">
                  <MapPin className="w-4 h-4 text-[#D97706]" />
                  <span>Real-Life Implementation Showcase</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17]">
                  The Location & Regional Partners
                </h3>
                <p className="text-sm sm:text-base text-[#0F231C]/80 mt-3 leading-relaxed">
                  Demonstrating the exact journey of a tree through our active pilot city of <strong>Frankfurt am Main</strong> alongside our dedicated local logistics, sawmill, and manufacturing partners.
                </p>
              </div>

              {/* PART 1: THE LOCATION (Frankfurt am Main) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 pb-16 border-b-2 border-gray-100">
                <div className="lg:col-span-5 space-y-6 text-left">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#D97706] block mb-1">
                      Implementation City Context
                    </span>
                    <h4 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0B1E17]">
                      Frankfurt am Main
                    </h4>
                  </div>

                  <div className="space-y-5">
                    <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 shadow-xs flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#064E3B] text-[#FBBF24] flex items-center justify-center font-mono font-bold text-xl flex-shrink-0 shadow-md">
                        👥
                      </div>
                      <div>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0B1E17] block leading-none">
                          806,000
                        </span>
                        <span className="text-xs font-semibold text-[#0F231C]/70 mt-1 block">
                          Residents
                        </span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-gray-200 shadow-xs flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#10B981] text-white flex items-center justify-center font-mono font-bold text-xl flex-shrink-0 shadow-md">
                        🌳
                      </div>
                      <div>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#064E3B] block leading-none">
                          ~230,000
                        </span>
                        <span className="text-xs font-semibold text-[#0F231C]/70 mt-1 block">
                          Approximately 230,000 urban trees across city boundaries
                        </span>
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#FFFBEB] border border-[#F59E0B]/30 shadow-xs flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#D97706] text-white flex items-center justify-center font-mono font-bold text-xl flex-shrink-0 shadow-md">
                        ⚠️
                      </div>
                      <div>
                        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#D97706] block leading-none">
                          4,500 – 5,000
                        </span>
                        <span className="text-xs font-bold text-[#0B1E17] mt-1 block">
                          Urban trees lost by the city annually (storm, disease, age)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="relative rounded-3xl overflow-hidden border-4 border-[#10B981]/20 shadow-xl group bg-gray-100">
                    <img
                      src="/example-location.png"
                      alt="The location: Frankfurt am Main Implementation City Context"
                      className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-lg font-mono">
                      Official Slide View • Frankfurt am Main
                    </div>
                  </div>
                </div>
              </div>

              {/* PART 2: OUR PARTNERS (Trebert, Taunus Sägewerk, TEAM 7) */}
              <div className="space-y-8">
                <div className="text-left">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#064E3B] block mb-1">
                    Regional Circular Value Chain
                  </span>
                  <h4 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0B1E17]">
                    Our partners
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Partner 1: Logistics */}
                  <div className="p-6 rounded-3xl bg-[#FAF8F5] border-l-4 border-l-[#D97706] border border-gray-200 shadow-md flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] block mb-1">
                        Logistics Partner
                      </span>
                      <h5 className="font-serif font-bold text-2xl text-[#0B1E17] mb-3">
                        Trebert Holztransporte
                      </h5>
                      <p className="text-xs text-[#0F231C]/80 leading-relaxed mb-4">
                        Specialized urban timber transport equipped with heavy-duty cranes (`MAN` logging fleets) to safely extract and haul felled city trees directly to certified local processing sites without damaging civic infrastructure.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] font-bold text-[#064E3B]">
                      <span>Role: Urban Extraction & Transport</span>
                      <span className="bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#10B981]/25">✓ Verified</span>
                    </div>
                  </div>

                  {/* Partner 2: Processing */}
                  <div className="p-6 rounded-3xl bg-[#FAF8F5] border-l-4 border-l-[#10B981] border border-gray-200 shadow-md flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669] block mb-1">
                        Processing Partner
                      </span>
                      <h5 className="font-serif font-bold text-2xl text-[#0B1E17] mb-3">
                        Taunus Sägewerk
                      </h5>
                      <p className="text-xs text-[#0F231C]/80 leading-relaxed mb-4">
                        Regional master sawmill operating custom bandsaws optimized for large urban hardwood logs. Manages precision slabbing, grading, and solar kiln seasoning to achieve optimal moisture content (`8–10%`) for fine furniture.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] font-bold text-[#064E3B]">
                      <span>Role: Custom Milling & Kiln Drying</span>
                      <span className="bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#10B981]/25">✓ Verified</span>
                    </div>
                  </div>

                  {/* Partner 3: Manufacturing */}
                  <div className="p-6 rounded-3xl bg-[#FAF8F5] border-l-4 border-l-[#064E3B] border border-gray-200 shadow-md flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#064E3B] block mb-1">
                        Manufacturing Partners
                      </span>
                      <h5 className="font-serif font-bold text-2xl text-[#0B1E17] mb-1">
                        TEAM 7 Frankfurt
                      </h5>
                      <span className="text-xs font-semibold text-[#D97706] block mb-3">
                        Möbel nach Maß & Mainwerk - Die Offene Holzwerkstatt
                      </span>
                      <p className="text-xs text-[#0F231C]/80 leading-relaxed mb-4">
                        Master joinery and open woodworking workshops turning seasoned Frankfurt timber into solid wood dining tables, municipal seating, and library installations utilizing 100% natural, VOC-free organic oils.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] font-bold text-[#064E3B]">
                      <span>Role: Joinery & Product Assembly</span>
                      <span className="bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#10B981]/25">✓ Verified</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Stakeholders (#stakeholders) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#E8EFEB]">
            <path d="M0,0 C300,90 600,-40 900,50 C1050,90 1150,20 1200,30 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          BENEFICIARIES & STAKEHOLDERS (#stakeholders - COMES RIGHT AFTER JOURNEY)
          ===================================================================== */}
      <section id="stakeholders" className="relative py-20 md:py-32 bg-gradient-to-b from-[#E8EFEB] via-[#F4F8F5] to-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span data-flow="up" className="flow-reveal-up text-xs uppercase font-bold tracking-widest text-[#064E3B] bg-[#10B981]/15 px-4 py-1.5 rounded-full border border-[#10B981]/25">
              Shared Circular Value
            </span>
            <h2 data-flow="up" className="flow-reveal-up flow-delay-100 font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-4">
              Beneficiaries & Stakeholders
            </h2>
            <p data-flow="up" className="flow-reveal-up flow-delay-200 text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
              Our non-profit initiative acts as the connective tissue joining municipalities, environmental advocates, communities, and regional sawmills into one transparent circular value chain.
            </p>
          </div>

          {/* Interactive Button to Open High-Quality Stakeholder Cooperation Matrix */}
          <div data-flow="up" className="flow-reveal-up flow-delay-250 mb-14 flex justify-center">
            <button
              type="button"
              onClick={() => setActiveStakeholderMatrixModalOpen(true)}
              className="px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-[#064E3B] via-[#0B1E17] to-[#064E3B] hover:from-[#0B1E17] hover:to-[#10B981] text-white font-serif font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl shadow-[#064E3B]/35 transition-all flex items-center justify-center gap-3 cursor-pointer transform hover:-translate-y-1 border border-[#10B981]/40 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FBBF24] text-[#0B1E17] flex items-center justify-center font-bold text-lg shadow-sm group-hover:scale-110 transition-transform flex-shrink-0">
                ⚡
              </div>
              <span className="font-bold text-white text-sm sm:text-base">Click to Open Map</span>
              <ArrowRight className="w-5 h-5 text-[#FDE68A] group-hover:translate-x-1 transition-transform ml-1" />
            </button>
          </div>

          {/* PART 1: 4 Beneficiaries Grid (From Image 1) */}
          <div data-flow="up" className="flow-reveal-up flow-delay-300 grid grid-cols-1 md:grid-cols-2 gap-6 mb-20 max-w-5xl mx-auto">
            
            {/* Beneficiary 1: Government & regulatory */}
            <div className="p-7 rounded-3xl bg-[#FAF8F5] border-2 border-[#D97706]/30 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
              <div>
                <div className="flex items-center gap-4 mb-4 pb-3 border-b border-[#D97706]/20">
                  <div className="w-12 h-12 rounded-2xl bg-[#D97706] text-white flex items-center justify-center shadow-md flex-shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Government & regulatory</h3>
                </div>
                <p className="text-sm sm:text-base text-[#0F231C]/85 font-medium leading-relaxed">
                  New source of revenue at minimal added cost while achieving mandatory municipal circularity & carbon storage targets.
                </p>
              </div>
            </div>

            {/* Beneficiary 2: Environmental & advocacy */}
            <div className="p-7 rounded-3xl bg-[#FAF8F5] border-2 border-[#D97706]/30 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
              <div>
                <div className="flex items-center gap-4 mb-4 pb-3 border-b border-[#D97706]/20">
                  <div className="w-12 h-12 rounded-2xl bg-[#D97706] text-white flex items-center justify-center shadow-md flex-shrink-0">
                    <Trees className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Environmental & advocacy</h3>
                </div>
                <p className="text-sm sm:text-base text-[#0F231C]/85 font-medium leading-relaxed">
                  Access to rare, high-value hardwoods with an interesting story, preserving urban tree lineages and biogenic CO₂.
                </p>
              </div>
            </div>

            {/* Beneficiary 3: Community */}
            <div className="p-7 rounded-3xl bg-[#FAF8F5] border-2 border-[#D97706]/30 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
              <div>
                <div className="flex items-center gap-4 mb-4 pb-3 border-b border-[#D97706]/20">
                  <div className="w-12 h-12 rounded-2xl bg-[#D97706] text-white flex items-center justify-center shadow-md flex-shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Community</h3>
                </div>
                <p className="text-sm sm:text-base text-[#0F231C]/85 font-medium leading-relaxed">
                  A visible, local sustainable story of a city tree given a second life in public parks, schools, and civic libraries.
                </p>
              </div>
            </div>

            {/* Beneficiary 4: Industry & supply chain */}
            <div className="p-7 rounded-3xl bg-[#FAF8F5] border-2 border-[#D97706]/30 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-1">
              <div>
                <div className="flex items-center gap-4 mb-4 pb-3 border-b border-[#D97706]/20">
                  <div className="w-12 h-12 rounded-2xl bg-[#D97706] text-white flex items-center justify-center shadow-md flex-shrink-0">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Industry & supply chain</h3>
                </div>
                <p className="text-sm sm:text-base text-[#0F231C]/85 font-medium leading-relaxed">
                  Point of contact and processing partner, connecting regional sawmills and wood artisans directly with steady municipal supply.
                </p>
              </div>
            </div>

          </div>




            {/* =====================================================================
                WORK BREAKDOWN STRUCTURE (WBS) & PROJECT SETUP BUDGET (2ND IMAGE IN ITS PLACE)
                ===================================================================== */}
            <div id="roadmap" className="mt-16 glass-card bg-white/95 rounded-3xl border-2 border-[#10B981]/35 p-6 sm:p-12 text-left shadow-2xl relative overflow-hidden animate-fadeIn">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
                  Implementation Blueprint & CPA Network
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E17] mt-3 mb-3">
                  Work Breakdown Structure & Setup Budget
                </h3>
                <p className="text-sm sm:text-base text-[#0F231C]/80 leading-relaxed">
                  To guarantee seamless execution across European municipalities, our team (<strong className="text-[#064E3B] font-bold">Ade, Gagan, Tofael, Filip</strong>) has structured the initiative into 7 core WBS work packages and a lean volunteer setup budget.
                </p>

                {/* Interactive Button to Open Project Network Diagram (CPA) */}
                <div className="mt-6 mb-4 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setActiveNetworkModalOpen(true)}
                    className="px-6 sm:px-8 py-4 rounded-2xl bg-gradient-to-r from-[#0B1E17] via-[#064E3B] to-[#0B1E17] hover:from-[#064E3B] hover:to-[#10B981] text-white font-serif font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl shadow-[#064E3B]/35 transition-all flex items-center justify-center gap-3.5 cursor-pointer transform hover:-translate-y-1 border border-[#10B981]/40 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FDE68A] text-[#0B1E17] flex items-center justify-center font-bold text-lg shadow-sm group-hover:scale-110 transition-transform flex-shrink-0">
                      📊
                    </div>
                    <div className="text-left">
                      <span className="block text-[10px] sm:text-xs uppercase tracking-wider font-mono text-[#FBBF24] font-extrabold">Critical Path Analysis (CPA) • 39.9 Weeks</span>
                      <span className="block font-bold text-white text-sm sm:text-base">Click to Open Official Project Network Diagram</span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#FDE68A] group-hover:translate-x-1 transition-transform ml-2" />
                  </button>
                </div>

                {/* WBS Filter Tabs */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => setActiveWbsTab("all")}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
                      activeWbsTab === "all"
                        ? 'bg-gradient-to-r from-[#064E3B] to-[#059669] text-white border-[#10B981] shadow-lg shadow-[#064E3B]/25 -translate-y-0.5'
                        : 'glass-card bg-white/80 text-[#0B1E17] hover:bg-white border-[#10B981]/25 hover:border-[#10B981]/50'
                    }`}
                  >
                    All 7 WBS Packages
                  </button>
                  {WBS_PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() => setActiveWbsTab(pkg.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
                        activeWbsTab === pkg.id
                          ? 'bg-gradient-to-r from-[#D97706] to-[#B45309] text-white border-[#FDE68A] shadow-md -translate-y-0.5'
                          : 'glass-card bg-white/80 text-[#0B1E17] hover:bg-white border-[#10B981]/25 hover:border-[#10B981]/50'
                      }`}
                    >
                      {pkg.title.split('. ')[1]}
                    </button>
                  ))}
                </div>
              </div>

              {/* WBS Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {filteredWbs.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="glass-card bg-white/90 rounded-3xl p-6 border border-[#10B981]/25 shadow-md hover:shadow-xl flex flex-col justify-between transition-all duration-400 transform hover:-translate-y-1.5 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${pkg.color} shadow-2xs`}>
                          {pkg.activitiesCount}
                        </span>
                        <span className="text-xs font-mono font-bold text-[#059669]">
                          Package 0{pkg.id}
                        </span>
                      </div>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1E17] mb-3 pb-2.5 border-b border-[#10B981]/15 group-hover:text-[#059669] transition-colors">
                        {pkg.title}
                      </h4>
                      <ul className="space-y-2.5 text-xs text-[#0F231C]/85">
                        {pkg.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] flex-shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>


            </div>

          </div>


        {/* Organic Flow SVG Wave Divider transitioning into Expected Impact Graphs (#impact) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C300,90 600,-40 900,50 C1050,90 1150,20 1200,30 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          EXPECTED IMPACT GRAPHS & TRIPLE-BOTTOM-LINE (#impact - COMES RIGHT AFTER STAKEHOLDERS)
          ===================================================================== */}
      <section id="impact" className="relative py-20 md:py-32 bg-[#FAF8F5] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span data-flow="up" className="flow-reveal-up text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
              Auditable Pilot & Economic Analysis
            </span>
            <h2 data-flow="up" className="flow-reveal-up flow-delay-100 font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-4">
              Expected Impact Graphs & Triple-Bottom-Line
            </h2>
            <p data-flow="up" className="flow-reveal-up flow-delay-200 text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
              Felled urban trees are not municipal waste—they are high-value artisan timber, vital biogenic carbon sinks, and powerful modifiers of civic health and indoor air quality.
            </p>

            {/* Graph Tab Switcher */}
            <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-[#E8EFEB] border border-[#10B981]/25 shadow-inner gap-1.5 max-w-full overflow-x-auto">
              <button
                onClick={() => setActiveImpactTab("all")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${
                  activeImpactTab === "all"
                    ? "bg-[#064E3B] text-white shadow-md"
                    : "text-[#0B1E17] hover:bg-white/60"
                }`}
              >
                📊 All Impact Graphs
              </button>
              <button
                onClick={() => setActiveImpactTab("economic")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${
                  activeImpactTab === "economic"
                    ? "bg-[#064E3B] text-white shadow-md"
                    : "text-[#0B1E17] hover:bg-white/60"
                }`}
              >
                💰 Economical Impact & Setup Budget
              </button>
              <button
                onClick={() => setActiveImpactTab("sustainability")}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${
                  activeImpactTab === "sustainability"
                    ? "bg-[#064E3B] text-white shadow-md"
                    : "text-[#0B1E17] hover:bg-white/60"
                }`}
              >
                🌿 Sustainability, Health & Air Quality
              </button>
            </div>
          </div>

          {/* PART 1: ECONOMICAL IMPACT & SETUP ALLOCATION GRAPHS (From Image 3) */}
          {(activeImpactTab === "all" || activeImpactTab === "economic") && (
            <div data-flow="up" className="flow-reveal-up mb-20">
              <div className="flex items-center justify-center gap-2 mb-8">
                <span className="w-8 h-8 rounded-full bg-[#D97706]/15 text-[#D97706] flex items-center justify-center font-bold text-sm">€</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#064E3B]">Economical Impact & Setup Allocation Graphs</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* Graph 1: Value Uplift Comparison (Revenue Potential per 1 m³) */}
                <div className="lg:col-span-6 bg-white/95 rounded-3xl p-6 sm:p-8 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase bg-[#D1FAE5] text-[#064E3B] px-2.5 py-1 rounded">Revenue Potential per 1 m³ of Urban Wood</span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1E17] mt-3 mb-6">Value Uplift Comparison</h4>
                    
                    {/* Visual Bar Chart Container */}
                    <div className="h-64 sm:h-72 border-b border-l border-gray-300 relative pt-6 pb-2 px-4 flex items-end justify-around gap-4 bg-gray-50/50 rounded-tr-xl">
                      
                      {/* Bar 1: Firewood */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs sm:text-sm font-bold font-mono text-gray-700 mb-2 group-hover:scale-110 transition-transform">€115 /m³</span>
                        <div className="w-full max-w-[80px] h-[32px] sm:h-[38px] bg-red-500 rounded-t-lg shadow-md flex items-center justify-center transition-all duration-500 hover:bg-red-600" />
                        <span className="text-[10px] sm:text-xs font-bold text-gray-600 mt-2 text-center leading-tight">Firewood<br/><span className="text-[9px] font-normal text-gray-500">(Waste Route)</span></span>
                      </div>

                      {/* Bar 2: Standard Hardwood */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs sm:text-sm font-bold font-mono text-blue-700 mb-2 group-hover:scale-110 transition-transform">€600 /m³</span>
                        <div className="w-full max-w-[80px] h-[130px] sm:h-[155px] bg-blue-500 rounded-t-lg shadow-md flex items-center justify-center transition-all duration-500 hover:bg-blue-600" />
                        <span className="text-[10px] sm:text-xs font-bold text-gray-600 mt-2 text-center leading-tight">Standard Hardwood<br/><span className="text-[9px] font-normal text-gray-500">(Conservative)</span></span>
                      </div>

                      {/* Bar 3: Premium Oak/Walnut */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs sm:text-sm font-bold font-mono text-[#059669] mb-2 group-hover:scale-110 transition-transform">€1,100 /m³</span>
                        <div className="w-full max-w-[80px] h-[200px] sm:h-[235px] bg-gradient-to-t from-[#064E3B] to-[#10B981] rounded-t-lg shadow-xl flex items-center justify-center transition-all duration-500 hover:brightness-110" />
                        <span className="text-[10px] sm:text-xs font-bold text-[#064E3B] mt-2 text-center leading-tight">Premium Oak/Walnut<br/><span className="text-[9px] font-normal text-gray-500">(High-Grade)</span></span>
                      </div>

                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200 text-xs text-[#0F231C]/80 flex items-center justify-between">
                    <span>💡 <strong>Economic Multiplier:</strong> +9.5x value generation compared to municipal firewood incineration.</span>
                  </div>
                </div>

                {/* Graph 2: Setup Cost Allocation (Total Budget: €9,000) */}
                <div className="lg:col-span-6 bg-white/95 rounded-3xl p-6 sm:p-8 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase bg-[#FEF3C7] text-[#B45309] px-2.5 py-1 rounded">Lean Hub Economics</span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1E17] mt-3 mb-1">Setup Cost Allocation (Total Budget: €9,000)</h4>
                    <p className="text-xs text-gray-600 italic mb-6">(All logistics, facility, and software are in-kind contributions via municipal partners)</p>

                    {/* Visual Progress Bar Breakdown (Representing Pie Chart) */}
                    <div className="space-y-3">
                      {/* Bar 1: Design Bank */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600 inline-block"/> Design Bank (€3,300)</span>
                          <span className="font-mono">36.7%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 rounded-full" style={{ width: "36.7%" }} />
                        </div>
                      </div>

                      {/* Bar 2: Contingency */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"/> Contingency (€2,450)</span>
                          <span className="font-mono">27.2%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: "27.2%" }} />
                        </div>
                      </div>

                      {/* Bar 3: Website & Brand */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-slate-700 inline-block"/> Website & Brand (€1,200)</span>
                          <span className="font-mono">13.3%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-slate-700 rounded-full" style={{ width: "13.3%" }} />
                        </div>
                      </div>

                      {/* Bar 4: Certifications */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-600 inline-block"/> Certifications (€1,100)</span>
                          <span className="font-mono">12.2%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-600 rounded-full" style={{ width: "12.2%" }} />
                        </div>
                      </div>

                      {/* Bar 5: Marketing/PR & NGO */}
                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"/> Marketing/PR (€550)</span>
                            <span className="font-mono">6.1%</span>
                          </div>
                          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: "6.1%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block"/> NGO Reg. (€400)</span>
                            <span className="font-mono">4.5%</span>
                          </div>
                          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-400 rounded-full" style={{ width: "4.5%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200 text-xs text-[#0F231C]/80 flex items-center justify-between">
                    <span>⚡ <strong>Minimal Capital Barrier:</strong> Replicable city hub setup for just €9.0k total budget.</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* PART 2: SUSTAINABILITY, ENVIRONMENTAL & HEALTH IMPACT GRAPHS (From Image 2) */}
          {(activeImpactTab === "all" || activeImpactTab === "sustainability") && (
            <div data-flow="up" className="flow-reveal-up mb-20">
              <div className="flex items-center justify-center gap-2 mb-8">
                <span className="w-8 h-8 rounded-full bg-[#10B981]/15 text-[#064E3B] flex items-center justify-center font-bold text-sm">🌿</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#064E3B]">Sustainability, Health & Air Quality Impact Graphs</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                
                {/* Chart 1: Economic Cost of Air Pollution in the UK (£ Billions) */}
                <div className="bg-white/95 rounded-3xl p-6 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1E17] mb-6 text-center">
                      Economic Cost of Air Pollution in the UK (£ Billions)
                    </h4>
                    
                    <div className="h-56 border-b border-l border-gray-300 relative px-4 pt-4 pb-2 flex items-end justify-around gap-6 bg-gray-50/60 rounded-tr-xl">
                      
                      {/* Bar 1: Base Estimate */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs font-bold font-mono text-pink-700 mb-1 group-hover:scale-110 transition-transform">£27B</span>
                        <div className="w-full max-w-[65px] h-[115px] bg-pink-400 rounded-t-lg shadow-md transition-all hover:bg-pink-500" />
                        <span className="text-[10px] font-bold text-gray-700 mt-2 text-center leading-tight">Base Estimate<br/><span className="text-[9px] font-normal text-gray-500">(2019)</span></span>
                      </div>

                      {/* Bar 2: Wider Impacts */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs font-bold font-mono text-red-700 mb-1 group-hover:scale-110 transition-transform">£50B</span>
                        <div className="w-full max-w-[65px] h-[195px] bg-red-600 rounded-t-lg shadow-xl transition-all hover:bg-red-700" />
                        <span className="text-[10px] font-bold text-gray-700 mt-2 text-center leading-tight">Including Wider<br/>Impacts <span className="text-[9px] font-normal text-gray-500">(e.g., dementia)</span></span>
                      </div>

                    </div>
                  </div>
                  <p className="text-[11px] text-gray-600 mt-4 leading-relaxed italic border-t pt-2.5">
                    Urban tree preservation & natural carbon retention mitigates particulate pollution & relieves UK healthcare cost burdens.
                  </p>
                </div>

                {/* Chart 2: Estimated Deaths Attributed to Air Pollution */}
                <div className="bg-white/95 rounded-3xl p-6 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1E17] mb-6 text-center">
                      Estimated Deaths Attributed to Air Pollution
                    </h4>
                    
                    <div className="h-56 border-b border-l border-gray-300 relative px-4 pt-4 pb-2 flex items-end justify-around gap-6 bg-gray-50/60 rounded-tr-xl">
                      
                      {/* Bar 1: UK Annual Estimate */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs font-bold font-mono text-sky-700 mb-1 group-hover:scale-110 transition-transform">30,000</span>
                        <div className="w-full max-w-[65px] h-[65px] bg-sky-400 rounded-t-lg shadow-md transition-all hover:bg-sky-500" />
                        <span className="text-[10px] font-bold text-gray-700 mt-2 text-center leading-tight">UK Annual Estimate<br/><span className="text-[9px] font-normal text-gray-500">(2025)</span></span>
                      </div>

                      {/* Bar 2: Europe Household Pollution */}
                      <div className="flex flex-col items-center flex-1 group">
                        <span className="text-xs font-bold font-mono text-blue-800 mb-1 group-hover:scale-110 transition-transform">154,000</span>
                        <div className="w-full max-w-[65px] h-[195px] bg-blue-600 rounded-t-lg shadow-xl transition-all hover:bg-blue-700" />
                        <span className="text-[10px] font-bold text-gray-700 mt-2 text-center leading-tight">Europe Household<br/>Pollution <span className="text-[9px] font-normal text-gray-500">(2019)</span></span>
                      </div>

                    </div>
                  </div>
                  <p className="text-[11px] text-gray-600 mt-4 leading-relaxed italic border-t pt-2.5">
                    Stopping tree incineration prevents thousands of metric tons of toxic airborne soot and fine household particulates.
                  </p>
                </div>

                {/* Chart 3: Average Time Spent by UK Population */}
                <div className="bg-white/95 rounded-3xl p-6 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1E17] mb-6 text-center">
                      Average Time Spent by UK Population
                    </h4>
                    
                    {/* Visual Donut / Pie Progress Representation */}
                    <div className="py-6 space-y-4">
                      <div className="w-full h-16 rounded-2xl flex overflow-hidden shadow-lg border border-gray-200">
                        <div className="w-[85%] bg-amber-400 text-amber-950 font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all hover:brightness-105">
                          <span>85% Indoors</span>
                        </div>
                        <div className="w-[15%] bg-indigo-200 text-indigo-900 font-bold text-xs flex items-center justify-center transition-all hover:brightness-105">
                          <span>15%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs font-bold pt-2">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-amber-400 inline-block shadow-2xs" />
                          <span>Time Spent Indoors (85%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-indigo-200 inline-block shadow-2xs" />
                          <span>Outdoors / Other (15%)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-3 border-t border-gray-200 text-[11px] text-[#064E3B] font-bold leading-relaxed bg-[#ECFDF5] p-3 rounded-xl">
                    ✓ Why Indoor Furniture Matters: Because we spend 85% of our lives indoors, natural non-toxic wood furniture directly purifies indoor air and prevents VOC off-gassing.
                  </div>
                </div>

              </div>

              {/* Health Callout Banner */}
              <div className="bg-gradient-to-r from-[#064E3B] to-[#042F2E] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#10B981]/40 flex flex-col md:flex-row items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-[#FBBF24] text-[#0B1E17] flex items-center justify-center font-bold text-2xl flex-shrink-0 shadow-lg">
                  🛡️
                </div>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-white mb-1">
                    The Direct Link: Urban Wood Furnishings & Civic Health
                  </h4>
                  <p className="text-xs sm:text-sm text-[#ECFDF5]/85 leading-relaxed">
                    When urban trees are chipped and burned, biogenic carbon is instantly converted into greenhouse gases and airborne particulates that drive systemic respiratory illness and healthcare burdens (£50B+ in the UK). By transforming these urban hardwoods into solid wood desks, seating, and civic library interiors, we lock <strong className="text-[#FBBF24]">1.6 tons of CO₂ per m³</strong> permanently while eliminating synthetic formaldehyde resins inside the indoor environments where people spend 85% of their lives.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Animated Pilot Targets Strip */}
          <div className="bg-gradient-to-br from-[#064E3B] to-[#0B1E17] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-[#10B981]/30">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border-[20px] border-[#10B981]/15 pointer-events-none animate-pulse" />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-[#10B981]/25">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
                    2026–2028 European Pilot Goals
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                    Measurable Urban Circular Metrics
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-md">
                  <Info className="w-4 h-4 text-[#FBBF24]" />
                  <span>Verified via Open-Source Digital Tree Passports</span>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 transform hover:-translate-y-1 transition-transform">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#FBBF24] block mb-1">
                    480+
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#ECFDF5] block">
                    Felled Trees Rescued
                  </span>
                  <span className="text-[10px] text-[#A7F3D0] block mt-1">
                    Paris, Amsterdam, Berlin, Milan
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 transform hover:-translate-y-1 transition-transform">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-white block mb-1">
                    1,250 m³
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#ECFDF5] block">
                    High-Grade Timber Recovered
                  </span>
                  <span className="text-[10px] text-[#A7F3D0] block mt-1">
                    Graded PEFC/FSC Local Wood
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 transform hover:-translate-y-1 transition-transform">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-[#FBBF24] block mb-1">
                    412 t
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#ECFDF5] block">
                    CO₂e Retained in Products
                  </span>
                  <span className="text-[10px] text-[#A7F3D0] block mt-1">
                    Vs. immediate firewood burning
                  </span>
                </div>

                <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 transform hover:-translate-y-1 transition-transform">
                  <span className="font-mono text-3xl sm:text-4xl font-extrabold text-white block mb-1">
                    €4.5k–8.5k
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#ECFDF5] block">
                    Setup Budget per Hub
                  </span>
                  <span className="text-[10px] text-[#A7F3D0] block mt-1">
                    Lean volunteer setup model
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Bespoke Custom Studio (#studio) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C250,100 500,-30 750,60 C1000,150 1100,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE BESPOKE FURNITURE CUSTOMIZER STUDIO (#studio)
          ===================================================================== */}
      <section id="studio" className="relative py-20 md:py-32 bg-gradient-to-b from-[#FAF8F5] via-[#E8EFEB] to-[#FAF8F5] overflow-hidden border-b border-[#10B981]/20">
        <div className="absolute top-1/3 right-0 -mr-40 w-96 h-96 rounded-full bg-gradient-to-br from-[#10B981]/15 to-transparent blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-0 -ml-40 w-96 h-96 rounded-full bg-gradient-to-tr from-[#F59E0B]/15 to-transparent blur-3xl pointer-events-none animate-float-medium" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-[#064E3B] bg-[#10B981]/15 px-4 py-1.5 rounded-full border border-[#10B981]/25">
              Design Bank Studio & Marketplace
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-3">
              Heirloom Urban Timber Collection
            </h2>
            <p className="text-base sm:text-lg text-[#0F231C]/80 leading-relaxed mb-8">
              Explore our finished furniture pieces available for instant purchase, or design your own bespoke dimensions and wood finishes directly with our regional master joiners.
            </p>

            {/* TWO MAIN STUDIO TABS */}
            <div className="inline-flex p-1.5 rounded-2xl bg-[#E8EFEB] border border-[#10B981]/30 shadow-inner max-w-xl w-full">
              <button
                type="button"
                onClick={() => setActiveStudioTab("catalog")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeStudioTab === "catalog"
                    ? "bg-[#064E3B] text-white shadow-md transform scale-[1.02]"
                    : "text-[#0B1E17]/80 hover:text-[#0B1E17] hover:bg-white/50"
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
                <span>Buy Ready-to-Order Designs (6)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveStudioTab("customizer")}
                className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  activeStudioTab === "customizer"
                    ? "bg-[#064E3B] text-white shadow-md transform scale-[1.02]"
                    : "text-[#0B1E17]/80 hover:text-[#0B1E17] hover:bg-white/50"
                }`}
              >
                <QrCode className="w-4 h-4 text-[#FDE68A]" />
                <span>Design It Yourself (Bespoke)</span>
              </button>
            </div>
          </div>

          {activeStudioTab === "catalog" ? (
            <div className="space-y-12 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {READY_CATALOG_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="glass-card bg-white/95 rounded-3xl border border-[#10B981]/30 overflow-hidden shadow-xl flex flex-col justify-between transform hover:-translate-y-1.5 transition-all duration-300 group"
                  >
                    <div>
                      <div className="relative h-64 overflow-hidden bg-[#0B1E17]/10">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-md text-[#FDE68A] font-mono text-[11px] font-bold px-3 py-1 rounded-full border border-white/20">
                          {item.passportId}
                        </div>
                        <div className="absolute top-3 right-3 bg-[#064E3B] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                          {item.price}
                        </div>
                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                          <span className="text-[10px] uppercase tracking-wider font-bold text-[#A7F3D0] block">
                            Salvaged Species
                          </span>
                          <span className="text-white font-serif font-bold text-sm line-clamp-1">
                            {item.species}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <h3 className="font-serif font-bold text-xl text-[#0B1E17] group-hover:text-[#064E3B] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#0F231C]/80 leading-relaxed line-clamp-3">
                          {item.desc}
                        </p>

                        <div className="grid grid-cols-2 gap-2 text-[11px] font-medium bg-[#F4F8F5] p-3 rounded-xl border border-[#10B981]/20 text-[#0B1E17]">
                          <div>
                            <span className="text-[#059669] block font-bold">Dims:</span>
                            <span>{item.dimensions}</span>
                          </div>
                          <div>
                            <span className="text-[#059669] block font-bold">Origin:</span>
                            <span className="line-clamp-1">{item.origin}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#E8EFEB]/70 border border-[#10B981]/25 text-left">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#D97706] mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-[9px] uppercase font-bold text-[#059669] block">Felling Street</span>
                              <span className="text-[11px] font-bold text-[#0B1E17] leading-snug block">{item.fellingStreet || item.origin}</span>
                              <span className="text-[10px] text-[#0F231C]/75 block">{item.city}</span>
                            </div>
                          </div>

                          <div className="flex items-start gap-2">
                            <Calendar className="w-3.5 h-3.5 text-[#064E3B] mt-0.5 flex-shrink-0" />
                            <div>
                              <span className="text-[9px] uppercase font-bold text-[#059669] block">Tree Age & Felling</span>
                              <span className="text-[11px] font-bold text-[#0B1E17] block">{item.treeAge}</span>
                              <span className="text-[10px] text-[#0F231C]/75 block">{item.fellingDate}</span>
                            </div>
                          </div>
                        </div>

                        {/* Official Digital Tree Passport Embedded Details */}
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white border border-[#10B981]/40 shadow-inner space-y-3 text-left">
                          <div className="flex items-center justify-between border-b border-[#10B981]/30 pb-2.5">
                            <div className="flex items-center gap-2">
                              <QrCode className="w-4 h-4 text-[#FBBF24]" />
                              <span className="font-serif font-bold text-sm text-white">Official Digital Tree Passport</span>
                            </div>
                            <span className="text-[9px] uppercase font-mono bg-[#F59E0B] text-[#0B1E17] px-2 py-0.5 rounded font-bold">
                              Verified NFC Tag
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[9px]">Reason for Felling</span>
                              <span className="font-semibold text-white mt-0.5 block leading-tight">{item.fellingReason}</span>
                            </div>

                            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[9px]">GPS Coordinates</span>
                              <span className="font-mono font-semibold text-[#ECFDF5] mt-0.5 block leading-tight">{item.gps}</span>
                            </div>

                            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[9px]">Certified Sawmill</span>
                              <span className="font-semibold text-white mt-0.5 block leading-tight">{item.sawmill?.split('&')[0]}</span>
                            </div>

                            <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[9px]">Regional Craft Studio</span>
                              <span className="font-semibold text-white mt-0.5 block leading-tight">{item.maker?.split('(')[0]}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-xs font-bold bg-[#ECFDF5] p-3 rounded-xl border border-[#10B981]/30 text-[#064E3B]">
                          <span className="flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-[#D97706]" />
                            <span>{item.carbon}</span>
                          </span>
                          <span className="text-[10px] uppercase tracking-wider bg-white px-2 py-0.5 rounded text-[#064E3B] border border-[#10B981]/30">
                            {item.leadTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCatalogItem(item);
                          setStudioStyle(item.id.includes('dining') ? 'table' : item.id.includes('sofa') ? 'sofa' : item.id.includes('lounge') ? 'lounge' : item.id.includes('credenza') ? 'credenza' : item.id.includes('bookshelf') ? 'bookshelf' : 'side-table');
                          setCommissionModalOpen(true);
                        }}
                        className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#064E3B] to-[#059669] hover:from-[#059669] hover:to-[#10B981] text-white font-serif font-bold text-sm shadow-lg shadow-[#064E3B]/25 transition-all cursor-pointer flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                      >
                        <span>Buy / Reserve This Design</span>
                        <ArrowRight className="w-4 h-4 text-[#FDE68A]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setStudioStyle(item.id.includes('dining') ? 'table' : item.id.includes('sofa') ? 'sofa' : item.id.includes('lounge') ? 'lounge' : item.id.includes('credenza') ? 'credenza' : item.id.includes('bookshelf') ? 'bookshelf' : 'side-table');
                          if (item.passportId.includes('PAR-114')) setStudioLog('linden-bench');
                          else if (item.passportId.includes('AMS-089')) setStudioLog('oak-table');
                          else if (item.passportId.includes('BER-042')) setStudioLog('elm-desk');
                          else if (item.passportId.includes('MIL-015')) setStudioLog('plane-planter');
                          else if (item.passportId.includes('PAR-208')) setStudioLog('ash-bookshelf');
                          else if (item.passportId.includes('AMS-142')) setStudioLog('walnut-table');
                          setActiveStudioTab("customizer");
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#E8EFEB] hover:bg-[#10B981]/20 text-[#0B1E17] font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#064E3B]" />
                        <span>Customize This Design</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Callout banner */}
              <div className="p-8 sm:p-10 rounded-3xl glass-card bg-gradient-to-r from-[#064E3B] via-[#0B1E17] to-[#042F2E] text-white border border-[#10B981]/40 shadow-2xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div className="space-y-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#FDE68A] bg-white/15 px-3 py-1 rounded-full border border-white/20">
                    Bespoke Customizer Available
                  </span>
                  <h4 className="font-serif text-2xl font-bold text-white">Want to adjust dimensions, leg styles, or wood finishes yourself?</h4>
                  <p className="text-sm text-[#A7F3D0]/80 max-w-lg leading-relaxed">
                    Use our interactive Design-It-Yourself Studio to pick your exact tree log, joinery legs, edge profile, and custom brass medallion engraving.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStudioTab("customizer")}
                  className="py-4 px-8 rounded-full bg-[#FBBF24] text-[#0B1E17] font-serif font-bold text-sm shadow-xl hover:bg-white transition-all cursor-pointer flex-shrink-0 flex items-center gap-2 transform hover:scale-105"
                >
                  <span>Launch Customizer Studio</span>
                  <ArrowRight className="w-4 h-4 text-[#0B1E17]" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-10 animate-fadeIn">
              {/* TOP: Interactive Visual Assembly Canvas Component (Drag & Click Stage) */}
              <VisualAssemblyStudio
                studioStyle={studioStyle}
                setStudioStyle={setStudioStyle}
                studioLog={studioLog}
                setStudioLog={setStudioLog}
                studioBase={studioBase}
                setStudioBase={setStudioBase}
                studioFinish={studioFinish}
                setStudioFinish={setStudioFinish}
                studioEngraving={studioEngraving}
                setStudioEngraving={setStudioEngraving}
                onReserve={() => {
                  setCommissionModalOpen(true);
                  setCommissionSubmitted(false);
                }}
              />

              {/* BOTTOM: Detailed Step-by-Step Customizer Selection Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: Configuration Steps (7 Columns) */}
                <div className="lg:col-span-7 space-y-8">
                
                {/* STEP 1: Choose Style Blueprint */}
                <div className="glass-card bg-white/90 p-6 sm:p-8 rounded-3xl border border-[#10B981]/25 shadow-lg">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/15">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#064E3B] text-white font-mono font-bold text-xs flex items-center justify-center">1</span>
                      <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Choose Furniture Blueprint</h3>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706] bg-[#F59E0B]/15 px-3 py-1 rounded-full border border-[#F59E0B]/25">
                      Design Bank Models
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {STUDIO_STYLES.map((styleItem) => {
                      const isSelected = studioStyle === styleItem.id;
                      return (
                        <button
                          key={styleItem.id}
                          type="button"
                          onClick={() => setStudioStyle(styleItem.id)}
                          className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border flex flex-col justify-between overflow-hidden ${
                            isSelected
                              ? 'bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white border-[#10B981] shadow-xl -translate-y-1'
                              : 'bg-[#F4F8F5]/80 text-[#0B1E17] border-[#10B981]/20 hover:bg-white hover:border-[#10B981]/40 shadow-xs'
                          }`}
                        >
                          <div>
                            {styleItem.imageUrl && (
                              <div className="h-28 -mx-4 -mt-4 mb-3 overflow-hidden bg-black/10 relative">
                                <img src={styleItem.imageUrl} alt={styleItem.name} className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                                  {styleItem.basePrice}
                                </div>
                              </div>
                            )}
                            <div className="flex items-center justify-between mb-2">
                              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md ${
                                isSelected ? 'bg-white/20 text-[#FBBF24]' : 'bg-[#10B981]/15 text-[#064E3B]'
                              }`}>
                                {styleItem.category}
                              </span>
                              {isSelected && <Check className="w-4 h-4 text-[#FBBF24]" />}
                            </div>
                            <h4 className="font-serif font-bold text-base mb-1">{styleItem.name}</h4>
                            <p className={`text-xs leading-relaxed ${isSelected ? 'text-[#ECFDF5]/85' : 'text-[#0F231C]/75'}`}>
                              {styleItem.desc}
                            </p>
                          </div>
                          <div className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs font-bold ${
                            isSelected ? 'border-white/20 text-[#FDE68A]' : 'border-[#10B981]/15 text-[#059669]'
                          }`}>
                            <span>Lead: {styleItem.leadTime}</span>
                            <span>{styleItem.carbonBonus}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 2: Pair with Rescued Urban Log */}
                <div className="glass-card bg-white/90 p-6 sm:p-8 rounded-3xl border border-[#10B981]/25 shadow-lg">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/15">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#064E3B] text-white font-mono font-bold text-xs flex items-center justify-center">2</span>
                      <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Pair with Felled Urban Tree Log</h3>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#064E3B] bg-[#ECFDF5] px-3 py-1 rounded-full border border-[#10B981]/30">
                      Active Salvage Inventory
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {PROVENANCE_PRODUCTS.map((logItem) => {
                      const isSelected = studioLog === logItem.id;
                      return (
                        <button
                          key={logItem.id}
                          type="button"
                          onClick={() => setStudioLog(logItem.id)}
                          className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                            isSelected
                              ? 'bg-gradient-to-br from-[#D97706] to-[#B45309] text-white border-[#FBBF24] shadow-xl -translate-y-1'
                              : 'bg-[#FAF8F5] text-[#0B1E17] border-[#D97706]/25 hover:bg-white hover:border-[#D97706]/50 shadow-xs'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1.5">
                              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                                isSelected ? 'bg-black/30 text-[#FDE68A]' : 'bg-[#D97706]/15 text-[#92400E]'
                              }`}>
                                {logItem.passportId}
                              </span>
                              {isSelected && <Check className="w-4 h-4 text-white" />}
                            </div>
                            <h4 className="font-serif font-bold text-base mb-0.5">{logItem.species}</h4>
                            <p className={`text-xs italic ${isSelected ? 'text-white/90' : 'text-[#7D5C34]'}`}>
                              📍 {logItem.origin} ({logItem.city})
                            </p>
                            <p className={`text-[11px] mt-1.5 line-clamp-1 ${isSelected ? 'text-white/80' : 'text-[#0F231C]/70'}`}>
                              Reason: {logItem.fellingReason}
                            </p>
                          </div>
                          <div className={`mt-3 pt-2.5 border-t flex items-center justify-between text-xs font-bold ${
                            isSelected ? 'border-white/20 text-[#FDE68A]' : 'border-[#D97706]/20 text-[#064E3B]'
                          }`}>
                            <span>Dims: {logItem.dimensions.split('(')[0]}</span>
                            <span className={isSelected ? 'text-white' : 'text-[#D97706]'}>{logItem.carbonLocked}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 3: Base & Leg Architecture */}
                <div className="glass-card bg-white/90 p-6 sm:p-8 rounded-3xl border border-[#10B981]/25 shadow-lg">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/15">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#064E3B] text-white font-mono font-bold text-xs flex items-center justify-center">3</span>
                      <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Choose Base & Leg Architecture</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {STUDIO_BASES.map((baseItem) => {
                      const isSelected = studioBase === baseItem.id;
                      return (
                        <button
                          key={baseItem.id}
                          type="button"
                          onClick={() => setStudioBase(baseItem.id)}
                          className={`p-4 rounded-2xl text-left transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                            isSelected
                              ? 'bg-[#064E3B] text-white border-[#10B981] shadow-md'
                              : 'bg-[#F4F8F5]/80 text-[#0B1E17] border-[#10B981]/20 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-[10px] font-bold uppercase ${isSelected ? 'text-[#A7F3D0]' : 'text-[#059669]'}`}>
                                {baseItem.tag}
                              </span>
                              {isSelected && <Check className="w-4 h-4 text-[#FDE68A]" />}
                            </div>
                            <h4 className="font-serif font-bold text-sm sm:text-base">{baseItem.name}</h4>
                            <p className={`text-xs mt-1 leading-relaxed ${isSelected ? 'text-white/85' : 'text-[#0F231C]/75'}`}>
                              {baseItem.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 4: Surface Profile & Medallion Engraving */}
                <div className="glass-card bg-white/90 p-6 sm:p-8 rounded-3xl border border-[#10B981]/25 shadow-lg space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#10B981]/15">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-full bg-[#064E3B] text-white font-mono font-bold text-xs flex items-center justify-center">4</span>
                        <h3 className="font-serif font-bold text-xl text-[#0B1E17]">Surface Profile & Provenance Plaque</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {STUDIO_FINISHES.map((finishItem) => {
                        const isSelected = studioFinish === finishItem.id;
                        return (
                          <button
                            key={finishItem.id}
                            type="button"
                            onClick={() => setStudioFinish(finishItem.id)}
                            className={`p-3.5 rounded-2xl text-left transition-all duration-300 cursor-pointer border flex flex-col justify-between ${
                              isSelected
                                ? 'bg-[#0B1E17] text-white border-[#10B981] shadow-md'
                                : 'bg-[#F4F8F5]/80 text-[#0B1E17] border-[#10B981]/20 hover:bg-white'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[10px] font-bold uppercase ${isSelected ? 'text-[#FBBF24]' : 'text-[#059669]'}`}>
                                  {finishItem.tag}
                                </span>
                                {isSelected && <Check className="w-3.5 h-3.5 text-[#FBBF24]" />}
                              </div>
                              <h4 className="font-serif font-bold text-xs sm:text-sm">{finishItem.name}</h4>
                              <p className={`text-[11px] mt-1 leading-relaxed ${isSelected ? 'text-white/80' : 'text-[#0F231C]/75'}`}>
                                {finishItem.desc}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#10B981]/15">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#064E3B] mb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#D97706]" />
                      <span>Custom Inset Brass Medallion Text (Complimentary Laser Engraving)</span>
                    </label>
                    <input
                      type="text"
                      value={studioEngraving}
                      onChange={(e) => setStudioEngraving(e.target.value)}
                      placeholder="e.g. CITY OF PARIS • OAK HARVEST 2025 • HEIRLOOM #01"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-mono text-[#0B1E17] shadow-inner"
                    />
                    <p className="text-[11px] text-[#0F231C]/65 mt-1.5 flex items-center gap-1.5">
                      <span>✨ Every piece receives an embedded solid brass medallion with your custom text and an NFC chip linked to the Tree Passport.</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Live Custom Spec Sticky Card (5 Columns) */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                
                <div className="glass-panel bg-white/95 rounded-3xl border-2 border-[#10B981]/40 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                  
                  {/* Decorative Background Glow */}
                  <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-[#10B981]/20 to-[#FBBF24]/20 blur-3xl pointer-events-none" />

                  <div className="flex items-center justify-between pb-4 border-b border-[#10B981]/20 mb-6 relative z-10">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#059669] block">
                        Live Master Spec Card
                      </span>
                      <h3 className="font-serif font-bold text-2xl text-[#0B1E17]">
                        Bespoke Blueprint
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-mono font-bold bg-[#064E3B] text-[#ECFDF5] px-2.5 py-1 rounded-lg">
                        Lead: {STUDIO_STYLES.find(s => s.id === studioStyle)?.leadTime || "4–6 Weeks"}
                      </span>
                    </div>
                  </div>

                  {/* Real Photo Header inside Spec Card if active style has one */}
                  {STUDIO_STYLES.find(s => s.id === studioStyle)?.imageUrl && (
                    <div className="h-44 -mx-6 sm:-mx-8 -mt-2 mb-6 overflow-hidden relative shadow-inner">
                      <img
                        src={STUDIO_STYLES.find(s => s.id === studioStyle)?.imageUrl}
                        alt={STUDIO_STYLES.find(s => s.id === studioStyle)?.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E17] via-transparent to-transparent opacity-90" />
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <span className="text-[10px] font-mono text-[#FDE68A] uppercase tracking-wider block">
                          Blueprint Visualization
                        </span>
                        <span className="font-serif font-bold text-base text-white line-clamp-1">
                          {STUDIO_STYLES.find(s => s.id === studioStyle)?.name}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Visual Configuration Badge Box */}
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-[#064E3B] via-[#0B1E17] to-[#042F2E] text-white shadow-inner mb-6 relative z-10 border border-[#10B981]/30">
                    <div className="flex items-center justify-between pb-3 border-b border-white/15 mb-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-[#A7F3D0]">
                          {STUDIO_STYLES.find(s => s.id === studioStyle)?.category || "Design Bank"}
                        </span>
                        <h4 className="font-serif font-bold text-lg text-white mt-0.5">
                          {STUDIO_STYLES.find(s => s.id === studioStyle)?.name}
                        </h4>
                      </div>
                      <QrCode className="w-7 h-7 text-[#FBBF24] opacity-80" />
                    </div>

                    <p className="text-xs text-[#ECFDF5]/90 italic relative z-10 mb-4">
                      Crafted from: <strong className="text-[#FBBF24] not-italic">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.species}</strong>
                    </p>

                    <div className="pt-3 border-t border-white/15 grid grid-cols-2 gap-2 text-[11px] relative z-10 font-medium">
                      <div>
                        <span className="text-[#A7F3D0]/70 block">Base Architecture:</span>
                        <span className="text-white font-semibold">{STUDIO_BASES.find(b => b.id === studioBase)?.name.split('(')[0]}</span>
                      </div>
                      <div>
                        <span className="text-[#A7F3D0]/70 block">Surface Profile:</span>
                        <span className="text-white font-semibold">{STUDIO_FINISHES.find(f => f.id === studioFinish)?.name.split('•')[0]}</span>
                      </div>
                    </div>

                    {studioEngraving && (
                      <div className="mt-3.5 pt-3 border-t border-white/15 relative z-10">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#FDE68A] flex items-center gap-1 mb-1">
                          <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
                          Engraved Provenance Medallion:
                        </span>
                        <div className="font-mono text-xs text-[#FBBF24] bg-black/40 px-3 py-2 rounded-lg border border-[#F59E0B]/40 truncate">
                          "{studioEngraving}"
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Detailed Spec List */}
                  <div className="space-y-3 mb-6 text-xs text-[#0B1E17]">
                    <div className="flex items-center justify-between py-2 border-b border-[#10B981]/15">
                      <span className="text-[#0F231C]/75">Selected Log Origin:</span>
                      <span className="font-bold text-[#064E3B]">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.origin}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#10B981]/15">
                      <span className="text-[#0F231C]/75">Felling Coordinates:</span>
                      <span className="font-mono font-bold text-[#D97706]">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.gps}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#10B981]/15">
                      <span className="text-[#0F231C]/75">Assigned Sawmill & Guild:</span>
                      <span className="font-bold text-[#0B1E17]">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.sawmill.split('&')[0]}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-[#10B981]/15">
                      <span className="text-[#0F231C]/75">Master Joiner Partner:</span>
                      <span className="font-bold text-[#064E3B]">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.maker.split('(')[0]}</span>
                    </div>
                  </div>

                  {/* Carbon Sequestered Highlights Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#ECFDF5] to-[#D1FAE5] border border-[#10B981]/30 flex items-center justify-between mb-6 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#064E3B] text-[#FBBF24] flex items-center justify-center font-bold shadow-md">
                        🔒
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-[#064E3B] block">Permanent Carbon Lock</span>
                        <span className="text-xs font-bold text-[#0B1E17]">Guaranteed CO₂e Storage</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xl font-extrabold text-[#064E3B]">
                        {PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.carbonLocked.split(' ')[0] || "+180"} kg
                      </span>
                      <span className="text-[10px] font-bold text-[#059669] block">CO₂e Sequestered</span>
                    </div>
                  </div>

                  {/* Price & Action Button */}
                  <div className="space-y-4 pt-4 border-t border-[#10B981]/20">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xs font-bold text-[#0F231C]/75 block">Estimated Base Price:</span>
                        <span className="text-[11px] text-[#059669]">Includes timber sourcing, milling, joinery & brass plaque</span>
                      </div>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-[#064E3B]">
                        {STUDIO_STYLES.find(s => s.id === studioStyle)?.basePrice}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setCommissionModalOpen(true);
                        setCommissionSubmitted(false);
                      }}
                      className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#064E3B] via-[#059669] to-[#10B981] text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl shadow-[#064E3B]/25 hover:from-[#059669] hover:to-[#064E3B] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
                    >
                      <span>Reserve Log & Commission Piece</span>
                      <ArrowRight className="w-5 h-5 text-[#FDE68A]" />
                    </button>
                    
                    <p className="text-[11px] text-center text-[#0F231C]/70">
                      ℹ️ Zero upfront payment required to reserve. Our founding team (Ade, Gagan, Tofael, Filip) will contact you within 24 hours to confirm log dimensions and joinery schedule.
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </div>
          )}

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Provenance (#provenance) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C250,100 500,-30 750,60 C1000,150 1100,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>




      {/* =====================================================================
          ABOUT THE CONSORTIUM, FOUNDING TEAM (Ade, Gagan, Tofael, Filip) & COMMS PLAN
          ===================================================================== */}
      <section id="about" className="relative py-20 md:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Founding Core Team Section */}
          <div className="text-center mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
              Founding Core Team
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E17] mt-3">Members of the Team: Ade, Gagan, Tofael, Filip</h3>
            <p className="text-sm text-[#0F231C]/80 mt-1 max-w-2xl mx-auto">
              Our non-profit leadership team combines expertise across organizational CRM, municipal regulation, certified timber logistics, and master joinery design.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="glass-card bg-white/90 p-6 sm:p-7 rounded-3xl border border-[#10B981]/25 shadow-lg hover:shadow-2xl text-left flex flex-col justify-between transition-all duration-400 transform hover:-translate-y-1.5 group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-[#FBBF24] flex items-center justify-center font-serif font-bold text-xl shadow-md group-hover:scale-110 transition-transform">
                      {member.name[0]}
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-[#10B981]/15 text-[#064E3B] border border-[#10B981]/25">
                      {member.badge}
                    </span>
                  </div>
                  <h4 className="font-serif font-bold text-xl text-[#0B1E17] mb-1 group-hover:text-[#064E3B] transition-colors">{member.name}</h4>
                  <p className="text-xs font-bold text-[#D97706] mb-3 pb-2 border-b border-[#10B981]/15">{member.role}</p>
                  <p className="text-xs text-[#0F231C]/75 leading-relaxed">{member.bio}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#10B981]/15 text-[11px] font-bold text-[#059669] flex items-center justify-between">
                  <span>Volunteer Setup Phase</span>
                  <span className="text-[#064E3B] bg-[#ECFDF5] px-2 py-0.5 rounded-md border border-[#10B981]/20">Core Founder</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Contact (#contact) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C250,100 500,-30 750,60 C1000,150 1100,10 1200,40 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE CONTACT / PARTNER INQUIRY FORM
          ===================================================================== */}
      <section id="contact" className="relative py-20 md:py-32 bg-gradient-to-b from-[#FAF8F5] via-[#E8EFEB] to-[#FAF8F5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="glass-panel bg-white/90 backdrop-blur-2xl rounded-3xl border-2 border-[#10B981]/30 p-8 sm:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#10B981]/10 to-[#F59E0B]/15 rounded-bl-full pointer-events-none" />
            
            <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#064E3B] bg-[#10B981]/15 px-4 py-1.5 rounded-full border border-[#10B981]/25">
                Get Involved
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1E17] mt-3 mb-2">
                Connect with Ade, Gagan, Tofael & Filip
              </h2>
              <p className="text-sm sm:text-base text-[#0F231C]/80">
                Whether you are a municipal sustainability officer, a homeowner with an aging tree, an independent sawmill, or a press contact—we are ready to partner.
              </p>
            </div>

            <div className="mb-8 relative z-10">
              <label className="block text-xs uppercase font-bold text-[#D97706] mb-2 text-center">
                Select Your Role / Inquiry Type:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "municipality", label: "Municipality / Public" },
                  { id: "homeowner", label: "Homeowner Tree Removal" },
                  { id: "maker", label: "Sawmill or Maker" },
                  { id: "buyer", label: "Product or Press Inquiry" }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setContactAudience(item.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer border text-center ${
                      contactAudience === item.id
                        ? 'bg-gradient-to-r from-[#064E3B] to-[#059669] text-white border-[#10B981] shadow-md -translate-y-0.5'
                        : 'glass-card bg-white/80 text-[#0B1E17] border-[#10B981]/25 hover:bg-white hover:border-[#10B981]/50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {formSubmitted ? (
              <div className="py-12 px-6 rounded-3xl bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white text-center animate-fadeIn space-y-4 shadow-xl border border-[#10B981]/30">
                <div className="w-16 h-16 rounded-full bg-[#FBBF24] text-[#0B1E17] flex items-center justify-center mx-auto shadow-lg animate-bounce-slow">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Thank you for reaching out to Second Life for Urban Trees!</h3>
                <p className="text-sm text-[#ECFDF5]/90 max-w-md mx-auto leading-relaxed">
                  We have logged your <strong className="text-[#FBBF24] uppercase font-mono">{contactAudience}</strong> inquiry. Ade, Gagan, Tofael, or Filip will review your message and reply within 2 business days.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition-colors cursor-pointer border border-white/25 shadow-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0B1E17] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Thomas Mueller"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#10B981]/25 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm text-[#0B1E17] shadow-xs transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0B1E17] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="t.mueller@cityborough.gov"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#10B981]/25 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm text-[#0B1E17] shadow-xs transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0B1E17] mb-1.5">
                      Organization / Borough / Street Address
                    </label>
                    <input
                      type="text"
                      placeholder={contactAudience === 'municipality' ? "e.g. Parks & Biodiversity Department" : contactAudience === 'homeowner' ? "e.g. 14 Maple Avenue, Sector 8" : "e.g. Studio Timber Joinery"}
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#10B981]/25 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm text-[#0B1E17] shadow-xs transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-[#0B1E17] mb-1.5">
                      City / Region *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Paris, Amsterdam, Berlin, Milan"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#10B981]/25 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm text-[#0B1E17] shadow-xs transition-all"
                    />
                  </div>
                </div>

                {contactAudience === 'homeowner' && (
                  <div className="p-5 rounded-2xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 animate-fadeIn shadow-xs">
                    <label className="block text-xs font-bold uppercase text-[#D97706] mb-2">
                      Tree Details (Species & Trunk Diameter / Felling Reason)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mature English Oak, ~50cm trunk diameter, scheduled for removal due to storm lean"
                      value={formData.treeSpecies}
                      onChange={(e) => setFormData({...formData, treeSpecies: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#10B981]/25 text-sm text-[#0B1E17] focus:outline-none focus:border-[#D97706]"
                    />
                    <span className="text-[11px] text-[#0F231C]/75 block mt-2">
                      ℹ️ Note: We salvage hardwood trees over ~40cm trunk diameter within our pilot regions.
                    </span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-[#0B1E17] mb-1.5">
                    Your Message / Specific Goals *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your timber recovery needs, municipal circular policy goals, or upcoming architectural project..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#10B981]/25 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm text-[#0B1E17] shadow-xs transition-all"
                  />
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#10B981]/15">
                  <span className="text-xs text-[#0F231C]/75 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#059669]" />
                    Your data is handled strictly in accordance with GDPR open-data protocols.
                  </span>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#064E3B] to-[#059669] text-white font-serif font-bold text-base hover:from-[#059669] hover:to-[#10B981] shadow-xl hover:shadow-2xl shadow-[#064E3B]/25 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <span>Submit Inquiry</span>
                    <Send className="w-4 h-4 text-[#FDE68A]" />
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* =====================================================================
          FOOTER WITH SOCIAL LINKS & COMMUNICATION DIRECTORY
          ===================================================================== */}
      <footer className="relative bg-gradient-to-br from-[#064E3B] via-[#0B1E17] to-[#042F2E] text-white pt-16 pb-12 border-t border-[#10B981]/30 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#10B981]/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            
            <div className="md:col-span-1 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <TreeEmblem className="w-8 h-8 text-[#FBBF24]" />
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">
                  Second Life for Urban Trees
                </span>
              </div>
              <p className="text-xs text-[#ECFDF5]/80 leading-relaxed">
                A non-profit circular economy initiative preserving urban forest carbon, heritage, and regional craftsmanship across European municipalities.
              </p>
              <div className="pt-2 text-xs font-mono text-[#FBBF24] font-semibold">
                Core Team: Ade, Gagan, Tofael, Filip
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#FDE68A] mb-4">
                Directory & Roadmap
              </h4>
              <ul className="space-y-2.5 text-xs font-medium text-[#ECFDF5]/85">
                <li><button onClick={() => scrollToSection('journey')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">The Journey of a Tree</button></li>
                <li><button onClick={() => scrollToSection('impact')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">Social, Economic & Environmental Impact</button></li>
                <li><button onClick={() => scrollToSection('provenance')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">Digital Tree Passports Gallery</button></li>
                <li><button onClick={() => scrollToSection('roadmap')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">Work Breakdown Structure (WBS) & Budget</button></li>
                <li><button onClick={() => scrollToSection('stakeholders')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">Stakeholder Cooperation Matrix</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-[#FBBF24] transition-colors cursor-pointer">Aim, Objectives & Founding Team</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#FDE68A] mb-4">
                Active Pilot Regions
              </h4>
              <ul className="space-y-2.5 text-xs text-[#ECFDF5]/85">
                <li className="flex items-center justify-between">
                  <span>Paris Île-de-France Hub</span>
                  <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded text-[#FBBF24] font-bold">Active</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Amsterdam Circular Guild</span>
                  <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded text-[#FBBF24] font-bold">Active</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Berlin Canopy Network</span>
                  <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded text-[#FBBF24] font-bold">Active</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Milan Regional Pilot</span>
                  <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded text-[#A7F3D0] font-bold">Pilot 2026</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-sm uppercase tracking-wider text-[#FDE68A] mb-4">
                Multi-Channel Comms
              </h4>
              <p className="text-xs text-[#ECFDF5]/80 mb-4 leading-relaxed">
                Follow our digital & regional press channels (Facebook, Instagram, LinkedIn, Podcasts & Newspapers):
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#linkedin"
                  onClick={(e) => { e.preventDefault(); alert("Redirecting to Second Life for Urban Trees LinkedIn (Simulated)"); }}
                  className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-[#FBBF24] text-white hover:text-[#0B1E17] flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer border border-white/15"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2v-8.37H6.46M7.83 6.67a1.64 1.64 0 0 0-1.65 1.65 1.65 1.65 0 0 0 1.65 1.65 1.64 1.64 0 0 0 1.65-1.65 1.65 1.65 0 0 0-1.65-1.65Z" />
                  </svg>
                </a>

                <a
                  href="#instagram"
                  onClick={(e) => { e.preventDefault(); alert("Redirecting to Second Life for Urban Trees Instagram (Simulated)"); }}
                  className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-[#FBBF24] text-white hover:text-[#0B1E17] flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer border border-white/15"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                  </svg>
                </a>

                <a
                  href="#facebook"
                  onClick={(e) => { e.preventDefault(); alert("Redirecting to Second Life for Urban Trees Facebook (Simulated)"); }}
                  className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-[#FBBF24] text-white hover:text-[#0B1E17] flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 cursor-pointer border border-white/15"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                  </svg>
                </a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A7F3D0]/70 gap-4">
            <div>
              © {new Date().getFullYear()} Second Life for Urban Trees (SLT). Team: Ade, Gagan, Tofael, Filip. All Rights Reserved.
            </div>
            <div className="flex items-center gap-6">
              <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy & GDPR Policy</a>
              <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Open Provenance License</a>
              <a href="#cookies" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
          </div>

        </div>
      </footer>

      {/* =====================================================================
          DIRECT HOMEOWNER TREE REMOVAL MODAL
          ===================================================================== */}
      {treeRemovalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel bg-white/95 rounded-3xl border-2 border-[#10B981]/30 p-6 sm:p-10 max-w-xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setTreeRemovalModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#E8EFEB] text-[#0B1E17] hover:bg-[#10B981]/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#D97706] to-[#B45309] text-white flex items-center justify-center shadow-md">
                <Home className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-[#D97706]">Homeowner Rescue Service</span>
                <h3 className="font-serif text-2xl font-bold text-[#0B1E17]">Remove & Salvage Your Tree</h3>
              </div>
            </div>

            <p className="text-sm text-[#0F231C]/85 leading-relaxed mb-6">
              Do you have a mature hardwood tree on your private property that needs removal due to disease, safety, or landscaping? Our arborist network will salvage the log for timber and provide you with a <strong className="text-[#064E3B] font-bold">digital passport + optional heirloom furniture right of first refusal</strong>.
            </p>

            <div className="space-y-3.5 text-xs font-bold bg-[#ECFDF5]/80 p-5 rounded-2xl border border-[#10B981]/25 mb-6 text-[#0B1E17]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0" />
                <span>Free on-site sonic tomography & timber grading assessment</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0" />
                <span>Fully insured felling by certified urban boom-crane arborists</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0" />
                <span>Direct credit applied toward your felling costs for high-grade oak/elm/walnut logs</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <button
                onClick={() => {
                  setTreeRemovalModalOpen(false);
                  setContactAudience('homeowner');
                  scrollToSection('contact');
                }}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#064E3B] to-[#059669] hover:from-[#059669] hover:to-[#10B981] text-white font-serif font-bold text-sm shadow-lg shadow-[#064E3B]/25 transition-all cursor-pointer text-center flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <span>Proceed to Assessment Booking</span>
                <ArrowRight className="w-4 h-4 text-[#FDE68A]" />
              </button>
              <button
                onClick={() => setTreeRemovalModalOpen(false)}
                className="w-full sm:w-auto py-3.5 px-6 rounded-full bg-[#E8EFEB] text-[#0B1E17] hover:bg-white text-sm font-bold transition-all cursor-pointer text-center border border-[#10B981]/25"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          BESPOKE COMMISSION CHECKOUT & LOG RESERVATION MODAL
          ===================================================================== */}
      {commissionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel bg-white/95 rounded-3xl border-2 border-[#10B981]/35 p-6 sm:p-10 max-w-2xl w-full shadow-2xl relative max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => {
                setCommissionModalOpen(false);
                setCommissionSubmitted(false);
              }}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#E8EFEB] text-[#0B1E17] hover:bg-[#10B981]/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!commissionSubmitted ? (
              <>
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-[#10B981]/20">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#059669] text-[#FDE68A] flex items-center justify-center shadow-lg">
                    <Award className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-[#D97706] bg-[#F59E0B]/15 px-3 py-1 rounded-full border border-[#F59E0B]/30">
                      Direct Studio Commission
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17] mt-1">
                      Reserve Log & Lock Blueprint
                    </h3>
                  </div>
                </div>

                {/* Configuration Spec Box */}
                <div className="bg-gradient-to-br from-[#064E3B] via-[#0B1E17] to-[#042F2E] text-white p-5 sm:p-6 rounded-2xl mb-6 shadow-inner border border-[#10B981]/30">
                  <div className="flex items-center justify-between border-b border-white/15 pb-2.5 mb-3 text-xs font-mono">
                    <span className="text-[#FDE68A] font-bold">RESERVATION SPEC SHEET</span>
                    <span className="bg-white/15 px-2.5 py-0.5 rounded text-white font-bold">
                      {PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.passportId}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-3">
                    <div>
                      <span className="text-[#A7F3D0]/70 block font-semibold uppercase text-[10px]">Selected Design:</span>
                      <span className="font-serif font-bold text-base text-white">
                        {activeStudioTab === 'catalog' ? selectedCatalogItem?.title : STUDIO_STYLES.find(s => s.id === studioStyle)?.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#A7F3D0]/70 block font-semibold uppercase text-[10px]">Salvaged Timber:</span>
                      <span className="font-bold text-[#FBBF24] text-sm">
                        {activeStudioTab === 'catalog' ? selectedCatalogItem?.species : PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.species}
                      </span>
                      <span className="text-[11px] text-white/80 block">
                        📍 {activeStudioTab === 'catalog' ? selectedCatalogItem?.origin : PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.origin}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#A7F3D0]/70 block font-semibold uppercase text-[10px]">Dimensions / Specs:</span>
                      <span className="font-semibold text-white">
                        {activeStudioTab === 'catalog' ? selectedCatalogItem?.dimensions : STUDIO_BASES.find(b => b.id === studioBase)?.name}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#A7F3D0]/70 block font-semibold uppercase text-[10px]">Finish & Craftsmanship:</span>
                      <span className="font-semibold text-white">
                        {activeStudioTab === 'catalog' ? 'Master Joinery • Hand-Rubbed Oil • Inlaid Plaque' : STUDIO_FINISHES.find(f => f.id === studioFinish)?.name}
                      </span>
                    </div>
                  </div>

                  {studioEngraving && activeStudioTab !== 'catalog' && (
                    <div className="pt-2.5 border-t border-white/15 text-xs">
                      <span className="text-[#FDE68A] font-bold uppercase text-[10px] block">Brass Medallion Text:</span>
                      <span className="font-mono text-white/95 italic bg-black/40 px-3 py-1.5 rounded block mt-1 border border-white/15">
                        "{studioEngraving}"
                      </span>
                    </div>
                  )}

                  <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-[#D1FAE5]">
                    <span>Permanent Carbon Locked: {activeStudioTab === 'catalog' ? selectedCatalogItem?.carbon : PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.carbonLocked}</span>
                    <span className="text-[#FDE68A]">Price: {activeStudioTab === 'catalog' ? selectedCatalogItem?.price : STUDIO_STYLES.find(s => s.id === studioStyle)?.basePrice}</span>
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCommissionSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-bold text-[#064E3B] mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Laurent Moreau"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-medium text-[#0B1E17]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold text-[#064E3B] mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="moreau@paris-arch.fr"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-medium text-[#0B1E17]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase font-bold text-[#064E3B] mb-1">City or Organization *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ville de Paris / Studio Moreau"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-medium text-[#0B1E17]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold text-[#064E3B] mb-1">Target Delivery Date</label>
                      <input
                        type="text"
                        placeholder="e.g. Autumn 2026 / Flexible"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-medium text-[#0B1E17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-[#064E3B] mb-1">Custom Joinery Notes or Architectural Spec Requirements</label>
                    <textarea
                      rows="3"
                      placeholder="Mention specific room dimensions, access constraints, or matching timber details..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#10B981]/30 focus:outline-none focus:border-[#064E3B] focus:ring-2 focus:ring-[#064E3B]/20 text-sm font-medium text-[#0B1E17] resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:flex-1 py-4 px-6 rounded-full bg-gradient-to-r from-[#064E3B] via-[#059669] to-[#10B981] text-white font-serif font-bold text-base shadow-xl hover:shadow-2xl shadow-[#064E3B]/30 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Lock Log & Send to Joinery Team</span>
                      <ArrowRight className="w-5 h-5 text-[#FDE68A]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCommissionModalOpen(false)}
                      className="w-full sm:w-auto py-4 px-6 rounded-full bg-[#E8EFEB] text-[#0B1E17] hover:bg-white text-sm font-bold transition-all cursor-pointer border border-[#10B981]/25"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-8 space-y-6 animate-fadeIn">
                <div className="w-20 h-20 bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-[#10B981]/30">
                  <Check className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <span className="text-xs uppercase font-bold tracking-widest text-[#059669] bg-[#ECFDF5] px-4 py-1.5 rounded-full border border-[#10B981]/30">
                    Log Reserved & Locked
                  </span>
                  <h3 className="font-serif text-3xl font-bold text-[#0B1E17] mt-2">
                    Commission Request Received!
                  </h3>
                  <p className="text-sm text-[#0F231C]/80 max-w-md mx-auto leading-relaxed">
                    We have temporarily locked <strong className="text-[#064E3B] font-bold font-mono">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.passportId} ({PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.species})</strong> for your project.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F4F8F5] border border-[#10B981]/25 text-left max-w-md mx-auto text-xs space-y-2 text-[#0B1E17]">
                  <div className="flex items-center gap-2 font-bold text-[#064E3B]">
                    <Sparkles className="w-4 h-4 text-[#D97706]" />
                    <span>What Happens Next?</span>
                  </div>
                  <p className="text-[#0F231C]/80 leading-relaxed">
                    1. Our founding team (<strong className="text-[#064E3B]">Ade, Gagan, Tofael, Filip</strong>) will review your joinery requirements.<br />
                    2. Within 24 hours, you will receive exact CAD shop drawings from <strong className="text-[#064E3B]">{PROVENANCE_PRODUCTS.find(p => p.id === studioLog)?.maker.split('(')[0]}</strong> and your official EU Green Deal carbon sequestration certificate.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setCommissionModalOpen(false);
                    setCommissionSubmitted(false);
                  }}
                  className="px-8 py-3.5 rounded-full bg-[#064E3B] text-white font-bold text-sm shadow-lg hover:bg-[#0B1E17] transition-all cursor-pointer"
                >
                  Return to Customizer Studio
                </button>
              </div>
            )}

          </div>
        </div>
      )}



      {/* =====================================================================
          HIGH-RESOLUTION PDF IMAGE LIGHTBOX: PROJECT NETWORK DIAGRAM (CPA)
          ===================================================================== */}
      {activeNetworkModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            
            <div className="p-4 sm:p-6 bg-[#0B1E17] text-white flex items-center justify-between gap-4 border-b border-[#10B981]/30">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#FBBF24] block">
                  Critical Path Network Diagram (CPA) • Duration: 39.9 Weeks
                </span>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                  Second Life Timber Implementation Network
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href="/Network Diagram (1).pdf"
                  download="Project_Network_Diagram_CPA.pdf"
                  className="px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
                >
                  <span>📥 Download PDF (481 KB)</span>
                </a>
                <button
                  onClick={() => setActiveNetworkModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 overflow-auto flex-1 bg-[#FAF8F5] flex items-center justify-center">
              <img
                src="/network-diagram-highres.png"
                alt="Critical Path Network Diagram"
                className="w-full h-auto max-w-none sm:max-w-full rounded-2xl shadow-xl border border-gray-200"
              />
            </div>

            <div className="p-4 bg-white border-t border-gray-200 text-center text-xs text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-2 px-6">
              <span>🚀 <strong>Critical Path:</strong> 1 (Register NGO) → 5 (Municipal Auth) → 8 (Sawmill Partner) → 10 (Manufacturer) → 14 (Website) → 15 (Social Media) → 17 (Municipal Customers).</span>
              <button
                onClick={() => setActiveNetworkModalOpen(false)}
                className="px-6 py-2 rounded-full bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}

      {/* =====================================================================
          HIGH-RESOLUTION STAKEHOLDER COOPERATION MATRIX LIGHTBOX MODAL
          ===================================================================== */}
      {activeStakeholderMatrixModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            
            <div className="p-4 sm:p-6 bg-[#064E3B] text-white flex items-center justify-between gap-4 border-b border-[#10B981]/30">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#FBBF24] block">
                  Mendelow's Power / Interest Mapping • 13 Core Ecosystem Actors
                </span>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                  Official Stakeholder Cooperation Matrix
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveStakeholderMatrixModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 overflow-auto flex-1 bg-[#FAF8F5] flex items-center justify-center">
              <img
                src="/stakeholder-matrix-highres.png"
                alt="Stakeholder Cooperation Matrix - Power vs Interest"
                className="w-full h-auto max-w-none sm:max-w-full rounded-2xl shadow-xl border border-gray-200"
              />
            </div>

            <div className="p-4 bg-white border-t border-gray-200 text-center text-xs text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-2 px-6">
              <span className="text-left">⚡ <strong>Mendelow's Quadrants:</strong> <span className="text-blue-600 font-bold">Manage Closely</span> (Municipalities, Arborists, Customers) • <span className="text-purple-600 font-bold">Keep Satisfied</span> (Forest Dept, EU Regulators) • <span className="text-emerald-600 font-bold">Keep Informed</span> (Sawmills, Public, Residents) • <span className="text-pink-600 font-bold">Monitor</span> (Waste Mgmt).</span>
              <button
                onClick={() => setActiveStakeholderMatrixModalOpen(false)}
                className="px-6 py-2 rounded-full bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors cursor-pointer flex-shrink-0"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
