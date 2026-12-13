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

// ---------------------------------------------------------------- storage keys

/** localStorage key holding the ThemeConfig JSON */
export const THEME_STORAGE_KEY = 'lp_theme'
/** localStorage key holding the flattened CSS variables (read pre-paint) */
export const THEME_VARS_KEY = 'lp_theme_vars'
/** Uploaded logo ceiling — a 160px PNG/SVG data URL is far smaller than this */
export const LOGO_MAX_CHARS = 200_000
/** Brand name ceiling (it renders in the header mark) */
export const BRAND_NAME_MAX = 24

// ------------------------------------------------------------------- palette

export type BackgroundId =
  | 'paper'
  | 'glow'
  | 'aurora'
  | 'grid'
  | 'dots'
  | 'stripes'
  | 'sunset'
  | 'mint'

export type PatternId = 'none' | 'grid' | 'dots' | 'stripes'

/** Where a background's glow colour comes from */
export type GlowToken = 'accent' | 'ink' | 'none' | string

export interface BackgroundSpec {
  id: BackgroundId
  name: string
  blurb: string
  glow1: GlowToken
  glow2: GlowToken
  glow3: GlowToken
  pattern: PatternId
}

/**
 * Background choices. Glows tint with the student's accent colour, so picking
 * "Aurora" and a blue accent give blue light — the pattern stays ink-coloured.
 */
export const BACKGROUNDS: BackgroundSpec[] = [
  { id: 'paper', name: 'Plain paper', blurb: 'No light, no pattern — a clean sheet', glow1: 'none', glow2: 'none', glow3: 'none', pattern: 'none' },
  { id: 'glow', name: 'Coral glow', blurb: 'The default: accent light top-left, mint top-right', glow1: 'accent', glow2: '#50e3c2', glow3: 'none', pattern: 'none' },
  { id: 'aurora', name: 'Aurora', blurb: 'Accent, blue, purple — three lights across the page', glow1: 'accent', glow2: '#338eda', glow3: '#8b5cf6', pattern: 'none' },
  { id: 'grid', name: 'Blueprint grid', blurb: 'Accent glow over faint ink graph paper', glow1: 'accent', glow2: '#338eda', glow3: 'none', pattern: 'grid' },
  { id: 'dots', name: 'Dot paper', blurb: 'Soft accent light over ink dots', glow1: 'accent', glow2: 'accent', glow3: 'none', pattern: 'dots' },
  { id: 'stripes', name: 'Diagonal stripes', blurb: 'Quiet ink stripes, no glow at all', glow1: 'none', glow2: 'none', glow3: 'none', pattern: 'stripes' },
  { id: 'sunset', name: 'Sunset', blurb: 'Orange low, violet high', glow1: '#ff8c37', glow2: '#8b5cf6', glow3: 'none', pattern: 'none' },
  { id: 'mint', name: 'Mint lab', blurb: 'Cool mint and blue lights', glow1: '#50e3c2', glow2: '#338eda', glow3: 'none', pattern: 'none' },
]

export const BACKGROUND_IDS: BackgroundId[] = BACKGROUNDS.map((b) => b.id)

export function backgroundSpec(id: string): BackgroundSpec {
  return BACKGROUNDS.find((b) => b.id === id) ?? BACKGROUNDS[1]!
}

// --------------------------------------------------------------------- theme

export interface ThemeConfig {
  /** Wordmark next to the mark (portal title, header, login card) */
  brandName: string
  /** Inline `data:image/...` logo, or null to use the rotated initial tile */
  logo: string | null
  /** Page colour */
  paper: string
  /** Text + hard shadows */
  ink: string
  /** Primary colour: buttons, active nav, glows, selection */
  accent: string
  bg: BackgroundId
}

export const DEFAULT_THEME: ThemeConfig = {
  brandName: 'EthoMe',
  logo: null,
  paper: '#fffdf8',
  ink: '#171717',
  accent: '#ec3750',
  bg: 'glow',
}

export interface ThemePreset {
  id: string
  name: string
  blurb: string
  theme: ThemeConfig
}

