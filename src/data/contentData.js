import slideAiImg from '../assets/carousel/slide-ai.svg'
import slideCloudImg from '../assets/carousel/slide-cloud.svg'
import slideResponsiveImg from '../assets/carousel/slide-responsive.svg'
import slideStudioImg from '../assets/carousel/slide-studio.svg'

/**
 * Centralized brand, navigation, and container configuration
 * for the Sciqus Frontend Assessment.
 */

export const BRAND_INFO = {
  name: 'SCIQUS',
  tagline: 'Innovation at Core',
  portalTitle: 'Digital Product Hub',
  assessmentLabel: 'Frontend Assessment',
}

export const SIDEBAR_NAV_ITEMS = [
  {
    id: 'container-1',
    label: 'Featured Carousel',
    badge: '01',
    icon: 'image',
  },
  {
    id: 'container-2',
    label: 'Company Overview',
    badge: '02',
    icon: 'fileText',
  },
  {
    id: 'container-3',
    label: 'Solution Gallery',
    badge: '03',
    icon: 'sliders',
  },
  {
    id: 'container-4',
    label: 'Engineering Standards',
    badge: '04',
    icon: 'layers',
  },
  {
    id: 'container-5',
    label: 'Action Center',
    badge: '05',
    icon: 'mousePointer',
  },
  {
    id: 'container-6',
    label: 'Product Stream',
    badge: '06',
    icon: 'zap',
  },
]

export const CONTAINER_1_SLIDES = [
  {
    id: 'cloud-architecture',
    image: slideCloudImg,
    alt: 'Isometric enterprise cloud infrastructure and connected cluster nodes',
    category: 'Cloud Platforms',
    title: 'Enterprise Cloud & SaaS Architecture',
    caption:
      'Resilient multi-tenant cloud systems engineered for high availability and seamless enterprise scale.',
  },
  {
    id: 'ai-automation',
    image: slideAiImg,
    alt: 'Intelligent analytics dashboard with neural data pipelines and charts',
    category: 'Applied AI',
    title: 'Intelligent Analytics & Automation',
    caption:
      'Data-driven workflows and predictive intelligence turning complex operational signals into clarity.',
  },
  {
    id: 'responsive-engineering',
    image: slideResponsiveImg,
    alt: 'Desktop browser and mobile smartphone displaying synchronized responsive layouts',
    category: 'Cross-Platform UI',
    title: 'Seamless Desktop & Mobile Experiences',
    caption:
      'Fluid, accessible interfaces crafted to adapt effortlessly from wide monitors to handheld screens.',
  },
  {
    id: 'innovation-studio',
    image: slideStudioImg,
    alt: 'Modular design-to-code engineering pipeline with verification badges',
    category: 'Product Studio',
    title: 'Rapid Design-to-Production Delivery',
    caption:
      'Clean component architecture, automated quality checks, and continuous product iteration.',
  },
]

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
      description: 'Clean hierarchy, clear visual affordances, and frictionless navigation.',
      icon: 'sparkles',
    },
    {
      title: 'Responsive by Default',
      description: 'Fluid CSS Grid layouts tailored for desktop workstations and mobile devices.',
      icon: 'layers',
    },
    {
      title: 'Maintainable Engineering',
      description: 'Modular React components backed by clean state and predictable styling.',
      icon: 'checkCircle',
    },
  ],
  metrics: [
    { label: 'Focus', value: 'Web & Mobile' },
    { label: 'Architecture', value: 'Modular UI' },
    { label: 'Standard', value: 'WCAG Ready' },
  ],
}

export const CONTAINER_SHELLS = [
  {
    id: 'container-1',
    number: '01',
    title: 'Featured Visual Showcase',
    specType: 'Image / Carousel',
    stageNote: 'Stage 3: Auto & manual image carousel with indicators and captions.',
    gridClass: 'md:col-span-2 lg:col-span-8',
    minHeightClass: 'min-h-[260px] sm:min-h-[320px]',
  },
  {
    id: 'container-2',
    number: '02',
    title: 'Innovation Overview',
    specType: 'Text Block & Info',
    stageNote: 'Stage 3: Editorial text block with key engineering highlights.',
    gridClass: 'md:col-span-2 lg:col-span-4',
    minHeightClass: 'min-h-[260px] sm:min-h-[320px]',
  },
  {
    id: 'container-3',
    number: '03',
    title: 'Solution Gallery Slider',
    specType: 'Arrow-Navigated Slider',
    stageNote: 'Stage 4: Image slider with Previous/Next arrow controls & counter.',
    gridClass: 'md:col-span-1 lg:col-span-7',
    minHeightClass: 'min-h-[260px] sm:min-h-[300px]',
  },
  {
    id: 'container-4',
    number: '04',
    title: 'Engineering Standards',
    specType: 'Static Text & Image',
    stageNote: 'Stage 4: Static visual and structured content combination.',
    gridClass: 'md:col-span-1 lg:col-span-5',
    minHeightClass: 'min-h-[260px] sm:min-h-[300px]',
  },
  {
    id: 'container-5',
    number: '05',
    title: 'Interactive Action Center',
    specType: 'Button A & Button B',
    stageNote: 'Stage 5: Dual interactive action buttons with live state feedback.',
    gridClass: 'md:col-span-1 lg:col-span-4',
    minHeightClass: 'min-h-[240px] sm:min-h-[280px]',
  },
  {
    id: 'container-6',
    number: '06',
    title: 'Dynamic Product Stream',
    specType: 'Animated Interactive Content',
    stageNote: 'Stage 5: Interactive slider & animated transition showcase.',
    gridClass: 'md:col-span-1 lg:col-span-8',
    minHeightClass: 'min-h-[240px] sm:min-h-[280px]',
  },
]
