import type { AiHypeBadge, Job } from '../types/job'

export function resolveAiBadge(job: Job): { badge: AiHypeBadge; note: string } {
  if (job.aiBadge) {
    if (job.aiBadge === 'clean') {
      return { badge: 'clean', note: 'AI mentioned: 0 times (or used sparingly).' }
    }
    if (job.aiBadge === 'suspicious') {
      return { badge: 'suspicious', note: 'AI mentioned: suspiciously often.' }
    }
    return { badge: 'used_correctly', note: 'AI used correctly (editorial).' }
  }
  if (job.aiMentionCount === 0) {
    return { badge: 'clean', note: 'AI mentioned: 0 times.' }
  }
  if (job.aiMentionCount >= 6) {
    return { badge: 'suspicious', note: 'AI mentioned: suspiciously often.' }
  }
  return { badge: 'clean', note: `AI mentions: ${job.aiMentionCount} (context-dependent).` }
}
