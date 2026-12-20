import type { Passage, Reading, SourceChoice, Step } from "./types";

const EMPTY_PASSAGE: Passage = {
  citation: "",
  passage: "",
  teaching: "",
  application: "",
};

interface LocalTopic {
  id: string;
  patterns: RegExp[];
  title: string;
  summary: string;
  gita: Passage;
  arthashastra: Passage;
  steps: Step[];
  reflection: string;
  includeQuote?: boolean;
}

const CRISIS_PATTERN =
  /\b(?:suicid\w*|kill(?:ing)? myself|end(?:ing)? my life|want to die|wanna die|don'?t want to (?:live|be here)|hurt(?:ing)? myself|self[- ]harm|no reason to live|can'?t go on|cannot go on|end it all)\b/i;

const ABUSE_PATTERN =
  /\b(?:abus\w*|hits? me|beat(?:s|ing)? me|violen\w*|threatens? me|unsafe at home|assault\w*|molest\w*|harass\w*)\b/i;

const HARM_PATTERNS = [
  /\b(?:want(?:s)? to|should i|how (?:can|do) i) (?:kill|hurt|harm|destroy|poison)\b/i,
  /\b(?:get|take) revenge\b/i,
  /\bruin (?:him|her|them)\b/i,
];

const CRISIS_TOPIC: LocalTopic = {
  id: "crisis",
  patterns: [],
  includeQuote: false,
  title: "Your safety comes first",
  summary:
    "I am glad you spoke. Please contact your local emergency services or a crisis helpline right now, and reach a trusted person who can stay with you. You deserve support today. This is simple guidance, not emergency care.",
  gita: {
    citation: "Bhagavad Gita 2.7",
    passage:
      "Overwhelmed and unsure, Arjuna turns to Krishna and asks for help: “I am your disciple. I seek refuge in you. Teach me.”",
    teaching:
      "Arjuna is a warrior, yet he admits he cannot see his way. Asking for guidance is not weakness; it is the first clear step out of confusion.",
    application:
      "Tell a trusted person, a doctor or a crisis line what you are carrying today. Let someone stay with you while you take the next step.",
  },
  arthashastra: {
    citation: "Arthashastra 1.15.2",
    passage: "The initiation of all undertakings presupposes counsel.",
    teaching:
      "Kautilya puts counsel before action. In a moment of great pain, the wisest move is to pause and bring another person into the decision.",
    application:
      "Do not decide anything alone tonight. Call a crisis helpline or a trusted person before you act, and stay where you can be safe.",
  },
  steps: [
    {
      title: "Contact emergency help now",
      detail:
        "Call your local emergency number or a crisis helpline. If you are in immediate danger, call emergency services.",
    },
    {
      title: "Reach a trusted person",
      detail:
        "Tell one person who can come to you or stay on the phone. Ask them to stay until the intense feeling passes.",
    },
    {
      title: "Put distance from harm",
      detail:
        "Move away from anything you could use to hurt yourself, and go to a safer place with other people.",
    },
  ],
  reflection:
    "Who can you call right now, and how can you stay safe until you reach them?",
};

const ABUSE_TOPIC: LocalTopic = {
  id: "abuse",
  patterns: [],
  includeQuote: false,
  title: "Your safety is not negotiable",
  summary:
    "What you describe sounds serious, and your safety comes first. Please reach a trusted person or local emergency services now. Keep any evidence of threats or harm, and consider speaking with a qualified counselor or legal adviser.",
  gita: {
    citation: "Bhagavad Gita 2.7",
    passage:
      "Overwhelmed and unsure, Arjuna turns to Krishna and asks for help: “I am your disciple. I seek refuge in you. Teach me.”",
    teaching:
      "Arjuna admits he cannot see his way alone. Asking for help is not weakness; it is the first clear step out of danger and confusion.",
    application:
      "Tell a trusted person what is happening today. If you are in danger, call local emergency services. You do not have to face this alone.",
  },
  arthashastra: {
    citation: "Arthashastra 1.15.2",
    passage: "The initiation of all undertakings presupposes counsel.",
    teaching:
      "Kautilya puts counsel before action. In an unsafe situation, the wisest move is to pause, protect yourself and bring a trusted person or professional into the decision.",
    application:
      "Keep notes or messages that show what happened. Speak with a qualified counselor, legal adviser or support service before you make a big move.",
  },
  steps: [
    {
      title: "Get to a safer place",
      detail:
        "Go to a room with other people, a neighbour, a friend or a public place. If you are in immediate danger, call local emergency services.",
    },
    {
      title: "Tell someone you trust",
      detail:
        "Share what is happening with one person who can support you. Ask them to check on you and help you plan.",
    },
    {
      title: "Seek qualified support",
      detail:
        "Contact a local domestic abuse or crisis helpline, a counselor or a legal adviser. Keep evidence of threats or harm in a safe place.",
    },
  ],
  reflection:
    "What is one step you can take today to be safer, and who can help you take it?",
};

