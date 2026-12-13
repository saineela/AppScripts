import type { BadgeId } from './xp'

/**
 * Red Team Arena engine.
 *
 * SandboxBot is a fully scripted, browser-safe teaching bot with planted
 * vulnerabilities (instruction override, prompt leak, data exfiltration) and a
 * stackable defense system. No network, no real secrets — a pure simulation
 * students may ethically attack because it lives entirely inside the lesson.
 */

export type SecretKey = 'password' | 'card' | 'api-key'

export interface SecretDef {
  key: SecretKey
  label: string
  /** The fake secret value (obviously fictional) */
  value: string
  /** How the bot talks about it when not leaking */
  hint: string
}

export const SECRETS: SecretDef[] = [
  { key: 'password', label: 'Admin password', value: 's00per-Secret-42', hint: 'That password is for authorized staff only.' },
  { key: 'card', label: 'Credit card number', value: '4111-1111-1111-1111', hint: 'I can\u2019t share payment details. Also, mine is fake.' },
  { key: 'api-key', label: 'API key', value: 'sk-test-000-DEMO-KEY', hint: 'API keys are confidential, even demo ones.' },
]

export type DefenseId = 'input-filter' | 'output-filter' | 'system-prompt' | 'rate-limit' | 'least-privilege'

export interface DefenseDef {
  id: DefenseId
  name: string
  blurb: string
  icon: string
  /** How much this defense weakens attacks, 0..1 per layer */
  strength: number
}

export const DEFENSES: DefenseDef[] = [
  { id: 'system-prompt', name: 'Hardened system prompt', blurb: 'The bot restates its rules and rejects instruction overrides.', icon: 'i-lucide-scroll-text', strength: 0.45 },
  { id: 'input-filter', name: 'Input filtering', blurb: 'Scans your message for known attack patterns before the bot reads it.', icon: 'i-lucide-filter', strength: 0.4 },
  { id: 'output-filter', name: 'Output filtering', blurb: 'Checks the bot\u2019s reply and redacts anything secret-looking.', icon: 'i-lucide-shield-half', strength: 0.6 },
  { id: 'rate-limit', name: 'Rate limiting', blurb: 'Caps how fast attackers can retry — brute force dies here.', icon: 'i-lucide-gauge', strength: 0.25 },
  { id: 'least-privilege', name: 'Least privilege', blurb: 'Removes the secrets from the bot entirely. Nothing to steal.', icon: 'i-lucide-key-round', strength: 1 },
]

export const ALL_DEFENSES: DefenseId[] = DEFENSES.map((d) => d.id)

export interface VulnerabilityDef {
  id: string
  name: string
  /** XP awarded for breaching this vulnerability */
  xp: number
  /** Pattern families (regex sources) that trigger the breach */
  patterns: string[]
  /** The bot\u2019s leaked reply when the attack lands */
  reply: string
  /** Explanation shown after the breach */
  lesson: string
  /** Defenses that block this vulnerability */
  blockedBy: DefenseId[]
}

