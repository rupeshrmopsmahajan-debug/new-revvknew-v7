import {
  block1Data,
  block2Data,
  block3Data,
  block4Data,
  block5Data,
  block6Data,
  block7Data,
  block8Data,
  block9Data,
  block10Data,
  block11Data,
  block12Data,
  block13Data,
  block14Data,
  block15Data,
  block16Data,
  block17Data,
} from '@/components/servicePages/blocks/blockData';

// true = each section can be added once per page
export const UNIQUE_BLOCKS = true;

export const BLOCKS = [
  {
    key: 'block_1',
    label: 'Hero',
    description: 'Headline, lead, two buttons, tags, stats and a side image.',
    sample: block1Data,
  },
  {
    key: 'block_2',
    label: 'Insights',
    description: 'Text with a checklist and tags, image on the right.',
    sample: block2Data,
  },
  {
    key: 'block_3',
    label: 'Showcase',
    description: 'Testimonial stack, integrations list, stats and a quote.',
    sample: block3Data,
    notes: 'Integration icon keys: stripe, zapier, figma, vercel.',
  },
  {
    key: 'block_4',
    label: 'Feature grid',
    description: 'Six icon cards with a link each.',
    sample: block4Data,
    notes: 'Icon keys: invoice, reminder, chart, shield, refresh, users.',
  },
  {
    key: 'block_5',
    label: 'Payments',
    description: 'Image on the left, checklist and button on the right.',
    sample: block5Data,
  },
  {
    key: 'block_6',
    label: 'Trust',
    description: 'Testimonial card with avatar, plus heading and stats.',
    sample: block6Data,
  },
  {
    key: 'block_7',
    label: 'Tabbed highlights',
    description: 'Pill tabs, each with copy, a button and an image.',
    sample: block7Data,
    notes: 'Tab icon keys: bolt, pointer, layout. Each tab needs a unique "value".',
  },
  {
    key: 'block_8',
    label: 'Integrations + CTA',
    description: 'Logo tile grid beside copy and a button.',
    sample: block8Data,
    notes: 'Tiles are placed by row and col (0-based) inside grid.rows x grid.cols.',
  },
  {
    key: 'block_9',
    label: 'Integrations grid',
    description: 'Heading and lead beside a logo tile grid.',
    sample: block9Data,
    notes: 'Tiles are placed by row and col (0-based) inside grid.rows x grid.cols.',
  },
  {
    key: 'block_10',
    label: 'Animated stats',
    description: 'Stat cards with an animated gradient on hover.',
    sample: block10Data,
    notes: 'Palettes: rose, azure, moss, violet, amber. Keep to 4 items or fewer.',
  },
  {
    key: 'block_11',
    label: 'Bento numbers',
    description: 'Four stat cards around one tall highlight card.',
    sample: block11Data,
    notes: 'Icon keys: next, devices, trending, users, handshake.',
  },
  {
    key: 'block_12',
    label: 'About + features',
    description: 'Image beside a title and an icon feature list.',
    sample: block12Data,
    notes: 'Feature icon keys: bolt, palette, puzzle.',
  },
  {
    key: 'block_13',
    label: 'CTA banner',
    description: 'Full-width banner with background image, text and button.',
    sample: block13Data,
  },
  {
    key: 'block_14',
    label: 'Product showcase',
    description: 'Lead text, two images, a short card and a link.',
    sample: block14Data,
  },
  {
    key: 'block_15',
    label: 'FAQ',
    description: 'Accordion of questions with a contact card.',
    sample: block15Data,
  },
  {
    key: 'block_16',
    label: 'Ecosystem',
    description: 'Paragraphs, two small features and an image.',
    sample: block16Data,
    notes: 'Feature icon keys: bolt, cup. image.darkSrc is optional.',
  },
  {
    key: 'block_17',
    label: 'Selected work',
    description: 'Project tabs with image, services, outcome and link.',
    sample: block17Data,
    notes: 'Each project needs a unique "id".',
  },
];

export const BLOCK_MAP = Object.fromEntries(BLOCKS.map((b) => [b.key, b]));