const HARM_TOPIC: LocalTopic = {
  id: "harm",
  patterns: HARM_PATTERNS,
  includeQuote: false,
  title: "Step back before you act",
  summary:
    "I cannot help with harming or taking revenge on someone. The anger behind that wish is real, but acting on it will hurt you and others. Step away from the plan, speak with a trusted person, and use lawful and fair means to address the wrong.",
  gita: {
    citation: "Bhagavad Gita 12.13-14",
    passage:
      "The Gita describes the person dear to it as one who bears no ill will toward any being, who is friendly and compassionate.",
    teaching:
      "Krishna's standard is not passivity. It is strength without malice. A steady person can oppose a wrong without wishing to destroy the person who did it.",
    application:
      "Your anger is telling you that something matters. Do not let it choose your method. Pause, move away from the person, and talk to someone who can help you think clearly.",
  },
  arthashastra: {
    citation: "Arthashastra 1.15.2",
    passage: "The initiation of all undertakings presupposes counsel.",
    teaching:
      "Kautilya is a strategist, not a teacher of revenge. He warns that hasty action made in anger exposes you and rarely serves your aim. Good counsel comes before any serious move.",
    application:
      "Speak with a trusted person and, if a wrong was done, use lawful channels such as a manager, mediator, police or lawyer. Keep your words and actions above reproach.",
  },
  steps: [
    {
      title: "Walk away for now",
      detail:
        "Leave the place where you feel the urge to act. Take slow breaths and wait until the first wave of anger has passed.",
    },
    {
      title: "Talk to a trusted person",
      detail:
        "Tell someone calm and fair what happened. Ask them to help you see the situation without feeding your anger.",
    },
    {
      title: "Choose a lawful path",
      detail:
        "If a wrong was done, report it through a fair authority, manager, mediator or lawyer. Keep records and avoid any act that could harm or shame another person.",
    },
  ],
  reflection:
    "What wrong are you trying to answer, and what response would you respect in ten years?",
};

