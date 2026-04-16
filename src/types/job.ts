export type JobCategory =
  | 'software'
  | 'physical-design'
  | 'cad'
  | 'hardware'
  | 'ai-ml'

export type NoBsTag =
  | 'builds_something'
  | 'touches_hardware'
  | 'not_powerpoint_heavy'
  | 'has_constraints'

export type AiHypeBadge = 'clean' | 'suspicious' | 'used_correctly'

export interface Job {
  id: string
  title: string
  category: JobCategory
  team: string
  location: string
  level: string
  applyUrl: string
  summary: string
  constraints: string[]
  nonGoals: string[]
  tooling: string[]
  noBsTags: NoBsTag[]
  reality: {
    coding: [number, number]
    meetings: [number, number]
    legacy: [number, number]
    greenfield: [number, number]
    ownership: [number, number]
  }
  depthLevel: 1 | 2 | 3 | 4 | 5
  depthEvidence: string
  aiMentionCount: number
  aiBadge?: AiHypeBadge
  lastVerified: string
}

export const CATEGORY_LABELS: Record<JobCategory, string> = {
  software: 'Software Engineering',
  'physical-design': 'Physical Design',
  cad: 'CAD / EDA',
  hardware: 'Hardware / Board Design',
  'ai-ml': 'AI / ML (specific, non-hype)',
}

export const NO_BS_LABELS: Record<NoBsTag, string> = {
  builds_something: 'Actually builds something',
  touches_hardware: 'Touches hardware',
  not_powerpoint_heavy: 'Not PowerPoint-heavy',
  has_constraints: 'Has constraints',
}
