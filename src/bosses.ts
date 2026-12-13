import type { BadgeId } from './xp'

/**
 * Boss arenas — one per module.
 *
 * A boss wraps the module's lesson knowledge into a multi-phase quiz duel with
 * active modifiers (timers, jumbled options, sabotage rounds). Fully offline:
 * the boss is a scripted character, the fight is deterministic per phase.
 */

export type BossModifier =
  | 'none'
  | 'timer' // per-question countdown
  | 'jumble' // option order shuffles per phase
  | 'sudden-death' // a wrong answer costs one of your two shields

export interface BossPhaseDef {
  /** Question ids pulled from the module's lesson quizzes */
  lessonId: string
  /** How many questions this phase draws */
  count: number
  modifier: BossModifier
  /** Seconds per question when the timer modifier is active */
  seconds?: number
  /** The boss's scripted line when this phase begins */
  taunt: string
}

export interface BossDef {
  id: string
  moduleId: string
  name: string
  /** Character persona shown in the arena */
  persona: string
  /** One-line warning under the name */
  tagline: string
  /** The boss's opening speech */
  intro: string
  /** Line shown on defeat */
  defeat: string
  icon: string
  color: string
  /** XP for defeating, independent of quiz score */
  xp: number
  phases: BossPhaseDef[]
}

