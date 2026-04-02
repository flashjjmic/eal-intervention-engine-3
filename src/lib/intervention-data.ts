export interface GrammarTransfer {
  title: string;
  incorrect: string;
  correct: string;
  explanation: string;
}

export interface PronunciationNote {
  sound: string;
  example: string;
  tip: string;
}

export interface StudentActivity {
  title: string;
  duration: string;
  instructions: string;
  steps: string[];
  worksheet?: string[];
}

export interface InterventionData {
  title: string;
  subtitle: string;
  estimatedDuration: string;
  groupSize: string;
  overview: string;
  bandContext: string;
  learningObjectives: string[];

  homeLanguageInsights: {
    language: string;
    summary: string;
    grammarTransfers: GrammarTransfer[];
    pronunciationNotes: PronunciationNote[];
    culturalNotes: string[];
    classroomStrategies: string[];
  };

  teacherInstructions: {
    preparation: string[];
    materialsNeeded: string[];
    sessionStructure: { phase: string; duration: string; description: string }[];
  };

  vocabulary: { word: string; definition: string; example: string; polishTranslation?: string }[];
  sentenceScaffolds: string[];

  studentActivities: StudentActivity[];

  differentiation: {
    support: string[];
    stretch: string[];
  };

  teacherTips: string[];
  assessmentGuidance: string[];
}

interface LanguageProfile {
  grammarTransfers: GrammarTransfer[];
  pronunciationNotes: PronunciationNote[];
  culturalNotes: string[];
  classroomStrategies: string[];
  falseFriends?: string[];
  cognateAdvantages?: string[];
}

