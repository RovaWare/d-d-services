import heroStage1 from "../assets/hero/hero-stage-1-structure.jpg";
import heroStage2 from "../assets/hero/hero-stage-2-envelope.jpg";
import heroStage3 from "../assets/hero/hero-stage-3-facade.jpg";
import heroStage4 from "../assets/hero/hero-stage-4-illuminated.jpg";

export const COMPANY = {
  name: "D&D SERVICES",
  tagline: "Precision in Execution. Excellence in Engineering. Built to Last.",
  logoTagline: "Building Dreams Into Reality",
  sectors: "Residential • Commercial • Hospitality • Infrastructure",
  locationShort: "Indore, Madhya Pradesh",
  experienceLine: "Indore, Madhya Pradesh | 12+ Years of Excellence",
  coordinates: "22.7196° N, 75.8577° E",
  contactPerson: "Deependra Singh Thakur",
  phoneDisplay: "+91 99077 55550",
  phoneHref: "tel:+919907755550",
  whatsappNumber: "919907755550",
  whatsappHref:
    "https://wa.me/919907755550?text=Hello%20D%26D%20SERVICES%2C%20I%20would%20like%20to%20discuss%20a%20construction%20project%20and%20request%20a%20site%20visit.",
  email: "thakur_deependra@yahoo.co.in",
  emailHref: "mailto:thakur_deependra@yahoo.co.in?subject=Project%20Enquiry%20%E2%80%94%20D%26D%20SERVICES",
  addressLines: [
    "JANAK, 35, Paricharika Nagar,",
    "Near Bhaiya Gym,",
    "Indore, Madhya Pradesh.",
  ],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=JANAK+35+Paricharika+Nagar+Near+Bhaiya+Gym+Indore+Madhya+Pradesh",
  aboutStatement:
    "We don't just build structures. We build trust, lasting value, and enduring excellence.",
  whyClosingStatement:
    "Trusted by architects. Delivered with discipline. Built to last.",
  commitmentQuote:
    "Your vision deserves more than execution. It deserves the right partner.",
  contactCta:
    "Contact us for a site visit and free estimation — we look forward to building your vision.",
  contactCardLine:
    "For construction projects, collaborations, consultations and tenders, connect with our team.",
} as const;

/* ------------------------------------------------------------------ */
/* HERO — Cinematic 4-Stage Architectural Sequence                     */
/* ------------------------------------------------------------------ */

export interface HeroStage {
  id: number;
  code: string;
  label: string;
  phase: string;
  caption: string;
  image: string;
  blueprintOpacity: number;
}

export const HERO_STAGES: HeroStage[] = [
  {
    id: 0,
    code: "01",
    label: "Structure",
    phase: "RCC Structural Frame",
    caption: "Reinforced concrete foundation, columns & cantilevered slabs",
    image: heroStage1,
    blueprintOpacity: 0.42,
  },
  {
    id: 1,
    code: "02",
    label: "Envelope",
    phase: "Architectural Envelope",
    caption: "Masonry infill, travertine cladding & precision glazing mullions",
    image: heroStage2,
    blueprintOpacity: 0.24,
  },
  {
    id: 2,
    code: "03",
    label: "Facade",
    phase: "Completed Exterior",
    caption: "Low-iron glass curtain walls, bronze louvers & finished stone",
    image: heroStage3,
    blueprintOpacity: 0.08,
  },
  {
    id: 3,
    code: "04",
    label: "Illuminated",
    phase: "Delivered Masterpiece",
    caption: "Architectural lighting, refined detailing & enduring presence",
    image: heroStage4,
    blueprintOpacity: 0,
  },
];

/* ------------------------------------------------------------------ */
/* ABOUT — Exact Company Profile Content (Page 2)                      */
/* ------------------------------------------------------------------ */

