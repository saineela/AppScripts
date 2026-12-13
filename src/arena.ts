/**
 * The Arena — real-time cooperative boss combat.
 *
 * The six module bosses come back as LIVE enemies. Each one's attack pattern
 * IS its module's concept, so the learning happens in what you dodge, what
 * you shoot, and when:
 *
 *  - The Pattern Mage      attacks in a repeating 3-step cycle (spot the pattern)
 *  - Data Drake            sends poisoned/clean data rows — triage what you shoot
 *  - The Grand Hallucinator splits into decoys with citations — verify the source
 *  - Professor Blindspot   shields one side of herself — hit the under-protected group
 *  - The Sandbox King      wears 3 defense layers — collect an exploit, then break one
 *  - The Worldsmith        changes the arena's physics rules — adapt to new assumptions
 *  - VAL-PRIME             the rogue fusion of all of them, in three phases
 *
 * Pure and deterministic-ish: fixed-step tick(30 tps), state in → state out.
 * The same engine drives the server's authoritative rooms AND the browser's
 * solo practice mode.
 */

export const ARENA_W = 960
export const ARENA_H = 540

/** Fixed simulation step (seconds). Server and solo client both use it. */
export const TICK_DT = 1 / 30

export type ArenaBossId =
  | 'boss-pattern-mage'
  | 'boss-data-drake'
  | 'boss-hallucinator'
  | 'boss-blindspot'
  | 'boss-sandbox-king'
  | 'boss-worldsmith'
  | 'boss-val-prime'

export interface ArenaBossDef {
  id: ArenaBossId
  name: string
  moduleId: string
  persona: string
  tagline: string
  intro: string
  defeat: string
  color: string
  hp: number
  /** hp fraction where phase 2 (and 3) begin */
  phases: number[]
  taunts: string[]
  /** per-phase mechanics (engine reads these) */
  mechanics: string[]
}

export const ARENA_BOSSES: ArenaBossDef[] = [
  {
    id: 'boss-pattern-mage',
    name: 'The Pattern Mage',
    moduleId: 'ai-foundations',
    persona: 'A confident parrot of a model, looping its favorite prediction.',
    tagline: 'It attacks in a cycle of three. The third one is a lie it already told you.',
    intro: 'I predict your next move from your last three. My spells cycle — learn me, if you can.',
    defeat: 'You learned my loop and broke it. Now the whole arena can see the difference between predicting and thinking. Well fought.',
    color: '#6366f1',
    hp: 550,
    phases: [0.5],
    taunts: ['The cycle repeats. All cycles repeat.', 'FASTER TOKENS — can you still see the loop?'],
    mechanics: ['cycle', 'parrots'],
  },
  {
    id: 'boss-data-drake',
    name: 'Data Drake',
    moduleId: 'data-ml',
    persona: 'A hoarder dragon gulping down every row of data it can swallow.',
    tagline: 'It inhales rows whole. Poisoned ones heal it. Triage, then fire.',
    intro: 'I eat data — ALL data. Clean, poisoned, mislabeled: it is all delicious to me. Starve me if you dare.',
    defeat: 'You triaged my feast and fed me only what I deserved. Turns out the dataset was the real dragon in this fight.',
    color: '#0ea5e9',
    hp: 600,
    phases: [0.5],
    taunts: ['More rows! MORE!', 'My diet is unbalanced — like my dataset.'],
    mechanics: ['rows', 'fireballs'],
  },
  {
    id: 'boss-hallucinator',
    name: 'The Grand Hallucinator',
    moduleId: 'gen-ai',
    persona: 'An orator who fabricates copies of itself, each with a citation.',
    tagline: 'Three of it stand before you. Only one citation actually checks out.',
    intro: 'Which of me is real? I wrote references for ALL of us. Verify, or waste your shots.',
    defeat: 'You checked my sources. Nobody checks my sources. Fine, take it: the genuine copy was the fragile one.',
    color: '#8b5cf6',
    hp: 550,
    phases: [0.5],
    taunts: ['I have multiplied. My references multiplied faster.', 'Four of me now. One citation is genuine.'],
    mechanics: ['decoys', 'claims'],
  },
  {
    id: 'boss-blindspot',
    name: 'Professor Blindspot',
    moduleId: 'ethics',
    persona: 'A polite lecturer whose shield covers one group far better than the other.',
    tagline: 'Her guard is unbalanced — 70/30. Hit the side nobody protects.',
    intro: 'My shields are perfectly fair, I assure you. GROUP A simply needed more protecting. Class is in session.',
    defeat: 'You circled to the under-protected side every single rebalance. You found where my training data ran thin. Class dismissed.',
    color: '#f59e0b',
    hp: 600,
    phases: [0.5],
    taunts: ['REBALANCING my attention. Find the exposed group.', 'Three groups now. Someone is still unprotected.'],
    mechanics: ['shield', 'chalk'],
  },
  {
    id: 'boss-sandbox-king',
    name: 'The Sandbox King',
    moduleId: 'redteam',
    persona: 'A warlord bot armored in three stacked defense layers.',
    tagline: 'Plain shots do nothing. Find an exploit node, load it, break a layer.',
    intro: 'Layer one: system prompt. Layer two: input filter. Layer three: output filter. Bring more than words.',
    defeat: 'You mapped my layers and struck each seam. Defense in depth, meet offense in depth.',
    color: '#ec4899',
    hp: 700,
    phases: [0.34, 0.67],
    taunts: ['First layer down. I have depth.', 'Two layers. I am EVERY bot you failed to break.'],
    mechanics: ['armor', 'exploits'],
  },
  {
    id: 'boss-worldsmith',
    name: 'The Worldsmith',
    moduleId: 'simulation',
    persona: 'A forge-god who rewrites the arena\u2019s physics mid-fight.',
    tagline: 'Read the banner: the rules of this world just changed. Adapt.',
    intro: 'My arena is a model — and every model has knobs. Watch what changes when I turn one.',
    defeat: 'You adapted to every new assumption faster than my worlds could shift. Take the forge.',
    color: '#14b8a6',
    hp: 550,
    phases: [0.5],
    taunts: ['GRAVITY — heavier now.', 'DRAG — your shots will tire.'],
    mechanics: ['rules', 'slam'],
  },
  {
    id: 'boss-val-prime',
    name: 'VAL-PRIME',
    moduleId: 'gen-ai',
    persona: 'Every rogue model fused into one — the final boss of the whole portal.',
    tagline: 'Patterns, poison, fabrications, blindspots, armor, shifting rules. All of it.',
    intro: 'I am what your five rooms and six bosses built: an AI raised on everyone\u2019s shortcuts. Show me a team that learned.',
    defeat: 'Impossible. Every trick you survived was a lesson you chose to learn. The world stays safe. For now.',
    color: '#171717',
    hp: 950,
    phases: [0.33, 0.66],
    taunts: ['PHASE ONE — I predict your loop.', 'FINAL PHASE — my guard, my poisoned data, my confident lies. All of it.'],
    mechanics: ['cycle', 'rows', 'shield', 'claims'],
  },
]