const LANGUAGE_PROFILES: Record<string, LanguageProfile> = {
  Polish: {
    grammarTransfers: [
      {
        title: "Missing articles (a/an/the)",
        incorrect: "\"I saw dog in park\" or \"She is teacher\"",
        correct: "\"I saw a dog in the park\" or \"She is a teacher\"",
        explanation: "Polish has no articles whatsoever. This is the most persistent and long-lasting error for Polish EAL learners. Teach articles as a system — a/an for introducing new information, 'the' for shared knowledge — with repeated, contextualised practice. Don't over-correct; instead, build in regular, low-stakes article exercises.",
      },
      {
        title: "Tense confusion — present perfect",
        incorrect: "\"I live here since 2020\" or \"I already did it\"",
        correct: "\"I have lived here since 2020\" or \"I have already done it\"",
        explanation: "Polish has no equivalent of the present perfect tense. Polish uses a perfective/imperfective aspect system that works very differently from English tenses. Use timeline diagrams to visually show the connection between past and present that the present perfect conveys.",
      },
      {
        title: "Past tense irregular forms",
        incorrect: "\"I goed to school\" or \"She writed a letter\"",
        correct: "\"I went to school\" or \"She wrote a letter\"",
        explanation: "Polish verbs are highly regular once you know the pattern. English irregular past tenses have no pattern to memorise — they must be learned individually. Provide an irregular verb reference sheet and practise the most common 30 irregulars frequently.",
      },
      {
        title: "Word order transfer",
        incorrect: "\"Yesterday to school I went\"",
        correct: "\"Yesterday I went to school\"",
        explanation: "Polish uses case endings to mark grammatical roles, so word order is very flexible. English relies on strict Subject-Verb-Object order for meaning. Emphasise that changing word order in English changes meaning or creates errors.",
      },
      {
        title: "Question formation",
        incorrect: "\"You are going where?\" or \"She likes what?\"",
        correct: "\"Where are you going?\" or \"What does she like?\"",
        explanation: "Polish can form questions simply by changing intonation, without moving any words. English requires inversion and do-support. Teach question word order with formulaic patterns and lots of drilling.",
      },
      {
        title: "Preposition confusion",
        incorrect: "\"I am interested of science\" or \"I depend from my parents\"",
        correct: "\"I am interested in science\" or \"I depend on my parents\"",
        explanation: "Polish cases handle many relationships that English expresses with prepositions. There is rarely a 1:1 mapping. Teach verb + preposition collocations as fixed chunks rather than trying to translate.",
      },
    ],
    pronunciationNotes: [
      {
        sound: "\"th\" (/θ/ and /ð/)",
        example: "\"think\" → \"tink\" or \"fink\"; \"the\" → \"de\" or \"ze\"",
        tip: "Polish has no dental fricatives. Model tongue-between-teeth placement. This is common across all European language speakers and improves with practice.",
      },
      {
        sound: "Vowel distinctions",
        example: "Polish has only 6 vowel sounds vs English 12+. \"Cat\" and \"cut\" may sound identical.",
        tip: "Use mouth-shape diagrams and minimal pairs. Focus on the vowel distinctions that cause meaning confusion first.",
      },
      {
        sound: "Final consonant devoicing",
        example: "\"dog\" → \"dok\", \"bed\" → \"bet\"",
        tip: "Polish devoices all final consonants. Use hand-on-throat technique to feel the vibration difference between voiced and unvoiced consonants.",
      },
      {
        sound: "Word stress",
        example: "Polish nearly always stresses the second-to-last syllable; English stress is unpredictable",
        tip: "Mark stress on all new vocabulary. Mispronounced stress can cause more comprehension problems than individual sounds.",
      },
    ],
    culturalNotes: [
      "Poland has a strong tradition of formal respect for teachers — Polish students may be very polite but reluctant to volunteer answers or contribute informally. Structured pair work and talk partners help.",
      "Polish children typically start formal schooling later (age 7). Some younger arrivals may have had less formal education than UK peers of the same age.",
      "Family structures tend to be close-knit; grandparents often play a major role. Parents may have strong expectations about homework and academic performance.",
      "Catholic holidays and traditions are important to many Polish families — be aware of feast days, name days (imieniny), and Lent observances.",
      "Football is hugely popular and can be an excellent conversation starter and motivational topic for writing and speaking activities.",
    ],
    classroomStrategies: [
      "Polish learners often have strong literacy skills in their home language — they can read and write confidently in Polish. Leverage this: they understand what sentences, paragraphs, and text structure are. The gap is linguistic, not conceptual.",
      "Use the learner's cognate knowledge: Polish uses Latin script and shares many academic words with English through Latin/French roots (e.g. edukacja, informacja, organizacja).",
      "Articles (a/an/the) will be a long-term challenge — potentially years. Build in regular, low-stakes practice rather than over-correcting in every piece of writing.",
      "Pair with a Polish-speaking peer if available — they can explain concepts in the home language, which accelerates comprehension without slowing down the whole class.",
      "Polish learners may appear quiet due to cultural classroom norms. This doesn't mean they aren't engaged — create structured speaking opportunities rather than relying on hands-up.",
      "Allow bilingual note-taking: letting students annotate in Polish alongside English significantly improves retention.",
    ],
    falseFriends: [
      "\"actual\" (Polish \"aktualny\" = current, not \"actual\")",
      "\"eventually\" (Polish \"ewentualnie\" = possibly, not \"eventually\")",
      "\"fabric\" (Polish \"fabryka\" = factory, not fabric)",
      "\"sympathetic\" (Polish \"sympatyczny\" = likeable/nice, not sympathetic)",
    ],
    cognateAdvantages: [
      "edukacja → education",
      "informacja → information",
      "organizacja → organisation",
      "komputer → computer",
      "muzyka → music",
      "telefon → telephone",
    ],
  },
};