export const ABOUT_PARAGRAPHS: string[] = [
  "D&D SERVICES is an established civil construction and project execution firm based in Indore, Madhya Pradesh, with over 12 years of industry experience in residential, commercial, hospitality, and infrastructure development.",
  "We specialize in transforming architectural vision into reality through quality construction, precision engineering, and disciplined project execution. Having worked alongside renowned architects and clients across diverse sectors, we bring a deep understanding of design intent, structural integrity, craftsmanship, and the finer details that define exceptional construction.",
  "Our philosophy is built on trust, transparency, uncompromising quality, and the commitment to delivering structures that stand the test of time.",
];

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const STATS: StatItem[] = [
  {
    value: 12,
    suffix: "+",
    label: "Years of Experience",
    detail: "Civil execution across Madhya Pradesh",
  },
  {
    value: 8,
    suffix: "",
    label: "Featured Projects",
    detail: "Across residential, retail & civic sectors",
  },
  {
    value: 7,
    suffix: "",
    label: "Stage Execution Process",
    detail: "Disciplined workflow from plan to handover",
  },
];

/* ------------------------------------------------------------------ */
/* EXPERTISE — Exact Profile Content (Page 2)                          */
/* ------------------------------------------------------------------ */

export interface ExpertiseService {
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  scope: string[];
  image: string;
  alt: string;
}

export const EXPERTISE_SERVICES: ExpertiseService[] = [
  {
    index: "01",
    title: "Luxury Residences & Villas",
    shortTitle: "Residences",
    description:
      "Bespoke bungalows, luxury farmhouses and homes featuring refined finishes, structural precision, and architectural detailing.",
    scope: ["Bespoke Bungalows", "Luxury Farmhouses", "Classical & Modern Facades", "Turnkey Finishing"],
    image:
      "https://images.pexels.com/photos/14603131/pexels-photo-14603131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Contemporary luxury residence with refined architectural detailing and lush landscaping",
  },
  {
    index: "02",
    title: "Hospitality & Restaurants",
    shortTitle: "Hospitality",
    description:
      "Construction and turnkey civil execution for hotels, restaurants, cafes, and premium commercial spaces.",
    scope: ["Hotels & Resorts", "Fine-Dining Restaurants", "Cafes & Lounges", "Glass & Facade Work"],
    image: "/images/pdf/iconic.jpg",
    alt: "The Iconic — modern luxury hotel and restaurant with sweeping curved canopy and glass facade",
  },
  {
    index: "03",
    title: "STP & Infrastructure Projects",
    shortTitle: "Infrastructure",
    description:
      "Specialized RCC structures, sewage treatment plants, underground tanks, pump houses, and water-retaining infrastructure.",
    scope: ["Sewage Treatment Plants", "Water-Retaining RCC", "Underground Tanks", "Pump Houses"],
    image:
      "https://images.pexels.com/photos/3808769/pexels-photo-3808769.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Aerial view of a concrete wastewater treatment plant and civil infrastructure basins",
  },
  {
    index: "04",
    title: "Commercial & Industrial Construction",
    shortTitle: "Commercial",
    description:
      "Showrooms, warehouses, PEB structures, township infrastructure, boundary walls, renovations, and specialized civil works.",
    scope: ["Showrooms & Retail", "PEB Warehouses", "Township Civil Works", "Boundary Walls & Renovations"],
    image: "/images/pdf/peb-grey.jpg",
    alt: "Pre-engineered steel warehouse with grey and off-white metal cladding and roller shutter",
  },
];

/* ------------------------------------------------------------------ */
/* WHY D&D SERVICES — Exact Profile Content (Page 2)                   */
/* ------------------------------------------------------------------ */

export interface WhyPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  image: string;
  alt: string;
}

