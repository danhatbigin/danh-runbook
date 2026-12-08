#!/usr/bin/env node
// Reads sdlc's event records (.sdlc/state/*.events.jsonl) and prints a scorecard. Read-only.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs'
import { join, basename, resolve } from 'node:path'

const args = process.argv.slice(2)
const repos = []
const opt = { since: null, until: null, offset: 7, json: false }
for (let i = 0; i < args.length; i++) {
  const a = args[i]
  if (a === '--since') opt.since = args[++i]
  else if (a === '--until') opt.until = args[++i]
  else if (a === '--utc-offset') opt.offset = Number(args[++i])
  else if (a === '--json') opt.json = true
  else if (a.startsWith('--')) fail(`unknown option ${a}`)
  else repos.push(a)
}
if (!repos.length) repos.push('.')
if (!Number.isFinite(opt.offset)) fail('--utc-offset needs a number of hours')

const DAY = 86400000
const offsetMs = opt.offset * 3600000
const sinceMs = opt.since ? parseDay(opt.since) : Date.now() - 7 * DAY
const untilMs = opt.until ? parseDay(opt.until) + DAY : Infinity

function fail(message) {
  console.error(`scorecard: ${message}`)
  process.exit(2)
}
function parseDay(text) {
  const ms = Date.parse(`${text}T00:00:00Z`)
  if (Number.isNaN(ms)) fail(`not a date (YYYY-MM-DD): ${text}`)
  return ms - offsetMs
}
function local(ms) {
  const d = new Date(ms + offsetMs)
  const p = (n) => String(n).padStart(2, '0')
  return `${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`
}
function hours(ms) {
  return Math.round((ms / 3600000) * 10) / 10
}
function median(list) {
  if (!list.length) return null
  const s = [...list].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

const changes = []
const skipped = []
// A change in flight keeps its event record in its worktree until it merges. Read the repo's
// Claude Code worktrees too, and keep the first record found for each change.
const sources = []
for (const repo of repos) {
  const root = resolve(repo)
  sources.push({ label: basename(root), dir: join(root, '.sdlc', 'state'), main: true, repo })
  const wtRoot = join(root, '.claude', 'worktrees')
  if (existsSync(wtRoot)) {
    for (const wt of readdirSync(wtRoot)) sources.push({ label: basename(root), dir: join(wtRoot, wt, '.sdlc', 'state'), main: false, repo })
  }
}
const seen = new Set()
for (const { label, dir, main, repo } of sources) {
  if (!existsSync(dir)) {
    if (main) skipped.push(`${repo}: no .sdlc/state`)
    continue
  }
  const files = readdirSync(dir)
  // A change with a state document but no event record cannot be measured; name it so it is not missed.
  for (const md of files.filter((f) => /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.md$/.test(f))) {
    const n = md.replace(/\.md$/, '')
    if (main && !files.includes(`${n}.events.jsonl`) && !sources.some((o) => o.label === label && !o.main && existsSync(join(o.dir, `${n}.events.jsonl`)))) {
      const mtime = statSync(join(dir, md)).mtimeMs
      if (mtime >= sinceMs && mtime < untilMs) skipped.push(`${label}/${n}: no event record (state document only)`)
    }
  }
  for (const file of files.filter((f) => f.endsWith('.events.jsonl')).sort()) {
    const name = file.replace(/\.events\.jsonl$/, '')
    if (seen.has(`${label}/${name}`)) continue
    seen.add(`${label}/${name}`)
    const events = []
    for (const line of readFileSync(join(dir, file), 'utf8').split('\n')) {
      if (!line.trim()) continue
      try {
        const e = JSON.parse(line)
        const ms = Date.parse(e.ts)
        if (!Number.isNaN(ms)) events.push({ ...e, ms })
      } catch {
        // A line that is not JSON is left out; the count below shows how many events were read.
      }
    }
    if (!events.length) continue
    events.sort((a, b) => a.ms - b.ms)
    const start = events[0].ms
    const end = events[events.length - 1].ms
    if (start < sinceMs || start >= untilMs) continue

    let state = {}
    const stateFile = join(dir, `${name}.json`)
    if (existsSync(stateFile)) {
      try {
        state = JSON.parse(readFileSync(stateFile, 'utf8'))
      } catch {
        state = {}
      }
    }
    const fromName = (name.match(/^\d{4}-\d{2}-\d{2}-([sml])-/) || [])[1]
    const track = String(state.track || fromName || '?').toUpperCase()
    const stages = events.filter((e) => e.type === 'stage_entered')
    const reviewed = stages.some((e) => e.stage === 3)
    // A return is Review sending the change back with a failed gate. sdlc also moves 3 -> 2 with a
    // passing gate to apply nits and re-verify; those are counted apart, not as rework.
    const returns = stages.filter((e) => e.from === 3 && e.stage === 2 && e.gate === 'fail').length
    const reverifies = stages.filter((e) => e.from === 3 && e.stage === 2 && e.gate !== 'fail').length
    let gap = { ms: 0, at: null }
    for (let i = 1; i < events.length; i++) {
      const d = events[i].ms - events[i - 1].ms
      if (d > gap.ms) gap = { ms: d, at: events[i - 1].ms }
    }
    changes.push({
      repo: label,
      name,
      track,
      tool: state.tool || null,
      model: state.top_model || null,
      spend: state.spend ?? null,
      start,
      end,
      done: events.some((e) => e.type === 'feature_done'),
      elapsedH: hours(end - start),
      reviewed,
      returns,
      reverifies,
      verified: events.filter((e) => e.type === 'verified').length || (state.verified && state.verified.commit ? 1 : 0),
      blockers: events.filter((e) => e.type === 'blocker_raised').length,
      deviations: events.filter((e) => e.type === 'deviation_logged').length,
      gapH: hours(gap.ms),
      gapAt: gap.at,
      events: events.length,
    })
  }
}
changes.sort((a, b) => a.start - b.start)

const reviewedList = changes.filter((c) => c.reviewed)
const returned = reviewedList.filter((c) => c.returns > 0)
const byTrack = {}
for (const c of changes) byTrack[c.track] = (byTrack[c.track] || 0) + 1
const summary = {
  period: { since: local(sinceMs), until: untilMs === Infinity ? 'now' : local(untilMs), utcOffset: opt.offset },
  changes: changes.length,
  open: changes.filter((c) => !c.done).length,
  byTrack,
  reviewed: reviewedList.length,
  returnedToBuild: returned.length,
  returnedShare: reviewedList.length ? Math.round((returned.length / reviewedList.length) * 100) : null,
  medianElapsedH: median(changes.map((c) => c.elapsedH)),
  longestElapsed: changes.length ? [...changes].sort((a, b) => b.elapsedH - a.elapsedH)[0] : null,
  gapsOver3h: changes.filter((c) => c.gapH >= 3).length,
  blockers: changes.reduce((n, c) => n + c.blockers, 0),
  withSpend: changes.filter((c) => c.spend !== null).length,
  threePlusReturns: changes.filter((c) => c.returns >= 3).length,
  reverifies: changes.reduce((n, c) => n + c.reverifies, 0),
  skipped,
}

if (opt.json) {
  console.log(JSON.stringify({ summary, changes }, null, 2))
  process.exit(0)
}

const lines = []
lines.push(`# sdlc scorecard: ${summary.period.since} to ${summary.period.until} (UTC+${opt.offset})`)
lines.push('')
if (!changes.length) {
  lines.push('No change started in this period in the repos given.')
} else {
  lines.push('| Number | Value |')
  lines.push('|---|---|')
  lines.push(`| Changes started | ${summary.changes} (${Object.entries(byTrack).map(([k, v]) => `${k} ${v}`).join(', ')}) |`)
  lines.push(`| Still open | ${summary.open} |`)
  lines.push(`| Went through review | ${summary.reviewed} |`)
  lines.push(`| Returned to build after review (failed gate) | ${summary.returnedToBuild}${summary.returnedShare === null ? '' : ` (${summary.returnedShare}% of reviewed)`} |`)
  lines.push(`| Changes with 3 or more returns | ${summary.threePlusReturns} |`)
  lines.push(`| Re-verify after a passed review (nits) | ${summary.reverifies} |`)
  lines.push(`| Median elapsed, start to last event | ${summary.medianElapsedH} h |`)
  lines.push(`| Longest | ${summary.longestElapsed.elapsedH} h (${summary.longestElapsed.repo} ${summary.longestElapsed.name}) |`)
  lines.push(`| Changes with an idle gap of 3 h or more | ${summary.gapsOver3h} |`)
  lines.push(`| Blockers raised | ${summary.blockers} |`)
  lines.push(`| Changes with a recorded cost | ${summary.withSpend} of ${summary.changes} |`)
  lines.push('')
  lines.push('| Repo | Change | Track | Start | Elapsed h | Returns | Verified | Blockers | Deviations | Longest gap h (from) | Done |')
  lines.push('|---|---|---|---|---|---|---|---|---|---|---|')
  for (const c of changes) {
    lines.push(
      `| ${c.repo} | ${c.name} | ${c.track} | ${local(c.start)} | ${c.elapsedH} | ${c.reviewed ? c.returns : 'no review'} | ${c.verified} | ${c.blockers} | ${c.deviations} | ${c.gapH}${c.gapAt ? ` (${local(c.gapAt)})` : ''} | ${c.done ? 'yes' : 'no'} |`,
    )
  }
}
for (const s of skipped) lines.push('', `Skipped ${s}`)
console.log(lines.join('\n'))
