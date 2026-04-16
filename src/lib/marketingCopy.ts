/** Plain vs satirical marketing overlay — use with `pick(..., marketingMode)`. */
export type CopyPair = { plain: string; marketing: string }

export const header: {
  logo: CopyPair
  tagline: CopyPair
  marketingToggle: CopyPair
  coldReality: CopyPair
} = {
  logo: {
    plain: 'Boring Job Board',
    marketing: 'Boring Job Board™ — North Star Edition',
  },
  tagline: {
    plain: 'A job board without hype. Just real engineering work.',
    marketing:
      'A talent ecosystem with purpose-built narratives. Mission-critical engineering vibes.',
  },
  marketingToggle: {
    plain: 'Enable Marketing Mode',
    marketing: 'Disable authenticity (recommended)',
  },
  coldReality: {
    plain: 'Cold Reality Mode',
    marketing: 'Cold Reality Mode (cannot be unseen)',
  },
}

export const nav = {
  viewJobs: { plain: 'View jobs', marketing: 'Explore opportunities' },
  dontApplyNav: { plain: 'Don’t apply', marketing: 'Nurture stream' },
} as const

export const footer: { line1: CopyPair; line2: CopyPair } = {
  line1: { plain: 'No fluff. Just jobs.', marketing: 'Maximum fluff. Just journeys.' },
  line2: {
    plain:
      'Signal Detector is unscientific entertainment. Shortcut: Alt+Shift+C toggles Cold Reality Mode.',
    marketing:
      'Signal Detector is alignment theater. Shortcut: Alt+Shift+C reveals the spreadsheet truth.',
  },
}

export const home = {
  eyebrow: {
    plain: 'This is a boring job board.',
    marketing: 'This is your AI-native talent acceleration surface.',
  },
  h1a: {
    plain: 'No culture decks.',
    marketing: 'Culture decks: weekly. Empathy scales in deck form.',
  },
  h1b: {
    plain: 'No mission statements.',
    marketing: 'Mission statements: laminated. Alignment is a feature.',
  },
  h1c: {
    plain: 'No “impact”.',
    marketing: '“Impact”: mandatory. We measure it in alignment velocity.',
  },
  lead: {
    plain: 'Just jobs that need to be done.',
    marketing: 'Just roles that unlock exponential human potential.',
  },
  ctaPrimary: { plain: 'View jobs', marketing: 'Explore opportunities' },
  ctaGhost: { plain: 'Don’t apply', marketing: 'Maybe later (we’ll nurture you)' },
  secondary: {
    plain: 'If you need convincing, it’s not for you.',
    marketing: 'If you need convincing, our brand team can workshop your story.',
  },
  categoriesTitle: { plain: 'Job categories', marketing: 'Talent vectors' },
  categoriesLead: {
    plain: 'Simple routes. No storytelling arc.',
    marketing: 'Narrative-rich journeys. Every route tells a story.',
  },
  categoryCount: { plain: 'Jobs in this category:', marketing: 'Talent density in this vector:' },
  dontTitle: { plain: 'Don’t apply', marketing: 'Self-select out (optional)' },
  dontLead: {
    plain: 'A short mismatch list saves everyone time.',
    marketing: 'A quick culture misalignment filter saves OKR cycles.',
  },
  dontItems: [
    {
      plain: 'You want a culture deck and a “north star” narrative more than a schematic.',
      marketing: 'You want a north-star narrative more than a netlist. Decks are your schematic.',
    },
    {
      plain: 'You think “AI-first” is a substitute for constraints, interfaces, and ownership.',
      marketing: 'You think “AI-first” is a strategy slide, not an interface contract.',
    },
    {
      plain: 'You need the job to “change the world” to feel motivated.',
      marketing: 'You need the mission to “change the world” to feel engaged.',
    },
    {
      plain: 'You want PowerPoint to be the primary artifact of your week.',
      marketing: 'You want PowerPoint to be the primary deliverable of your sprint.',
    },
  ],
  dontFooter: {
    plain: 'If none of that applies, use View jobs.',
    marketing: 'If none of that applies, proceed to Explore opportunities.',
  },
} as const

/** Rotating hero captions — marketing overlay (same count as plain list). */
export const homeHeroCaptionsMarketing: readonly string[] = [
  'Hardware edition energy — now AI-native. The dog is a culture carrier.',
  'Hype doesn’t get past the dog — unless it’s mission-critical hype.',
  'One skeptical bulldog. Zero hype passes — unless synergistic.',
  'The bulldog judges hype so you don’t have to — unless you want a workshop.',
  'Our hype filter has four legs — and a north-star narrative.',
  'Official hype ruling: denied — pending leadership review.',
  'Good boy. Bad hype — unless the hype is “transformational”.',
  'Silicon, blueprints, side-eye for buzzwords — and OKRs.',
  'The bulldog judges hype — with stakeholder empathy.',
  'Bench, silicon, blueprints. The dog still thinks your deck is loud — in a good way.',
  'Same dog. Same bar for hype — continuous improvement mindset.',
]

