/**
 * PixelArt — a tiny GBA-style sprite bank.
 *
 * Sprites are hand-drawn as character matrices (one char per pixel, '.'
 * transparent) with a palette map. The renderer bakes each sprite into an
 * offscreen canvas once, then blits it with `imageSmoothingEnabled = false`
 * for crisp chunky pixels. Walk frame B mirrors the bottom rows — the same
 * trick the Game Boy used to double its animation budget.
 *
 * Pure data + canvas baking: the patterns are unit-testable without a DOM.
 */
/** Pad rows to a common width so slightly ragged art still renders. */
export declare function normalizePattern(pattern: string[]): string[];
/** Every non-transparent char in the pattern must exist in the palette. */
export declare function validateSprite(pattern: string[], palette: Record<string, string>): string[];
/** Frame B: mirror the bottom `legRows` rows (swap the stride). */
export declare function mirrorLegs(pattern: string[], legRows?: number): string[];
/** Horizontal mirror of a whole pattern (used to face right). */
export declare function flipPattern(pattern: string[]): string[];
export declare const HERO_PALETTE: Record<string, string>;
export declare const ZOMBIE_PALETTE: Record<string, string>;
export declare const GLITCH_PALETTE: Record<string, string>;
export declare const PHISHER_PALETTE: Record<string, string>;
export declare const PHISH_RAGS: Record<string, string>;
export declare const KIDDIE_PALETTE: Record<string, string>;
export declare const BOTNET_PALETTE: Record<string, string>;
export declare const BOSSMAN_PALETTE: Record<string, string>;
export declare const TILE_PALETTE: Record<string, string>;
export declare const HERO_WALK = 6;
export interface ZombieSpriteDef {
    id: string;
    pattern: string[];
    palette: Record<string, string>;
}
export declare const ZOMBIES: Record<string, ZombieSpriteDef>;
/** The AI Bossman — 24×26 colossus (battle scene draws it at scale 6). */
export declare const BOSSMAN_BIG: string[];
/**
 * The generic Arena monster — 20×18. Every boss uses this silhouette with
 * its own palette so each fight still reads as a different creature.
 */
export declare const BOSS_MONSTER: string[];
export declare const BOSS_MONSTER_PALETTE: Record<string, string>;
/** Build a boss palette by re-skinning the monster body to the boss color. */
export declare function bossPaletteFor(color: string): Record<string, string>;
/** Hero palette re-jacketed to a squad color (per-player tinting). */
export declare function heroPaletteFor(color: string): Record<string, string>;
/** Lighten (f > 1) or darken (f < 1) a hex color. */
export declare function shade(hex: string, f: number): string;
/** Bossman overworld shadow — floating corrupted king (16×16). */
export declare const BOSSMAN_SMALL: string[];
export declare const TILES: Record<string, string[]>;
export interface SpriteFrame {
    canvas: HTMLCanvasElement;
    w: number;
    h: number;
}
export interface DrawOpts {
    flip?: boolean;
    alpha?: number;
    scale?: number;
}
export declare class PixelBank {
    private cache;
    private scale;
    constructor(scale?: number);
    /** Bake (and cache) a sprite frame. `bFrame` mirrors the bottom rows. */
    frame(id: string, pattern: string[], palette: Record<string, string>, bFrame?: boolean, legRows?: number): SpriteFrame;
    /** Blit a cached frame. `flip` mirrors horizontally (face right). */
    draw(ctx: CanvasRenderingContext2D, id: string, pattern: string[], palette: Record<string, string>, x: number, y: number, opts?: DrawOpts & {
        bFrame?: boolean;
        legRows?: number;
    }): void;
    /** Draw a 16×16 world tile at pixel position (already scaled). */
    tile(ctx: CanvasRenderingContext2D, id: keyof typeof TILES, x: number, y: number, animFrame?: number): void;
    clear(): void;
}
/** Pixel-perfect setup for a canvas context. */
export declare function pixelCtx(canvas: HTMLCanvasElement, logicalW: number, logicalH: number): CanvasRenderingContext2D | null;
