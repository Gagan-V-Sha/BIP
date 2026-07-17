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
  RefreshCw,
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
  HeartHandshake,
  Users,
  DollarSign,
  Radio,
  Newspaper,
  Volume2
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

const IMPACT_CARDS = [
  {
    title: "Social Impacts",
    subtitle: "Empowering Communities & Building Stewardship",
    color: "from-[#3A4D3A] to-[#243024]",
    accent: "#D4B583",
    icon: HeartHandshake,
    points: [
      { label: "Community Capacity Building", desc: "Integrates fragmented local stakeholders—municipal workers, arborists, sawmills, and designers—into one cohesive, circular value chain while transforming citizens from passive residents into active circular economy participants." },
      { label: "Regional Economic Resilience", desc: "By localizing production and processing, the project retains economic value within the community, fostering regional self-sufficiency and reducing dependence on external timber supply chains." },
      { label: "Educational Awareness & Stewardship", desc: "Shifting public perception of urban trees from 'disposable biomass' to 'valuable cultural and environmental capital' through the documented journey and story of each reclaimed tree." }
    ],
    targetMetric: "480+",
    targetLabel: "Urban Trees Rescued & Transformed (2026–2028)"
  },
  {
    title: "Economic Impacts",
    subtitle: "Sustainable Revenue & Circular Micro-Economies",
    color: "from-[#7D5C34] to-[#5C4224]",
    accent: "#FAF8F5",
    icon: RefreshCw,
    points: [
      { label: "New Municipal Economic Opportunity", desc: "Generates new revenue streams for city governments from urban timber removals while creating reliable manufacturing and processing contracts for local sawmills and design workshops." },
      { label: "Balanced Cash Inflows", desc: "Revenue is generated through high-value timber and product sales, supplemented by external funding such as sponsorships, municipal sustainability grants, and EU circular development grants." },
      { label: "Lean Outflows & Setup Structure", desc: "Operational setup (~€4.5k–€8.5k) is kept exceptionally low through founder volunteering during the initial setup phase until the NGO becomes financially self-sustaining." }
    ],
    targetMetric: "€4.5k–8.5k",
    targetLabel: "Low-Cost Replicable Setup Model per Municipality"
  },
  {
    title: "Environmental Impacts",
    subtitle: "Carbon Storage & Cascading Wood Valorization",
    color: "from-[#2C3A2C] to-[#1E281E]",
    accent: "#E3A857",
    icon: Trees,
    points: [
      { label: "Carbon Stock Conservation", desc: "Prevents the rapid atmospheric release of CO₂ that occurs during firewood combustion or wood chipping by locking sequestered carbon into long-lasting, high-value timber products." },
      { label: "Cascading Use of Wood", desc: "Strictly adheres to the European principle of prioritizing high-value solid material reuse (furniture, civic seating) over low-value energy recovery (firewood/biomass)." },
      { label: "Landfill & Waste Mitigation", desc: "Directly reduces municipal waste management burdens by diverting urban tree debris from landfills or disposal streams into productive public infrastructure." }
    ],
    targetMetric: "412,000 kg",
    targetLabel: "CO₂ Retained in Long-Lived Products"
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

const SETUP_BUDGET_ITEMS = [
  { category: "NGO Registration & Legal Setup", min: 200, max: 400, notes: "Statutes, executive board filing, bank setup" },
  { category: "Design Bank Development (Outsourced)", min: 1600, max: 3200, notes: "Commercial & public/community furniture CAD blueprints" },
  { category: "Website & Branding", min: 600, max: 1200, notes: "Single-page interactive platform, passport tracking portal" },
  { category: "Marketing & Public Relations", min: 400, max: 400, notes: "Regional newspaper outreach, podcast features, social assets" },
  { category: "Partner Certification & Onboarding", min: 600, max: 1000, notes: "Auditing & certifying sawmills and master joiners" },
  { category: "Contingency Fund (8 Months)", min: 1200, max: 2400, notes: "Operational buffer during initial setup & municipal onboarding" }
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
    desc: "Milled from storm-salvaged Vondelpark oak. Includes main dining table, matching 3-seater bench, and 4 high-back slatted chairs. Finished with natural matte bio-oil."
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
    desc: "Handcrafted from Paris linden logs with curved barrel joinery and high-density foam cushions in golden honey velvet. Includes matching coffee table."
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
    desc: "Ergonomic slatted frame seating set with integrated side magazine/book storage pockets, paired with a double-tier slatted low table from Berlin field elm."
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
    desc: "Architectural low credenza featuring sliding slatted tambour doors and open central shelving revealing the London Plane's dramatic flecked ray figure."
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
    desc: "Freestanding open architectural shelving unit with alternating staggered vertical dividers. Ideal for residential living rooms, offices, and libraries."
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
    desc: "Sculptural geometric hourglass end table carved from a single heartwood walnut trunk section. Finished with 4 coats of raw tung oil."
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

const STAKEHOLDER_PANELS = {
  municipalities: {
    title: "Municipalities & Public Institutions",
    subtitle: "Transform urban forestry removals into circular civic infrastructure",
    icon: Building2,
    badge: "SDG 11 & EU Green Deal Partner",
    gives: [
      { title: "Access to Felled Urban Trees", desc: "Notification to SLT logistics when healthy standing trees are scheduled for removal due to infrastructure works, disease control, or safety risks." },
      { title: "Logging & Provenance Permissions", desc: "Allowing our felling arborists and field technicians to affix digital NFC tracking tags and record historical street coordinates." },
      { title: "Circular Procurement Commitment", desc: "Allocating a percentage of municipal school, office, or park furniture budgets to repurchase finished pieces crafted from their own city trees via our Public Design Bank." }
    ],
    gets: [
      { title: "Zero Tipping & Disposal Costs", desc: "Immediate savings on biomass transport, landfill fees, and chipping expenses for quality urban logs." },
      { title: "Documented Climate & SDG Metrics", desc: "Auditable CO₂ retention certificates and circular economy reporting data directly aligned with EU Green Deal compliance." },
      { title: "High-Impact Civic Pride", desc: "Public spaces furnished with stunning, durable pieces carrying brass QR plaques that tell citizens the exact street origin of their furniture." }
    ],
    ctaText: "Request the Municipal Partnership Handbook",
    ctaAction: "municipality"
  },
  homeowners: {
    title: "Private Homeowners & Estates",
    subtitle: "A tree-removal service where your cherished tree gains a second life",
    icon: Home,
    badge: "Free Wood Assessment Service",
    gives: [
      { title: "Tree Removal Notification", desc: "Contacting SLT or our certified arborist network before taking down a mature hardwood tree (Oak, Elm, Ash, Maple, Walnut, Linden) on your property." },
      { title: "Log Salvage Access", desc: "Allowing our specialized boom truck or low-impact salvage trailer to collect the main trunk sections cleanly after felling." }
    ],
    gets: [
      { title: "Offset Removal Costs or Timber Credit", desc: "Depending on log quality and species, receive a direct discount on your arborist felling invoice or a credit toward custom furniture." },
      { title: "Heirloom Custom Furniture Option", desc: "First right of refusal to have our regional master joiners craft a custom dining table, mantelpiece, or garden bench from your very own tree." },
      { title: "Permanent Digital Passport", desc: "An official heirloom certificate recording the exact felling date and GPS coordinates where your family tree stood for decades." }
    ],
    ctaText: "Book a Free Homeowner Tree Assessment",
    ctaAction: "homeowner"
  },
  makers: {
    title: "Regional Sawmills & Master Makers",
    subtitle: "Join our accredited urban timber supply chain & design guild",
    icon: Wrench,
    badge: "Accredited Artisan Guild",
    gives: [
      { title: "Precision Milling & Solar Drying", desc: "(Sawmills) High-standard band-sawing with metal detection and moisture-controlled solar kiln seasoning of urban hardwood logs." },
      { title: "Master Craftsmanship & Joinery", desc: "(Makers) Designing and building high-durability furniture adhering to SLT VOC-free, repairable, and circular design standards using our Commercial & Public Design Banks." },
      { title: "Chain of Custody Maintenance", desc: "Logging slab dimensions, moisture percentages, and finished piece serial numbers into the SLT digital tracking portal." }
    ],
    gets: [
      { title: "Guaranteed High-Value Raw Timber", desc: "Consistent, locally sourced hardwood slabs with compelling backstory—free from international import tariffs and shipping delays." },
      { title: "Direct Public & Corporate Contracts", desc: "Access to lucrative municipal procurement orders, school district fit-outs, and eco-conscious private architectural commissions." },
      { title: "Brand Differentiation & Storytelling", desc: "Use of the official 'Second Life for Trees' quality seal, digital passports, and inclusion in our pan-European circular design directory." }
    ],
    ctaText: "Apply to Join the Sawmill & Maker Network",
    ctaAction: "maker"
  }
};

const SDG_ALIGNMENT = [
  {
    number: "11",
    title: "Sustainable Cities & Communities",
    desc: "Safeguarding civic tree heritage and upgrading urban green spaces with long-lasting, locally manufactured public infrastructure.",
    color: "#FD9D24"
  },
  {
    number: "12",
    title: "Responsible Consumption & Production",
    desc: "Implementing zero-waste cascading wood valorization—moving from linear wood disposal to closed-loop regional manufacturing.",
    color: "#BF8B2E"
  },
  {
    number: "13",
    title: "Climate Action",
    desc: "Locking atmospheric biogenic carbon in durable wood products for decades, preventing immediate CO₂ emissions from incineration.",
    color: "#3F7E44"
  },
  {
    number: "15",
    title: "Life on Land",
    desc: "Promoting sustainable urban canopy stewardship, tree health monitoring, and biodiversity valorization across municipalities.",
    color: "#56C02B"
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
  
  // Provenance Gallery State
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [expandedPassportId, setExpandedPassportId] = useState(null);
  
  // Stakeholder Section State
  const [activeStakeholder, setActiveStakeholder] = useState("municipalities");

  // Impact Section State (Economic vs Sustainability Graphs)
  const [activeImpactTab, setActiveImpactTab] = useState("all"); // 'all' | 'economic' | 'sustainability'

  // Roadmap & WBS State
  const [activeWbsTab, setActiveWbsTab] = useState("all");
  const [activeCanvasModalOpen, setActiveCanvasModalOpen] = useState(false);
  const [activeNetworkModalOpen, setActiveNetworkModalOpen] = useState(false);
  const [networkInlineZoom, setNetworkInlineZoom] = useState("readable"); // 'fit' | 'readable' | 'detail' | 'ultra'
  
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
  }, [activeStudioTab, categoryFilter, activeWbsTab]);

  // Smooth Scroll Helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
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

  const filteredProducts = categoryFilter === "All"
    ? PROVENANCE_PRODUCTS
    : PROVENANCE_PRODUCTS.filter(p => p.category === categoryFilter);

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
                  setActiveStakeholder('municipalities');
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

          {/* PART 3: Detailed UN SDG Targets Box (Deep Dive on first page) */}
          <div data-flow="up" className="flow-reveal-up bg-gradient-to-br from-[#064E3B] via-[#0B1E17] to-[#042F2E] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-[#10B981]/40">
            <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
              <span className="text-xs uppercase font-bold tracking-widest text-[#FBBF24] bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
                Detailed Policy Breakdown
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl font-bold text-white mt-3 mb-2">
                Auditable SDG & European Green Deal Metrics
              </h3>
              <p className="text-xs sm:text-sm text-[#ECFDF5]/80">
                Shifting urban biomass from thermal energy recovery (incineration) to permanent biogenic carbon storage in civic furniture.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {SDG_ALIGNMENT.map((sdg) => (
                <div
                  key={sdg.number}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/15 flex flex-col justify-between hover:border-[#FBBF24]/60 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span 
                        className="w-11 h-11 rounded-xl flex items-center justify-center font-mono text-lg font-extrabold text-white shadow-md"
                        style={{ backgroundColor: sdg.color }}
                      >
                        {sdg.number}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[#FDE68A] bg-black/30 px-2 py-0.5 rounded">UN Target</span>
                    </div>
                    <h4 className="font-serif text-base font-bold text-white mb-1.5">
                      {sdg.title}
                    </h4>
                    <p className="text-[11px] text-[#ECFDF5]/80 leading-relaxed">
                      {sdg.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-2.5 border-t border-white/15 flex items-center gap-1.5 text-[10px] text-[#FBBF24] font-bold">
                    <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                    <span>Auditable Indicator</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Cascading Principle Bottom Strip inside the First Page box */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#ECFDF5] relative z-10">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-[#FBBF24] flex-shrink-0" />
                <span>We adhere strictly to the European Cascading Principle for Wood: solid wood products first, repair second, clean energy only as absolute last resort.</span>
              </div>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-5 py-2.5 rounded-full bg-[#FBBF24] text-[#0B1E17] font-bold hover:bg-white transition-all flex-shrink-0 cursor-pointer shadow-md text-xs"
              >
                Inquire on Policy Brief
              </button>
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
                  <span className={`font-serif font-bold text-sm sm:text-base line-clamp-1 ${
                    isSelected ? 'text-white' : 'text-[#0B1E17]'
                  }`}>
                    {stage.title.split('. ')[1]}
                  </span>
                  <span className={`text-xs mt-1 font-medium line-clamp-1 ${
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

          {/* PART 2: Interactive Exchange Panels (Detailed Input vs Output Tabs) */}
          <div data-flow="up" className="flow-reveal-up mb-8">
            <div className="text-center mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-[#064E3B] font-bold block mb-2">Deep Dive Interactive Matrix</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17]">What Each Partner Gives & Gets</h3>
              
              <div className="mt-6 inline-flex p-2 rounded-2xl bg-white/80 backdrop-blur-md border border-[#10B981]/25 shadow-md max-w-full overflow-x-auto gap-2">
                {[
                  { id: "municipalities", label: "For Municipalities", icon: Building2 },
                  { id: "homeowners", label: "For Homeowners", icon: Home },
                  { id: "makers", label: "For Sawmills & Makers", icon: Wrench }
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isSelected = activeStakeholder === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveStakeholder(tab.id)}
                      className={`px-5 py-3 rounded-xl font-serif font-bold text-sm sm:text-base transition-all duration-300 cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#064E3B] to-[#059669] text-white shadow-lg shadow-[#064E3B]/25'
                          : 'text-[#0B1E17] hover:text-[#064E3B] hover:bg-[#10B981]/10'
                      }`}
                    >
                      <TabIcon className={`w-4 h-4 ${isSelected ? 'text-[#FDE68A]' : 'text-[#059669]'}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {(() => {
              const panel = STAKEHOLDER_PANELS[activeStakeholder];
              const PanelIcon = panel.icon;
              return (
                <div className="glass-panel bg-white/90 backdrop-blur-2xl rounded-3xl border-2 border-[#10B981]/25 p-8 sm:p-12 shadow-2xl animate-fadeIn">
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#10B981]/20">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D97706] to-[#B45309] text-white flex items-center justify-center shadow-lg flex-shrink-0">
                        <PanelIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#D97706] block">{panel.badge}</span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17]">{panel.title}</h3>
                      </div>
                    </div>
                    
                    <p className="text-sm font-medium text-[#064E3B] md:max-w-xs italic">
                      {panel.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
                    <div className="bg-gradient-to-br from-[#E8EFEB] to-[#ECFDF5] p-6 sm:p-8 rounded-3xl border border-[#10B981]/20 shadow-sm">
                      <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#10B981]/20">
                        <div className="w-7 h-7 rounded-xl bg-[#D97706] text-white flex items-center justify-center text-xs font-bold shadow-sm">1</div>
                        <h4 className="font-serif text-lg font-bold text-[#0B1E17]">What You Contribute (Input)</h4>
                      </div>
                      <div className="space-y-6">
                        {panel.gives.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#D97706] flex-shrink-0 mt-0.5" />
                            <div>
                              <h5 className="text-sm font-bold text-[#0B1E17]">{item.title}</h5>
                              <p className="text-xs sm:text-sm text-[#0F231C]/80 leading-relaxed mt-1">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white p-6 sm:p-8 rounded-3xl border border-[#10B981]/30 shadow-xl">
                      <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-[#10B981]/30">
                        <div className="w-7 h-7 rounded-xl bg-[#FBBF24] text-[#0B1E17] flex items-center justify-center text-xs font-bold shadow-sm">2</div>
                        <h4 className="font-serif text-lg font-bold text-white">What You Gain (Value & Impact)</h4>
                      </div>
                      <div className="space-y-6">
                        {panel.gets.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#FBBF24] flex-shrink-0 mt-0.5" />
                            <div>
                              <h5 className="text-sm font-bold text-white">{item.title}</h5>
                              <p className="text-xs sm:text-sm text-[#ECFDF5]/85 leading-relaxed mt-1">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#10B981]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#064E3B] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                      Standard non-profit cooperation agreement compliant with municipal & regional regulations.
                    </span>

                    <button
                      onClick={() => {
                        if (panel.ctaAction === 'homeowner') {
                          setTreeRemovalModalOpen(true);
                        } else {
                          setContactAudience(panel.ctaAction);
                          scrollToSection('contact');
                        }
                      }}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#B45309] text-white font-serif font-bold text-sm sm:text-base hover:from-[#B45309] hover:to-[#92400E] shadow-lg hover:shadow-xl shadow-[#D97706]/25 transition-all cursor-pointer flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                    >
                      <span>{panel.ctaText}</span>
                      <ArrowRight className="w-4 h-4 text-[#FDE68A]" />
                    </button>
                  </div>

                </div>
              );
            })()}

            {/* =====================================================================
                OFFICIAL SOCIALLY ENGAGED PROJECT CANVAS (UNIVERSITÉ LAVAL V1)
                ===================================================================== */}
            <div className="mt-16 glass-card bg-white/95 rounded-3xl border-2 border-[#10B981]/35 p-6 sm:p-10 shadow-2xl relative overflow-hidden animate-fadeIn">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 mb-8 border-b border-[#10B981]/20">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#064E3B] text-white flex items-center justify-center shadow-lg flex-shrink-0">
                    <QrCode className="w-8 h-8 text-[#FDE68A]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D97706] bg-[#D97706]/10 px-3 py-1 rounded-full block w-fit mb-1">
                      Auditable Academic Framework • Université Laval (V1 - 13.7.2026)
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17]">
                      Official Socially Engaged Project Canvas
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
                  <a
                    href="/Canvas (2).pdf"
                    download="Socially_Engaged_Project_Canvas_V1.pdf"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <span>📥 Download Original PDF (205 KB)</span>
                  </a>
                  <button
                    onClick={() => setActiveCanvasModalOpen(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#0B1E17] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <span>🔍 Fullscreen High-Res Zoom</span>
                  </button>
                </div>
              </div>

              <div 
                onClick={() => setActiveCanvasModalOpen(true)}
                className="relative rounded-2xl overflow-hidden border-2 border-[#10B981]/30 bg-[#FAF8F5] cursor-pointer group shadow-inner max-h-[500px] flex items-center justify-center transition-all duration-300 hover:border-[#10B981]/60"
              >
                <img
                  src="/canvas-highres.png"
                  alt="Socially Engaged Project Canvas V1"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                  <span className="px-6 py-3 rounded-full bg-white text-[#0B1E17] font-bold text-sm shadow-2xl flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    🔍 Click to open crystal-clear fullscreen interactive viewer
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#0F231C]/85 font-medium">
                <div className="p-3.5 rounded-xl bg-[#E8EFEB]/60 border border-[#10B981]/20">
                  <strong className="text-[#064E3B] block mb-0.5">🤝 Multi-Stakeholder Sync</strong>
                  City arborists, sawmills, municipalities, designers & NGOs aligned.
                </div>
                <div className="p-3.5 rounded-xl bg-[#E8EFEB]/60 border border-[#10B981]/20">
                  <strong className="text-[#064E3B] block mb-0.5">⚙️ Core Activities</strong>
                  Authorisation, CRM, supply chain, tree removal & public storytelling.
                </div>
                <div className="p-3.5 rounded-xl bg-[#E8EFEB]/60 border border-[#10B981]/20">
                  <strong className="text-[#064E3B] block mb-0.5">🎯 Target Audience</strong>
                  Schools, parks, offices, bus stops & private conscious citizens.
                </div>
                <div className="p-3.5 rounded-xl bg-[#E8EFEB]/60 border border-[#10B981]/20">
                  <strong className="text-[#064E3B] block mb-0.5">🔁 Continuity & Growth</strong>
                  Regional pilot expanding to national and European circular hubs.
                </div>
              </div>
            </div>

            {/* =====================================================================
                OFFICIAL PROJECT NETWORK DIAGRAM (CRITICAL PATH ANALYSIS - 39.9 WEEKS)
                ===================================================================== */}
            <div className="mt-12 glass-card bg-white/95 rounded-3xl border-2 border-[#10B981]/35 p-6 sm:p-10 text-left shadow-2xl relative overflow-hidden animate-fadeIn">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 mb-6 border-b border-[#10B981]/20">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B1E17] text-white flex items-center justify-center shadow-lg flex-shrink-0">
                    <Sparkles className="w-8 h-8 text-[#FDE68A]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#059669] bg-[#ECFDF5] px-3 py-1 rounded-full block w-fit mb-1 border border-[#10B981]/30">
                      Critical Path: 1 → 5 → 8 → 10 → 14 → 15 → 17 • Duration: 39.9 Weeks
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1E17]">
                      Official CPA Project Network Diagram
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                  <a
                    href="/Network Diagram (1).pdf"
                    download="Project_Network_Diagram_CPA.pdf"
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white text-xs font-bold shadow-md hover:shadow-xl transition-all flex items-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <span>📥 Download PDF (481 KB)</span>
                  </a>
                  <button
                    onClick={() => setActiveNetworkModalOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#0B1E17] hover:bg-[#064E3B] text-white text-xs font-bold shadow-md hover:shadow-xl transition-all flex items-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5"
                  >
                    <span>🔍 Fullscreen Modal</span>
                  </button>
                </div>
              </div>

              {/* Inline Zoom Controls Bar */}
              <div className="mb-4 p-3 rounded-2xl bg-[#E8EFEB] border border-[#10B981]/30 flex flex-wrap items-center justify-between gap-3 text-xs font-bold text-[#0B1E17]">
                <div className="flex items-center gap-2 text-[#064E3B]">
                  <Sliders className="w-4 h-4 text-[#D97706]" />
                  <span>👉 Instant Inline Viewport (No Click Needed):</span>
                  <span className="font-normal text-[#0F231C]/80 hidden sm:inline">Scroll horizontally across the timeline to trace all 17 tasks.</span>
                </div>

                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl shadow-xs border border-[#10B981]/20">
                  <button
                    type="button"
                    onClick={() => setNetworkInlineZoom("fit")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      networkInlineZoom === "fit" ? "bg-[#064E3B] text-white shadow-sm" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    Fit Screen
                  </button>
                  <button
                    type="button"
                    onClick={() => setNetworkInlineZoom("readable")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      networkInlineZoom === "readable" ? "bg-[#064E3B] text-white shadow-sm" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <span>⭐ 100% Readable</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNetworkInlineZoom("detail")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      networkInlineZoom === "detail" ? "bg-[#064E3B] text-white shadow-sm" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    150% Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => setNetworkInlineZoom("ultra")}
                    className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                      networkInlineZoom === "ultra" ? "bg-[#064E3B] text-white shadow-sm" : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    200% Ultra
                  </button>
                </div>
              </div>

              {/* Wide Horizontal Panning Viewport */}
              <div 
                className="relative rounded-2xl overflow-x-auto overflow-y-hidden border-2 border-[#10B981]/40 bg-[#FAF8F5] shadow-inner max-h-[580px] py-8 px-6 transition-all duration-300 custom-scrollbar cursor-grab active:cursor-grabbing"
              >
                <div className={`transition-all duration-300 mx-auto ${
                  networkInlineZoom === "fit"
                    ? "w-full max-w-full"
                    : networkInlineZoom === "readable"
                    ? "min-w-[1600px] sm:min-w-[2100px]"
                    : networkInlineZoom === "detail"
                    ? "min-w-[2400px] sm:min-w-[3000px]"
                    : "min-w-[3400px] sm:min-w-[4200px]"
                }`}>
                  <img
                    src="/network-diagram-highres.png"
                    alt="Project Network Diagram CPA"
                    className="w-full h-auto rounded-xl shadow-md border border-gray-200 bg-white p-2"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between text-xs text-[#0F231C]/80 bg-[#F4F8F5] p-4 rounded-xl border border-[#10B981]/20">
                <span className="font-bold text-[#064E3B] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  <span>🚀 Zero Slack on Critical Path: Every key decision (NGO Reg → Municipal Auth → Sawmill → Manufacturing → Web/Media) directly controls project delivery.</span>
                </span>
                <span className="font-mono bg-white px-3 py-1 rounded-md border shadow-xs font-bold text-[#0B1E17]">Total Duration: 39.9 Weeks</span>
              </div>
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

                {/* Graph 2: Setup Cost Allocation (Midpoint Total: €6,600) */}
                <div className="lg:col-span-6 bg-white/95 rounded-3xl p-6 sm:p-8 border-2 border-[#10B981]/25 shadow-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase bg-[#FEF3C7] text-[#B45309] px-2.5 py-1 rounded">Lean Hub Economics</span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1E17] mt-3 mb-1">Setup Cost Allocation (Midpoint Total: €6,600)</h4>
                    <p className="text-xs text-gray-600 italic mb-6">(All logistics, facility, and software are in-kind contributions via municipal partners)</p>

                    {/* Visual Progress Bar Breakdown (Representing Pie Chart) */}
                    <div className="space-y-3">
                      {/* Bar 1: Design Bank */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600 inline-block"/> Design Bank (€2,400)</span>
                          <span className="font-mono">36.4%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 rounded-full" style={{ width: "36.4%" }} />
                        </div>
                      </div>

                      {/* Bar 2: Contingency */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"/> Contingency (€1,800)</span>
                          <span className="font-mono">27.3%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: "27.3%" }} />
                        </div>
                      </div>

                      {/* Bar 3: Website & Brand */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-slate-700 inline-block"/> Website & Brand (€900)</span>
                          <span className="font-mono">13.6%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-slate-700 rounded-full" style={{ width: "13.6%" }} />
                        </div>
                      </div>

                      {/* Bar 4: Certifications */}
                      <div>
                        <div className="flex justify-between text-xs font-bold mb-1">
                          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-purple-600 inline-block"/> Certifications (€800)</span>
                          <span className="font-mono">12.1%</span>
                        </div>
                        <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-600 rounded-full" style={{ width: "12.1%" }} />
                        </div>
                      </div>

                      {/* Bar 5: Marketing/PR & NGO */}
                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"/> Marketing/PR (€400)</span>
                            <span className="font-mono">6.1%</span>
                          </div>
                          <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: "6.1%" }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-[11px] font-bold mb-1">
                            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block"/> NGO Reg. (€300)</span>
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
                    <span>⚡ <strong>Minimal Capital Barrier:</strong> Replicable city hub setup for just €6.6k midpoint budget.</span>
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

          {/* PART 3: TRIPLE-BOTTOM-LINE CARDS & PILOT GOALS STRIP */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1E17]">
              Social, Economic & Environmental Pillars
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {IMPACT_CARDS.map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <div 
                  key={idx}
                  className="glass-card bg-white/90 rounded-3xl p-8 border border-[#10B981]/25 shadow-lg hover:shadow-2xl flex flex-col justify-between transition-all duration-400 transform hover:-translate-y-2 relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-transparent via-[#10B981]/10 to-[#F59E0B]/15 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-500" />
                  
                  <div>
                    <div className="flex items-center gap-3.5 mb-6">
                      <div className="w-13 h-13 p-3 rounded-2xl bg-[#064E3B] text-[#FBBF24] flex items-center justify-center shadow-lg shadow-[#064E3B]/20 group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">Pillar 0{idx + 1}</span>
                        <h3 className="font-serif text-xl font-bold text-[#0B1E17] leading-tight">{card.title}</h3>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-[#0F231C]/90 mb-6 pb-4 border-b border-[#10B981]/15 leading-relaxed">
                      {card.subtitle}
                    </p>

                    <div className="space-y-4 mb-8">
                      {card.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#10B981]/20 text-[#059669] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                            ✓
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-[#0B1E17]">{pt.label}</h4>
                            <p className="text-xs text-[#0F231C]/75 leading-relaxed mt-0.5">{pt.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-5 border-t border-[#10B981]/15 bg-[#ECFDF5]/60 -mx-8 -mb-8 p-6 rounded-b-3xl">
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
                        {card.targetMetric}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#D97706] bg-white px-2.5 py-1 rounded-md border border-[#10B981]/25 shadow-2xs">
                        Target / Metric
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#0F231C]/80 mt-1">
                      {card.targetLabel}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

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
          PROVENANCE SHOWCASE ("Tree Passports" Gallery with Card Flip/Expand)
          ===================================================================== */}
      <section id="provenance" className="relative py-20 md:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
                Digital Tree Passports
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-3">
                Provenance Showcase
              </h2>
              <p className="text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
                Every Second Life product carries a permanent brass medallion and digital tree passport from our Design Banks. Click <span className="font-semibold text-[#064E3B]">"View Tree Passport"</span> on any piece to inspect its species, felling street, sawmill, and carbon retention.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["All", "Public Seating", "Educational", "Community & Dining", "Architectural"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
                    categoryFilter === cat
                      ? 'bg-gradient-to-r from-[#064E3B] to-[#059669] text-white border-[#10B981] shadow-lg shadow-[#064E3B]/25 -translate-y-0.5'
                      : 'glass-card bg-white/80 text-[#0B1E17] hover:bg-white border-[#10B981]/25 hover:border-[#10B981]/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProducts.map((product) => {
              const isExpanded = expandedPassportId === product.id;
              return (
                <div
                  key={product.id}
                  className="glass-card bg-white/90 rounded-3xl border-2 border-[#10B981]/25 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-400 flex flex-col justify-between relative transform hover:-translate-y-1.5 group"
                >
                  <div className={`${product.imageColor} p-6 sm:p-8 text-white relative overflow-hidden`}>
                    {product.imageUrl && (
                      <div className="absolute inset-0 z-0">
                        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
                      </div>
                    )}
                    <div className="absolute top-0 right-0 p-4 opacity-15 transform group-hover:rotate-12 transition-transform duration-500 z-1">
                      <TreeEmblem className="w-36 h-36" />
                    </div>

                    <div className="flex items-center justify-between mb-4 relative z-10">
                      <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/25">
                        {product.category}
                      </span>
                      <span className="text-xs font-mono font-bold px-3.5 py-1 rounded-lg bg-white text-[#0B1E17] shadow-sm">
                        {product.passportId}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white relative z-10 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm font-medium text-white/90 italic relative z-10">
                      Crafted from: {product.species}
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white/80">
                    <div>
                      <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-2xl bg-[#E8EFEB]/60 border border-[#10B981]/20">
                        <div className="flex items-start gap-2.5">
                          <MapPin className="w-4 h-4 text-[#D97706] mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-[10px] uppercase font-bold text-[#059669] block">Felling Street</span>
                            <span className="text-xs font-bold text-[#0B1E17] line-clamp-1">{product.origin}</span>
                            <span className="text-[11px] text-[#0F231C]/75 block">{product.city}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Calendar className="w-4 h-4 text-[#064E3B] mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="text-[10px] uppercase font-bold text-[#059669] block">Tree Age & Felling</span>
                            <span className="text-xs font-bold text-[#0B1E17] block">{product.treeAge}</span>
                            <span className="text-[11px] text-[#0F231C]/75 block">{product.fellingDate}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[#0F231C]/85 leading-relaxed mb-6">
                        {product.description}
                      </p>

                      {isExpanded && (
                        <div className="mb-6 p-6 rounded-2xl bg-gradient-to-br from-[#064E3B] to-[#0B1E17] text-white border border-[#10B981]/40 shadow-inner animate-fadeIn space-y-4">
                          <div className="flex items-center justify-between border-b border-[#10B981]/30 pb-3">
                            <div className="flex items-center gap-2">
                              <QrCode className="w-5 h-5 text-[#FBBF24]" />
                              <span className="font-serif font-bold text-base text-white">Official Digital Tree Passport</span>
                            </div>
                            <span className="text-[10px] uppercase font-mono bg-[#F59E0B] text-[#0B1E17] px-2.5 py-0.5 rounded-md font-bold">
                              Verified NFC Tag
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[10px]">Reason for Felling</span>
                              <span className="font-semibold text-white mt-0.5 block">{product.fellingReason}</span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[10px]">GPS Felling Coordinates</span>
                              <span className="font-mono font-semibold text-[#ECFDF5] mt-0.5 block">{product.gps}</span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[10px]">Certified Local Sawmill</span>
                              <span className="font-semibold text-white mt-0.5 block">{product.sawmill}</span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                              <span className="text-[#FDE68A] block font-bold uppercase text-[10px]">Regional Craft Studio</span>
                              <span className="font-semibold text-white mt-0.5 block">{product.maker}</span>
                            </div>
                          </div>

                          <div className="pt-2 flex items-center justify-between text-xs bg-black/30 p-3.5 rounded-xl border border-white/15">
                            <span className="font-medium text-[#D1FAE5]">Carbon Sequestered & Retained:</span>
                            <span className="font-mono font-extrabold text-[#FBBF24] text-sm">{product.carbonLocked}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#10B981]/20 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#059669] font-bold">
                        Dims: {product.dimensions}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setStudioLog(product.id);
                            setActiveStudioTab('customizer');
                            scrollToSection('studio');
                          }}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#064E3B] text-[#ECFDF5] hover:bg-[#0B1E17] transition-all cursor-pointer flex items-center gap-1.5 shadow-md transform hover:-translate-y-0.5"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#FDE68A]" />
                          <span>Customize with Log</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setExpandedPassportId(isExpanded ? null : product.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                            isExpanded
                              ? 'bg-[#0B1E17] text-white shadow-md'
                              : 'bg-gradient-to-r from-[#D97706] to-[#B45309] text-white hover:from-[#B45309] hover:to-[#92400E] shadow-md'
                          }`}
                        >
                          <QrCode className="w-3.5 h-3.5 text-[#FDE68A]" />
                          <span>{isExpanded ? "Close" : "Passport"}</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 sm:p-10 rounded-3xl glass-card bg-gradient-to-r from-[#E8EFEB] to-[#ECFDF5] border border-[#10B981]/30 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="text-left">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1E17]">Looking for custom municipal or corporate fit-outs?</h3>
              <p className="text-sm text-[#0F231C]/80 mt-1.5">We can match your upcoming architectural projects with felled trees scheduled from your specific district via our Design Banks.</p>
            </div>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#064E3B] to-[#059669] text-white text-xs sm:text-sm font-bold hover:from-[#059669] hover:to-[#10B981] transition-all flex-shrink-0 cursor-pointer shadow-lg shadow-[#064E3B]/25 transform hover:-translate-y-0.5"
            >
              Request Design Bank Catalog
            </button>
          </div>

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Roadmap (#roadmap) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#FAF8F5]">
            <path d="M0,0 C300,80 600,-40 900,60 C1050,110 1150,20 1200,30 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          NEW: WORK BREAKDOWN STRUCTURE (WBS) & PROJECT SETUP BUDGET
          ===================================================================== */}
      <section id="roadmap" className="relative py-20 md:py-32 bg-gradient-to-b from-[#FAF8F5] via-[#F4F8F5] to-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
              Implementation Blueprint
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-4">
              Work Breakdown Structure & Setup Budget
            </h2>
            <p className="text-base sm:text-lg text-[#0F231C]/80 leading-relaxed">
              To guarantee seamless execution across European municipalities, our team (<strong className="text-[#064E3B] font-bold">Ade, Gagan, Tofael, Filip</strong>) has structured the initiative into 7 core WBS work packages and a lean volunteer setup budget.
            </p>

            {/* WBS Filter Tabs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => setActiveWbsTab("all")}
                className={`px-5 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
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
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {filteredWbs.map((pkg) => (
              <div
                key={pkg.id}
                className="glass-card bg-white/85 rounded-3xl p-6 sm:p-7 border border-[#10B981]/25 shadow-lg hover:shadow-2xl flex flex-col justify-between transition-all duration-400 transform hover:-translate-y-1.5 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${pkg.color} shadow-2xs`}>
                      {pkg.activitiesCount}
                    </span>
                    <span className="text-xs font-mono font-bold text-[#059669]">
                      Package 0{pkg.id}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0B1E17] mb-4 pb-3 border-b border-[#10B981]/15 group-hover:text-[#059669] transition-colors">
                    {pkg.title}
                  </h3>
                  <ul className="space-y-3 text-xs sm:text-sm text-[#0F231C]/85">
                    {pkg.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Setup Budget Table & Financial Sustainability Panel */}
          <div className="glass-panel bg-white/90 backdrop-blur-2xl rounded-3xl border-2 border-[#10B981]/25 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Box: Setup Budget Breakdown Table */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-gradient-to-br from-[#E8EFEB] to-[#ECFDF5] border-b lg:border-b-0 lg:border-r border-[#10B981]/20">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-[#D97706]">Financial Setup Structure</span>
                  <h3 className="font-serif text-2xl font-bold text-[#0B1E17]">Setup Budget Breakdown (~€4,500–€8,500)</h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#D97706]/15 flex items-center justify-center text-[#D97706] shadow-sm">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl bg-white/90 border border-[#10B981]/20 shadow-sm">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#10B981]/25 text-[#064E3B] bg-[#ECFDF5]">
                      <th className="py-3.5 px-3 font-bold uppercase">Activity Category</th>
                      <th className="py-3.5 px-3 font-bold uppercase text-right">Cost Range (EUR)</th>
                      <th className="py-3.5 px-3 font-bold uppercase">Key Deliverable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#10B981]/15 text-[#0B1E17]">
                    {SETUP_BUDGET_ITEMS.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#E8EFEB]/60 transition-colors">
                        <td className="py-3.5 px-3 font-bold">{row.category}</td>
                        <td className="py-3.5 px-3 font-mono font-bold text-[#064E3B] text-right">
                          €{row.min} – €{row.max}
                        </td>
                        <td className="py-3.5 px-3 text-[#0F231C]/75 text-xs">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-[#10B981]/30 bg-[#ECFDF5] font-bold text-sm sm:text-base text-[#0B1E17]">
                      <td className="py-4 px-3">Total Estimated Setup Cost:</td>
                      <td className="py-4 px-3 font-mono text-[#064E3B] text-right">€4,500 – €8,500</td>
                      <td className="py-4 px-3 text-xs text-[#D97706] font-normal italic">Lean setup via founder volunteering</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Right Box: Cash Inflows, Outflows & Founder Volunteering Model */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-white/80">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#064E3B]">
                  Long-Term Financial Model
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#0B1E17] mt-1 mb-4">
                  Inflows, Outflows & Self-Sustainability
                </h3>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-[#064E3B]/5 border border-[#064E3B]/20 shadow-xs">
                    <span className="font-bold text-[#064E3B] uppercase block text-[11px] mb-1">Cash Inflows (Revenue)</span>
                    <p className="text-[#0B1E17] leading-relaxed">
                      Generated through timber and finished furniture sales (via Commercial & Public Design Banks), supplemented by municipal sustainability funding, corporate sponsorships, and EU circular grants.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F59E0B]/5 border border-[#F59E0B]/20 shadow-xs">
                    <span className="font-bold text-[#D97706] uppercase block text-[11px] mb-1">Cash Outflows (Operating Costs)</span>
                    <p className="text-[#0B1E17] leading-relaxed">
                      Includes timber transportation and logistics, precision milling fees paid to partner sawmills, artisan joinery costs, and standard NGO operational expenses.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-[#10B981]/20 shadow-xs">
                    <span className="font-bold text-[#0B1E17] uppercase block text-[11px] mb-1">Founder Volunteering & Compensation</span>
                    <p className="text-[#0F231C]/80 leading-relaxed text-xs">
                      The early set-up phase requires focused effort with minimal resources. The co-founders (<strong className="text-[#064E3B]">Ade, Gagan, Tofael, Filip</strong>) volunteer their time during setup, with the vision that once operations are established and self-sustaining, revenue from furniture sales will financially sustain the NGO and compensate founders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#10B981]/20 flex items-center justify-between text-xs text-[#059669] font-bold">
                <span>✓ CPM / PERT Scheduled</span>
                <span>✓ Low-Cost Replicability across Europe</span>
              </div>
            </div>

          </div>

        </div>

        {/* Organic Flow SVG Wave Divider transitioning into Stakeholders (#stakeholders) */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 sm:h-20 text-[#F4F8F5]">
            <path d="M0,0 C200,90 400,-40 600,60 C800,160 1000,10 1200,30 L1200,120 L0,120 Z" fill="currentColor"></path>
          </svg>
        </div>
      </section>

      {/* =====================================================================
          ABOUT THE CONSORTIUM, FOUNDING TEAM (Ade, Gagan, Tofael, Filip) & COMMS PLAN
          ===================================================================== */}
      <section id="about" className="relative py-20 md:py-32 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <div className="lg:col-span-7">
              <span className="text-xs uppercase font-bold tracking-widest text-[#D97706] bg-[#F59E0B]/15 px-4 py-1.5 rounded-full border border-[#F59E0B]/25">
                About the Consortium
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1E17] mt-4 mb-6 leading-tight">
                Consortium Execution & Multi-Channel Communication Plan
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-[#0F231C]/85 leading-relaxed">
                <p>
                  To successfully deliver our circular model across municipal boundaries, we combine strong community outreach with structured stakeholder workflows and educational digital storytelling.
                </p>
                <p>
                  Our execution framework ensures every felled tree is tracked, evaluated for carbon impact, and matched with local makers through transparent communication channels:
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                  <div className="p-4 rounded-2xl glass-card bg-white/80 border border-[#10B981]/20 shadow-xs hover:shadow-md transition-shadow">
                    <strong className="text-[#064E3B] block font-serif text-base mb-1">Municipal Sync</strong>
                    <span className="text-xs text-[#0F231C]/75">Regular arborist briefings and direct digital intake forms for rapid hazard felling coordination.</span>
                  </div>
                  <div className="p-4 rounded-2xl glass-card bg-white/80 border border-[#10B981]/20 shadow-xs hover:shadow-md transition-shadow">
                    <strong className="text-[#064E3B] block font-serif text-base mb-1">Citizen Education</strong>
                    <span className="text-xs text-[#0F231C]/75">Transparent QR-coded tree passports placed on finished public benches and library installations.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-[#E8EFEB] to-[#ECFDF5] p-8 sm:p-10 rounded-3xl border-2 border-[#10B981]/25 shadow-xl">
              <h3 className="font-serif text-xl font-bold text-[#0B1E17] mb-6 pb-4 border-b border-[#10B981]/20 flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#D97706] text-white flex items-center justify-center shadow-sm">
                  <Volume2 className="w-5 h-5" />
                </div>
                <span>Multi-Channel Communication Plan</span>
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-[#064E3B] text-[#FBBF24] flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1E17]">Digital Channels & Storytelling</h4>
                    <p className="text-xs text-[#0F231C]/75 mt-0.5 leading-relaxed">Instagram, Facebook, and LinkedIn share live tree felling rescues, educational circular content, and QR tree passport updates to engage conscious citizens.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-[#D97706] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1E17]">Stakeholder Alignment Meetings</h4>
                    <p className="text-xs text-[#0F231C]/75 mt-0.5 leading-relaxed">Regular collaborative discussions and CRM workflows keep municipalities, arborists, and sawmills perfectly synchronized across all WBS phases.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-[#10B981] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-sm">
                    <Newspaper className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B1E17]">Regional Press & Podcasts</h4>
                    <p className="text-xs text-[#0F231C]/75 mt-0.5 leading-relaxed">Partnerships with local newspapers, civic podcasts, and regional media outlets highlight municipal SDG leadership and attract external grant funding.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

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
          HIGH-RESOLUTION PDF IMAGE LIGHTBOX: SOCIALLY ENGAGED PROJECT CANVAS
          ===================================================================== */}
      {activeCanvasModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            
            <div className="p-4 sm:p-6 bg-[#064E3B] text-white flex items-center justify-between gap-4 border-b border-[#10B981]/30">
              <div>
                <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#FBBF24] block">
                  Université Laval V1 Framework (13.7.2026)
                </span>
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-white mt-0.5">
                  Socially Engaged Project Canvas: Second Life for Timber
                </h3>
              </div>
              
              <div className="flex items-center gap-2">
                <a
                  href="/Canvas (2).pdf"
                  download="Socially_Engaged_Project_Canvas_V1.pdf"
                  className="px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md whitespace-nowrap"
                >
                  <span>📥 Download PDF (205 KB)</span>
                </a>
                <button
                  onClick={() => setActiveCanvasModalOpen(false)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 overflow-auto flex-1 bg-[#FAF8F5] flex items-center justify-center">
              <img
                src="/canvas-highres.png"
                alt="Socially Engaged Project Canvas"
                className="w-full h-auto max-w-none sm:max-w-full rounded-2xl shadow-xl border border-gray-200"
              />
            </div>

            <div className="p-4 bg-white border-t border-gray-200 text-center text-xs text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-2 px-6">
              <span>🔍 <strong>High-Resolution Vector Render:</strong> Zoom or scroll to inspect exact partner contributions, activities, and continuous impact metrics.</span>
              <button
                onClick={() => setActiveCanvasModalOpen(false)}
                className="px-6 py-2 rounded-full bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors cursor-pointer"
              >
                Close View
              </button>
            </div>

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

    </div>
  );
}
