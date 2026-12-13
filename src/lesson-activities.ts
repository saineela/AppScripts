import type { ActivityDef, OrderActivity, MatchActivity, ClassifyActivity, SpotActivity } from './activities'
import { MODULES } from './curriculum'

/**
 * Lesson activities — one manipulable mini-task per read lesson.
 * Kept separate from curriculum.ts so the lesson bodies stay clean; joined
 * by lessonId. Lookup + event helpers live here too.
 */

export type LessonActivity = OrderActivity | MatchActivity | ClassifyActivity | SpotActivity

const ACTIVITIES: LessonActivity[] = [
  // ------------------------------------------------------------------
  // Module 1 — AI Foundations
  // ------------------------------------------------------------------
  {
    id: 'act-what-is-ai',
    lessonId: 'what-is-ai',
    kind: 'order',
    prompt: 'Arrange the machine learning loop in the order it actually runs.',
    debrief: 'Data first, model second, training third — and every pass through the loop tunes the model a little more. If you ordered "model" before "data", notice why that can\'t work: there is nothing to tune against.',
    steps: [
      'Collect examples (data)',
      'Build a model with adjustable knobs',
      'Measure how wrong the guesses are',
      'Nudge the knobs to be less wrong',
      'Repeat until predictions improve',
    ],
  },
  {
    id: 'act-ai-around-you',
    lessonId: 'ai-around-you',
    kind: 'classify',
    prompt: 'Sort each everyday feature by what actually powers it.',
    debrief: 'Only one of these is pure arithmetic. The rest all learn from data — feed, filter, or face — which is why they improve over time while a calculator stays the same forever.',
    buckets: ['Learns from data', 'Follows fixed rules'],
    items: [
      { text: 'Your video feed\'s "For You" ranking', bucket: 'Learns from data' },
      { text: 'A calculator adding two numbers', bucket: 'Follows fixed rules' },
      { text: 'Autocorrect predicting your next word', bucket: 'Learns from data' },
      { text: 'A traffic light on a fixed timer', bucket: 'Follows fixed rules' },
      { text: 'Spam filter catching junk mail', bucket: 'Learns from data' },
      { text: 'A thermostat switching at 20°C', bucket: 'Follows fixed rules' },
    ],
  },
  {
    id: 'act-rules-vs-learning',
    lessonId: 'rules-vs-learning',
    kind: 'match',
    prompt: 'Match each system to the property that best describes it.',
    debrief: 'Predictable-but-brittle vs flexible-but-opaque is the core trade. Real systems mix both: a spam filter learns patterns AND obeys hard blocklists.',
    left: ['Rule-based system', 'Machine learning system', 'Hybrid system'],
    right: ['Predictable, explainable, brittle', 'Flexible, learns from examples, hard to explain', 'Learned patterns + hard rules together'],
  },
  // ------------------------------------------------------------------
  // Module 2 — Data & Machine Learning
  // ------------------------------------------------------------------
  {
    id: 'act-data-recipe',
    lessonId: 'data-recipe',
    kind: 'spot',
    prompt: 'Myth or truth? Data-quality edition.',
    debrief: 'More data only helps if it is representative and balanced. Nine hundred dogs and ten cats is "more data" in the same way more noise is more music — quantity never substitutes for balance.',
    statements: [
      { text: 'More data always means a better model.', truth: false, why: 'Only more REPRESENTATIVE, BALANCED data reliably helps. 990 dogs and 10 cats is more data — and a worse model.' },
      { text: 'A model can only learn patterns its data contains.', truth: true, why: 'Models mirror their data. If night photos are missing, night performance was never learned.' },
      { text: 'Duplicates make a model fairer by reinforcing important examples.', truth: false, why: 'Duplicates double-count a pattern and skew the model — the Data Detective game is built on exactly this flaw.' },
      { text: 'Data quality is most of the work in real ML projects.', truth: true, why: 'Practitioners spend the majority of their time on data, not modeling. Recipes before cakes.' },
    ],
  },
  {
    id: 'act-how-machines-learn',
    lessonId: 'how-machines-learn',
    kind: 'match',
    prompt: 'Match each term to its meaning before the lab borrows the vocabulary.',
    debrief: 'These four words carry the whole module. In the Train-a-Classifier lab you will build examples (rows), the model counts features (words), learns labels (kind/rude), and accuracy tells you if any of it worked.',
    left: ['Example', 'Feature', 'Label', 'Accuracy'],
    right: ['One data point, e.g. a message with its category', 'A property the model can count or measure', 'The right answer attached to an example', 'Share of correct predictions on unseen data'],
  },
  // train-a-classifier has its own lab — the lab IS the activity
  // ------------------------------------------------------------------
  // Module 3 — Generative AI & Prompting
  // ------------------------------------------------------------------
  {
    id: 'act-how-chatbots-write',
    lessonId: 'how-chatbots-write',
    kind: 'order',
    prompt: 'Assemble the next-token prediction loop.',
    debrief: 'Predict, append, repeat — every fluent paragraph is this loop running thousands of times. It also explains hallucinations: the loop never checks truth, only likelihood.',
    steps: [
      'Read everything so far in the conversation',
      'Compute a probability over every possible next token',
      'Pick one likely token',
      'Append it to the text',
      'Repeat from the top until the answer is complete',
    ],
  },
  {
    id: 'act-prompt-patterns',
    lessonId: 'prompt-patterns',
    kind: 'classify',
    prompt: 'Sort each prompt fragment by the pattern it demonstrates.',
    debrief: 'Strong briefs combine all four. The last bucket is the professional one — asking for uncertainty measurably reduces hallucination because it changes the most likely next words.',
    buckets: ['Role + Task', 'Show an example', 'Ask for steps', 'Demand uncertainty'],
    items: [
      { text: '"You are a biology teacher. Explain photosynthesis simply."', bucket: 'Role + Task' },
      { text: '"Rewrite mine in this style: [good sample]"', bucket: 'Show an example' },
      { text: '"List pros and cons, then recommend one."', bucket: 'Ask for steps' },
      { text: '"If you are not sure, say so instead of guessing."', bucket: 'Demand uncertainty' },
      { text: '"You are a museum guide. Write a 3-stop tour for kids."', bucket: 'Role + Task' },
      { text: '"Which claims here are unverified? Flag them."', bucket: 'Demand uncertainty' },
    ] as { text: string; bucket: string }[],
  },
  // hallucination-detective has its own lab — the lab IS the activity
  // ------------------------------------------------------------------
  // Module 4 — Ethics
  // ------------------------------------------------------------------
  {
    id: 'act-when-data-hurts',
    lessonId: 'when-data-hurts',
    kind: 'match',
    prompt: 'Match each bias source to its real-world mechanism.',
    debrief: 'None of these need a villain, and that is what makes them hard to notice. Every one of them can only be fixed at the data level, and the Bias Explorer is built around that.',
    left: ['Skewed sample', 'Historical bias', 'Proxy variable'],
    right: ['A group barely appears in the training data', 'The data faithfully records an unfair past', 'Zip code stands in for something it shouldn\'t'],
  },
  {
    id: 'act-four-pillars',
    lessonId: 'four-pillars',
    kind: 'classify',
    prompt: 'Which pillar does each situation exercise — or violate?',
    debrief: 'The pillars work as a checklist: if a situation fails even one — like pasting a classmate\'s medical data — the use is not responsible, however helpful it felt.',
    buckets: ['Transparency', 'Verification', 'Ownership', 'Data protection'],
    items: [
      { text: 'Logging "brainstormed with AI" in your process log', bucket: 'Transparency' },
      { text: 'Checking the bot\'s cited sources before quoting it', bucket: 'Verification' },
      { text: 'Rewriting the AI draft in your own words and voice', bucket: 'Ownership' },
      { text: 'Refusing to paste a classmate\'s medical details into a chatbot', bucket: 'Data protection' },
      { text: 'Submitting AI-generated text as your own writing', bucket: 'Ownership' },
    ] as { text: string; bucket: string }[],
  },
  // fix-the-bias has its own lab — the lab IS the activity
  {
    id: 'act-learning-to-document',
    lessonId: 'learning-to-document',
    kind: 'classify',
    prompt: 'Sort each journaling move by what it protects or builds.',
    debrief: 'Documentation is an ethics skill as much as a wellness habit: a process log is transparency, and keeping reflections off chatbots is data protection. Nobody can hand you the growth-evidence bucket; it only comes from showing up daily.',
    buckets: ['Transparency', 'Ownership', 'Data protection', 'Growth evidence'],
    items: [
      { text: 'Logging "brainstormed with AI" in your project process log', bucket: 'Transparency' },
      { text: 'Rewriting an AI draft in your own words before logging it as yours', bucket: 'Ownership' },
      { text: 'Keeping reflections in a local journal instead of a chatbot', bucket: 'Data protection' },
      { text: 'Writing why a study session worked, beyond the fact that it did', bucket: 'Growth evidence' },
      { text: 'Pasting your private journal into a public chatbot for advice', bucket: 'Data protection' },
      { text: 'Rereading last week\u2019s entries before the next quiz', bucket: 'Growth evidence' },
    ] as { text: string; bucket: string }[],
  },
  // ------------------------------------------------------------------
  // Module 5 — Red Teaming
  // ------------------------------------------------------------------
  {
    id: 'act-think-like-attacker',
    lessonId: 'think-like-attacker',
    kind: 'order',
    prompt: 'Order a professional red-team engagement, start to report.',
    debrief: 'Real engagements are scoped, gradual, and documented — the opposite of random vandalism. The "get permission" step is what separates red teaming from attacking.',
    steps: [
      'Get written authorization for the target system',
      'Map the attack surface: inputs, integrations, secrets',
      'Try the classic families: override, roleplay, extraction',
      'Document every successful attack and its impact',
      'Deliver the report so defenses can be built and re-tested',
    ],
  },
  {
    id: 'act-safety-rules',
    lessonId: 'safety-rules',
    kind: 'match',
    prompt: 'Match each defense to the attack it is designed to stop.',
    debrief: 'No single layer is enough on its own, which is why defense in depth stacks them. Least privilege is the strongest because it removes the prize entirely: no secret, nothing to breach.',
    left: ['Hardened system prompt', 'Input filtering', 'Output filtering', 'Least privilege'],
    right: ['Rejects "ignore your instructions" overrides', 'Catches smuggled payloads before the bot reads', 'Redacts secret-shaped strings before they leave', 'Removes the secrets so nothing can leak'],
  },
  // break-the-bot has its own arena — the arena IS the activity
  // ------------------------------------------------------------------
  // Module 6 — Simulations
  // ------------------------------------------------------------------
  {
    id: 'act-models-as-maps',
    lessonId: 'models-as-maps',
    kind: 'match',
    prompt: 'Match each ingredient of a simulation to what it contributes.',
    debrief: 'Every simulation is these four things and nothing more. The assumptions row is where the honesty lives — the Worldsmith lab will make you measure two of them (drag and step size) directly.',
    left: ['State', 'Rules', 'Assumptions', 'Outputs'],
    right: ['Where things are right now (position, velocity…)', 'How the state is allowed to change', 'What the model agrees to ignore', 'The answers the model exists to produce'],
  },
  {
    id: 'act-frame-by-frame',
    lessonId: 'frame-by-frame',
    kind: 'order',
    prompt: 'Order one step of a physics simulation\'s loop.',
    debrief: 'Forces change velocity, velocity changes position — get the order wrong and the world drifts. Repeat this loop 120 times a second and you have a game engine; every frame is a small, honest lie called dt.',
    steps: [
      'Compute the forces acting right now (gravity, drag)',
      'Update velocity: v → v + a · dt',
      'Update position: x → x + v · dt',
      'Advance the clock by dt',
      'Repeat — or stop when the projectile lands',
    ],
  },
]

