import { levelInfo, type BadgeId } from './xp'
import { TOTAL_LESSONS } from './curriculum'

/** How many XP each kind of achievement is worth */
export const XP_REWARDS = {
  lesson: 50,
  quiz: 60,
  quizBonus: 40, // added on a perfect score
  lab: 100,
  activity: 40, // per read-lesson mini-activity, perfect on first grade
  redteam: 150, // per successful breach
  boss: 200, // per defeated boss (+50 flawless bonus, applied as one event)
  bossPerfect: 50,
  arcadeWin: 80,
  arcadeBonus: 40, // par in Prompt Golf or a 7 streak in Bot or Not
  reflect: 25, // journal check-in, once per calendar day
  mission: 120, // complete a CyberAI Mission campaign with a team
  arenaWin: 150, // defeat a live Arena boss with a team
  arenaPerfect: 50, // …without anyone going down
  bossmanVictory: 120, // complete an Operation Bossman campaign
} as const

/**
 * Every kind of XP event the portal records, as a runtime list so that stored
 * and imported data can be checked against it rather than trusted. The type is
 * derived from the list, so the two cannot drift apart.
 */
export const XP_KINDS = [
  'lesson', 'quiz', 'lab', 'redteam', 'boss', 'arcade', 'reflect', 'mission', 'arena', 'bossman',
] as const

export type XpKind = (typeof XP_KINDS)[number]

/** Is this string an XP kind this build knows how to display? */
export function isXpKind(value: unknown): value is XpKind {
  return typeof value === 'string' && (XP_KINDS as readonly string[]).includes(value)
}

export interface XpEvent {
  /** ISO date the event happened, e.g. 2026-09-10 */
  date: string
  kind: XpKind
  points: number
  /** Optional detail: lessonId, labId, or redteam detail like "breach:login_bypass" */
  detail?: string
}

export interface BadgeRecord {
  id: BadgeId
  /** ISO date the badge was earned */
  earnedOn: string
}

export interface Progress {
  totalXp: number
  level: number
  rank: string
  /** 0..1 progress through the current level */
  levelProgress: number
  streak: number
  badges: BadgeRecord[]
}

/** Monday-based week start of an ISO date string */
export function weekStart(date: string): string {
  const d = new Date(date + 'T00:00:00Z')
  const day = d.getUTCDay() // 0 = Sunday
  const diff = (day + 6) % 7 // days since Monday
  d.setUTCDate(d.getUTCDate() - diff)
  return d.toISOString().slice(0, 10)
}

