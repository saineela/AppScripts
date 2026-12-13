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
// ---------------------------------------------------------------------------
// Pattern helpers (pure, testable)
// ---------------------------------------------------------------------------
/** Pad rows to a common width so slightly ragged art still renders. */
export function normalizePattern(pattern) {
    const w = pattern.reduce((m, r) => Math.max(m, r.length), 0);
    return pattern.map((r) => r.padEnd(w, '.'));
}
/** Every non-transparent char in the pattern must exist in the palette. */
export function validateSprite(pattern, palette) {
    const missing = new Set();
    for (const row of normalizePattern(pattern)) {
        for (const ch of row) {
            if (ch !== '.' && !(ch in palette))
                missing.add(ch);
        }
    }
    return [...missing];
}
/** Frame B: mirror the bottom `legRows` rows (swap the stride). */
export function mirrorLegs(pattern, legRows = 4) {
    const rows = normalizePattern(pattern);
    const cut = Math.max(0, rows.length - legRows);
    const top = rows.slice(0, cut);
    const legs = rows.slice(cut).map((r) => [...r].reverse().join(''));
    return [...top, ...legs];
}
/** Horizontal mirror of a whole pattern (used to face right). */
export function flipPattern(pattern) {
    return normalizePattern(pattern).map((r) => [...r].reverse().join(''));
}
// ---------------------------------------------------------------------------
// Palettes
// ---------------------------------------------------------------------------
const OUT = '#1a1710';
const SKIN = '#f4c78f';
const SKIN_SH = '#d9a468';
export const HERO_PALETTE = {
    o: OUT,
    h: '#5f3a12', // hair
    s: SKIN,
    S: SKIN_SH,
    w: '#fdfbf4', // eye white
    k: OUT, // pupil
    c: '#ec3750', // jacket — the portal coral
    d: '#b3243c', // jacket shade
    p: '#2f6fb0', // pants
    b: '#3f2f1d', // boots
    a: '#3f2f1d', // boot strap
    g: '#f4b73f', // goggles/trim
};
export const ZOMBIE_PALETTE = {
    o: OUT,
    f: '#7fb069', // flesh (sickly green)
    F: '#5c8a4a',
    e: '#ffd23f', // glowing eyes
    r: '#6b7280', // rags
    R: '#4b5563',
    c: '#7c3aed', // circuitry veins (corrupted data)
    m: '#dc2626', // mouth
};
export const GLITCH_PALETTE = {
    o: OUT,
    f: '#8b5cf6',
    F: '#6d28d9',
    e: '#22d3ee',
    r: '#312e81',
    R: '#1e1b4b',
    c: '#f0abfc',
    m: '#22d3ee',
};
export const PHISHER_PALETTE = { ...ZOMBIE_PALETTE, f: '#38bdf8', F: '#0284c7', c: '#f0abfc' };
export const PHISH_RAGS = { ...PHISHER_PALETTE };
export const KIDDIE_PALETTE = { ...ZOMBIE_PALETTE, f: '#a3a3a3', F: '#737373' };
export const BOTNET_PALETTE = { ...ZOMBIE_PALETTE, f: '#ef4444', F: '#b91c1c', e: '#ff9e3f' };
export const BOSSMAN_PALETTE = {
    o: OUT,
    d: '#171717', // chassis
    D: '#2b2b2b', // chassis light
    r: '#dc2626', // corruption
    R: '#7f1d1d', // deep corruption
    p: '#8b5cf6', // data bits
    y: '#fbbf24', // crown gold
    w: '#fef3c7', // glow core
    g: '#3f3f46', // grill
};
export const TILE_PALETTE = {
    o: OUT,
    g: '#9fce6a', // grass light
    G: '#7fae4e', // grass dark
    t: '#b6e07f', // grass tuft
    p: '#e0c98f', // path
    P: '#c4a86c', // path dark
    w: '#4aa5d4', // water
    W: '#2f7fae', // water deep
    T: '#3e7c3a', // tree canopy
    U: '#2e5e2c', // tree canopy dark
    k: '#6b4a2b', // trunk / wood
    K: '#513722', // trunk dark
    r: '#d6543f', // roof
    R: '#a83a2c', // roof dark
    x: '#f4ecd8', // wall plaster
    X: '#d8ccb2', // wall shade
    b: '#3f74c9', // build plot dirt flag
    l: '#37b3a0', // lab teal
    L: '#25857a',
    s: '#9aa3ad', // steel (tower/turret)
    S: '#6e7883',
    c: '#f4b73f', // warning stripes
    v: '#8b5cf6', // glitch purple
    V: '#6d28d9',
    e: '#22d3ee', // glitch cyan
    y: '#fde68a', // light glow
};
// ---------------------------------------------------------------------------
// Characters — 12×16 chibi (hero) / 12×14 zombies
// ---------------------------------------------------------------------------
// Hero patterns live in hero-sprites.ts — pure data, no circular imports.
export const HERO_WALK = 6; // px per frame at scale 3
const ZOMBIE_BODY = [
    '...oooo.....',
    '..offffo....',
    '..ofeffo....',
    '..offffo....',
    '..omffo.....',
    '..offffo....',
    '.ocrrrrco...',
    'ocrrrrrrco..',
    '.orrrrrro...',
    '..orrrro....',
    '..ofF.Ffo...',
    '..ofo.ofo...',
    '..ofo.ofo...',
    '..oo..oo....',
];
export const ZOMBIES = {
    'script-kiddie': { id: 'script-kiddie', pattern: ZOMBIE_BODY, palette: KIDDIE_PALETTE },
    deepfake: { id: 'deepfake', pattern: ZOMBIE_BODY, palette: GLITCH_PALETTE },
    phisher: { id: 'phisher', pattern: ZOMBIE_BODY, palette: PHISHER_PALETTE },
    botnet: { id: 'botnet', pattern: ZOMBIE_BODY, palette: BOTNET_PALETTE },
};
/** The AI Bossman — 24×26 colossus (battle scene draws it at scale 6). */
export const BOSSMAN_BIG = [
    '.......oyyyyyyo.........',
    '......oyyyyyyyyo........',
    '.....oyyrrrrrryyo.......',
    '....ooddddddddoo........',
    '...oddddddddddddo.......',
    '..oddDddddddDdddo.......',
    '..odrrddddddrrdo........',
    '..odrrrddddrrrrdo.......',
    '..oddddddddddddo........',
    '..odddwwddddwwdo........',
    '..oddwwwwddwwwwdo.......',
    '..oddwrrwddwrrwdo.......',
    '..oddwwwwddwwwwdo.......',
    '..odddwwddddwwdo........',
    '..odggggggggggdo........',
    '..odggggggggggdo........',
    '.oddddddddddddddo.......',
    '.odDddddddddddDdo.......',
    '.oddddddddddddddo.......',
    '..oddddddddddddo........',
    '..o.dddddddddd.o........',
    '..o..oppppppo..o........',
    '.....oppoppop...........',
    '.....opppppo............',
    '....oddooooDDo..........',
    '....oooo....oooo........',
];
/**
 * The generic Arena monster — 20×18. Every boss uses this silhouette with
 * its own palette so each fight still reads as a different creature.
 */
