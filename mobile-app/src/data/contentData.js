/**
 * Centralized brand, navigation, and container configuration
 * synchronized 1:1 with the Sciqus Innovation Hub web application (`src/data/contentData.js`)
 * and expanded with full native mobile content for Containers 3–6.
 */

export const BRAND_INFO = {
  name: 'SCIQUS',
  tagline: 'Innovation at Core',
  portalTitle: 'Digital Product Hub',
  assessmentLabel: 'Mobile & Frontend Assessment',
};

export const SIDEBAR_NAV_ITEMS = [
  {
    id: 'container-1',
    label: 'Featured Carousel',
    shortLabel: 'Showcase',
    badge: '01',
    icon: 'image',
  },
  {
    id: 'container-2',
    label: 'Company Overview',
    shortLabel: 'Overview',
    badge: '02',
    icon: 'fileText',
  },
  {
    id: 'container-3',
    label: 'Interactive Slider',
    shortLabel: 'Gallery',
    badge: '03',
    icon: 'sliders',
  },
  {
    id: 'container-4',
    label: 'Core Architecture',
    shortLabel: 'Standards',
    badge: '04',
    icon: 'layers',
  },
  {
    id: 'container-5',
    label: 'Action Controls',
    shortLabel: 'Actions',
    badge: '05',
    icon: 'mousePointer',
  },
  {
    id: 'container-6',
    label: 'Animated Showcase',
    shortLabel: 'Stream',
    badge: '06',
    icon: 'zap',
  },
];

export const CONTAINER_1_SLIDES = [
  {
    id: 'cloud-architecture',
    visualKey: 'cloud',
    alt: 'Isometric enterprise cloud infrastructure and connected cluster nodes',
    category: 'Cloud Platforms',
    title: 'Enterprise Cloud & SaaS Architecture',
    caption:
      'Resilient multi-tenant cloud systems engineered for high availability and seamless enterprise scale.',
  },
  {
    id: 'ai-automation',
    visualKey: 'ai',
    alt: 'Intelligent analytics dashboard with neural data pipelines and charts',
    category: 'Applied AI',
    title: 'Intelligent Analytics & Automation',
    caption:
      'Data-driven workflows and predictive intelligence turning complex operational signals into clarity.',
  },
  {
    id: 'responsive-engineering',
    visualKey: 'responsive',
    alt: 'Desktop browser and mobile smartphone displaying synchronized responsive layouts',
    category: 'Cross-Platform UI',
    title: 'Seamless Desktop & Mobile Experiences',
    caption:
      'Fluid, accessible interfaces crafted to adapt effortlessly from wide monitors to handheld screens.',
  },
  {
    id: 'innovation-studio',
    visualKey: 'studio',
    alt: 'Modular design-to-code engineering pipeline with verification badges',
    category: 'Product Studio',
    title: 'Rapid Design-to-Production Delivery',
    caption:
      'Clean component architecture, automated quality checks, and continuous product iteration.',
  },
];

export const CONTAINER_2_OVERVIEW = {
  eyebrow: 'About Sciqus Infotech',
  heading: 'Innovation at Core, Engineered for Scale',
  summary:
    'Sciqus Infotech builds modern digital products, enterprise SaaS platforms, and intuitive user experiences that bridge engineering rigor with human-centered design.',
  details:
    'Our frontend and product teams focus on maintainable architecture, responsive accessibility across every screen size, and dependable performance from prototype to production.',
  highlights: [
    {
      title: 'Human-Centered UI/UX',
      description:
        'Clean hierarchy, clear visual affordances, and frictionless navigation.',
      icon: 'sparkles',
    },
    {
      title: 'Responsive by Default',
      description:
        'Fluid CSS Grid layouts tailored for desktop workstations and mobile devices.',
      icon: 'layers',
    },
    {
      title: 'Maintainable Engineering',
      description:
        'Modular React components backed by clean state and predictable styling.',
      icon: 'checkCircle',
    },
  ],
  metrics: [
    { label: 'Focus', value: 'Web & Mobile' },
    { label: 'Architecture', value: 'Modular UI' },
    { label: 'Standard', value: 'WCAG Ready' },
  ],
};

