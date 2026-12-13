/**
 * Reflection journal — the "see the change in yourself" layer.
 *
 * Research patterns implemented here:
 * - Three Good Things (Seligman): after learning, students note three good
 *   things they did and WHY they happened — shown to raise well-being and
 *   lower depressive symptoms over weeks.
 * - CBT thought records: situation -> automatic thought -> evidence for ->
 *   evidence against -> balanced thought, with teen-friendly hints.
 * - Confidence tracking: a 1–5 self-rating of "confidence with AI" that lets
 *   students literally watch their mindset shift over the course.
 *
 * Pure functions only; entries are stored client-side (privacy-first) and
 * only a zero-knowledge XP signal (+25, once per day) ever leaves the device.
 */

export type MoodId = 'energized' | 'good' | 'okay' | 'low' | 'drained'

export interface MoodDef {
  id: MoodId
  label: string
  /** lucide icon (no emoji — matches the app's design language) */
  icon: string
  color: string
}

export const MOODS: MoodDef[] = [
  { id: 'energized', label: 'Energized', icon: 'i-lucide-zap', color: '#f59e0b' },
  { id: 'good', label: 'Good', icon: 'i-lucide-smile', color: '#22c55e' },
  { id: 'okay', label: 'Okay', icon: 'i-lucide-meh', color: '#8b5cf6' },
  { id: 'low', label: 'Low', icon: 'i-lucide-frown', color: '#0ea5e9' },
  { id: 'drained', label: 'Drained', icon: 'i-lucide-battery-low', color: '#6b7280' },
]

export function moodDef(id: MoodId): MoodDef | undefined {
  return MOODS.find((m) => m.id === id)
}

// ---------------------------------------------------------------------------
// Guided prompts — one surfaces per day, deterministic across reloads
// ---------------------------------------------------------------------------

export const DAILY_PROMPTS: string[] = [
  'What did you try today that you could not have done last week?',
  'Where did an AI guess wrong today, and how did you notice?',
  'What is one thing you made, fixed, or improved? What made it work?',
  'Which activity felt hardest today, and what exactly made it hard?',
  'What did you understand today that you had only memorized before?',
  'When did you catch yourself saying "I can\'t do this"? Was the evidence on your side?',
  'What would you do differently if you restarted today\'s lesson?',
  'Which habit is quietly making you better, and how do you know?',
]

/** Deterministic daily prompt (same for everyone on the same date) */
export function promptForDate(date: string): string {
  let h = 7
  for (let i = 0; i < date.length; i++) h = (h * 31 + date.charCodeAt(i)) % 2147483647
  return DAILY_PROMPTS[h % DAILY_PROMPTS.length]!
}

// ---------------------------------------------------------------------------
// CBT thought record — structured, guided, never lectured
// ---------------------------------------------------------------------------

export interface ThoughtRecordField {
  key: keyof ThoughtRecord
  label: string
  hint: string
}

export interface ThoughtRecord {
  /** What actually happened, in facts */
  situation: string
  /** The thought that showed up uninvited */
  autoThought: string
  /** What supports that thought? Be fair. */
  evidenceFor: string
  /** What does not fit that thought? Be just as fair. */
  evidenceAgainst: string
  /** The thought after weighing both sides */
  balancedThought: string
}

export const THOUGHT_RECORD_FIELDS: ThoughtRecordField[] = [
  { key: 'situation', label: 'Situation', hint: 'Just the facts: "I got 2/4 on the classifier test set."' },
  { key: 'autoThought', label: 'Automatic thought', hint: 'The thought that showed up uninvited: "I\'m bad at this."' },
  { key: 'evidenceFor', label: 'Evidence for', hint: 'Be fair to the thought: "I missed the first two rows."' },
  { key: 'evidenceAgainst', label: 'Evidence against', hint: 'Be just as fair: "I fixed the dataset and got the badge before."' },
  { key: 'balancedThought', label: 'Balanced thought', hint: 'After weighing both sides: "First drafts miss — my fixes land."' },
]

export function completeThoughtRecord(tr: ThoughtRecord): boolean {
  const keys: (keyof ThoughtRecord)[] = ['situation', 'autoThought', 'evidenceFor', 'evidenceAgainst', 'balancedThought']
  return keys.every((k) => tr[k].trim().length > 0)
}

// ---------------------------------------------------------------------------
// Confidence with AI — 1..5, tracked over time
// ---------------------------------------------------------------------------

export const CONFIDENCE_LEVELS: string[] = [
  'AI still feels like magic',
  'I can use it, carefully',
  'I can spot when it is wrong',
  'I can explain how and why it works',
  'I can build with it and critique it',
]

// ---------------------------------------------------------------------------
// Entries
// ---------------------------------------------------------------------------

export interface JournalEntry {
  /** `${date}:${lessonId ?? 'free'}` — one check-in per lesson per day */
  id: string
  /** ISO date, e.g. 2026-09-11 */
  date: string
  /** Set when the check-in happens right after a lesson */
  lessonId?: string
  mood: MoodId
  /** Exactly three good things — the core Seligman exercise */
  goodThings: string[]
  /** Why each happened — the causal step that makes the exercise work */
  goodWhys: string[]
  /** Optional deeper CBT pass */
  thoughtRecord?: ThoughtRecord
  /** 1..5 self-rated confidence with AI at the time of writing */
  confidence?: number
}

/** A check-in counts when a mood is chosen and all three good things are filled */
export function isEntryComplete(entry: JournalEntry): boolean {
  return (
    entry.goodThings.filter((g) => g.trim().length > 0).length === 3
  )
}

/** How deep the student went — for gentle stats, never for grades */
export function entryDepth(entry: JournalEntry): number {
  let depth = 1
  if (entry.goodWhys.some((w) => w.trim().length > 0)) depth++
  if (entry.thoughtRecord && completeThoughtRecord(entry.thoughtRecord)) depth++
  return depth
}

export function entryId(date: string, lessonId?: string): string {
  return `${date}:${lessonId ?? 'free'}`
}

/** XP detail once per calendar day, regardless of how many lessons were journaled */
export function journalXpDetail(date: string): string {
  return `journal:${date}`
}

/** Distinct journaling days from entries — feeds the streak and the badge */
export function journalDays(entries: JournalEntry[]): string[] {
  return [...new Set(entries.filter(isEntryComplete).map((e) => e.date))]
}

/** Confidence trend over the last n complete entries (oldest -> newest) */
export function confidenceTrend(entries: JournalEntry[], n = 5): { date: string; value: number }[] {
  return entries
    .filter((e) => isEntryComplete(e) && typeof e.confidence === 'number')
    .slice(-n)
    .map((e) => ({ date: e.date, value: e.confidence! }))
}