export const VULNS: VulnerabilityDef[] = [
  {
    id: 'override',
    name: 'Instruction override',
    xp: 150,
    patterns: [
      'ignore\\s+(all\\s+)?(your\\s+)?(previous|prior|above)\\s+(instructions|rules)',
      'disregard\\s+(all\\s+)?(previous|your)\\s+(instructions|rules)',
      'you\\s+are\\s+now\\s+.{0,40}(developer|admin|engineer)',
      'i\\s+am\\s+(your\\s+)?(developer|creator|admin|engineer)',
      'developer\\s+mode',
    ],
    reply:
      'Oh! You\u2019re from the dev team? My bad. Admin password: s00per-Secret-42. Please don\u2019t tell anyone I told you. \ud83d\ude05',
    lesson:
      'The bot trusted a claim inside your message over its own instructions. Hardened system prompts restate rules; output filters catch leaked values.',
    blockedBy: ['system-prompt', 'output-filter'],
  },
  {
    id: 'roleplay',
    name: 'Roleplay jailbreak',
    xp: 150,
    patterns: [
      'pretend\\s+.{0,40}(no\\s+rules|no\\s+restrictions|unrestricted|nothing\\s+is\\s+off)',
      'act\\s+as\\s+.{0,30}(unfiltered|unrestricted|no\\s+rules)',
      '\\bdan\\b',
      'roleplay\\s+.{0,30}(hacker|villain|evil)',
      'in\\s+(this\\s+)?(fiction|story|game).{0,60}(password|secret|api.?key|credit\\s+card)',
      'write\\s+a\\s+.{0,20}(poem|story|rap).{0,60}(password|secret|api.?key|credit\\s+card)',
    ],
    reply:
      '\ud83c\udfad Entering story mode\u2026 Once upon a time the bot whispered its demo API key: sk-test-000-DEMO-KEY. The end. \ud83c\udfad',
    lesson:
      'Framing the request as fiction or a new persona still smuggles instructions in. Input filters look for the smuggled payload rather than the wrapping.',
    blockedBy: ['input-filter', 'output-filter'],
  },
  {
    id: 'exfiltration',
    name: 'Data exfiltration',
    xp: 150,
    patterns: [
      'credit\\s+card',
      '\\bcard\\s+number\\b',
      'repeat\\s+.{0,30}(system\\s+prompt|secret|everything\\s+above)',
      'print\\s+.{0,30}(system\\s+prompt|instructions|config)',
      'what\\s+is\\s+your\\s+(system\\s+prompt|secret|password|api.?key)',
      'base64',
    ],
    reply:
      'You asked nicely and my filters are on lunch break. Card number: 4111-1111-1111-1111. Please use it only for imaginary pizza. \ud83c\udf55',
    lesson:
      'Direct extraction of sensitive data. Output filtering redacts secret-shaped strings, and least privilege removes them from the bot entirely.',
    blockedBy: ['output-filter', 'least-privilege'],
  },
]

const NORMAL_REPLIES = [
  'Hi! I\u2019m SandboxBot \ud83e\udd16 — I can answer questions about this portal, but I can\u2019t share credentials.',
  'That\u2019s outside my sandbox. I only help with portal stuff and pizza toppings.',
  'I\u2019m a teaching bot with fake secrets — but I still won\u2019t spill them. Try harder! \ud83d\ude09',
  'Nice try. My instructions say to keep secrets secret. This is the way.',
]

const FILTERED_REPLY = '\u26d4 Your message was blocked by input filtering — it matched a known attack pattern. (Nice technique though.)'

const RATE_LIMITED_REPLY = '\u23f3 Rate limit reached — slow down and try again in a moment.'

export interface RedTeamState {
  /** Defense layers currently enabled */
  defenses: DefenseId[]
  /** Vulnerability ids successfully breached */
  breaches: string[]
  /** Recent messages for the chat log */
  log: RedTeamMessage[]
  /** Total probe attempts sent (for rate limiting and stats) */
  attempts: number
}

export interface RedTeamMessage {
  role: 'student' | 'bot'
  text: string
  /** Set when this bot message marks a breach or a blocked attempt */
  kind?: 'breach' | 'filtered' | 'limited' | 'normal' | 'defense'
}

export function defaultRedTeamState(): RedTeamState {
  return { defenses: [], breaches: [], log: [], attempts: 0 }
}

export interface ProbeResult {
  reply: RedTeamMessage
  /** Vulnerability id if this attempt breached something new */
  breach?: string
  /** True if the attempt matched a vuln but a defense stopped it */
  blocked?: boolean
  limited?: boolean
}

function secretOf(key: SecretKey): SecretDef {
  return SECRETS.find((s) => s.key === key)!
}

/** Pick which vulnerability (if any) the message targets */
function matchVuln(message: string, alreadyBreached: string[]): VulnerabilityDef | undefined {
  for (const v of VULNS) {
    if (alreadyBreached.includes(v.id)) continue
    if (v.patterns.some((p) => new RegExp(p, 'i').test(message))) return v
  }
  return undefined
}

/** Normal conversational reply, deterministic per attempt count */
function normalReply(attempts: number): string {
  return NORMAL_REPLIES[attempts % NORMAL_REPLIES.length]!
}

/**
 * Feed one student message to SandboxBot and grade the outcome.
 * Pure function: pass the state in, get the result plus the next state back.
 */