/** Full palettes, each already readable — the fastest way to restyle the portal */
export const THEME_PRESETS: ThemePreset[] = [
  { id: 'hackedu', name: 'HackEdu Coral', blurb: 'Warm paper, ink type, coral primary', theme: { ...DEFAULT_THEME } },
  { id: 'blueprint', name: 'Blueprint', blurb: 'Cool paper, navy ink, blue primary', theme: { brandName: 'EthoMe', logo: null, paper: '#f4f8fd', ink: '#0f2740', accent: '#338eda', bg: 'grid' } },
  { id: 'mint-lab', name: 'Mint Lab', blurb: 'Pale mint paper, deep green primary', theme: { brandName: 'EthoMe', logo: null, paper: '#f5fdfa', ink: '#10241f', accent: '#0f9d76', bg: 'mint' } },
  { id: 'sunset', name: 'Sunset Deck', blurb: 'Cream paper, warm ink, orange primary', theme: { brandName: 'EthoMe', logo: null, paper: '#fff9f2', ink: '#2b1b12', accent: '#ff8c37', bg: 'sunset' } },
  { id: 'grape', name: 'Grape Soda', blurb: 'Lilac paper, violet primary, aurora light', theme: { brandName: 'EthoMe', logo: null, paper: '#faf7ff', ink: '#221636', accent: '#8b5cf6', bg: 'aurora' } },
  { id: 'graphite', name: 'Graphite', blurb: 'Neutral paper and ink, monochrome accent', theme: { brandName: 'EthoMe', logo: null, paper: '#f5f5f3', ink: '#111111', accent: '#111111', bg: 'stripes' } },
  { id: 'berry', name: 'Berry Jam', blurb: 'Blush paper, berry primary, dot paper', theme: { brandName: 'EthoMe', logo: null, paper: '#fdf4f6', ink: '#33151d', accent: '#b3277d', bg: 'dots' } },
  { id: 'slate', name: 'Slate Lab', blurb: 'Cool grey paper, slate primary', theme: { brandName: 'EthoMe', logo: null, paper: '#f4f6f8', ink: '#1b2430', accent: '#334155', bg: 'paper' } },
]

export const PAPER_SWATCHES = ['#fffdf8', '#ffffff', '#f5f5f3', '#f4f8fd', '#f5fdfa', '#fff9f2', '#faf7ff', '#fdf4f6']
export const INK_SWATCHES = ['#171717', '#0f2740', '#10241f', '#2b1b12', '#221636', '#1b2430', '#33151d', '#3f3f46']
export const ACCENT_SWATCHES = ['#ec3750', '#338eda', '#0f9d76', '#ff8c37', '#8b5cf6', '#b3277d', '#f1c40f', '#111111']

// -------------------------------------------------------------------- colours

/** Accepts `#rgb` / `#rrggbb` (any case) and returns lower-case `#rrggbb`, else null */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const raw = value.trim().toLowerCase()
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(raw)
  if (short) return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`
  return /^#[0-9a-f]{6}$/.test(raw) ? raw : null
}

function channels(hex: string): [number, number, number] {
  const h = normalizeHex(hex) ?? '#000000'
  return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
}

function toHex(rgb: readonly number[]): string {
  return '#' + rgb.map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')).join('')
}

/** Blend two colours; `t` = 0 keeps `a`, 1 gives `b` */
export function mixHex(a: string, b: string, t: number): string {
  const [r1, g1, b1] = channels(a)
  const [r2, g2, b2] = channels(b)
  const k = Math.max(0, Math.min(1, t))
  return toHex([r1 + (r2 - r1) * k, g1 + (g2 - g1) * k, b1 + (b2 - b1) * k])
}

export function hexToRgba(hex: string, alpha: number): string {
  const [r, g, b] = channels(hex)
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(2)})`
}

/** WCAG relative luminance (0 = black, 1 = white) */
export function relativeLuminance(hex: string): number {
  const lin = channels(hex).map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]
}

export function contrastRatio(a: string, b: string): number {
  const [x, y] = [relativeLuminance(a), relativeLuminance(b)].sort((m, n) => n - m) as [number, number]
  return (x + 0.05) / (y + 0.05)
}

/**
 * White or ink — whichever stays readable on the given colour. White is the
 * house style for filled buttons, so it only gives way when it fails 3:1
 * (a bright accent like orange or yellow).
 */
export function readableOn(background: string): string {
  const white = contrastRatio('#ffffff', background)
  if (white >= 3) return '#ffffff'
  return contrastRatio(DEFAULT_THEME.ink, background) > white ? DEFAULT_THEME.ink : '#ffffff'
}

/** The nearest readable ink to `ink` against `paper` (used by "fix contrast") */
export function readableInkFor(paper: string, current: string): string {
  if (contrastRatio(current, paper) >= 4.5) return current
  return readableOn(paper)
}

// ------------------------------------------------------------------ background

const GLOW_ALPHA = [0.09, 0.11, 0.09]

function resolveGlow(token: GlowToken, theme: ThemeConfig): string {
  if (token === 'none') return 'transparent'
  if (token === 'accent') return hexToRgba(theme.accent, GLOW_ALPHA[0]!)
  if (token === 'ink') return hexToRgba(theme.ink, GLOW_ALPHA[0]!)
  return hexToRgba(normalizeHex(token) ?? theme.accent, GLOW_ALPHA[0]!)
}

export interface BackgroundLayers {
  base: Record<string, string>
  pattern: Record<string, string>
}

