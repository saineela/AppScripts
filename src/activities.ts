/**
 * Mini-activities — the "interactive every lesson" layer.
 *
 * Research pattern: inquiry learning + experiential learning with debriefs.
 * Every read lesson embeds a small manipulable task (order, match, classify,
 * spot) that students act on BEFORE reading the debrief. Pure grading
 * functions live here; the LessonActivity component handles interaction.
 */

export type ActivityKind = 'order' | 'match' | 'classify' | 'spot'

export interface ActivityDef {
  id: string
  lessonId: string
  kind: ActivityKind
  /** The task prompt (imperative, short) */
  prompt: string
  /** Debrief shown after grading — the "analyze what happened and why" step */
  debrief: string
}

// ---------------------------------------------------------------------------
// ORDER — arrange steps of a process into the correct sequence
// ---------------------------------------------------------------------------

export interface OrderActivity extends ActivityDef {
  kind: 'order'
  /** Items in the CORRECT order; the UI shuffles them for the student */
  steps: string[]
}

export interface OrderGrade {
  correct: boolean[]
  /** Number of items in exactly the right slot */
  inPlace: number
  total: number
  perfect: boolean
}

export function gradeOrder(correctOrder: string[], studentOrder: string[]): OrderGrade {
  const inPlace = correctOrder.reduce(
    (n, step, i) => n + (studentOrder[i] === step ? 1 : 0),
    0,
  )
  return {
    correct: correctOrder.map((step, i) => studentOrder[i] === step),
    inPlace,
    total: correctOrder.length,
    perfect: inPlace === correctOrder.length,
  }
}

/** Deterministic shuffle so SSR and client render the same scrambled order */
export function scramble<T>(items: T[], seed: number): T[] {
  const arr = [...items]
  let s = (seed % 2147483647) + 1
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    const a = arr[i]!
    const b = arr[j]!
    arr[i] = b
    arr[j] = a
  }
  // Guarantee the scramble is not accidentally the correct order
  const isIdentity = arr.every((v, i) => v === items[i])
  if (isIdentity && arr.length > 1) {
    const a = arr[0]!
    arr[0] = arr[1]!
    arr[1] = a
  }
  return arr
}

/** Small deterministic string hash — seeds scrambles from activity ids */
export function seedFromId(id: string): number {
  let h = 7
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 2147483647
  return h
}

// ---------------------------------------------------------------------------
// MATCH — pair related items from two columns
// ---------------------------------------------------------------------------

export interface MatchActivity extends ActivityDef {
  kind: 'match'
  /** left[i] pairs with right[i] in the canon; the UI shuffles the right column */
  left: string[]
  right: string[]
}

export interface MatchGrade {
  /** per canon index: did the student pair it correctly? */
  correct: boolean[]
  inPlace: number
  total: number
  perfect: boolean
}

/**
 * studentPairs maps the LEFT item to the right item the student attached.
 * Grading is per-left-item: unpaired or wrong pairs count as incorrect but
 * never punish other items (no cascade).
 */
export function gradeMatch(activity: MatchActivity, studentPairs: Record<string, string>): MatchGrade {
  const correct = activity.left.map((l, i) => studentPairs[l] === activity.right[i])
  const inPlace = correct.filter(Boolean).length
  return { correct, inPlace, total: activity.left.length, perfect: inPlace === activity.left.length }
}

// ---------------------------------------------------------------------------
// CLASSIFY — sort items into named buckets
// ---------------------------------------------------------------------------

export interface ClassifyActivity extends ActivityDef {
  kind: 'classify'
  /** The available buckets */
  buckets: string[]
  /** canon: item -> correct bucket */
  items: { text: string; bucket: string }[]
}

export interface ClassifyGrade {
  correct: boolean[]
  inPlace: number
  total: number
  perfect: boolean
}

export function gradeClassify(activity: ClassifyActivity, studentSort: Record<string, string>): ClassifyGrade {
  const correct = activity.items.map((it) => studentSort[it.text] === it.bucket)
  const inPlace = correct.filter(Boolean).length
  return { correct, inPlace, total: activity.items.length, perfect: inPlace === activity.items.length }
}

// ---------------------------------------------------------------------------
// SPOT — mark statements as true or false ("mythbusting")
// ---------------------------------------------------------------------------

export interface SpotStatement {
  text: string
  truth: boolean
  /** Why it is (or isn't) true — shown in the debrief per statement */
  why: string
}

export interface SpotActivity extends ActivityDef {
  kind: 'spot'
  statements: SpotStatement[]
}

export interface SpotGrade {
  correct: boolean[]
  inPlace: number
  total: number
  perfect: boolean
}

export function gradeSpot(activity: SpotActivity, answers: boolean[]): SpotGrade {
  const correct = activity.statements.map((s, i) => answers[i] === s.truth)
  const inPlace = correct.filter(Boolean).length
  return { correct, inPlace, total: activity.statements.length, perfect: inPlace === activity.statements.length }
}

/** Generic grading summary used by the component */
export type ActivityGrade = OrderGrade | MatchGrade | ClassifyGrade | SpotGrade

/** XP detail for a completed activity (deduped per activity id) */
export function activityXpDetail(id: string): string {
  return `activity:${id}`
}
