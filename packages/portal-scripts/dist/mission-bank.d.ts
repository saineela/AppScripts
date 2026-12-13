/**
 * The CyberAI Mission challenge bank.
 *
 * The original campaign was five fixed rooms in a fixed order, so a class that
 * played twice saw the same five decisions twice and learned to memorize the
 * "right" answer instead of reasoning about it.
 *
 * This bank separates the *decision* from the *situation*:
 *
 *   · MISSION_CHALLENGES — 36 real AI-governance decisions, each with three
 *     defensible-looking options and a real-world insight behind each one.
 *   · CONTEXT_FRAMES      — 16 places the decision can land (hospital, transit
 *     authority, newsroom, election office…) so the same skill has to be
 *     re-applied in an unfamiliar setting.
 *   · MISSION_TWISTS      — pressure modifiers that change the stakes mid-round.
 *
 * 36 × 16 = 576 distinct rounds, and a campaign draws five or six of them with
 * shuffled options — so the decision is never in the same position twice and no
 * two classes argue about the same script.
 */
export interface MissionOption {
    id: string;
    label: string;
    /** What happens if the team picks this — shown in the reveal */
    outcome: string;
    /** Harm added to the "world risk" meter (0 = careful, 3 = reckless) */
    harm: number;
    /** The teaching debrief — why this choice matters in real AI */
    insight: string;
}
export interface MissionLevel {
    id: string;
    /** Room name shown on the map */
    name: string;
    /** Room plate — generated rounds build it from the context frame */
    codename?: string;
    /** Story briefing */
    brief: string;
    /** The decision the team must make */
    question: string;
    options: MissionOption[];
    /** generated campaigns only: the place this decision landed in */
    context?: string;
    /** generated campaigns only: the pressure modifier text */
    twist?: string;
    /** generated campaigns only: extra harm a high-stakes twist adds if the call goes badly */
    twistHarm?: number;
    /** the AI-safety topic, for the debrief */
    topic?: string;
}
export interface MissionChallenge {
    id: string;
    name: string;
    /** the canonical room plate, for the five storyline rooms */
    codename?: string;
    /** part of the original five-room storyline */
    canon?: boolean;
    topic: string;
    brief: string;
    question: string;
    options: MissionOption[];
}
export interface ContextFrame {
    id: string;
    /** short label used in the room codename */
    tag: string;
    /** sentence that opens the re-framed brief */
    opening: string;
}
export interface MissionTwist {
    id: string;
    text: string;
    /** high-stakes twists make a bad call worse */
    harmDelta: 0 | 1;
}
export declare const MISSION_CHALLENGES: MissionChallenge[];
export declare const CONTEXT_FRAMES: ContextFrame[];
export declare const MISSION_TWISTS: MissionTwist[];
/** Distinct round instances available: every decision in every context. */
export declare const MISSION_ROUND_INSTANCES: number;
/** Total reachable rounds once twists are counted. */
export declare const MISSION_TWISTED_INSTANCES: number;
export declare const MISSION_ROUND_COUNT: {
    readonly min: 5;
    readonly max: 6;
};
/** Small deterministic PRNG (mulberry32) — the campaign must be reproducible. */
export declare function missionRng(seed: number): () => number;
export interface Campaign {
    seed: number;
    aiName: string;
    rounds: MissionLevel[];
    /** the worst harm this campaign's own options could total */
    maxHarm: number;
}
/**
 * Build a fresh campaign from a seed.
 *
 * · every round draws a different decision,
 * · every decision lands in a different context,
 * · the three options are shuffled so the careful answer is never in the same
 *   slot twice,
 * · most rounds carry a twist that changes what a wrong call costs.
 */
export declare function buildCampaign(seed: number, size?: number): Campaign;
