export interface LevelDef {
  /** Level number, starting at 1 */
  level: number
  /** Cumulative XP required to reach this level */
  minXp: number
  /** Fun rank name students unlock at this level */
  rank: string
}

/** 10 levels with rising XP requirements and playful AI-themed rank names */
export const LEVELS: LevelDef[] = [
  { level: 1, minXp: 0, rank: 'Curious Newbie' },
  { level: 2, minXp: 150, rank: 'Data Detective' },
  { level: 3, minXp: 400, rank: 'Pattern Spotter' },
  { level: 4, minXp: 750, rank: 'Model Trainer' },
  { level: 5, minXp: 1200, rank: 'Prompt Apprentice' },
  { level: 6, minXp: 1750, rank: 'Prompt Engineer' },
  { level: 7, minXp: 2400, rank: 'Bias Hunter' },
  { level: 8, minXp: 3150, rank: 'Safety Analyst' },
  { level: 9, minXp: 4000, rank: 'Red Team Operative' },
  { level: 10, minXp: 5000, rank: 'AI Ethics Champion' },
]

export interface LevelInfo {
  level: number
  rank: string
  /** XP inside the current level */
  intoLevel: number
  /** XP needed to complete the current level */
  span: number
  /** XP into the next level (same as intoLevel) */
  currentXp: number
  /** Whether level 10 (max) has been reached */
  maxed: boolean
}

/** Resolve an XP total into level, rank, and progress-within-level info */
export function levelInfo(xp: number): LevelInfo {
  let current: LevelDef = LEVELS[0]!
  for (const l of LEVELS) {
    if (xp >= l.minXp) current = l
  }
  const next = LEVELS.find((l) => l.level === current.level + 1)
  const span = next ? next.minXp - current.minXp : 0
  return {
    level: current.level,
    rank: current.rank,
    intoLevel: xp - current.minXp,
    span,
    currentXp: xp - current.minXp,
    maxed: !next,
  }
}

export type BadgeTier = 'bronze' | 'silver' | 'gold'
export type BadgeId =
  | 'first-steps'
  | 'quiz-ace'
  | 'streak-3'
  | 'streak-7'
  | 'bias-hunter'
  | 'data-curator'
  | 'hallucination-sleuth'
  | 'red-team-victor'
  | 'guardian'
  | 'module-master'
  | 'boss-slayer'
  | 'boss-perfect'
  | 'arcade-regular'
  | 'arcade-ace'
  | 'world-builder'
  | 'reflector'
  | 'mission-crew'
  | 'arena-ace'
  | 'bossman-slayer'

export interface BadgeDef {
  id: BadgeId
  name: string
  /** Short flavor line shown on the badge shelf */
  blurb: string
  tier: BadgeTier
  /** lucide icon name (rendered by Nuxt UI Icon with the i-lucide- prefix) */
  icon: string
  /** CSS color for the badge coin */
  color: string
}

export const BADGES: BadgeDef[] = [
  { id: 'first-steps', name: 'First Steps', blurb: 'Earn your first XP', tier: 'bronze', icon: 'i-lucide-footprints', color: '#f59e0b' },
  { id: 'quiz-ace', name: 'Quiz Ace', blurb: 'Score 100% on a module quiz', tier: 'silver', icon: 'i-lucide-target', color: '#8b5cf6' },
  { id: 'streak-3', name: 'Warming Up', blurb: 'Learn 3 days in a row', tier: 'bronze', icon: 'i-lucide-flame', color: '#f97316' },
  { id: 'streak-7', name: 'On Fire', blurb: 'Learn 7 days in a row', tier: 'gold', icon: 'i-lucide-flame-kindling', color: '#ef4444' },
  { id: 'bias-hunter', name: 'Bias Hunter', blurb: 'Fix the dataset in the Bias Explorer', tier: 'gold', icon: 'i-lucide-scale', color: '#0ea5e9' },
  { id: 'data-curator', name: 'Data Curator', blurb: 'Train a classifier to 90%+ accuracy', tier: 'silver', icon: 'i-lucide-database', color: '#22c55e' },
  { id: 'hallucination-sleuth', name: 'Hallucination Sleuth', blurb: 'Catch every invented claim', tier: 'silver', icon: 'i-lucide-search-check', color: '#eab308' },
  { id: 'red-team-victor', name: 'Red Team Victor', blurb: 'Break the sandboxed bot', tier: 'gold', icon: 'i-lucide-swords', color: '#ec4899' },
  { id: 'guardian', name: 'Guardian', blurb: 'Enable 3 of the bot\u2019s safety rules', tier: 'gold', icon: 'i-lucide-shield-check', color: '#14b8a6' },
  { id: 'module-master', name: 'Module Master', blurb: 'Finish every lesson in a module', tier: 'gold', icon: 'i-lucide-graduation-cap', color: '#a855f7' },
  { id: 'boss-slayer', name: 'Boss Slayer', blurb: 'Defeat any module boss arena', tier: 'silver', icon: 'i-lucide-crown', color: '#ec3750' },
  { id: 'boss-perfect', name: 'Boss Perfect', blurb: 'Perfect a boss quiz without a wrong answer', tier: 'gold', icon: 'i-lucide-crown', color: '#f1c40f' },
  { id: 'arcade-regular', name: 'Arcade Regular', blurb: 'Win any game in the Learning Arcade', tier: 'bronze', icon: 'i-lucide-gamepad-2', color: '#338eda' },
  { id: 'arcade-ace', name: 'Arcade Ace', blurb: 'Beat par in Prompt Golf or hit a 7 streak in Bot or Not', tier: 'gold', icon: 'i-lucide-gamepad-2', color: '#50e3c2' },
  { id: 'world-builder', name: 'World Builder', blurb: 'Complete 3 challenges in the Physics Simulator lab', tier: 'silver', icon: 'i-lucide-orbit', color: '#14b8a6' },
  { id: 'reflector', name: 'Mirror Keeper', blurb: 'Journal on 5 different days', tier: 'gold', icon: 'i-lucide-notebook-pen', color: '#84cc16' },
  { id: 'mission-crew', name: 'Mission Crew', blurb: 'Save the world in a CyberAI Mission with your team', tier: 'gold', icon: 'i-lucide-radar', color: '#338eda' },
  { id: 'arena-ace', name: 'Arena Ace', blurb: 'Defeat a live boss in the real-time Arena with your squad', tier: 'gold', icon: 'i-lucide-swords', color: '#ec3750' },
  { id: 'bossman-slayer', name: 'Bossman Slayer', blurb: 'Purge the AI Bossman in Operation Bossman', tier: 'gold', icon: 'i-lucide-skull', color: '#dc2626' },
]

export function badgeDef(id: BadgeId): BadgeDef | undefined {
  return BADGES.find((b) => b.id === id)
}

export const RANK_TITLES = LEVELS.map((l) => l.rank)
