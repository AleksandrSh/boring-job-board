import type { NoBsTag } from '../types/job'
import { NO_BS_LABELS } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { noBsFilters } from '../lib/marketingCopy'
import { NO_BS_MARKETING_OPPOSITES } from '../lib/marketingInversion'

const ALL_TAGS: NoBsTag[] = [
  'builds_something',
  'touches_hardware',
  'not_powerpoint_heavy',
  'has_constraints',
]

export function NoBsFilters({
  selected,
  onChange,
}: {
  selected: NoBsTag[]
  onChange: (next: NoBsTag[]) => void
}) {
  const { marketingMode: m } = useAppPreferences()

  function toggle(tag: NoBsTag) {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag))
    } else {
      onChange([...selected, tag])
    }
  }

  return (
    <div className="nobs">
      <h3 className="nobs__title">{pick(noBsFilters.title, m)}</h3>
      <p className="muted">{pick(noBsFilters.lead, m)}</p>
      <div className="chip-row">
        {ALL_TAGS.map((tag) => {
          const on = selected.includes(tag)
          return (
            <button
              key={tag}
              type="button"
              className={on ? 'chip chip--on' : 'chip'}
              aria-pressed={on}
              onClick={() => toggle(tag)}
            >
              {m ? NO_BS_MARKETING_OPPOSITES[tag] : NO_BS_LABELS[tag]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
