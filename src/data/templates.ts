// Website templates DigitalFalconz can show a client — a complete,
// ready-made design they can preview, then have tailored to their business.
// Card covers are screenshots of the actual template page (headline,
// subtitle, buttons) stored locally in public/templates/covers/; `image`
// is still the Unsplash hero photo, used by the index/niche page heroes.
// The template pages themselves are standalone and carry their own
// branding, not DigitalFalconz's.

export interface TemplateEntry {
  slug: string;
  name: string;
  category: string;
  /** Niche this template belongs to (used to group the index page). */
  niche: "retreats" | "lev" | "barbershops" | "electrical" | "plumbing" | "renovation" | "roofing" | "flooring";
  tagline: string;
  description: string;
  /** Hero image (Unsplash photo), used by the index/niche page heroes. */
  image: string;
  /** Card cover: a screenshot of the actual template page, stored locally
      in public/templates/covers/. Falls back to `image` when absent. */
  cover?: string;
  /** Where the live template preview lives. */
  href: string;
}

export const TEMPLATES: TemplateEntry[] = [
  {
    slug: "bali-retreat",
    name: "Amara — Bali Retreat",
    category: "Hospitality & Wellness",
    niche: "retreats",
    tagline: "A premium retreat in the Ubud jungle",
    description:
      "A full retreat website: sunrise yoga, spa rituals, jungle villas, a gallery, daily rhythm, packages and booking — built around real photography from Bali.",
    image:
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/bali-retreat.jpg",
    href: "/templates/bali-retreat",
  },
  {
    slug: "soma-retreat",
    name: "Soma — Yoga & Retreat",
    category: "Wellness & Retreats",
    niche: "retreats",
    tagline: "Come home to your body",
    description:
      "A soft, minimal yoga and retreat template in the Hollow style: three paths, upcoming retreats, teachers and first-time guidance — built around calm, real photography.",
    image:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/soma-retreat.jpg",
    href: "/templates/soma-retreat",
  },
  {
    slug: "ember-restaurant",
    name: "Ember — Fine Dining",
    category: "Food & Dining",
    niche: "retreats",
    tagline: "Fire, smoke & season",
    description:
      "A dark, moody fine-dining template: signature dishes, the chef, a gallery and table reservations — built around warm, cinematic food photography.",
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/ember-restaurant.jpg",
    href: "/templates/ember-restaurant",
  },
  {
    slug: "keystone-real-estate",
    name: "Keystone — Real Estate",
    category: "Real Estate",
    niche: "retreats",
    tagline: "Find where you belong",
    description:
      "A clean, modern property template: featured listings with prices and specs, neighbourhoods, agents and a viewing request form — built around bright, real home photography.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/keystone-real-estate.jpg",
    href: "/templates/keystone-real-estate",
  },
  {
    slug: "forge-fitness",
    name: "Forge — Fitness & Gym",
    category: "Fitness & Wellness",
    niche: "retreats",
    tagline: "Stronger every day",
    description:
      "A bold, high-energy gym template: training programmes, coaches, membership pricing, a class schedule and a join form — built around powerful, dark training photography.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/forge-fitness.jpg",
    href: "/templates/forge-fitness",
  },
  {
    slug: "atelier-interior",
    name: "Atelier — Interior Design",
    category: "Design & Architecture",
    niche: "retreats",
    tagline: "Spaces that speak softly",
    description:
      "A minimal, editorial interior-design template: a project portfolio, services, the design process and the studio — built around calm, architectural photography.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/atelier-interior.jpg",
    href: "/templates/atelier-interior",
  },
  {
    slug: "lumiere-salon",
    name: "Lumière — Beauty Salon & Spa",
    category: "Beauty & Wellness",
    niche: "retreats",
    tagline: "Beauty, unhurried",
    description:
      "A soft, elegant salon and spa template: services with prices, a gallery, stylists, testimonials and booking — built around warm, graceful beauty photography.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/lumiere-salon.jpg",
    href: "/templates/lumiere-salon",
  },
  {
    slug: "mountain-lodge",
    name: "Alder & Pine — Mountain Lodge",
    category: "Hospitality & Wellness",
    niche: "retreats",
    tagline: "Alpine cabins, slow mornings, big mountains",
    description:
      "A bold, editorial mountain-lodge template in the Framer language: huge grotesque headlines, an orange ticker, rooms you can browse, guided hikes and a booking form — built around real alpine photography.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/mountain-lodge.png",
    href: "/templates/mountain-lodge",
  },
  {
    slug: "desert-retreat",
    name: "Dune & Star — Desert Retreat",
    category: "Hospitality & Wellness",
    niche: "retreats",
    tagline: "Silence, stars and sand",
    description:
      "A stark, editorial desert-retreat template: huge grotesque headlines, an orange ticker, desert camps and stargazing, activities and a booking form — built around real desert photography.",
    image:
      "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/desert-retreat.jpg",
    href: "/templates/desert-retreat",
  },
  {
    slug: "surf-retreat",
    name: "Salt & Swell — Surf Retreat",
    category: "Hospitality & Wellness",
    niche: "retreats",
    tagline: "Salt air, long waves, slow days",
    description:
      "A bold, editorial surf-retreat template: huge grotesque headlines, an orange ticker, surf packages and lessons, coastal activities and a booking form — built around real surf photography.",
    image:
      "https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/surf-retreat.jpg",
    href: "/templates/surf-retreat",
  },
  {
    slug: "glamping-retreat",
    name: "Ember & Oak — Glamping Retreat",
    category: "Hospitality & Wellness",
    niche: "retreats",
    tagline: "Comfort in the wild",
    description:
      "A bold, editorial glamping template: huge grotesque headlines, an orange ticker, safari tents and campfire evenings, outdoor activities and a booking form — built around real camp photography.",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/glamping-retreat.jpg",
    href: "/templates/glamping-retreat",
  },
  {
    slug: "vineyard-retreat",
    name: "Vine & Stone — Vineyard Retreat",
    category: "Food, Wine & Hospitality",
    niche: "retreats",
    tagline: "Slow days among the vines",
    description:
      "A bold, editorial vineyard-retreat template: huge grotesque headlines, an orange ticker, wine tastings and vineyard stays, seasonal food and a booking form — built around real vineyard photography.",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/vineyard-retreat.jpg",
    href: "/templates/vineyard-retreat",
  },
  {
    slug: "yogagrove",
    name: "Yogagrove — Yoga & Mindful Movement",
    category: "Wellness & Retreats",
    niche: "retreats",
    tagline: "Small-group yoga, breathwork & mindful movement",
    description:
      "A calm, cream-and-forest yoga studio template: small-group classes, breathwork, a how-it-works journey, teachers, member stories, pricing and FAQ — built around real studio photography from Melbourne.",
    image: "/templates/yogagrove/61cc7003-269c-4b78-bcf7-36da5332e27b.jpg",
    cover: "/templates/covers/yogagrove.jpg",
    href: "/templates/yogagrove",
  },
  {
    slug: "prana",
    name: "Prana — Yoga & Wellness Retreat",
    category: "Wellness & Retreats",
    niche: "retreats",
    tagline: "A yoga & wellness retreat on the Ganges, Rishikesh",
    description:
      "A calm, breath-led yoga and wellness retreat template: a breathing pacer, a daily rhythm arc, programmes with live pricing, stays, teachers, guest voices and a booking form — built around real yoga and Himalayan photography.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/prana.jpg",
    href: "/templates/prana",
  },
  {
    slug: "sattva",
    name: "Sattva — Ayurveda & Detox Retreat",
    category: "Wellness & Retreats",
    niche: "retreats",
    tagline: "An Ayurveda & detox retreat in Kerala",
    description:
      "A slow, earthy Ayurveda and detox retreat template: a dosha selector, a seven-day ritual timeline, programmes with live pricing, stays, treatments, practitioners and a booking form — built around Kerala backwater photography.",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/sattva.jpg",
    href: "/templates/sattva",
  },
  {
    slug: "ventsure-lev-testing",
    name: "VentSure — LEV Testing & COSHH Compliance",
    category: "Industrial & Compliance",
    niche: "lev",
    tagline: "LEV Testing & COSHH Compliance, Handled.",
    description:
      "A clean, serious industrial template for a LEV testing company: statutory 14-month testing, services, sectors, a 4-step process, testimonials, FAQ and a quote form — built for trust and compliance, with LocalBusiness and FAQ schema.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/ventsure-lev-testing.jpg",
    href: "/templates/ventsure-lev-testing",
  },
  {
    slug: "fade-and-fury",
    name: "Fade & Fury — Barbershop",
    category: "Barbershop & Grooming",
    niche: "barbershops",
    tagline: "Real cuts. Real people.",
    description:
      "A premium barbershop website template: services and prices, the crew, a gallery, reviews and a booking flow — fades, tapers, beard work and hot towel shaves, built around real barbershop photography.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/fade-and-fury-cover.jpg",
    href: "/templates/fade-and-fury",
  },
  {
    slug: "taper-barbers",
    name: "Taper Barbers — Brooklyn Barbershop",
    category: "Barbershop & Grooming",
    niche: "barbershops",
    tagline: "Forty-five minutes, no rush.",
    description:
      "A neighbourhood barbershop website template: services, barbers, gallery, reviews and chair booking — skin fades, scissor cuts and hot towel shaves, built around real barbershop photography.",
    image:
      "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/taper-barbers-cover.jpg",
    href: "/templates/taper-barbers",
  },
  {
    slug: "street-barber",
    name: "Street Barber — Sharp Cuts, No Nonsense",
    category: "Barbershop & Grooming",
    niche: "barbershops",
    tagline: "Sharp cuts, no nonsense.",
    description:
      "A classic corner barbershop website template: the menu, the barbers, gallery, reviews, prices and booking — six chairs, walk-ins welcome, built around real barbershop photography.",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/street-barber-cover.jpg",
    href: "/templates/street-barber",
  },
  {
    slug: "stropwell",
    name: "Stropwell — Grooming House",
    category: "Barbershop & Grooming",
    niche: "barbershops",
    tagline: "Precision in every cut.",
    description:
      "A refined grooming-house website template: services, specialists, the space and booking — precision cuts and character in every detail, built around real barbershop photography.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/stropwell-cover.jpg",
    href: "/templates/stropwell",
  },
  {
    slug: "duckbutt",
    name: "Duckbutt — Reykjavík Barbershop",
    category: "Barbershop & Grooming",
    niche: "barbershops",
    tagline: "Four chairs, one sink and no rush.",
    description:
      "A characterful Reykjavík barbershop website template: services, the shop, barbers, lookbook, memberships and visiting info — cuts, beards and hot towel shaves, built around real photography.",
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/duckbutt-cover.jpg",
    href: "/templates/duckbutt",
  },
  {
    slug: "arqvolt",
    name: "Arqvolt — Power Infrastructure",
    category: "Electrical & Energy",
    niche: "electrical",
    tagline: "Engineering the next era of power.",
    description:
      "An energy-storage and power-infrastructure website template: disciplines, sectors, storage systems, selected work and platform — engineered for a world that cannot afford to stand still.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/arqvolt-cover.jpg",
    href: "/templates/arqvolt",
  },
  {
    slug: "electrical-austin",
    name: "Electrical — Austin Master Electricians",
    category: "Electrical & Energy",
    niche: "electrical",
    tagline: "Done safely, done right. Expertly.",
    description:
      "A licensed-electrician website template: services, case study, reviews, process, service area and FAQ — code-compliant, permitted work with a written guarantee on every job.",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/electrical-austin-cover.jpg",
    href: "/templates/electrical-austin",
  },
  {
    slug: "workline",
    name: "Workline — Plumbing & Heating",
    category: "Plumbing & Heating",
    niche: "plumbing",
    tagline: "Fixed properly. Priced first.",
    description:
      "A plumbing, heating and electrical website template: four trades under one number, upfront pricing, a price-range estimator, the team, before/after work and reviews.",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/workline-cover.jpg",
    href: "/templates/workline",
  },
  {
    slug: "plumbinx",
    name: "Plumbinx — Plumbing Services",
    category: "Plumbing & Heating",
    niche: "plumbing",
    tagline: "Reliable plumbing solutions, anytime you need them.",
    description:
      "A plumbing services and home-maintenance website template: services, how it works, flexible pricing plans, recent projects, tips and reviews — 15+ years of experience up front.",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/plumbinx-cover.jpg",
    href: "/templates/plumbinx",
  },
  {
    slug: "fixwell-plumbing",
    name: "Fixwell Plumbing — Columbus",
    category: "Plumbing & Heating",
    niche: "plumbing",
    tagline: "Fixed-price plumbing, within the hour.",
    description:
      "A 24/7 emergency-plumber website template: fixed prices before work starts, one-minute booking, recent local jobs, coverage area and FAQs — at your door within the hour.",
    image:
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?q=80&w=1600&auto=format&fit=crop",
    cover: "/templates/covers/fixwell-plumbing-cover.jpg",
    href: "/templates/fixwell-plumbing",
  },
  {
    slug: "beamhurst",
    name: "Beamhurst — Design & Build",
    category: "Renovation & Construction",
    niche: "renovation",
    tagline: "We build the house you drew.",
    description:
      "A design-and-build contractor website template: new homes, extensions and renovations, a live build programme, finished projects with prices, a five-step process, reviews and a free site-visit request.",
    image: "/templates/beamhurst/img-01.jpg",
    cover: "/templates/covers/beamhurst-cover.jpg",
    href: "/templates/beamhurst",
  },
  {
    slug: "greyforge",
    name: "GreyForge — Built With Proof",
    category: "Roofing & Construction",
    niche: "roofing",
    tagline: "We build what lasts.",
    description:
      "A dark, documented build-practice website template: roofing inspection, replacement, repair and storm restoration alongside custom homes and renovations, a frame-by-frame site archive, six process gates and a live planning estimator.",
    image: "/templates/greyforge/img-01.jpg",
    cover: "/templates/covers/greyforge-cover.jpg",
    href: "/templates/greyforge",
  },
  {
    slug: "northbeam",
    name: "Northbeam — Home Services",
    category: "Roofing & Home Services",
    niche: "roofing",
    tagline: "Roofs. Heat. Pipes. Power. Fixed right.",
    description:
      "A dark, conversion-first home-services website template led by roofing — repairs, replacements and storm damage alongside HVAC, plumbing and electrical, with service-area pages, before-and-after proof, financing, maintenance plans and 60-second booking.",
    image: "/templates/northbeam/img-01.jpg",
    cover: "/templates/covers/northbeam-cover.jpg",
    href: "/templates/northbeam",
  },
  {
    slug: "crest-roofing",
    name: "Crest Roofing — Built to Last",
    category: "Roofing",
    niche: "roofing",
    tagline: "Roofs built to last a lifetime.",
    description:
      "A clean, light roofing-company website template: installation, repairs, replacement, leak detection, gutters and inspections, a 25-year workmanship warranty, homeowner reviews, FAQs and an arrange-a-call flow.",
    image: "/templates/crest-roofing/img-04.jpg",
    cover: "/templates/covers/crest-roofing-cover.jpg",
    href: "/templates/crest-roofing",
  },
  {
    slug: "halden-electric",
    name: "Halden Electric Co. — Residential Electrician",
    category: "Electrical & Energy",
    niche: "electrical",
    tagline: "Careful electrical work, from the panel out.",
    description:
      "A calm residential-electrician website template built around a circuit-directory hero: panel upgrades, EV chargers, repairs, lighting and whole-home rewiring, a job-site standard, recent work, reviews, service area, FAQs and a written-estimate request flow.",
    image: "/templates/halden-electric/img-03.webp",
    cover: "/templates/covers/halden-electric-cover.jpg",
    href: "/templates/halden-electric",
  },
  {
    slug: "roofora",
    name: "Roofora — Home Repairs",
    category: "Roofing & Home Services",
    niche: "roofing",
    tagline: "Trusted experts for home repairs.",
    description:
      "A friendly home-repairs website template led by roofing — roof maintenance, replacement and emergency repair alongside plumbing and electrical services, project stories, client feedback, FAQs, a journal and a free-estimate flow.",
    image: "/templates/roofora/img-07.jpg",
    cover: "/templates/covers/roofora-cover.jpg",
    href: "/templates/roofora",
  },
  {
    slug: "plankwell",
    name: "Plankwell — Flooring Installers",
    category: "Flooring",
    niche: "flooring",
    tagline: "Measured twice. Finished once.",
    description:
      "An owner-run flooring-installer website template: hardwood, LVP, tile, refinishing and stairs, selected projects, upfront pricing, a four-step process, testimonials, FAQs, a journal and a free-measure booking flow.",
    image: "/templates/plankwell/img-01.jpg",
    cover: "/templates/covers/plankwell-cover.jpg",
    href: "/templates/plankwell",
  },
  {
    slug: "pavestone",
    name: "PaveStone — Pavers, Concrete & Epoxy",
    category: "Pavers, Concrete & Epoxy Flooring",
    niche: "flooring",
    tagline: "Surfaces engineered to outlast.",
    description:
      "A premium hardscape and coatings website template: interlocking pavers, architectural concrete, pool decks and one-day polyaspartic epoxy floors, with projects, a before-and-after slider, cost calculator, finish studio and surface matcher.",
    image: "/templates/pavestone/img-01.jpg",
    cover: "/templates/covers/pavestone-cover.jpg",
    href: "/templates/pavestone",
  },
  {
    slug: "grainhouse",
    name: "Grainhouse — Flooring Showroom & Fitters",
    category: "Flooring Showroom & Installation",
    niche: "flooring",
    tagline: "The flooring showroom that fits what it sells.",
    description:
      "A rich flooring-showroom website template: hardwood, engineered wood, vinyl, laminate, tile and carpet ranges, priced products, shop-by-room guidance, selected work, free samples, fitting prices, an estimator, reviews and FAQs.",
    image: "/templates/grainhouse/img-01.jpg",
    cover: "/templates/covers/grainhouse-cover.jpg",
    href: "/templates/grainhouse",
  },
  {
    slug: "plumb",
    name: "Plumb — Design-Build Renovations",
    category: "Renovation & Design-Build",
    niche: "renovation",
    tagline: "Renovations, drawn true.",
    description:
      "A design-build renovation website template drawn like an architectural sheet: a working cost estimator, a before-and-after slider, an animated drawing process, six projects with budgets and build times, a priced schedule of services and a site-visit booking flow.",
    image: "/templates/plumb/img-05.jpg",
    cover: "/templates/covers/plumb-cover.jpg",
    href: "/templates/plumb",
  },
  {
    slug: "renover",
    name: "Renover — Renovation Contractors",
    category: "Renovation & Construction",
    niche: "renovation",
    tagline: "Your home, renovated right.",
    description:
      "A warm, editorial home-renovation website template built around before-and-after sliders: extensions, bathrooms, kitchens and full-home renovations, case studies, a budget guide, a project gallery, testimonials, FAQs and a free-quote flow.",
    image: "/templates/renover/img-01.jpg",
    cover: "/templates/covers/renover-cover.jpg",
    href: "/templates/renover",
  },
  {
    slug: "harlow-birch",
    name: "Harlow & Birch — Carpentry & Renovation",
    category: "Carpentry & Renovation",
    niche: "renovation",
    tagline: "Built by hand. Built to last.",
    description:
      "A premium carpentry and renovation website template: kitchens, bathrooms, built-ins, hardwood flooring, decks and whole-home renovations with prices, a before-and-after transformation, team, projects, reviews, careers, guides and a multi-step free-estimate form.",
    image: "/templates/harlow-birch/img-01.jpg",
    cover: "/templates/covers/harlow-birch-cover.jpg",
    href: "/templates/harlow-birch",
  },
];