export const BOSS_MONSTER = [
    '..oo..........oo....',
    '.ohho........ohho...',
    '.ohhho..oo..ohhho...',
    '..ooohhohhohhooo....',
    '..oddddddddddddo....',
    '.oddDdddddddddDdo...',
    '.oddDdddddddddDdo...',
    'oddddddddddddddddo..',
    'odwwwdddddddwwwwdo..',
    'odwkwdddddddwkwkdo..',
    'odwwwdddddddwwwwdo..',
    'oddddddddddddddddo..',
    'oddmmmmmmmmmmmmddo..',
    '.oddddddddddddddo...',
    '..oddddddddddddo....',
    '..odDdddddddDdo.....',
    '..odddddddddddo.....',
    '...ooo....ooo.......',
];
export const BOSS_MONSTER_PALETTE = {
    o: '#1a1710',
    h: '#171717', // horns
    d: '#171717',
    D: '#3f3f46',
    w: '#ffffff',
    k: '#1a1710',
    m: '#ec3750', // mouth
};
/** Build a boss palette by re-skinning the monster body to the boss color. */
export function bossPaletteFor(color) {
    return { ...BOSS_MONSTER_PALETTE, d: color, D: shade(color, 1.35), m: shade(color, 0.6), h: shade(color, 0.5) };
}
/** Hero palette re-jacketed to a squad color (per-player tinting). */
export function heroPaletteFor(color) {
    return { ...HERO_PALETTE, c: color, d: shade(color, 0.72), g: shade(color, 1.4) };
}
/** Lighten (f > 1) or darken (f < 1) a hex color. */
export function shade(hex, f) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
    const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
    const r = ch((n >> 16) & 255);
    const g = ch((n >> 8) & 255);
    const b = ch(n & 255);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}