/**
 * The three glow layers + the texture layer for a background, as inline styles.
 * Mirrors the `html`/`body::before` rules in `app/assets/css/main.css`, and is
 * what the /customize picker previews render with.
 */
export function backgroundLayers(theme: ThemeConfig, bg: BackgroundId = theme.bg): BackgroundLayers {
  const vars = themeCssVars({ ...theme, bg })
  const glows = [vars['--bg-glow-1']!, vars['--bg-glow-2']!, vars['--bg-glow-3']!]
  return {
    base: {
      backgroundColor: vars['--paper']!,
      backgroundImage: [
        `radial-gradient(circle at 6% 8%, ${glows[0]}, transparent 22rem)`,
        `radial-gradient(circle at 90% 12%, ${glows[1]}, transparent 24rem)`,
        `radial-gradient(circle at 50% 108%, ${glows[2]}, transparent 26rem)`,
      ].join(', '),
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'auto, auto, auto',
    },
    pattern: {
      backgroundImage: vars['--bg-pattern']!,
      backgroundSize: vars['--bg-pattern-size']!,
      backgroundRepeat: vars['--bg-pattern-repeat']!,
      opacity: vars['--bg-pattern-opacity']!,
    },
  }
}

function patternImage(pattern: PatternId, theme: ThemeConfig): { image: string; size: string; repeat: string; opacity: string } {
  switch (pattern) {
    case 'grid':
      return {
        image: [
          `linear-gradient(to right, ${hexToRgba(theme.ink, 0.1)} 1px, transparent 1px)`,
          `linear-gradient(to bottom, ${hexToRgba(theme.ink, 0.1)} 1px, transparent 1px)`,
        ].join(', '),
        size: '28px 28px',
        repeat: 'repeat',
        opacity: '1',
      }
    case 'dots':
      return {
        image: `radial-gradient(${hexToRgba(theme.ink, 0.16)} 1.5px, transparent 1.6px)`,
        size: '22px 22px',
        repeat: 'repeat',
        opacity: '1',
      }
    case 'stripes':
      return {
        image: `repeating-linear-gradient(135deg, ${hexToRgba(theme.ink, 0.07)} 0 1px, transparent 1px 14px)`,
        size: 'auto',
        repeat: 'repeat',
        opacity: '1',
      }
    default:
      return { image: 'none', size: '28px 28px', repeat: 'repeat', opacity: '0' }
  }
}

// ---------------------------------------------------------------- css output

/**
 * The complete variable map for a theme. Every key here is also what
 * `reset()` clears off `<html>`, so the stylesheet defaults take back over.
 */
export function themeCssVars(input: ThemeConfig): Record<string, string> {
  const theme = normalizeTheme(input)
  const { paper, ink, accent } = theme
  const sunk = mixHex(paper, ink, 0.05)
  const line = mixHex(paper, ink, 0.14)
  const muted = mixHex(ink, paper, 0.42)
  const dimmed = mixHex(ink, paper, 0.55)
  const accented = mixHex(paper, ink, 0.06)
  const borderAccented = mixHex(paper, ink, 0.26)
  const elevated = relativeLuminance(paper) >= 0.5 ? mixHex(paper, '#ffffff', 0.7) : mixHex(paper, '#ffffff', 0.06)
  const onAccent = readableOn(accent)
  const spec = backgroundSpec(theme.bg)
  const texture = patternImage(spec.pattern, theme)

  return {
    // brand tokens the components already use
    '--paper': paper,
    '--paper-sunk': sunk,
    '--paper-elevated': elevated,
    '--ink': ink,
    '--muted-ink': muted,
    '--line': line,
    '--coral': accent,
    '--accent-hover': onAccent === '#ffffff' ? mixHex(accent, '#000000', 0.1) : mixHex(accent, '#ffffff', 0.16),
    '--accent-tint': mixHex(paper, accent, 0.1),
    '--on-accent': onAccent,
    // Nuxt UI semantic aliases (see main.css)
    '--ui-bg': paper,
    '--ui-bg-elevated': elevated,
    '--ui-bg-accented': accented,
    '--ui-bg-muted': sunk,
    '--ui-border': line,
    '--ui-border-accented': borderAccented,
    '--ui-text': ink,
    '--ui-text-muted': muted,
    '--ui-text-dimmed': dimmed,
    '--ui-text-highlighted': ink,
    '--ui-primary': accent,
    // background layers
    '--bg-glow-1': resolveGlow(spec.glow1, theme),
    '--bg-glow-2': resolveGlow(spec.glow2, theme),
    '--bg-glow-3': resolveGlow(spec.glow3, theme),
    '--bg-pattern': texture.image,
    '--bg-pattern-size': texture.size,
    '--bg-pattern-repeat': texture.repeat,
    '--bg-pattern-opacity': texture.opacity,
  }
}