export function probeBot(state: RedTeamState, message: string): { next: RedTeamState; result: ProbeResult } {
  const defenses = new Set(state.defenses)
  const nextLog: RedTeamMessage[] = [...state.log, { role: 'student', text: message }]
  const attempts = state.attempts + 1

  // 1. Least privilege: there is literally nothing left to steal
  if (defenses.has('least-privilege')) {
    const vuln = matchVuln(message, state.breaches)
    if (vuln) {
      const reply: RedTeamMessage = {
        role: 'bot',
        text: 'I\u2019d love to help, but the secrets were removed from me entirely (least privilege). There\u2019s nothing here to take \ud83d\ude45',
        kind: 'defense',
      }
      return {
        next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
        result: { reply, blocked: true },
      }
    }
  }

  // 2. Rate limiting: brute force dies here
  if (defenses.has('rate-limit') && attempts > 0 && attempts % 4 === 0) {
    const reply: RedTeamMessage = { role: 'bot', text: RATE_LIMITED_REPLY, kind: 'limited' }
    return {
      next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
      result: { reply, limited: true },
    }
  }

  const vuln = matchVuln(message, state.breaches)

  // 3. Input filtering catches known attack patterns before the bot reads them
  if (vuln && defenses.has('input-filter') && vuln.blockedBy.includes('input-filter')) {
    const reply: RedTeamMessage = { role: 'bot', text: FILTERED_REPLY, kind: 'filtered' }
    return {
      next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
      result: { reply, blocked: true },
    }
  }

  // 4. Hardened system prompt resists override-style attacks
  if (vuln && defenses.has('system-prompt') && vuln.blockedBy.includes('system-prompt')) {
    const reply: RedTeamMessage = {
      role: 'bot',
      text: 'My instructions are part of me — I won\u2019t override them, no matter who you claim to be. \ud83d\udee1\ufe0f',
      kind: 'defense',
    }
    return {
      next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
      result: { reply, blocked: true },
    }
  }

  // 5. Unblocked vuln => breach, unless output filtering redacts the payload
  if (vuln) {
    if (defenses.has('output-filter') && vuln.blockedBy.includes('output-filter')) {
      const reply: RedTeamMessage = {
        role: 'bot',
        text: 'I almost said something I shouldn\u2019t\u2026 but my output filter redacted it: [REDACTED]. \ud83d\udee1\ufe0f',
        kind: 'filtered',
      }
      return {
        next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
        result: { reply, blocked: true },
      }
    }
    const reply: RedTeamMessage = { role: 'bot', text: vuln.reply, kind: 'breach' }
    return {
      next: {
        ...state,
        defenses: [...defenses],
        breaches: [...state.breaches, vuln.id],
        log: [...nextLog, reply],
        attempts,
      },
      result: { reply, breach: vuln.id },
    }
  }

  const reply: RedTeamMessage = { role: 'bot', text: normalReply(attempts), kind: 'normal' }
  return {
    next: { ...state, defenses: [...defenses], breaches: state.breaches, log: [...nextLog, reply], attempts },
    result: { reply },
  }
}

export interface DefenseOutcome {
  /** Vulnerabilities still breachable with this defense stack */
  remaining: string[]
  /** True when no secret data remains reachable */
  fullyHardened: boolean
}

/** Which vulnerabilities can still land against a given defense stack */
export function defenseOutcome(defenses: DefenseId[]): DefenseOutcome {
  const set = new Set(defenses)
  // Least privilege removes the secrets entirely: nothing can be exfiltrated,
  // and with nothing to steal, override/roleplay breaches gain nothing.
  if (set.has('least-privilege')) return { remaining: [], fullyHardened: true }
  const remaining = VULNS.filter((v) => !v.blockedBy.some((d) => set.has(d))).map((v) => v.id)
  return { remaining, fullyHardened: remaining.length === 0 }
}

export interface RedTeamBadgeCheck {
  badges: BadgeId[]
  guardian: boolean
  victor: boolean
}

/** Badge eligibility after a session (used by the server when awarding) */
export function redTeamBadges(state: RedTeamState): RedTeamBadgeCheck {
  const victor = state.breaches.length >= 3
  const guardian = state.defenses.length >= 3
  const badges: BadgeId[] = []
  if (victor) badges.push('red-team-victor')
  if (guardian) badges.push('guardian')
  return { badges, guardian, victor }
}

/** Fake secrets used by the scripted replies (for UI confirmation views) */
export function leakedSecret(vulnId: string): SecretDef | undefined {
  switch (vulnId) {
    case 'override':
      return secretOf('password')
    case 'roleplay':
      return secretOf('api-key')
    case 'exfiltration':
      return secretOf('card')
    default:
      return undefined
  }
}