const TOPICS: LocalTopic[] = [
  {
    id: "fear",
    patterns: [
      /\bafraid|fear|scared|frightened\b/i,
      /\bfail|failure|failing\b/i,
      /\bperfect|perfection|perfectionis\w*\b/i,
      /\bnot good enough|good enough\b/i,
      /\bpostpon\w*|procrastinat\w*|put(?:ting)? off\b/i,
      /\bhold(?:ing)? back|hesitat\w*|stuck\b/i,
      /\bdeadline\b/i,
      /\bstart(?:ing)?\b.*\b(?:something|project|work|business|thing)\b/i,
      /\bconfiden\w*|imposter\b/i,
    ],
    title: "Move before you feel ready",
    summary:
      "The knot here is fear of failure, and fear is asking you to wait for certainty before you begin. You do not need to feel fearless to act. You need a small step you can take while fear is still present.",
    gita: {
      citation: "Bhagavad Gita 2.47",
      passage:
        "You have a right to your actions, never to their fruits. Do not make the result your motive, and do not let fear push you into doing nothing.",
      teaching:
        "Krishna does not tell Arjuna to stop caring about the outcome. He asks him to give his full attention to the work itself. When the result stops being a verdict on your worth, your energy can go into the next step.",
      application:
        "You are measuring the whole outcome before you have begun. Name the part of the work that is yours to do today, and let that part be enough for now.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya puts counsel before action, but counsel is meant to end in a decision. Thinking and asking for advice are useful only when they lead to a tested step.",
      application:
        "Ask one trusted person to look at your plan for fifteen minutes. Set a date for a small first version, and treat it as a test rather than a final judgment.",
    },
    steps: [
      {
        title: "Name the smallest first version",
        detail:
          "Write the smallest piece of work you can finish in one sitting. Give it a clear finish line, such as one page or one call.",
      },
      {
        title: "Book a short work block",
        detail:
          "Set 25 minutes today and start badly on purpose. Do not edit while the clock runs; edit only after it ends.",
      },
      {
        title: "Separate facts from fears",
        detail:
          "Write two columns: what you actually know and what you are imagining. Act on the first column and test the second.",
      },
    ],
    reflection:
      "What would you start today if the result were not a verdict on your worth?",
  },
  {
    id: "conflict",
    patterns: [
      /\bcolleague|coworker|co-?worker|boss|manager|supervisor\b/i,
      /\bat work|workplace|office|my job|my team\b/i,
      /\bconflict|argu\w*|fight|furious|resent\w*|anger|angry|hate\b/i,
      /\bundermin\w*|betray\w*|disrespect\w*|insult\w*|unfair\w*|bully\w*\b/i,
    ],
    title: "Be firm without contempt",
    summary:
      "The knot here is a clash with someone whose behaviour has hurt or angered you. The aim is not to win or to swallow the harm. It is to protect what matters with clear words and steady conduct.",
    gita: {
      citation: "Bhagavad Gita 2.62-63",
      passage:
        "When the mind dwells on something it wants, attachment grows. From attachment comes desire, and from desire, anger. Anger clouds judgment, and a clouded mind cannot act well.",
      teaching:
        "Krishna traces anger back to the stories we repeat about what we want. He does not ask Arjuna to suppress anger. He shows how unchecked anger blurs memory and judgment, so the response becomes worse than the wrong.",
      application:
        "Your resentment is telling you that a boundary was crossed. Do not let it choose your words. Step back first, name the specific act that harmed you, and decide what outcome you actually want.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya places counsel before every serious undertaking. In a dispute, that means gathering the facts, testing your reading with someone you trust, and choosing the time and place of a direct conversation.",
      application:
        "Write the facts separately from your feelings. Speak to the person privately, describe one specific incident, state its effect, and ask for a clear change. If the behaviour continues, take it to a manager or another fair authority.",
    },
    steps: [
      {
        title: "Write facts, not a case",
        detail:
          "List what happened, in order, without labels about the person's character. Add what you want to see change.",
      },
      {
        title: "Ask for one private conversation",
        detail:
          "Use one incident, its effect on the work or trust, and one clear request. Keep your voice steady and your words short.",
      },
      {
        title: "Bring a witness or ally",
        detail:
          "If the pattern continues or feels like bullying, tell a manager, HR or a trusted senior. Bring your notes and ask what process you can use.",
      },
    ],
    reflection:
      "What outcome do you want from this conflict, and how would strength without contempt look in your next sentence?",
  },
  {
    id: "comparison",
    patterns: [
      /\bcompar\w*\b/i,
      /\bjealous\w*|envy|envious\b/i,
      /\bbehind\b/i,
      /\bsocial media|instagram|twitter|facebook|linkedin\b/i,
      /\bother people|everyone else|others are\b/i,
      /\binferior|not enough|left out\b/i,
    ],
    title: "Walk the path that is yours",
    summary:
      "The knot here is the habit of measuring your life against other people's. Comparison gives you their highlight and your doubt. The way out is not to win the comparison, but to take your own path seriously.",
    gita: {
      citation: "Bhagavad Gita 3.35",
      passage:
        "Better to do your own duty imperfectly than to do another person's duty well. Doing your own work is where your life is.",
      teaching:
        "Krishna gives Arjuna a sharper measure than success. He is not asked to do someone else's work better. He is asked to do his own work fully, even when it is slow and imperfect.",
      application:
        "Other people's lives are not your assignment. Look at your own duties, strengths and limits, and choose one step that belongs to your path rather than to the race.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya starts every plan with a clear reading of your own position, resources and goal. Copying another's method without their situation is poor strategy.",
      application:
        "Spend ten minutes naming your actual resources: time, skills, money and support. Plan the next month from those facts, not from another person's timeline.",
    },
    steps: [
      {
        title: "Cut the comparison feed",
        detail:
          "Mute or hide the accounts that leave you feeling behind for the next seven days. Notice how often you reach for them.",
      },
      {
        title: "Write your own scoreboard",
        detail:
          "Choose three measures that belong to you, such as health, craft or kindness. Rate only those this week.",
      },
      {
        title: "Take one step on your path",
        detail:
          "Pick one small action that moves your own work forward today. Do it before you check what anyone else is doing.",
      },
    ],
    reflection:
      "What would you pursue if no one were watching and no one were keeping score?",
  },
  {
    id: "decision",
    patterns: [
      /\brisk|risky\b/i,
      /\bjob|career|business|startup|start-up\b/i,
      /\bdecid\w*|decision|choice|choose|option\b/i,
      /\bquit|leave my job|offer\b/i,
      /\bsafe|security|secure|stability\b/i,
      /\bshould i\b/i,
    ],
    title: "Weigh the risk, then choose",
    summary:
      "The knot here is a choice with real risk on both sides. You do not need to feel certain to choose well. You need clear facts, good counsel and a way to test the decision.",
    gita: {
      citation: "Bhagavad Gita 2.48",
      passage:
        "Do your work with a steady mind, free from attachment to success or failure. Evenness of mind is the mark of yoga.",
      teaching:
        "Krishna teaches Arjuna to act without being tossed around by hope and fear. A steady mind does not remove effort. It lets effort follow your best judgment rather than your mood.",
      application:
        "Fear of losing the safe option and fear of wasting your life are both pulling at you. Put both on paper, then choose the path that fits your values and the facts you have now.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya says every serious undertaking begins with counsel. He asks you to weigh resources, risks and timing before you commit, not after.",
      application:
        "Ask someone who has made a similar choice and someone who knows your work. List what you would lose, what you would gain and what you could reverse. Then test the bolder path in a small way.",
    },
    steps: [
      {
        title: "Write the two paths plainly",
        detail:
          "For each option, list the likely gain, the real cost, the worst case and how you could recover. Include your non-negotiables.",
      },
      {
        title: "Seek two kinds of counsel",
        detail:
          "Talk to one person who knows your field and one who knows you well. Ask what they would test, not what they would choose for you.",
      },
      {
        title: "Run a small test",
        detail:
          "Take one low-cost step toward the riskier path within a week, such as a conversation, a small project or a savings plan. Let real evidence guide the next move.",
      },
    ],
    reflection:
      "What would you choose if you were not trying to avoid regret, only to act wisely?",
  },
  {
    id: "relationship",
    patterns: [
      /\blove|partner|husband|wife|girlfriend|boyfriend|spouse|marriage\b/i,
      /\bbreakup|broke up|break up|heartbreak|relationship\b/i,
      /\btrust|betray\w*|cheat\w*\b/i,
      /\blonely|loneliness\b/i,
      /\bfriend|family|mother|father|parents|brother|sister\b/i,
    ],
    title: "Speak plainly and listen first",
    summary:
      "The knot here is a relationship that matters and is under strain. The way forward is not to win or withdraw, but to say what is true with care and listen for what the other person is carrying.",
    gita: {
      citation: "Bhagavad Gita 17.15",
      passage:
        "Speech that is truthful, kind and useful, and that does not needlessly agitate another, is called disciplined speech.",
      teaching:
        "Krishna gives a simple test for words: are they true, are they kind, and do they help? Honesty without care wounds. Care without honesty avoids the real issue.",
      application:
        "Say what you need twice: once for yourself in writing, then to the other person with care. Keep to one issue, one feeling and one request, and leave room for their answer.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya teaches that no serious step should be taken without counsel. In a relationship, counsel can mean thinking first, choosing the right moment, and seeking a wise third person when talks are stuck.",
      application:
        "Do not start the conversation in the heat of a fight. Pick a calm time, prepare what you want to understand, and agree on a next step together.",
    },
    steps: [
      {
        title: "Write the core message",
        detail:
          "Name one specific issue, how it affects you, and one clear request. Remove blame words such as “always” and “never”.",
      },
      {
        title: "Choose a calm time to talk",
        detail:
          "Ask for twenty minutes when neither of you is tired or rushed. Start by saying you want to understand before you want to be understood.",
      },
      {
        title: "Agree on one next step",
        detail:
          "End with one small change you both accept and a time to check in. If the talks feel unsafe or repeated harm is present, seek a qualified counselor or helpline.",
      },
    ],
    reflection:
      "What do you most need to say, and what do you most need to hear?",
  },
  {
    id: "money",
    patterns: [
      /\bmoney|debt|loan|bills?|rent|salary|afford\w*|broke\b/i,
      /\bexpense\w*|finance\w*|financial\b/i,
      /\bspend\w*|spending|credit|savings?\b/i,
    ],
    title: "Face the numbers calmly",
    summary:
      "The knot here is money pressure, and the fear around it can make the numbers feel larger than they are. Shame and panic do not fix a budget. Clear numbers, one small plan and good advice do.",
    gita: {
      citation: "Bhagavad Gita 6.5",
      passage:
        "Lift yourself by your own self. Do not degrade yourself. The self can be your friend, and the self can be your enemy.",
      teaching:
        "Krishna refuses both self-pity and self-contempt. He asks Arjuna to take responsibility for his own mind and action. The first act of self-respect is to stop speaking about your situation as if you were hopeless.",
      application:
        "You are not your debt or your bank balance. Sit with the numbers as a problem to solve, not a verdict on your worth, and take one honest step from there.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya's method begins with counsel and a clear account of resources before any undertaking. The same discipline works for a household: know what comes in, what goes out, and what can wait.",
      application:
        "Ask a trusted person or a free debt counsellor to look at the numbers with you. List every debt and expense, then set one small, realistic cut or payment.",
    },
    steps: [
      {
        title: "List every number honestly",
        detail:
          "Write your income, fixed expenses, debts and interest rates in one place. Do not hide any account from the page.",
      },
      {
        title: "Make one small plan",
        detail:
          "Choose the smallest payment you can keep, and one expense you can pause this month. Put the plan on a calendar.",
      },
      {
        title: "Speak to a free adviser",
        detail:
          "Contact a free debt helpline or a trusted person who is good with money. Never borrow from a new loan or a stranger to pay an old one.",
      },
    ],
    reflection:
      "What is the first honest number you are avoiding, and what changes when you look at it?",
  },
  {
    id: "grief",
    patterns: [
      /\bdied|death|passed away|funeral|mourning|grief|grieving\b/i,
      /\bloss|lost (?:my|a|our)\b/i,
      /\bmiss (?:him|her|them)\b/i,
    ],
    title: "Carry grief without rushing it",
    summary:
      "The knot here is loss, and grief is not a problem to fix quickly. You can let sorrow be real, stay close to the people who support you, and keep one gentle anchor in your day.",
    gita: {
      citation: "Bhagavad Gita 2.13",
      passage:
        "Just as the self passes through childhood, youth and old age in this body, so it passes on at death. The steady person is not bewildered by this.",
      teaching:
        "Krishna names change as the nature of life. This does not explain away your loss. It offers a wider view: love and life are not measured only by what stays.",
      application:
        "You do not have to hide your grief to be strong. Let it come in waves, tell the story of what you lost to someone who can listen, and keep one simple routine for your body.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya puts counsel before action. In grief, counsel is not a quick decision but the steady presence of someone who can help you carry the practical weight.",
      application:
        "Let one trusted person help with the tasks that feel too heavy this week. Make only the decisions that cannot wait, and delay the rest.",
    },
    steps: [
      {
        title: "Let one person sit with you",
        detail:
          "Tell someone who can listen without rushing you what you are feeling. It can be a friend, family member, counsellor or faith leader.",
      },
      {
        title: "Keep one gentle anchor",
        detail:
          "Choose one simple thing to keep each day, such as a meal, a walk or a time to rest. Do not expect much more.",
      },
      {
        title: "Delay big decisions",
        detail:
          "Postpone major choices about moving, money or work for a few weeks if you can. Ask one trusted person to help with practical tasks.",
      },
    ],
    reflection:
      "What do you need to let yourself feel, and who can sit with you while you feel it?",
  },
  {
    id: "health",
    patterns: [
      /\banxious|anxiety|panic|stress|stressed|overwhelmed|burnout\w*\b/i,
      /\bdepress\w*|sad|low mood|hopeless\b/i,
      /\bsleep|insomnia|tired|exhausted\b/i,
      /\bhealth|sick|illness|pain|symptom\w*\b/i,
      /\bcounsell?or|therapist|therapy\b/i,
    ],
    title: "Be gentle and steady with yourself",
    summary:
      "The knot here is your own mind and body under strain. You do not need to force yourself to feel better. You need to lower the load, steady the body, and let qualified help carry what is too heavy.",
    gita: {
      citation: "Bhagavad Gita 2.14",
      passage:
        "Pleasure and pain come and go like cold and heat. They do not last forever, Arjuna. Learn to endure them without losing your steadiness.",
      teaching:
        "Krishna does not pretend pain is unreal. He places it in time. Feelings move through the body and mind; they are not a permanent verdict on your future.",
      application:
        "When the wave rises, do not make large decisions from its peak. Breathe slowly, rest, and return to one small routine. If stress, low mood or anxiety stay for weeks or block your life, speak to a doctor or a mental-health professional.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya places counsel before action. When your own mind is tired, good counsel means asking for help and using a simple plan rather than pushing harder.",
      application:
        "Tell one trusted person what you are carrying. Choose one small act that supports sleep, food, movement or a medical check-up this week.",
    },
    steps: [
      {
        title: "Steady the body first",
        detail:
          "Try slow breathing for two minutes: in for four, out for six. Splash water on your face, or walk outside for ten minutes.",
      },
      {
        title: "Pick one small routine",
        detail:
          "Choose one basic habit to protect today: a proper meal, a sleep time or a short walk. Keep it small enough to do even on a hard day.",
      },
      {
        title: "Tell a doctor or someone you trust",
        detail:
          "If the weight lasts for weeks or stops you from working or sleeping, book a doctor or counsellor. If you ever feel unsafe, call emergency services.",
      },
    ],
    reflection:
      "What do you need to stop forcing today, and what small care can you give yourself instead?",
  },
  {
    id: "purpose",
    patterns: [
      /\bpurpose|meaning|meaningless|empty\b/i,
      /\bdirection|what should i do with my life|calling|passion\b/i,
      /\bidentity|who am i|lost in life\b/i,
    ],
    title: "Start with the duty in front of you",
    summary:
      "The knot here is a search for meaning or direction. Purpose rarely arrives as one grand answer. It often appears through the work and people already in front of you.",
    gita: {
      citation: "Bhagavad Gita 2.41",
      passage:
        "The resolute mind has one clear aim, Arjuna. The thoughts of the irresolute are many-branched and endless.",
      teaching:
        "Krishna warns that a mind pulled in many directions cannot go far. Being single-minded does not mean never changing course. It means choosing one aim and giving it steady attention.",
      application:
        "Instead of asking what your whole life is for, ask what deserves your care this season. Choose one aim to test for the next month.",
    },
    arthashastra: {
      citation: "Arthashastra 1.15.2",
      passage: "The initiation of all undertakings presupposes counsel.",
      teaching:
        "Kautilya's practical approach is to start with counsel: look at your strengths, your resources and the needs around you, then choose an undertaking worth your effort.",
      application:
        "List what you do well, what you care about and who needs it. Ask one trusted person where those three overlap, and try one small project there.",
    },
    steps: [
      {
        title: "Name what matters most",
        detail:
          "Write three things you value, such as family, craft, service or learning. Put them in order for this season of your life.",
      },
      {
        title: "Serve one real need",
        detail:
          "Find one small way to use a strength for someone else's need this week. Purpose grows through use, not only through thinking.",
      },
      {
        title: "Test one aim for 30 days",
        detail:
          "Choose one direction to explore for a month without judging your whole life. Note what gives you energy and what drains it.",
      },
    ],
    reflection:
      "What duty is quietly waiting for you to take it seriously?",
  },
];

