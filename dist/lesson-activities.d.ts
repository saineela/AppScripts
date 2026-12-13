import type { ActivityDef, OrderActivity, MatchActivity, ClassifyActivity, SpotActivity } from './activities.js';
/**
 * Lesson activities — one manipulable mini-task per read lesson.
 * Kept separate from curriculum.ts so the lesson bodies stay clean; joined
 * by lessonId. Lookup + event helpers live here too.
 */
export type LessonActivity = OrderActivity | MatchActivity | ClassifyActivity | SpotActivity;
export declare function activityForLesson(lessonId: string): LessonActivity | undefined;
export declare function activityById(id: string): LessonActivity | undefined;
export declare const ALL_ACTIVITY_IDS: string[];
/** Has this student completed this activity? (XP events carry the detail) */
export declare function hasActivityEvent(events: readonly {
    kind: string;
    detail?: string;
}[], activityId: string): boolean;
export interface LessonWorkState {
    /** Does the lesson carry a mini-activity? */
    hasActivity: boolean;
    /** Has it been checked this visit, or banked on an earlier one? */
    activityChecked: boolean;
    /** Does the lesson embed a lab? */
    hasLab: boolean;
    /** Has the lab reported completion? */
    labDone: boolean;
    /** Has every knowledge-check question been checked? */
    quizAnswered: boolean;
}
export interface LessonRequirement {
    label: string;
    done: boolean;
}
/** The outstanding (and satisfied) work, in the order it appears on the page */
export declare function lessonRequirements(state: LessonWorkState): LessonRequirement[];
/** May this lesson be marked complete? */
export declare function lessonWorkComplete(state: LessonWorkState): boolean;
/** Completing every activity in a module earns the module's activity credit */
export declare function moduleActivityIds(moduleId: string): string[];
export type { ActivityDef, OrderActivity, MatchActivity, ClassifyActivity, SpotActivity };
