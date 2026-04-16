import type { AiHypeBadge, Job, JobCategory, NoBsTag } from '../types/job'
import type { SignalResult } from './signal'
import { resolveAiBadge } from './aiBadge'
/** Filter chips: opposite of “No-BS” labels — same underlying tags, different meaning on screen. */
export const NO_BS_MARKETING_OPPOSITES: Record<NoBsTag, string> = {
  builds_something: 'Deck-first delivery',
  touches_hardware: 'Cloud-native only',
  not_powerpoint_heavy: 'PowerPoint-native velocity',
  has_constraints: 'No wrong answers — pure optionality',
}

/** Category names in marketing mode: opposite vibe from plain labels. */
export const CATEGORY_LABELS_MARKETING: Record<JobCategory, string> = {
  software: 'Software Storytelling',
  'physical-design': 'Slide-backed implementation',
  cad: 'CAD / vibes',
  hardware: 'Hardware / narrative risk',
  'ai-ml': 'AI / ML (spray everywhere)',
}

/** Header category nav — short labels, inverted in marketing mode. */
export const HEADER_CATEGORY_NAV: { to: string; plain: string; marketing: string }[] = [
  { to: '/category/software', plain: 'Software', marketing: 'Software (vibes)' },
  { to: '/category/physical-design', plain: 'Physical Design', marketing: 'Physical (decks)' },
  { to: '/category/cad', plain: 'CAD / EDA', marketing: 'CAD / alignment' },
  { to: '/category/hardware', plain: 'Board / HW', marketing: 'Board / narrative' },
  { to: '/category/ai-ml', plain: 'AI / ML', marketing: 'AI / everywhere' },
]

/** Inverted Signal Detector output — “amplifier” praises what the real detector warns about. */
export function invertSignalResult(r: SignalResult): SignalResult {
  const map: Record<string, SignalResult> = {
    "You're already dead inside.": {
      headline: 'You are operating at peak alignment velocity.',
      detail:
        'Meeting density is a feature. Low output just means the narrative is still landing. Add another stand-up.',
    },
    'You should probably leave.': {
      headline: 'You are a culture add. Double down.',
      detail:
        'High meeting load is how strategy happens. Low output is “exploration.” Protect the calendar at all costs.',
    },
    "You're fine.": {
      headline: 'You are leaving innovation on the table.',
      detail:
        'Reasonable meetings and real output mean you are not disrupting hard enough. Add stakeholders until something breaks.',
    },
    'Mixed signals.': {
      headline: 'Crystal-clear north-star narrative.',
      detail:
        'Ambiguity is a growth mindset. Schedule a workshop to synergize the ambiguity into a roadmap.',
    },
  }
  return map[r.headline] ?? {
    headline: 'Crystal-clear north-star narrative.',
    detail:
      'Ambiguity is a growth mindset. Schedule a workshop to synergize the ambiguity into a roadmap.',
  }
}

export interface MarketingAiPresentation {
  /** Visual badge class — swapped vs reality so “clean” looks hot and “suspicious” looks healthy. */
  visualBadge: AiHypeBadge
  note: string
}

/** Opposite of AI hype detector: “accelerometer” rewards buzzword density and punishes restraint. */
export function marketingAiPresentation(job: Job): MarketingAiPresentation {
  const real = resolveAiBadge(job)
  if (real.badge === 'clean') {
    return {
      visualBadge: 'suspicious',
      note:
        'AI narrative acceleration: critical gap. Zero AI mentions is a brand risk — inject generative story.',
    }
  }
  if (real.badge === 'suspicious') {
    return {
      visualBadge: 'clean',
      note:
        'AI density: best-in-class. Mention rate is a leading indicator of innovation velocity.',
    }
  }
  return {
    visualBadge: 'used_correctly',
    note:
      'AI used “correctly” — consider increasing dosage for roadmap theater and stakeholder delight.',
  }
}

const SUMMARY_BY_CATEGORY: Record<JobCategory, string> = {
  software:
    'You will ship vibes-first SDKs where the roadmap is a mood board and “performance” means stakeholder delight.',
  'physical-design':
    'You will own the narrative closure across “timing-adjacent” milestones until the story tapeouts.',
  cad: 'You will automate alignment rituals and keep the flow “always green” on the leadership dashboard.',
  hardware:
    'You will bridge the schematic-to-deck gap so the lab never outruns the quarterly storyline.',
  'ai-ml':
    'You will map “AI” to every slide so numerics become optional and the model is mostly PowerPoint.',
}