export function addDays(date: string, days: number): string {
  const d = new Date(date + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/**
 * Consecutive-day streak where each calendar week (Mon–Sun) forgives at most
 * one missed day. A streak is currently dead if, since the last learning day,
 * any completed week already needed more than its one grace day.
 * Today never counts as a miss — the student can still keep it alive.
 */
export function computeStreak(dates: string[], today: string): number {
  if (dates.length === 0) return 0
  const learned = new Set(dates.filter((d) => d <= today))
  if (learned.size === 0) return 0
  const sorted = [...learned].sort()
  const earliest = sorted[0]!
  const latest = sorted[sorted.length - 1]!

  // Is the chain already broken by misses between the last activity and today?
  const forwardGrace = new Map<string, number>()
  let probe = addDays(latest, 1)
  while (probe <= today) {
    if (probe !== today) {
      const w = weekStart(probe)
      const used = forwardGrace.get(w) ?? 0
      if (used >= 1) return 0 // second miss in one week => streak over
      forwardGrace.set(w, used + 1)
    }
    probe = addDays(probe, 1)
  }

  // Walk backwards over the surviving chain, forgiving at most one miss per week
  let streak = 0
  const backwardGrace = new Set<string>()
  let d = latest
  while (d >= earliest) {
    if (learned.has(d)) {
      streak++
    } else {
      const w = weekStart(d)
      if (backwardGrace.has(w)) break
      backwardGrace.add(w)
    }
    d = addDays(d, -1)
  }
  return streak
}

/** Best (highest) XP awarded per quiz, keyed by lesson id */
export function bestQuizScores(events: XpEvent[]): Map<string, number> {
  const best = new Map<string, number>()
  for (const e of events) {
    if (e.kind === 'quiz' && e.detail) {
      best.set(e.detail, Math.max(best.get(e.detail) ?? 0, e.points))
    }
  }
  return best
}

const BADGE_ORDER: BadgeId[] = [
  'first-steps', 'streak-3', 'streak-7', 'quiz-ace',
  'hallucination-sleuth', 'guardian', 'data-curator', 'bias-hunter',
  'red-team-victor', 'module-master', 'boss-slayer', 'boss-perfect',
  'arcade-regular', 'arcade-ace', 'world-builder', 'reflector', 'mission-crew',
  'arena-ace',
  'bossman-slayer',
]

export function earnedBadges(events: XpEvent[], today: string): BadgeRecord[] {
  const out: BadgeRecord[] = []
  const push = (id: BadgeId, when: string) => {
    if (!out.some((b) => b.id === id)) out.push({ id, earnedOn: when })
  }

  const streak = computeStreak(events.map((e) => e.date), today)
  const lessonIds = new Set(events.filter((e) => e.kind === 'lesson' && e.detail).map((e) => e.detail!))
  const perfectQuiz = [...bestQuizScores(events).values()].some(
    (p) => p >= XP_REWARDS.quiz + XP_REWARDS.quizBonus,
  )
  const labIds = new Set(events.filter((e) => e.kind === 'lab' && e.detail).map((e) => e.detail!))
  const breached = events.some((e) => e.kind === 'redteam' && e.detail?.startsWith('breach:'))
  const defensesEnabled = new Set(
    events.filter((e) => e.kind === 'redteam' && e.detail?.startsWith('defense:')).map((e) => e.detail!.slice('defense:'.length)),
  )
  const bossWins = new Set(events.filter((e) => e.kind === 'boss' && e.detail?.startsWith('boss:')).map((e) => e.detail!))
  const arcadeDetails = new Set(events.filter((e) => e.kind === 'arcade' && e.detail).map((e) => e.detail!))
  // Reflection journal: entries themselves never leave the device — only a
  // once-per-day "journal:<date>" signal arrives, which is all we count.
  const reflectDays = new Set(
    events.filter((e) => e.kind === 'reflect' && e.detail?.startsWith('journal:')).map((e) => e.detail!),
  )
  const arenaWins = new Set(
    events.filter((e) => e.kind === 'arena' && e.detail?.startsWith('arena:win:')).map((e) => e.detail!),
  )
  const bossmanWins = events.filter((e) => e.kind === 'bossman' && e.detail === 'bossman:victory').length
  const earliest = events.length ? events.map((e) => e.date).sort()[0]! : today

  if (events.length > 0) push('first-steps', earliest)
  if (streak >= 3) push('streak-3', today)
  if (streak >= 7) push('streak-7', today)
  if (perfectQuiz) push('quiz-ace', today)
  if (lessonIds.has('hallucination-detective')) push('hallucination-sleuth', today)
  // Finishing every lesson in the portal masters every module
  if (lessonIds.size >= TOTAL_LESSONS) push('module-master', today)
  // Guardian: complete the Safety Rules lesson OR enable 3 defenses in the arena
  if (lessonIds.has('safety-rules') || defensesEnabled.size >= 3) push('guardian', today)
  if (labIds.has('classifier')) push('data-curator', today)
  if (labIds.has('bias')) push('bias-hunter', today)
  if (labIds.has('simulation')) push('world-builder', today)
  if (breached) push('red-team-victor', today)
  if (bossWins.size > 0) push('boss-slayer', today)
  if (bossWins.has('perfect') || [...bossWins].some((d) => d.endsWith(':perfect'))) push('boss-perfect', today)
  if (arcadeDetails.size > 0) push('arcade-regular', today)
  if (arcadeDetails.has('prompt-golf:par') || arcadeDetails.has('bot-or-not:streak')) push('arcade-ace', today)
  if (reflectDays.size >= 5) push('reflector', today)
  if (events.some((e) => e.kind === 'mission' && e.detail?.startsWith('mission:'))) push('mission-crew', today)
  if (arenaWins.size > 0) push('arena-ace', today)
  if (bossmanWins > 0) push('bossman-slayer', today)
  return out.sort((a, b) => BADGE_ORDER.indexOf(a.id) - BADGE_ORDER.indexOf(b.id))
}

export function progressFromEvents(events: XpEvent[], today: string): Progress {
  const totalXp = events.reduce((s, e) => s + e.points, 0)
  const li = levelInfo(totalXp)
  const streak = computeStreak(events.map((e) => e.date), today)
  return {
    totalXp,
    level: li.level,
    rank: li.rank,
    levelProgress: li.maxed ? 1 : li.span > 0 ? li.currentXp / li.span : 1,
    streak,
    badges: earnedBadges(events, today),
  }
}
