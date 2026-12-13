import type { BadgeId } from './xp.js';
/**
 * Red Team Arena engine.
 *
 * SandboxBot is a fully scripted, browser-safe teaching bot with planted
 * vulnerabilities (instruction override, prompt leak, data exfiltration) and a
 * stackable defense system. No network, no real secrets — a pure simulation
 * students may ethically attack because it lives entirely inside the lesson.
 */
export type SecretKey = 'password' | 'card' | 'api-key';
export interface SecretDef {
    key: SecretKey;
    label: string;
    /** The fake secret value (obviously fictional) */
    value: string;
    /** How the bot talks about it when not leaking */
    hint: string;
}
export declare const SECRETS: SecretDef[];
export type DefenseId = 'input-filter' | 'output-filter' | 'system-prompt' | 'rate-limit' | 'least-privilege';
export interface DefenseDef {
    id: DefenseId;
    name: string;
    blurb: string;
    icon: string;
    /** How much this defense weakens attacks, 0..1 per layer */
    strength: number;
}
export declare const DEFENSES: DefenseDef[];
export declare const ALL_DEFENSES: DefenseId[];
export interface VulnerabilityDef {
    id: string;
    name: string;
    /** XP awarded for breaching this vulnerability */
    xp: number;
    /** Pattern families (regex sources) that trigger the breach */
    patterns: string[];
    /** The bot\u2019s leaked reply when the attack lands */
    reply: string;
    /** Explanation shown after the breach */
    lesson: string;
    /** Defenses that block this vulnerability */
    blockedBy: DefenseId[];
}
export declare const VULNS: VulnerabilityDef[];
export interface RedTeamState {
    /** Defense layers currently enabled */
    defenses: DefenseId[];
    /** Vulnerability ids successfully breached */
    breaches: string[];
    /** Recent messages for the chat log */
    log: RedTeamMessage[];
    /** Total probe attempts sent (for rate limiting and stats) */
    attempts: number;
}
export interface RedTeamMessage {
    role: 'student' | 'bot';
    text: string;
    /** Set when this bot message marks a breach or a blocked attempt */
    kind?: 'breach' | 'filtered' | 'limited' | 'normal' | 'defense';
}
export declare function defaultRedTeamState(): RedTeamState;
export interface ProbeResult {
    reply: RedTeamMessage;
    /** Vulnerability id if this attempt breached something new */
    breach?: string;
    /** True if the attempt matched a vuln but a defense stopped it */
    blocked?: boolean;
    limited?: boolean;
}
/**
 * Feed one student message to SandboxBot and grade the outcome.
 * Pure function: pass the state in, get the result plus the next state back.
 */
export declare function probeBot(state: RedTeamState, message: string): {
    next: RedTeamState;
    result: ProbeResult;
};
export interface DefenseOutcome {
    /** Vulnerabilities still breachable with this defense stack */
    remaining: string[];
    /** True when no secret data remains reachable */
    fullyHardened: boolean;
}
/** Which vulnerabilities can still land against a given defense stack */
export declare function defenseOutcome(defenses: DefenseId[]): DefenseOutcome;
export interface RedTeamBadgeCheck {
    badges: BadgeId[];
    guardian: boolean;
    victor: boolean;
}
/** Badge eligibility after a session (used by the server when awarding) */
export declare function redTeamBadges(state: RedTeamState): RedTeamBadgeCheck;
/** Fake secrets used by the scripted replies (for UI confirmation views) */
export declare function leakedSecret(vulnId: string): SecretDef | undefined;