export const WHY_PILLARS: WhyPillar[] = [
  {
    index: "01",
    title: "12+ Years of Expertise",
    subtitle: "Proven Regional Track Record",
    description:
      "Proven experience, technical knowledge, and dependable execution across a diverse range of construction projects.",
    highlight: "Established on-ground leadership & skilled execution teams",
    image:
      "https://images.pexels.com/photos/8961133/pexels-photo-8961133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Civil engineering team reviewing architectural blueprints on site",
  },
  {
    index: "02",
    title: "Architect-Driven Precision",
    subtitle: "Faithful to Every Drawing",
    description:
      "Strong collaboration with architects, ensuring design integrity, accuracy, and attention to every detail.",
    highlight: "Seamless coordination with architects & structural consultants",
    image:
      "https://images.pexels.com/photos/9616959/pexels-photo-9616959.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Architect studying detailed floor plans and structural drawings",
  },
  {
    index: "03",
    title: "Versatile Project Capabilities",
    subtitle: "From Bespoke Villas to Civic STP",
    description:
      "From luxury residences and hospitality spaces to industrial structures and specialized infrastructure.",
    highlight: "Residential, commercial, hospitality, industrial & public works",
    image:
      "https://images.pexels.com/photos/36506462/pexels-photo-36506462.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Minimalist concrete architectural facade displaying crisp sunlight and shadow geometry",
  },
  {
    index: "04",
    title: "Quality Without Compromise",
    subtitle: "Engineered for Longevity",
    description:
      "Quality-conscious material selection, skilled craftsmanship, systematic inspections, and meticulous execution.",
    highlight: "Strict material verification, RCC discipline & finish audits",
    image:
      "https://images.pexels.com/photos/15109999/pexels-photo-15109999.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "High-angle view of reinforced steel foundation grid under disciplined supervision",
  },
  {
    index: "05",
    title: "Transparent Project Management",
    subtitle: "Clarity at Every Milestone",
    description:
      "Clear estimates, realistic timelines, consistent communication, and responsible project coordination.",
    highlight: "Clear estimates, milestone tracking & accountable delivery",
    image:
      "https://images.pexels.com/photos/9405517/pexels-photo-9405517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Site engineer reviewing layout plans and milestone documentation outdoors",
  },
];

/* ------------------------------------------------------------------ */
/* CONSTRUCTION PROCESS — Exact Profile Content (Page 4)               */
/* ------------------------------------------------------------------ */

export interface ProcessStage {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
  iconKey: "plan" | "mobilize" | "foundation" | "structure" | "masonry" | "finish" | "handover";
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    phase: "Pre-Construction",
    title: "Planning & Estimation",
    description:
      "Site assessment, drawing review, BOQ preparation, cost estimation, and project scheduling.",
    deliverables: ["Drawing & Site Review", "Detailed BOQ & Costing", "Master Execution Schedule"],
    iconKey: "plan",
  },
  {
    number: "02",
    phase: "Site Readiness",
    title: "Mobilization",
    description:
      "Site preparation, procurement planning, resource allocation, and deployment of skilled teams.",
    deliverables: ["Site Layout & Barricading", "Resource Deployment", "Safety & Quality Setup"],
    iconKey: "mobilize",
  },
  {
    number: "03",
    phase: "Below Ground",
    title: "Foundation & Substructure",
    description:
      "Excavation, PCC, foundations, RCC footings, plinth work, reinforcement checks, and waterproofing.",
    deliverables: ["Excavation & PCC", "Raft / Footing RCC", "Plinth & Waterproofing"],
    iconKey: "foundation",
  },
  {
    number: "04",
    phase: "Superstructure",
    title: "Structural Construction",
    description:
      "RCC columns, beams, slabs, staircases, concrete quality checks, and curing.",
    deliverables: ["Columns, Beams & Slabs", "Shuttering & Rebar Checks", "RMC Pouring & Curing"],
    iconKey: "structure",
  },
  {
    number: "05",
    phase: "Envelope & MEP",
    title: "Masonry & Services",
    description:
      "Brickwork, AAC blocks, plastering, and coordinated electrical, plumbing, and HVAC installations.",
    deliverables: ["Brick / Block Masonry", "Plastering & Screeding", "MEP Sleeve Coordination"],
    iconKey: "masonry",
  },
  {
    number: "06",
    phase: "Craft & Aesthetics",
    title: "Finishing & Detailing",
    description:
      "Flooring, facades, fabrication, ceilings, painting, lighting coordination, and architectural finishes.",
    deliverables: ["Facade, Stone & Glass", "Flooring & Joinery Prep", "Surface Coatings & Paint"],
    iconKey: "finish",
  },
  {
    number: "07",
    phase: "Commissioning",
    title: "Inspection & Handover",
    description:
      "Final quality review, snag rectification, finishing adjustments, and project handover.",
    deliverables: ["Snag Audit & Rectification", "Quality Verification", "Clean Site Handover"],
    iconKey: "handover",
  },
];