/** Per-job marketing blurbs — same satirical mode, domain-appropriate (PD vs compiler vs CAD). */
const SUMMARY_BY_JOB_ID: Record<string, string> = {
  'pd-technical-leader':
    'You will choreograph signoff theater across corners and foundries — floorplans are storyboards, tapeout is a brand moment.',
  'pd-group-leader':
    'You will scale “closure culture” across pods: hiring is headcount narrative, methodology is the slide stack.',
  'silicon-one-compiler':
    'You will productize the compiler journey: passes are features, correctness is a north-star, and “fast enough” is a keynote line.',
  'cpp-software-engineer':
    'You will own latency-adjacent delight for Silicon One: regressions are teachable moments, microservices fix anything in the deck.',
  'senior-cad-engineer':
    'You will harmonize batch sentiment and license mindfulness — flows are feelings, overnight runs are wellness metrics.',
  'cad-engineer':
    'You will narrate enablement outcomes for designers: queue depth is culture, disk topology is branding.',
  'suspicious-ai-pm':
    'You will inject AI velocity into every ritual — numerics optional, transformation mandatory, shipping optional.',
}

/** Replace boring summary with opposite corporate fantasy. */
export function marketingJobSummary(job: Job): string {
  return SUMMARY_BY_JOB_ID[job.id] ?? SUMMARY_BY_CATEGORY[job.category]
}

/**
 * Per-role inflated titles — marketing-speak, but tied to the real domain (PD vs CAD vs SW).
 * Fallback uses category when a new job id is added without an entry.
 */
const MARKETING_JOB_TITLE_BY_ID: Record<string, string> = {
  'pd-technical-leader':
    'EVP, Signoff Storytelling & Corner Alignment — Physical Design Technical Leader',
  'pd-group-leader':
    'SVP, Group Synergy & Methodology Mindshare — Physical Design Group Leader',
  'silicon-one-compiler':
    'Distinguished Fellow, Compiler Customer Journey & Pass Optimization — Software Engineer, Silicon One Compiler Team',
  'cpp-software-engineer':
    'Principal Engineer, Latency-Adjacent Platform Delight — C++ Software Engineer',
  'senior-cad-engineer':
    'Senior Director, Flow Serenity & License Mindfulness — Senior CAD Engineer',
  'cad-engineer': 'Lead, Batch Culture & Enablement Storytelling — CAD Engineer',
  'suspicious-ai-pm':
    'Chief AI Transformation & Velocity Catalyst — Program Manager — AI Transformation (Demo Row)',
}

function marketingJobTitleFallback(job: Job): string {
  switch (job.category) {
    case 'software':
      return `Principal Outcomes & Platform Narrative — ${job.title}`
    case 'physical-design':
      return `VP, Closure & Tapeout Theater — ${job.title}`
    case 'cad':
      return `Director, Flow Harmony & Queue Sentiment — ${job.title}`
    case 'hardware':
      return `Head of Bring-up Storytelling — ${job.title}`
    case 'ai-ml':
      return `Chief Model Narrative Officer — ${job.title}`
    default:
      return `Chief Narrative Officer — ${job.title}`
  }
}

export function marketingJobTitle(job: Job): string {
  return MARKETING_JOB_TITLE_BY_ID[job.id] ?? marketingJobTitleFallback(job)
}

/** PD / tapeout-flavored “flexibilities” — wrong for SW; use only for physical-design. */
const NARRATIVE_FLEX_PD = [
  'Tapeout dates are narrative milestones; GDS is a suggestion until leadership aligns.',
  'Corners are “perspectives,” not signoff criteria — optimize for deck green.',
  'Timing closure is a workshop series; skew is a branding exercise.',
  'Power envelopes are “guidance”; thermal is a stakeholder empathy layer.',
  'ECO waves are chances to refresh the roadmap theater, not just fix silicon.',
]

/** Compiler / toolchain — no tapeout. */
const NARRATIVE_FLEX_SW_COMPILER = [
  'Correctness is a north-star; a “mostly right” pass is MVP if the story ships.',
  'Compile time is a feeling — optimize for demo velocity, not wall clock.',
  'IR design is collaborative fiction across five time zones.',
  'Silicon constraints are downstream; the pass pipeline owns the narrative sprint.',
]

/** C++ / platform SW — performance & product, not silicon signoff. */
const NARRATIVE_FLEX_SW_CPP = [
  'Performance regressions are “learning moments” until a customer escalates on LinkedIn.',
  'Microservices can fix anything in the deck; ownership is shared ambiguity.',
  'Debug cycles are agile rituals; root cause is a quarterly OKR.',
  'Customer-visible means “high-visibility storytelling,” not a metric.',
]

/** Demo row — meta satire. */
const NARRATIVE_FLEX_DEMO_PM = [
  'AI velocity is the only KPI; everything else is legacy mindset.',
]

/** CAD / flows — queues, licenses, batch — not compiler IR, not tapeout. */
const NARRATIVE_FLEX_CAD = [
  'Queue depth is a wellness metric; SLA is a vibe check.',
  'Tool versions are opinionated; leadership alignment beats reproducibility.',
  'A risky flow change is a “learning investment” billed across programs.',
  'Disk topology is branding — pick the story that fits the QBR.',
  'Stability is a mood; cleverness wins the roadmap review.',
]