/** Bossman overworld shadow — floating corrupted king (16×16). */
export const BOSSMAN_SMALL = [
    '.....oooo.......',
    '....oyyyyo......',
    '...oyrrrryo.....',
    '..ooddddddoo....',
    '.oddDddddDddo...',
    '.odrrddddrrdo...',
    '.oddwwddwwddo...',
    '.odwwwwwwwwdo...',
    '.odggggggggdo...',
    '..odddddddo.....',
    '..o.dddddd.o....',
    '....oppppo......',
    '....opppppo.....',
    '...odo....odo...',
    '...oo......oo...',
    '................',
];
// ---------------------------------------------------------------------------
// Tiles — 16×16
// ---------------------------------------------------------------------------
export const TILES = {
    grass: [
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggGgggggggggGgg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggGgggggggg',
        'gggggggggggggggg',
        'ggGggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'ggggggggggGggggg',
        'gggggggggggggggg',
        'ggggGggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
    ],
    tuft: [
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'ggggggtggggggggg',
        'gggggtttgggggggg',
        'gggggggtgggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggtgggggg',
        'ggggggggtttggggg',
        'gggggggggtgggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
    ],
    path: [
        'pppppppppppppppp',
        'ppppppPppppppppp',
        'pppppppppppppPpp',
        'pppppppppppppppp',
        'ppPppppppppppppp',
        'ppppppppppPppppp',
        'pppppppppppppppp',
        'pppppppppppppppp',
        'pppppppppppppppp',
        'pppPpppppppppppp',
        'pppppppppppppppp',
        'ppppppppppppppPp',
        'pppppppppppppppp',
        'ppppppPppppppppp',
        'pppppppppppppppp',
        'pppppppppppppppp',
    ],
    water: [
        'wwwwwwwwwwwwwwww',
        'wwWwwwwwwwwwwwww',
        'wwwwwwwwwwWwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwwWwwwwwwwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwWw',
        'wwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwWwwwwwwwwwwww',
        'wwwwwwwwwwWwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwwWwwwwwwwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwww',
        'wwwwwwwwwwwwwwww',
    ],
    tree: [
        'TTTTTTTTTTTTTT..',
        'TTTTTTTTTTTTTTT.',
        'TTUTTTTTTTUTTTT.',
        'TTTTTTTTTTTTTTT.',
        'TTTTTUTTTTTTTUT.',
        '.TTTTTTTTTTTTT..',
        '.TTTTTTTTTTTTT..',
        '..TTTTTTTTTTT...',
        '...TTTTTTTTT....',
        '....kkkkkkk.....',
        '....kKkkkKk.....',
        '....kkkkkkk.....',
        '....kKkkkkk.....',
        '...ggkkkKkgg....',
        '..gggggggggg....',
        '..gggggggggg....',
    ],
    house: [
        '....rrrrrrrr....',
        '..rrrrrrrrrrrr..',
        '.rrRrrrrrrrrRrr.',
        'rrrrrrrrrrrrrrrr',
        'rRrrrrRRrrrrrRrr',
        'xxxxxxxxxxxxxxxx',
        'xxXxxxxxxxxxxxxx',
        'xxxxxxxoKooooxxx',
        'xxxxxxxoKokKoxxx',
        'xxXxxxxoKokKoxxx',
        'xxxxxxxoKokKoxxx',
        'xxXxxxxoKokKoxxx',
        'xxxxxxxoKKKKoxxx',
        'xxXxxxxxxxxxxxxx',
        'xxxxxxxxxxxxxxxx',
        'XXXXXXXXXXXXXXXX',
    ],
    lab: [
        'llllllllllllllll',
        'lLLLLLLLLLLLLlll',
        'llllllllllllllll',
        'llssssssssssslll',
        'llsLLLLLLLlsLlll',
        'llsLyyyyyylsllll',
        'llsLyLLLyyLsllll',
        'llsLyLLLyyLsllll',
        'llsLyyyyyylsllll',
        'llsLLLLLLLLsllll',
        'llssssssssssslll',
        'llllllllllllllll',
        'lloooollllooooll',
        'lllxollllllolxll',
        'lllxollllllolxll',
        'LLLLLLLLLLLLLLLL',
    ],
    tower: [
        '......ssss......',
        '....ssssssss....',
        '...ssseeeesss...',
        '...ssseeeesss...',
        '....ssssssss....',
        '.....ssssss.....',
        '.....sSSSSs.....',
        '.....ssssss.....',
        '.....ssssss.....',
        '.....sSSSSs.....',
        '.....ssssss.....',
        '.....ssssss.....',
        '....ssssssss....',
        '...ssssssssss...',
        '...gggggggggg...',
        '...gggggggggg...',
    ],
    plot: [
        'kkkkkkkkkkkkkkkk',
        'kKKkkkKKKKkkkKKk',
        'kkkkkkkkkkkkkkkk',
        'kkkKKkkkkkkKKkkk',
        'kkkkkkkkkkkkkkkk',
        'kKKkkkkKKkkkkkkk',
        'kkkkkkkkkkkkkkkk',
        'kkkkKKkkkkkkKKkk',
        'kkkkkkkkkkkkkkkk',
        'kKKkkkkkkkkkkkkk',
        'kkkkkkkkKKkkkkkk',
        'kkkkkkkkkkkkkkkk',
        'kkkKKkkkkkkkkkkk',
        'kkkkkkkkkkKKkkkk',
        'kkkkkkkkkkkkkkkk',
        'KKkkkkkKKkkkkkKK',
    ],
    fence: [
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gkkkkkkkkkkkkkkg',
        'gkKKkKKKKKkKKkkg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gkkkkkkkkkkkkkkg',
        'gkKKkKKKKKkKKkkg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gggkkgggggkkgggg',
        'gggggggggggggggg',
    ],
    flowers: [
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggyggggggggggyg',
        'gggyggggggggggyg',
        'ggyyygggggggyyyg',
        'gggyggggggggggyg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'ggggggggggyggggg',
        'ggggggggggyggggg',
        'ggggggggyyyggggg',
        'ggggggggggyggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
    ],
    glitch: [
        'vveevveevveevvee',
        'veeveeevveeeveev',
        'eevvvvveeevvvvee',
        'vvveeeeeeeveeevv',
        'veeeeeeeeeeeeeev',
        'veeeVVVVVVVeeeev',
        'veeVVVVVVVVVeeev',
        'veeVVVVVVVVVeeev',
        'veeVVVVVVVVVeeev',
        'veeVVVVVVVVVeeev',
        'veeeVVVVVVVeeeev',
        'veeeeeeeeeeeeeev',
        'vvveeeeeeeveeevv',
        'eevvvvveeevvvvee',
        'veeveeevveeeveev',
        'vveevveevveevvee',
    ],
    // built structures on the plot line (east of the base)
    wallb: [
        'kkkkkkkkkkkkkkkk',
        'kKKkkkKKKKkkkKKk',
        'kkkkkkkkkkkkkkkk',
        'kKKKKkkkkkkkKKkk',
        'kkkkkkkkkkkkkkkk',
        'kkkKKKKkkkKKKKkk',
        'kkkkkkkkkkkkkkkk',
        'kKKkkkkkkkkkkKKk',
        'kkkkkkkkkkkkkkkk',
        'kkkkKKKKkkkkkkkk',
        'kkkkkkkkkkkkkkkk',
        'kKKKKkkkkkkkKKkk',
        'kkkkkkkkkkkkkkkk',
        'kkkKKKKkkkKKKKkk',
        'kkkkkkkkkkkkkkkk',
        'KKKKKKKKKKKKKKKK',
    ],
    turret: [
        'gggggggggggggggg',
        'gggggssssssggggg',
        'gggsssssssssgggg',
        'gggssyysssssgggg',
        'ggggsssssssggggg',
        'gggggssssggggggg',
        'ggggggssgggggggg',
        'ggggggssgggggggg',
        'gggggssssggggggg',
        'ggggssssssgggggg',
        'ggggssssssgggggg',
        'gggggssssggggggg',
        'ggggggssgggggggg',
        'ggggggssgggggggg',
        'gggggggggggggggg',
        'gggggggggggggggg',
    ],
    // an Alloy Jet on its launch pad — jets had no tile, so a built jet left the
    // plot looking empty while its count sat in the panel
    jetpad: [
        'gggggggggggggggg',
        'gggggcggggggcggg',
        'ggggggsssssggggg',
        'gggggsssssssgggg',
        'ggggssSsssSsssgg',
        'gggsssssssssssgg',
        'gggsssyyyyysssgg',
        'gggsssyyyyysssgg',
        'gggsssssssssssgg',
        'ggggsssssssssggg',
        'gggggsssssssgggg',
        'ggggssSsssSsssgg',
        'gggsssssssssssgg',
        'gggkkkkkkkkkkkgg',
        'gggkkkkkkkkkkkgg',
        'gggggggggggggggg',
    ],
    // a Clean-Room Lab module — teal clean room with a glowing flask window
    labpad: [
        'gggggggggggggggg',
        'ggggllllllllgggg',
        'gggllllllllllggg',
        'ggglLLLLLLLLlggg',
        'ggglLyyyyyyLlggg',
        'ggglLywwwwyLlggg',
        'ggglLywwwwyLlggg',
        'ggglLyyyyyyLlggg',
        'ggglLLLLLLLLlggg',
        'ggglLLsLLsLLlggg',
        'gggllllllllllggg',
        'ggggllllllllgggg',
        'ggggLLLLLLLLgggg',
        'gggLLLLLLLLLLggg',
        'ggglollllllllggg',
        'gggggggggggggggg',
    ],
    dome: [
        'gggggggeeeeeeggg',
        'ggggeeeeeeeeeegg',
        'ggeeeeeweeeeeeeg',
        'geeeeewwwweeeeeg',
        'geeeewwwwwweeeeg',
        'geeewwwwwwwweeeg',
        'geewwwwwwwwwweeg',
        'geewwwwwwwwwweeg',
        'geewwwwwwwwwweeg',
        'geewwwwwwwwwweeg',
        'ggeewwwwwwwweegg',
        'ggeewwwwwwwweegg',
        'gggeewwwwwweeggg',
        'ggggeeeeeeeegggg',
        'ggggggeeeegggggg',
        'gggggggggggggggg',
    ],
};
export class PixelBank {
    cache = new Map();
    scale;
    constructor(scale = 3) {
        this.scale = scale;
    }
    /** Bake (and cache) a sprite frame. `bFrame` mirrors the bottom rows. */
    frame(id, pattern, palette, bFrame = false, legRows = 4) {
        const key = `${id}:${bFrame ? 'b' : 'a'}`;
        const hit = this.cache.get(key);
        if (hit)
            return hit;
        const rows = bFrame ? mirrorLegs(pattern, legRows) : normalizePattern(pattern);
        const h = rows.length;
        const w = rows[0].length;
        const canvas = document.createElement('canvas');
        canvas.width = w * this.scale;
        canvas.height = h * this.scale;
        const ctx = canvas.getContext('2d');
        for (let y = 0; y < h; y++) {
            const row = rows[y];
            for (let x = 0; x < w; x++) {
                const ch = row[x];
                if (ch === '.')
                    continue;
                const color = palette[ch];
                if (!color)
                    continue;
                ctx.fillStyle = color;
                ctx.fillRect(x * this.scale, y * this.scale, this.scale, this.scale);
            }
        }
        const f = { canvas, w: canvas.width, h: canvas.height };
        this.cache.set(key, f);
        return f;
    }
    /** Blit a cached frame. `flip` mirrors horizontally (face right). */
    draw(ctx, id, pattern, palette, x, y, opts = {}) {
        const f = this.frame(id, pattern, palette, opts.bFrame ?? false, opts.legRows ?? 4);
        const scale = opts.scale ?? 1;
        const w = f.w * scale;
        const h = f.h * scale;
        ctx.save();
        if (opts.alpha !== undefined)
            ctx.globalAlpha = opts.alpha;
        if (opts.flip) {
            ctx.translate(x + w, y);
            ctx.scale(-1, 1);
            ctx.drawImage(f.canvas, 0, 0, w, h);
        }
        else {
            ctx.drawImage(f.canvas, Math.round(x), Math.round(y), w, h);
        }
        ctx.restore();
    }
    /** Draw a 16×16 world tile at pixel position (already scaled). */
    tile(ctx, id, x, y, animFrame = 0) {
        const pattern = TILES[id];
        if (!pattern)
            return;
        const f = this.frame(`tile:${id}`, pattern, TILE_PALETTE, animFrame % 2 === 1, 0);
        ctx.drawImage(f.canvas, Math.round(x), Math.round(y));
    }
    clear() {
        this.cache.clear();
    }
}
/** Pixel-perfect setup for a canvas context. */
export function pixelCtx(canvas, logicalW, logicalH) {
    const dpr = 1; // pixel art: keep the integer grid, let CSS scale
    if (canvas.width !== logicalW * dpr) {
        canvas.width = logicalW * dpr;
        canvas.height = logicalH * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx)
        return null;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    return ctx;
}