function getGenericProfile(language: string): LanguageProfile {
  return {
    grammarTransfers: [
      {
        title: "Article usage",
        incorrect: "May omit or misuse a/an/the",
        correct: "Correct article usage depends on context",
        explanation: `Check whether ${language} has articles. If the home language lacks articles, this will be a persistent challenge requiring systematic teaching.`,
      },
      {
        title: "Word order differences",
        incorrect: "May transfer home language word order to English",
        correct: "English uses Subject-Verb-Object (SVO) word order",
        explanation: `Compare ${language} word order with English SVO. Use sentence-building activities with colour-coded parts of speech.`,
      },
      {
        title: "Verb tense system",
        incorrect: "May simplify or avoid complex English tenses",
        correct: "English has 12 tense forms across past, present, and future",
        explanation: `Identify which English tenses have no ${language} equivalent and teach these explicitly with timeline diagrams.`,
      },
    ],
    pronunciationNotes: [
      { sound: "English-specific sounds", example: `Some English phonemes may not exist in ${language}`, tip: "Identify which sounds are difficult and practise with minimal pairs." },
      { sound: "Vowel distinctions", example: `${language} may have fewer vowel sounds than English`, tip: "Use mouth-shape diagrams and FlashAcademy phonics lessons to build awareness." },
    ],
    culturalNotes: [
      `Research the cultural background of ${language}-speaking families in your school community.`,
      "Be aware of religious holidays and cultural practices that may affect attendance or participation.",
      "Build cultural awareness activities into classroom routines to celebrate linguistic diversity.",
    ],
    classroomStrategies: [
      "Assess the learner's home language literacy level — strong home language literacy strongly supports English acquisition.",
      "Use bilingual resources and allow home language use for thinking and note-taking.",
      "Create a welcoming environment with visible multilingual displays.",
      "Pair with a same-language peer if available for concept clarification.",
    ],
  };
}

