export interface RegionalFaq {
  question: string;
  answer: string;
}

export interface RegionalReview {
  name: string;
  city: string;
  project: string;
  quote: string;
}

export interface RegionalPageData {
  slug: string;
  kind: 'state' | 'city';
  stateName: 'Jharkhand' | 'Bihar';
  cityFilter?: string;
  focus: 'interior' | 'construction' | 'turnkey';
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroImage: string;
  heroAlt: string;
  keywords: string[];
  citiesCovered: string[];
  beforeImage: string;
  afterImage: string;
  interiorTimeline: string;
  constructionTimeline: string;
  testimonials: RegionalReview[];
  faqs: RegionalFaq[];
}

export const STATE_LANDING_PAGES: Record<string, RegionalPageData> = {
  'interior-designer-in-jharkhand': {
    slug: 'interior-designer-in-jharkhand',
    kind: 'state',
    stateName: 'Jharkhand',
    focus: 'interior',
    seoTitle: 'Best Interior Designer in Jharkhand | Luxury Home & Modular Kitchens',
    metaDescription:
      'Galaxy Interior is a top interior design company in Jharkhand offering luxury home interiors, modular kitchens, wardrobes, and 3D design before execution in Ranchi, Godda, Deoghar, Dumka, and Hazaribagh.',
    h1: 'Best Interior Designer in Jharkhand — Custom Homes & Modular Kitchens',
    heroImage: '/services/service_interior_1787300041689.jpg',
    heroAlt: 'Luxury home interior designer in Jharkhand by Galaxy Interior',
    keywords: [
      'Best Interior Designer in Jharkhand',
      'Top Interior Design Company in Jharkhand',
      'Luxury Interior Designer in Jharkhand',
      'Modular Kitchen in Jharkhand',
      'Turnkey Interior Company in Jharkhand',
    ],
    citiesCovered: ['Ranchi', 'Godda', 'Deoghar', 'Dumka', 'Hazaribagh'],
    beforeImage: '/generated/3d_interior_hero.png',
    afterImage: '/generated/3d_split_living_room.png',
    interiorTimeline: '45 – 90 Days (Factory Joinery & Site Finish)',
    constructionTimeline: '8 – 12 Months (RCC Structure to Handover)',
    testimonials: [
      {
        name: 'Rajesh Verma',
        city: 'Ranchi, Jharkhand',
        project: '4BHK Residence Interior',
        quote: 'Executed our 4BHK interior exactly as shown in the 3D walkthrough with transparent BOQ pricing.',
      },
      {
        name: 'Alok K. Verma',
        city: 'Deoghar, Jharkhand',
        project: 'Complete Home Interior',
        quote: 'Written warranty, weekly progress updates, and genuine CenturyPly & Hettich hardware on site.',
      },
    ],
    faqs: [
      {
        question: 'What is the interior design cost per sq.ft. in Jharkhand?',
        answer: 'Essential residential interiors start around ₹1,250/sq.ft., Premium finishes range around ₹1,650/sq.ft., and Luxury bespoke interiors range from ₹2,150+/sq.ft. depending on material selection in your transparent BOQ.',
      },
      {
        question: 'Do you provide 3D designs before starting work in Jharkhand?',
        answer: 'Yes. Every project receives 2D layouts and photorealistic 3D interior renders for approval before execution or factory fabrication begins.',
      },
      {
        question: 'Which cities in Jharkhand do you serve?',
        answer: 'Our resident teams cover Ranchi, Godda, Deoghar, Dumka, Hazaribagh, and neighboring districts with weekly site progress reporting.',
      },
    ],
  },
  'interior-designer-in-bihar': {
    slug: 'interior-designer-in-bihar',
    kind: 'state',
    stateName: 'Bihar',
    focus: 'interior',
    seoTitle: 'Best Interior Designer in Bihar | Luxury Home & Commercial Interiors',
    metaDescription:
      'Top interior design company in Bihar for luxury home interiors, modular kitchens, false ceilings, and commercial interiors across Patna, Bhagalpur, and Banka with transparent BOQ.',
    h1: 'Best Interior Designer in Bihar — Luxury Residences & Commercial Spaces',
    heroImage: '/generated/hero_interior_1.png',
    heroAlt: 'Best interior designer in Bihar for luxury homes and commercial spaces',
    keywords: [
      'Best Interior Designer in Bihar',
      'Top Interior Design Company in Bihar',
      'Luxury Home Interior in Bihar',
      'Modular Kitchen in Bihar',
      'Commercial Interior Designer in Bihar',
    ],
    citiesCovered: ['Patna', 'Bhagalpur', 'Banka', 'Purnea', 'Kishanganj'],
    beforeImage: '/generated/inspiration_modular_kitchen.jpg',
    afterImage: '/generated/3d_split_kitchen.png',
    interiorTimeline: '45 – 90 Days (Factory Joinery & Installation)',
    constructionTimeline: '8 – 12 Months (Turnkey Civil Execution)',
    testimonials: [
      {
        name: 'Dr. Ananya Mishra',
        city: 'Patna, Bihar',
        project: 'Duplex Luxury Interior',
        quote: 'Fluted wood panelling, Italian marble flooring, and modular kitchen were delivered cleanly within our BOQ.',
      },
      {
        name: 'Priyanka Sharma',
        city: 'Bhagalpur, Bihar',
        project: 'Complete Home Interior',
        quote: 'Itemised BOQ transparency and dedicated project coordinator kept our entire execution stress-free.',
      },
    ],
    faqs: [
      {
        question: 'How does Galaxy Interior handle interior projects across Bihar?',
        answer: 'We assign a dedicated project coordinator, share a written work order with material brand specifications, and send weekly site progress reports.',
      },
      {
        question: 'Do you design commercial offices and showrooms in Bihar?',
        answer: 'Yes, we design and execute offices, showrooms, restaurants, cafés, and clinics across Patna, Bhagalpur, and Banka.',
      },
      {
        question: 'What warranty is included with modular kitchens and wardrobes?',
        answer: 'We provide a written structural joinery warranty backed by IS 710 BWP marine plywood and European soft-close hardware.',
      },
    ],
  },
  'construction-company-in-jharkhand': {
    slug: 'construction-company-in-jharkhand',
    kind: 'state',
    stateName: 'Jharkhand',
    focus: 'construction',
    seoTitle: 'Construction Company in Jharkhand | House Construction & 3D Elevation',
    metaDescription:
      'Trusted house construction company in Jharkhand for residential villas, duplex homes, G+2/G+3 buildings, and 3D elevation design with transparent BOQ and stage-wise payment.',
    h1: 'Trusted House Construction Company in Jharkhand — Civil & 3D Elevation',
    heroImage: '/services/service_construction_1787300029220.jpg',
    heroAlt: 'House construction company in Jharkhand by Galaxy Interior',
    keywords: [
      'Construction Company in Jharkhand',
      'House Construction in Jharkhand',
      '3D Elevation Designer in Jharkhand',
      'Turnkey Interior Company in Jharkhand',
    ],
    citiesCovered: ['Ranchi', 'Godda', 'Deoghar', 'Dumka', 'Hazaribagh'],
    beforeImage: '/generated/3d_elevation_hero.png',
    afterImage: '/generated/3d_split_villa_exterior.png',
    interiorTimeline: '45 – 90 Days (Post-Civil Finishing)',
    constructionTimeline: '8 – 14 Months (Soil Test to Key Handover)',
    testimonials: [
      {
        name: 'Amitabh Sen',
        city: 'Deoghar, Jharkhand',
        project: 'Architectural Planning & Civil Build',
        quote: 'From Vastu 2D plans to key handover, Galaxy Interior handled our entire home construction with engineering discipline.',
      },
      {
        name: 'Vikash Poddar',
        city: 'Godda, Jharkhand',
        project: 'Commercial Studio & Residence',
        quote: 'Timely completion, Fe-550D TMT steel standards, and clear stage-wise billing.',
      },
    ],
    faqs: [
      {
        question: 'What is the house construction rate per sq.ft. in Jharkhand?',
        answer: 'Civil and turnkey home construction typically ranges from ₹1,650/sq.ft. (Essential) to ₹2,150/sq.ft. (Premium) and ₹2,750+/sq.ft. (Luxury) based on structural and finishing specs.',
      },
      {
        question: 'How are payments structured during construction?',
        answer: 'Payments follow a clear stage-wise milestone schedule linked to completed civil stages like plinth, slab casting, brickwork, and finishing.',
      },
      {
        question: 'Do you include 2D floor plans and 3D elevation?',
        answer: 'Yes. Every construction project includes Vastu-aligned 2D floor plans, structural drawings, and 3D elevation design before site mobilization.',
      },
    ],
  },
  'construction-company-in-bihar': {
    slug: 'construction-company-in-bihar',
    kind: 'state',
    stateName: 'Bihar',
    focus: 'construction',
    seoTitle: 'Construction Company in Bihar | Residential House & Plan Designers',
    metaDescription:
      'Leading construction company in Bihar for independent houses, duplexes, bungalows, and 2D/3D house plan design across Bhagalpur, Patna, and Banka with written work order.',
    h1: 'Leading Construction Company in Bihar — Houses, Duplexes & Plans',
    heroImage: '/generated/3d_split_villa_exterior.png',
    heroAlt: 'House construction company in Bihar with modern duplex elevation',
    keywords: [
      'Construction Company in Bihar',
      'House Plan Designer in Bihar',
      'Turnkey Construction in Bihar',
      'Best Interior Designer in Bihar',
    ],
    citiesCovered: ['Bhagalpur', 'Patna', 'Banka', 'Purnea', 'Kishanganj'],
    beforeImage: '/generated/3d_split_elevation_hero.png',
    afterImage: '/generated/legacy_villa.png',
    interiorTimeline: '45 – 90 Days (Interior Fit-Out)',
    constructionTimeline: '8 – 14 Months (Foundation to Handover)',
    testimonials: [
      {
        name: 'Vikramaditya Sahay',
        city: 'Bhagalpur, Bihar',
        project: 'Independent Residence Build',
        quote: 'Daily engineering supervision and certified UltraTech concrete & Tata Tiscon steel gave us complete confidence.',
      },
    ],
    faqs: [
      {
        question: 'Do you handle both house plan design and civil construction in Bihar?',
        answer: 'Yes, we provide 2D Vastu floor plans, structural engineering drawings, 3D elevations, and full civil construction under one written work order.',
      },
      {
        question: 'How do you track material quality on site?',
        answer: 'All structural steel, cement, plumbing, and electrical brands are locked in the Material Brand Specification sheet and verified weekly.',
      },
    ],
  },
  'turnkey-projects-in-jharkhand': {
    slug: 'turnkey-projects-in-jharkhand',
    kind: 'state',
    stateName: 'Jharkhand',
    focus: 'turnkey',
    seoTitle: 'Turnkey Interior & Construction Projects in Jharkhand | Galaxy Interior',
    metaDescription:
      'Complete turnkey home construction and interior projects in Jharkhand with transparent BOQ, 3D design before execution, weekly progress reports, and committed handover schedule.',
    h1: 'Turnkey Home Construction & Interior Projects in Jharkhand',
    heroImage: '/services/service_turnkey_1787300070398.jpg',
    heroAlt: 'Turnkey interior and construction company in Jharkhand',
    keywords: [
      'Turnkey Interior Company in Jharkhand',
      'Construction Company in Jharkhand',
      'Best Interior Designer in Jharkhand',
      '3D Elevation Designer in Jharkhand',
    ],
    citiesCovered: ['Ranchi', 'Godda', 'Deoghar', 'Dumka', 'Hazaribagh'],
    beforeImage: '/generated/3d_interior_hero.png',
    afterImage: '/generated/3d_split_living_room.png',
    interiorTimeline: '60 – 90 Days (Turnkey Interior)',
    constructionTimeline: '9 – 12 Months (Plot to Key Handover)',
    testimonials: [
      {
        name: 'Rahul Singhania',
        city: 'Ranchi, Jharkhand',
        project: 'Turnkey Villa Residence',
        quote: 'From bare plot to turnkey handover, their itemised BOQ transparency and single-point coordination meant zero cost surprises.',
      },
    ],
    faqs: [
      {
        question: 'What is included in a turnkey project in Jharkhand?',
        answer: 'Turnkey covers architectural planning, 3D visualization, civil structure, MEP, flooring, false ceiling, modular kitchen, wardrobes, and after-sales support.',
      },
      {
        question: 'How do you ensure committed handover schedules?',
        answer: 'Every turnkey contract includes a milestone-linked timeline, dedicated project coordinator, and weekly site progress reports.',
      },
    ],
  },
  'turnkey-projects-in-bihar': {
    slug: 'turnkey-projects-in-bihar',
    kind: 'state',
    stateName: 'Bihar',
    focus: 'turnkey',
    seoTitle: 'Turnkey Construction & Interior Projects in Bihar | Galaxy Interior',
    metaDescription:
      'End-to-end turnkey construction and interior design in Bihar with written work order, transparent BOQ, stage-wise payment, and written warranty across Patna, Bhagalpur, and Banka.',
    h1: 'Turnkey Construction & Interior Projects in Bihar — Plot to Key Handover',
    heroImage: '/generated/legacy_villa.png',
    heroAlt: 'Turnkey construction company in Bihar delivering complete homes',
    keywords: [
      'Turnkey Construction in Bihar',
      'Construction Company in Bihar',
      'Best Interior Designer in Bihar',
      'Luxury Home Interior in Bihar',
    ],
    citiesCovered: ['Patna', 'Bhagalpur', 'Banka', 'Purnea', 'Kishanganj'],
    beforeImage: '/generated/3d_elevation_hero.png',
    afterImage: '/generated/3d_split_villa_exterior.png',
    interiorTimeline: '60 – 90 Days (Turnkey Interior)',
    constructionTimeline: '9 – 12 Months (Plot to Key Handover)',
    testimonials: [
      {
        name: 'Anand Kumar',
        city: 'Patna, Bihar',
        project: 'Turnkey Duplex Modernization',
        quote: 'Modular kitchen, acoustic panelling, and structural upgrades delivered cleanly within our agreed BOQ.',
      },
    ],
    faqs: [
      {
        question: 'Why choose turnkey execution over hiring separate contractors in Bihar?',
        answer: 'One written work order, one transparent BOQ, unified 3D design coordination, and a single accountable team from foundation to final handover.',
      },
      {
        question: 'Do you offer after-sales service after handover?',
        answer: 'Yes. Every completed turnkey home includes a written warranty and scheduled after-sales support.',
      },
    ],
  },
};

