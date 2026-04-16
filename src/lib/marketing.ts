import type { CopyPair } from './marketingCopy'

const POOL = [
  'synergy',
  '10x mindset',
  'AGI-ready',
  'rockstar energy',
  'one big family',
  'north-star alignment',
  'hypergrowth',
  'mission-critical vibes',
]

export function marketingSuffix(seed: string): string {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0
  const a = POOL[Math.abs(h) % POOL.length]
  const b = POOL[Math.abs(h >> 3) % POOL.length]
  const c = POOL[Math.abs(h >> 6) % POOL.length]
  return `${a} · ${b} · ${c}`
}

export function pick(pair: CopyPair, on: boolean): string {
  return on ? pair.marketing : pair.plain
}

export function withMarketingLine(title: string, on: boolean): string {
  if (!on) return title
  return `${title} — ${marketingSuffix(title)}`
}