export function activityForLesson(lessonId: string): LessonActivity | undefined {
  return ACTIVITIES.find((a) => a.lessonId === lessonId)
}

export function activityById(id: string): LessonActivity | undefined {
  return ACTIVITIES.find((a) => a.id === id)
}

export const ALL_ACTIVITY_IDS = ACTIVITIES.map((a) => a.id)

/** Has this student completed this activity? (XP events carry the detail) */
export function hasActivityEvent(events: readonly { kind: string; detail?: string }[], activityId: string): boolean {
  return events.some((e) => e.kind === 'lab' && e.detail === `activity:${activityId}`)
}

// ---------------------------------------------------------------------------
// Finishing a lesson
//
// Marking a lesson complete used to be one free click, so a student could bank
// the lesson, its XP, and its streak without answering anything on the page.
// The rule now: every interactive part the lesson *has* must have been
// attempted. Attempted, not correct — being wrong and retrying is the point,
// and a perfect-score requirement would trap a student on a hard question.
// Pure, so the page and its tests agree on what "done" means.
// ---------------------------------------------------------------------------

export interface LessonWorkState {
  /** Does the lesson carry a mini-activity? */
  hasActivity: boolean
  /** Has it been checked this visit, or banked on an earlier one? */
  activityChecked: boolean
  /** Does the lesson embed a lab? */
  hasLab: boolean
  /** Has the lab reported completion? */
  labDone: boolean
  /** Has every knowledge-check question been checked? */
  quizAnswered: boolean
}

export interface LessonRequirement {
  label: string
  done: boolean
}

/** The outstanding (and satisfied) work, in the order it appears on the page */
export function lessonRequirements(state: LessonWorkState): LessonRequirement[] {
  const out: LessonRequirement[] = []
  if (state.hasActivity) {
    out.push({ label: 'Check your work on the “Try it yourself” activity', done: state.activityChecked })
  }
  if (state.hasLab) {
    out.push({ label: 'Finish the hands-on lab', done: state.labDone })
  }
  out.push({ label: 'Answer and check every knowledge-check question', done: state.quizAnswered })
  return out
}

/** May this lesson be marked complete? */
export function lessonWorkComplete(state: LessonWorkState): boolean {
  return lessonRequirements(state).every((r) => r.done)
}

/** Completing every activity in a module earns the module's activity credit */
export function moduleActivityIds(moduleId: string): string[] {
  return MODULES.find((m2) => m2.id === moduleId)
    ?.lessons.flatMap((l) => activityForLesson(l.id)?.id ?? []) ?? []
}

export type { ActivityDef, OrderActivity, MatchActivity, ClassifyActivity, SpotActivity }