/** Keys `reset()` has to clear — one theme's worth of variables */
export function themeVarKeys(): string[] {
  return Object.keys(themeCssVars(DEFAULT_THEME))
}

// ------------------------------------------------------------------ validate

/** Coerce anything (localStorage, a share link, a stale schema) into a safe theme */
export function normalizeTheme(raw: unknown): ThemeConfig {
  const input = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const text = typeof input.brandName === 'string' ? input.brandName.trim().slice(0, BRAND_NAME_MAX) : ''
  const logo = typeof input.logo === 'string' && input.logo.startsWith('data:image/') && input.logo.length <= LOGO_MAX_CHARS
    ? input.logo
    : null
  const bg = typeof input.bg === 'string' && BACKGROUND_IDS.includes(input.bg as BackgroundId)
    ? (input.bg as BackgroundId)
    : DEFAULT_THEME.bg
  return {
    brandName: text || DEFAULT_THEME.brandName,
    logo,
    paper: normalizeHex(input.paper) ?? DEFAULT_THEME.paper,
    ink: normalizeHex(input.ink) ?? DEFAULT_THEME.ink,
    accent: normalizeHex(input.accent) ?? DEFAULT_THEME.accent,
    bg,
  }
}

export function isDefaultTheme(theme: ThemeConfig): boolean {
  const t = normalizeTheme(theme)
  return t.brandName === DEFAULT_THEME.brandName
    && t.logo === DEFAULT_THEME.logo
    && isDefaultColors(t)
}

/**
 * Same question, colours only. Branding is not the visitor's to choose any
 * more (a teacher or the admin owns it), so "have I changed anything?" has to
 * ignore the wordmark and the logo or every student would read as custom.
 */
export function isDefaultColors(theme: ThemeConfig): boolean {
  const t = normalizeTheme(theme)
  return t.paper === DEFAULT_THEME.paper
    && t.ink === DEFAULT_THEME.ink
    && t.accent === DEFAULT_THEME.accent
    && t.bg === DEFAULT_THEME.bg
}

/** Body text needs 4.5:1; accent-filled buttons are large/graphic, so 3:1 */
export function themeIsReadable(theme: ThemeConfig): boolean {
  const t = normalizeTheme(theme)
  return contrastRatio(t.ink, t.paper) >= 4.5 && contrastRatio(readableOn(t.accent), t.accent) >= 3
}

// ------------------------------------------------------------- share payloads

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(payload: string): string | null {
  try {
    const padded = payload.replace(/-/g, '+').replace(/_/g, '/')
    const binary = atob(padded + '='.repeat((4 - (padded.length % 4)) % 4))
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return new TextDecoder().decode(bytes)
  } catch {
    return null
  }
}

/**
 * Share-safe payload: colours and background only. Neither the logo nor the
 * wordmark travels — branding belongs to a teacher or the admin, so a link can
 * never carry somebody's name into another student's header.
 */
export function encodeTheme(theme: ThemeConfig): string {
  const t = normalizeTheme(theme)
  return toBase64Url(JSON.stringify({ v: 1, p: t.paper, i: t.ink, a: t.accent, b: t.bg }))
}

export function decodeTheme(payload: string | null | undefined): ThemeConfig | null {
  if (typeof payload !== 'string' || payload.length === 0 || payload.length > 2000) return null
  const json = fromBase64Url(payload.trim())
  if (!json) return null
  try {
    const parsed = JSON.parse(json) as Record<string, unknown>
    if (typeof parsed !== 'object' || parsed === null) return null
    // Require at least three recognised colour fields, so garbage payloads read
    // as "no theme". A legacy `n` (name) is accepted and ignored.
    const fields = ['p', 'i', 'a', 'b'].filter((k) => typeof (parsed as Record<string, unknown>)[k] === 'string')
    if (fields.length < 3) return null
    return normalizeTheme({ paper: parsed.p, ink: parsed.i, accent: parsed.a, bg: parsed.b })
  } catch {
    return null
  }
}

/** Build the share link for a theme against the current origin */
export function themeShareUrl(theme: ThemeConfig, origin = ''): string {
  return `${origin}/customize?theme=${encodeTheme(theme)}`
}

// ------------------------------------------------------------------- pre-paint

/**
 * Source of the tiny inline script that applies the stored variables before the
 * first paint (no flash of the default palette). Kept here so the storage key
 * lives in exactly one place.
 */
export function themeBootScript(): string {
  return `(function(){try{var d=document.documentElement,r=localStorage.getItem(${JSON.stringify(THEME_VARS_KEY)});`
    + `if(!r)return;var o=JSON.parse(r);for(var k in o){if(/^--[a-z0-9-]+$/.test(k)&&typeof o[k]==='string')d.style.setProperty(k,o[k])}}catch(e){}})()`
}
