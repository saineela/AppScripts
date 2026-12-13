/**
 * Theme engine — the portal's look, as data.
 *
 * Everything the UI draws comes from a handful of CSS custom properties
 * (`--paper`, `--ink`, `--coral`, the `--ui-*` Nuxt UI aliases and the
 * `--bg-*` background layers). This module is pure: give it a ThemeConfig
 * and it returns the variable map, the background layers, and a shareable
 * payload. No DOM, no storage — that all lives in `app/composables/useTheme.ts`,
 * which makes every rule here unit-testable without a browser.
 *
 * Deliberate limits, so a custom theme can never break the app:
 * - palettes stay light "paper" palettes; the whole UI is ink-on-paper cards,
 *   so a dark paper would leave white cards unreadable,
 * - every colour is normalised to `#rrggbb` and every value is validated,
 * - uploaded logos are capped and must be inline `data:image/...` URLs,
 * - text that sits on the accent colour is switched automatically (`--on-accent`).
 */
/** localStorage key holding the ThemeConfig JSON */
export declare const THEME_STORAGE_KEY = "lp_theme";
/** localStorage key holding the flattened CSS variables (read pre-paint) */
export declare const THEME_VARS_KEY = "lp_theme_vars";
/** Uploaded logo ceiling — a 160px PNG/SVG data URL is far smaller than this */
export declare const LOGO_MAX_CHARS = 200000;
/** Brand name ceiling (it renders in the header mark) */
export declare const BRAND_NAME_MAX = 24;
export type BackgroundId = 'paper' | 'glow' | 'aurora' | 'grid' | 'dots' | 'stripes' | 'sunset' | 'mint';
export type PatternId = 'none' | 'grid' | 'dots' | 'stripes';
/** Where a background's glow colour comes from */
export type GlowToken = 'accent' | 'ink' | 'none' | string;
export interface BackgroundSpec {
    id: BackgroundId;
    name: string;
    blurb: string;
    glow1: GlowToken;
    glow2: GlowToken;
    glow3: GlowToken;
    pattern: PatternId;
}
/**
 * Background choices. Glows tint with the student's accent colour, so picking
 * "Aurora" and a blue accent give blue light — the pattern stays ink-coloured.
 */
export declare const BACKGROUNDS: BackgroundSpec[];
export declare const BACKGROUND_IDS: BackgroundId[];
export declare function backgroundSpec(id: string): BackgroundSpec;
export interface ThemeConfig {
    /** Wordmark next to the mark (portal title, header, login card) */
    brandName: string;
    /** Inline `data:image/...` logo, or null to use the rotated initial tile */
    logo: string | null;
    /** Page colour */
    paper: string;
    /** Text + hard shadows */
    ink: string;
    /** Primary colour: buttons, active nav, glows, selection */
    accent: string;
    bg: BackgroundId;
}
export declare const DEFAULT_THEME: ThemeConfig;
export interface ThemePreset {
    id: string;
    name: string;
    blurb: string;
    theme: ThemeConfig;
}
/** Full palettes, each already readable — the fastest way to restyle the portal */
export declare const THEME_PRESETS: ThemePreset[];
export declare const PAPER_SWATCHES: string[];
export declare const INK_SWATCHES: string[];
export declare const ACCENT_SWATCHES: string[];
/** Accepts `#rgb` / `#rrggbb` (any case) and returns lower-case `#rrggbb`, else null */
export declare function normalizeHex(value: unknown): string | null;
/** Blend two colours; `t` = 0 keeps `a`, 1 gives `b` */
export declare function mixHex(a: string, b: string, t: number): string;
export declare function hexToRgba(hex: string, alpha: number): string;
/** WCAG relative luminance (0 = black, 1 = white) */
export declare function relativeLuminance(hex: string): number;
export declare function contrastRatio(a: string, b: string): number;
/**
 * White or ink — whichever stays readable on the given colour. White is the
 * house style for filled buttons, so it only gives way when it fails 3:1
 * (a bright accent like orange or yellow).
 */
export declare function readableOn(background: string): string;
/** The nearest readable ink to `ink` against `paper` (used by "fix contrast") */
export declare function readableInkFor(paper: string, current: string): string;
export interface BackgroundLayers {
    base: Record<string, string>;
    pattern: Record<string, string>;
}
/**
 * The three glow layers + the texture layer for a background, as inline styles.
 * Mirrors the `html`/`body::before` rules in `app/assets/css/main.css`, and is
 * what the /customize picker previews render with.
 */
export declare function backgroundLayers(theme: ThemeConfig, bg?: BackgroundId): BackgroundLayers;
/**
 * The complete variable map for a theme. Every key here is also what
 * `reset()` clears off `<html>`, so the stylesheet defaults take back over.
 */
export declare function themeCssVars(input: ThemeConfig): Record<string, string>;
/** Keys `reset()` has to clear — one theme's worth of variables */
export declare function themeVarKeys(): string[];
/** Coerce anything (localStorage, a share link, a stale schema) into a safe theme */
export declare function normalizeTheme(raw: unknown): ThemeConfig;
export declare function isDefaultTheme(theme: ThemeConfig): boolean;
/**
 * Same question, colours only. Branding is not the visitor's to choose any
 * more (a teacher or the admin owns it), so "have I changed anything?" has to
 * ignore the wordmark and the logo or every student would read as custom.
 */
export declare function isDefaultColors(theme: ThemeConfig): boolean;
/** Body text needs 4.5:1; accent-filled buttons are large/graphic, so 3:1 */
export declare function themeIsReadable(theme: ThemeConfig): boolean;
/**
 * Share-safe payload: colours and background only. Neither the logo nor the
 * wordmark travels — branding belongs to a teacher or the admin, so a link can
 * never carry somebody's name into another student's header.
 */
export declare function encodeTheme(theme: ThemeConfig): string;
export declare function decodeTheme(payload: string | null | undefined): ThemeConfig | null;
/** Build the share link for a theme against the current origin */
export declare function themeShareUrl(theme: ThemeConfig, origin?: string): string;
/**
 * Source of the tiny inline script that applies the stored variables before the
 * first paint (no flash of the default palette). Kept here so the storage key
 * lives in exactly one place.
 */
export declare function themeBootScript(): string;
