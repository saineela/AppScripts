/**
 * The Arena — real-time cooperative boss combat.
 *
 * The six module bosses come back as LIVE enemies. Each one's attack pattern
 * IS its module's concept, so the learning happens in what you dodge, what
 * you shoot, and when:
 *
 *  - The Pattern Mage      attacks in a repeating 3-step cycle (spot the pattern)
 *  - Data Drake            sends poisoned/clean data rows — triage what you shoot
 *  - The Grand Hallucinator splits into decoys with citations — verify the source
 *  - Professor Blindspot   shields one side of herself — hit the under-protected group
 *  - The Sandbox King      wears 3 defense layers — collect an exploit, then break one
 *  - The Worldsmith        changes the arena's physics rules — adapt to new assumptions
 *  - VAL-PRIME             the rogue fusion of all of them, in three phases
 *
 * Pure and deterministic-ish: fixed-step tick(30 tps), state in → state out.
 * The same engine drives the server's authoritative rooms AND the browser's
 * solo practice mode.
 */
export declare const ARENA_W = 960;
export declare const ARENA_H = 540;
/** Fixed simulation step (seconds). Server and solo client both use it. */
export declare const TICK_DT: number;
export type ArenaBossId = 'boss-pattern-mage' | 'boss-data-drake' | 'boss-hallucinator' | 'boss-blindspot' | 'boss-sandbox-king' | 'boss-worldsmith' | 'boss-val-prime';
export interface ArenaBossDef {
    id: ArenaBossId;
    name: string;
    moduleId: string;
    persona: string;
    tagline: string;
    intro: string;
    defeat: string;
    color: string;
    hp: number;
    /** hp fraction where phase 2 (and 3) begin */
    phases: number[];
    taunts: string[];
    /** per-phase mechanics (engine reads these) */
    mechanics: string[];
}
export declare const ARENA_BOSSES: ArenaBossDef[];
export declare function arenaBossById(id: string): ArenaBossDef | undefined;
/** Bosses selectable in a room; VAL-PRIME is the unlocked finale. */
export declare const SELECTABLE_BOSSES: ArenaBossDef[];
export interface ArenaPlayerInput {
    up: boolean;
    down: boolean;
    left: boolean;
    right: boolean;
    fire: boolean;
    dash: boolean;
}
export declare function emptyInput(): ArenaPlayerInput;
export interface ArenaHero {
    id: string;
    name: string;
    color: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    hp: number;
    maxHp: number;
    down: boolean;
    /** seconds until respawn (counts down) */
    respawnIn: number;
    invulnIn: number;
    dashCd: number;
    dashIn: number;
    fireCd: number;
    /** charged by an exploit node (Sandbox King) */
    charge: number;
    score: number;
    deaths: number;
    input: ArenaPlayerInput;
}
export interface ArenaBullet {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    from: 'hero' | 'boss';
    /** truth | lie | claim | fireball | chalk | slam | hero */
    kind: string;
    damage: number;
    ttl: number;
    /** hero bullets only: the shooter's id (layer-break attribution) — never serialized */
    owner?: string;
}
export interface ArenaOrb {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    ttl: number;
}
export interface ArenaMinion {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    hp: number;
    /** parrot | row | decoy | exploit */
    kind: string;
    tag?: string;
    poisoned?: boolean;
    /** decoys only — NEVER sent to clients */
    real?: boolean;
    citation?: string;
    drift: number;
}
export interface ArenaBoss {
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    phase: number;
    /** generic cooldown clock (attack scheduler) */
    atkIn: number;
    cycleIdx: number;
    /** Blindspot shield facing (radians) + rebalance timer */
    facing: number;
    rebalanceIn: number;
    /** Sandbox King remaining layers */
    layers: number;
    /** Worldsmith current rule */
    rule: string;
    ruleIn: number;
    /** Hallucinator decoy round timer */
    decoyIn: number;
    tauntIn: number;
}
export type ArenaPhase = 'playing' | 'won' | 'lost';
export interface ArenaState {
    code: string;
    bossId: ArenaBossId;
    phase: ArenaPhase;
    t: number;
    heroes: ArenaHero[];
    boss: ArenaBoss;
    bullets: ArenaBullet[];
    orbs: ArenaOrb[];
    minions: ArenaMinion[];
    /** transient center banner {text, secondsLeft} */
    banner: {
        text: string;
        left: number;
    };
    /** shared revive tokens — a death consumes one; at 0, a downed hero stays down */
    lives: number;
    nextId: number;
    flawless: boolean;
}
export type HeroColors = string[];
export declare const HERO_COLORS: string[];
export interface ArenaPlayerSpec {
    id: string;
    name: string;
}
export declare function createArenaState(code: string, bossId: ArenaBossId, players: ArenaPlayerSpec[]): ArenaState;
export declare function tick(s: ArenaState, boss: ArenaBossDef): void;
export interface PublicMinion {
    id: number;
    x: number;
    y: number;
    r: number;
    kind: string;
    tag?: string;
    poisoned?: boolean;
    citation?: string;
}
export interface PublicArenaState {
    code: string;
    bossId: ArenaBossId;
    phase: ArenaPhase;
    t: number;
    boss: {
        x: number;
        y: number;
        hp: number;
        maxHp: number;
        phase: number;
        layers: number;
        facing: number;
        rule: string;
        visible: boolean;
    };
    heroes: Array<Pick<ArenaHero, 'id' | 'name' | 'color' | 'x' | 'y' | 'hp' | 'maxHp' | 'down' | 'respawnIn' | 'charge' | 'score' | 'deaths'>>;
    bullets: Array<Pick<ArenaBullet, 'id' | 'x' | 'y' | 'r' | 'from' | 'kind'>>;
    orbs: Array<Pick<ArenaOrb, 'id' | 'x' | 'y'>>;
    minions: PublicMinion[];
    banner: {
        text: string;
        left: number;
    };
    lives: number;
    flawless: boolean;
}
export declare function publicView(s: ArenaState): PublicArenaState;
/** XP detail for an arena win, mapped by award.post (150, +50 flawless) */
export declare function arenaXpDetail(bossId: ArenaBossId, flawless: boolean): string;
