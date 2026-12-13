export type LessonKind = 'read' | 'interactive';
export interface LessonSection {
    type: 'p' | 'h' | 'list' | 'callout';
    /** Text for 'p', 'h', 'callout' */
    text?: string;
    /** Items for 'list' */
    items?: string[];
    /** Callout tone */
    tone?: 'info' | 'warn' | 'success';
}
export interface QuizQuestion {
    q: string;
    options: string[];
    /** Index of the correct option */
    answer: number;
    /** Shown after answering — the "why" behind it */
    why: string;
}
export type LabId = 'classifier' | 'hallucination' | 'bias' | 'redteam' | 'simulation';
export interface Lesson {
    id: string;
    moduleId: string;
    title: string;
    blurb: string;
    minutes: number;
    kind: LessonKind;
    icon: string;
    body: LessonSection[];
    quiz: QuizQuestion[];
    /** The lab this lesson launches, if any */
    lab?: LabId;
}
export interface Module {
    id: string;
    title: string;
    blurb: string;
    icon: string;
    color: string;
    /** Id of this module's boss arena (see shared/utils/bosses.ts) */
    bossId: string;
    lessons: Lesson[];
}
export declare const MODULES: Module[];
export declare const ALL_LESSONS: Lesson[];
export declare const TOTAL_LESSONS: number;
export declare function getModule(moduleId: string): Module | undefined;
export declare function getLesson(moduleId: string, lessonId: string): Lesson | undefined;
export declare function lessonHref(l: Lesson): string;
export declare function bossHref(moduleId: string): string;
/** Lessons that feed a boss's fight pool (all lessons in the boss's module) */
export declare function bossPoolLessons(moduleId: string): Lesson[];
export declare function adjacentLessons(moduleId: string, lessonId: string): {
    prev?: Lesson;
    next?: Lesson;
};