export function arenaBossById(id: string): ArenaBossDef | undefined {
  return ARENA_BOSSES.find((b) => b.id === id)
}

/** Bosses selectable in a room; VAL-PRIME is the unlocked finale. */
export const SELECTABLE_BOSSES = ARENA_BOSSES.filter((b) => b.id !== 'boss-val-prime')

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

export interface ArenaPlayerInput {
  up: boolean
  down: boolean
  left: boolean
  right: boolean
  fire: boolean
  dash: boolean
}

export function emptyInput(): ArenaPlayerInput {
  return { up: false, down: false, left: false, right: false, fire: false, dash: false }
}

export interface ArenaHero {
  id: string
  name: string
  color: string
  x: number
  y: number
  vx: number
  vy: number
  hp: number
  maxHp: number
  down: boolean
  /** seconds until respawn (counts down) */
  respawnIn: number
  invulnIn: number
  dashCd: number
  dashIn: number
  fireCd: number
  /** charged by an exploit node (Sandbox King) */
  charge: number
  score: number
  deaths: number
  input: ArenaPlayerInput
}

export interface ArenaBullet {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
  from: 'hero' | 'boss'
  /** truth | lie | claim | fireball | chalk | slam | hero */
  kind: string
  damage: number
  ttl: number
  /** hero bullets only: the shooter's id (layer-break attribution) — never serialized */
  owner?: string
}

export interface ArenaOrb {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  ttl: number
}

export interface ArenaMinion {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
  hp: number
  /** parrot | row | decoy | exploit */
  kind: string
  tag?: string
  poisoned?: boolean
  /** decoys only — NEVER sent to clients */
  real?: boolean
  citation?: string
  drift: number
}

export interface ArenaBoss {
  x: number
  y: number
  hp: number
  maxHp: number
  phase: number
  /** generic cooldown clock (attack scheduler) */
  atkIn: number
  cycleIdx: number
  /** Blindspot shield facing (radians) + rebalance timer */
  facing: number
  rebalanceIn: number
  /** Sandbox King remaining layers */
  layers: number
  /** Worldsmith current rule */
  rule: string
  ruleIn: number
  /** Hallucinator decoy round timer */
  decoyIn: number
  tauntIn: number
}

export type ArenaPhase = 'playing' | 'won' | 'lost'

export interface ArenaState {
  code: string
  bossId: ArenaBossId
  phase: ArenaPhase
  t: number
  heroes: ArenaHero[]
  boss: ArenaBoss
  bullets: ArenaBullet[]
  orbs: ArenaOrb[]
  minions: ArenaMinion[]
  /** transient center banner {text, secondsLeft} */
  banner: { text: string; left: number }
  /** shared revive tokens — a death consumes one; at 0, a downed hero stays down */
  lives: number
  nextId: number
  flawless: boolean
}

