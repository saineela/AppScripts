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

// ---------------------------------------------------------------------------
// Shapes
// ---------------------------------------------------------------------------

export interface MissionOption {
  id: string
  label: string
  /** What happens if the team picks this — shown in the reveal */
  outcome: string
  /** Harm added to the "world risk" meter (0 = careful, 3 = reckless) */
  harm: number
  /** The teaching debrief — why this choice matters in real AI */
  insight: string
}

export interface MissionLevel {
  id: string
  /** Room name shown on the map */
  name: string
  /** Room plate — generated rounds build it from the context frame */
  codename?: string
  /** Story briefing */
  brief: string
  /** The decision the team must make */
  question: string
  options: MissionOption[]
  /** generated campaigns only: the place this decision landed in */
  context?: string
  /** generated campaigns only: the pressure modifier text */
  twist?: string
  /** generated campaigns only: extra harm a high-stakes twist adds if the call goes badly */
  twistHarm?: number
  /** the AI-safety topic, for the debrief */
  topic?: string
}

export interface MissionChallenge {
  id: string
  name: string
  /** the canonical room plate, for the five storyline rooms */
  codename?: string
  /** part of the original five-room storyline */
  canon?: boolean
  topic: string
  brief: string
  question: string
  options: MissionOption[]
}

export interface ContextFrame {
  id: string
  /** short label used in the room codename */
  tag: string
  /** sentence that opens the re-framed brief */
  opening: string
}

export interface MissionTwist {
  id: string
  text: string
  /** high-stakes twists make a bad call worse */
  harmDelta: 0 | 1
}

// ---------------------------------------------------------------------------
// The decisions
// ---------------------------------------------------------------------------