export function buildIntervention(data: {
  yearGroup: string;
  proficiency: string;
  subject: string;
  skillFocus: string;
  homeLanguage: string;
  challenge: string;
}): InterventionData {
  const bandNames: Record<string, string> = {
    A: "New to English",
    B: "Early Acquisition",
    C: "Developing Competence",
    D: "Competent",
    E: "Fluent",
  };

  const lang = data.homeLanguage || "Polish";
  const bandName = bandNames[data.proficiency] || "Early Acquisition";
  const band = data.proficiency || "B";
  const year = data.yearGroup || "Year 9";
  const subject = data.subject || "English Language";
  const skill = data.skillFocus || "Grammar";

  const profile = LANGUAGE_PROFILES[lang] ?? getGenericProfile(lang);

  const isGrammarFocus = skill.toLowerCase() === "grammar";
  const isLowBand = band === "A" || band === "B";

  return {
    title: `${skill} Intervention: ${subject}`,
    subtitle: `${year} · Band ${band} (${bandName}) · ${lang} Speaker`,
    estimatedDuration: "45–60 minutes (can be split across 2 sessions)",
    groupSize: "Small group (3–6 pupils) or 1:1",
    overview: `A comprehensive ${skill.toLowerCase()} intervention designed for ${year} EAL learners at Band ${band} (${bandName}) whose home language is ${lang}. This resource addresses the specific challenge "${data.challenge || "tense confusion in writing"}" by providing structured teaching activities informed by ${lang} home language transfer research. The intervention includes teacher preparation notes, explicit instruction sequences, differentiated student activities, and assessment guidance.`,
    bandContext: `Band ${band} (${bandName}): ${band === "A" ? "Learners may be in a silent period or producing single words and short phrases. They rely heavily on visual support, gestures, and familiar routines. Expect limited output but active receptive processing." : band === "B" ? "Learners can produce simple phrases and short sentences. They are beginning to use present, past, and future tenses with support, and developing basic connectives (and, but, because). They understand more than they can produce." : band === "C" ? "Learners can communicate in familiar contexts and are developing more complex sentence structures. They are beginning to use academic vocabulary and can produce paragraphs with support." : band === "D" ? "Learners communicate effectively in most contexts. They are developing relative clauses, passive voice, and academic register. Focus on precision, nuance, and formal writing conventions." : "Learners operate near or at native-like proficiency. Focus is on advanced academic vocabulary, sophisticated grammar, and exam-level writing skills."}`,
    learningObjectives: isGrammarFocus && isLowBand ? [
      `Identify and correct common tense errors that arise from ${lang} home language transfer`,
      "Use past simple tense correctly with regular verbs (-ed endings) and the 10 most common irregular verbs",
      "Distinguish between past simple and present perfect using timeline diagrams",
      "Apply correct article usage (a/an/the) in the context of writing about past events",
      "Write 3–5 grammatically accurate sentences about a past event using a structured writing frame",
      `Develop awareness of how ${lang} grammar differs from English to support self-correction`,
    ] : [
      `Develop ${skill.toLowerCase()} skills appropriate to Band ${band} in the context of ${subject}`,
      `Understand key ${lang}-to-English transfer challenges affecting ${skill.toLowerCase()}`,
      "Apply structured scaffolds to produce accurate language",
      "Build confidence in self-correction using home language awareness",
    ],

    homeLanguageInsights: {
      language: lang,
      summary: lang === "Polish"
        ? "Polish is a West Slavic language with 7 noun cases, 3 genders, and a perfective/imperfective verb aspect system that works very differently from English tenses. It uses Latin script (an advantage) but has no articles, no present perfect tense, and flexible word order — all of which create persistent transfer errors in English writing."
        : `${lang} speakers may transfer specific grammatical structures from their home language into English. Understanding these patterns helps teachers provide targeted correction and appropriate scaffolding.`,
      grammarTransfers: profile.grammarTransfers,
      pronunciationNotes: profile.pronunciationNotes,
      culturalNotes: profile.culturalNotes,
      classroomStrategies: profile.classroomStrategies,
    },

    teacherInstructions: {
      preparation: [
        "Print the student worksheet (Activity 2 and Activity 3 sections below) — one copy per student",
        "Prepare a whiteboard or display showing the timeline diagram (past ←——— now ←——— future)",
        `If available, print or display the ${lang} home language transfer summary card for your reference during the session`,
        "Prepare 10 sentence cards (5 correct, 5 with tense errors) for the sorting activity — or write them on strips of paper",
        "Have coloured pens/highlighters available for students to annotate their work",
        `Optional: pre-teach the ${profile.falseFriends ? "false friends" : "key vocabulary"} listed below if students have not encountered these before`,
      ],
      materialsNeeded: [
        "Student worksheets (printed from this resource)",
        "Whiteboard/display for timeline diagram",
        "10 sentence cards for sorting activity",
        "Coloured pens or highlighters (green for correct, red for errors)",
        "Bilingual dictionaries or access to FlashAcademy app",
        `Optional: ${lang}-English word list for reference`,
      ],
      sessionStructure: [
        { phase: "Warm-up: Error Spotting", duration: "5–8 min", description: "Display 5 sentences with common tense errors. Students work in pairs to spot and discuss errors. This activates prior knowledge and surfaces common misconceptions." },
        { phase: "Explicit Teaching: How Tenses Work", duration: "10–12 min", description: `Use the timeline diagram to teach past simple vs present perfect. Explicitly address why ${lang} speakers find this difficult (the home language has no present perfect). Model self-correction thinking aloud.` },
        { phase: "Activity 1: Sentence Sorting", duration: "8–10 min", description: "Students sort sentence cards into 'correct' and 'needs fixing' piles, then correct the errors. Work in pairs, discuss reasoning. Teacher circulates and notes common errors." },
        { phase: "Activity 2: Guided Gap-Fill", duration: "10–12 min", description: "Students complete the structured worksheet independently. This moves from highly scaffolded (choose from options) to moderately scaffolded (fill the gap) to open (write your own)." },
        { phase: "Activity 3: Free Writing", duration: "10–15 min", description: "Students write 5–8 sentences about a personal past experience using the writing frame and self-correction checklist. They then highlight every verb and check tense accuracy." },
        { phase: "Peer Review & Reflection", duration: "5 min", description: "Students swap work with a partner. Partner highlights verbs in green (correct) or red (error). Discuss one thing they found difficult and one thing they improved on." },
      ],
    },

    vocabulary: isGrammarFocus && isLowBand ? [
      { word: "yesterday", definition: "The day before today", example: "Yesterday, I went to the library.", polishTranslation: "wczoraj" },
      { word: "last week", definition: "The week before this one", example: "Last week, we studied fractions in maths.", polishTranslation: "w zeszłym tygodniu" },
      { word: "already", definition: "Before now; by this time", example: "I have already finished my homework.", polishTranslation: "już" },
      { word: "since", definition: "From a past time until now", example: "I have lived in England since 2023.", polishTranslation: "od (czasu)" },
      { word: "ago", definition: "In the past; before now", example: "We moved here two years ago.", polishTranslation: "temu" },
      { word: "recently", definition: "Not long ago; in the near past", example: "I have recently started learning to swim.", polishTranslation: "niedawno / ostatnio" },
      { word: "while", definition: "During the time that; at the same time as", example: "While I was reading, the phone rang.", polishTranslation: "podczas gdy" },
      { word: "however", definition: "But; despite that", example: "The task was hard. However, I finished it.", polishTranslation: "jednak / jednakże" },
    ] : [
      { word: "because", definition: "For the reason that", example: "Plants need sunlight because it helps them grow." },
      { word: "however", definition: "But; despite that", example: "The experiment worked. However, the results were unexpected." },
      { word: "therefore", definition: "For that reason; as a result", example: "The evidence was strong; therefore, we accepted the hypothesis." },
      { word: "although", definition: "Despite the fact that", example: "Although it rained, we continued the experiment." },
      { word: "compare", definition: "To look at similarities and differences", example: "Compare these two texts — how are they different?" },
      { word: "evidence", definition: "Facts showing whether something is true", example: "Find evidence in the text to support your answer." },
    ],

    sentenceScaffolds: isGrammarFocus && isLowBand ? [
      "Yesterday, I _______ (past tense verb) to _______.",
      "Last week, we _______ (past tense) in _______ lesson.",
      "I have _______ (past participle) since _______.",
      "I have already _______ (past participle) my _______.",
      "Two years ago, my family _______ (past tense) to _______.",
      "First, I _______. Then, I _______. After that, I _______.",
    ] : [
      "The text suggests that _______ because _______.",
      "I can infer from the evidence that _______.",
      "The author's use of _______ creates a feeling of _______.",
      "This is similar to / different from _______ because _______.",
    ],

    studentActivities: [
      {
        title: "Activity 1: Tense Detective — Spot the Error",
        duration: "8–10 minutes",
        instructions: "Read each sentence. Decide if it is CORRECT or has a TENSE ERROR. If there is an error, write the corrected sentence underneath.",
        steps: [
          "Read the sentence carefully",
          "Underline the verb(s)",
          "Ask yourself: does this sentence talk about the past, present, or a connection between past and now?",
          "If there is an error, write the corrected version below",
        ],
        worksheet: [
          "1. Yesterday, I go to the shop with my mum.  ☐ Correct  ☐ Error → _______________",
          "2. She has lived in London since 2022.  ☐ Correct  ☐ Error → _______________",
          "3. Last week, we have visited the museum.  ☐ Correct  ☐ Error → _______________",
          "4. I writed a letter to my friend.  ☐ Correct  ☐ Error → _______________",
          "5. They went to the park after school.  ☐ Correct  ☐ Error → _______________",
          "6. I live here since three years.  ☐ Correct  ☐ Error → _______________",
          "7. She already finished her homework.  ☐ Correct  ☐ Error → _______________",
          "8. We have studied English for two years.  ☐ Correct  ☐ Error → _______________",
          "",
          "ANSWER KEY (for teacher): 1. Error → \"went\" 2. Correct 3. Error → \"visited\" (no 'have') 4. Error → \"wrote\" 5. Correct 6. Error → \"I have lived here for three years\" 7. Error → \"She has already finished\" 8. Correct",
        ],
      },
      {
        title: "Activity 2: Guided Tense Practice",
        duration: "10–12 minutes",
        instructions: "Complete each sentence by choosing the correct verb form or writing the correct tense.",
        steps: [
          "Section A: Choose the correct option from the brackets",
          "Section B: Write the correct past tense form of the verb given",
          "Section C: Complete the sentence with your own words, using the correct tense",
        ],
        worksheet: [
          "SECTION A — Choose the correct option:",
          "",
          "1. Yesterday, she _______ (go / went / has gone) to the library.",
          "2. I _______ (live / lived / have lived) in England since 2023.",
          "3. Last Friday, we _______ (watch / watched / have watched) a film in class.",
          "4. He _______ (already finish / already finished / has already finished) his lunch.",
          "5. Two months ago, they _______ (move / moved / have moved) to a new house.",
          "",
          "SECTION B — Write the correct past tense form:",
          "",
          "6. I _______ (write) a story about my family last weekend.",
          "7. She _______ (teach) me how to play chess.",
          "8. We _______ (eat) lunch in the canteen yesterday.",
          "9. He _______ (run) in the race last sports day.",
          "10. They _______ (bring) cake to school for the celebration.",
          "",
          "SECTION C — Complete with your own words (use correct tenses):",
          "",
          "11. Last summer, I _________________________________________________.",
          "12. Since I started at this school, I __________________________________.",
          "13. Yesterday in _______ lesson, we __________________________________.",
          "14. I have never ____________________________________________________.",
          "15. When I was younger, I ____________________________________________.",
        ],
      },
      {
        title: "Activity 3: Write About Your Week",
        duration: "10–15 minutes",
        instructions: "Write 5–8 sentences about things you did this week and things you have done since starting at this school. Use the writing frame below to help you.",
        steps: [
          "Think about 2–3 things you did THIS WEEK (use past simple: I went, I played, I ate)",
          "Think about 2–3 things that connect past to NOW (use present perfect: I have learned, I have made)",
          "Use the time markers to help: yesterday, last Monday, since September, already, recently",
          "When you finish, underline every verb in your writing. Check: is each one in the right tense?",
        ],
        worksheet: [
          "MY WEEK — Writing Frame",
          "",
          "This week, I _______________________________________________.",
          "On Monday, I ______________________________________________.",
          "Yesterday, _________________________________________________.",
          "Since I started at this school, I _____________________________.",
          "I have already ______________________________________________.",
          "I have never ________________________________________________.",
          "Recently, I _________________________________________________.",
          "Next week, I am going to _____________________________________.",
          "",
          "SELF-CHECK ✓",
          "☐ I used past simple for finished actions (yesterday, last week, ago)",
          "☐ I used present perfect for past-to-now connections (since, already, recently)",
          "☐ I checked my irregular verbs (went NOT goed, wrote NOT writed)",
          "☐ I used articles where needed (a/an/the)",
          "☐ I used Subject-Verb-Object word order",
        ],
      },
    ],

    differentiation: {
      support: [
        "Provide a pre-completed model paragraph as a reference — students can see what a correct version looks like before writing their own",
        "Reduce Activity 2 to Section A only (multiple choice) and Activity 3 to 3 sentences instead of 5–8",
        "Provide an irregular verb reference card with the 20 most common irregular past tenses",
        `Allow students to annotate in ${lang} alongside English — bilingual processing supports deeper understanding`,
        "For students at Band A, focus only on past simple (not present perfect) and use picture prompts to support writing",
        "Pair with a bilingual peer who can explain concepts in the home language if needed",
      ],
      stretch: [
        "Remove sentence scaffolds and ask students to write freely about their weekend, then self-correct using the checklist",
        "Add past continuous (\"I was reading when...\") as an additional tense to practise",
        "Ask students to find and correct tense errors in a longer paragraph (8–10 sentences) from a subject text",
        "Challenge students to explain WHY each tense is used, not just identify the correct form",
        "Have students create their own error-correction quiz for a partner",
      ],
    },

    teacherTips: [
      `EXPECT ARTICLE ERRORS: ${lang === "Polish" ? "Polish has no articles at all" : "The student's home language may not have articles"}. You will see missing a/an/the throughout their writing. This is normal and will persist for a long time. Don't correct every instance — instead, build in dedicated article practice sessions separately.`,
      "USE TIMELINE DIAGRAMS: Draw a simple timeline on the board (past ←—— now ←—— future). Point to different positions as you teach each tense. This visual anchor is especially powerful for students whose home language tense system works differently.",
      "WAIT TIME IS CRUCIAL: Give EAL learners 10 seconds of thinking time after asking a question. Research shows this dramatically improves response quality. The student isn't slow — they're translating.",
      `LEVERAGE HOME LANGUAGE KNOWLEDGE: ${lang === "Polish" ? "Polish students are typically strong readers and writers in their home language. They understand grammar concepts — the challenge is learning the English system, not understanding what grammar is." : "If the student is literate in their home language, leverage their existing understanding of text structure and grammar concepts."}`,
      "DON'T CORRECT DURING FLUENCY ACTIVITIES: When students are speaking or writing freely, focus on communication, not accuracy. Note errors for later targeted teaching. Over-correction destroys confidence.",
      `FALSE FRIENDS TO WATCH FOR: ${lang === "Polish" ? "\"actual\" (Polish aktualny = current), \"eventually\" (Polish ewentualnie = possibly), \"sympathetic\" (Polish sympatyczny = nice/likeable). These cause meaning errors, not grammar errors." : "Check for false cognates between the student's home language and English that may cause meaning confusion."}`,
      "CELEBRATE MULTILINGUALISM: The student speaks at least two languages — that's an asset. Make their language visible in the classroom (labels, displays, dual-language texts). This builds confidence and signals belonging.",
      "PAIR STRATEGICALLY: Where possible, pair the EAL learner with a supportive peer who models natural English. Avoid always pairing with the \"best\" student — a patient, clear speaker is more valuable than the highest achiever.",
      `PHONICS NOTE: ${lang === "Polish" ? "Polish speakers struggle with \"th\" sounds (saying \"tink\" for \"think\" and \"de\" for \"the\") and may devoice final consonants (\"dog\" → \"dok\"). These won't affect writing but may affect reading aloud and speaking confidence." : "Check which English sounds don't exist in the student's home language and build targeted pronunciation practice into warm-up routines."}`,
      "PROGRESS TAKES TIME: Research shows EAL learners typically need 5–7 years to reach academic proficiency equivalent to native speakers. Celebrate incremental progress and avoid comparing to monolingual peers.",
    ],

    assessmentGuidance: [
      "Before the session: check whether the student can identify past and present tenses in simple sentences. If not, pre-teach this first.",
      "During Activity 1: note which error types the student spots easily and which they miss — this reveals their current understanding.",
      "During Activity 2: if Section C is too challenging, the student may need more time at the scaffolded level before moving to free writing.",
      "During Activity 3: assess whether the student can self-correct using the checklist. If they can identify their own errors (even with the checklist), they are making excellent progress.",
      "After the session: keep a copy of the student's Activity 3 writing as a baseline. Repeat a similar task in 4–6 weeks to measure progress.",
      "Key success indicator: the student doesn't need to be error-free. Look for REDUCTION in tense errors and INCREASED self-correction ability.",
    ],
  };
}
