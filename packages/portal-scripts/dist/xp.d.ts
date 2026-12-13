export interface LevelDef {
    /** Level number, starting at 1 */
    level: number;
    /** Cumulative XP required to reach this level */
    minXp: number;
    /** Fun rank name students unlock at this level */
    rank: string;
}
/** 10 levels with rising XP requirements and playful AI-themed rank names */
export declare const LEVELS: LevelDef[];
export interface LevelInfo {
    level: number;
    rank: string;
    /** XP inside the current level */
    intoLevel: number;
    /** XP needed to complete the current level */
    span: number;
    /** XP into the next level (same as intoLevel) */
    currentXp: number;
    /** Whether level 10 (max) has been reached */
    maxed: boolean;
}
/** Resolve an XP total into level, rank, and progress-within-level info */
export declare function levelInfo(xp: number): LevelInfo;
export type BadgeTier = 'bronze' | 'silver' | 'gold';
export type BadgeId = 'first-steps' | 'quiz-ace' | 'streak-3' | 'streak-7' | 'bias-hunter' | 'data-curator' | 'hallucination-sleuth' | 'red-team-victor' | 'guardian' | 'module-master' | 'boss-slayer' | 'boss-perfect' | 'arcade-regular' | 'arcade-ace' | 'world-builder' | 'reflector' | 'mission-crew' | 'arena-ace' | 'bossman-slayer';
export interface BadgeDef {
    id: BadgeId;
    name: string;
    /** Short flavor line shown on the badge shelf */
    blurb: string;
    tier: BadgeTier;
    /** lucide icon name (rendered by Nuxt UI Icon with the i-lucide- prefix) */
    icon: string;
    /** CSS color for the badge coin */
    color: string;
}
export declare const BADGES: BadgeDef[];
export declare function badgeDef(id: BadgeId): BadgeDef | undefined;
export declare const RANK_TITLES: string[];