export const CONTAINER_3_GALLERY = [
  {
    id: 'ams-suite',
    visualKey: 'galleryCloud',
    tag: 'Enterprise SaaS',
    metric: '99.95% Uptime',
    title: 'Multi-Tenant SaaS Control Plane',
    caption:
      'Role-based workspaces, audit logging, and real-time tenant provisioning engineered for high-compliance B2B teams.',
  },
  {
    id: 'ai-copilot',
    visualKey: 'galleryAi',
    tag: 'Applied Intelligence',
    metric: '3.4x Faster Triage',
    title: 'Predictive Operations & Anomaly Stream',
    caption:
      'Automated signal correlation and smart workflow routing that surfaces actionable insights before bottlenecks occur.',
  },
  {
    id: 'mobile-field',
    visualKey: 'galleryMobile',
    tag: 'Native Mobile',
    metric: '60 FPS Native',
    title: 'Cross-Platform Field & Executive App',
    caption:
      'Touch-first Android and iOS workflows sharing the exact Sciqus design language and domain models from the web hub.',
  },
  {
    id: 'ci-delivery',
    visualKey: 'galleryStudio',
    tag: 'DevSecOps',
    metric: 'Zero-Downtime',
    title: 'Automated Quality & Release Pipeline',
    caption:
      'Component verification, contract testing, and canary rollouts ensuring reliable releases across web and mobile.',
  },
];

export const CONTAINER_4_STANDARDS = {
  eyebrow: 'Sciqus Architecture Blueprint',
  heading: 'Five Core Engineering Principles',
  description:
    'Every Sciqus web portal and native mobile application adheres to a shared set of production standards for reliability, accessibility, and speed.',
  principles: [
    {
      number: '01',
      title: 'Design-System Parity',
      description:
        'Unified plum palette, spacing scale, and typography tokens shared 1:1 across React web and React Native mobile.',
    },
    {
      number: '02',
      title: 'Accessible Touch Ergonomics',
      description:
        'Minimum 44×44pt interactive hit targets, clear contrast ratios, and screen-reader labels across every control.',
    },
    {
      number: '03',
      title: 'Modular Component Boundaries',
      description:
        'Self-contained container modules driven by centralized data schemas for rapid iteration without regressions.',
    },
    {
      number: '04',
      title: 'Predictable Motion & Responsiveness',
      description:
        'Native driver animations and zero horizontal overflow across 360px–430px viewports and tablet screens.',
    },
    {
      number: '05',
      title: 'Observability & Production Rigor',
      description:
        'Clean state transitions, deterministic layouts, and automated verification from prototype to production release.',
    },
  ],
};

export const CONTAINER_5_ACTIONS = {
  headline: 'Launch a Digital Initiative with Sciqus',
  subtext:
    'Explore our specialized engineering practices or connect directly with our product architecture team.',
  primaryButtonLabel: 'Explore Services',
  secondaryButtonLabel: 'Contact Us',
  services: [
    {
      id: 'saas-platforms',
      title: 'Enterprise SaaS Engineering',
      badge: 'Core',
      summary:
        'End-to-end multi-tenant web platforms, API gateways, and resilient cloud-native microservices.',
    },
    {
      id: 'mobile-engineering',
      title: 'Cross-Platform Mobile Apps',
      badge: 'iOS & Android',
      summary:
        'Native-feel React Native & Expo experiences with shared design systems and offline-ready sync.',
    },
    {
      id: 'applied-ai-ux',
      title: 'Applied AI & Intelligent Workflows',
      badge: 'AI / ML',
      summary:
        'Predictive analytics pipelines, automated document triage, and human-in-the-loop decision dashboards.',
    },
    {
      id: 'design-systems',
      title: 'UI/UX Modernization & Accessibility',
      badge: 'WCAG AA',
      summary:
        'Design token architecture, interactive prototyping, and WCAG-ready component libraries.',
    },
  ],
  contactInfo: {
    email: 'hello@sciqus.com',
    office: 'Pune, Maharashtra • India',
    responseTime: 'Typically responds within 1 business day',
    topics: [
      'Product Architecture Review',
      'Mobile App Development',
      'SaaS Modernization',
      'UI/UX Design Partnership',
    ],
  },
};

