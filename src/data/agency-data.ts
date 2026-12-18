export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: string;
  deliverables: string[];
  outcomes: string[];
}

export interface PortfolioItem {
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: 'Digital Marketing' | 'Web & App' | 'Branding & UI/UX' | 'CRM & Automation';
  services: string[];
  thumbnail: string;
  shortDesc: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: string;
  featuredImage: string;
  excerpt: string;
  content: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export const AGENCY_BRAND = {
  name: 'QUIKBOOM',
  tagline: 'Creative, Media, Marketing & Technology Agency',
  email: 'hello@quikboom.in',
  phone: '+91 92842 16276',
  whatsappNumber: '919284216276',
  address: 'FP 68, Gorwa Ankodia, Canal Ring Road, Vadodara, Gujarat 391330',
  siteUrl: 'https://quikboom.in',
  mapEmbedUrl: 'https://www.google.com/maps?q=Gorwa+Vadodara+Gujarat+391330&output=embed',
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDesc: 'Full-funnel growth campaigns engineered to maximize qualified leads and ROI.',
    fullDesc: 'We build integrated multi-channel digital marketing engines combining paid acquisition, organic visibility, conversion rate optimization, and analytics.',
    iconName: 'TrendingUp',
    category: 'Growth',
    deliverables: ['Omnichannel Growth Roadmap', 'Funnel & Landing Page Optimization', 'Weekly Attribution & ROI Reporting'],
    outcomes: ['3.4x average ROAS across B2B & D2C', '42% lower cost per qualified lead'],
  },
  {
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDesc: 'High-impact social storytelling across Instagram, LinkedIn, Facebook, and YouTube.',
    fullDesc: 'From editorial calendars and short-form reels to community management and creator partnerships, we turn social channels into revenue drivers.',
    iconName: 'Share2',
    category: 'Growth',
    deliverables: ['Monthly Content Calendar & Reels', 'Community & DM Engagement', 'Creator & Influencer Amplification'],
    outcomes: ['2.8x organic reach growth in 90 days', 'Consistent brand recall across platforms'],
  },
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
    shortDesc: 'Technical SEO, authority link building, and local search dominance on Google.',
    fullDesc: 'Capture high-intent organic traffic with Core Web Vitals optimization, semantic content clusters, and Google Business Profile ranking.',
    iconName: 'Search',
    category: 'Growth',
    deliverables: ['Technical Site Audit & Schema', 'Keyword & Content Cluster Strategy', 'Local SEO & Google Maps Ranking'],
    outcomes: ['Top-3 rankings for high-intent terms', 'Compounding non-paid traffic growth'],
  },
  {
    slug: 'google-ads-ppc',
    title: 'Google Ads & PPC',
    shortDesc: 'Precision-targeted Search, Display, Shopping, and Performance Max campaigns.',
    fullDesc: 'Eliminate wasted ad spend with granular negative keyword hygiene, high-converting ad copy, and real-time conversion tracking.',
    iconName: 'Target',
    category: 'Growth',
    deliverables: ['Search & Performance Max Setup', 'Server-Side Conversion Tracking', 'Continuous Bid & Copy Testing'],
    outcomes: ['Immediate qualified pipeline', 'Transparent CPA & ROAS dashboards'],
  },
  {
    slug: 'website-development',
    title: 'Website Development',
    shortDesc: 'Blazing-fast Next.js and custom web applications built for speed and conversion.',
    fullDesc: 'We engineer responsive, SEO-first websites and enterprise web portals with clean TypeScript architecture and sub-second page loads.',
    iconName: 'Globe',
    category: 'Technology',
    deliverables: ['Custom Next.js / React Architecture', 'Core Web Vitals & SEO Setup', 'CMS & CRM Lead Integration'],
    outcomes: ['95+ Lighthouse Performance scores', 'Higher visitor-to-lead conversion'],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDesc: 'Cross-platform Flutter and native iOS/Android apps with seamless UX.',
    fullDesc: 'Launch scalable consumer, field-force, and enterprise mobile applications with offline sync, push notifications, and real-time telemetry.',
    iconName: 'Smartphone',
    category: 'Technology',
    deliverables: ['Flutter iOS & Android Apps', 'Push Notifications & Real-Time Sync', 'Play Store & App Store Launch'],
    outcomes: ['Single codebase, native performance', '4.8+ average app store rating'],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Human-centered product interfaces, design systems, and interactive prototypes.',
    fullDesc: 'We craft intuitive user journeys, wireframes, and scalable Figma design systems that reduce friction and delight customers.',
    iconName: 'Palette',
    category: 'Creative',
    deliverables: ['User Research & Journey Mapping', 'Interactive Figma Prototypes', 'Tokenized Design Systems'],
    outcomes: ['Up to 60% faster user onboarding', 'Consistent cross-product experiences'],
  },
  {
    slug: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    shortDesc: 'Memorable brand identities, visual guidelines, and high-converting ad creatives.',
    fullDesc: 'Stand out in crowded markets with cohesive brand typography, logo systems, pitch decks, and performance creative assets.',
    iconName: 'Sparkles',
    category: 'Creative',
    deliverables: ['Brand Identity & Logo Guidelines', 'Performance Ad Creative Kits', 'Sales Decks & Print Collateral'],
    outcomes: ['Unified brand presence', 'Higher ad click-through rates'],
  },
  {
    slug: 'content-marketing',
    title: 'Content Marketing',
    shortDesc: 'Authority blogs, case studies, video scripts, and conversion copywriting.',
    fullDesc: 'Educate buyers and shorten sales cycles with research-backed editorial content tailored to every stage of the customer journey.',
    iconName: 'FileText',
    category: 'Creative',
    deliverables: ['Long-Form SEO Articles', 'Case Studies & Whitepapers', 'Landing Page & Email Copy'],
    outcomes: ['Higher organic engagement', 'Stronger inbound lead quality'],
  },
  {
    slug: 'whatsapp-email-marketing',
    title: 'WhatsApp & Email Marketing',
    shortDesc: 'Automated Meta WhatsApp Business API flows and lifecycle email sequences.',
    fullDesc: 'Nurture leads automatically with approved WhatsApp templates, drip email campaigns, and instant stage-triggered follow-ups.',
    iconName: 'MessageSquare',
    category: 'Automation',
    deliverables: ['Meta WhatsApp Template Setup', 'Automated Drip Email Sequences', 'Lead-Stage Triggered Alerts'],
    outcomes: ['3x faster lead response time', 'Automated repeat customer retention'],
  },
  {
    slug: 'crm-business-automation',
    title: 'CRM & Business Automation',
    shortDesc: 'Custom CRM pipelines, HRM workflows, billing automation, and analytics.',
    fullDesc: 'Eliminate manual spreadsheets by unifying lead capture, sales pipelines, invoicing, and team operations in one automated platform.',
    iconName: 'Workflow',
    category: 'Automation',
    deliverables: ['Custom CRM & Pipeline Setup', 'Automated Invoicing & Payments', 'Real-Time Executive Dashboards'],
    outcomes: ['Zero lead leakage', '15+ hours saved weekly per team'],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    shortDesc: 'Scalable SaaS platforms, REST/GraphQL APIs, and cloud-native backends.',
    fullDesc: 'We architect secure, multi-tenant cloud software using Node.js, Python, PostgreSQL, and AWS built for long-term scale.',
    iconName: 'Code2',
    category: 'Technology',
    deliverables: ['Multi-Tenant SaaS Architecture', 'Secure APIs & Microservices', 'Automated CI/CD & Cloud Ops'],
    outcomes: ['99.95% production uptime', 'Enterprise-grade security & scale'],
  },
];