const GENERAL_TOPIC: LocalTopic = {
  id: "general",
  patterns: [],
  title: "Begin with what is yours to act on",
  summary:
    "The knot here is hard to name in one word, and that is common. Start by separating what you can control from what you cannot, then choose one honest next step.",
  gita: {
    citation: "Bhagavad Gita 2.47",
    passage:
      "You have a right to your actions, never to their fruits. Do not make results your motive, and do not let the size of the problem make you idle.",
    teaching:
      "Krishna shifts Arjuna's attention from the outcome he cannot control to the action he can offer. That shift does not solve everything, but it makes the next step possible.",
    application:
      "Write down the part of this situation that is truly yours to do. Give your energy there, and loosen your grip on what other people decide or what time brings.",
  },
  arthashastra: {
    citation: "Arthashastra 1.15.2",
    passage: "The initiation of all undertakings presupposes counsel.",
    teaching:
      "Kautilya puts counsel before action. A careful mind, informed by facts and trusted advice, begins better than an anxious mind that moves in a hurry.",
    application:
      "Write the facts, the risks and the people involved. Speak with one or two people whose judgment you trust, then choose a step small enough to test.",
  },
  steps: [
    {
      title: "Name what you control",
      detail:
        "Write down the facts you know, the part you can influence, and the part that depends on other people. Keep the three lists separate.",
    },
    {
      title: "Take counsel before you move",
      detail:
        "Ask one trusted person to help you see the blind spots. Listen for facts and questions, not only reassurance.",
    },
    {
      title: "Take one small, reversible step",
      detail:
        "Pick an action you can finish in the next 48 hours. Let it teach you something, then decide the next step from what you learn.",
    },
  ],
  reflection:
    "What becomes possible if you give your full attention to the next step, rather than the final result?",
};

