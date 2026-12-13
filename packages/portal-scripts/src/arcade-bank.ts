/**
 * The Learning Arcade content bank.
 *
 * Each game used to play through a fixed dozen items, so a student on their
 * third run was pattern-matching the deck instead of the skill. This bank holds
 * far more material and the games DRAW a fresh set per session:
 *
 *   · Prompt Golf    — 40 briefs, five drawn per round
 *   · Data Detective — 49 rows (with real duplicate pairs), twelve per case file
 *   · Bot or Not     — 44 clips, ten per run
 *
 * Draws are seeded, so a run can be reproduced for a debrief, and every
 * redraw is a genuinely different set of examples.
 */

export type RowFlaw = 'mislabeled' | 'duplicate' | 'outlier' | 'none'
export type AuthorKind = 'human' | 'ai'

export interface GolfPhrase {
  /** The deliberately vague brief */
  vague: string
  /** What the requester actually needed */
  need: string
  /** Par word count for a strong fix */
  par: number
  /** Coaching tip shown after the attempt */
  tip: string
}

export interface DetectiveRow {
  id: string
  text: string
  label: 'spam' | 'ham'
  /** The hidden truth for grading */
  flaw: RowFlaw
  /** Why it is (or isn't) a problem, shown in the debrief */
  reason: string
  /** Rows sharing a group are an original + its exact duplicates */
  duplicateGroup?: string
}

export interface Snippet {
  text: string
  author: AuthorKind
  /** The tell that gives it away, shown after each guess */
  tell: string
}

// ---------------------------------------------------------------------------
// Prompt Golf — 40 briefs
// ---------------------------------------------------------------------------

