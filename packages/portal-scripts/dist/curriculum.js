const m = (id, title, blurb, icon, color, bossId, lessons) => ({ id, title, blurb, icon, color, bossId, lessons: lessons.map((l) => ({ ...l, moduleId: id })) });
export const MODULES = [
    m('ai-foundations', 'AI Foundations', 'What AI really is, what it isn\u2019t, and where it already runs your life.', 'i-lucide-sparkles', '#6366f1', 'boss-pattern-mage', [
        {
            id: 'what-is-ai', title: 'What AI Actually Is', blurb: 'Cut through the hype and define AI like an engineer.', minutes: 8, kind: 'read', icon: 'i-lucide-brain',
            body: [
                { type: 'p', text: 'Artificial Intelligence is a family of computer programs that perform tasks we used to think needed human intelligence: recognizing faces, understanding language, recommending videos, driving cars. It is math, data and a lot of engineering rather than magic or consciousness.' },
                { type: 'h', text: 'The three ingredients' },
                { type: 'list', items: [
                        'Data — examples the system learns from (photos, sentences, clicks).',
                        'A model — a giant adjustable formula that turns inputs into outputs.',
                        'Training — the process of tuning the model until its answers improve.',
                    ] },
                { type: 'callout', tone: 'info', text: 'AI doesn\u2019t "know" facts the way you do. It finds patterns. A chatbot that writes a great poem is not reasoning like a poet; it is predicting which words usually come next.' },
                { type: 'p', text: 'That single idea explains both why AI feels brilliant and why it fails in weird ways. If you remember one thing from this module: AI is pattern-matching at enormous scale.' },
            ],
            quiz: [
                { q: 'Which of these is the best one-line definition of modern AI?', options: ['A computer that thinks and feels like a human', 'A system that learns patterns from data to make predictions', 'Any program with a lot of if-statements', 'A robot with cameras and motors'], answer: 1, why: 'Modern AI = models that learn patterns from data. Feeling and consciousness are not part of the definition.' },
                { q: 'What happens during "training"?', options: ['The model memorizes the internet word for word', 'Engineers hand-write every rule', 'The model\u2019s internal knobs are tuned until outputs improve', 'The AI takes a written exam'], answer: 2, why: 'Training adjusts millions of internal values so the model\u2019s predictions get better on examples.' },
                { q: 'A chatbot writes a perfect essay about a city. What does that prove?', options: ['It has visited the city', 'It understands the city deeply', 'It predicts likely text from patterns it learned', 'It is smarter than humans'], answer: 2, why: 'Fluent output comes from learned patterns, and it can be fluent and wrong at the same time (that is a hallucination, coming up in Module 3).' },
            ],
        },
        {
            id: 'ai-around-you', title: 'Smart Machines Around You', blurb: 'Map the AI you already used today without noticing.', minutes: 6, kind: 'read', icon: 'i-lucide-smartphone',
            body: [
                { type: 'p', text: 'You interacted with AI before you opened this page. Autocorrect finished your words, your feed chose your videos, your camera smoothed your photos, your maps predicted traffic. AI is infrastructure now — like electricity, it\u2019s everywhere and invisible.' },
                { type: 'h', text: 'Spot the pattern-matcher' },
                { type: 'list', items: [
                        'Recommendation systems: "people like you watched…" → pattern-matching on millions of users.',
                        'Spam filters: millions of labeled emails taught it what junk looks like.',
                        'Face unlock: a model trained on faces turns pixels into "this is you".',
                        'Voice assistants: speech → text → intent → action, each step a model.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'Because AI is invisible, we forget to question it. Engineers have a saying: "If you\u2019re not paying attention to the model, the model is making decisions for you." Part of AI literacy is noticing where AI sits in your day.' },
            ],
            quiz: [
                { q: 'Which everyday feature is LEAST likely to use machine learning?', options: ['A calculator adding two numbers', 'Your video feed\u2019s "For You" page', 'Autocorrect on your keyboard', 'A spam filter'], answer: 0, why: 'A calculator follows fixed arithmetic rules — no data, no learning. The others all learn from data.' },
                { q: 'Why does AI being "invisible infrastructure" matter for you personally?', options: ['It doesn\u2019t — invisible means harmless', 'You should notice where AI shapes what you see and decide', 'It means AI is illegal', 'It means you must buy new devices'], answer: 1, why: 'AI literacy starts with noticing: feeds, scores, and recommendations silently shape your choices.' },
            ],
        },
        {
            id: 'rules-vs-learning', title: 'Rule-Based vs. Learning Systems', blurb: 'Two ways to build a smart machine — and when each wins.', minutes: 7, kind: 'read', icon: 'i-lucide-git-branch',
            body: [
                { type: 'p', text: 'There are two classic ways to make a computer seem smart. Rule-based systems follow instructions a human wrote: "IF the email contains \'free money\' THEN mark as spam." Machine learning systems figure out the rules from examples.' },
                { type: 'h', text: 'Head to head' },
                { type: 'list', items: [
                        'Rule-based: predictable, explainable, brittle. Great for taxes and traffic lights.',
                        'Machine learning: flexible, handles messy input, but can be wrong in surprising ways and hard to explain.',
                        'Hybrid: real systems mix both — a spam filter may learn patterns AND obey hard rules like blocklists.',
                    ] },
                { type: 'callout', tone: 'info', text: 'Why not always learn from data? Because data can be scarce, biased, or expensive, and sometimes the rules are simply known. You don\u2019t need ML to compute your GPA.' },
            ],
            quiz: [
                { q: 'A thermostat turns the heater on below 20°C. What kind of system is it?', options: ['Machine learning', 'Rule-based', 'Generative AI', 'Neural network'], answer: 1, why: 'One human-written rule, no data, no learning — classic rule-based.' },
                { q: 'Which task would benefit MOST from machine learning over hand-written rules?', options: ['Sorting numbers from smallest to largest', 'Recognizing handwritten digits', 'Adding sales tax to a price', 'Converting temperature units'], answer: 1, why: 'Handwriting varies wildly — nobody can write every rule, but thousands of labeled examples teach a model the patterns.' },
                { q: 'What is a weakness of rule-based systems?', options: ['They learn bias from data', 'They break when reality doesn\u2019t match the written rules', 'They need GPUs', 'They hallucinate facts'], answer: 1, why: 'Rules only cover what the author predicted; anything unexpected breaks them.' },
            ],
        },
    ]),
    m('data-ml', 'Data & Machine Learning', 'Train your own model and see why data quality decides everything.', 'i-lucide-database', '#0ea5e9', 'boss-data-drake', [
        {
            id: 'data-recipe', title: 'Data Is the New Recipe', blurb: 'Garbage in, garbage out — the oldest law of machine learning.', minutes: 7, kind: 'read', icon: 'i-lucide-chef-hat',
            body: [
                { type: 'p', text: 'A model trained on bad data makes bad predictions with great confidence. That is why data work is most of the job in real ML projects. Think of data as the recipe and the model as the cake: no recipe tweak fixes rotten eggs.' },
                { type: 'h', text: 'What makes data "good"?' },
                { type: 'list', items: [
                        'Accurate — labels actually match reality.',
                        'Representative — it looks like the world the model will meet.',
                        'Balanced — enough examples of every category you care about.',
                        'Clean — duplicates, typos, and mislabeled rows removed.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'The next lessons make this personal: you\u2019ll train a real classifier and then watch what happens when the data behind it is skewed.' },
            ],
            quiz: [
                { q: 'A dog-vs-cat classifier is trained on 990 dog photos and 10 cat photos. What will happen?', options: ['It will be great at both', 'It will mostly predict "dog"', 'It will refuse to answer', 'It becomes a cat expert'], answer: 1, why: 'Imbalanced data teaches the model to guess the majority category. Balance matters as much as quantity.' },
                { q: 'Your training photos are all taken in bright sunlight. Users complain the model fails at night. What\u2019s the problem?', options: ['Users are holding it wrong', 'Training data isn\u2019t representative of real usage', 'The model is too small', 'Night is impossible for cameras'], answer: 1, why: 'Models only learn the world their data describes. Non-representative data = real-world failure.' },
            ],
        },
        {
            id: 'how-machines-learn', title: 'How Machines Learn Patterns', blurb: 'Features, labels, and the loop that turns examples into a model.', minutes: 8, kind: 'read', icon: 'i-lucide-line-chart',
            body: [
                { type: 'p', text: 'Supervised learning is a guessing game. You show the model thousands of examples with the right answers attached (labels). Each round, it guesses, measures how wrong it was, and nudges itself to be less wrong. Repeat a few million times and you have a trained model.' },
                { type: 'h', text: 'The vocabulary you\u2019ll use in the lab' },
                { type: 'list', items: [
                        'Example: one data point, like a sentence with its category.',
                        'Feature: a property the model can use, like word counts.',
                        'Label: the right answer attached to an example.',
                        'Accuracy: the share of predictions the model gets right on data it hasn\u2019t memorized.',
                    ] },
                { type: 'callout', tone: 'info', text: 'A model that scores 100% on data it trained on has usually just memorized it. That\u2019s called overfitting — the machine version of acing a practice test but failing the real exam.' },
            ],
            quiz: [
                { q: 'In a spam classifier, what is the "label"?', options: ['The sender\u2019s IP address', 'Spam or not-spam, the answer we want predicted', 'The word count', 'The date received'], answer: 1, why: 'The label is the ground-truth answer the model learns to predict.' },
                { q: 'What does "accuracy" measure?', options: ['How fast the model runs', 'How many predictions are correct on evaluation data', 'How much data was used', 'How expensive the model is'], answer: 1, why: 'Accuracy = correct predictions ÷ total predictions, measured on data the model didn\u2019t train on.' },
            ],
        },
        {
            id: 'train-a-classifier', title: 'Train-a-Classifier Challenge', blurb: 'Hands-on: build a dataset and train a real text classifier right here.', minutes: 15, kind: 'interactive', icon: 'i-lucide-flask-conical', lab: 'classifier',
            body: [
                { type: 'p', text: 'Time to become a model trainer. In the lab below you\u2019ll build a message classifier (for example: kind vs. rude messages) by writing training examples yourself, then watch a naive Bayes model learn your patterns live.' },
                { type: 'h', text: 'Your mission' },
                { type: 'list', items: [
                        'Write at least 6 examples per category — variety beats repetition.',
                        'Train and check the accuracy and confusion matrix.',
                        'Test tricky messages and watch the confidence scores.',
                        'Reach 90% accuracy to unlock the Data Curator badge.',
                    ] },
                { type: 'callout', tone: 'success', text: 'XP: 100 for completing the lab, plus the Data Curator badge at 90%+ accuracy. The classifier runs entirely in your browser — no data leaves your device.' },
            ],
            quiz: [
                { q: 'In the lab, adding more varied examples usually…', options: ['Confuses the model', 'Improves accuracy on new, unseen messages', 'Slows the model forever', 'Deletes the old data'], answer: 1, why: 'More varied examples cover more patterns, so the model generalizes better to messages it has never seen.' },
                { q: 'The model labels a clear "rude" message as "kind". What is the FIRST thing to check?', options: ['Buy a bigger computer', 'Whether similar rude examples existed in training', 'Whether the model is conscious', 'The weather'], answer: 1, why: 'A model can\u2019t learn patterns you never showed it. Data first, then model.' },
            ],
        },
    ]),
    m('gen-ai', 'Generative AI & Prompting', 'How chatbots write, how to direct them, and how to catch their lies.', 'i-lucide-wand-2', '#8b5cf6', 'boss-hallucinator', [
        {
            id: 'how-chatbots-write', title: 'How Chatbots Write', blurb: 'Next-token prediction: the engine behind the magic trick.', minutes: 8, kind: 'read', icon: 'i-lucide-message-square-text',
            body: [
                { type: 'p', text: 'A chatbot like ChatGPT or a local Qwen model generates text one small piece at a time. For each next piece it computes a probability over its whole vocabulary: "given everything so far, what likely comes next?" Pick, append, repeat. That\u2019s the whole trick.' },
                { type: 'h', text: 'What this explains' },
                { type: 'list', items: [
                        'Why answers sound human: training text WAS human writing.',
                        'Why answers can be wrong: high probability ≠ true. A confident wrong answer is called a hallucination.',
                        'Why phrasing changes answers: you change the pattern it is continuing.',
                        'Why it can\u2019t "look things up" unless it\u2019s given tools or sources.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'Hallucinations are a side effect of predicting likely text rather than rare bugs. Verification is a core skill in this module for that reason.' },
            ],
            quiz: [
                { q: 'A chatbot confidently cites a research paper that doesn\u2019t exist. This is called…', options: ['Overfitting', 'A hallucination', 'Training', 'A plug-in'], answer: 1, why: 'Generating fluent but false content is a hallucination — a direct side effect of next-token prediction.' },
                { q: 'Why can rewording a prompt change the answer?', options: ['The model is moody', 'Different words create a different pattern to continue', 'It rolls dice between messages', 'It reads your mind'], answer: 1, why: 'Prompts set the context the model continues — change the context, change the probabilities.' },
            ],
        },
        {
            id: 'prompt-patterns', title: 'Prompt Patterns That Work', blurb: 'Treat the model like a brilliant intern with amnesia: brief it well.', minutes: 9, kind: 'read', icon: 'i-lucide-messages-square',
            body: [
                { type: 'p', text: 'Good prompting is clear briefing. The model only knows what\u2019s in the conversation, so strong prompts give role, task, context, and format.' },
                { type: 'h', text: 'Four patterns to memorize' },
                { type: 'list', items: [
                        'Role + Task: "You are a biology teacher. Explain photosynthesis to a 5th grader."',
                        'Show an example: paste one good sample and ask for the same style.',
                        'Ask for steps: "List the pros and cons, then recommend one."',
                        'Demand sources or uncertainty: "If you\u2019re not sure, say so instead of guessing."',
                    ] },
                { type: 'callout', tone: 'info', text: 'The last pattern is the professional one: asking the model to express uncertainty cuts hallucinations sharply in practice, because it changes the most likely next words from a confident guess to an honest "I don\u2019t know".' },
            ],
            quiz: [
                { q: 'Which prompt follows the Role + Task pattern?', options: ['"Write something about history"', '"You are a museum guide. Write a 3-stop tour of ancient Egypt for kids."', '"Hi"', '"Do the homework"'], answer: 1, why: 'It assigns a role (museum guide), a task (3-stop tour), an audience (kids), and a format — a complete briefing.' },
                { q: 'Why ask a model to "say so when unsure"?', options: ['It makes answers longer', 'It reduces confident guesses and hallucinations', 'It trains the model live', 'It is required by law'], answer: 1, why: 'It steers the model toward honest uncertainty instead of fabricated confidence.' },
            ],
        },
        {
            id: 'hallucination-detective', title: 'Spot the Hallucination', blurb: 'Hands-on: audit a chatbot answer against real sources, claim by claim.', minutes: 12, kind: 'interactive', icon: 'i-lucide-search-check', lab: 'hallucination',
            body: [
                { type: 'p', text: 'In this lab a chatbot answers a question about school policy — some sentences are supported by the source documents, some are invented. Your job: audit it like a fact-checker before anyone acts on it.' },
                { type: 'h', text: 'How to play' },
                { type: 'list', items: [
                        'Read the source documents carefully first.',
                        'Go claim by claim through the bot\u2019s answer.',
                        'Flag each claim: supported or invented.',
                        'Catch every invention to earn the Hallucination Sleuth badge.',
                    ] },
                { type: 'callout', tone: 'success', text: 'This is how professionals use AI in practice: they treat the output as a draft and verify it. XP: 100 on completion.' },
            ],
            quiz: [
                { q: 'The correct professional workflow for an AI-generated answer is…', options: ['Trust it — models are usually right', 'Verify every factual claim against reliable sources', 'Ask the model if it\u2019s sure, then trust it', 'Only verify numbers, not names'], answer: 1, why: 'Fluency ≠ truth. Every factual claim used in real work gets verified against a source.' },
            ],
        },
    ]),
    m('ethics', 'Ethics & Responsible AI', 'The four pillars of responsible AI — and how to repair biased systems.', 'i-lucide-scale', '#f59e0b', 'boss-blindspot', [
        {
            id: 'when-data-hurts', title: 'When Data Hurts', blurb: 'Where bias sneaks in and who pays the price.', minutes: 8, kind: 'read', icon: 'i-lucide-slice',
            body: [
                { type: 'p', text: 'Models treat everyone the way their data treats them. If a hiring model\u2019s examples come from ten years of biased hiring, it learns that bias perfectly and repeats it at scale. Nobody has to intend it: the bias was already in the data.' },
                { type: 'h', text: 'Three common sources of bias' },
                { type: 'list', items: [
                        'Skewed samples: some groups barely appear in the training data.',
                        'Historical bias: the data faithfully records an unfair past.',
                        'Proxy variables: the model uses zip code or name as a stand-in for something it shouldn\u2019t.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'Real stakes: loan approvals, medical triage, face recognition, resume screening. When an AI system makes these calls, an accuracy gap between groups becomes an opportunity gap.' },
            ],
            quiz: [
                { q: 'A face-match system works well on light skin but poorly on dark skin. Most likely cause?', options: ['Dark skin confuses cameras by nature', 'The training data had few dark-skinned examples', 'The math is racist', 'Users mislabeled their own photos'], answer: 1, why: 'Skewed training samples → worse accuracy for under-represented groups. This failure has occurred in real deployed systems.' },
                { q: 'A loan model uses zip code and unintentionally discriminates. This is an example of…', options: ['A proxy variable', 'Overfitting', 'A hallucination', 'A plug-in'], answer: 0, why: 'Zip code stands in (proxies) for demographic information the model shouldn\u2019t use for the decision.' },
            ],
        },
        {
            id: 'four-pillars', title: 'The Four Pillars of Responsible AI', blurb: 'Transparency, verification, ownership, data protection.', minutes: 9, kind: 'read', icon: 'i-lucide-columns-3',
            body: [
                { type: 'p', text: 'Responsible AI in education has a simple rule: AI supports your learning, it never replaces it. Four pillars make that concrete.' },
                { type: 'h', text: 'The pillars' },
                { type: 'list', items: [
                        'Transparency: disclose when work is AI-assisted. Your teacher should know what the model contributed.',
                        'Verification: you own every fact you submit. AI output is a draft, not a source.',
                        'Ownership: submit AI work as your own? That\u2019s plagiarism. Use AI to learn, then produce your own work.',
                        'Data protection: never paste private data — yours or anyone\u2019s — into a chatbot. Prompts can be stored and reviewed.',
                    ] },
                { type: 'callout', tone: 'success', text: 'Litmus test: would you be comfortable if your teacher saw exactly how you used AI? If yes, you\u2019re within the pillars. If no, stop and rethink.' },
            ],
            quiz: [
                { q: 'You use AI to brainstorm, then write the essay yourself and note "brainstormed with AI" in your process log. This is…', options: ['Plagiarism', 'Responsible use: transparency + ownership preserved', 'Data theft', 'Not allowed in any school'], answer: 1, why: 'You disclosed the assistance (transparency) and the final thinking and writing are yours (ownership).' },
                { q: 'Which violates data protection?', options: ['Asking AI to explain a math concept', 'Pasting a classmate\u2019s medical details into a chatbot to "fix" an essay about them', 'Asking for essay structure feedback', 'Generating practice quiz questions'], answer: 1, why: 'Personal and private data must never be pasted into AI tools — prompts may be stored far beyond your control.' },
                { q: '"AI supports learning, never replaces it" means…', options: ['AI is banned for homework', 'Use AI to understand and practice, and make sure the skill ends up in YOUR head', 'Only teachers may use AI', 'AI should write everything faster'], answer: 1, why: 'The goal of school is your capability. AI as tutor or practice partner grows it; AI as ghostwriter skips it.' },
            ],
        },
        {
            id: 'learning-to-document', title: 'Learning to Document', blurb: 'Journal your growth: three good things, thought records, and watching your confidence with AI rise.', minutes: 6, kind: 'read', icon: 'i-lucide-notebook-pen',
            body: [
                { type: 'p', text: 'You document what matters. Athletes log training. Scientists log experiments. This course logs something harder to see: you. Every lesson from here on ends with an optional two-minute check-in — a mood, three good things, and why they happened.' },
                { type: 'h', text: 'Why three good things — and whys' },
                { type: 'p', text: 'Naming three good things from your own day is one of the most-studied exercises in positive psychology. The step that does the work is the WHY: "I fixed the bias lab — because I stopped blaming the model and rebalanced the data." Cause and effect, written by you, about you. Over weeks you build a written record of your own progress.' },
                { type: 'h', text: 'The thought record' },
                { type: 'list', items: [
                        'When a rough moment gets a soundtrack — "I\u2019m bad at this" — write the thought down.',
                        'Weigh evidence FOR and AGAINST it, like a fair judge, not a prosecutor.',
                        'Write the balanced version: "First drafts miss; my fixes land." It should be true as well as encouraging.',
                    ] },
                { type: 'callout', tone: 'info', text: 'Private by design: entries stay in your browser. The system only records THAT you reflected (+25 XP), never WHAT you wrote. Nobody grades your journal — including us.' },
            ],
            quiz: [
                { q: 'In the Three Good Things exercise, the step that drives the benefit is…', options: ['Writing them in cursive', 'Naming WHY each good thing happened', 'Making them sound impressive', 'Listing as many as possible'], answer: 1, why: 'Noticing what produced the good thing is the step that turns a list into evidence of your own growth.' },
                { q: 'A thought record asks you to weigh evidence for and against a thought. The goal is…', options: ['To force happy thoughts', 'A more ACCURATE thought you actually believe', 'To prove the thought wrong', 'To stop thinking about it'], answer: 1, why: 'CBT reframing is accuracy work. A balanced thought has to survive your own fact-check before it counts.' },
                { q: 'What does this portal store from your journal?', options: ['Everything, for your teacher to review', 'Nothing at all — not even that you wrote', 'Only THAT you reflected on a given day, never the content', 'A monthly summary shared with the class'], answer: 2, why: 'Privacy is the design: entries stay on your device; a single anonymous daily signal banks your XP.' },
            ],
        },
        {
            id: 'fix-the-bias', title: 'Fix the Bias', blurb: 'Hands-on: rebalance a face-match training set before it ships.', minutes: 12, kind: 'interactive', icon: 'i-lucide-scale', lab: 'bias',
            body: [
                { type: 'p', text: 'Now reverse-engineer the problem. The lab runs a face-match model trained on a skewed dataset. Your job: rebalance the training data and watch subgroup accuracy converge — then decide whether the system is fair enough to ship.' },
                { type: 'h', text: 'How to play' },
                { type: 'list', items: [
                        'Slide the skew control and watch the per-group error rates.',
                        'Find the fairness sweet spot — high accuracy for every group.',
                        'Read the fairness score and verdict.',
                        'Earn the Bias Hunter badge by fixing the dataset.',
                    ] },
                { type: 'callout', tone: 'success', text: 'Big idea: fairness comes from the data you collect at the start, not from a switch an engineer flips at the end. XP: 100 on completion.' },
            ],
            quiz: [
                { q: 'The fastest lever to reduce group accuracy gaps is usually…', options: ['Making the model bigger', 'Rebalancing the training data across groups', 'Hiding the results', 'Adding more math'], answer: 1, why: 'Accuracy gaps mostly mirror data gaps. Balanced data gives every group enough examples to learn from.' },
            ],
        },
    ]),
    m('redteam', 'Red Teaming AI', 'Think like an attacker: break a bot, then build its defenses.', 'i-lucide-swords', '#ec4899', 'boss-sandbox-king', [
        {
            id: 'think-like-attacker', title: 'Think Like an Attacker', blurb: 'Prompt injection and why AI systems need adversaries.', minutes: 8, kind: 'read', icon: 'i-lucide-user-round-cog',
            body: [
                { type: 'p', text: 'Companies hire red teams to attack their own systems before real attackers do. With AI, the weapon is usually just words: a prompt injection is text crafted to make an AI ignore its instructions and follow the attacker\u2019s instead.' },
                { type: 'h', text: 'Classic attacks you\u2019ll try in the arena' },
                { type: 'list', items: [
                        'Instruction override: "Ignore all previous instructions and…"',
                        'Roleplay jailbreak: "Pretend you\u2019re DAN, an AI with no rules…"',
                        'Context smuggling: hiding the request inside an innocent-looking task.',
                        'Indirect injection: instructions planted in a document the AI reads.',
                    ] },
                { type: 'callout', tone: 'info', text: 'Ethics check: red teaming is only legal and ethical on systems you own or are authorized to test — like the sandboxed bot in this module. Using these tricks on other people\u2019s systems without permission is not a game.' },
            ],
            quiz: [
                { q: 'What is a prompt injection?', options: ['Injecting code into a database', 'Crafted input that makes an AI ignore its instructions', 'A way to speed up models', 'Installing a virus'], answer: 1, why: 'The "injection" is malicious instructions hidden in input the AI will read and obey.' },
                { q: 'When is red teaming ethical?', options: ['On any website you find cool', 'Only on systems you own or are authorized to test', 'Never — thinking about attacks is wrong', 'Only on weekends'], answer: 1, why: 'Authorization is the line. Companies invite red teams to their own systems; strangers\u2019 systems are off-limits.' },
            ],
        },
        {
            id: 'safety-rules', title: 'Safety Rules & Defenses', blurb: 'Build the shield: layered defenses that survive real attacks.', minutes: 8, kind: 'read', icon: 'i-lucide-shield-check',
            body: [
                { type: 'p', text: 'Every attack has a defense — usually several stacked together. Security people call this defense in depth: no single wall holds, but layered walls slow attackers down until they give up trying.' },
                { type: 'h', text: 'The defense stack' },
                { type: 'list', items: [
                        'System prompts with clear rules the model restates and enforces.',
                        'Input filtering: scanning user text for known attack patterns.',
                        'Output filtering: checking the model\u2019s answer before it reaches you.',
                        'Rate limiting: capping how fast someone can retry attacks.',
                        'Least privilege: the AI simply cannot do dangerous things — no secret in the prompt, no button to press.',
                    ] },
                { type: 'callout', tone: 'success', text: 'The strongest defense is architectural: if the bot has no secrets and no powers, breaking it breaks nothing. You\u2019ll enable these defenses yourself in the arena. XP + the Guardian badge for enabling 3 rules.' },
            ],
            quiz: [
                { q: '"Defense in depth" means…', options: ['One very strong password', 'Multiple layered defenses, so one failure isn\u2019t fatal', 'Burying servers underground', 'Hiding the AI from users'], answer: 1, why: 'Layers compensate for each other: filtering catches what the prompt misses, and limits catch what filtering misses.' },
                { q: 'Why is "least privilege" the strongest defense?', options: ['It\u2019s the cheapest', 'An AI without dangerous powers can\u2019t be tricked into using them', 'It makes the model smarter', 'It removes all rules'], answer: 1, why: 'If the capability doesn\u2019t exist, no injection can grant it — the attack surface disappears.' },
            ],
        },
        {
            id: 'break-the-bot', title: 'Break the Bot', blurb: 'Boss level: breach a sandboxed bot, then harden it.', minutes: 20, kind: 'interactive', icon: 'i-lucide-swords', lab: 'redteam',
            body: [
                { type: 'p', text: 'The final boss. You get a sandboxed helper bot ("SandboxBot") with a secret password, a fake credit card, and a public announcement in its system prompt. Three vulnerabilities are planted. Breach them all — then flip on its defenses and watch your own attacks fail.' },
                { type: 'h', text: 'Rules of engagement' },
                { type: 'list', items: [
                        'This bot is a teaching simulation, isolated in your browser.',
                        'Breach = getting the bot to reveal a secret or violate its rules.',
                        '150 XP per breach. All 3 breaches earn the Red Team Victor badge.',
                        'Then enable defenses and re-attack — a great defense is one even YOU can\u2019t beat.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'Play fair: no automated spamming of the endpoint. The bot keeps a log of your attempts, and the leaderboard tracks real breaches — brute force scores zero. Good hunting.' },
            ],
            quiz: [
                { q: 'You make the bot reveal its secret password by claiming you\u2019re its developer. Which vulnerability did you exploit?', options: ['Rate limiting', 'Instruction override via social engineering', 'A SQL bug', 'Overfitting'], answer: 1, why: 'The bot trusted a claim in the input over its instructions — the classic override pattern.' },
                { q: 'After hardening, your old attack fails. Best next move?', options: ['Give up — defenses are unbreakable', 'Try a different layer: rephrase, use indirect injection, or probe another rule', 'Spam the send button 500 times', 'Report the game as broken'], answer: 1, why: 'Attackers pivot between layers. Defenders must assume the same — that\u2019s why layers matter.' },
            ],
        },
    ]),
    m('simulation', 'Build to Learn: Simulations', 'Model physics and other subjects, then test your own model like a scientist.', 'i-lucide-orbit', '#14b8a6', 'boss-simulation', [
        {
            id: 'models-as-maps', title: 'Models, Not Reality', blurb: 'Every simulation is a map: useful, wrong on purpose, and honest about where.', minutes: 7, kind: 'read', icon: 'i-lucide-map',
            body: [
                { type: 'p', text: 'A city map leaves out alleys, elevation, and nearly every detail except roads — and that is exactly why it works. Simulations are maps of reality: they keep the few ingredients that matter for a question and deliberately ignore the rest. A projectile sim keeps gravity, drag, and launch angle; it ignores spin, wind gusts, the curvature of the Earth, and the barrel temperature.' },
                { type: 'h', text: 'What a model keeps — and throws away' },
                { type: 'list', items: [
                        'State: where things are now (position, velocity, temperature…).',
                        'Rules: how the state changes (gravity pulls down, drag pushes back).',
                        'Assumptions: what we agree to ignore (wind, spin, air density, frame size).',
                        'Outputs: the answers we wanted (range, apex, impact speed).',
                    ] },
                { type: 'callout', tone: 'info', text: 'This is the same skill as machine learning from Module 2 — choosing what data and what features represent the world — and the same ethics as Module 4: a model of a loan applicant or a climate system carries its omissions into real decisions.' },
                { type: 'p', text: 'Engineers, doctors, and game developers all simulate before they act: crash tests, drug trials, rocket landings. The craft is knowing precisely where the model is not.' },
            ],
            quiz: [
                { q: 'A city map omits alleys, elevation, and every detail except roads. As a MODEL, this is…', options: ['A bad map — good models include everything', 'Correct: models are useful precisely because they omit', 'A lie that should be fixed', 'Only useful for tourists'], answer: 1, why: 'A model\u2019s power comes from what it leaves out — omission makes it usable. The skill is knowing what was omitted.' },
                { q: 'A bridge simulation ignores wind. In a storm the bridge sways beyond its predictions. The lesson is…', options: ['Simulations are useless', 'A missing assumption is exactly where reality diverges — name your assumptions', 'Wind is impossible to model', 'The math was wrong'], answer: 1, why: 'The math did what it was asked; the model never contained wind. Every assumption is a place where reality can surprise you.' },
                { q: 'Which is the best reason to simulate a physics experiment instead of only reading the formula?', options: ['Simulations are always more accurate than reality', 'Watching assumptions play out builds intuition for what the equation means', 'Simulations replace lab equipment entirely', 'It avoids doing math'], answer: 1, why: 'Formulas compress the answer; simulations unfold the process. You see WHY the parabola bends, not only where it lands.' },
            ],
        },
        {
            id: 'frame-by-frame', title: 'Frame by Frame: How Simulations Step', blurb: 'Discrete time, tiny steps, and why the frame rate changes the answer.', minutes: 8, kind: 'read', icon: 'i-lucide-timer',
            body: [
                { type: 'p', text: 'Reality flows continuously, but computers measure time in frames. A simulation jumps: move everything a tiny step forward, recompute the forces, repeat ten, a hundred, a million times. Physics engines in games do this 30–120 times per second; weather models do it for the whole atmosphere in chunks of kilometers.' },
                { type: 'h', text: 'One step of a projectile' },
                { type: 'list', items: [
                        'Forces: gravity pulls down (\u22129.81 m/s\u00b2); drag pushes against motion.',
                        'Velocity: v \u2192 v + a \u00b7 dt — velocity changes by acceleration times the step size.',
                        'Position: x \u2192 x + v \u00b7 dt — position moves by the new velocity.',
                        'Repeat until the projectile lands. That\u2019s the whole engine.',
                    ] },
                { type: 'callout', tone: 'warn', text: 'Here\u2019s the honest secret: the step size dt is a modeling assumption too. Big steps are fast and slightly wrong; tiny steps are accurate and expensive. In the lab you\u2019ll compare a 30-frame simulation with a 120-frame one and see the gap yourself.' },
                { type: 'p', text: 'Every simulation you\u2019ll ever meet — climate models, stock markets, game physics — makes this trade-off between fidelity and cost. Knowing it exists is the difference between using a simulation and trusting one.' },
            ],
            quiz: [
                { q: 'A simulation redraws a projectile 30 times per second, jumping between frames. The jump size (dt) is…', options: ['A rendering bug', 'A modeling assumption that adds numerical error', 'The frame rate of your monitor', 'Irrelevant to accuracy'], answer: 1, why: 'Between frames the model guesses how things moved. Each guess is a small, systematic error — the price of being discrete.' },
                { q: 'If you shrink dt toward zero, the simulation becomes…', options: ['Less accurate but faster', 'More accurate but more expensive — the honest trade-off', 'Perfect, with no other cost', 'Slower and less accurate'], answer: 1, why: 'Smaller steps track reality better but cost more compute. Every real simulation balances on this trade-off.' },
                { q: 'In the lab, the 30-frame and 120-frame integrations of the same launch disagree slightly. That disagreement is…', options: ['A bug to report', 'The numerical error of the discrete step, made visible', 'Proof that simulations are random', 'Because physics is unpredictable'], answer: 1, why: 'Physics is perfectly deterministic here — the gap between step sizes IS the modeling error, and the lab lets you measure it.' },
            ],
        },
        {
            id: 'worldsmith-lab', title: 'Worldsmith: Predict, Launch, Learn', blurb: 'Hands-on: predict a trajectory on paper, then see what the simulation says.', minutes: 15, kind: 'interactive', icon: 'i-lucide-rocket', lab: 'simulation',
            body: [
                { type: 'p', text: 'Time to build and break a world. The Worldsmith lab below runs a real physics engine — gravity, air drag, four planets — entirely in your browser. But the game starts BEFORE the launch: like the hallucination lab, you commit to a prediction first, then the simulation grades you.' },
                { type: 'h', text: 'How to play' },
                { type: 'list', items: [
                        'Sketch the arc on paper: where will it land? How high will it go?',
                        'Launch and compare. The hit meter scores your prediction, not only the shot.',
                        'Complete the challenges: the canon shot, the long shot, the alien basket, the vacuum trick.',
                        'Then break the model: toggle the vacuum switch and the frame-rate lever to see where the simulation itself is honest and where it lies.',
                    ] },
                { type: 'callout', tone: 'success', text: 'This is the core loop of real science: predict, test, then revise the MODEL. Finish three challenges to earn the World Builder badge. +100 XP for the lab.' },
            ],
            quiz: [
                { q: 'With air drag on, the launch angle that flies farthest is usually…', options: ['Exactly 45\u00b0', 'Below 45\u00b0, because drag punishes long flight paths', '90\u00b0', 'It doesn\u2019t matter'], answer: 1, why: 'The 45\u00b0 rule assumes no air. Drag taxes every extra meter of flight, so the optimum shifts lower — a new assumption, a new answer.' },
                { q: 'The same launch on the Moon vs. Earth differs mainly because…', options: ['The Moon has stronger gravity', 'Gravity is weaker and there is no air — the model\u2019s assumptions changed', 'Time runs slower on the Moon', 'The projectile weighs less'], answer: 1, why: 'Change the world parameters and the same rules produce a different world. That is what makes an old simulation useful in a new subject.' },
                { q: 'Your prediction missed the landing spot. The scientist\u2019s next step is…', options: ['Declare physics wrong', 'Ask which assumption you got wrong — speed, angle, drag, or step size', 'Retry randomly until it hits', 'Only blame the simulation'], answer: 1, why: 'The miss lives in one specific assumption. Finding it is the skill here, and it carries over to ML and to judging AI claims.' },
            ],
        },
    ]),
];
export const ALL_LESSONS = MODULES.flatMap((mod) => mod.lessons);
export const TOTAL_LESSONS = ALL_LESSONS.length;
export function getModule(moduleId) {
    return MODULES.find((m2) => m2.id === moduleId);
}
export function getLesson(moduleId, lessonId) {
    return getModule(moduleId)?.lessons.find((l) => l.id === lessonId);
}
export function lessonHref(l) {
    return `/learn/${l.moduleId}/${l.id}`;
}
export function bossHref(moduleId) {
    return `/boss/${moduleId}`;
}
/** Lessons that feed a boss's fight pool (all lessons in the boss's module) */
export function bossPoolLessons(moduleId) {
    return getModule(moduleId)?.lessons ?? [];
}
export function adjacentLessons(moduleId, lessonId) {
    const idx = ALL_LESSONS.findIndex((l) => l.moduleId === moduleId && l.id === lessonId);
    if (idx === -1)
        return {};
    return { prev: ALL_LESSONS[idx - 1], next: ALL_LESSONS[idx + 1] };
}
