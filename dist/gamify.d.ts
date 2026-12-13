import { type BadgeId } from './xp.js';
/** How many XP each kind of achievement is worth */
export declare const XP_REWARDS: {
    readonly lesson: 50;
    readonly quiz: 60;
    readonly quizBonus: 40;
    readonly lab: 100;
    readonly activity: 40;
    readonly redteam: 150;
    readonly boss: 200;
    readonly bossPerfect: 50;
    readonly arcadeWin: 80;
    readonly arcadeBonus: 40;
    readonly reflect: 25;
    readonly mission: 120;
    readonly arenaWin: 150;
    readonly arenaPerfect: 50;
    readonly bossmanVictory: 120;
};
/**
 * Every kind of XP event the portal records, as a runtime list so that stored
 * and imported data can be checked against it rather than trusted. The type is
 * derived from the list, so the two cannot drift apart.
 */
export declare const XP_KINDS: readonly ["lesson", "quiz", "lab", "redteam", "boss", "arcade", "reflect", "mission", "arena", "bossman"];
export type XpKind = (typeof XP_KINDS)[number];
/** Is this string an XP kind this build knows how to display? */
export declare function isXpKind(value: unknown): value is XpKind;
export interface XpEvent {
    /** ISO date the event happened, e.g. 2026-09-10 */
    date: string;
    kind: XpKind;
    points: number;
    /** Optional detail: lessonId, labId, or redteam detail like "breach:login_bypass" */
    detail?: string;
}
export interface BadgeRecord {
    id: BadgeId;
    /** ISO date the badge was earned */
    earnedOn: string;
}
export interface Progress {
    totalXp: number;
    level: number;
    rank: string;
    /** 0..1 progress through the current level */
    levelProgress: number;
    streak: number;
    badges: BadgeRecord[];
}
/** Monday-based week start of an ISO date string */
export declare function weekStart(date: string): string;
export declare function addDays(date: string, days: number): string;
/**
 * Consecutive-day streak where each calendar week (Mon–Sun) forgives at most
 * one missed day. A streak is currently dead if, since the last learning day,
 * any completed week already needed more than its one grace day.
 * Today never counts as a miss — the student can still keep it alive.
 */
export declare function computeStreak(dates: string[], today: string): number;
/** Best (highest) XP awarded per quiz, keyed by lesson id */
export declare function bestQuizScores(events: XpEvent[]): Map<string, number>;
export declare function earnedBadges(events: XpEvent[], today: string): BadgeRecord[];
export declare function progressFromEvents(events: XpEvent[], today: string): Progress;