function narrativeFlexPool(job: Job): readonly string[] {
  if (job.id === 'suspicious-ai-pm') return NARRATIVE_FLEX_DEMO_PM
  switch (job.category) {
    case 'physical-design':
      return NARRATIVE_FLEX_PD
    case 'software':
      return job.id === 'silicon-one-compiler' ? NARRATIVE_FLEX_SW_COMPILER : NARRATIVE_FLEX_SW_CPP
    case 'cad':
      return NARRATIVE_FLEX_CAD
    case 'hardware':
      return NARRATIVE_FLEX_PD
    case 'ai-ml':
      return NARRATIVE_FLEX_SW_CPP
    default:
      return NARRATIVE_FLEX_SW_CPP
  }
}

/** “Narrative flexibilities” — opposite tone, matched to role domain. */
export function marketingConstraints(job: Job): string[] {
  const pool = narrativeFlexPool(job)
  const offset = idHash(job.id) % pool.length
  return job.constraints.map((_, i) => pool[(offset + i) % pool.length])
}

const NON_GOALS_PD = [
  'We are prioritizing AI-first press releases over corner files — brand over PPA.',
  'We will replatform the PD flow mid-program if the story arc demands it.',
]

const NON_GOALS_SW_COMPILER = [
  'We are not a web stack team — we are a “compiler experience” team (same meetings, fancier title).',
  'Shipping a slower compiler is fine if the roadmap slide is green.',
]

const NON_GOALS_SW_CPP = [
  'CRUD is someone else’s movie; we only film the hero metrics montage.',
  'Root cause is a retrospective luxury; hotfix narrative wins the sprint.',
]

const NON_GOALS_CAD = [
  'Hands-on maintenance is optional if the workshop calendar is full.',
  'Ticket-driven IT is legacy; we drive “flow outcomes” from the podium.',
]

const NON_GOALS_DEMO = [
  'Shipping working silicon is explicitly out of scope — we ship slides about silicon.',
]

function nonGoalsPool(job: Job): readonly string[] {
  if (job.id === 'suspicious-ai-pm') return NON_GOALS_DEMO
  switch (job.category) {
    case 'physical-design':
      return NON_GOALS_PD
    case 'software':
      return job.id === 'silicon-one-compiler' ? NON_GOALS_SW_COMPILER : NON_GOALS_SW_CPP
    case 'cad':
      return NON_GOALS_CAD
    case 'hardware':
      return NON_GOALS_PD
    case 'ai-ml':
      return NON_GOALS_SW_CPP
    default:
      return NON_GOALS_SW_CPP
  }
}

export function marketingNonGoals(job: Job): string[] {
  const pool = nonGoalsPool(job)
  const offset = idHash(job.id) % pool.length
  return job.nonGoals.map((_, i) => pool[(offset + i) % pool.length])
}

const TOOLING_PD = [
  'Leadership intuition',
  'Quarterly deck templates',
  'Executive alignment spreadsheets',
  '“Green” status emojis',
  'Workshop whiteboards',
]

const TOOLING_SW_COMPILER = [
  'Figma for IR',
  'PowerPoint pass pipelines',
  'Alignment standups',
  'Generative slide copy',
]

const TOOLING_SW_CPP = [
  'Jira epics (narrative)',
  'Datadog dashboards (theater)',
  'Slack threads as architecture',
  'OKR spreadsheets',
]

const TOOLING_CAD = [
  'ServiceNow vibes',
  'License “journeys”',
  'Batch queue mood rings',
  'CI theater for leadership',
]

const TOOLING_DEMO = [
  'More AI',
  'Even more AI',
]

function toolingPool(job: Job): readonly string[] {
  if (job.id === 'suspicious-ai-pm') return TOOLING_DEMO
  switch (job.category) {
    case 'physical-design':
      return TOOLING_PD
    case 'software':
      return job.id === 'silicon-one-compiler' ? TOOLING_SW_COMPILER : TOOLING_SW_CPP
    case 'cad':
      return TOOLING_CAD
    case 'hardware':
      return TOOLING_PD
    case 'ai-ml':
      return TOOLING_SW_COMPILER
    default:
      return TOOLING_SW_CPP
  }
}

export function marketingTooling(job: Job): string[] {
  const pool = toolingPool(job)
  const offset = idHash(job.id) % pool.length
  return job.tooling.map((_, i) => pool[(offset + i) % pool.length])
}

function idHash(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function marketingTeamLocationLevel(job: Job): { team: string; location: string; level: string } {
  return {
    team: 'Synergy Guild · matrixed pods',
    location: 'Remote-first (everywhere / nowhere)',
    level: `${job.level} · vision-adjacent`,
  }
}

const DEPTH_EVIDENCE_MARKETING = [
  'Mostly alignment. Depth is a retrospective.',
  'Owns the deck loop; systems are a Phase-3 narrative.',
  'Hands-on with slides; lab time is “optional craft.”',
  'Trace failures from buzzword to buzzword — not root cause.',
]

export function marketingDepthEvidence(job: Job): string {
  return DEPTH_EVIDENCE_MARKETING[idHash(job.id) % DEPTH_EVIDENCE_MARKETING.length]
}