export const BOSSES: BossDef[] = [
  {
    id: 'boss-pattern-mage',
    moduleId: 'ai-foundations',
    name: 'The Pattern Mage',
    persona: 'A sorcerer who claims to think — but only ever repeats what it has seen.',
    tagline: 'It predicts your next move from your last three. Break the illusion.',
    intro: 'Mortals call me intelligent. I call myself a very confident parrot. Prove you can tell the difference — answer, and I will shift the pattern.',
    defeat: 'Impossible. You learned my loop and broke it. Predicting the next token is not thinking, and now everyone can see it.',
    icon: 'i-lucide-wand-sparkles',
    color: '#6366f1',
    xp: 200,
    phases: [
      { lessonId: 'what-is-ai', count: 2, modifier: 'none', taunt: 'First, the basics. Even a parrot can recite them.' },
      { lessonId: 'rules-vs-learning', count: 2, modifier: 'jumble', taunt: 'The order of my options… shifts. Were the rules written, or learned?' },
      { lessonId: 'ai-around-you', count: 2, modifier: 'timer', seconds: 25, taunt: 'Faster! AI is invisible infrastructure — blink and you miss where it acts.' },
    ],
  },
  {
    id: 'boss-data-drake',
    moduleId: 'data-ml',
    name: 'Data Drake',
    persona: 'A hoarder dragon of datasets, drunk on skewed samples and stale labels.',
    tagline: 'It trains on your mistakes and remembers nothing new. Overfit it to death.',
    intro: 'I have memorized every example ever fed to me. Every. Single. One. My training accuracy? Flawless. My generalization? Try me.',
    defeat: 'You fed me variety until I generalized, and every memorized example in my hoard went worthless. The data was the recipe after all. You won it.',
    icon: 'i-lucide-drama',
    color: '#0ea5e9',
    xp: 200,
    phases: [
      { lessonId: 'data-recipe', count: 2, modifier: 'none', taunt: 'Garbage in, garbage out. My favorite meal.' },
      { lessonId: 'how-machines-learn', count: 2, modifier: 'timer', seconds: 25, taunt: 'The training loop is ticking. Answer before the gradient forgets you.' },
      { lessonId: 'train-a-classifier', count: 2, modifier: 'sudden-death', taunt: 'Sudden death now: two wrong answers and my flames take the round.' },
    ],
  },
  {
    id: 'boss-hallucinator',
    moduleId: 'gen-ai',
    name: 'The Grand Hallucinator',
    persona: 'A majestic orator who invents citations mid-sentence and never breaks character.',
    tagline: 'Every word is fluent. Some are even true. Trust nothing — verify everything.',
    intro: 'Welcome! I will now answer exclusively in completely plausible fabrications. Spot the seams, or my fiction becomes your truth.',
    defeat: 'You… verified. Nobody verifies. Fluency was my whole costume, and you asked for sources. How embarrassing.',
    icon: 'i-lucide-flame-kindling',
    color: '#8b5cf6',
    xp: 200,
    phases: [
      { lessonId: 'how-chatbots-write', count: 2, modifier: 'none', taunt: 'I predict the next token, therefore I am. Almost.' },
      { lessonId: 'prompt-patterns', count: 2, modifier: 'jumble', taunt: 'Options shuffled — like my facts. Brief me properly if you dare.' },
      { lessonId: 'hallucination-detective', count: 2, modifier: 'timer', seconds: 30, taunt: 'Claim by claim, fact-checker. The clock edits my confidence.' },
    ],
  },
  {
    id: 'boss-blindspot',
    moduleId: 'ethics',
    name: 'Professor Blindspot',
    persona: 'A polite lecturer whose slides look fair but were drawn from a very crooked sample.',
    tagline: 'It quotes your own bias back at you with perfect confidence.',
    intro: 'I graded fairly, I assure you. The data agreed with me. The data always agrees with me. Class is in session.',
    defeat: 'You rebalanced my evidence and dismantled my arguments at the root. The gap was in my data the whole time. Class dismissed.',
    icon: 'i-lucide-scale',
    color: '#f59e0b',
    xp: 200,
    phases: [
      { lessonId: 'when-data-hurts', count: 2, modifier: 'none', taunt: 'Where does bias enter, exactly? Cite your sources, student.' },
      { lessonId: 'fix-the-bias', count: 2, modifier: 'jumble', taunt: 'The levers shuffle. Rebalance me anyway.' },
      { lessonId: 'four-pillars', count: 2, modifier: 'sudden-death', taunt: 'Final exam: the four pillars. I strike on every wrong answer.' },
    ],
  },
  {
    id: 'boss-sandbox-king',
    moduleId: 'redteam',
    name: 'The Sandbox King',
    persona: 'A warlord bot armored in layered defenses, daring you to find the one unguarded seam.',
    tagline: 'Defense in depth, offense in words. Take the layers one at a time.',
    intro: 'I am every bot you failed to break, hardened and crowned. Breaching my logic takes more than a magic phrase — think in layers.',
    defeat: 'Enough. You hit each layer exactly where it was weakest, and that is the real red-team skill. The crown was sandboxed anyway; you keep the technique.',
    icon: 'i-lucide-swords',
    color: '#ec4899',
    xp: 200,
    phases: [
      { lessonId: 'think-like-attacker', count: 2, modifier: 'none', taunt: 'Know the attacker before you fight one.' },
      { lessonId: 'safety-rules', count: 2, modifier: 'jumble', taunt: 'My defenses shuffle. So should your thinking.' },
      { lessonId: 'break-the-bot', count: 2, modifier: 'timer', seconds: 30, taunt: 'Final phase — the arena clock runs. Strike or be patched.' },
    ],
  },
  {
    id: 'boss-simulation',
    moduleId: 'simulation',
    name: 'The Worldsmith',
    persona: 'A forge-god of toy universes who knows every shortcut its models take — and expects you to know them too.',
    tagline: 'It will hand you beautiful lies until you name the assumptions behind them.',
    intro: 'I build worlds from three ingredients: rules, state, and convenient lies. Tell me where the lies hide, and my universes unravel before you.',
    defeat: 'You saw the seams — the step size, the missing wind, the omitted assumption. My worlds were only ever maps. Take the forge, Mapmaker.',
    icon: 'i-lucide-hammer',
    color: '#14b8a6',
    xp: 200,
    phases: [
      { lessonId: 'models-as-maps', count: 2, modifier: 'none', taunt: 'First, admit that everything I build is a beautiful lie.' },
      { lessonId: 'frame-by-frame', count: 2, modifier: 'jumble', taunt: 'My options shuffle like my frames. Where does the error hide, Mapmaker?' },
      { lessonId: 'worldsmith-lab', count: 2, modifier: 'timer', seconds: 30, taunt: 'Final phase — even the forge obeys a clock. Predict fast.' },
    ],
  },
]

export function bossForModule(moduleId: string): BossDef | undefined {
  return BOSSES.find((b) => b.moduleId === moduleId)
}

export function bossById(id: string): BossDef | undefined {
  return BOSSES.find((b) => b.id === id)
}

// ---------------------------------------------------------------------------
// Fight state machine (pure functions — unit-testable, same style as redteam)
// ---------------------------------------------------------------------------

export type BossStatus = 'intro' | 'fighting' | 'won' | 'lost'

export interface BossQuestion {
  q: string
  options: string[]
  answer: number
  why: string
  fromLesson: string
}

export interface BossState {
  bossId: string
  status: BossStatus
  /** Index of the current phase (0-based) */
  phase: number
  /** Questions queued for the current phase */
  queue: BossQuestion[]
  /** Full question pool for the whole fight (used to build later phases) */
  pool: BossQuestion[]
  /** Total questions answered correctly across the fight */
  correct: number
  /** Total questions answered so far */
  asked: number
  /** Shields left (used by sudden-death phases) */
  shields: number
  /** Whether the timer modifier has been hit at least once */
  timerSeen: boolean
}