/* ------------------------------------------------------------------ */
/* PROJECT PORTFOLIO — Exact Profile Content (Page 4)                  */
/* ------------------------------------------------------------------ */

export type ProjectCategory =
  | "All"
  | "Residential"
  | "Hospitality"
  | "Commercial & Retail"
  | "Infrastructure"
  | "Industrial & PEB";

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  architect?: string;
  clientOrAuthority?: string;
  scope: string[];
  summary: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "bhallas-house",
    index: "01",
    title: "Bhalla's House",
    subtitle: "Luxury Residence",
    category: "Residential",
    location: "Park Exotika, AB Bypass, Indore",
    architect: "Vikas Thakkar",
    scope: ["Complete RCC Structure", "Masonry", "Exterior Facade Execution", "Classical Stone Detailing"],
    summary: "Complete RCC structure, masonry, and exterior facade execution.",
    description:
      "Executed at Park Exotika, AB Bypass, Indore in collaboration with architect Vikas Thakkar, Bhalla's House is a distinguished luxury bungalow defined by classical facade proportions, precision stonework, and refined architectural detailing. From structural RCC framing to intricate exterior mouldings and crisp finishing geometry, every elevation was delivered with disciplined craftsmanship.",
    image: "/images/pdf/bhallas.jpg",
    alt: "Bhalla's House — classical luxury bungalow with clock pediment, columns and warm evening lighting",
    featured: true,
  },
  {
    id: "the-iconic",
    index: "02",
    title: "The Iconic",
    subtitle: "Luxury Hotel & Restaurant",
    category: "Hospitality",
    location: "Indore–Ujjain Highway, Ujjain",
    architect: "Aaditya Agarwal",
    scope: ["Structural Construction", "Masonry", "Architectural Facade Execution", "Exterior Glass Work"],
    summary: "Structural construction, masonry, and architectural facade execution.",
    description:
      "Situated along the Indore–Ujjain Highway in Ujjain and designed by architect Aaditya Agarwal, The Iconic is a landmark hospitality destination combining a robust multi-level RCC structure with a bold modern facade and expansive glass work. D&D SERVICES delivered turnkey civil execution tailored to high-footfall hotel and restaurant operations.",
    image: "/images/pdf/iconic.jpg",
    alt: "The Iconic — modern luxury hotel and restaurant with sweeping curved canopy and glass facade",
    featured: true,
  },
  {
    id: "mahalaxmi-jewellers",
    index: "03",
    title: "Mahalaxmi Jewellers",
    subtitle: "Premium Showroom",
    category: "Commercial & Retail",
    location: "Indore",
    scope: ["Structural Modifications", "Heavy-Duty Flooring", "Specialized Civil Interiors"],
    summary: "Structural modifications, heavy-duty flooring, and specialized civil interiors.",
    description:
      "Delivered with the exacting finish tolerance expected of luxury retail, the Mahalaxmi Jewellers showroom in Indore reflects careful coordination of structural modifications, heavy-duty flooring, and specialized civil interiors suited for premium display and customer hospitality.",
    image:
      "https://images.pexels.com/photos/33257666/pexels-photo-33257666.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Representative view of an upscale jewellery showroom interior with refined lighting",
  },
  {
    id: "stp-infrastructure",
    index: "04",
    title: "STP Infrastructure",
    subtitle: "IDA, IMC & Township Projects",
    category: "Infrastructure",
    location: "Niranjanpur, Bada Bangarda (Indore), Pithampur & other locations",
    clientOrAuthority: "IDA, IMC & Township Developments · Client incl. GR Infra Limited, Pithampur",
    scope: ["Waterproof RCC Tanks", "Pump Houses", "Specialized Civil Infrastructure", "Raft & Foundation Steel"],
    summary:
      "Waterproof RCC tanks, pump houses, and specialized civil infrastructure. Client incl. GR Infra Limited, Pithampur.",
    description:
      "Executing mission-critical environmental infrastructure for Indore Development Authority (IDA), Indore Municipal Corporation (IMC), and residential township projects. Works encompass deep raft foundations, heavy reinforcement grids, watertight shuttering, RMC concrete pouring, RCC walls, slabs, and pump-house civil structures — including ongoing work for GR Infra Limited at Pithampur.",
    image:
      "https://images.pexels.com/photos/5712211/pexels-photo-5712211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Representative aerial view of a sewage treatment plant concrete infrastructure facility",
  },
  {
    id: "amul-showrooms",
    index: "05",
    title: "Amul Ice Cream Showrooms",
    subtitle: "Retail Brand Shops",
    category: "Commercial & Retail",
    location: "Vijay Nagar, Khandwa Road & others, Indore",
    scope: ["Retail Interiors", "Furniture Works", "Signage-Related Civil Works", "Finishing"],
    summary: "Retail interiors, furniture works, signage-related civil works, and finishing.",
    description:
      "Supporting repeatable retail rollouts across Vijay Nagar, Khandwa Road, and other Indore locations requires disciplined scheduling, clean workmanship, and adherence to brand specifications. D&D SERVICES executed civil and finishing works for Amul Ice Cream retail brand shops with reliable turnaround and durable commercial-grade finishes.",
    image:
      "https://images.pexels.com/photos/26807017/pexels-photo-26807017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Representative view of a sleek contemporary ice cream retail shop interior",
  },
  {
    id: "ruchi-reality",
    index: "06",
    title: "Ruchi Reality Group",
    subtitle: "Township Development",
    category: "Infrastructure",
    location: "Oscar Fort, Saatvik Greens, Saatvik Vihar, Oscar Billionaire & others",
    clientOrAuthority: "Ruchi Reality Group",
    scope: ["RCC Structures", "Boundary Walls", "Masonry & Stonework", "Pavers, Fabrication & Landscape Works"],
    summary: "RCC structures, boundary walls, masonry, stonework, pavers, fabrication, and landscape works.",
    description:
      "Partnering with Ruchi Reality Group on township development across Oscar Fort, Saatvik Greens, Saatvik Vihar, Oscar Billionaire, and other sites. Our team delivered RCC structures, boundary walls, masonry, stonework, pavers, fabrication, and landscape works engineered for phased residential growth and long-term maintainability.",
    image:
      "https://images.pexels.com/photos/36324754/pexels-photo-36324754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Representative aerial view of a planned residential township with organized roads",
  },
  {
    id: "mp-forest-dept",
    index: "07",
    title: "MP Forest Department",
    subtitle: "Eco-Tourism Project",
    category: "Infrastructure",
    location: "Janapaw, AB Road, Manpur",
    clientOrAuthority: "MP Forest Department",
    scope: ["Prefabricated Wooden Huts", "MS Structures", "Electrical, Plumbing & AC", "Masonry, Stonework & Exterior Development"],
    summary:
      "Prefabricated wooden huts, MS structures, electrical, plumbing, AC, masonry, stonework, and exterior development.",
    description:
      "Executed for the Madhya Pradesh Forest Department at Janapaw, AB Road, Manpur, this eco-tourism civil project demanded disciplined logistics, respect for the surrounding landscape, and resilient construction detailing — including prefabricated wooden huts, MS structures, electrical, plumbing, AC, masonry, stonework, and exterior development.",
    image:
      "https://images.pexels.com/photos/29002112/pexels-photo-29002112.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Representative view of eco-tourism lodges nestled along a stone path in lush greenery",
  },
  {
    id: "peb-structures",
    index: "08",
    title: "PEB Structures",
    subtitle: "Warehouses & Commercial",
    category: "Industrial & PEB",
    location: "Indore, Rajgarh, Betma, Dewas & surrounding regions",
    scope: ["MS Structures", "RCC Foundations and Slabs", "Masonry", "Showroom & Warehouse Construction", "Office Facilities"],
    summary:
      "MS structures, RCC foundations and slabs, masonry, showroom and warehouse construction, office facilities.",
    description:
      "Delivering industrial-grade pre-engineered steel warehouses and commercial buildings across Indore, Rajgarh, Betma, Dewas, and surrounding regions — featuring MS structures, RCC foundations and slabs, masonry, showroom and warehouse construction, and office facilities with crisp metal cladding and roller shutter systems.",
    image: "/images/pdf/peb-grey.jpg",
    alt: "PEB warehouse with grey and off-white metal cladding, roller shutter and canopy",
  },
];