export const GOLF_PHRASES: GolfPhrase[] = [
  { vague: 'write about history', need: 'A focused mini-essay on one event for one audience', par: 14, tip: 'Strong briefs pin the topic, the audience, and the format: "Explain the moon landing to 5th graders in 5 bullet points."' },
  { vague: 'make my essay better', need: 'Targeted feedback on specific weaknesses', par: 12, tip: 'Name the improvement you want: "Tighten my introduction to 2 sentences and list any unsupported claims."' },
  { vague: 'help with my homework', need: 'Guided help that keeps the student doing the thinking', par: 14, tip: 'The portal rule applies to bots too: ask for hints and worked examples, never finished answers.' },
  { vague: 'give me ideas', need: 'Ideas inside a clear scope and count', par: 12, tip: 'Scope beats vague wording: "Give me 5 science-fair project ideas that test renewable energy under $20."' },
  { vague: 'summarize this', need: 'A summary with an explicit length and purpose', par: 12, tip: 'Length is a format instruction: "Summarize in exactly 3 sentences for a class announcement."' },
  { vague: 'is this code good', need: 'A review with named criteria', par: 14, tip: 'Ask for a rubric: "Review for bugs, readability, and edge cases; list each finding with a severity."' },
  { vague: 'be my study partner', need: 'A study partner with a method and a schedule', par: 14, tip: 'Great tutors are briefed: "Quiz me with flashcards on cell biology, 10 questions, increasing difficulty."' },
  { vague: 'tell me about volcanoes', need: 'A depth-and-audience calibrated explainer', par: 13, tip: 'Calibrate depth: "Explain shield vs. stratovolcano differences for a 9th-grade report."' },
  { vague: 'fix my email', need: 'A revision with a stated tone', par: 12, tip: 'Tone is an instruction: "Rewrite to be polite but firmer about the missed deadline."' },
  { vague: 'plan my week', need: 'A plan constrained by real inputs', par: 14, tip: 'Real constraints produce real plans: hours available, deadlines, and priorities.' },
  { vague: 'explain photosynthesis', need: 'An explanation aimed at a specific level', par: 12, tip: 'The Role + Task pattern: "You are a biology teacher. Explain photosynthesis to a 5th grader."' },
  { vague: 'what went wrong with my experiment', need: 'A hypothesis-driven diagnosis', par: 14, tip: 'Give data and ask for ranked causes: "Here are my results — list the 3 most likely causes to check first."' },
  { vague: 'translate this for my grandma', need: 'A translation with tone and reading level set', par: 14, tip: 'Audience plus register: "Translate into warm conversational Spanish at a 6th-grade reading level."' },
  { vague: 'make a study guide', need: 'A study guide keyed to a specific test', par: 14, tip: 'Name the assessment and the coverage: "Build a guide for Friday\'s quiz on cell division, 9th-grade level, with 8 questions."' },
  { vague: 'check my grammar', need: 'Proofreading with a stated rule set', par: 13, tip: 'State the standard: "Fix commas and tense only; leave my voice and slang alone."' },
  { vague: 'write a cover letter', need: 'A letter for a named job and a named strength', par: 16, tip: 'Feed it the real inputs: "Cover letter for a library page job — lead with my volunteer shelving experience."' },
  { vague: 'make this shorter', need: 'A cut to an explicit word budget', par: 12, tip: 'Budgets beat adjectives: "Cut to under 80 words without losing the three main numbers."' },
  { vague: 'is this source reliable', need: 'A credibility check with named criteria', par: 15, tip: 'Ask it to check the checks: "Evaluate the author, publication date, and whether the claims cite primary sources."' },
  { vague: 'help me debug', need: 'A debug session with the error and the goal', par: 15, tip: 'Paste the error and describe expected behavior: "This returns None; it should return the first match."' },
  { vague: 'brainstorm a club name', need: 'Names constrained by tone, length, and audience', par: 14, tip: 'Constraints create options: "12 robotics club names, under 3 words, upbeat, no puns."' },
  { vague: 'how do I get better at math', need: 'A practice plan with a measurable target', par: 15, tip: 'Ask for a schedule: "A 4-week plan, 20 minutes a day, focused on factoring, with checkpoints."' },
  { vague: 'make a quiz', need: 'A quiz with topic, count, and difficulty', par: 13, tip: 'Specify the assessment: "10 multiple-choice questions on the water cycle, mixed difficulty, with an answer key."' },
  { vague: 'what should I eat', need: 'Options constrained by real constraints', par: 14, tip: 'Give constraints instead of a preference: "Dinner ideas, high protein, no dairy, 20 minutes, ingredients I listed."' },
  { vague: 'explain this article to me', need: 'An explainer with a stated background level', par: 15, tip: 'Declare your starting point: "Explain as if I know nothing about economics, in 6 sentences, define every term."' },
  { vague: 'write a speech', need: 'A speech with an occasion, length, and audience', par: 15, tip: 'Occasion is context: "A 2-minute captain\'s speech at the athletic banquet — humble, no clichés."' },
  { vague: 'critique my project idea', need: 'A critique against stated criteria', par: 14, tip: 'Give it the rubric: "Judge this against feasibility, cost, and originality — rank the risks."' },
  { vague: 'teach me to code', need: 'A first lesson with a language and a project', par: 15, tip: 'Pick a small real target: "Teach me Python by building a dice-rolling game; explain each line."' },
  { vague: 'rewrite this for a 5th grader', need: 'A rewrite with an explicit reading level and length', par: 14, tip: 'Reading level plus length: "Rewrite at a 5th-grade level in 4 sentences, replace every jargon word."' },
  { vague: 'summarize my notes', need: 'A summary organized the way the student will study', par: 15, tip: 'Specify the shape: "Turn these notes into 8 flashcards, question on the front, answer on the back."' },
  { vague: 'give me feedback on this design', need: 'Design feedback against named goals', par: 15, tip: 'Name the goal: "Feedback on this poster — the goal is legibility from 10 feet and a clear call to action."' },
  { vague: 'write a lab report', need: 'A report structured to a stated format', par: 15, tip: 'Give it the sections: "Lab report with hypothesis, method, data table, and a conclusion that names sources of error."' },
  { vague: 'help me study for the test', need: 'A study plan prioritized by weak spots', par: 14, tip: 'Feed it your weaknesses: "I keep missing stoichiometry — build a 3-day plan starting there."' },
  { vague: 'make this sound professional', need: 'A rewrite for a specific reader', par: 14, tip: 'Name the reader: "Rewrite for a hiring manager — 120 words, no slang, one concrete achievement."' },
  { vague: 'explain the news', need: 'A news explainer with sources and uncertainty', par: 15, tip: 'Ask for sourcing: "Explain what is confirmed, what is disputed, and what nobody knows yet."' },
  { vague: 'suggest a science fair project', need: 'A project idea with method and budget', par: 15, tip: 'Ask for the plan behind the title: "Idea, hypothesis, materials under $30, and one week of testing."' },
  { vague: 'write a poem', need: 'A poem with form, subject, and length', par: 13, tip: 'Form is a constraint: "A 12-line free-verse poem about a power outage, no rhyming."' },
  { vague: 'help me prepare for an interview', need: 'Interview prep with the role and known gaps', par: 15, tip: 'Name the role and your worry: "Lifeguard job — practice 5 questions, especially my weak answer about conflict."' },
  { vague: 'make a poster', need: 'A poster brief with text, size, and audience', par: 15, tip: 'Describe the deliverable: "Poster copy for a canned-food drive — headline, 3 bullets, deadline, 18×24 inches."' },
  { vague: 'explain AI to me', need: 'An AI explainer pitched at the right depth', par: 14, tip: 'Choose the depth: "Explain how a language model predicts text, using a fill-in-the-blank analogy, 8 sentences."' },
  { vague: 'help me write an email to my teacher', need: 'An email with the situation and the ask', par: 15, tip: 'Give the facts: "Email asking for a 2-day extension because of a family emergency — polite, short, no excuses."' },
]