export const WHY_CHOOSE_US = [
  { title: 'Creative Team', desc: 'Senior designers, storytellers, and growth marketers collaborating on every brand.', iconName: 'Users' },
  { title: 'Result-Oriented Strategy', desc: 'Every campaign is tied to measurable pipeline, revenue, and CAC targets.', iconName: 'Target' },
  { title: 'Latest Technologies', desc: 'Modern stacks including Next.js, Flutter, Node.js, AI workflows, and cloud infra.', iconName: 'Cpu' },
  { title: 'Transparent Communication', desc: 'Live dashboards, weekly sprint reviews, and clear attribution with zero vanity metrics.', iconName: 'Eye' },
  { title: 'Dedicated Support', desc: 'Direct Slack/WhatsApp access to your account strategist and engineering lead.', iconName: 'Headphones' },
  { title: 'Customized Solutions', desc: 'No cookie-cutter templates—every funnel and software build fits your business model.', iconName: 'Sliders' },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Discover', desc: 'Deep-dive audit of your market, competitors, customer journey, and current tech stack.' },
  { step: '02', title: 'Strategize', desc: 'Clear growth roadmap, channel mix, KPI benchmarks, and technical architecture blueprint.' },
  { step: '03', title: 'Execute', desc: 'Agile sprints delivering high-converting creatives, campaigns, websites, and automations.' },
  { step: '04', title: 'Grow', desc: 'Continuous A/B testing, conversion optimization, and scaling what drives highest ROI.' },
];

