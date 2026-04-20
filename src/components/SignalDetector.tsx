import { useMemo, useState } from 'react'
import { computeSignal } from '../lib/signal'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { signalDetector } from '../lib/marketingCopy'
import { invertSignalResult } from '../lib/marketingInversion'

export function SignalDetector() {
  const { marketingMode: m } = useAppPreferences()
  /** Default 5 = old “dead zone” where output barely mattered; now output splits into four outcomes. */
  const [meetings, setMeetings] = useState(5)
  const [output, setOutput] = useState(50)
  const [ran, setRan] = useState(false)

  const result = useMemo(() => computeSignal(meetings, output), [meetings, output])
  const shown = m ? invertSignalResult(result) : result

  return (
    <section className="panel" aria-labelledby="signal-title">
      <h2 id="signal-title">{pick(signalDetector.title, m)}</h2>
      <p className="muted">{pick(signalDetector.lead, m)}</p>
      <div className="field">
        <label htmlFor="meetings">
          {pick(signalDetector.meetings, m)} {meetings}
        </label>
        <input
          id="meetings"
          type="range"
          min={0}
          max={10}
          value={meetings}
          onChange={(e) => setMeetings(Number(e.target.value))}
        />
      </div>
      <div className="field">
        <label htmlFor="output">
          {pick(signalDetector.output, m)} {output}
        </label>
        <input
          id="output"
          type="range"
          min={0}
          max={100}
          value={output}
          onChange={(e) => setOutput(Number(e.target.value))}
        />
        <div className="range-hint">
          <span>{pick(signalDetector.low, m)}</span>
          <span>{pick(signalDetector.high, m)}</span>
        </div>
      </div>
      <button type="button" className="btn btn--primary signal-cta" onClick={() => setRan(true)}>
        {pick(signalDetector.calculate, m)}
      </button>
      {ran ? (
        <div className="signal-result" role="status">
          <p className="signal-result__headline">{shown.headline}</p>
          <p className="muted">{shown.detail}</p>
        </div>
      ) : (
        <p className="muted">{pick(signalDetector.idle, m)}</p>
      )}
    </section>
  )
}
