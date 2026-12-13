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
export type MoodId = 'energized' | 'good' | 'okay' | 'low' | 'drained';
export interface MoodDef {
    id: MoodId;
    label: string;
    /** lucide icon (no emoji — matches the app's design language) */
    icon: string;
    color: string;
}
export declare const MOODS: MoodDef[];
export declare function moodDef(id: MoodId): MoodDef | undefined;
export declare const DAILY_PROMPTS: string[];
/** Deterministic daily prompt (same for everyone on the same date) */
export declare function promptForDate(date: string): string;
export interface ThoughtRecordField {
    key: keyof ThoughtRecord;
    label: string;
    hint: string;
}
export interface ThoughtRecord {
    /** What actually happened, in facts */
    situation: string;
    /** The thought that showed up uninvited */
    autoThought: string;
    /** What supports that thought? Be fair. */
    evidenceFor: string;
    /** What does not fit that thought? Be just as fair. */
    evidenceAgainst: string;
    /** The thought after weighing both sides */
    balancedThought: string;
}
export declare const THOUGHT_RECORD_FIELDS: ThoughtRecordField[];
export declare function completeThoughtRecord(tr: ThoughtRecord): boolean;
export declare const CONFIDENCE_LEVELS: string[];
export interface JournalEntry {
    /** `${date}:${lessonId ?? 'free'}` — one check-in per lesson per day */
    id: string;
    /** ISO date, e.g. 2026-09-11 */
    date: string;
    /** Set when the check-in happens right after a lesson */
    lessonId?: string;
    mood: MoodId;
    /** Exactly three good things — the core Seligman exercise */
    goodThings: string[];
    /** Why each happened — the causal step that makes the exercise work */
    goodWhys: string[];
    /** Optional deeper CBT pass */
    thoughtRecord?: ThoughtRecord;
    /** 1..5 self-rated confidence with AI at the time of writing */
    confidence?: number;
}
/** A check-in counts when a mood is chosen and all three good things are filled */
export declare function isEntryComplete(entry: JournalEntry): boolean;
/** How deep the student went — for gentle stats, never for grades */
export declare function entryDepth(entry: JournalEntry): number;
export declare function entryId(date: string, lessonId?: string): string;
/** XP detail once per calendar day, regardless of how many lessons were journaled */
export declare function journalXpDetail(date: string): string;
/** Distinct journaling days from entries — feeds the streak and the badge */
export declare function journalDays(entries: JournalEntry[]): string[];
/** Confidence trend over the last n complete entries (oldest -> newest) */
export declare function confidenceTrend(entries: JournalEntry[], n?: number): {
    date: string;
    value: number;
}[];