export const TECHNOLOGIES = [
  { name: 'Flutter', category: 'Cross-Platform' },
  { name: 'Android', category: 'Mobile' },
  { name: 'iOS', category: 'Mobile' },
  { name: 'Swift', category: 'Native iOS' },
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Fullstack' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'AI & Data' },
  { name: 'MySQL', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Firebase', category: 'Realtime' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: 'finscale-b2b-growth-engine',
    title: 'FinScale B2B Demand & CRM Engine',
    client: 'FinScale Advisors',
    industry: 'FinTech & Advisory',
    category: 'CRM & Automation',
    services: ['CRM & Business Automation', 'Google Ads & PPC', 'WhatsApp & Email Marketing'],
    thumbnail: '/images/portfolio-dashboard.png',
    shortDesc: 'Automated lead capture, Google Ads attribution, and WhatsApp follow-ups driving 3.6x qualified demos.',
    challenge: 'FinScale was losing 38% of paid search leads due to slow manual spreadsheet routing.',
    solution: 'Built a real-time Next.js landing funnel connected to automated CRM lead stages and instant WhatsApp alerts.',
    results: [
      { label: 'Qualified Demos', value: '+260%' },
      { label: 'Lead Response Time', value: '< 45 sec' },
      { label: 'ROAS', value: '3.6x' },
    ],
  },
  {
    slug: 'aura-commerce-d2c-storefront',
    title: 'Aura Botanics D2C Storefront & Retention',
    client: 'Aura Botanics',
    industry: 'D2C Wellness',
    category: 'Web & App',
    services: ['Website Development', 'UI/UX Design', 'Social Media Marketing'],
    thumbnail: '/images/portfolio-ecommerce.png',
    shortDesc: 'High-speed headless storefront and Meta ad creative system boosting checkout conversion by 54%.',
    challenge: 'Slow mobile page speeds and high cart abandonment on legacy templates.',
    solution: 'Rebuilt the storefront with Next.js Image optimization, streamlined 2-step checkout, and automated WhatsApp cart recovery.',
    results: [
      { label: 'Checkout Conversion', value: '+54%' },
      { label: 'Mobile Speed Score', value: '98/100' },
      { label: 'Repeat Orders', value: '+41%' },
    ],
  },
  {
    slug: 'medicare-patient-mobile-app',
    title: 'MediCare+ Patient & Clinic Mobile App',
    client: 'MediCare Health',
    industry: 'Healthcare',
    category: 'Web & App',
    services: ['Mobile App Development', 'UI/UX Design', 'Software Development'],
    thumbnail: '/images/portfolio-mobile.png',
    shortDesc: 'Cross-platform Flutter app for appointment booking, digital prescriptions, and automated reminders.',
    challenge: 'Patients struggled with phone-only booking and missed follow-up visits.',
    solution: 'Engineered a Flutter iOS/Android app backed by Node.js, PostgreSQL, and Firebase push notifications.',
    results: [
      { label: 'App Downloads', value: '45K+' },
      { label: 'No-Show Reduction', value: '-48%' },
      { label: 'Store Rating', value: '4.9 ★' },
    ],
  },
  {
    slug: 'urbanbite-brand-relaunch',
    title: 'UrbanBite Brand Identity & Local SEO',
    client: 'UrbanBite Hospitality',
    industry: 'Food & Hospitality',
    category: 'Branding & UI/UX',
    services: ['Branding & Graphic Design', 'Search Engine Optimization (SEO)', 'Social Media Marketing'],
    thumbnail: '/images/portfolio-restaurant.png',
    shortDesc: 'Complete visual rebrand, Google Business Profile optimization, and viral reel campaigns.',
    challenge: 'Low footfall and fragmented brand identity across 6 city locations.',
    solution: 'Crafted a modern brand system, optimized all 6 Google Maps profiles, and launched localized Instagram reel ads.',
    results: [
      { label: 'Google Maps Calls', value: '+190%' },
      { label: 'Organic Impressions', value: '1.2M' },
      { label: 'Table Bookings', value: '+85%' },
    ],
  },
  {
    slug: 'cloudpulse-saas-launch',
    title: 'CloudPulse SaaS Product & Content Engine',
    client: 'CloudPulse Tech',
    industry: 'B2B SaaS',
    category: 'Digital Marketing',
    services: ['Digital Marketing', 'Content Marketing', 'Search Engine Optimization (SEO)'],
    thumbnail: '/images/portfolio-saas.png',
    shortDesc: 'Product-led SEO content hub and LinkedIn demand generation scaling MRR past ₹1.2Cr.',
    challenge: 'Over-reliance on outbound cold calling with rising customer acquisition costs.',
    solution: 'Launched technical SEO comparison pages, interactive ROI calculators, and targeted LinkedIn ABM campaigns.',
    results: [
      { label: 'Organic Signups', value: '+310%' },
      { label: 'CAC Reduction', value: '-37%' },
      { label: 'Demo-to-Close', value: '28%' },
    ],
  },
  {
    slug: 'novatech-enterprise-portal',
    title: 'NovaTech Enterprise Web & Lead Portal',
    client: 'NovaTech Industrial',
    industry: 'Manufacturing',
    category: 'Digital Marketing',
    services: ['Website Development', 'Google Ads & PPC', 'CRM & Business Automation'],
    thumbnail: '/images/portfolio-web.png',
    shortDesc: 'Multi-region B2B catalog and Google Ads funnel generating 420+ RFQs per quarter.',
    challenge: 'Outdated corporate website failed to capture international distributor enquiries.',
    solution: 'Designed a conversion-focused Next.js portal with instant RFQ routing into the sales team CRM.',
    results: [
      { label: 'Quarterly RFQs', value: '420+' },
      { label: 'Cost Per Lead', value: '-44%' },
      { label: 'Page Load', value: '0.7s' },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    role: 'Founder & CEO',
    company: 'FinScale Advisors',
    avatar: '/images/avatar-1.png',
    rating: 5,
    review: 'QUIKBOOM rebuilt our entire acquisition funnel and CRM automation. Our sales team now responds in under a minute and demo bookings more than tripled.',
  },
  {
    id: 't2',
    name: 'Neha Deshmukh',
    role: 'Head of Growth',
    company: 'Aura Botanics',
    avatar: '/images/avatar-2.png',
    rating: 5,
    review: 'Their combination of crisp UI/UX design and performance creative took our D2C conversion rate up by 54% within the first quarter.',
  },
  {
    id: 't3',
    name: 'Dr. Rohan Kulkarni',
    role: 'Managing Director',
    company: 'MediCare Health',
    avatar: '/images/avatar-3.png',
    rating: 5,
    review: 'From architecture to App Store launch, the Flutter app they delivered is rock-solid and cut appointment no-shows nearly in half.',
  },
  {
    id: 't4',
    name: 'Priya Nair',
    role: 'Marketing Director',
    company: 'CloudPulse Tech',
    avatar: '/images/avatar-4.png',
    rating: 5,
    review: 'Transparent reporting, zero fluff, and real SEO momentum. They feel like an embedded growth & engineering partner.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Kabir Sharma',
    role: 'Founder & Growth Strategist',
    bio: '10+ years scaling B2B and D2C brands through performance marketing and MarTech.',
    avatar: '/images/avatar-1.png',
  },
  {
    id: 'tm2',
    name: 'Ananya Verma',
    role: 'Head of UI/UX & Brand',
    bio: 'Design systems specialist crafting high-converting web and mobile experiences.',
    avatar: '/images/avatar-2.png',
  },
  {
    id: 'tm3',
    name: 'Vikram Joshi',
    role: 'VP of Engineering',
    bio: 'Full-stack architect leading Next.js, Flutter, Node.js, and AWS cloud platforms.',
    avatar: '/images/avatar-3.png',
  },
  {
    id: 'tm4',
    name: 'Sneha Patel',
    role: 'Lead Performance & SEO',
    bio: 'Data-driven paid media and technical SEO strategist focused on sustainable ROI.',
    avatar: '/images/avatar-4.png',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ai-and-whatsapp-automation-for-b2b-leads',
    title: 'How Automated WhatsApp & CRM Follow-Ups Triple B2B Lead Conversion',
    category: 'CRM & Automation',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    author: 'Kabir Sharma',
    featuredImage: '/images/portfolio-dashboard.png',
    excerpt: 'Speed-to-lead decides who wins the deal. Learn how instant WhatsApp templates and CRM stage triggers eliminate lead leakage.',
    content: [
      'Most businesses spend heavily on Google Ads and Meta campaigns, only to let incoming enquiries sit untouched for hours. Research consistently shows that contacting a lead within 5 minutes increases qualification rates dramatically.',
      'By connecting your website enquiry forms directly to a structured CRM pipeline and approved Meta WhatsApp Business templates, every prospect receives an immediate, personalized acknowledgement with their assigned executive details.',
      'Combine automated follow-up reminders with clear stage attribution so marketing and sales operate on one unified source of truth.',
    ],
  },
  {
    slug: 'nextjs-seo-core-web-vitals-2026',
    title: 'Why Next.js & Core Web Vitals Are Non-Negotiable for SEO Growth',
    category: 'SEO & Web Tech',
    publishedAt: '2026-11-10',
    readTime: '6 min read',
    author: 'Vikram Joshi',
    featuredImage: '/images/portfolio-saas.png',
    excerpt: 'Page speed directly impacts both Google search rankings and paid ad Quality Scores. Here is how modern App Router architecture wins.',
    content: [
      'Google evaluates real-world user experience through Largest Contentful Paint (LCP), Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). Heavy legacy themes routinely fail these thresholds on mobile networks.',
      'With Next.js App Router, server-rendered HTML, automatic AVIF/WebP image optimization, and semantic structured data (JSON-LD), search engines index pages faster while visitors enjoy instant transitions.',
      'Faster landing pages also lower cost-per-click in Google Ads because higher landing page experience scores directly improve Ad Rank.',
    ],
  },
  {
    slug: 'performance-creative-playbook-instagram-google',
    title: 'The Performance Creative Playbook: Turning Ad Impressions Into Revenue',
    category: 'Digital Marketing',
    publishedAt: '2026-11-02',
    readTime: '4 min read',
    author: 'Sneha Patel',
    featuredImage: '/images/portfolio-ecommerce.png',
    excerpt: 'Algorithms optimize targeting, but creative does the heavy lifting. Discover the 3-second hook framework we use across client campaigns.',
    content: [
      'Modern ad platforms rely heavily on creative signals to find buyers. Instead of micro-targeting narrow audiences, winning brands test distinct creative angles every two weeks.',
      'Start every short-form video or carousel with a sharp problem-agitation hook in the first 3 seconds, follow with tangible proof or product demonstration, and close with a friction-free call to action.',
      'Pair your campaigns with dedicated landing pages tailored to each ad angle so conversion rates stay consistently high.',
    ],
  },
];
