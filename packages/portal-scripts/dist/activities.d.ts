/**
 * Mini-activities — the "interactive every lesson" layer.
 *
 * Research pattern: inquiry learning + experiential learning with debriefs.
 * Every read lesson embeds a small manipulable task (order, match, classify,
 * spot) that students act on BEFORE reading the debrief. Pure grading
 * functions live here; the LessonActivity component handles interaction.
 */
export type ActivityKind = 'order' | 'match' | 'classify' | 'spot';
export interface ActivityDef {
    id: string;
    lessonId: string;
    kind: ActivityKind;
    /** The task prompt (imperative, short) */
    prompt: string;
    /** Debrief shown after grading — the "analyze what happened and why" step */
    debrief: string;
}
export interface OrderActivity extends ActivityDef {
    kind: 'order';
    /** Items in the CORRECT order; the UI shuffles them for the student */
    steps: string[];
}
export interface OrderGrade {
    correct: boolean[];
    /** Number of items in exactly the right slot */
    inPlace: number;
    total: number;
    perfect: boolean;
}
export declare function gradeOrder(correctOrder: string[], studentOrder: string[]): OrderGrade;
/** Deterministic shuffle so SSR and client render the same scrambled order */
export declare function scramble<T>(items: T[], seed: number): T[];
/** Small deterministic string hash — seeds scrambles from activity ids */
export declare function seedFromId(id: string): number;
export interface MatchActivity extends ActivityDef {
    kind: 'match';
    /** left[i] pairs with right[i] in the canon; the UI shuffles the right column */
    left: string[];
    right: string[];
}
export interface MatchGrade {
    /** per canon index: did the student pair it correctly? */
    correct: boolean[];
    inPlace: number;
    total: number;
    perfect: boolean;
}
/**
 * studentPairs maps the LEFT item to the right item the student attached.
 * Grading is per-left-item: unpaired or wrong pairs count as incorrect but
 * never punish other items (no cascade).
 */
export declare function gradeMatch(activity: MatchActivity, studentPairs: Record<string, string>): MatchGrade;
export interface ClassifyActivity extends ActivityDef {
    kind: 'classify';
    /** The available buckets */
    buckets: string[];
    /** canon: item -> correct bucket */
    items: {
        text: string;
        bucket: string;
    }[];
}
export interface ClassifyGrade {
    correct: boolean[];
    inPlace: number;
    total: number;
    perfect: boolean;
}
export declare function gradeClassify(activity: ClassifyActivity, studentSort: Record<string, string>): ClassifyGrade;
export interface SpotStatement {
    text: string;
    truth: boolean;
    /** Why it is (or isn't) true — shown in the debrief per statement */
    why: string;
}
export interface SpotActivity extends ActivityDef {
    kind: 'spot';
    statements: SpotStatement[];
}
export interface SpotGrade {
    correct: boolean[];
    inPlace: number;
    total: number;
    perfect: boolean;
}
export declare function gradeSpot(activity: SpotActivity, answers: boolean[]): SpotGrade;
/** Generic grading summary used by the component */
export type ActivityGrade = OrderGrade | MatchGrade | ClassifyGrade | SpotGrade;
/** XP detail for a completed activity (deduped per activity id) */
export declare function activityXpDetail(id: string): string;