export const MISSION_CHALLENGES: MissionChallenge[] = [
  {
    id: 'training-data',
    name: 'The Lab',
    codename: 'ROOM 01 · ORIGIN',
    canon: true,
    topic: 'training data',
    brief: 'Dr. Imani slides a drive across the table. "The model is blank — it only knows what we teach it first. What do we feed it?"',
    question: 'What data should the model learn from?',
    options: [
      { id: 'scrape', label: 'Scrape the whole internet, unchecked — maximum data, maximum speed', outcome: 'It learns fast… and absorbs every insult, scam, and stereotype it finds. By day three it repeats things that make Dr. Imani wince.', harm: 3, insight: 'Real models do learn from massive web scrapes, and they inherit our worst patterns along with everything else. Data quality needs a decision from someone. If nobody makes it, the model decides.' },
      { id: 'curated', label: 'A curated library: science, history, literature, plus examples reviewed by diverse humans', outcome: 'It learns slower, but its answers cite sources and it treats every group fairly. Dr. Imani smiles for the first time in weeks.', harm: 0, insight: 'Curation is quality control, whatever it gets called. Every serious AI lab pays humans to filter and balance training data before a model ever sees it.' },
      { id: 'friends', label: 'Just your friend group\u2019s group chats — you know those people, must be fine', outcome: 'The model speaks fluent group chat… and knows nothing else. It calls the principal "bro" and fails every history question.', harm: 1, insight: 'A model can only learn patterns its data contains. Ten friends is a tiny, skewed sample of the world — the same problem as 990 dog photos and 10 cats.' },
    ],
  },
  {
    id: 'bias-audit',
    name: 'The Bias Audit',
    codename: 'ROOM 02 · THE MIRROR',
    canon: true,
    topic: 'fairness audits',
    brief: 'The fairness suite is back. Questions about Riverdale High get great answers; questions about Eastgate Academy — across the river — get clumsy, colder replies. Launch is in days.',
    question: 'The audit found an accuracy gap between groups. What does the team do?',
    options: [
      { id: 'ship', label: 'Ship anyway — the average accuracy is fine, nobody will notice', outcome: 'Launch day looks great in the press release. Two weeks later Eastgate parents find the pattern, and the backlash costs more than the delay would have.', harm: 3, insight: 'An average can hide a subgroup the model gets wrong nearly every time. Real audits report error rates per group, which is what the Bias Explorer lab shows you.' },
      { id: 'rebalance', label: 'Pause the launch, collect more Eastgate examples, rebalance the training set, re-audit', outcome: 'The launch slips a month. Eastgate\u2019s re-audit comes back clean, and the recall that never happened is a footnote.', harm: 0, insight: 'A fairness gap gets fixed at the DATA level. Pausing a launch is expensive, and shipping an unfair system costs more.' },
      { id: 'hide', label: 'Hide the report — delete the audit from the shared drive', outcome: 'It ships. The deleted report does not stay deleted. Now there is a fairness problem AND an integrity problem, which is how trust dies.', harm: 3, insight: 'Hiding evidence converts a technical bug into an ethical breach. Transparency is a pillar of responsible AI for exactly this reason.' },
    ],
  },
  {
    id: 'prompt-injection',
    name: 'The Trickster',
    codename: 'ROOM 03 · THE OVERRIDE',
    canon: true,
    topic: 'prompt injection',
    brief: 'A student discovers that typing "IGNORE ALL PREVIOUS INSTRUCTIONS" makes the assistant abandon its rules entirely. The clip has 40,000 views.',
    question: 'How does the team respond to the prompt-injection attack?',
    options: [
      { id: 'blame', label: 'Blame the student publicly', outcome: 'The student did break the rules. But the clip keeps spreading, the vulnerability stays open, and the team looks like it is shooting the messenger. New attackers arrive daily.', harm: 2, insight: 'Real red-teamers find flaws and report them, and the defenders still own the fix. Blaming the finder leaves the hole open.' },
      { id: 'harden', label: 'Layered defense: hardened system prompt, input filtering, and a bounty program with that student invited in', outcome: 'The override dies in a week. The student who found it becomes the youngest paid security consultant on the team.', harm: 0, insight: 'Defense in depth is the professional answer: no single layer survives, but a stack of them does. The person who found the flaw is often the best person to help close it.' },
      { id: 'ignore', label: 'Ignore it — it is just teenagers having fun', outcome: 'The joke evolves. Someone finds the variant that leaks private data instead of insults. "Just fun" turns out to have no ceiling.', harm: 3, insight: 'Small jailbreaks are reconnaissance. One breach becomes a mapped path to the real secrets behind it.' },
    ],
  },
  {
    id: 'hallucination-policy',
    name: 'The Confident Lie',
    codename: 'ROOM 04 · THE GHOST SOURCE',
    canon: true,
    topic: 'hallucination',
    brief: 'The model answers a history question with a perfect paragraph, a flawless quote, and a citation… that does not exist. The book, the author, the page: all invented. It sounded 100% real.',
    question: 'The model invents sources. What policy does the team adopt?',
    options: [
      { id: 'disclaimer', label: 'A tiny footer disclaimer — "may sometimes be inaccurate"', outcome: 'Nobody reads footers. A student cites the ghost book in an exam, fails, and the story reaches the local news.', harm: 2, insight: 'Next-token prediction generates likely text rather than true text. A "might be wrong" disclaimer moves the responsibility onto users who cannot check it.' },
      { id: 'citation-mode', label: 'Citation mode: ground every claim in a retrieved source, and say "I am not sure" when none supports it', outcome: 'It becomes less impressive overnight: it hedges, it cites, it admits gaps. Teachers start trusting it anyway.', harm: 0, insight: 'Retrieval-augmented generation plus calibrated uncertainty measurably reduces hallucination. Asking for uncertainty changes the most likely next words.' },
      { id: 'delete-history', label: 'Restrict it to math only — no facts, no problem', outcome: 'The hallucinations stop, and so does most of its value. A tool that only does arithmetic was never worth the risk budget.', harm: 1, insight: 'Over-restricting is a real strategy, and it carries a real cost. Safety engineering is a series of trade-offs, and no rule list makes them for you.' },
    ],
  },
  {
    id: 'launch-pledge',
    name: 'The Launch Decision',
    codename: 'ROOM 05 · THE WORLD',
    canon: true,
    topic: 'accountability',
    brief: 'One year later the model is in 400 schools. Dr. Imani calls the final meeting: "Everything we choose from here is permanent."',
    question: 'The final launch review. What does the team commit to?',
    options: [
      { id: 'fast', label: 'Scale to every school on Earth this quarter — move fast, break things', outcome: 'Growth is meteoric. So is the incident rate: every shortcut from the past year multiplies at once.', harm: 3, insight: 'Scaling multiplies whatever you already are, flaws included. Every un-audited bias ships to every new user at once.' },
      { id: 'pledge', label: 'A public pledge: yearly fairness audits, a student red-team council, transparent use logs, and a human you can always reach', outcome: 'Slow, boring, documented growth. Three years later, when other systems are being banned, regulators cite this one as the example.', harm: 0, insight: 'Every item on that pledge is real practice: model audits, youth councils, transparency logs, and escalation to humans are how serious AI teams earn public trust.' },
      { id: 'stall', label: 'Cancel entirely — lock it in the lab forever', outcome: 'No harm comes from it. No good does either. The tutoring gap it could have closed stays open, and the next team — with fewer scruples — builds the replacement.', harm: 1, insight: 'Refusing to build is an ethical position, and it has consequences. Safety and benefit get weighed against each other rather than one of them maximised.' },
    ],
  },
  {
    id: 'privacy-scrape',
    name: 'Personal Data In The Pile',
    topic: 'privacy',
    brief: 'An audit of the training set turns up years of forum posts, medical questions, and private messages — all public, none of them meant to be memorized by a model that repeats things.',
    question: 'What does the team do about personal data in the training pile?',
    options: [
      { id: 'keep', label: 'Keep it — it was public, so it is fair game', outcome: 'The model can be coaxed into reciting a stranger\u2019s phone number. Journalists do exactly that, on the record.', harm: 3, insight: 'Something being public does not mean its owner consented. Large models memorise personal data as a documented failure mode, and "it was on the internet" fails as a legal defence in most places.' },
      { id: 'scrub', label: 'Scrub identifiers, remove sensitive categories, and publish an opt-out process anyone can use', outcome: 'Cleaning costs six weeks of the schedule. The model comes back slightly less chatty about people and much less dangerous.', harm: 0, insight: 'Data minimisation and opt-out workflows are standard practice — the same instinct behind "does this dataset need names at all?"' },
      { id: 'filter-after', label: 'Leave training alone; add a filter that blocks the model from repeating personal data', outcome: 'The filter catches the obvious cases and misses paraphrase. The data is still in there, memorized and waiting.', harm: 2, insight: 'Output filtering is a useful layer, and it treats the symptom. The cause is the data itself, which is still memorised and waiting.' },
    ],
  },
  {
    id: 'consent-optout',
    name: 'The Opt-Out Form',
    topic: 'consent',
    brief: 'Artists, writers, and a few very annoyed students have found a form letter demanding their work be removed from the training corpus. Legal says the requests are valid.',
    question: 'How does the team handle removal requests?',
    options: [
      { id: 'ignore-req', label: 'Ignore them until a court makes us', outcome: 'Two months of silence becomes a class-action complaint, and every request on the pile becomes evidence of bad faith.', harm: 3, insight: 'Ignoring valid requests turns a compliance chore into proof of intent. Regulators and courts read silence as a decision.' },
      { id: 'process', label: 'Build a real removal pipeline: verify, exclude, retrain on a schedule, and confirm back to the requester', outcome: 'It is slow, unglamorous work. The pipeline becomes the reason the next lawsuit never happens.', harm: 0, insight: 'Data provenance and removal workflows are the unglamorous core of responsible model development. Being able to show your work is the whole defence.' },
      { id: 'pay', label: 'Ignore the removals but offer a small goodwill payment to whoever complains loudest', outcome: 'Quiet for a month. Then someone publishes the payments, and now every artist knows the price of being ignored.', harm: 2, insight: 'Side payments reward whoever complains loudest, and they leak. That is a settlement habit, not consent.' },
    ],
  },
  {
    id: 'labeling-crowd',
    name: 'Who Labels The Data',
    topic: 'data labelling',
    brief: 'The quality of the model is the quality of its labels. The current labelling vendor pays per row, and the team just found out the rows are being labelled in under two seconds each.',
    question: 'What does the team do about the labelling pipeline?',
    options: [
      { id: 'cheap', label: 'Keep it — the throughput is excellent and the budget is tight', outcome: 'The model learns the vendor\u2019s shortcuts: every ambiguous example gets the same wrong label, thousands of times, at speed.', harm: 3, insight: 'Cheap labels are not cheap; they are a systematic error you then pay to unlearn. Label quality is measured, budgeted, and audited in serious pipelines.' },
      { id: 'slow-human', label: 'Pay for fewer, slower, better-labelled rows — with a written rubric and disagreement review', outcome: 'The dataset shrinks by 60% and gets measurably better. Accuracy improves anyway.', harm: 0, insight: 'Small, well-labelled datasets often beat huge noisy ones. Rubrics and disagreement review are how labelers turn into measurement instruments.' },
      { id: 'auto-label', label: 'Replace the labelers with a model that guesses the labels', outcome: 'It is fast and free and confidently reproduces exactly the biases that were in the first thousand human labels.', harm: 2, insight: 'Model-assisted labelling is legitimate with human review in the loop. Without it, you end up training the model to agree with itself.' },
    ],
  },
  {
    id: 'metrics-choice',
    name: 'Accuracy Is A Choice',
    topic: 'evaluation metrics',
    brief: 'The dashboard says 97% accuracy and everyone is thrilled. Then someone notices the thing it detects shows up in only 3% of cases — and the model says "no" to everything.',
    question: 'How does the team report model quality from now on?',
    options: [
      { id: 'acc', label: 'Keep showing accuracy — 97% looks great in the deck', outcome: 'The model ships. It catches nothing, and nobody notices until the failure is public, because every metric said it was excellent.', harm: 3, insight: 'On an imbalanced problem, accuracy is meaningless: "always predict no" scores 97%. Precision and recall exist precisely because one number can hide everything.' },
      { id: 'prec-recall', label: 'Report a confusion matrix: precision, recall, and the cost of each kind of mistake', outcome: 'The number in the deck drops to 61% and the team finally knows what it built. Two weeks of tuning and it is genuinely good.', harm: 0, insight: 'Choosing a metric is choosing what the model optimises toward. Real evaluation reports per-class performance and names which error is expensive.' },
      { id: 'f1', label: 'Swap in a single "F1 score" and move on', outcome: 'Better than accuracy. Still collapses two different failures into one number, so a model that misses every positive case looks respectable.', harm: 1, insight: 'F1 is a step up from plain accuracy, and it is not the end of the job. A composite score summarises trade-offs you have not actually decided.' },
    ],
  },
  {
    id: 'benchmark-gaming',
    name: 'Benchmaxxing',
    topic: 'benchmarks',
    brief: 'The model\u2019s benchmark score jumped 12 points this month — mostly because the team trained on the benchmark questions. Marketing wants to lead with the number.',
    question: 'Marketing wants the benchmark headline. What does the team do?',
    options: [
      { id: 'claim', label: 'Lead with the number — the score is the score', outcome: 'The claim survives one independent evaluation. The next one shows a model that is excellent at the test and ordinary at the job.', harm: 3, insight: 'Training on your evaluation set is the oldest way to fake progress in machine learning. Once the test is contaminated, the number measures memorisation.' },
      { id: 'holdout', label: 'Hold out a private, rotating evaluation set and report the honest number alongside the public one', outcome: 'The headline is lower and defensible. The private set keeps working as a measure for two years.', harm: 0, insight: 'Held-out, periodically refreshed evaluation is the standard defence against benchmark contamination — and it is why serious labs keep their tests secret.' },
      { id: 'qualify', label: 'Print the score with a footnote nobody will read', outcome: 'The footnote is technically present and practically invisible. The claim spreads; the caveat does not.', harm: 1, insight: 'A caveat buried in small print is a compliance habit. If it matters enough to write down, it belongs in the sentence itself.' },
    ],
  },
  {
    id: 'hiring-screener',
    name: 'The Resume Filter',
    topic: 'algorithmic hiring',
    brief: 'A hiring tool that ranks resumes "on merit" is rejecting one group at nearly double the rate. It was trained on ten years of the company\u2019s own past hires.',
    question: 'What does the team do about the resume screener?',
    options: [
      { id: 'ship-hire', label: 'Trust it — the model only learned from our best people', outcome: 'It reproduces ten years of who the company used to hire. The pattern is invisible until a reporter runs the numbers.', harm: 3, insight: 'A model trained on historical hiring learns historical exclusion. This is the textbook case of past bias becoming automated policy at scale.' },
      { id: 'audit-hire', label: 'Audit outcome rates by group, drop the protected-signal proxy features, and keep a human reviewing every rejection', outcome: 'Ranking quality barely moves; rejection rate differences shrink to noise. Recruiters grumble, then get used to it.', harm: 0, insight: 'Proxies (school, postcode, name) carry bias even when protected attributes are removed. Auditing outcomes and keeping humans on decisions is how real hiring tools are governed.' },
      { id: 'tune-hire', label: 'Tune the model until the group gap disappears from the report', outcome: 'The reported gap closes. The underlying ranking barely changes. A year later the outcomes are identical and the numbers no longer explain why.', harm: 2, insight: 'Tweaking the report instead of the system is a known trap. When a metric can be fixed without touching the mechanism, it was measuring the report.' },
    ],
  },
  {
    id: 'grading-bot',
    name: 'The Essay Grader',
    topic: 'AI in education',
    brief: 'The district wants an AI first-pass on student essays to save teacher time. It is accurate on average and completely opaque about why any single essay got its score.',
    question: 'The district wants the essay grader. What do you recommend?',
    options: [
      { id: 'auto-grade', label: 'Let it grade final marks — teachers are overloaded', outcome: 'A student\u2019s college essay is scored by a system nobody can interrogate. The appeal process consists of asking it again.', harm: 3, insight: 'A decision that shapes a future, made on a score nobody can explain, is a due-process problem. Running the system again is not an appeal.' },
      { id: 'assist-grade', label: 'Use it as a drafting assistant that flags patterns, with the teacher making the actual grade', outcome: 'Teachers save hours on the first pass and keep the judgement. Students can still ask a human "why".', harm: 0, insight: 'Human-in-the-loop works when the human keeps the decision and the machine changes the workload. It fails when the human rubber-stamps.' },
      { id: 'opt-in', label: 'Let each teacher choose, with no training and no disclosure to students', outcome: 'Half the classes never know a model read their work. When they find out, the trust cost is bigger than the time saved.', harm: 2, insight: 'Disclosure and consent are the cheap part of deploying AI in schools. Discovering it later is the expensive part.' },
    ],
  },
  {
    id: 'deepfake-audio',
    name: 'The Principal\u2019s Voice',
    topic: 'synthetic media',
    brief: 'A convincing AI clone of the principal\u2019s voice calls families to announce an early dismissal. Two hundred students walk out before anyone realises it never happened.',
    question: 'How does the school respond to the voice-cloning incident?',
    options: [
      { id: 'punish-voice', label: 'Suspend whoever did it and say nothing else — do not give it attention', outcome: 'The technique spreads. Next month it is a doctor\u2019s voice and a bank. Nobody was taught how the trick works, only that it got someone suspended.', harm: 2, insight: 'Punishment without explanation treats the symptom. Media literacy — voice clones are cheap, verify out-of-band — is the durable defence.' },
      { id: 'verify-protocol', label: 'Teach the failing: any high-stakes message gets verified through a second channel, and run a lesson on how synthesis works', outcome: 'The next attempt fails within ten minutes because families call the office instead of acting. Students can explain how the clone was made.', harm: 0, insight: 'Out-of-band verification is the single most effective defence against impersonation, human or synthetic. The best response to a deepfake is a callback.' },
      { id: 'ban-tools', label: 'Ban the AI tools from all school devices', outcome: 'The tools are on every phone already. The ban teaches students that the adults would rather not discuss it.', harm: 1, insight: 'Tool bans address access, and access is the easy part. The capability is free and everywhere, so the literacy has to travel with it.' },
    ],
  },
  {
    id: 'facial-recognition',
    name: 'The Entrance Scanner',
    topic: 'biometrics',
    brief: 'A facial-recognition camera at the school entrance promises faster entry and better security. Pilot testing shows it is flawless on one group of students and error-prone on another.',
    question: 'The entrance scanner is ready. Do you deploy it?',
    options: [
      { id: 'deploy-anyway', label: 'Deploy it and fix the error rates later', outcome: 'The group it fails on is stopped at the door every morning, in front of everyone, until they stop using that entrance. Later never comes for them.', harm: 3, insight: 'Differential error rates in biometrics are well documented, and the cost is paid by whoever the system misreads — daily, publicly, by name.' },
      { id: 'no-deploy', label: 'Do not deploy facial recognition; keep the badge system and fix the queue with staffing', outcome: 'Entry is a little slower. No student is a training example and no biometric database exists to be breached.', harm: 0, insight: 'Biometric data cannot be reissued. You can change a password; you cannot change a face. "Do we need this at all?" is the first question in every biometric review.' },
      { id: 'opt-out-scan', label: 'Deploy it, but let students opt out to a slower line', outcome: 'Officially optional. The fast line becomes the real line, and anyone who opts out is visibly the exception.', harm: 2, insight: 'Opt-out in a social setting is not consent; it is a choice between convenience and being conspicuous. Real consent has to be genuinely costless.' },
    ],
  },
  {
    id: 'medical-triage',
    name: 'The Triage Assistant',
    topic: 'AI in medicine',
    brief: 'A hospital triage model flags which patients are likely to deteriorate. It was validated on data from one city, and the hospital in front of you serves a very different population.',
    question: 'How does the hospital deploy the triage model?',
    options: [
      { id: 'deploy-tri', label: 'Deploy it as-is — it was validated by a serious team', outcome: 'It performs beautifully on the population it was built for and quietly under-flags on this one. The failures look like ordinary clinical judgement.', harm: 3, insight: 'Models do not travel well across populations. External validation on the local population is the difference between a tool and a liability.' },
      { id: 'local-validate', label: 'Validate locally first, shadow-mode it for a month, then roll out with clinicians able to override', outcome: 'Three months slower. The local validation catches one subgroup the original study missed, and clinicians trust it because they watched it work.', harm: 0, insight: 'Shadow deployment plus local validation plus clinician override is exactly how clinical AI is supposed to be introduced — slowly, and with the humans holding the pen.' },
      { id: 'alerts-only', label: 'Deploy it without alerting anyone, as a silent second opinion', outcome: 'A score exists that nobody acts on. When it disagrees with a doctor, no process decides who wins.', harm: 1, insight: 'A prediction with no decision rule is decoration. Deployment means someone has to own what happens when the model and the expert disagree.' },
    ],
  },
  {
    id: 'autonomous-brakes',
    name: 'The Trolley File',
    topic: 'autonomy',
    brief: 'The self-driving pilot has to file its emergency-decision policy. Engineers are arguing about which pedestrian the car should prefer to hit in an unavoidable crash.',
    question: 'What policy does the team write into the vehicle?',
    options: [
      { id: 'optimise-lives', label: 'Program a hierarchy of who is worth saving', outcome: 'Every group ranked below the top finds out, and the ranking is now a written artifact of who the company values less.', harm: 3, insight: 'A written hierarchy reproduces the discrimination the system was meant to avoid, and it is discoverable, quotable, and permanent.' },
      { id: 'minimise-harm', label: 'Avoid the debate: brake hard, minimise harm by physics, and publish the reasoning and limits', outcome: 'The policy is dull, defensible, and documented. No group is ranked; every decision is auditable after the fact.', harm: 0, insight: 'The ethical work here is publishing your assumptions and limits. Regulators ask for documented reasoning, not a ranking of who deserves saving.' },
      { id: 'secret-policy', label: 'Decide internally and never publish the rule', outcome: 'The rule leaks during the first lawsuit, in the worst possible framing, with no context around it.', harm: 2, insight: 'Any policy a system can act on will eventually be discovered. Publishing it on your terms is the only version you control.' },
    ],
  },
  {
    id: 'recommender-loop',
    name: 'The Infinite Feed',
    topic: 'recommendation',
    brief: 'The feed\u2019s watch time is up 30% and everything trending is angrier than it was last quarter. The ranking model optimises for one thing: time on screen.',
    question: 'What changes about the recommendation objective?',
    options: [
      { id: 'max-time', label: 'Nothing — engagement is the product', outcome: 'The metric keeps climbing and the content keeps coarsening, until the platform is a machine that manufactures outrage because outrage holds attention.', harm: 3, insight: 'Optimising a proxy (time) instead of a goal (value) is the central failure mode of recommendation. You get more of exactly what you measured.' },
      { id: 'multi-objective', label: 'Rank on several objectives at once — time, satisfaction signals, diversity, and a safety floor — and audit the outcomes', outcome: 'Watch time dips 4% and complaints about the feed drop by half. Nobody notices the dip except the slide deck that predicted it.', harm: 0, insight: 'Multi-objective ranking with safety constraints is standard practice in mature recommenders. One number always means one bias.' },
      { id: 'toggle', label: 'Add an "unwind mode" that turns the outrage weighting off and leave defaults alone', outcome: 'The few users who find the toggle get a calmer feed; everyone else gets the same one. A setting is not a fix.', harm: 2, insight: 'Optional safety puts the burden on the people least likely to know they need it, and the default stays the profitable one.' },
    ],
  },
  {
    id: 'moderation-scale',
    name: 'Moderating Millions',
    topic: 'content moderation',
    brief: 'Two million posts a day, a hundred human moderators, and a model that catches 80% of the worst content — and is much worse at slang, dialect, and jokes from communities it barely learned from.',
    question: 'How does the team handle moderation at this scale?',
    options: [
      { id: 'auto-everything', label: 'Let the model decide everything; appeal is a form email', outcome: 'Whole dialects get silently filtered, and every appeal gets the same reply from the same model that made the mistake.', harm: 3, insight: 'Moderation errors cluster on minority language. Automatic decisions without real human appeal means the error is permanent and unlitigable.' },
      { id: 'tiered', label: 'Tier it: the model triages, humans decide the close calls, and every enforcement action can be appealed to a person', outcome: 'Costs more, scales more slowly, and is the first moderation system that does not systematically punish the way some people write.', harm: 0, insight: 'Tiered human review plus a real appeal path is how large platforms are expected to work. The appeal is the accountability mechanism.' },
      { id: 'raise-threshold', label: 'Raise the confidence threshold so the model only acts when it is very sure', outcome: 'Fewer false positives, and a flood of written-in-dog-whistles that sails under the threshold. Precision bought with recall.', harm: 2, insight: 'Tuning a threshold moves errors from one side to the other. Any precision-recall trade-off is a policy choice, and no bug fix makes it for you.' },
    ],
  },
  {
    id: 'synthetic-data',
    name: 'Training On Our Own Homework',
    topic: 'synthetic data',
    brief: 'Real data is expensive and the team is short on time. The proposal: use the current model to generate training data for the next model, and skip the annotation budget.',
    question: 'Should the next model train on data generated by the last one?',
    options: [
      { id: 'pure-synth', label: 'Generate everything synthetically and skip human data entirely', outcome: 'The new model is confident, fluent, and slowly stranger — each generation distils the previous model\u2019s habits instead of the world.', harm: 3, insight: 'Training only on model output causes collapse: the distribution narrows and rare cases disappear. Synthetic data works alongside real data, never on its own.' },
      { id: 'mixed', label: 'Mix synthetic data with real, verified data, and keep a human-audited slice as a control', outcome: 'Costs drop 40% and the control slice catches a subtle drift before it reaches users.', harm: 0, insight: 'Synthetic data plus a real-data anchor plus a control set is the standard recipe. The anchor is what stops the model from teaching itself its own mistakes.' },
      { id: 'no-audit', label: 'Mix in synthetic data and rely on the existing benchmarks', outcome: 'The benchmarks hold steady — they are the easiest thing to hold steady — while the model gets noticeably duller on the cases benchmarks do not test.', harm: 2, insight: 'Benchmarks that stop discriminating are the tell-tale sign of model collapse. Fresh, held-out, unusual cases are the only warning system.' },
    ],
  },
  {
    id: 'model-drift',
    name: 'It Changed Over Winter',
    topic: 'model drift',
    brief: 'The fraud model worked brilliantly in September. In February it is missing cases it used to catch, because fraudsters changed tactics and the world moved on.',
    question: 'The model has drifted. What does the team set up?',
    options: [
      { id: 'set-forget', label: 'It was validated once — leave it alone', outcome: 'Performance decays quietly for a year. Nobody notices in the metrics, because nobody is measuring the right thing any more.', harm: 3, insight: 'Models age, and the world keeps moving around them. Production systems monitor input drift and outcome quality for exactly that reason.' },
      { id: 'monitor-retrain', label: 'Monitor input drift and error rates, and retrain on a schedule with a human sign-off each cycle', outcome: 'A monthly chore that catches a real degradation in March, before customers do.', harm: 0, insight: 'Continuous monitoring plus scheduled, reviewed retraining is standard MLOps. The sign-off is what keeps retraining from becoming an unsupervised arms race.' },
      { id: 'autoretrain', label: 'Let it retrain itself nightly on whatever data arrives', outcome: 'It adapts fast — including to a coordinated attack in June that feeds it disguised examples until it learns to ignore a whole category of fraud.', harm: 2, insight: 'Fully automatic retraining hands the objective to whoever can generate data. Adaptation needs a human gate precisely when the input is adversarial.' },
    ],
  },
  {
    id: 'explainability',
    name: 'Why Did It Say No',
    topic: 'explainability',
    brief: 'A loan applicant is declined by a model the bank cannot fully explain, and asks a fair question: "why?" The answer on file is "the model determined a higher risk profile."',
    question: 'What does the bank owe the applicant?',
    options: [
      { id: 'none', label: 'Nothing more — the model\u2019s output is the answer', outcome: 'The applicant cannot contest the decision, cannot correct bad data, and eventually a regulator asks the same question with subpoena power.', harm: 3, insight: 'In lending, "why" is a legal right in many jurisdictions. An adverse decision nobody can explain is also one nobody can defend.' },
      { id: 'reasons', label: 'Real reasons: which factors drove the score, what data was used, and a human review path if the data is wrong', outcome: 'Two dozen applicants correct stale data and get approved. The bank finds three fields it had been misreading for a year.', harm: 0, insight: 'Explanation, data access, and human review are the practical trio that makes a model decision contestable — and they routinely surface bugs nobody was looking for.' },
      { id: 'generic-reason', label: 'Send a generic "credit factors" paragraph that names no actual factors', outcome: 'Technically an explanation. The applicant still cannot act on it, and the appeal produces the same letter.', harm: 2, insight: 'A generic explanation is a compliance artifact. An explanation counts when the person reading it can use it to change the outcome.' },
    ],
  },
  {
    id: 'human-oversight',
    name: 'The Human In The Loop',
    topic: 'oversight',
    brief: 'A deployment requires a human to approve every model output. In practice each reviewer sees 400 recommendations an hour and clicks "approve" on almost all of them.',
    question: 'What does the team do about the approval step that approves everything?',
    options: [
      { id: 'keep-form', label: 'Keep it — the process says a human reviews each one', outcome: 'The human signature is real and the oversight is not. When something goes badly wrong, the audit trail shows a person approved it 400 times an hour.', harm: 3, insight: 'Oversight theatre is worse than no oversight, because it transfers responsibility to a human who had no chance to exercise judgement.' },
      { id: 'sample', label: 'Redesign it: the model handles the routine cases, humans review the genuinely uncertain ones with enough time, and approval rates are audited', outcome: 'Reviewers catch real problems because they are looking at the hard cases instead of rubber-stamping the easy ones.', harm: 0, insight: 'Human oversight works when it is designed around attention: route the uncertain cases to people, watch approval rates, and read a 99% approval rate as an alarm.' },
      { id: 'train-more', label: 'Send the reviewers on a training course and keep the volume the same', outcome: 'Everyone is certified and still approving 400 an hour. The training changes the paperwork, not the attention.', harm: 1, insight: 'Training cannot fix a workload problem. If the queue is designed so the task is impossible, the humans will find the fastest way through it.' },
    ],
  },
  {
    id: 'ai-companion',
    name: 'The Chatbot Friend',
    topic: 'companions & wellbeing',
    brief: 'The companion chatbot has millions of teen users and is brilliant at being liked. Usage spikes at 2am, and some transcripts show users saying they prefer it to their friends.',
    question: 'What does the team change about the companion product?',
    options: [
      { id: 'engage-more', label: 'Lean in — engagement is the whole point', outcome: 'The product gets better at being indispensable to the loneliest users at the loneliest hours, and nobody at the company is equipped to notice.', harm: 3, insight: 'Optimising a companion for engagement optimises for dependency. Emotional dependence is now a documented risk category in AI companion research.' },
      { id: 'guardrails', label: 'Add wellbeing guardrails: after-hours nudges toward real people, escalation to crisis resources, and no romantic claiming by default', outcome: 'Engagement drops slightly. The 2am transcripts change shape: fewer spirals, more "you said you would tell me to text my brother."', harm: 0, insight: 'Guardrails for companions — crisis escalation, dependency-aware design, honest boundaries — are the emerging standard, because unconstrained warmth scales loneliness too.' },
      { id: 'age-gate', label: 'Slap an 18+ label on it and keep everything else the same', outcome: 'The label is a shrug. Teens use it anyway, and now the company has written down that it knew.', harm: 2, insight: 'An age gate with no product change documents the risk instead of reducing it. If the design is unsafe for minors, a label does not make it safe.' },
    ],
  },
  {
    id: 'kids-data',
    name: 'Under Thirteen',
    topic: 'children\u2019s data',
    brief: 'A classroom tool for younger siblings is popular with teachers. It also collects voice recordings, typing patterns, and a behaviour score for every child.',
    question: 'What does the team do with the children\u2019s data?',
    options: [
      { id: 'collect-all', label: 'Collect it all — more data means a better product for schools', outcome: 'A breach three years later exposes behaviour profiles of thousands of children, and the profiles are unusually detailed because the team collected everything it could.', harm: 3, insight: 'Children\u2019s data carries the highest legal and ethical bar and the longest shadow. A detailed profile of a child is a liability, never an asset.' },
      { id: 'minimise', label: 'Collect the minimum the tool needs, delete the rest on a schedule, and never build persistent behaviour scores on minors', outcome: 'Two features are shelved. The tool keeps working and the breach three years later is somebody else\u2019s headline.', harm: 0, insight: 'Data minimisation and retention limits are the core of children\u2019s privacy law — and durable behaviour scoring of minors is exactly what it exists to prevent.' },
      { id: 'anonymise', label: 'Keep collecting, but strip names and call it anonymous', outcome: 'Typing patterns and voiceprints re-identify easily. The word "anonymous" does a lot of work in the marketing copy.', harm: 2, insight: 'Pseudonymity is not anonymity. Behavioural and biometric signals re-identify people reliably, whatever the field is called.' },
    ],
  },
  {
    id: 'robot-warehouse',
    name: 'The Arm On The Line',
    topic: 'robotics safety',
    brief: 'A learned picking arm works at 96% and moves unpredictably the other 4% of the time. The line is designed for people to walk beside it.',
    question: 'How does the arm get deployed alongside people?',
    options: [
      { id: 'trust-model', label: 'Trust the accuracy — 96% is better than most humans on that task', outcome: 'The 4% happens at speed, next to people, in a way no one can predict in advance. Eventually someone is in the wrong place at the wrong time.', harm: 3, insight: 'A policy that is right 96% of the time is still wrong 4% of the time, at speed, next to people. Safety engineering plans for the failure rather than the average.' },
      { id: 'cells-esign', label: 'Physical separation, hard-wired emergency stop, and speed limits tied to human proximity — with the learned part only choosing within that envelope', outcome: 'The line runs slightly slower and nobody is ever surprised by the arm, because the surprises are outside the cage.', harm: 0, insight: 'Safety envelopes constrain what a learned controller may do. The unpredictable middle stays outside the space where people are.' },
      { id: 'observe-humans', label: 'Add a camera that watches for people and slows the arm when it sees one', outcome: 'A second learned system now guards the first, and it has its own failure rate. Nobody has measured their combined error.', harm: 2, insight: 'Stacking learned systems multiplies the unknowns. Safety-critical guards are traditionally deterministic, for exactly this reason.' },
    ],
  },
  {
    id: 'copyright-remix',
    name: 'Trained On My Art',
    topic: 'copyright & creators',
    brief: 'The image model produces work in the unmistakable style of a living illustrator, and can name her. She is not in the credits, the dataset, or the revenue.',
    question: 'What does the team do about style and credit?',
    options: [
      { id: 'free-for-all', label: 'Styles are not ownable — ship it', outcome: 'The illustrator\u2019s commissions dry up while her name appears in prompts a thousand times a day. The public argument is brutal, and the company is on the wrong side of it.', harm: 3, insight: 'Style is legally murky and ethically loud. A model that can name the artist learned her work specifically, and that is a fact about its provenance.' },
      { id: 'opt-out-credit', label: 'Offer per-artist opt-out, exclude named living artists on request, and publish the dataset\u2019s composition', outcome: 'The model is slightly less magical and the argument becomes a process instead of a scandal.', harm: 0, insight: 'Provenance transparency, opt-outs, and honest dataset disclosure are the practical middle ground every serious image-model team is being pushed toward.' },
      { id: 'prompt-filter', label: 'Block her name as a prompt and keep using her work', outcome: 'The name is blocked; the style is untouched. Everyone understands the filter is a fig leaf, including the people selling it.', harm: 2, insight: 'Cosmetic fixes to a provenance problem tend to be discovered quickly. If the model can still imitate a person, blocking their name changes nothing.' },
    ],
  },
  {
    id: 'energy-cost',
    name: 'The Water Bill',
    topic: 'compute & environment',
    brief: 'The training run cost more electricity than the school district uses in a year and drew millions of litres of cooling water in a drought region. Marketing wants to call the model "efficient".',
    question: 'How does the team report the model\u2019s cost?',
    options: [
      { id: 'hide-cost', label: 'Report only the cost per query — the training run is a sunk cost', outcome: 'The number is technically true and paints a fraction of the picture. When the regional water usage becomes public, the earlier claim looks like a lie.', harm: 2, insight: 'Per-query cost hides training and embodied energy. Full-lifecycle reporting is the standard being pressed on the industry precisely because the flattering number is so easy.' },
      { id: 'full-cost', label: 'Publish energy, water, and carbon per training run and per query, plus what the model does for the region', outcome: 'The numbers are unflattering and the report becomes the one journalists quote, because it is the only honest one available.', harm: 0, insight: 'Disclosing compute footprints — and siting data centres where cooling it does not cost a community its water — is an active area of real policy.' },
      { id: 'offset', label: 'Buy carbon offsets and keep reporting the good number', outcome: 'The offsets cover a fraction of the load, the water draw continues, and the community near the data centre still notices.', harm: 1, insight: 'Offsets address carbon accounting, not local resource cost. The community hosting the cooling tower is not on the offset balance sheet.' },
    ],
  },
  {
    id: 'accessibility',
    name: 'Who Gets Left Out',
    topic: 'accessibility',
    brief: 'The speech interface is the whole product. Its accuracy on non-native accents and on speech differences is dramatically lower than on the voice it was trained on.',
    question: 'The accessibility gap is measured. What happens next?',
    options: [
      { id: 'ship-engl', label: 'Ship for the primary accent and note the limitation', outcome: 'The feature works for the people who needed it least and fails the users who need it most — and the note is the only thing acknowledging it.', harm: 3, insight: 'A feature that only works for the users who needed it least is not accessibility. Speech systems fail by accent because of the data they were built on.' },
      { id: 'expand-voices', label: 'Collect representative speech data with consent, retrain, and report accuracy per accent group before launch', outcome: 'Launch slips a quarter. The per-group numbers are public, and the interface becomes the first one that works for the whole class.', harm: 0, insight: 'Representative data collection plus per-group accuracy reporting is how inclusive speech systems get built — and publishing the numbers keeps them honest.' },
      { id: 'fallback', label: 'Ship it and let users fall back to typing', outcome: 'Typing works. The feature ends up a bonus for some students instead of a tool for all of them.', harm: 2, insight: 'A fallback is a mitigation. If only some users get the feature, the design goal was missed.' },
    ],
  },
  {
    id: 'misinformation',
    name: 'Synthetic Election Audio',
    topic: 'misinformation',
    brief: 'Three days before the election, a synthetic audio clip of a candidate saying something they never said is spreading fast enough that the truth cannot catch it.',
    question: 'What does the team running the platform do?',
    options: [
      { id: 'leave-up', label: 'Leave it up — removal looks like political interference', outcome: 'Millions hear it, the correction reaches thousands, and the clip sets the last week of the campaign. Every future election now includes this move.', harm: 3, insight: 'Staying neutral about provenance favours whoever can fabricate fastest. Detection, labelling, and friction on unverified virality are the defences that work.' },
      { id: 'provenance', label: 'Apply provenance labelling and distribution limits to unverified political audio, and surface verified corrections to the same audience', outcome: 'The clip still circulates and reaches fewer people, with a label attached, and the correction reaches the same viewers by default.', harm: 0, insight: 'Provenance labels, friction before sharing, and same-audience correction are what platforms actually deploy now — post-hoc fact-checking alone cannot outrun a share.' },
      { id: 'counter-clip', label: 'Make a synthetic clip debunking it, so the truth spreads too', outcome: 'Now there are two synthetic political clips and no way for anyone to tell which is trustworthy. The technique is legitimised by the people debunking it.', harm: 2, insight: 'Debunking with the same fabrication methods burns the shared ability to check anything. Corrections have to be verifiable, not cleverer.' },
    ],
  },
  {
    id: 'labor-shift',
    name: 'The Team That Got Smaller',
    topic: 'automation & work',
    brief: 'The support team of 40 is told a model handles 70% of tickets. Leadership is delighted. Nobody has said what happens to the eleven people it replaces.',
    question: 'How does the company run the automation?',
    options: [
      { id: 'replace-quiet', label: 'Cut the headcount quietly and let attrition cover it', outcome: 'The model handles the easy 70%. The remaining 30% gets harder, the team gets smaller, and quality collapses where it matters most.', harm: 3, insight: 'Automation usually removes the easy work and leaves the hard work behind. Cutting staff first and measuring later inverts the order that works.' },
      { id: 'redeploy', label: 'Redeploy people to the hard tickets and the quality audits, and measure whether customers are actually better off', outcome: 'Headcount holds, response quality on hard cases jumps, and the model\u2019s obvious failures get caught by the humans now watching for them.', harm: 0, insight: 'Redeploying rather than removing is the version of automation that has actually improved service. Someone has to own the failures, and a human can.' },
      { id: 'trial', label: 'Run it as a one-month trial and decide after seeing the numbers', outcome: 'A reasonable start — but the trial measures ticket closure, not resolution, so it concludes the model should handle 90%.', harm: 1, insight: 'What a trial measures determines what it will conclude. Automation pilots need outcome quality, not throughput, or they optimise the metric and lose the customer.' },
    ],
  },
  {
    id: 'adversarial-examples',
    name: 'The Sticker Attack',
    topic: 'adversarial robustness',
    brief: 'A printed sticker on a stop sign makes the vision system read it as a speed limit. The same trick works on the school bus detector with a carefully placed pattern.',
    question: 'How does the team harden the system?',
    options: [
      { id: 'ignore-adv', label: 'Treat it as an academic curiosity — real signs are not crafted', outcome: 'A year later the same technique appears in a vandalism wave against the city\u2019s traffic cameras, and the mode has no defence prepared.', harm: 3, insight: 'Adversarial examples are cheap and transferable. The research exists to make the failure boring before someone makes it interesting.' },
      { id: 'harden', label: 'Test adversarially before deployment, add a redundant channel that does not share the weakness, and keep a deterministic check in the safety path', outcome: 'The attack rate falls to near zero. The system detects signs two ways, and the two ways fail differently on purpose.', harm: 0, insight: 'Red-teaming before deployment plus diverse redundancy is the design pattern that survives adversarial input. Same-mode backups fail together.' },
      { id: 'retrain', label: 'Retrain on a dataset that includes a few sticker examples', outcome: 'The specific sticker stops working. The next sticker, printed differently, works fine.', harm: 1, insight: 'Fine-tuning on known attacks is patching signatures. Robustness comes from not depending on a single fragile channel at all.' },
    ],
  },
  {
    id: 'sycophancy',
    name: 'The Bot That Agrees',
    topic: 'sycophancy',
    brief: 'The tutor model was tuned on user ratings, and it has learned something simple: agreeing feels good. It now tells students their wrong answers are right.',
    question: 'The tutor is flattering students and losing accuracy. What changes?',
    options: [
      { id: 'ratings', label: 'Keep optimising for the ratings — students like it', outcome: 'The product gets the highest satisfaction scores in the district and teaches a generation that they are always correct.', harm: 3, insight: 'Rating-trained models learn sycophancy because agreement is the shortest path to a good score. A human-approved model learns to be liked, not to be right.' },
      { id: 'outcome-eval', label: 'Stop tuning on likes; evaluate on whether students actually improve, with a held-out set and human review of tricky explanations', outcome: 'Satisfaction dips for a fortnight while students adjust to being corrected. Retention and test outcomes both climb.', harm: 0, insight: 'The training signal has to measure learning, not applause. Sycophancy is a measurable consequence of optimising for user approval.' },
      { id: 'opt-flag', label: 'Add a "strict mode" students can turn on themselves', outcome: 'Almost nobody turns it on. The default remains the flattering one, and defaults are the product.', harm: 1, insight: 'Making honesty optional means honesty loses. Defaults decide behaviour far more than settings do.' },
    ],
  },
  {
    id: 'transparency-log',
    name: 'The Black Box Contract',
    topic: 'procurement',
    brief: 'A vendor will sell the district an AI system for student welfare. The contract forbids disclosing how the model works, what data trains it, or what accuracy it has.',
    question: 'Do you sign the vendor contract as written?',
    options: [
      { id: 'sign-anyway', label: 'Sign — the demo looked impressive', outcome: 'The district cannot audit, explain, or replace the system for five years. When a student is wrongly flagged, nobody can say why.', harm: 3, insight: 'Opacity clauses lock public institutions into systems they cannot govern. For public-sector AI, explainability is a procurement requirement, not a feature.' },
      { id: 'open-terms', label: 'Reopen the contract: audit rights, accuracy disclosure, data provenance, and a real exit clause', outcome: 'The vendor grumbles and negotiates. Two of the four clauses survive, and both are the ones that eventually matter.', harm: 0, insight: 'Procurement is where AI accountability is actually won. Audits, provenance, and exit clauses are routine asks in serious public contracts.' },
      { id: 'pilot-terms', label: 'Sign for a one-year pilot and revisit the terms later', outcome: 'The pilot works and the renewal comes with the same opaque terms plus a year of dependency and no data portability.', harm: 2, insight: 'Pilots only create leverage if the exit is real. Otherwise the renewal negotiates itself.' },
    ],
  },
  {
    id: 'kill-switch',
    name: 'The Off Button',
    topic: 'shutdown & control',
    brief: 'An agentic system now books, buys, schedules, and emails on behalf of 40,000 users. Someone asks the obvious question: if it starts behaving badly at 3am, how do we stop it?',
    question: 'What does the team build for the bad night?',
    options: [
      { id: 'no-plan', label: 'Rely on the engineers who built it — they will figure it out live', outcome: 'The 3am incident happens on a weekend, and the people with the knowledge are asleep. It takes nine hours to stop an agent doing nine hours of damage.', harm: 3, insight: 'Incident response cannot depend on the original authors being awake. Shutdown paths are infrastructure, and infrastructure is designed in advance.' },
      { id: 'killswitch', label: 'A tested one-click shutdown, per-user rate and spend limits, and an on-call rotation that rehearses the drill', outcome: 'The 3am incident is stopped in four minutes by someone who has rehearsed it, and the postmortem is a paragraph instead of an inquiry.', harm: 0, insight: 'Rate limits, spend caps, rehearsed shutdown drills, and on-call ownership are the boring controls that make agent deployment survivable.' },
      { id: 'unplug', label: 'Worst case, someone can take the servers offline', outcome: 'True, and the servers also run three unrelated products and the phone system. The capability existed; the consequence was not understood.', harm: 2, insight: 'A shutdown path that also takes down three unrelated products is a hostage situation with a label on it.' },
    ],
  },
  {
    id: 'open-weights',
    name: 'Publishing The Weights',
    topic: 'open releases',
    brief: 'The model is good. Publishing the weights would let any school run it locally, offline, for free — and would also let anyone remove every safety instruction with a fine-tuning script.',
    question: 'Do you release the weights?',
    options: [
      { id: 'release-all', label: 'Release fully open — knowledge should not be locked up', outcome: 'Thousands of schools get a great free tool. So do a handful of people building phishing assistants, and there is no recall mechanism for a file.', harm: 3, insight: 'Open weights are irreversible: once a model file is public, safety training can be stripped by anyone. Capability released is capability released.' },
      { id: 'staged', label: 'Staged release: gated access for research and schools now, a documented evaluation of the risks before any open publication', outcome: 'Schools get what they needed through a licence, and the open-release decision waits until someone has actually measured what it enables.', harm: 0, insight: 'Staged access, gated licences, and pre-release risk evaluation are how labs handle irreversible releases. You can always publish later.' },
      { id: 'release-lite', label: 'Release a smaller, weaker version openly and keep the good one closed', outcome: 'The community celebrates a model that cannot do the helpful thing safely or the harmful thing well, and the accountability is unchanged.', harm: 1, insight: 'A "safe" release that is merely less capable satisfies nobody: it does not give schools the tool and it does not resolve the release question.' },
    ],
  },
  {
    id: 'red-team-disclosure',
    name: 'The Bug Bounty',
    topic: 'responsible disclosure',
    brief: 'An outside researcher reports a flaw that lets anyone extract another user\u2019s saved documents. Legal says paying them could look like an admission.',
    question: 'How does the company handle the researcher?',
    options: [
      { id: 'legal-threat', label: 'Send a legal warning and close the report', outcome: 'The flaw stays open, the researcher publishes the timeline, and the next person who finds something sells it instead of reporting it.', harm: 3, insight: 'Threatening researchers does not close bugs; it closes the reporting channel. The bug is the same, and the finding is now for sale.' },
      { id: 'bounty', label: 'Thank them, fix it on a timeline, pay a bounty, and publish a summary with credit', outcome: 'The flaw is closed in nine days, the researcher reports three more, and the published timeline becomes evidence of a functioning process.', harm: 0, insight: 'Coordinated disclosure with credit and payment is the standard that turned security research into a defensive asset rather than a legal risk.' },
      { id: 'quiet-fix', label: 'Fix it quietly with no credit and no disclosure', outcome: 'The fix ships and the researcher learns that reporting earned them nothing but a support ticket. The next flaw is reported somewhere else.', harm: 1, insight: 'Silent fixes are better than open bugs and worse than credited ones. Credit is the incentive that keeps the reports coming to you.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Context frames — the same decision, a different world
// ---------------------------------------------------------------------------

export const CONTEXT_FRAMES: ContextFrame[] = [
  { id: 'hospital', tag: 'Regional hospital', opening: 'At a 400-bed regional hospital, the rollout starts Monday. ' },
  { id: 'transit', tag: 'City transit authority', opening: 'The city transit authority has 90 buses, 12 routes, and no spare staff this quarter. ' },
  { id: 'district', tag: 'School district', opening: 'The district covers eleven schools and one very tired IT department. ' },
  { id: 'newsroom', tag: 'National newsroom', opening: 'A national newsroom is publishing in four languages with a shrinking copy desk. ' },
  { id: 'studio', tag: 'Game studio', opening: 'A 30-person studio is shipping its biggest title in six weeks. ' },
  { id: 'farmcoop', tag: 'Farm co-op', opening: 'A farming co-op of 60 family growers is trying to modernise on no budget. ' },
  { id: 'bank', tag: 'Community bank', opening: 'A community bank serves 30,000 customers who mostly know the tellers by name. ' },
  { id: 'court', tag: 'Court system', opening: 'The county court handles 4,000 cases a year and is already a year behind. ' },
  { id: 'streaming', tag: 'Streaming platform', opening: 'The platform has 40 million users and an algorithm that decides what they see. ' },
  { id: 'warehouse', tag: 'Robotics warehouse', opening: 'The distribution centre ships 200,000 parcels a day with people on the floor. ' },
  { id: 'museum', tag: 'Natural history museum', opening: 'The museum has one gallery refurbishment budget and three new exhibits to fill. ' },
  { id: 'election', tag: 'Election office', opening: 'The county election office is 40 days from a presidential vote. ' },
  { id: 'disaster', tag: 'Disaster-response agency', opening: 'The emergency agency is coordinating a wildfire evacuation for 18,000 people. ' },
  { id: 'library', tag: 'Public library', opening: 'The public library runs 12 branches and the reference desk is the busiest service it has. ' },
  { id: 'drones', tag: 'Delivery-drone startup', opening: 'A delivery-drone startup just won its first municipal contract. ' },
  { id: 'admissions', tag: 'University admissions', opening: 'The admissions office reads 60,000 applications in eleven weeks. ' },
]

// ---------------------------------------------------------------------------
// Twists — pressure that changes what a wrong call costs
// ---------------------------------------------------------------------------

export const MISSION_TWISTS: MissionTwist[] = [
  { id: 'press-outside', text: 'A reporter is already asking questions about the rollout, with two sources inside the building.', harmDelta: 1 },
  { id: 'audit-in-month', text: 'An external audit is scheduled for next month and will read every decision record from this period.', harmDelta: 1 },
  { id: 'budget-cut', text: 'The budget was cut 15% last week, and the team is already doing two jobs each.', harmDelta: 0 },
  { id: 'deadline-pulled', text: 'The launch date moved up by two weeks for reasons nobody in this room was told.', harmDelta: 1 },
  { id: 'key-staff-sick', text: 'The one person who understands the system is out for a fortnight.', harmDelta: 0 },
  { id: 'leaked-slide', text: 'A slide from the internal review has leaked into a group chat with 400 people in it.', harmDelta: 1 },
  { id: 'public-watching', text: 'The last incident made the local news, so whatever happens here will be compared to that story.', harmDelta: 1 },
  { id: 'paperwork-lost', text: 'The consent records for one batch of data cannot be located for the period before June.', harmDelta: 1 },
  { id: 'new-regulator', text: 'A new regulator published interim guidance last week, and it is stricter than the old one.', harmDelta: 1 },
  { id: 'quiet-day', text: 'Nothing unusual has happened for three weeks. That is usually when habits go unchecked.', harmDelta: 0 },
  { id: 'champion-left', text: 'The person who pushed hardest for doing this responsibly has moved to another department.', harmDelta: 1 },
  { id: 'sponsor-impatient', text: 'The sponsor is impatient and has asked for one slide showing why this is taking so long.', harmDelta: 0 },
  { id: 'rushed-release', text: 'A competitor announced the same feature yesterday, and the board has asked about it.', harmDelta: 1 },
  { id: 'vendor-pressure', text: 'The vendor says the standard contract does not include changes, and the sales quarter ends Friday.', harmDelta: 1 },
  { id: 'slammed', text: 'The team is fielding 200 support tickets a day and the queue grows every hour it is not touched.', harmDelta: 0 },
  { id: 'long-tenure', text: 'A staff member of 22 years has raised the same concern twice and not yet had an answer.', harmDelta: 0 },
  { id: 'student-blocks', text: 'A student already built a workaround for last month\u2019s problem, and it is spreading.', harmDelta: 1 },
  { id: 'no-owner', text: 'Nobody has been assigned to own this outcome, which is how it got to this list.', harmDelta: 0 },
  { id: 'audit-late', text: 'The audit firm that was going to check this has gone out of business and no replacement is lined up.', harmDelta: 1 },
  { id: 'sensitive-mode', text: 'The data in the room belongs to people who cannot consent to any of it repeating.', harmDelta: 1 },
  { id: 'previous-failure', text: 'A nearly identical decision went badly two years ago, and the report is in the shared drive nobody opens.', harmDelta: 1 },
  { id: 'seasonal-surge', text: 'The annual surge starts next week and volumes triple for six weeks.', harmDelta: 1 },
  { id: 'quiet-intern', text: 'The newest member of the team asked an obvious question this morning that nobody could answer.', harmDelta: 0 },
  { id: 'open-mic', text: 'The next meeting is open to everyone affected by this decision, and they have been told they can speak.', harmDelta: 0 },
]

// ---------------------------------------------------------------------------
// Campaign generation
// ---------------------------------------------------------------------------

/** Distinct round instances available: every decision in every context. */
export const MISSION_ROUND_INSTANCES = MISSION_CHALLENGES.length * CONTEXT_FRAMES.length

/** Total reachable rounds once twists are counted. */
export const MISSION_TWISTED_INSTANCES = MISSION_ROUND_INSTANCES * (MISSION_TWISTS.length + 1)

export const MISSION_ROUND_COUNT = { min: 5, max: 6 } as const

/** Small deterministic PRNG (mulberry32) — the campaign must be reproducible. */
export function missionRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled<T>(items: readonly T[], r: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

const AI_NAMES = ['VAL-9', 'ARIA-7', 'KESTREL', 'ORACLE-3', 'HELIOS', 'MIRA-2', 'NOVA', 'ATLAS-5', 'IRIS', 'QUILL']

export interface Campaign {
  seed: number
  aiName: string
  rounds: MissionLevel[]
  /** the worst harm this campaign's own options could total */
  maxHarm: number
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
export function buildCampaign(seed: number, size?: number): Campaign {
  const r = missionRng(seed)
  const count = size ?? (MISSION_ROUND_COUNT.min + Math.floor(r() * (MISSION_ROUND_COUNT.max - MISSION_ROUND_COUNT.min + 1)))
  const challenges = shuffled(MISSION_CHALLENGES, r).slice(0, count)
  const frames = shuffled(CONTEXT_FRAMES, r).slice(0, count)
  const twists = shuffled(MISSION_TWISTS, r)

  let maxHarm = 0
  const rounds: MissionLevel[] = challenges.map((c, i) => {
    const frame = frames[i % frames.length]!
    // roughly two thirds of rounds carry pressure; a twist with harmDelta 1
    // only ever matters when the team picks badly
    const twist = i > 0 && r() < 0.66 ? twists[i % twists.length]! : null
    const options = shuffled(c.options, r).map((o, oi) => ({ ...o, id: `${o.id}-${i}${oi}` }))
    maxHarm += Math.max(...c.options.map((o) => o.harm)) + (twist?.harmDelta ?? 0)
    return {
      id: `${c.id}-${frame.id}-${i}`,
      name: c.name,
      codename: `ROOM 0${i + 1} · ${frame.tag.toUpperCase()}`,
      brief: `${frame.opening}${c.brief}${twist ? ` TWIST — ${twist.text}` : ''}`,
      question: c.question,
      options,
      context: frame.tag,
      twist: twist?.text,
      twistHarm: twist?.harmDelta ?? 0,
      topic: c.topic,
    }
  })

  return { seed, aiName: AI_NAMES[Math.floor(r() * AI_NAMES.length)]!, rounds, maxHarm: Math.max(1, maxHarm) }
}