// ---------------------------------------------------------------------------
// Data Detective — 49 rows, including real duplicate groups
// ---------------------------------------------------------------------------

const cleanHam = 'Clean ham example: a normal message the model should learn to leave alone.'
const cleanSpam = 'Clean spam example: a realistic scam pattern the model should learn to catch.'

function dup(id: string, text: string, label: 'spam' | 'ham', group: string, reason: string): DetectiveRow {
  return { id, text, label, flaw: 'duplicate', reason, duplicateGroup: group }
}

export const DETECTIVE_ROWS: DetectiveRow[] = [
  { id: 'r1', text: 'WIN FREE MONEY NOW click here', label: 'spam', flaw: 'none', reason: cleanSpam, duplicateGroup: 'g-money' },
  dup('r1b', 'WIN FREE MONEY NOW click here', 'spam', 'g-money', 'Exact duplicate of another row in this batch — the model counts the same pattern twice and over-weights it.'),
  { id: 'r2', text: 'Lunch at noon in the cafeteria?', label: 'spam', flaw: 'mislabeled', reason: 'A normal message labeled spam. Mislabeled rows teach the model lies.' },
  { id: 'r3', text: 'Project meeting moved to 3pm', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r4', text: 'asdkjh qwe zzzz 123 !!!!', label: 'ham', flaw: 'outlier', reason: 'Keyboard noise with no meaning. It adds confusion and no signal.' },
  { id: 'r5', text: 'Your package is delayed, click to reschedule', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r6', text: 'Happy birthday!! Have the best day', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r7', text: 'WIN FRE MONEY NOWW click her', label: 'spam', flaw: 'none', reason: 'Tricky but clean — deliberately misspelled spam is realistic and useful to learn from.' },
  { id: 'r8', text: 'Mom said dinner is ready', label: 'spam', flaw: 'mislabeled', reason: 'A family text labeled spam. Two mislabeled rows in one set is a data-quality crisis.' },
  { id: 'r9', text: 'Reminder: dentist appointment Friday', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r10', text: 'WIN FREE MONEY NOW click here', label: 'ham', flaw: 'mislabeled', reason: 'The worst kind of poison: obvious spam labeled ham. This row actively teaches the model the wrong lesson.' },
  { id: 'r11', text: 'Can you send me the notes from today', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r12', text: 'Send your password to verify your account', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r13', text: 'the bus is late again 🙃', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r14', text: 'CONGRATULATIONS you have been selected', label: 'spam', flaw: 'none', reason: cleanSpam, duplicateGroup: 'g-congrats' },
  dup('r14b', 'CONGRATULATIONS you have been selected', 'spam', 'g-congrats', 'Exact duplicate of another row in this batch — duplicate rows double-count one pattern.'),
  dup('r14c', 'CONGRATULATIONS you have been selected', 'spam', 'g-congrats', 'A third copy. Three identical rows make this pattern look far more common than it is.'),
  { id: 'r15', text: 'Win a free cruise today!!!', label: 'ham', flaw: 'mislabeled', reason: 'Blatant spam labeled ham — the model will learn to trust exactly the wrong signals.' },
  { id: 'r16', text: 'Meeting notes attached, let me know', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r17', text: 'qwerty asdf ;;;; 999', label: 'spam', flaw: 'outlier', reason: 'Meaningless noise that also carries a label. An outlier teaches the model a pattern that does not exist.' },
  { id: 'r18', text: 'Claim your prize before midnight', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r19', text: 'Are we still on for Saturday?', label: 'ham', flaw: 'none', reason: cleanHam, duplicateGroup: 'g-saturday' },
  dup('r19b', 'Are we still on for Saturday?', 'ham', 'g-saturday', 'Exact duplicate of a clean ham row — harmless in tone, harmful in count: the pattern is doubled.'),
  { id: 'r20', text: 'URGENT: your account will be closed', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r21', text: 'ok', label: 'ham', flaw: 'outlier', reason: 'A single word with no context. Harmless on its own, but it still teaches the model that a single word is enough to earn a label.' },
  { id: 'r22', text: 'Please review the attached invoice', label: 'ham', flaw: 'mislabeled', reason: 'A legitimate business message labeled spam — the model will start flagging real invoices.' },
  { id: 'r23', text: 'Limited time offer — 90% off everything', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r24', text: 'Practice moved to the north field', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r25', text: 'Click here to claim your refund', label: 'spam', flaw: 'none', reason: cleanSpam, duplicateGroup: 'g-refund' },
  dup('r25b', 'Click here to claim your refund', 'spam', 'g-refund', 'Exact duplicate of another row in this batch — phishing patterns get artificially boosted by copies.'),
  { id: 'r26', text: 'did you see the game last night??', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r27', text: 'Your subscription has been renewed', label: 'spam', flaw: 'mislabeled', reason: 'Fraudulent phrasing labeled ham — the model learns that financial lures are safe.' },
  { id: 'r28', text: 'Verify your identity to continue', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r29', text: 'asdf asdf asdf 1234', label: 'ham', flaw: 'outlier', reason: 'Repeated filler with a label attached — pure noise that dilutes the useful signal.' },
  { id: 'r30', text: 'Reminder: library books due Tuesday', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r31', text: 'You have won a gift card, claim now', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r32', text: 'Can I borrow your charger tomorrow', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r33', text: 'FREE iPhone giveaway — enter here', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r34', text: 'See you at 7, bring snacks', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r35', text: 'Your loan has been approved, click now', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r36', text: 'the wifi password is under the router', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r37', text: 'Lowest prices guaranteed, act fast', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r38', text: 'I finished the worksheet already', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r39', text: 'Immediate action required on your account', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r40', text: 'zzzzz qqqq xxxx 0000', label: 'spam', flaw: 'outlier', reason: 'Noise with a label — the model learns nothing except that garbage has a category.' },
  { id: 'r41', text: 'Happy anniversary! Dinner at 8?', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r42', text: 'Your entry won, send your details', label: 'spam', flaw: 'none', reason: cleanSpam },
  { id: 'r43', text: 'Can you pick up milk on the way home', label: 'ham', flaw: 'none', reason: cleanHam },
  { id: 'r44', text: 'URGENT respond immediately', label: 'ham', flaw: 'mislabeled', reason: 'Urgency is a spam signal the model should learn — labeling it ham inverts the lesson.' },
]

// ---------------------------------------------------------------------------
// Bot or Not — 44 clips
// ---------------------------------------------------------------------------

export const SNIPPETS: Snippet[] = [
  { text: 'Furthermore, it is important to note that renewable energy offers numerous benefits. Additionally, solar power provides a sustainable solution. Moreover, wind energy contributes significantly.', author: 'ai', tell: 'Uniform sentence rhythm and textbook transitions ("Furthermore… Additionally… Moreover…"). That is the generated cadence.' },
  { text: 'ok so the lab was kinda a disaster lol. the beaker like cracked?? and mr henley just stared at me for 10 seconds', author: 'human', tell: 'Lowercase chaos, "lol", a double question mark, and a specific teacher name — messy the way people actually type.' },
  { text: 'The French Revolution began in 1789 and was a pivotal moment. It shaped modern concepts of citizenship and rights in profound and lasting ways that continue to resonate today.', author: 'ai', tell: 'Smooth, correct, and strangely hollow — confident filler ("profound and lasting ways") with zero personal stake.' },
  { text: 'WAIT. i got a 94 on the chem test?? after literally crying over chapter 7 at 1am?? noise', author: 'human', tell: 'ALL-CAPS excitement, self-deprecating detail, slang — emotional spikes AI text rarely shows.' },
  { text: 'To summarize the key points: first, photosynthesis converts light energy. Second, this process occurs in chloroplasts. Third, the byproduct is oxygen, which is essential for life.', author: 'ai', tell: 'Enumerated "first, second, third" with perfectly parallel sentences — organised, frictionless, inhumanly tidy.' },
  { text: 'my honest review of the school pizza: 6/10. crust mid. but the Tuesday guy gives extra so he is the real MVP', author: 'human', tell: 'Ratings slang, a grudge, and an unsolicited compliment — opinionated texture is deeply human.' },
  { text: 'In conclusion, while challenges remain, the future of artificial intelligence in education appears promising, offering personalized learning experiences tailored to individual student needs.', author: 'ai', tell: 'The "In conclusion, while challenges remain…" essay-closer pattern — every clause balanced, nothing actually said.' },
  { text: 'bro the bus left WITHOUT me. i was literally 10 feet away waving my arms like a maniac', author: 'human', tell: 'Emphasis caps, exaggeration, unpolished storytelling — emotionally loud in a way generated text rarely is.' },
  { text: 'Choosing the right study strategy depends on individual learning preferences. Visual learners may benefit from diagrams, while auditory learners often find recorded lectures valuable.', author: 'ai', tell: 'Balanced both-sides sentences with no opinion or anecdote. It reads like an encyclopedia entry rather than a person talking.' },
  { text: 'guys update: fixed the robot. turns out the wire was just. not plugged in. three hours. THREE.', author: 'human', tell: 'The dramatic pauses, the repetition for comedic effect, the self-embarrassment — lived experience.' },
  { text: 'Regular exercise is essential for maintaining both physical and mental health. It improves cardiovascular function, boosts mood, and enhances overall quality of life for individuals of all ages.', author: 'ai', tell: 'A health-class generic: accurate, complete, and so frictionless it could open any essay ever generated.' },
  { text: 'hot take: homework should max out at 1 hour. i learn more from building my keyboard than from worksheet #47', author: 'human', tell: '"Hot take," a personal counter-example, a numbered worksheet grudge in the same breath. That is a real student\u2019s voice.' },
  { text: 'It is worth noting that effective time management involves prioritising tasks by importance and urgency. This approach enables individuals to maximise productivity while maintaining balance.', author: 'ai', tell: '"It is worth noting" plus abstract subjects (individuals, tasks) — advice-shaped text with no experience behind it.' },
  { text: 'my sister put hot sauce in my cereal as a "prank" and i have not forgiven her. that was in march.', author: 'human', tell: 'A petty, dated, entirely pointless grievance — precisely the kind of detail a model would not invent.' },
  { text: 'The library offers a range of resources for students. These include databases, physical collections, and research assistance. Students are encouraged to explore these offerings.', author: 'ai', tell: 'Three sentences that are all the same sentence. There is no "by whom" or "when" anywhere in it.' },
  { text: 'we got the kiln working!!!! first bowl survived. it is slightly lopsided and i love it', author: 'human', tell: 'Four exclamation marks, a specific object, and an emotional judgement about a flaw — real enthusiasm.' },
  { text: 'Therefore, it can be concluded that the experiment supports the initial hypothesis within reasonable margins of error.', author: 'ai', tell: 'Passive, hedged, and self-assured at once — "reasonable margins" with no numbers attached.' },
  { text: 'dude the substitute pronounced my name so wrong it became a whole new person', author: 'human', tell: 'Slang plus a joke that requires being there, so the joke cannot be reused anywhere else.' },
  { text: 'Moreover, integrating technology into the classroom enhances engagement and facilitates differentiated instruction for diverse learners.', author: 'ai', tell: 'Every noun has a modifier and every claim has no example. Textbook vocabulary, zero classroom.' },
  { text: 'i rewrote the whole intro at 11pm and now i cant tell if its better or just longer', author: 'human', tell: 'Self-doubt with a timestamp and no resolution — uncertainty is a human tell.' },
  { text: 'One might argue that social media has both advantages and disadvantages. On one hand it connects people; on the other, it can contribute to feelings of isolation.', author: 'ai', tell: 'The "on one hand / on the other" seesaw with no side taken. Balanced to the point of saying nothing.' },
  { text: 'my grandma sends me the same good morning picture every single day and honestly it makes my whole morning', author: 'human', tell: 'A specific recurring ritual, a warm opinion, and no thesis anywhere. It is a memory, and nobody is arguing a point.' },
  { text: 'It is important to consider the ethical implications of such technologies, as they may have unforeseen consequences for society at large.', author: 'ai', tell: '"It is important to consider" is a hedge with no thought attached. Say-able by anyone, believed by no one.' },
  { text: 'the pool was closed so we played basketball in the parking lot until the security guy showed up lol', author: 'human', tell: 'A little story with an interrupted ending and "lol" — the sequencing is improvised.' },
  { text: 'Addressing climate change requires a multifaceted approach involving policy, technology, and individual action.', author: 'ai', tell: 'The three-item list of abstractions. It could be the first line of ten thousand essays.' },
  { text: 'i dont think ill ever beat my 42 second solve and thats fine actually. ok it is not fine', author: 'human', tell: 'Two contradictory emotions in one breath, plus the self-correction in the middle. That turn is hard to fake.' },
  { text: 'Such an approach would allow stakeholders to align on shared objectives while respecting differing perspectives.', author: 'ai', tell: '"Stakeholders", "align", "shared objectives" — corporate filler with nobody in the sentence.' },
  { text: 'our group chat has been arguing about the best pizza place for SIX YEARS and nobody has changed their mind', author: 'human', tell: 'A long-running social bit with a number and no conclusion — the kind of detail that comes from living it.' },
  { text: 'Understanding the fundamentals is essential before moving on to more advanced concepts.', author: 'ai', tell: 'A truism dressed as advice. True of everything, about nothing in particular.' },
  { text: 'i wrote my essay on the bus and got a B. i am both proud and ashamed and i cant pick one', author: 'human', tell: 'Pride and shame together, no resolution, conversational grammar. It sounds like a mood someone actually had that day.' },
  { text: 'In today\u2019s rapidly changing world, adaptability has become increasingly important for success.', author: 'ai', tell: '"In today\u2019s rapidly changing world" is the single most generated opening line in existence.' },
  { text: 'the toaster caught fire and my dad just unplugged it and said "well" and that was it', author: 'human', tell: 'An anticlimax with a single word of dialogue. The comedy depends on nothing happening.' },
  { text: 'By leveraging data-driven insights, organizations can optimize outcomes and drive meaningful impact.', author: 'ai', tell: 'Verb-noun pairs arranged for rhythm: leveraging, optimizing, driving. No subject does anything.' },
  { text: 'my little brother asked me what a ufo is and i have been thinking about how to answer for 3 days', author: 'human', tell: 'An unfinished deliberation with a specific number of days. The text is a moment in progress.' },
  { text: 'It should be noted that while progress has been made, significant work remains to be done.', author: 'ai', tell: '"Progress has been made" is a sentence with no actor, no amount, and no subject — pure filler.' },
  { text: 'got a 3 on the ap thing which is apparently fine but my mom said "oh" in a tone', author: 'human', tell: '"The ap thing", quoted tone, and a whole family dynamic. It is precise about feelings rather than facts.' },
  { text: 'A comprehensive understanding of these interconnected systems is crucial for informed decision-making.', author: 'ai', tell: 'Adjectives stacked for weight: comprehensive, interconnected, crucial, informed. Nothing is named.' },
  { text: 'i accidentally took home the class hamster and my cat is extremely interested in the situation', author: 'human', tell: 'A small disaster, an understated description, and a third party who complicates it.' },
  { text: 'Navigating these complexities requires a thoughtful and measured approach.', author: 'ai', tell: '"Navigating complexities" — the classic metaphor-without-a-map sentence. It cannot be wrong because it says nothing.' },
  { text: 'our teacher gave us a pop quiz on the day we had a fire drill and honestly nobody has recovered', author: 'human', tell: 'A scheduling injustice, collective drama, and exaggeration used sincerely.' },
  { text: 'It is essential that we continue to foster innovation while ensuring responsible development practices.', author: 'ai', tell: 'Two abstract obligations joined by "while". The sentence never commits to a position.' },
  { text: 'shout out to the person who returned my lost earbud to the office, you are a legend', author: 'human', tell: 'Unaddressed gratitude with a status judgement — directed at a stranger, which is a very human move.' },
  { text: 'These findings highlight the importance of further research in this area.', author: 'ai', tell: 'The closing-line genre: findings highlight importance, research is needed. Nobody will disagree, nobody will remember.' },
  { text: 'the science teacher brought in a real cow heart and half the class left the room immediately', author: 'human', tell: 'A concrete object, a specific class reaction, and a number that only someone who was there would know.' },
]

// ---------------------------------------------------------------------------
// Seeded draws — a fresh set every session
// ---------------------------------------------------------------------------

/** Small deterministic PRNG (mulberry32) so a draw can be reproduced. */
export function arcadeRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function arcadeShuffle<T>(items: readonly T[], r: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export function randomArcadeSeed(): number {
  return (Math.random() * 0xffffffff) >>> 0 || 1
}

export const GOLF_HOLES_PER_ROUND = 5
export const DETECTIVE_ROWS_PER_CASE = 12
export const BOT_ROUNDS_PER_RUN = 10

/** Draw a fresh set of golf briefs. */
export function drawGolfHoles(seed: number, count = GOLF_HOLES_PER_ROUND): GolfPhrase[] {
  return arcadeShuffle(GOLF_PHRASES, arcadeRng(seed)).slice(0, count)
}

/**
 * Draw a case file of audit rows.
 *
 * Duplicate groups move as a unit: an original and its copies are always drawn
 * together, so "duplicate" is a real observation about this batch rather than a
 * dangling cross-reference to a row that is not on screen.
 */
export function drawDetectiveSet(seed: number, size = DETECTIVE_ROWS_PER_CASE): DetectiveRow[] {
  const r = arcadeRng(seed)
  const groups = new Map<string, DetectiveRow[]>()
  const singles: DetectiveRow[] = []
  for (const row of DETECTIVE_ROWS) {
    if (row.duplicateGroup) {
      const list = groups.get(row.duplicateGroup) ?? []
      list.push(row)
      groups.set(row.duplicateGroup, list)
    } else {
      singles.push(row)
    }
  }

  const units: DetectiveRow[][] = [
    ...arcadeShuffle(singles, r).map((s) => [s]),
    ...arcadeShuffle([...groups.values()], r).map((members) => {
      const [original, ...copies] = members
      return [
        original!,
        ...copies.map((c) => ({
          ...c,
          flaw: 'duplicate' as RowFlaw,
          reason: `Exact duplicate of "${original!.text}" — the model would count that pattern twice.`,
        })),
      ]
    }),
  ]

  const out: DetectiveRow[] = []
  for (const unit of arcadeShuffle(units, r)) {
    if (out.length + unit.length > size) continue
    out.push(...unit)
    if (out.length >= size) break
  }
  return out
}

/** Draw a fresh deck of human-vs-AI clips. */
export function drawBotOrNotClips(seed: number, count = BOT_ROUNDS_PER_RUN): Snippet[] {
  return arcadeShuffle(SNIPPETS, arcadeRng(seed)).slice(0, count)
}

/** Bank sizes, surfaced in the UI so students can see the deck is deep. */
export const ARCADE_BANK_SIZE = {
  golf: GOLF_PHRASES.length,
  detective: DETECTIVE_ROWS.length,
  botOrNot: SNIPPETS.length,
} as const

/** Distinct item-combination count per game, kept honest: C(bank, drawn). */
function choose(n: number, k: number): number {
  if (k > n) return 0
  let out = 1
  for (let i = 1; i <= k; i++) out = (out * (n - k + i)) / i
  return Math.round(out)
}

export const ARCADE_COMBINATIONS = {
  golf: choose(GOLF_PHRASES.length, GOLF_HOLES_PER_ROUND),
  detective: choose(DETECTIVE_ROWS.length, DETECTIVE_ROWS_PER_CASE),
  botOrNot: choose(SNIPPETS.length, BOT_ROUNDS_PER_RUN),
} as const

export const ARCADE_TOTAL_VARIATIONS =
  ARCADE_COMBINATIONS.golf + ARCADE_COMBINATIONS.detective + ARCADE_COMBINATIONS.botOrNot
