export const block1Data = {
  eyebrow: 'Premium Properties',
  title: 'Find a home that fits the way you live',
  description:
    'Browse verified listings, compare neighborhoods, and book a visit in minutes, with expert guidance at every step.',
  primaryCta: { label: 'Explore Properties', href: '/properties' },
  secondaryCta: { label: 'Talk to an Expert', href: '/contact-us?type=schedule' },
  tags: ['Verified Listings', 'Zero Brokerage', 'Legal Support'],
  stats: [
    { value: '1,200+', label: 'Properties' },
    { value: '8,500+', label: 'Happy clients' },
    { value: '15 yrs', label: 'Experience' },
  ],
  form: {
    endpoint: '/api/servicepagelead',
    title: 'Get a free consultation',
    description: 'Leave your details and an expert will reach out within one business day.',
    emailLabel: 'Work email',
    emailPlaceholder: 'you@company.com',
    jobTitleLabel: 'Job title',
    jobTitlePlaceholder: 'e.g. Marketing Manager',
    submitLabel: 'Request a call',
    successTitle: 'Thank you!',
    successMessage: 'We received your request and will be in touch shortly.',
    privacy: 'We respect your privacy and never share your details.',
  },
  image: {
    src: '/verticals/testimony.png',
    alt: 'Modern home exterior at sunset',
  },
};
export const block2Data = {
  id: 'insights',
  eyebrow: 'Insights',
  heading: 'Make better business decisions with Paidin.',
  lead: 'Understand your revenue patterns, spot slow-paying clients early, and plan ahead with confidence.',
  points: [
    'Real-time revenue and aging reports',
    'Client payment behavior scoring',
    'Exportable reports for your accountant',
  ],
  tags: ['Reports', 'Forecasting', 'Analytics'],
  cta: { label: 'Learn more', href: '/' },
  image: {
    src: '/verticals/business.png',
    alt: 'Business insights dashboard',
    width: 1000,
    height: 805,
  },
};
export const block3Data = {
  id: 'showcase',
  testimonials: [
    {
      id: 0,
      name: 'Sarah Chen',
      designation: 'Finance Lead',
      parts: [
        { text: 'Paidin', highlight: true },
        {
          text: ' has completely changed how we collect payments. Reminders go out on their own and ',
        },
        { text: 'nothing slips through the cracks', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 1,
      name: 'Alex Rodriguez',
      designation: 'Agency Owner',
      parts: [
        { text: 'The ' },
        { text: 'dashboard', highlight: true },
        { text: ' is clear and consistent. I can see paid, pending and overdue invoices in ' },
        { text: 'seconds', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 2,
      name: 'David Kim',
      designation: 'Operations Manager',
      parts: [
        { text: 'After adopting ' },
        { text: 'Paidin', highlight: true },
        { text: ', our payouts arrived 35% faster and the ' },
        { text: 'reporting saves hours', highlight: true },
        { text: ' every month.' },
      ],
    },
  ],
  dashboard: {
    title: 'Intuitive dashboard experience',
    brand: 'Paidin',
    text: 'Simplify your billing workflow with a clean dashboard that gives you actionable insights out of the box.',
  },
  ecosystem: {
    title: 'Seamless integration ecosystem',
    brand: 'Paidin',
    text: 'Connect your favorite tools through a smart, API-ready architecture and remove data silos in seconds.',
    integrations: [
      {
        icon: 'stripe',
        name: 'Stripe',
        desc: 'Accept cards and bank transfers with instant reconciliation',
      },
      {
        icon: 'zapier',
        name: 'Zapier',
        desc: 'Automate workflows across thousands of connected apps',
      },
      { icon: 'figma', name: 'Figma', desc: 'Import brand assets to style your invoice templates' },
      { icon: 'vercel', name: 'Vercel', desc: 'Deploy your payment pages globally in one click' },
    ],
  },
  stats: [
    { value: '1,200+', label: 'Stars on GitHub' },
    { value: '22M', label: 'Active users' },
    { value: '500+', label: 'Powered apps' },
  ],
  quote: {
    text: 'Using Paidin has been like unlocking a new level of productivity. It is the perfect mix of simplicity and flexibility for our billing.',
    author: 'Saurabh, CEO',
    company: 'Northwind',
  },
};
export const block4Data = {
  id: 'features',
  eyebrow: 'Features',
  heading: 'Amazing features, built for getting paid.',
  lead: 'Everything you need to invoice, collect, and understand your cash flow in one place.',
  features: [
    {
      icon: 'invoice',
      heading: 'Smart invoicing',
      paragraph: 'Create and send branded invoices in seconds with reusable templates.',
      cta: { label: 'Learn more', href: '/' },
    },
    {
      icon: 'reminder',
      heading: 'Auto reminders',
      paragraph: 'Polite follow-ups go out automatically before and after the due date.',
      cta: { label: 'Learn more', href: '/' },
    },
    {
      icon: 'chart',
      heading: 'Cash flow insights',
      paragraph: 'See what is paid, pending, and overdue on one clear dashboard.',
      cta: { label: 'Learn more', href: '/' },
    },
    {
      icon: 'shield',
      heading: 'Secure payments',
      paragraph: 'Bank-grade encryption and fraud checks on every transaction.',
      cta: { label: 'Learn more', href: '/' },
    },
    {
      icon: 'refresh',
      heading: 'Recurring billing',
      paragraph: 'Set it once and let retainers and subscriptions bill themselves.',
      cta: { label: 'Learn more', href: '/' },
    },
    {
      icon: 'users',
      heading: 'Team access',
      paragraph: 'Invite teammates and control who can view, edit, or approve.',
      cta: { label: 'Learn more', href: '/' },
    },
  ],
};
export const block5Data = {
  id: 'payments',
  eyebrow: 'Payments',
  heading: 'Now it’s time to change how you get paid.',
  lead: 'Accept cards, bank transfers, and wallets from one payment link, with money in your account faster.',
  points: ['One-click payment links', 'Multi-currency support', 'Instant payout tracking'],
  cta: { label: 'Learn more', href: '/' },
  image: {
    src: '/verticals/payment.png',
    alt: 'Payment methods',
    width: 600,
    height: 500,
  },
};
export const block6Data = {
  id: 'product',
  heading: 'More than 100k+ people trust our product.',
  lead: 'From freelancers to growing agencies, teams use Paidin to get paid faster and spend less time chasing invoices.',
  stats: [
    { value: '100k+', label: 'Users worldwide' },
    { value: '4.9', label: 'Average rating' },
    { value: '35%', label: 'Faster payouts' },
  ],
  testimonial: {
    quote:
      'Paidin cut our late payments in half within two months. We finally know where every invoice stands.',
    name: 'Anna Franklin',
    role: 'Owner, Lavis Studio',
    avatar: { src: '/verticals/user.png', alt: 'Anna Franklin', width: 72, height: 72 },
  },
};
export const block7Data = {
  id: 'highlights',
  eyebrow: '',
  heading: 'A collection of components built with shadcn & Tailwind',
  description: 'Join us to build flawless web solutions.',
  tabs: [
    {
      value: 'tab-1',
      icon: 'bolt',
      label: 'Boost Revenue',
      content: {
        badge: 'Modern Tactics',
        title: 'Make your site a true standout.',
        description:
          'Discover new web trends that help you craft sleek, highly functional sites that drive traffic and convert leads into customers.',
        cta: { label: 'See Plans', href: '/' },
        image: {
          src: '/verticals/payment.png',
          alt: 'Boost revenue illustration',
          width: 600,
          height: 500,
        },
      },
    },
    {
      value: 'tab-2',
      icon: 'pointer',
      label: 'Higher Engagement',
      content: {
        badge: 'Expert Features',
        title: 'Boost your site with top-tier design.',
        description:
          'Use stellar design to easily engage users and strengthen their loyalty. Create a seamless experience that keeps them coming back for more.',
        cta: { label: 'See Tools', href: '/' },
        image: {
          src: '/verticals/business.png',
          alt: 'Higher engagement illustration',
          width: 1000,
          height: 805,
        },
      },
    },
    {
      value: 'tab-3',
      icon: 'layout',
      label: 'Stunning Layouts',
      content: {
        badge: 'Elite Solutions',
        title: 'Build an advanced web experience.',
        description:
          'Lift your brand with modern tech that grabs attention and drives action. Create a digital experience that stands out from the crowd.',
        cta: { label: 'See Options', href: '/' },
        image: {
          src: '/verticals/banner.png',
          alt: 'Stunning layouts illustration',
          width: 1000,
          height: 600,
        },
      },
    },
  ],
};
export const block8Data = {
  id: 'integrations',
  badge: 'Integrations',
  heading: 'Integrate with your favorite tools',
  lead: 'Connect seamlessly with popular platforms and services to enhance your workflow.',
  cta: { label: 'Get Started', href: '#' },
  grid: { rows: 5, cols: 5 },
  tiles: [
    { row: 0, col: 2, logo: { src: '/integrations/stripe.svg', alt: 'Stripe' } },
    { row: 1, col: 0, logo: { src: '/integrations/slack.svg', alt: 'Slack' } },
    { row: 1, col: 3, logo: { src: '/integrations/figma.svg', alt: 'Figma' } },
    { row: 2, col: 1, logo: { src: '/integrations/zapier.svg', alt: 'Zapier' } },
    {
      row: 2,
      col: 4,
      logo: { src: '/integrations/notion.svg', alt: 'Notion', invertInDark: true },
    },
    {
      row: 3,
      col: 2,
      logo: { src: '/integrations/github.svg', alt: 'GitHub', invertInDark: true },
    },
    {
      row: 4,
      col: 0,
      logo: { src: '/integrations/vercel.svg', alt: 'Vercel', invertInDark: true },
    },
    { row: 4, col: 3, logo: { src: '/integrations/google.svg', alt: 'Google' } },
  ],
};
export const block9Data = {
  id: 'seamless-integration',
  eyebrow: '',
  heading: 'Seamless Integration',
  lead: 'Integrate with over 100+ tools and platforms to streamline your workflow and boost productivity.',
  grid: { rows: 5, cols: 5 },
  tiles: [
    { row: 0, col: 1, logo: { src: '/integrations/stripe.svg', alt: 'Stripe' } },
    { row: 0, col: 3, logo: { src: '/integrations/slack.svg', alt: 'Slack' } },
    { row: 1, col: 2, logo: { src: '/integrations/figma.svg', alt: 'Figma' } },
    { row: 2, col: 0, logo: { src: '/integrations/zapier.svg', alt: 'Zapier' } },
    {
      row: 2,
      col: 3,
      logo: { src: '/integrations/notion.svg', alt: 'Notion', invertInDark: true },
    },
    {
      row: 3,
      col: 1,
      logo: { src: '/integrations/github.svg', alt: 'GitHub', invertInDark: true },
    },
    {
      row: 3,
      col: 4,
      logo: { src: '/integrations/vercel.svg', alt: 'Vercel', invertInDark: true },
    },
    { row: 4, col: 2, logo: { src: '/integrations/google.svg', alt: 'Google' } },
  ],
};
export const block10Data = {
  id: 'impact',
  eyebrow: '',
  heading: '',
  lead: '',
  srHeading: 'Key impact metrics', // used as a hidden heading when heading is empty
  speed: 1,
  interactive: true,
  defaultActiveIndex: -1,
  items: [
    {
      id: 'progress',
      value: '96',
      suffix: '%',
      description:
        'Returning members report measurable progress toward their longevity goals through physician-guided preventive care.',
      palette: 'rose',
    },
    {
      id: 'findings',
      value: '1 in 6',
      description:
        'Members uncover early, actionable findings across cardiovascular, metabolic, and neurological screenings.',
      palette: 'azure',
    },
    {
      id: 'imaging',
      value: '2 of 3',
      description:
        'Participants who completed advanced cardiac and brain imaging revealed early vascular markers missed by blood work.',
      palette: 'moss',
    },
  ],
};
export const block11Data = {
  id: 'impact-numbers',
  eyebrow: 'Impact',
  heading: 'Numbers that matter',
  lead: 'A quick look at the impact and adoption of our UI components',
  stats: [
    { icon: 'next', value: '70%', label: 'Faster UI development' },
    { icon: 'devices', value: '5x', label: 'Increase in productivity' },
    { icon: 'trending', value: '300%', label: 'Growth in last 6 months' },
    { icon: 'users', value: '120K+', label: 'Daily active users' },
  ],
  highlight: {
    icon: 'handshake',
    value: '98%',
    label: 'Customer satisfaction',
    image: {
      src: '/verticals/business.png',
      alt: 'Customer satisfaction illustration',
      width: 350,
      height: 150,
    },
  },
};
export const block12Data = {
  id: 'about-apps',
  eyebrow: '',
  heading: 'About our apps',
  lead: 'A visual collection of our most recent works - each piece crafted with intention, emotion, and style.',
  image: {
    src: '/verticals/business.png', // local file; see note below about the Unsplash URL
    alt: 'App preview workspace',
    width: 830,
    height: 844,
  },
  panel: {
    title: 'Our latest features',
    text: 'Ship beautiful frontends without the overhead — customizable, scalable, and developer-friendly UI components.',
    features: [
      {
        icon: 'bolt',
        title: 'Lightning-Fast Performance',
        description: 'Built with speed — minimal load times and optimized out of the box.',
      },
      {
        icon: 'palette',
        title: 'Beautifully Designed Components',
        description: 'Modern, pixel-perfect UI components ready for any project.',
      },
      {
        icon: 'puzzle',
        title: 'Plug-and-Play Integration',
        description: 'Simple setup with support for React, Next.js, and Tailwind CSS.',
      },
    ],
  },
};
export const block13Data = {
  id: 'cta-banner',
  eyebrow: '',
  heading: 'Empower Your Sales & Marketing with a Next-Gen AI Workforce',
  lead: 'Leverage AI Agents for real-time calling and unified multi-channel engagement, optimizing customer interactions at scale.',
  cta: { label: 'Get Started', href: '#' },
  background: {
    src: '/verticals/banner.png',
    alt: '',
  },
};
export const block14Data = {
  id: 'product-showcase',
  eyebrow: '',
  lead: 'PrebuiltUI helps you build faster by transforming your design vision into fully functional, production-ready UI components.',
  primaryImage: {
    src: '/verticals/business.png',
    alt: 'Features showcase',
    width: 1000,
    height: 805,
  },
  secondaryImage: {
    src: '/verticals/payment.png',
    alt: 'Feature detail showcase',
    width: 600,
    height: 500,
  },
  title: 'Better design with highest revenue and profits',
  text: 'PrebuiltUI empowers you to build beautifully and scale effortlessly.',
  cta: { label: 'Learn more about the product', href: 'https://prebuiltui.com' },
};
export const block15Data = {
  id: 'faq',
  eyebrow: 'FAQ',
  heading: 'Frequently asked questions about us',
  defaultOpenIndex: 0,
  contact: {
    text: 'Still have questions? Let’s talk.',
    cta: { label: 'Schedule a Call', href: '/contact' },
  },
  faqs: [
    {
      question: 'What services do you offer?',
      answer:
        'We provide end-to-end solutions including UI design, component development, design systems and front-end implementation. Everything is structured to be reusable.',
    },
    {
      question: 'Can I customize the components and layouts?',
      answer:
        'Yes, every section is built to be easy to adapt, so you can adjust layouts, content, spacing and styling to match your project.',
    },
    {
      question: 'Does this work with modern front-end frameworks?',
      answer:
        'Yes, the patterns are designed to fit smoothly into modern front-end workflows and can be adapted for component-based frameworks.',
    },
    {
      question: 'Is this suitable for production-ready projects?',
      answer:
        'Yes, the structure focuses on clean implementation and reusable sections that are practical for real product builds.',
    },
  ],
};
export const block16Data = {
  id: 'ecosystem',
  eyebrow: '',
  heading: 'The Lyra ecosystem brings together our models.',
  paragraphs: [
    'Gemini is evolving to be more than just the models. It supports an entire ecosystem — from products innovate.',
    'It supports an entire ecosystem — from products to the APIs and platforms helping developers and businesses innovate',
  ],
  features: [
    {
      icon: 'bolt',
      title: 'Faaast',
      text: 'It supports an entire helping developers and innovate.',
    },
    {
      icon: 'cup',
      title: 'Powerful',
      text: 'It supports an entire helping developers and businesses.',
    },
  ],
  image: {
    src: '/verticals/banner.webp',
    darkSrc: '', // optional: a separate dark-mode image
    alt: 'Ecosystem illustration',
    width: 1206,
    height: 612,
  },
};
export const block17Data = {
  id: 'selected-work',
  eyebrow: 'Featured projects',
  heading: 'Selected work',
  description: 'A few recent projects where design and engineering worked as one team.',
  countLabel: 'Selected work',
  outcomeLabel: 'The difference',
  actionLabel: 'Explore case study',
  showServices: true,
  showOutcome: true,
  showProjectCount: true,
  projects: [
    {
      id: 'paidin',
      name: 'Paidin',
      category: 'Fintech',
      year: '2026',
      summary: 'A billing platform that helps freelancers and agencies get paid faster.',
      services: ['Product design', 'Design system', 'Front-end'],
      outcome: 'Payouts arrived 35% faster within the first quarter.',
      image: { src: '/verticals/payment.png', alt: 'Paidin payments dashboard' },
      href: '/work/paidin',
    },
    {
      id: 'insights',
      name: 'Insights',
      category: 'Analytics',
      year: '2025',
      summary: 'Revenue and cash-flow reporting built for small finance teams.',
      services: ['Research', 'Dashboard UI', 'Data visualization'],
      outcome: 'Monthly reporting time dropped from hours to minutes.',
      image: { src: '/verticals/business.png', alt: 'Insights dashboard' },
      href: '/work/insights',
    },
    {
      id: 'northwind',
      name: 'Northwind',
      category: 'Marketing site',
      year: '2025',
      summary: 'A fast, accessible marketing site with a reusable component library.',
      services: ['Brand', 'Web design', 'Next.js'],
      outcome: 'Page load time improved by 60%.',
      image: { src: '/verticals/banner.png', alt: 'Northwind website' },
      href: '/work/northwind',
    },
  ],
};
export const dummyBlocks = [
  { key: 'block_1', data: block1Data },
  { key: 'block_2', data: block2Data },
  { key: 'block_3', data: block3Data },
  { key: 'block_4', data: block4Data },
  { key: 'block_5', data: block5Data },
  { key: 'block_6', data: block6Data },
  { key: 'block_7', data: block7Data },
  { key: 'block_8', data: block8Data },
  { key: 'block_9', data: block9Data },
  { key: 'block_10', data: block10Data },
  { key: 'block_11', data: block11Data },
  { key: 'block_12', data: block12Data },
  { key: 'block_13', data: block13Data },
  { key: 'block_14', data: block14Data },
  { key: 'block_15', data: block15Data },
  { key: 'block_16', data: block16Data },
  { key: 'block_17', data: block17Data },
];