export const CITY_LANDING_PAGES: Record<string, RegionalPageData> = {
  ranchi: {
    slug: 'ranchi',
    kind: 'city',
    stateName: 'Jharkhand',
    cityFilter: 'Ranchi',
    focus: 'turnkey',
    seoTitle: 'Interior Designers & Construction Company in Ranchi | Galaxy Interior',
    metaDescription: 'Custom home interiors, modular kitchens, commercial offices, and turnkey villa construction in Ranchi, Jharkhand with transparent BOQ and 3D design.',
    h1: 'Interior Designers & Construction Company in Ranchi, Jharkhand',
    heroImage: '/generated/legacy_villa.png',
    heroAlt: 'Interior designer and construction company in Ranchi Jharkhand',
    keywords: ['Interior Designer in Ranchi', 'Construction Company in Ranchi', 'Turnkey Villa Ranchi'],
    citiesCovered: ['Ranchi', 'Morabadi', 'Kanke', 'Lalpur', 'Hatia'],
    beforeImage: '/generated/3d_interior_hero.png',
    afterImage: '/generated/3d_split_living_room.png',
    interiorTimeline: '45 – 85 Days',
    constructionTimeline: '9 – 12 Months',
    testimonials: STATE_LANDING_PAGES['interior-designer-in-jharkhand'].testimonials,
    faqs: STATE_LANDING_PAGES['turnkey-projects-in-jharkhand'].faqs,
  },
  godda: {
    slug: 'godda',
    kind: 'city',
    stateName: 'Jharkhand',
    cityFilter: 'Godda',
    focus: 'interior',
    seoTitle: 'Best Interior Designer & House Construction in Godda | Galaxy Interior',
    metaDescription: 'Complete home interiors, 3BHK luxury designs, modular kitchens, and G+2/G+3 house construction in Godda, Jharkhand by Galaxy Interior.',
    h1: 'Interior Design & House Construction in Godda, Jharkhand',
    heroImage: '/projects/gi-2026-pr-1056/1.jpg',
    heroAlt: 'Interior design and house construction in Godda Jharkhand',
    keywords: ['Best Interior Designer in Godda', 'House Construction in Godda', 'Modular Kitchen Godda'],
    citiesCovered: ['Godda', 'Mahagama', 'Pathargama', 'Poreyahat'],
    beforeImage: '/generated/3d_interior_hero.png',
    afterImage: '/projects/gi-2026-pr-1056/1.jpg',
    interiorTimeline: '45 – 75 Days',
    constructionTimeline: '8 – 12 Months',
    testimonials: STATE_LANDING_PAGES['construction-company-in-jharkhand'].testimonials,
    faqs: STATE_LANDING_PAGES['interior-designer-in-jharkhand'].faqs,
  },
  bhagalpur: {
    slug: 'bhagalpur',
    kind: 'city',
    stateName: 'Bihar',
    cityFilter: 'Bhagalpur',
    focus: 'construction',
    seoTitle: 'Interior Designers & Duplex Construction in Bhagalpur | Galaxy Interior',
    metaDescription: 'Modern duplex construction, 4BHK luxury interiors, bungalows, and retail showroom design in Bhagalpur, Bihar with itemised BOQ.',
    h1: 'Interior Design & Duplex Construction in Bhagalpur, Bihar',
    heroImage: '/projects/gi-2026-pr-1057/1.jpg',
    heroAlt: 'Interior design and duplex construction in Bhagalpur Bihar',
    keywords: ['Interior Designer in Bhagalpur', 'Construction Company in Bhagalpur', 'Duplex Construction Bhagalpur'],
    citiesCovered: ['Bhagalpur', 'Tilkamanjhi', 'Zero Mile', 'Sabour'],
    beforeImage: '/generated/3d_elevation_hero.png',
    afterImage: '/projects/gi-2026-pr-1057/1.jpg',
    interiorTimeline: '45 – 90 Days',
    constructionTimeline: '8 – 12 Months',
    testimonials: STATE_LANDING_PAGES['interior-designer-in-bihar'].testimonials,
    faqs: STATE_LANDING_PAGES['construction-company-in-bihar'].faqs,
  },
  patna: {
    slug: 'patna',
    kind: 'city',
    stateName: 'Bihar',
    cityFilter: 'Patna',
    focus: 'interior',
    seoTitle: 'Best Interior Designer & Turnkey Construction in Patna | Galaxy Interior',
    metaDescription: 'Luxury apartment interiors, modular kitchens, duplex renovations, and architectural planning in Patna, Bihar.',
    h1: 'Interior Designers & Turnkey Construction in Patna, Bihar',
    heroImage: '/generated/3d_split_kitchen.png',
    heroAlt: 'Best interior designer in Patna Bihar',
    keywords: ['Best Interior Designer in Patna', 'Modular Kitchen in Patna', 'Turnkey Construction Patna'],
    citiesCovered: ['Patna', 'Boring Road', 'Kankarbagh', 'Bailey Road', 'Danapur'],
    beforeImage: '/generated/inspiration_modular_kitchen.jpg',
    afterImage: '/generated/3d_split_kitchen.png',
    interiorTimeline: '45 – 85 Days',
    constructionTimeline: '9 – 12 Months',
    testimonials: STATE_LANDING_PAGES['turnkey-projects-in-bihar'].testimonials,
    faqs: STATE_LANDING_PAGES['interior-designer-in-bihar'].faqs,
  },
  deoghar: {
    slug: 'deoghar',
    kind: 'city',
    stateName: 'Jharkhand',
    cityFilter: 'Deoghar',
    focus: 'construction',
    seoTitle: 'G+1 Elevation, Showrooms & Home Interiors in Deoghar | Galaxy Interior',
    metaDescription: 'G+1 modern house elevations, jewellery showrooms, cafés, and luxury residential interiors in Deoghar, Jharkhand.',
    h1: 'Architectural Design & Home Interiors in Deoghar, Jharkhand',
    heroImage: '/projects/gi-2026-pr-1060/1.jpg',
    heroAlt: 'Architectural design and home interiors in Deoghar Jharkhand',
    keywords: ['3D Elevation Designer in Deoghar', 'Interior Designer in Deoghar', 'Showroom Interior Deoghar'],
    citiesCovered: ['Deoghar', 'Jasidih', 'Baidyanathdham', 'Madhupur'],
    beforeImage: '/generated/3d_elevation_hero.png',
    afterImage: '/projects/gi-2026-pr-1060/1.jpg',
    interiorTimeline: '45 – 75 Days',
    constructionTimeline: '8 – 11 Months',
    testimonials: STATE_LANDING_PAGES['construction-company-in-jharkhand'].testimonials,
    faqs: STATE_LANDING_PAGES['interior-designer-in-jharkhand'].faqs,
  },
  banka: {
    slug: 'banka',
    kind: 'city',
    stateName: 'Bihar',
    cityFilter: 'Banka',
    focus: 'interior',
    seoTitle: 'Modular Kitchen, Renovation & House Design in Banka | Galaxy Interior',
    metaDescription: 'Premium modular kitchens, home renovations, restaurant interiors, and European style house construction in Banka, Bihar.',
    h1: 'Modular Kitchens, Renovations & House Construction in Banka, Bihar',
    heroImage: '/projects/gi-2026-pr-1058/1.jpg',
    heroAlt: 'Modular kitchen and home renovation in Banka Bihar',
    keywords: ['Interior Designer in Banka', 'Modular Kitchen Banka', 'House Construction Banka'],
    citiesCovered: ['Banka', 'Amarpur', 'Bausi', 'Katoria'],
    beforeImage: '/generated/inspiration_modular_kitchen.jpg',
    afterImage: '/projects/gi-2026-pr-1058/1.jpg',
    interiorTimeline: '40 – 70 Days',
    constructionTimeline: '8 – 11 Months',
    testimonials: STATE_LANDING_PAGES['interior-designer-in-bihar'].testimonials,
    faqs: STATE_LANDING_PAGES['construction-company-in-bihar'].faqs,
  },
  dumka: {
    slug: 'dumka',
    kind: 'city',
    stateName: 'Jharkhand',
    cityFilter: 'Dumka',
    focus: 'interior',
    seoTitle: '2BHK Turnkey Interiors & Hotel Design in Dumka | Galaxy Interior',
    metaDescription: 'Turnkey 2BHK home interiors, boutique hotel design, and residential construction in Dumka, Jharkhand.',
    h1: 'Turnkey Home & Hospitality Interiors in Dumka, Jharkhand',
    heroImage: '/projects/gi-2026-pr-1063/1.png',
    heroAlt: 'Turnkey home and hotel interior design in Dumka Jharkhand',
    keywords: ['Interior Designer in Dumka', '2BHK Turnkey Interior Dumka', 'Hotel Interior Dumka'],
    citiesCovered: ['Dumka', 'Basukinath', 'Jama', 'Shikaripara'],
    beforeImage: '/generated/3d_interior_hero.png',
    afterImage: '/projects/gi-2026-pr-1063/1.png',
    interiorTimeline: '45 – 75 Days',
    constructionTimeline: '8 – 12 Months',
    testimonials: STATE_LANDING_PAGES['interior-designer-in-jharkhand'].testimonials,
    faqs: STATE_LANDING_PAGES['interior-designer-in-jharkhand'].faqs,
  },
  hazaribagh: {
    slug: 'hazaribagh',
    kind: 'city',
    stateName: 'Jharkhand',
    cityFilter: 'Hazaribagh',
    focus: 'construction',
    seoTitle: 'Modern Duplex Design & Interiors in Hazaribagh | Galaxy Interior',
    metaDescription: 'Modern duplex architectural design, 3D elevation, and custom residential interiors in Hazaribagh, Jharkhand.',
    h1: 'Modern Duplex Architecture & Interiors in Hazaribagh, Jharkhand',
    heroImage: '/projects/gi-2026-pr-1071/1.png',
    heroAlt: 'Modern duplex design and interiors in Hazaribagh Jharkhand',
    keywords: ['Duplex Design Hazaribagh', 'Interior Designer Hazaribagh', 'House Construction Hazaribagh'],
    citiesCovered: ['Hazaribagh', 'Matwari', 'Korrah', 'Barhi'],
    beforeImage: '/generated/3d_elevation_hero.png',
    afterImage: '/projects/gi-2026-pr-1071/1.png',
    interiorTimeline: '45 – 80 Days',
    constructionTimeline: '8 – 12 Months',
    testimonials: STATE_LANDING_PAGES['construction-company-in-jharkhand'].testimonials,
    faqs: STATE_LANDING_PAGES['construction-company-in-jharkhand'].faqs,
  },
};