/* ------------------------------------------------------------------ */
/* PROJECT GALLERY — Exact Profile Captions (Pages 6, 8, 10)           */
/* ------------------------------------------------------------------ */

export interface GalleryPlate {
  id: string;
  label: string;
  caption: string;
  image: string;
  alt: string;
  span?: "wide" | "normal";
}

export interface GallerySeries {
  code: "A" | "B" | "C" | "D" | "E" | "F";
  id: string;
  title: string;
  subtitle: string;
  location?: string;
  architect?: string;
  overview: string;
  footer?: string;
  plates: GalleryPlate[];
}

export const GALLERY_SERIES: GallerySeries[] = [
  {
    code: "A",
    id: "gallery-iconic",
    title: "THE ICONIC",
    subtitle: "Luxury Hotel & Restaurant",
    location: "Indore–Ujjain Highway, Ujjain",
    architect: "Aaditya Agarwal",
    overview: "Complete RCC structure, modern facade & glass work.",
    plates: [
      {
        id: "iconic-facade",
        label: "Modern Facade & Glass Work",
        caption: "Sweeping curved canopy, floor-to-ceiling glass curtain walls, and rooftop signage.",
        image: "/images/pdf/iconic.jpg",
        alt: "The Iconic — modern luxury hotel and restaurant with sweeping curved canopy and glass facade",
      },
      {
        id: "iconic-rcc",
        label: "Complete RCC Structure",
        caption: "Multi-level reinforced concrete structural framework executed for hospitality spans.",
        image:
          "https://images.pexels.com/photos/7931/pexels-photo-7931.jpg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Multi-level reinforced concrete building frame under construction",
      },
      {
        id: "iconic-glass",
        label: "Exterior Glass Work",
        caption: "Precision curtain-wall glazing and reflective architectural glass panels.",
        image:
          "https://images.pexels.com/photos/3331492/pexels-photo-3331492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Sleek modern hotel glass panel facade photographed from a low angle",
      },
    ],
  },
  {
    code: "B",
    id: "gallery-bhallas",
    title: "BHALLA'S HOUSE",
    subtitle: "Luxury Bungalow",
    location: "Park Exotika, AB Bypass, Indore",
    architect: "Vikas Thakkar & Associates",
    overview: "Complete RCC structure, classical facade, stone & ornate detailing.",
    plates: [
      {
        id: "bhalla-facade",
        label: "Classical Facade",
        caption: "Ornate pediment with clock, Corinthian columns, and turret towers at dusk.",
        image: "/images/pdf/bhallas.jpg",
        alt: "Bhalla's House — classical luxury bungalow with clock pediment, columns and warm evening lighting",
      },
      {
        id: "bhalla-stone",
        label: "Stonework & Elevation",
        caption: "Precision natural stone cladding and crisp exterior masonry articulation.",
        image:
          "https://images.pexels.com/photos/39732593/pexels-photo-39732593.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Ornate stone-finished villa facade with balconies and greenery",
      },
      {
        id: "bhalla-detail",
        label: "Ornate Detailing",
        caption: "Cornices, balcony balustrades, and warm architectural accent lighting.",
        image:
          "https://images.pexels.com/photos/33074590/pexels-photo-33074590.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Illuminated neoclassical balcony showcasing ornate architectural detailing",
      },
    ],
  },
  {
    code: "C",
    id: "gallery-farmhouse",
    title: "LUXURY FARMHOUSE",
    subtitle: "Structure, Masonry & Architectural Detailing",
    overview: "Bespoke luxury farmhouse — arched facade · curved balconies · covered porch & terraces.",
    plates: [
      {
        id: "farm-side",
        label: "Side Elevation",
        caption: "Arched openings, covered verandah & curved balcony.",
        image: "/images/pdf/farmhouse-side.jpg",
        alt: "Luxury farmhouse side elevation with arched openings and curved balcony",
      },
      {
        id: "farm-garden",
        label: "Garden View",
        caption: "Curved bay window & terrace levels.",
        image: "/images/pdf/farmhouse-garden.jpg",
        alt: "Luxury farmhouse garden view with curved bay window and terrace levels",
      },
      {
        id: "farm-porch",
        label: "Entrance Porch",
        caption: "Arched facade & porte-cochere.",
        image: "/images/pdf/farmhouse-porch.jpg",
        alt: "Luxury farmhouse entrance porch with arched facade and porte-cochere",
      },
    ],
  },
  {
    code: "D",
    id: "gallery-peb",
    title: "PEB STRUCTURES",
    subtitle: "Pre-Engineered Warehouses & Commercial Buildings",
    overview: "Locations: Indore · Rajgarh · Betma · Dewas · surrounding regions.",
    footer: "PEB Structure · Metal Cladding · Roller Shutters · Canopy",
    plates: [
      {
        id: "peb-grey",
        label: "Grey & Off-White Cladding",
        caption: "Light grey and off-white corrugated metal sheet cladding with roller shutter and canopy.",
        image: "/images/pdf/peb-grey.jpg",
        alt: "PEB warehouse with grey and off-white metal cladding and roller shutter",
      },
      {
        id: "peb-blue",
        label: "Blue & White Cladding",
        caption: "Crisp blue-and-white profiled sheet elevation engineered for industrial durability.",
        image:
          "https://images.pexels.com/photos/31715332/pexels-photo-31715332.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Modern industrial building facade featuring blue and white cladding",
      },
      {
        id: "peb-side",
        label: "Full Side View",
        caption: "Long-span pre-engineered warehouse envelope showcasing straight structural lines.",
        image: "/images/pdf/peb-grey.jpg",
        alt: "Full side view of a pre-engineered industrial warehouse with metal cladding",
      },
    ],
  },
  {
    code: "E",
    id: "gallery-boundary",
    title: "BOUNDARY WALL WORKS",
    subtitle: "Township & Site Compounds",
    overview: "Scope: RCC pillars · plaster work · painted finish · complete boundary wall execution.",
    footer: "Township Boundary Walls · Site Compounds · Indore",
    plates: [
      {
        id: "wall-plaster",
        label: "Plaster Stage",
        caption: "Work in progress — plumb-aligned masonry and smooth cement plaster application.",
        image:
          "https://images.pexels.com/photos/38561969/pexels-photo-38561969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Craftsman applying smooth cement plaster with a trowel during wall construction",
        span: "wide",
      },
      {
        id: "wall-painted",
        label: "Finished View",
        caption: "Painted & complete — weather-resistant exterior paint finish with crisp architectural edges.",
        image:
          "https://images.pexels.com/photos/2648230/pexels-photo-2648230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Clean finished architectural exterior wall with crisp light and shadow lines",
        span: "wide",
      },
    ],
  },
  {
    code: "F",
    id: "gallery-stp",
    title: "STP PLANT — CIVIL WORKS",
    subtitle: "Ongoing Site Work · Waterproof RCC Tank, Pump House & Structure",
    overview: "Client: GR Infra Limited, Pithampur | Locations: Indore · Pithampur · Rajgarh.",
    footer: "Waterproof RCC Tank · Pump House · Quality Checked at Every Stage",
    plates: [
      {
        id: "stp-raft",
        label: "Raft / Foundation Steel",
        caption: "Reinforcement & binding — high-density bar grid laid and inspected for the STP base raft.",
        image:
          "https://images.pexels.com/photos/37733179/pexels-photo-37733179.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Engineers inspecting heavy rebar grid foundation steel on site",
      },
      {
        id: "stp-rmc",
        label: "RMC Concrete Pouring",
        caption: "Transit mixer at site — continuous ready-mix concrete placement for monolithic raft integrity.",
        image:
          "https://images.pexels.com/photos/37121400/pexels-photo-37121400.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Construction crew pouring ready-mix concrete from a transit mixer truck",
      },
      {
        id: "stp-shuttering",
        label: "Wall Shuttering + Steel",
        caption: "Tank wall work — precision vertical formwork paired with tied double-mat wall reinforcement.",
        image:
          "https://images.pexels.com/photos/38520003/pexels-photo-38520003.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Vertical reinforcement steel bars enclosed in structural formwork shuttering",
      },
      {
        id: "stp-slab",
        label: "Wall Shuttering + Slab Steel",
        caption: "Wall & slab — cast RCC retaining walls and structural slab geometry cured for watertight service.",
        image:
          "https://images.pexels.com/photos/36162728/pexels-photo-36162728.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Reinforced concrete wall and slab structure rising against a clear sky",
      },
      {
        id: "stp-concreting",
        label: "Wall Concreting",
        caption: "RMC pouring in progress — controlled lift-wise wall concreting and vibration for leak-free water retention.",
        image:
          "https://images.pexels.com/photos/37121406/pexels-photo-37121406.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
        alt: "Civil construction team managing controlled concrete pouring and leveling",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* COMMITMENT — Exact Profile Content (Page 10)                        */
/* ------------------------------------------------------------------ */

export const COMMITMENT_PARAGRAPHS: string[] = [
  "We understand that every project represents an investment, a vision, and a promise for the future. At D&D SERVICES, we approach every responsibility with professionalism, every detail with precision, and every challenge with commitment.",
  "Our objective is not merely to complete projects, but to deliver enduring quality, dependable execution, and a construction experience our clients can place their confidence in.",
  "From private residences to landmark commercial and infrastructure developments, we remain committed to building with integrity, excellence, and accountability.",
];

export const COMMITMENT_PILLARS = [
  {
    code: "01",
    title: "Unwavering Trust",
    text: "Every relationship begins with honest counsel, clear commitments, and dependable on-site presence from day one.",
  },
  {
    code: "02",
    title: "Enduring Quality",
    text: "We treat structural safety, material authenticity, and finishing discipline as non-negotiable standards on every square foot.",
  },
  {
    code: "03",
    title: "Integrity in Execution",
    text: "Transparent costing, faithful adherence to approved drawings, and zero shortcuts in hidden or visible stages of work.",
  },
  {
    code: "04",
    title: "Long-Term Value",
    text: "We build assets designed to perform reliably for generations—whether a family residence, landmark hotel, or civic facility.",
  },
];

export const EDITORIAL_MEDIA = {
  aboutPortrait: heroStage1,
  aboutSecondary:
    "https://images.pexels.com/photos/24525165/pexels-photo-24525165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  commitmentWide:
    "https://images.pexels.com/photos/41590192/pexels-photo-41590192.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  commitmentDetail:
    "https://images.pexels.com/photos/19216762/pexels-photo-19216762.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};
