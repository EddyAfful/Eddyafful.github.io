export type ProjectCategory = 'All' | 'Web Portals' | 'E-Commerce' | 'Institutional';

export type LogoTreatment =
  | 'monogram-icms'
  | 'circle'
  | 'teal-plate'
  | 'white-wide'
  | 'white-square'
  | 'theme-swap';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  kindLabel: string;
  url: string;
  domain: string;
  logo?: string;
  logoDark?: string;
  logoAlt: string;
  logoTreatment: LogoTreatment;
  summary: string;
  engineeringFocus: string[];
  deliverables: string[];
}

export interface SkillGroup {
  index: string;
  title: string;
  summary: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface StrengthItem {
  index: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Edward Afful',
  handle: 'EddyAfful',
  portrait: '/src/assets/images/edward_profile.jpg',
  location: 'Accra, Ghana',
  region: 'West Africa',
  email: 'eddyafful@gmail.com',
  phoneDisplay: '+233 27 258 4332',
  phoneHref: '+233272584332',
  twitterUrl: 'https://twitter.com/eddyafful',
  linkedinUrl: 'https://www.linkedin.com/in/edward-afful-50036265/',
  roles: [
    'Software Engineer',
    'API Security Builder',
    'Privacy-First Technologist',
    'Support Technician',
  ],
  heroLead:
    'Designing scalable web portals, cross-platform mobile apps, and resilient backend APIs grounded in security, performance, and data protection.',
  aboutParagraphs: [
    'I’m Edward Afful, a software engineer based in Accra focused on engineering practical digital solutions, securing modern APIs, and advancing privacy-first technology in the age of AI.',
    'With hands-on experience across web, mobile, and backend systems, I design and build scalable applications that pair clear architecture with thoughtful user experience. My work bridges innovation and reliability — turning complex requirements into maintainable, production-ready software.',
    'From enterprise management portals to e-commerce storefronts and API ecosystems, every project is built with security, performance, and responsible data handling at its core.',
  ],
  facts: [
    { label: 'Focus', value: 'Web, Mobile & APIs' },
    { label: 'Core Priority', value: 'Security & Privacy' },
    { label: 'Base', value: 'Accra, Ghana' },
    { label: 'Availability', value: 'Open to Collaborations' },
  ],
};

export const MARQUEE_ITEMS = [
  'Web Portals',
  'RESTful API Architecture',
  'API Security & Auth',
  'Cross-Platform Mobile',
  'Database Engineering',
  'Privacy-First Systems',
  'E-Commerce Platforms',
  'Technical Ownership',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Front-End Development',
    summary:
      'Accessible, responsive interfaces aligned with modern web standards and smooth cross-browser performance.',
    items: [
      {
        name: 'HTML5 & CSS3',
        detail: 'Semantic markup, fluid layouts, accessibility, and cross-browser precision.',
      },
      {
        name: 'JavaScript',
        detail: 'Dynamic, interactive client-side logic structured for clarity and speed.',
      },
      {
        name: 'Responsive Design',
        detail: 'Adaptive experiences across desktop, tablet, and mobile screens using modern frameworks.',
      },
    ],
  },
  {
    index: '02',
    title: 'Back-End & APIs',
    summary:
      'Secure, maintainable server architectures built around clean authentication, validation, and data integrity.',
    items: [
      {
        name: 'Node.js & Express',
        detail: 'Scalable backend services, RESTful APIs, and data-driven application workflows.',
      },
      {
        name: 'PHP & MySQL',
        detail: 'Hardened backend systems emphasizing authentication, performance, and relational integrity.',
      },
      {
        name: 'API Integration',
        detail: 'Designing and connecting RESTful interfaces across third-party platforms and internal services.',
      },
    ],
  },
  {
    index: '03',
    title: 'Mobile Development',
    summary:
      'Cross-platform engineering focused on consistent native-feel navigation and dependable offline resilience.',
    items: [
      {
        name: 'Flutter',
        detail: 'Building unified iOS and Android mobile applications from a single maintainable codebase.',
      },
    ],
  },
  {
    index: '04',
    title: 'Data & Tooling',
    summary:
      'Structured relational and document persistence paired with disciplined source control practices.',
    items: [
      {
        name: 'SQL & NoSQL Databases',
        detail: 'Schema design and management across MySQL, PostgreSQL, and MongoDB.',
      },
      {
        name: 'Git & GitHub',
        detail: 'Version control workflows enabling transparent collaboration and clean release history.',
      },
    ],
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    index: '01',
    title: 'Problem Solving',
    description:
      'Analyzing complex technical challenges methodically to deliver clear, efficient, and scalable solutions.',
  },
  {
    index: '02',
    title: 'Project Ownership',
    description:
      'Guiding initiatives end-to-end from initial architecture and discovery through deployment and ongoing support.',
  },
  {
    index: '03',
    title: 'Security & Privacy Mindset',
    description:
      'Treating API protection, authentication hygiene, and responsible data stewardship as baseline engineering requirements.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Portals',
  'E-Commerce',
  'Institutional',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'icms',
    index: '01',
    title: 'ICMS — Church Management Platform',
    shortTitle: 'ICMS',
    category: 'Web Portals',
    kindLabel: 'Web Portal',
    url: 'https://portal.copachimotaenglish.org',
    domain: 'portal.copachimotaenglish.org',
    logoAlt: 'ICMS Church Management Platform emblem',
    logoTreatment: 'monogram-icms',
    summary:
      'A centralized web portal built to streamline day-to-day administration, member records, and structured operational workflows for a growing congregation.',
    engineeringFocus: [
      'Role-scoped web portal architecture separating administrative tasks from routine member access.',
      'Relational database modeling engineered for clean reporting, lookup accuracy, and data integrity.',
      'Responsive dashboard workflows usable across desktop offices and mobile devices.',
    ],
    deliverables: ['Web Portal', 'Database Design', 'Authentication', 'Responsive UI'],
  },
  {
    id: 'iphsci',
    index: '02',
    title: 'Imperia Public Health & Social Care Institute',
    shortTitle: 'IPHSCI',
    category: 'Web Portals',
    kindLabel: 'Web Portal & Institutional Site',
    url: 'https://iphsci.org',
    domain: 'iphsci.org',
    logo: '/src/assets/logos/iphsci.png',
    logoAlt: 'Imperia Public Health and Social Care Institute logo',
    logoTreatment: 'circle',
    summary:
      'Education and training platform presenting public health and social care programs, academic research, and career resources through a unified portal.',
    engineeringFocus: [
      'Consolidated institutional website and portal pathways into a coherent information architecture.',
      'Accessible typography and clear navigation designed for prospective students and faculty.',
      'Fast page delivery with mobile-first layouts suited to varied network conditions.',
    ],
    deliverables: ['Institutional Website', 'Web Portal', 'Information Architecture', 'Mobile Optimization'],
  },
  {
    id: 'murange',
    index: '03',
    title: 'Murange',
    shortTitle: 'Murange',
    category: 'Web Portals',
    kindLabel: 'Creator & Digital Platform',
    url: 'https://murange.com',
    domain: 'murange.com',
    logo: '/src/assets/logos/murange_touch.png',
    logoAlt: 'Murange tri-chevron logo mark',
    logoTreatment: 'white-square',
    summary:
      'A digital platform empowering artists and artist managers to monetize their catalog through Caller Ring Back Tones, opening new revenue streams and reach.',
    engineeringFocus: [
      'Structured web platform architecture designed to onboard artists, managers, and listeners cleanly.',
      'Clear product storytelling highlighting Caller Ring Back Tone monetization workflows.',
      'Responsive, resilient layout built for smooth discovery on mobile and desktop browsers.',
    ],
    deliverables: ['Web Platform', 'Monetization Portal', 'API Integration', 'Responsive UI'],
  },
  {
    id: 'connie-avoi',
    index: '04',
    title: 'Connie-Avoi',
    shortTitle: 'Connie-Avoi',
    category: 'E-Commerce',
    kindLabel: 'E-Commerce Website',
    url: 'https://connieavoi.com',
    domain: 'connieavoi.com',
    logo: '/src/assets/logos/connieavoi.png',
    logoAlt: 'Connie-Avoi handmade leather brand logo',
    logoTreatment: 'circle',
    summary:
      'A direct-to-consumer e-commerce storefront crafted for handmade leather goods, supporting clear product browsing, cart management, and dependable checkout.',
    engineeringFocus: [
      'Catalog-first storefront layout presenting handcrafted leather products with clarity.',
      'Streamlined mobile shopping experience optimizing discovery from landing page to order completion.',
      'Secure backend handling for inventory management and customer order workflows.',
    ],
    deliverables: ['E-Commerce Storefront', 'Product Catalog', 'Responsive Design', 'Checkout Flow'],
  },
  {
    id: 'tablemark',
    index: '05',
    title: 'TableMark Ghana',
    shortTitle: 'TableMark',
    category: 'E-Commerce',
    kindLabel: 'Hospitality Branding & Storefront',
    url: 'https://tablemark.org',
    domain: 'tablemark.org',
    logo: '/src/assets/logos/tablemark.png',
    logoDark: '/src/assets/logos/tablemark_alt.png',
    logoAlt: 'TableMark Ghana TM monogram logo',
    logoTreatment: 'theme-swap',
    summary:
      'Digital showcase and product website for TableMark Ghana’s custom branded coasters, table mats, cup lids, and hospitality surface accessories.',
    engineeringFocus: [
      'Product-led site structure highlighting hospitality branding options and custom orders.',
      'Theme-conscious brand presentation maintaining crisp visual clarity across devices.',
      'Direct quotation and customer inquiry paths engineered for quick business conversion.',
    ],
    deliverables: ['Product Website', 'Brand Showcase', 'Responsive UI', 'Inquiry Workflow'],
  },
  {
    id: 'beyond-numbers',
    index: '06',
    title: 'Beyond Numbers Research',
    shortTitle: 'BNR',
    category: 'Institutional',
    kindLabel: 'Research & Data Analytics Platform',
    url: 'https://beyondnumbersresearch.org',
    domain: 'beyondnumbersresearch.org',
    logo: '/src/assets/logos/bnr.png',
    logoAlt: 'Beyond Numbers Research globe and chart logo',
    logoTreatment: 'white-square',
    summary:
      'Practical research, data analytics, professional learning, webinars, and evidence-based insights serving individuals, teams, and organizations in Ghana and beyond.',
    engineeringFocus: [
      'Clear content hierarchy structuring research publications, learning tracks, and webinar schedules.',
      'Accessible reading experience tuned for data-informed audiences and decision makers.',
      'SEO-ready metadata and responsive layout supporting cross-device discovery.',
    ],
    deliverables: ['Research Platform', 'Content Architecture', 'SEO Foundations', 'Responsive UI'],
  },
  {
    id: 'daily-bread-africa',
    index: '07',
    title: 'Daily Bread Africa',
    shortTitle: 'Daily Bread Africa',
    category: 'Institutional',
    kindLabel: 'Non-Profit Website',
    url: 'https://dailybreadafrica.org',
    domain: 'dailybreadafrica.org',
    logo: '/src/assets/logos/dailybread.jpg',
    logoAlt: 'Daily Bread Africa organization logo',
    logoTreatment: 'teal-plate',
    summary:
      'A mission-driven non-profit website supporting daily meal outreach and community care programs for vulnerable populations across Africa.',
    engineeringFocus: [
      'Structured editorial hierarchy balancing mission storytelling with direct outreach paths.',
      'Clean semantic markup supporting search visibility and accessible reading across devices.',
      'Lightweight media delivery tuned for quick initial loads on desktop and mobile.',
    ],
    deliverables: ['Organization Website', 'Content Structure', 'Accessibility', 'SEO Foundations'],
  },
  {
    id: 'net-concepts',
    index: '08',
    title: 'Net Concepts Company Limited',
    shortTitle: 'Net Concepts',
    category: 'Institutional',
    kindLabel: 'Company Website',
    url: 'https://netconceptsgh.com',
    domain: 'netconceptsgh.com',
    logo: '/src/assets/logos/netconcepts.png',
    logoAlt: 'Net Concepts Company Limited wordmark logo',
    logoTreatment: 'white-wide',
    summary:
      'A crisp corporate website representing Net Concepts Company Limited’s services, technical capabilities, and business inquiry channels.',
    engineeringFocus: [
      'Clear service architecture presenting technical offerings without unnecessary clutter.',
      'Professional visual restraint engineered for credibility with enterprise clients.',
      'Direct inquiry pathways across responsive mobile and desktop layouts.',
    ],
    deliverables: ['Corporate Website', 'Service Architecture', 'Responsive UI', 'Contact Flow'],
  },
];