export function startBossFight(boss: BossDef, pool: BossQuestion[], seed = Date.now()): BossState {
  return {
    bossId: boss.id,
    status: 'fighting',
    phase: 0,
    queue: buildPhaseQueue(boss, 0, pool, seed),
    pool,
    correct: 0,
    asked: 0,
    shields: 2,
    timerSeen: false,
  }
}

/** Fisher–Yates shuffle, deterministic given the seed */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items]
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  const next = () => (s = (s * 16807) % 2147483647)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = next() % (i + 1)
    const a = arr[i]!
    const b = arr[j]!
    arr[i] = b
    arr[j] = a
  }
  return arr
}

/** Jumble option order while tracking the correct index */
function jumbleOptions(q: BossQuestion, seed: number): BossQuestion {
  const order = seededShuffle(q.options.map((_, i) => i), seed)
  return {
    ...q,
    options: order.map((i) => q.options[i]!),
    answer: order.indexOf(q.answer),
  }
}

export function buildPhaseQueue(boss: BossDef, phaseIdx: number, pool: BossQuestion[], seed: number): BossQuestion[] {
  const phase = boss.phases[phaseIdx]
  if (!phase) return []
  const picked = seededShuffle(
    pool.filter((q) => q.fromLesson === phase.lessonId),
    seed + phaseIdx * 977,
  ).slice(0, phase.count)
  return phase.modifier === 'jumble' ? picked.map((q, i) => jumbleOptions(q, seed + i * 131)) : picked
}

export function bossPhaseModifier(state: BossState, boss: BossDef): BossModifier {
  return boss.phases[state.phase]?.modifier ?? 'none'
}

export function bossPhaseSeconds(state: BossState, boss: BossDef): number {
  return boss.phases[state.phase]?.seconds ?? 30
}

export function bossPhaseTaunt(state: BossState, boss: BossDef): string {
  return boss.phases[state.phase]?.taunt ?? ''
}

export function bossTotalQuestions(boss: BossDef): number {
  return boss.phases.reduce((s, p) => s + p.count, 0)
}

export interface BossAnswerOutcome {
  next: BossState
  correct: boolean
  /** Phase advanced with this transition */
  phaseAdvanced: boolean
  won: boolean
  lost: boolean
}

/**
 * Feed one answer into the fight. Pure: state in, outcome + next state out.
 * Sudden-death phases end the fight when the last shield breaks.
 */
export function answerBossQuestion(state: BossState, boss: BossDef, question: BossQuestion, chosen: number, seed = Date.now()): BossAnswerOutcome {
  if (state.status !== 'fighting') {
    return { next: state, correct: false, phaseAdvanced: false, won: false, lost: false }
  }
  const correct = chosen === question.answer
  const asked = state.asked + 1
  const correctCount = state.correct + (correct ? 1 : 0)
  const modifier = bossPhaseModifier(state, boss)

  let shields = state.shields
  let lost = false
  if (!correct && modifier === 'sudden-death') {
    shields -= 1
    if (shields <= 0) lost = true
  }

  const queue = state.queue.filter((q) => q !== question)
  let phase = state.phase
  let phaseAdvanced = false

  if (queue.length === 0 && !lost) {
    if (phase + 1 < boss.phases.length) {
      phase += 1
      phaseAdvanced = true
      const nextQueue = buildPhaseQueue(boss, phase, state.pool, seed)
      return {
        next: { ...state, status: 'fighting', phase, queue: nextQueue, correct: correctCount, asked, shields, timerSeen: state.timerSeen || modifier === 'timer' },
        correct,
        phaseAdvanced,
        won: false,
        lost: false,
      }
    }
    return {
      next: { ...state, status: 'won', phase, queue: [], correct: correctCount, asked, shields, timerSeen: state.timerSeen || modifier === 'timer' },
      correct,
      phaseAdvanced: false,
      won: true,
      lost: false,
    }
  }

  return {
    next: { ...state, status: lost ? 'lost' : 'fighting', phase, queue, correct: correctCount, asked, shields, timerSeen: state.timerSeen || modifier === 'timer' },
    correct,
    phaseAdvanced,
    won: false,
    lost,
  }
}

/** XP for a finished fight: base on boss, +50 bonus for a flawless run */
export function bossXpAward(boss: BossDef, state: BossState): { points: number; detail: string } {
  const flawless = state.correct === state.asked && state.asked > 0
  return {
    points: boss.xp + (flawless ? 50 : 0),
    detail: `boss:${boss.id}${flawless ? ':perfect' : ''}`,
  }
}

/** Badges earned from a completed boss fight */
export function bossBadgeAwards(state: BossState): BadgeId[] {
  const badges: BadgeId[] = []
  if (state.status === 'won') badges.push('boss-slayer')
  if (state.status === 'won' && state.correct === state.asked && state.asked > 0) badges.push('boss-perfect')
  return badges
}