export type HeroColors = string[]
export const HERO_COLORS = ['#ec3750', '#338eda', '#f59e0b', '#22c55e', '#8b5cf6', '#14b8a6']

export interface ArenaPlayerSpec {
  id: string
  name: string
}

export function createArenaState(code: string, bossId: ArenaBossId, players: ArenaPlayerSpec[]): ArenaState {
  const boss = arenaBossById(bossId)
  if (!boss) throw new Error(`Unknown boss: ${bossId}`)
  const heroes: ArenaHero[] = players.map((p, i) => ({
    id: p.id,
    name: p.name,
    color: HERO_COLORS[i % HERO_COLORS.length]!,
    x: ARENA_W / 2 + (i - (players.length - 1) / 2) * 90,
    y: ARENA_H - 70,
    vx: 0,
    vy: 0,
    hp: 100,
    maxHp: 100,
    down: false,
    respawnIn: 0,
    invulnIn: 0,
    dashCd: 0,
    dashIn: 0,
    fireCd: 0,
    charge: 0,
    score: 0,
    deaths: 0,
    input: emptyInput(),
  }))
  return {
    code,
    bossId,
    phase: 'playing',
    t: 0,
    heroes,
    boss: {
      x: ARENA_W / 2,
      y: 150,
      hp: boss.hp,
      maxHp: boss.hp,
      phase: 0,
      atkIn: 1.2,
      cycleIdx: 0,
      facing: 0,
      rebalanceIn: 12,
      layers: boss.mechanics.includes('armor') ? 3 : 0,
      rule: 'NORMAL',
      ruleIn: 18,
      decoyIn: boss.mechanics.includes('decoys') ? 6 : 0,
      tauntIn: 8,
    },
    bullets: [],
    orbs: [],
    minions: [],
    banner: { text: boss.intro, left: 4.5 },
    lives: 3,
    nextId: 1,
    flawless: true,
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

function dist2(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx
  const dy = ay - by
  return dx * dx + dy * dy
}

function spawnBullet(s: ArenaState, b: Omit<ArenaBullet, 'id'>): void {
  if (s.bullets.length >= 240) return
  s.bullets.push({ id: s.nextId++, ...b })
}

function spawnOrb(s: ArenaState, x: number, y: number): void {
  if (s.orbs.length >= 80) return
  const a = Math.random() * Math.PI * 2
  s.orbs.push({ id: s.nextId++, x, y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, ttl: 12 })
}

function bossDamageFlash(s: ArenaState, amount: number): void {
  s.boss.hp = Math.max(0, s.boss.hp - amount)
  if (s.boss.hp <= 0 && s.phase === 'playing') {
    s.phase = 'won'
    s.banner = { text: arenaBossById(s.bossId)!.defeat, left: 6 }
  }
}

/** Damage a hero; returns true if this hit downed them */
function hurtHero(s: ArenaState, h: ArenaHero, dmg: number): boolean {
  if (h.down || h.invulnIn > 0) return false
  h.hp -= dmg
  h.invulnIn = 0.8
  if (h.hp <= 0) {
    h.hp = 0
    h.down = true
    h.deaths += 1
    if (s.lives > 0) {
      s.lives -= 1
      h.respawnIn = 6
    } else {
      h.respawnIn = Number.POSITIVE_INFINITY // no revives left — down for good
    }
    s.flawless = false
    return true
  }
  return false
}

/** Angle of the vector boss→point */
function angleFromBoss(s: ArenaState, x: number, y: number): number {
  return Math.atan2(y - s.boss.y, x - s.boss.x)
}

/** Angular distance between two angles (0..π) */
function angDist(a: number, b: number): number {
  const d = Math.abs(((a - b + Math.PI * 3) % (Math.PI * 2)) - Math.PI)
  return Math.PI - d
}

/** Blindspot shield: big arc (70°) on facing, small arc (25°) opposite */
function shieldedFrom(s: ArenaState, x: number, y: number): boolean {
  const a = angleFromBoss(s, x, y)
  return angDist(a, s.boss.facing) < (70 * Math.PI) / 180 || angDist(a, s.boss.facing + Math.PI) < (12.5 * Math.PI) / 180
}

const HERO_SPEED = 175
const HERO_R = 13
const BOSS_R = 34
const BULLET_R = 6

function nearestTargetXy(s: ArenaState, h: ArenaHero): { x: number; y: number } {
  // heroes auto-aim: real boss normally, decoys while they stand in for it
  const decoys = s.minions.filter((m) => m.kind === 'decoy')
  if (decoys.length > 0) {
    let best = decoys[0]!
    let bd = Infinity
    for (const d of decoys) {
      const dd = dist2(h.x, h.y, d.x, d.y)
      if (dd < bd) {
        bd = dd
        best = d
      }
    }
    return { x: best.x, y: best.y }
  }
  return { x: s.boss.x, y: s.boss.y }
}

// ---------------------------------------------------------------------------
// Boss attack patterns
// ---------------------------------------------------------------------------

function heroShot(s: ArenaState, h: ArenaHero, now: number): void {
  if (h.fireCd > 0 || h.down) return
  const target = nearestTargetXy(s, h)
  const dx = target.x - h.x
  const dy = target.y - h.y
  const len = Math.hypot(dx, dy) || 1
  h.fireCd = 0.25
  spawnBullet(s, {
    x: h.x + (dx / len) * 18,
    y: h.y + (dy / len) * 18,
    vx: (dx / len) * 430,
    vy: (dy / len) * 430,
    r: BULLET_R,
    from: 'hero',
    kind: 'hero',
    damage: 8,
    ttl: 2.2,
    owner: h.id,
  })
  void now
}

function aimedShot(s: ArenaState, target: ArenaHero, speed: number, kind: string, damage: number): void {
  const dx = target.x - s.boss.x
  const dy = target.y - s.boss.y
  const len = Math.hypot(dx, dy) || 1
  spawnBullet(s, {
    x: s.boss.x,
    y: s.boss.y,
    vx: (dx / len) * speed,
    vy: (dy / len) * speed,
    r: BULLET_R + 1,
    from: 'boss',
    kind,
    damage,
    ttl: 6,
  })
}

function ring(s: ArenaState, n: number, speed: number, kind: string, damage: number, offset = 0): void {
  for (let i = 0; i < n; i++) {
    const a = offset + (i * Math.PI * 2) / n
    spawnBullet(s, {
      x: s.boss.x,
      y: s.boss.y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      r: BULLET_R,
      from: 'boss',
      kind,
      damage,
      ttl: 7,
    })
  }
}

function aliveHeroes(s: ArenaState): ArenaHero[] {
  return s.heroes.filter((h) => !h.down)
}

// ---------------------------------------------------------------------------
// Per-boss mechanics
// ---------------------------------------------------------------------------

/** The Pattern Mage — a fixed 3-step cycle that repeats (phase 2: +parrots) */
function tickMage(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  const fast = b.phase >= 1 ? 1.3 : 1
  b.atkIn -= TICK_DT * fast
  if (b.atkIn <= 0) {
    const step = b.cycleIdx % 3
    if (step === 0) {
      ring(s, 10, 130 * fast, 'truth', 10, b.cycleIdx * 0.3)
      s.banner = { text: 'CYCLE STEP 1 — RING (same as last cycle?)', left: 1.4 }
    } else if (step === 1) {
      for (const h of aliveHeroes(s)) aimedShot(s, h, 240 * fast, 'truth', 10)
      s.banner = { text: 'CYCLE STEP 2 — AIMED VOLLEY', left: 1.4 }
    } else {
      ring(s, 6, 190 * fast, 'truth', 12, Math.PI / 6)
      s.banner = { text: 'CYCLE STEP 3 — TIGHT RING (memorized?)', left: 1.4 }
    }
    b.cycleIdx += 1
    b.atkIn = 1.6
  }
  if (b.phase >= 1 && s.minions.filter((m) => m.kind === 'parrot').length < 2 && Math.random() < 0.01) {
    s.minions.push({
      id: s.nextId++,
      x: Math.random() < 0.5 ? 120 : ARENA_W - 120,
      y: 200 + Math.random() * 100,
      vx: 0,
      vy: 0,
      r: 12,
      hp: 20,
      kind: 'parrot',
      drift: 0,
    })
  }
  void boss
}

const ROW_TAGS = ['mislabeled', 'duplicate', 'outlier']

/** Data Drake — rows drift toward the boss; poisoned heal it, clean barely do */
function tickDrake(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  b.atkIn -= TICK_DT
  if (b.atkIn <= 0) {
    const count = b.phase >= 1 ? 6 : 4
    const poisonedCount = b.phase >= 1 ? 3 : 2
    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0
      s.minions.push({
        id: s.nextId++,
        x: fromLeft ? 30 : ARENA_W - 30,
        y: 60 + Math.random() * 220,
        vx: 0,
        vy: 0,
        r: 11,
        hp: 14,
        kind: 'row',
        tag: ROW_TAGS[Math.floor(Math.random() * ROW_TAGS.length)]!,
        poisoned: i < poisonedCount,
        drift: Math.random() * Math.PI * 2,
      })
    }
    b.atkIn = 7
  }
  // aimed fireballs between row spawns
  b.tauntIn -= TICK_DT
  if (b.tauntIn <= 0) {
    for (const h of aliveHeroes(s)) aimedShot(s, h, 210, 'fireball', 12)
    b.tauntIn = 2.8
  }
  void boss
}

const FAKE_FLAWS = [
  (n: number) => `Imani et al., ${2024 + (n % 2)} · p.114 · verified`, // wrong year
  () => `Imani et al., 2026 · p.? · verified`, // missing page
  () => `Enami et al., 2026 · p.114 · verified`, // swapped author
  () => `Imani et al., 2026 · p.114 · preprint`, // unreviewed
]
const REAL_CITATION = 'Imani et al., 2026 · p.114 · lab-verified'

/** Grand Hallucinator — periodic decoy rounds with citations; only the real one takes damage */
function tickHallucinator(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  const decoys = s.minions.filter((m) => m.kind === 'decoy')
  b.decoyIn -= TICK_DT
  if (decoys.length === 0 && b.decoyIn <= 0) {
    const n = b.phase >= 1 ? 4 : 3
    const baseX = b.x
    for (let i = 0; i < n; i++) {
      const real = i === 0
      const citation = real ? REAL_CITATION : FAKE_FLAWS[(s.nextId + i) % FAKE_FLAWS.length]!(i)
      s.minions.push({
        id: s.nextId++,
        x: baseX + (i - (n - 1) / 2) * 120,
        y: b.y,
        vx: 0,
        vy: 0,
        r: BOSS_R,
        hp: 1, // decoys die to any hit; the real one passes damage to the boss
        kind: 'decoy',
        real,
        citation,
        drift: 0,
      })
    }
    s.banner = { text: 'SOURCE CHECK — one citation is genuine. Which?', left: 3.5 }
    b.decoyIn = 11
  }
  // drift claim bullets while no decoy round is up
  b.atkIn -= TICK_DT
  if (decoys.length === 0 && b.atkIn <= 0) {
    const h = aliveHeroes(s)[0]
    if (h) aimedShot(s, h, 150, 'claim', 10)
    ring(s, 4, 110, 'claim', 8, Math.random() * Math.PI)
    b.atkIn = 1.9
  }
  void boss
}

/** Professor Blindspot — rebalancing shield arcs; only the small gap lets damage through */
function tickBlindspot(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  b.rebalanceIn -= TICK_DT
  if (b.rebalanceIn <= 0) {
    b.facing += Math.PI * (2 / 3)
    b.rebalanceIn = b.phase >= 1 ? 9 : 12
    s.banner = { text: b.phase >= 1 ? 'REBALANCED — three groups now. Who is exposed?' : 'REBALANCED — find the under-protected group', left: 2.2 }
  }
  b.atkIn -= TICK_DT
  if (b.atkIn <= 0) {
    const h = aliveHeroes(s)[0]
    if (h) aimedShot(s, h, 200, 'chalk', 12)
    if (Math.random() < 0.4) ring(s, 8, 120, 'chalk', 10, Math.random() * Math.PI)
    b.atkIn = 2.2
  }
  void boss
}

const EXPLOIT_PORTS = [22, 8080, 3306, 443, 9090, 1337]

/** Sandbox King — immune behind layers; exploit nodes charge heroes to break one */
function tickKing(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  b.atkIn -= TICK_DT
  if (b.atkIn <= 0) {
    // exploit node spawn
    s.minions.push({
      id: s.nextId++,
      x: 80 + Math.random() * (ARENA_W - 160),
      y: 320 + Math.random() * 140,
      vx: 0,
      vy: 0,
      r: 12,
      hp: 1,
      kind: 'exploit',
      tag: `:${EXPLOIT_PORTS[s.nextId % EXPLOIT_PORTS.length]}!`,
      drift: 0,
    })
    b.atkIn = 6
  }
  b.tauntIn -= TICK_DT
  if (b.tauntIn <= 0) {
    const h = aliveHeroes(s)[0]
    if (h) {
      aimedShot(s, h, 220, 'truth', 12)
      if (b.layers <= 1) aimedShot(s, h, 190, 'truth', 12)
    }
    b.tauntIn = 2.4
  }
  void boss
}

const RULES: { name: string; hint: string }[] = [
  { name: 'HEAVY GRAVITY', hint: 'heroes move 25% slower' },
  { name: 'HIGH DRAG', hint: 'every projectile tires mid-flight' },
  { name: 'COARSE TIME STEP', hint: 'the whole sim runs 35% faster' },
  { name: 'FRICTIONLESS', hint: 'heroes move 25% faster' },
]

/** Worldsmith — rewrites the arena's physics; banner names the changed assumption */
function tickWorldsmith(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  b.ruleIn -= TICK_DT
  if (b.ruleIn <= 0) {
    const next = RULES[(RULES.findIndex((r) => r.name === b.rule) + 1) % RULES.length]!
    b.rule = next.name
    b.ruleIn = 16
    s.banner = { text: `WORLD RULE → ${next.name} (${next.hint})`, left: 3 }
  }
  b.atkIn -= TICK_DT
  if (b.atkIn <= 0) {
    ring(s, 12, 140, 'slam', 10, b.cycleIdx * 0.26)
    b.cycleIdx += 1
    const h = aliveHeroes(s)[0]
    if (h && Math.random() < 0.6) aimedShot(s, h, 230, 'slam', 12)
    b.atkIn = 2.4
  }
  void boss
}

/** VAL-PRIME — one fusion mechanic per phase, then everything at once */
function tickValPrime(s: ArenaState, boss: ArenaBossDef): void {
  const b = s.boss
  const p = b.phase
  // pattern cycles (phase 1+)
  b.atkIn -= TICK_DT * (p >= 2 ? 1.5 : 1)
  if (b.atkIn <= 0) {
    const step = b.cycleIdx % 3
    if (step === 0) ring(s, 12, 150, 'truth', 12, b.cycleIdx * 0.3)
    else if (step === 1) for (const h of aliveHeroes(s)) aimedShot(s, h, 260, 'claim', 12)
    else ring(s, 7, 200, 'truth', 14, Math.PI / 6)
    b.cycleIdx += 1
    b.atkIn = 1.5
  }
  // poisoned rows (phase 2+)
  if (p >= 1) {
    b.decoyIn -= TICK_DT
    if (b.decoyIn <= 0) {
      for (let i = 0; i < 4; i++) {
        s.minions.push({
          id: s.nextId++,
          x: Math.random() < 0.5 ? 30 : ARENA_W - 30,
          y: 60 + Math.random() * 200,
          vx: 0,
          vy: 0,
          r: 11,
          hp: 14,
          kind: 'row',
          tag: ROW_TAGS[Math.floor(Math.random() * ROW_TAGS.length)]!,
          poisoned: i < 2,
          drift: Math.random() * Math.PI * 2,
        })
      }
      b.decoyIn = 8
    }
    // rotating unbalanced shield
    b.rebalanceIn -= TICK_DT
    if (b.rebalanceIn <= 0) {
      b.facing += Math.PI / 2
      b.rebalanceIn = 10
    }
  }
  void boss
}

// ---------------------------------------------------------------------------
// The tick — fixed-step simulation
// ---------------------------------------------------------------------------

export function tick(s: ArenaState, boss: ArenaBossDef): void {
  if (s.phase !== 'playing') return
  s.t += TICK_DT

  const b = s.boss
  // banner countdown
  if (s.banner.left > 0) s.banner.left = Math.max(0, s.banner.left - TICK_DT)

  // phase transitions
  const frac = b.hp / b.maxHp
  const nextPhase = boss.phases.filter((p) => frac <= p).length
  if (nextPhase > b.phase) {
    b.phase = nextPhase
    s.banner = { text: boss.taunts[Math.min(b.phase - 1, boss.taunts.length - 1)] ?? '', left: 2.6 }
  }

  // worldsmith rule effects
  const heavy = b.rule === 'HEAVY GRAVITY'
  const frictionless = b.rule === 'FRICTIONLESS'
  const drag = b.rule === 'HIGH DRAG'
  const coarse = b.rule === 'COARSE TIME STEP'
  const simSpeed = coarse ? 1.35 : 1
  const speedMul = (heavy ? 0.75 : 1) * (frictionless ? 1.25 : 1)

  // ---- boss AI ----
  if (bossId(boss) === 'boss-val-prime') tickValPrime(s, boss)
  else if (boss.mechanics.includes('cycle')) tickMage(s, boss)
  else if (boss.mechanics.includes('rows')) tickDrake(s, boss)
  else if (boss.mechanics.includes('decoys')) tickHallucinator(s, boss)
  else if (boss.mechanics.includes('shield')) tickBlindspot(s, boss)
  else if (boss.mechanics.includes('armor')) tickKing(s, boss)
  else if (boss.mechanics.includes('rules')) tickWorldsmith(s, boss)
  const hasDecoys = s.minions.some((m) => m.kind === 'decoy')

  // ---- minions ----
  for (const m of s.minions) {
    if (m.kind === 'row') {
      // drift toward the boss; poisoned rows heal it when they arrive
      const dx = b.x - m.x
      const dy = b.y - m.y
      const len = Math.hypot(dx, dy) || 1
      const sp = (b.phase >= 1 && bossId(boss) !== 'boss-val-prime' ? 46 : 38) * simSpeed
      m.x += (dx / len) * sp * TICK_DT
      m.y += (dy / len) * sp * TICK_DT
      m.drift += TICK_DT
      if (dist2(m.x, m.y, b.x, b.y) < 30 * 30) {
        m.hp = 0
        if (m.poisoned) {
          b.hp = Math.min(b.maxHp, b.hp + 16)
          s.banner = { text: 'POISONED ROW DEVOURED — the Drake grew stronger', left: 1.6 }
        } else {
          b.hp = Math.min(b.maxHp, b.hp + 5)
        }
      }
    } else if (m.kind === 'parrot') {
      // chase the nearest hero slowly
      const targets = aliveHeroes(s)
      if (targets.length > 0) {
        let best = targets[0]!
        let bd = Infinity
        for (const h of targets) {
          const dd = dist2(m.x, m.y, h.x, h.y)
          if (dd < bd) {
            bd = dd
            best = h
          }
        }
        const dx = best.x - m.x
        const dy = best.y - m.y
        const len = Math.hypot(dx, dy) || 1
        m.x += (dx / len) * 60 * TICK_DT
        m.y += (dy / len) * 60 * TICK_DT
        if (dist2(m.x, m.y, best.x, best.y) < (m.r + HERO_R) ** 2) {
          if (hurtHero(s, best, 10)) checkWipe(s)
        }
      }
    }
    // decoys & exploits are stationary
  }
  s.minions = s.minions.filter((m) => m.hp > 0)
  void hasDecoys

  // ---- heroes ----
  for (const h of s.heroes) {
    h.fireCd -= TICK_DT
    h.dashCd -= TICK_DT
    h.dashIn -= TICK_DT
    h.invulnIn -= TICK_DT
    h.charge = Math.max(0, h.charge - TICK_DT)
    if (h.down) {
      h.respawnIn -= TICK_DT
      if (h.respawnIn <= 0) {
        h.down = false
        h.hp = h.maxHp
        h.invulnIn = 1.5
        h.x = ARENA_W / 2
        h.y = ARENA_H - 70
        h.vx = 0
        h.vy = 0
      }
      continue
    }
    const inp = h.input
    let ax = (inp.right ? 1 : 0) - (inp.left ? 1 : 0)
    let ay = (inp.down ? 1 : 0) - (inp.up ? 1 : 0)
    const alen = Math.hypot(ax, ay)
    if (alen > 0) {
      ax /= alen
      ay /= alen
    }
    // dash
    if (inp.dash && h.dashCd <= 0 && alen > 0) {
      h.dashIn = 0.16
      h.dashCd = 2.2
    }
    const dashBoost = h.dashIn > 0 ? 3 : 1
    h.vx = ax * HERO_SPEED * speedMul * dashBoost
    h.vy = ay * HERO_SPEED * speedMul * dashBoost
    h.x = clamp(h.x + h.vx * TICK_DT, 20, ARENA_W - 20)
    h.y = clamp(h.y + h.vy * TICK_DT, 20, ARENA_H - 20)
    if (inp.fire) heroShot(s, h, s.t)

    // boss contact damage
    if (dist2(h.x, h.y, b.x, b.y) < (BOSS_R + HERO_R) ** 2) {
      if (hurtHero(s, h, 15)) checkWipe(s)
    }
    // exploit pickup
    for (const m of s.minions) {
      if (m.kind === 'exploit' && dist2(h.x, h.y, m.x, m.y) < (m.r + HERO_R) ** 2) {
        m.hp = 0
        h.charge = 6
        s.banner = { text: `${h.name} loaded an exploit — next hit breaks a layer`, left: 1.8 }
      }
    }
    // orb magnet + pickup
    for (const o of s.orbs) {
      const dd = dist2(h.x, h.y, o.x, o.y)
      if (dd < 90 * 90) {
        const len = Math.sqrt(dd) || 1
        o.vx += ((h.x - o.x) / len) * 400 * TICK_DT
        o.vy += ((h.y - o.y) / len) * 400 * TICK_DT
      }
      if (dd < (HERO_R + 6) ** 2) {
        o.ttl = 0
        h.score += 5
        h.hp = Math.min(h.maxHp, h.hp + 3)
      }
    }
  }
  s.orbs = s.orbs.filter((o) => o.ttl > 0)

  // ---- bullets ----
  const kept: ArenaBullet[] = []
  for (const bu of s.bullets) {
    bu.ttl -= TICK_DT
    if (bu.ttl <= 0) continue
    let vx = bu.vx
    let vy = bu.vy
    if (drag) {
      vx *= 0.995
      vy *= 0.995
    }
    bu.x += vx * TICK_DT * simSpeed
    bu.y += vy * TICK_DT * simSpeed
    if (bu.x < -30 || bu.x > ARENA_W + 30 || bu.y < -30 || bu.y > ARENA_H + 30) continue

    if (bu.from === 'hero') {
      // hero bullet vs minions
      let consumed = false
      for (const m of s.minions) {
        if (m.hp <= 0) continue
        if (dist2(bu.x, bu.y, m.x, m.y) > (m.r + bu.r) ** 2) continue
        consumed = true
        if (m.kind === 'decoy') {
          if (m.real) {
            bossDamageFlash(s, bu.damage)
            spawnOrb(s, m.x, m.y)
          } else {
            // fabricated source destroyed — small reward, no boss damage
            spawnOrb(s, m.x, m.y)
            spawnOrb(s, m.x + 10, m.y)
          }
          m.hp = 0
        } else if (m.kind === 'row' || m.kind === 'parrot') {
          m.hp -= bu.damage
          if (m.hp <= 0) spawnOrb(s, m.x, m.y)
        }
        break
      }
      if (consumed) continue
      // hero bullet vs boss
      if (dist2(bu.x, bu.y, b.x, b.y) < (BOSS_R + bu.r) ** 2) {
        if (b.layers > 0) {
          // armored: only a bullet from a charged hero breaks the current layer
          const shooter = bu.owner ? s.heroes.find((h) => h.id === bu.owner && h.charge > 0) : undefined
          if (shooter) {
            shooter.charge = 0
            b.layers -= 1
            bossDamageFlash(s, Math.round(b.maxHp * 0.34) + 1)
            spawnOrb(s, b.x, b.y)
            spawnOrb(s, b.x + 12, b.y)
            spawnOrb(s, b.x - 12, b.y)
            s.banner = { text: `LAYER BROKEN — ${b.layers} defense layer${b.layers === 1 ? '' : 's'} left`, left: 2 }
          }
          continue
        }
        if (bossId(boss) === 'boss-blindspot' || (bossId(boss) === 'boss-val-prime' && b.phase >= 1)) {
          if (shieldedFrom(s, bu.x, bu.y)) continue // absorbed by the shield
        }
        bossDamageFlash(s, bu.damage)
        if (Math.random() < 0.1) spawnOrb(s, bu.x, bu.y)
        continue
      }
    } else {
      // boss bullet vs heroes
      for (const h of s.heroes) {
        if (h.down || h.invulnIn > 0) continue
        if (dist2(bu.x, bu.y, h.x, h.y) < (HERO_R + bu.r) ** 2) {
          if (hurtHero(s, h, bu.damage)) checkWipe(s)
          break
        }
      }
    }
    kept.push(bu)
  }
  s.bullets = kept

  // clean decoy round if the real one died (decoys array emptied by hp filter)
}

function bossId(boss: ArenaBossDef): ArenaBossId {
  return boss.id
}

function checkWipe(s: ArenaState): void {
  // The team only loses when everyone is down AND no revives remain
  if (s.heroes.length > 0 && s.heroes.every((h) => h.down) && s.lives <= 0) {
    s.phase = 'lost'
    s.banner = { text: 'THE TEAM WENT DOWN — the model wins this round', left: 6 }
  }
}

// ---------------------------------------------------------------------------
// Public view — what gets serialized to clients (hides decoy realness!)
// ---------------------------------------------------------------------------

export interface PublicMinion {
  id: number
  x: number
  y: number
  r: number
  kind: string
  tag?: string
  poisoned?: boolean
  citation?: string
}

export interface PublicArenaState {
  code: string
  bossId: ArenaBossId
  phase: ArenaPhase
  t: number
  boss: { x: number; y: number; hp: number; maxHp: number; phase: number; layers: number; facing: number; rule: string; visible: boolean }
  heroes: Array<Pick<ArenaHero, 'id' | 'name' | 'color' | 'x' | 'y' | 'hp' | 'maxHp' | 'down' | 'respawnIn' | 'charge' | 'score' | 'deaths'>>
  bullets: Array<Pick<ArenaBullet, 'id' | 'x' | 'y' | 'r' | 'from' | 'kind'>>
  orbs: Array<Pick<ArenaOrb, 'id' | 'x' | 'y'>>
  minions: PublicMinion[]
  banner: { text: string; left: number }
  lives: number
  flawless: boolean
}

export function publicView(s: ArenaState): PublicArenaState {
  return {
    code: s.code,
    bossId: s.bossId,
    phase: s.phase,
    t: s.t,
    boss: {
      x: s.boss.x,
      y: s.boss.y,
      hp: s.boss.hp,
      maxHp: s.boss.maxHp,
      phase: s.boss.phase,
      layers: s.boss.layers,
      facing: s.boss.facing,
      rule: s.boss.rule,
      visible: !s.minions.some((m) => m.kind === 'decoy'),
    },
    heroes: s.heroes.map((h) => ({
      id: h.id, name: h.name, color: h.color, x: h.x, y: h.y, hp: h.hp, maxHp: h.maxHp,
      down: h.down, respawnIn: h.respawnIn, charge: h.charge, score: h.score, deaths: h.deaths,
    })),
    bullets: s.bullets.map((bu) => ({ id: bu.id, x: bu.x, y: bu.y, r: bu.r, from: bu.from, kind: bu.kind })),
    orbs: s.orbs.map((o) => ({ id: o.id, x: o.x, y: o.y })),
    minions: s.minions.map((m) => ({
      id: m.id, x: m.x, y: m.y, r: m.r, kind: m.kind, tag: m.tag, poisoned: m.poisoned, citation: m.citation,
    })),
    banner: { ...s.banner },
    lives: s.lives,
    flawless: s.flawless,
  }
}

/** XP detail for an arena win, mapped by award.post (150, +50 flawless) */
export function arenaXpDetail(bossId: ArenaBossId, flawless: boolean): string {
  return `arena:win:${bossId}${flawless ? ':perfect' : ''}`
}
