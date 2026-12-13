/**
 * The Learning Arcade content bank.
 *
 * Each game used to play through a fixed dozen items, so a student on their
 * third run was pattern-matching the deck instead of the skill. This bank holds
 * far more material and the games DRAW a fresh set per session:
 *
 *   · Prompt Golf    — 40 briefs, five drawn per round
 *   · Data Detective — 49 rows (with real duplicate pairs), twelve per case file
 *   · Bot or Not     — 44 clips, ten per run
 *
 * Draws are seeded, so a run can be reproduced for a debrief, and every
 * redraw is a genuinely different set of examples.
 */
export type RowFlaw = 'mislabeled' | 'duplicate' | 'outlier' | 'none';
export type AuthorKind = 'human' | 'ai';
export interface GolfPhrase {
    /** The deliberately vague brief */
    vague: string;
    /** What the requester actually needed */
    need: string;
    /** Par word count for a strong fix */
    par: number;
    /** Coaching tip shown after the attempt */
    tip: string;
}
export interface DetectiveRow {
    id: string;
    text: string;
    label: 'spam' | 'ham';
    /** The hidden truth for grading */
    flaw: RowFlaw;
    /** Why it is (or isn't) a problem, shown in the debrief */
    reason: string;
    /** Rows sharing a group are an original + its exact duplicates */
    duplicateGroup?: string;
}
export interface Snippet {
    text: string;
    author: AuthorKind;
    /** The tell that gives it away, shown after each guess */
    tell: string;
}
export declare const GOLF_PHRASES: GolfPhrase[];
export declare const DETECTIVE_ROWS: DetectiveRow[];
export declare const SNIPPETS: Snippet[];
/** Small deterministic PRNG (mulberry32) so a draw can be reproduced. */
export declare function arcadeRng(seed: number): () => number;
export declare function arcadeShuffle<T>(items: readonly T[], r: () => number): T[];
export declare function randomArcadeSeed(): number;
export declare const GOLF_HOLES_PER_ROUND = 5;
export declare const DETECTIVE_ROWS_PER_CASE = 12;
export declare const BOT_ROUNDS_PER_RUN = 10;
/** Draw a fresh set of golf briefs. */
export declare function drawGolfHoles(seed: number, count?: number): GolfPhrase[];
/**
 * Draw a case file of audit rows.
 *
 * Duplicate groups move as a unit: an original and its copies are always drawn
 * together, so "duplicate" is a real observation about this batch rather than a
 * dangling cross-reference to a row that is not on screen.
 */
export declare function drawDetectiveSet(seed: number, size?: number): DetectiveRow[];
/** Draw a fresh deck of human-vs-AI clips. */
export declare function drawBotOrNotClips(seed: number, count?: number): Snippet[];
/** Bank sizes, surfaced in the UI so students can see the deck is deep. */
export declare const ARCADE_BANK_SIZE: {
    readonly golf: number;
    readonly detective: number;
    readonly botOrNot: number;
};
export declare const ARCADE_COMBINATIONS: {
    readonly golf: number;
    readonly detective: number;
    readonly botOrNot: number;
};
export declare const ARCADE_TOTAL_VARIATIONS: number;