export const CONTAINER_6_STREAM = {
  categories: [
    { id: 'all', label: 'All' },
    { id: 'cloud', label: 'Cloud & SaaS' },
    { id: 'ai', label: 'Applied AI' },
    { id: 'mobile', label: 'Mobile & UX' },
  ],
  items: [
    {
      id: 'stream-cloud-mesh',
      category: 'cloud',
      categoryLabel: 'Cloud & SaaS',
      badge: 'LIVE TELEMETRY',
      title: 'Sciqus CloudMesh Orchestrator',
      metric: '42ms Avg Edge Latency',
      summary:
        'Automated cluster scaling, tenant isolation, and policy-driven deployment guardrails across multi-region cloud environments.',
      highlights: ['Zero-trust IAM', 'Auto-failover routing', 'SOC2 audit trails'],
    },
    {
      id: 'stream-pulse-ai',
      category: 'ai',
      categoryLabel: 'Applied AI',
      badge: 'SMART PIPELINE',
      title: 'PulseAI Signal Intelligence',
      metric: '94.8% Forecast Precision',
      summary:
        'Transforms raw operational telemetry into real-time anomaly alerts and guided next-best actions for engineering leads.',
      highlights: ['Streaming inference', 'Explainable scores', 'Slack & mobile alerts'],
    },
    {
      id: 'stream-mobile-kit',
      category: 'mobile',
      categoryLabel: 'Mobile & UX',
      badge: 'DESIGN SYSTEM',
      title: 'Sciqus Unified Mobile UI Kit',
      metric: '100% Token Parity',
      summary:
        'Synchronized plum-palette components bridging desktop React portals with fluid 60 FPS Android and iOS interactions.',
      highlights: ['44pt touch ergonomics', 'SafeArea adaptive', 'Native animations'],
    },
    {
      id: 'stream-studio-flow',
      category: 'cloud',
      categoryLabel: 'Cloud & SaaS',
      badge: 'DELIVERY ENGINE',
      title: 'StudioFlow Release Automation',
      metric: '4x Release Cadence',
      summary:
        'Continuous design-to-code validation with automated visual checks, schema guards, and staged production rollouts.',
      highlights: ['Preview environments', 'Schema contracts', 'Instant rollbacks'],
    },
    {
      id: 'stream-doc-intel',
      category: 'ai',
      categoryLabel: 'Applied AI',
      badge: 'WORKFLOW AI',
      title: 'DocuSense Enterprise Extraction',
      metric: '82% Less Manual Review',
      summary:
        'High-accuracy structured parsing and human-in-the-loop verification for complex enterprise onboarding documents.',
      highlights: ['Confidence scoring', 'Audit-ready diffs', 'API webhooks'],
    },
  ],
};

export const CONTAINER_SHELLS = [
  {
    id: 'container-1',
    number: '01',
    title: 'Featured Visual Showcase',
    specType: 'Image / Carousel',
  },
  {
    id: 'container-2',
    number: '02',
    title: 'Innovation Overview',
    specType: 'Text Block & Info',
  },
  {
    id: 'container-3',
    number: '03',
    title: 'Solution Gallery Slider',
    specType: 'Arrow-Navigated Slider',
  },
  {
    id: 'container-4',
    number: '04',
    title: 'Engineering Standards',
    specType: 'Static Text & Image',
  },
  {
    id: 'container-5',
    number: '05',
    title: 'Interactive Action Center',
    specType: 'Button A & Button B',
  },
  {
    id: 'container-6',
    number: '06',
    title: 'Dynamic Product Stream',
    specType: 'Animated Interactive Content',
  },
];
