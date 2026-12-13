import type { BadgeId } from './xp.js';
/**
 * Boss arenas — one per module.
 *
 * A boss wraps the module's lesson knowledge into a multi-phase quiz duel with
 * active modifiers (timers, jumbled options, sabotage rounds). Fully offline:
 * the boss is a scripted character, the fight is deterministic per phase.
 */
export type BossModifier = 'none' | 'timer' | 'jumble' | 'sudden-death';
export interface BossPhaseDef {
    /** Question ids pulled from the module's lesson quizzes */
    lessonId: string;
    /** How many questions this phase draws */
    count: number;
    modifier: BossModifier;
    /** Seconds per question when the timer modifier is active */
    seconds?: number;
    /** The boss's scripted line when this phase begins */
    taunt: string;
}
export interface BossDef {
    id: string;
    moduleId: string;
    name: string;
    /** Character persona shown in the arena */
    persona: string;
    /** One-line warning under the name */
    tagline: string;
    /** The boss's opening speech */
    intro: string;
    /** Line shown on defeat */
    defeat: string;
    icon: string;
    color: string;
    /** XP for defeating, independent of quiz score */
    xp: number;
    phases: BossPhaseDef[];
}
export declare const BOSSES: BossDef[];
export declare function bossForModule(moduleId: string): BossDef | undefined;
export declare function bossById(id: string): BossDef | undefined;
export type BossStatus = 'intro' | 'fighting' | 'won' | 'lost';
export interface BossQuestion {
    q: string;
    options: string[];
    answer: number;
    why: string;
    fromLesson: string;
}
export interface BossState {
    bossId: string;
    status: BossStatus;
    /** Index of the current phase (0-based) */
    phase: number;
    /** Questions queued for the current phase */
    queue: BossQuestion[];
    /** Full question pool for the whole fight (used to build later phases) */
    pool: BossQuestion[];
    /** Total questions answered correctly across the fight */
    correct: number;
    /** Total questions answered so far */
    asked: number;
    /** Shields left (used by sudden-death phases) */
    shields: number;
    /** Whether the timer modifier has been hit at least once */
    timerSeen: boolean;
}
export declare function startBossFight(boss: BossDef, pool: BossQuestion[], seed?: number): BossState;
/** Fisher–Yates shuffle, deterministic given the seed */
export declare function seededShuffle<T>(items: T[], seed: number): T[];
export declare function buildPhaseQueue(boss: BossDef, phaseIdx: number, pool: BossQuestion[], seed: number): BossQuestion[];
export declare function bossPhaseModifier(state: BossState, boss: BossDef): BossModifier;
export declare function bossPhaseSeconds(state: BossState, boss: BossDef): number;
export declare function bossPhaseTaunt(state: BossState, boss: BossDef): string;
export declare function bossTotalQuestions(boss: BossDef): number;
export interface BossAnswerOutcome {
    next: BossState;
    correct: boolean;
    /** Phase advanced with this transition */
    phaseAdvanced: boolean;
    won: boolean;
    lost: boolean;
}
/**
 * Feed one answer into the fight. Pure: state in, outcome + next state out.
 * Sudden-death phases end the fight when the last shield breaks.
 */
export declare function answerBossQuestion(state: BossState, boss: BossDef, question: BossQuestion, chosen: number, seed?: number): BossAnswerOutcome;
/** XP for a finished fight: base on boss, +50 bonus for a flawless run */
export declare function bossXpAward(boss: BossDef, state: BossState): {
    points: number;
    detail: string;
};
/** Badges earned from a completed boss fight */
export declare function bossBadgeAwards(state: BossState): BadgeId[];
