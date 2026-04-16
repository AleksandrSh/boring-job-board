export interface SignalResult {
  headline: string
  detail: string
}

/**
 * Finer (meetings × output) bands so mid “meetings” (especially 5) still moves with output.
 * Headlines stay in the original verdict voice — only four, reused where the judgment matches.
 */
export function computeSignal(meetingsPerDay: number, output0to100: number): SignalResult {
  const m = meetingsPerDay
  const o = output0to100

  // --- High meetings (8–10) -------------------------------------------------
  if (m >= 8 && o <= 25) {
    return {
      headline: "You're already dead inside.",
      detail: 'Mostly meetings, little output. Consider sunlight. Or a new team.',
    }
  }
  if (m >= 8 && o < 45) {
    return {
      headline: 'You should probably leave.',
      detail: 'Calendar is still eating you; output has not caught up. This does not get better by waiting.',
    }
  }
  if (m >= 8) {
    return {
      headline: "You're fine.",
      detail:
        'You are shipping despite the calendar — for now. Do not mistake survival for a sustainable plan.',
    }
  }

  // --- Elevated meetings (6–7) ---------------------------------------------
  if (m >= 6 && o < 40) {
    return {
      headline: 'You should probably leave.',
      detail: 'High meeting load and low output rarely fixes itself without a structural change.',
    }
  }
  if (m >= 6 && o < 55) {
    return {
      headline: 'Mixed signals.',
      detail: 'Busy enough to feel important, not productive enough to feel safe. Pick a lane.',
    }
  }
  if (m >= 6) {
    return {
      headline: "You're fine.",
      detail: 'Heavy calendar, real output. Annoying, not fatal — still watch the burn rate.',
    }
  }

  // --- Low meetings (0–4) ---------------------------------------------------
  if (m <= 4 && o >= 55) {
    return {
      headline: "You're fine.",
      detail: 'Reasonable meeting load and real output. Keep shipping.',
    }
  }
  if (m <= 4 && o < 40) {
    return {
      headline: 'Mixed signals.',
      detail: 'Few meetings but output is weak. The problem is not your calendar — fix the work.',
    }
  }
  if (m <= 4 && o < 55) {
    return {
      headline: 'Mixed signals.',
      detail: 'Quiet calendar, middling output. Not a crisis — also not a flex.',
    }
  }

  // --- Exactly 5 meetings: output finally splits the verdict -----------------
  if (m === 5 && o >= 55) {
    return {
      headline: "You're fine.",
      detail: 'Average meeting load, strong output. This is the least embarrassing configuration.',
    }
  }
  if (m === 5 && o >= 40) {
    return {
      headline: 'Mixed signals.',
      detail: 'Average meetings, average output. Fine until it is not — decide what you are optimizing.',
    }
  }
  if (m === 5 && o >= 25) {
    return {
      headline: 'You should probably leave.',
      detail: 'Meetings are not the villain here; output is soft. If nothing changes, start interviewing.',
    }
  }
  if (m === 5 && o < 25) {
    return {
      headline: "You're already dead inside.",
      detail: 'Mid calendar, abysmal output. That is not a scheduling problem — it is a direction problem.',
    }
  }

  return {
    headline: 'Mixed signals.',
    detail: 'Unexpected combo — treat as a bug in the model, not your life. Re-run next week.',
  }
}