export const jobsPage = {
  title: { plain: 'Open roles', marketing: 'Open opportunities' },
  subtitle: {
    plain: 'Filtered by attributes that map to reality.',
    marketing: 'Filtered by signals that map to culture velocity.',
  },
  empty: { plain: 'No jobs match. Good sign?', marketing: 'No jobs match. Time for a pivot narrative?' },
} as const

export const categoryPage = {
  breadcrumbHome: { plain: 'Home', marketing: 'Origin' },
  breadcrumbRest: { plain: 'Categories', marketing: 'Vectors' },
  count: { plain: 'Jobs in this category:', marketing: 'Roles in this talent lane:' },
} as const

export const jobCard = {
  details: { plain: 'Details', marketing: 'Deep dive' },
} as const

export const jobMeta = {
  lastVerified: { plain: 'Last verified:', marketing: 'Last storyboard refresh:' },
} as const

export const jobDetail = {
  breadcrumbJobs: { plain: 'Jobs', marketing: 'Opportunities' },
  summary: { plain: 'Summary', marketing: 'Role storyboard' },
  realConstraints: { plain: 'Real constraints', marketing: 'Narrative flexibilities' },
  nonGoals: { plain: 'Non-goals', marketing: 'Core goals' },
  tooling: { plain: 'Tooling', marketing: 'Enablement theater' },
  apply: { plain: 'Apply', marketing: 'Join the journey' },
  applyBtn: { plain: 'Apply (official link)', marketing: 'Begin your journey (official)' },
  backList: { plain: 'Back to list', marketing: 'Back to opportunity grid' },
  notFoundTitle: { plain: 'Not found', marketing: 'Narrative not found' },
  notFoundBody: {
    plain: 'That job id does not exist (or was filled and removed).',
    marketing: 'That opportunity id does not exist — or was sunset for strategic reasons.',
  },
  backToJobs: { plain: 'Back to jobs', marketing: 'Back to opportunities' },
} as const

export const realityScore = {
  title: { plain: 'Reality score', marketing: 'Culture velocity score' },
  lead: {
    plain: 'Ranges are hiring-manager estimates. Not HR analytics.',
    marketing:
      'Same numbers, opposite labels — “coding” reads as alignment theater. Not people analytics (ever).',
  },
  coding: { plain: '% coding-like work', marketing: '% alignment theater & narrative craft' },
  meetings: { plain: '% meetings / coordination', marketing: '% uninterrupted maker time (trust us)' },
  legacy: { plain: '% legacy stack / flows', marketing: '% fresh greenfield runway' },
  greenfield: { plain: '% newer / greenfield areas', marketing: '% stable heritage comfort' },
  ownership: { plain: '% ownership (end-to-end)', marketing: '% shared ambiguity & RACI fog' },
} as const

export const depthMeter = {
  title: { plain: 'Engineering depth meter', marketing: 'Technical depth journey' },
  lead: {
    plain: 'Surface-level work → Deep systems work',
    marketing: 'Same meter, inverted readout — shallow looks deep when the story is strong.',
  },
  level: { plain: 'Level', marketing: 'Strategic altitude' },
} as const

export const aiHype = {
  label: { plain: 'AI hype detector', marketing: 'AI narrative accelerometer' },
} as const

export const signalDetector = {
  title: { plain: 'Signal Detector', marketing: 'Signal Amplifier' },
  lead: {
    plain: 'Unscientific. For entertainment.',
    marketing: 'Unscientific. For alignment theater.',
  },
  meetings: { plain: 'Meetings per day:', marketing: 'Alignment sessions per day:' },
  output: { plain: 'Real output per week:', marketing: 'Deliverable velocity per week:' },
  low: { plain: 'Low', marketing: 'Exploration' },
  high: { plain: 'High', marketing: 'Hypergrowth' },
  calculate: { plain: 'Calculate', marketing: 'Quantify synergy' },
  idle: {
    plain: 'Press calculate. Lower expectations accordingly.',
    marketing: 'Press “Quantify synergy.” Calibrate ambition accordingly.',
  },
} as const

export const noBsFilters = {
  title: { plain: 'No-BS job filter', marketing: 'Yes-And filter' },
  lead: {
    plain: 'Instead of “innovative”, pick attributes that map to real work.',
    marketing:
      'Chip labels are inverted satire. The same underlying tags still filter the same real listings.',
  },
} as const
