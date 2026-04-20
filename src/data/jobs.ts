import type { Job } from '../types/job'

export const jobs: Job[] = [
  {
    id: 'pd-technical-leader',
    title: 'Physical Design Technical Leader',
    category: 'physical-design',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Technical Leader',
    applyUrl:
      'https://careers.cisco.com/global/en/job/2003308/Physical-Design-Technical-Leader',
    summary:
      'Lead physical implementation for high-speed ASICs: floorplanning through signoff, working across timing, power, and DFM with a team that ships.',
    constraints: [
      'Latency and skew budgets are non-negotiable at these data rates.',
      'Power envelopes are real; thermal coupling matters on-package.',
      'Tapeout dates do not move because a deck looked green yesterday.',
    ],
    nonGoals: [
      'We are not optimizing for “AI-first” press releases this year.',
      'We are not rewriting the PD flow from scratch mid-program.',
    ],
    tooling: ['Innovus/Genus family', 'Tempus/Quantus', 'Calibre', 'Perl/Python flow glue'],
    noBsTags: [
      'builds_something',
      'touches_hardware',
      'not_powerpoint_heavy',
      'has_constraints',
    ],
    reality: {
      coding: [15, 35],
      meetings: [25, 45],
      legacy: [55, 75],
      greenfield: [25, 45],
      ownership: [70, 90],
    },
    depthLevel: 5,
    depthEvidence:
      'Owns closure strategy across corners, ECO waves, and foundry interactions — not just running scripts someone else wrote.',
    aiMentionCount: 0,
    aiBadge: 'clean',
    lastVerified: '2026-04-16',
  },
  {
    id: 'pd-group-leader',
    title: 'Physical Design Group Leader',
    category: 'physical-design',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Group Leader',
    applyUrl:
      'https://careers.cisco.com/global/en/job/2009634/Physical-Design-Group-Leader',
    summary:
      'Lead the physical design group: people, methodology, and delivery across programs — balancing closure quality with schedule and cross-team alignment.',
    constraints: [
      'Group outcomes depend on predictable flows and clear ownership.',
      'Hiring and growth have to match real program load, not headcount theater.',
    ],
    nonGoals: [
      'Not a pure people-manager-only role if the posting expects hands-on PD leadership — read the official scope.',
    ],
    tooling: ['Innovus/Genus family', 'Tempus/Quantus', 'Calibre', 'Flow ownership'],
    noBsTags: [
      'builds_something',
      'touches_hardware',
      'not_powerpoint_heavy',
      'has_constraints',
    ],
    reality: {
      coding: [10, 30],
      meetings: [35, 55],
      legacy: [50, 70],
      greenfield: [20, 40],
      ownership: [75, 95],
    },
    depthLevel: 5,
    depthEvidence:
      'Accountable for group delivery and technical bar — not just status meetings.',
    aiMentionCount: 0,
    aiBadge: 'clean',
    lastVerified: '2026-04-16',
  },
  {
    id: 'silicon-one-compiler',
    title: 'Software Engineer — Silicon One Compiler Team',
    category: 'software',
    team: 'Cisco — Silicon One',
    location: 'Tel Aviv–Yafo, Israel (hybrid)',
    level: 'Software Engineer',
    applyUrl:
      'https://careers.cisco.com/global/en/job/2006882/Software-Engineer-Silicon-One-Compiler-Team',
    summary:
      'Compiler and toolchain work for Silicon One: the software that turns intent into something the hardware can execute at scale.',
    constraints: [
      'Correctness and compile time are both product features.',
      'You will live at the intersection of IR design, optimization, and silicon realities.',
    ],
    nonGoals: [
      'Not a generic web stack role.',
    ],
    tooling: ['C/C++', 'LLVM or similar', 'Python', 'Linux'],
    noBsTags: ['builds_something', 'has_constraints'],
    reality: {
      coding: [55, 75],
      meetings: [15, 30],
      legacy: [25, 45],
      greenfield: [55, 75],
      ownership: [55, 80],
    },
    depthLevel: 4,
    depthEvidence:
      'Expect deep dives into codegen, passes, and performance — not CRUD endpoints.',
    aiMentionCount: 0,
    lastVerified: '2026-04-16',
  },
  {
    id: 'cpp-software-engineer',
    title: 'C++ Software Engineer',
    category: 'software',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Software Engineer',
    applyUrl: 'https://careers.cisco.com/global/en/job/2003070/C-Software-Engineer',
    summary:
      'Software close to the stack Silicon One needs: performance, reliability, and the kind of bugs that only show up under real workloads.',
    constraints: [
      'You will debug things that cannot be “fixed in post” with another microservice.',
      'Performance regressions are customer-visible quickly.',
    ],
    nonGoals: [
      'Not a CRUD app team.',
    ],
    tooling: ['C++', 'Python', 'Linux', 'HW/SW adjacent workflows'],
    noBsTags: ['builds_something', 'has_constraints'],
    reality: {
      coding: [55, 75],
      meetings: [10, 25],
      legacy: [20, 40],
      greenfield: [60, 80],
      ownership: [55, 75],
    },
    depthLevel: 4,
    depthEvidence:
      'Work spans performance-critical code paths and integration points — not slide decks.',
    aiMentionCount: 0,
    lastVerified: '2026-04-16',
  },
  {
    id: 'senior-sw-tech-leader',
    title: 'Senior Software Engineer / Technical Leader',
    category: 'software',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Senior / Technical Leader',
    applyUrl:
      'https://careers.cisco.com/global/en/job/2006943/Senior-Software-Engineer-Technical-Leader',
    summary:
      'Senior software role with technical leadership: deliver critical components, drive design decisions, and raise the bar across quality, performance, and execution.',
    constraints: [
      'You will be expected to make decisions with incomplete information and real deadlines.',
      'Quality and performance tradeoffs are customer-visible and hard to undo later.',
    ],
    nonGoals: [
      'Not a slide-only leadership role. You still ship code.',
    ],
    tooling: ['C/C++', 'Python', 'Linux', 'Debugging & profiling', 'CI'], 
    noBsTags: ['builds_something', 'has_constraints'],
    reality: {
      coding: [45, 65],
      meetings: [20, 40],
      legacy: [20, 40],
      greenfield: [50, 75],
      ownership: [65, 85],
    },
    depthLevel: 4,
    depthEvidence:
      'Owns technical decisions and delivery; expects deep debugging, performance work, and cross-team coordination without hiding behind process.',
    aiMentionCount: 0,
    lastVerified: '2026-04-20',
  },
  {
    id: 'senior-cad-engineer',
    title: 'Senior CAD Engineer',
    category: 'cad',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Senior',
    applyUrl:
      'https://careers.cisco.com/global/en/job/2003345/Senior-CAD-Engineer',
    summary:
      'Harden flows that thousands of runs depend on: methodology, QA, release discipline, and the occasional “why did this ever work?” archaeology.',
    constraints: [
      'A bad flow change can burn weeks across multiple programs.',
      'Tool versions, licenses, and disk topology are part of the product.',
    ],
    nonGoals: [
      'Not a role for slide-first “architecture” without hands-on maintenance.',
    ],
    tooling: ['EDA vendor APIs', 'Make/CMake', 'Python', 'CI for chip builds'],
    noBsTags: ['builds_something', 'not_powerpoint_heavy', 'has_constraints'],
    reality: {
      coding: [45, 65],
      meetings: [15, 30],
      legacy: [60, 85],
      greenfield: [15, 40],
      ownership: [60, 85],
    },
    depthLevel: 4,
    depthEvidence:
      'Expect to trace failures from user symptom → batch scheduler → tool version → filesystem edge case.',
    aiMentionCount: 0,
    lastVerified: '2026-04-16',
  },
  {
    id: 'cad-engineer',
    title: 'CAD Engineer',
    category: 'cad',
    team: 'Cisco — Silicon One',
    location: 'Caesarea, Israel (hybrid)',
    level: 'Engineer',
    applyUrl: 'https://careers.cisco.com/global/en/job/2009617/CAD-Engineer',
    summary:
      'Build and maintain CAD infrastructure the design teams rely on: scripts, integrations, releases, and keeping overnight runs from becoming folklore.',
    constraints: [
      'Stability beats cleverness when the whole program is waiting on a queue.',
      'You inherit yesterday’s shortcuts as today’s production path.',
    ],
    nonGoals: [
      'Not a pure IT ticket-closing role — you own engineering outcomes for the flow.',
    ],
    tooling: ['EDA vendor APIs', 'Python', 'Make/CMake', 'Linux'],
    noBsTags: ['builds_something', 'not_powerpoint_heavy', 'has_constraints'],
    reality: {
      coding: [50, 70],
      meetings: [15, 28],
      legacy: [55, 80],
      greenfield: [20, 45],
      ownership: [55, 80],
    },
    depthLevel: 3,
    depthEvidence:
      'Hands-on with the tools designers touch daily — automation and debugging, not just documentation.',
    aiMentionCount: 0,
    lastVerified: '2026-04-16',
  },
  {
    id: 'suspicious-ai-pm',
    title: 'Program Manager — AI Transformation (Demo Row)',
    category: 'software',
    team: 'Example Only',
    location: 'Remote',
    level: 'Staff',
    applyUrl: 'https://example.com/apply/satire',
    summary:
      'DEMO LISTING for the AI Hype Detector. Stuffed with AI keywords on purpose.',
    constraints: [
      'AI AI AI machine learning generative AI copilot AI-first AI scale AI velocity.',
    ],
    nonGoals: ['Shipping working silicon.'],
    tooling: ['AI', 'More AI'],
    noBsTags: ['not_powerpoint_heavy'],
    reality: {
      coding: [0, 5],
      meetings: [70, 90],
      legacy: [10, 20],
      greenfield: [80, 95],
      ownership: [10, 20],
    },
    depthLevel: 1,
    depthEvidence: 'Mostly alignment.',
    aiMentionCount: 12,
    aiBadge: 'suspicious',
    lastVerified: '2026-04-16',
  },
]

export function getJobById(id: string): Job | undefined {
  return jobs.find((j) => j.id === id)
}

export function jobsInCategory(category: Job['category']): Job[] {
  return jobs.filter((j) => j.category === category)
}

export function countJobsInCategory(category: Job['category']): number {
  return jobsInCategory(category).length
}
