import React from 'react'
import './github-contributions.css'

const GITHUB_USER = 'azrulspace'
const MONTHS = 9
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`

const toKey = date => date.toISOString().slice(0, 10)

// Builds week columns (Sunday → Saturday) covering the last MONTHS months.
function buildWeeks(contributions) {
  const byDate = new Map(contributions.map(day => [day.date, day]))
  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  const start = new Date(today)
  start.setUTCMonth(start.getUTCMonth() - MONTHS)
  start.setUTCDate(start.getUTCDate() - start.getUTCDay())

  const weeks = []
  let total = 0
  for (const day = new Date(start); day <= today; day.setUTCDate(day.getUTCDate() + 1)) {
    if (day.getUTCDay() === 0) weeks.push([])
    const key = toKey(day)
    const entry = byDate.get(key) ?? { date: key, count: 0, level: 0 }
    total += entry.count
    weeks[weeks.length - 1].push(entry)
  }
  return { weeks, total }
}

let cache
function loadContributions() {
  cache ??= fetch(API_URL)
    .then(response => { if (!response.ok) throw new Error(`GitHub contributions: ${response.status}`); return response.json() })
    .then(data => data.contributions ?? [])
    .catch(error => { cache = undefined; throw error })
  return cache
}

function formatTitle({ count, date }) {
  const label = new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
  return `${count === 0 ? 'No' : count} contribution${count === 1 ? '' : 's'} on ${label}`
}

export default function GithubContributions() {
  const [state, setState] = React.useState({ status: 'loading', contributions: [] })
  const scrollRef = React.useRef(null)

  React.useEffect(() => {
    let active = true
    loadContributions()
      .then(contributions => active && setState({ status: 'ready', contributions }))
      .catch(() => active && setState({ status: 'error', contributions: [] }))
    return () => { active = false }
  }, [])

  const { weeks, total } = React.useMemo(() => buildWeeks(state.contributions), [state.contributions])

  // Keep the most recent weeks visible when the grid scrolls on small screens.
  React.useEffect(() => {
    const element = scrollRef.current
    if (element) element.scrollLeft = element.scrollWidth
  }, [weeks])

  return (
    <section className="vibe-frame github-contributions" aria-labelledby="github-contributions-title">
      <div className="github-contributions-head">
        <p className="github-contributions-eyebrow">Shipping in public</p>
        <a className="github-contributions-handle" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">@{GITHUB_USER}</a>
      </div>
      <h2 id="github-contributions-title" className="github-contributions-title" aria-live="polite">
        {state.status === 'error'
          ? <>Contributions are unavailable right now.</>
          : <><strong>{state.status === 'ready' ? total.toLocaleString('en-US') : '—'}</strong> contributions in the last {MONTHS} months</>}
      </h2>
      <div className="github-contributions-scroll" ref={scrollRef} data-lenis-prevent-horizontal>
        <div
          className="github-contributions-grid"
          role="img"
          aria-label={state.status === 'ready' ? `${total} GitHub contributions in the last ${MONTHS} months` : 'GitHub contribution graph'}
          style={{ '--weeks': weeks.length }}
          aria-busy={state.status === 'loading'}
        >
          {weeks.map((week, column) => week.map((day, row) => (
            <span
              key={day.date}
              className="github-contributions-cell"
              data-level={day.level}
              title={state.status === 'ready' ? formatTitle(day) : undefined}
              style={{ gridColumn: column + 1, gridRow: row + 1 }}
            />
          )))}
        </div>
      </div>
    </section>
  )
}