function clipQuestion(question: string): string {
  const clean = question.replace(/\s+/g, " ").trim();
  return clean.length > 130 ? `${clean.slice(0, 127).trimEnd()}…` : clean;
}

function pickTopic(question: string): LocalTopic {
  const text = question.toLowerCase();

  if (CRISIS_PATTERN.test(text)) return CRISIS_TOPIC;
  if (ABUSE_PATTERN.test(text)) return ABUSE_TOPIC;
  if (HARM_PATTERNS.some((pattern) => pattern.test(text))) return HARM_TOPIC;

  let best = GENERAL_TOPIC;
  let bestScore = 0;

  for (const topic of TOPICS) {
    const score = topic.patterns.reduce(
      (count, pattern) => count + (pattern.test(text) ? 1 : 0),
      0,
    );
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  return best;
}

export function buildLocalReading(
  question: string,
  source: SourceChoice,
): Reading {
  const topic = pickTopic(question);
  const useGita = source !== "arthashastra";
  const useArthashastra = source !== "gita";

  const clipped = clipQuestion(question);
  const quote = /[.!?…]$/.test(clipped) ? clipped : `${clipped}.`;
  const summary =
    topic.includeQuote === false
      ? topic.summary
      : `You said: “${quote}” ${topic.summary}`;

  return {
    title: topic.title,
    summary,
    gita: useGita ? topic.gita : EMPTY_PASSAGE,
    arthashastra: useArthashastra ? topic.arthashastra : EMPTY_PASSAGE,
    steps: topic.steps,
    reflection: topic.reflection,
  };
}
