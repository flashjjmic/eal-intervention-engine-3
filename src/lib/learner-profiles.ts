export interface LearnerProfileInputs {
  language: string;
  proficiencyLevel: string;
  yearGroup: string;
  schoolContext: string;
  writingSample: string;
}

export interface PronunciationItem {
  title: string;
  example: string;
  tip: string;
}

export interface GrammarItem {
  title: string;
  incorrect: string;
  correct: string;
  intervention: string;
}

export interface LearnerProfile {
  language: string;
  languageFamily: string;
  nativeSpeakers: string;
  script: string;
  grammaticalComplexity: string;
  l2Speakers: string;
  ukContext: string;
  pronunciation: PronunciationItem[];
  grammar: GrammarItem[];
  vocabulary: string[];
  writing: string[];
  culturalNotes: string[];
  classroomStrategies: string[];
  recommendedLessons: { title: string; description: string }[];
}

export const AVAILABLE_LANGUAGES = [
  "Polish",
  "Romanian",
  "Urdu",
  "Panjabi",
  "Bengali",
  "Arabic",
  "Somali",
  "Portuguese",
  "Spanish",
  "Mandarin",
  "Tamil",
  "Gujarati",
  "Turkish",
  "Pashto",
  "Lithuanian",
] as const;

export const PROFICIENCY_LEVELS = [
  "New to English",
  "Early Acquisition",
  "Developing Competence",
  "Competent",
  "Fluent",
] as const;

export const SCHOOL_CONTEXTS = [
  "UK Primary School",
  "UK Secondary School",
  "UK Sixth Form / College",
  "International School",
] as const;

const PROFILES: Record<string, LearnerProfile> = {
  Polish: {
    language: "Polish",
    languageFamily: "Indo-European, West Slavic branch",
    nativeSpeakers: "Approximately 45 million",
    script: "Latin script with additional letters: ą, ć, ę, ł, ń, ó, ś, ź, ż",
    grammaticalComplexity: "7 noun cases, 3 genders, complex verb aspect system",
    l2Speakers: "Approximately 5 million worldwide",
    ukContext: "One of the most widely spoken community languages in UK schools",
    pronunciation: [
      {
        title: "Consonant clusters",
        example: 'Polish allows clusters like "szcz" — learners may not struggle with English clusters but may add Polish sounds',
        tip: "Polish speakers are comfortable with consonant clusters, which is an advantage. Focus instead on English-specific sounds.",
      },
      {
        title: '"Th" sound difficulty',
        example: '"think" → "tink" or "fink", "the" → "de"',
        tip: "Polish has no dental fricatives. Use tongue-between-teeth modelling as for other European language speakers.",
      },
      {
        title: "Vowel quality differences",
        example: 'Polish has only 6 vowel phonemes vs English 12+. "Cat" and "cut" may sound the same.',
        tip: "Use mouth-shape diagrams and FlashAcademy vowel phonics lessons to practise the wider English vowel range.",
      },
      {
        title: "Word stress",
        example: "Polish almost always stresses the penultimate syllable; English stress is unpredictable",
        tip: "Mark stress on new vocabulary. Use rubber bands stretched on stressed syllables as a kinaesthetic aid.",
      },
      {
        title: "Final consonant devoicing",
        example: '"dog" → "dok", "bed" → "bet"',
        tip: "Polish devoices final consonants. Practise voicing with hand-on-throat technique to feel vibration.",
      },
    ],
    grammar: [
      {
        title: "No articles",
        incorrect: '"I saw dog in park" or "She is teacher"',
        correct: '"I saw a dog in the park" or "She is a teacher"',
        intervention: "Polish has no articles at all. This is typically the most persistent error. Teach a/an/the as a system with repeated, contextualised practice.",
      },
      {
        title: "Preposition confusion",
        incorrect: '"I am interested of science"',
        correct: '"I am interested in science"',
        intervention: "Polish cases handle many relationships that English expresses with prepositions. Teach verb + preposition collocations as fixed chunks.",
      },
      {
        title: "Word order flexibility transfer",
        incorrect: '"Yesterday to school I went"',
        correct: '"Yesterday I went to school"',
        intervention: "Polish uses case endings to mark roles, so word order is flexible. Emphasise that English relies on strict SVO order for meaning.",
      },
      {
        title: "Present perfect difficulty",
        incorrect: '"I live here since 2020" or "I already did it"',
        correct: '"I have lived here since 2020" or "I have already done it"',
        intervention: "Polish does not have an equivalent of the present perfect. Use timeline diagrams to show the connection between past and present.",
      },
      {
        title: "Question formation",
        incorrect: '"You are going where?"',
        correct: '"Where are you going?"',
        intervention: "Polish can form questions by intonation alone without inversion. Teach English question word order with formulaic patterns.",
      },
    ],
    vocabulary: [
      'Some English-Polish cognates — Words like "telefon", "komputer", "muzyka" are similar. Use these as confidence-builders for new vocabulary.',
      '"Actual" (Polish "aktualny" = current), "eventually" (Polish "ewentualnie" = possibly) — these false friends cause meaning errors.',
      "Polish uses diminutives extensively for affection. Learners may not realise English lacks this feature and sounds more \"blunt\".",
      'Polish has formal "Pan/Pani" pronouns. Learners may be confused by English using "you" for everyone.',
    ],
    writing: [
      "Polish uses Latin script, so letter formation is not a barrier. Focus on spelling rather than handwriting.",
      "Polish spelling is highly regular. Learners expect English to be phonetic and struggle with silent letters (knife, write) and irregular spellings.",
      'Polish uses „quotation marks" (low-high) rather than "English quotes". Direct speech punctuation may need explicit teaching.',
      "Polish academic writing tends toward longer, more complex sentences. Learners may write run-on sentences in English.",
    ],
    culturalNotes: [
      "Poland has a strong tradition of formal respect for teachers — students may be very polite but reluctant to contribute informally.",
      "Name days (imieniny) are celebrated alongside birthdays and are culturally significant.",
      "Catholic holidays and traditions are important to many Polish families — be aware of feast days and Lent.",
      "Polish children typically start school at age 7 (though a \"zerówka\" prep year begins at 6).",
      "Family structures tend to be close-knit; grandparents often play a major role in childcare.",
      "Football is hugely popular and can be an excellent conversation starter and motivator.",
    ],
    classroomStrategies: [
      "Polish learners often have strong literacy skills in their L1 — leverage this for reading comprehension strategies.",
      "Articles (a/an/the) will be a long-term challenge. Build in regular, low-stakes practice rather than over-correcting.",
      "Use the learner's cognate knowledge (Latin-script, European vocabulary) to accelerate academic word learning.",
      "Pair with a Polish-speaking peer if available; they can explain concepts in L1 to support comprehension.",
      "Polish learners may appear quiet due to cultural classroom norms — create structured speaking opportunities (pair work, talk partners).",
      "Celebrate Polish culture in the classroom — Polish history, festivals, and contributions to science (Copernicus, Curie) are great talking points.",
      "Be aware that some learners may have experienced disruption or trauma; approach sensitive topics carefully.",
    ],
    recommendedLessons: [
      { title: "Beginner > Phonics 1 > Additional Sounds", description: 'Covers "th" and vowel sounds not found in Polish' },
      { title: "Beginner > Grammar > Articles", description: "Critical — Polish has no articles and this is a persistent challenge" },
      { title: "Beginner > Grammar > Prepositions", description: "Addresses preposition confusion from Polish case system" },
      { title: "Intermediate > Grammar > Present Perfect", description: "Teaches a tense that does not exist in Polish" },
      { title: "Intermediate > Grammar > Question Forms", description: "Practises English inversion in questions" },
      { title: "Beginner > Vocabulary > School", description: "Builds essential school vocabulary for daily classroom life" },
    ],
  },
  Romanian: {
    language: "Romanian",
    languageFamily: "Indo-European, Romance branch",
    nativeSpeakers: "Approximately 24 million",
    script: "Latin script with diacritics: ă, â, î, ș, ț",
    grammaticalComplexity: "3 genders (including neuter), definite article suffixed to noun, complex verb conjugation",
    l2Speakers: "Approximately 4 million worldwide",
    ukContext: "One of the fastest-growing community languages in UK schools since 2014",
    pronunciation: [
      { title: '"Th" sound difficulty', example: '"think" → "tink", "this" → "dis"', tip: "Romanian has no dental fricatives. Model tongue placement explicitly and practise with minimal pairs (tin/thin, den/then)." },
      { title: "Vowel length", example: 'Romanian vowels are shorter; "sheep" and "ship" may sound identical', tip: "Use hand-stretching gestures to show long vs short vowels. FlashAcademy phonics modules are helpful here." },
      { title: "Word-final consonant clusters", example: '"asked" → "ask", "helped" → "help"', tip: "Romanian avoids complex final clusters. Practise -ed endings explicitly with voiced/unvoiced groupings." },
      { title: '"W" sound', example: '"wine" → "vine" (Romanian has no /w/ phoneme)', tip: "Model lip-rounding for /w/. Contrast wine/vine, west/vest explicitly." },
    ],
    grammar: [
      { title: "Article placement", incorrect: '"Is bookul on table" (suffixed article transfer)', correct: '"Is the book on the table?"', intervention: "Romanian attaches the definite article to the end of the noun. Teach English articles as separate words that come before the noun." },
      { title: "Preposition confusion", incorrect: '"I go at school" (Romanian "la școală")', correct: '"I go to school"', intervention: "Romanian and English prepositions rarely map 1:1. Teach common verb + preposition phrases as chunks." },
      { title: "Subject pronoun dropping", incorrect: '"Is raining" or "Am tired"', correct: '"It is raining" or "I am tired"', intervention: "Romanian is a pro-drop language. Emphasise that English requires explicit subjects, including dummy 'it' and 'there'." },
      { title: "Adjective placement", incorrect: '"The car red" (postnominal in Romanian)', correct: '"The red car"', intervention: "Romanian typically places adjectives after nouns. Practise English noun phrase order with visual sorting activities." },
    ],
    vocabulary: [
      'Strong Romance cognates with English academic vocabulary — "education/educație", "important/important", "university/universitate". Leverage these for academic word building.',
      'False friends: "actually" (Romanian "actual" = current), "library" (Romanian "librărie" = bookshop). Teach these explicitly.',
      "Romanian has many French and Latin loanwords, giving learners an advantage with Tier 2/3 English vocabulary.",
    ],
    writing: [
      "Latin script is shared — handwriting is not a barrier, though some diacritics may transfer.",
      "Romanian spelling is largely phonetic; learners will struggle with English irregular spellings.",
      "Romanian uses more commas than English, particularly before conjunctions. Punctuation differences need attention.",
    ],
    culturalNotes: [
      "Romanian families are typically close-knit with strong emphasis on respect for elders and teachers.",
      "Orthodox Christian holidays may differ from UK school terms — be aware of Easter date differences.",
      "Some Romanian learners may also speak Romani as a home language; avoid assumptions about background.",
      "Football and gymnastics are popular sports that can be great motivators.",
    ],
    classroomStrategies: [
      "Leverage the learner's Romance language background to fast-track academic vocabulary.",
      "Focus on English-specific sounds (/w/, /θ/, /ð/) that don't exist in Romanian.",
      "Subject pronoun dropping is a persistent habit — use cloze activities to reinforce English subject requirements.",
      "Romanian learners often have strong mathematical skills — use maths contexts for language practice.",
      "Pair with other Romance language speakers if possible to share cognate strategies.",
    ],
    recommendedLessons: [
      { title: "Beginner > Phonics 1 > Additional Sounds", description: "Covers /th/ and /w/ sounds not in Romanian" },
      { title: "Beginner > Grammar > Articles", description: "Addresses Romanian suffixed article transfer" },
      { title: "Beginner > Grammar > Pronouns", description: "Reinforces that English requires explicit subject pronouns" },
      { title: "Intermediate > Vocabulary > Academic Words", description: "Builds on Romance cognate advantage" },
      { title: "Beginner > Grammar > Prepositions", description: "Targets common Romanian-English preposition errors" },
    ],
  },
  Arabic: {
    language: "Arabic",
    languageFamily: "Afro-Asiatic, Semitic branch",
    nativeSpeakers: "Approximately 310 million (all varieties)",
    script: "Arabic script — right-to-left, connected letters, no upper/lower case",
    grammaticalComplexity: "Root-based morphology, VSO word order, dual number, complex verb forms",
    l2Speakers: "Approximately 270 million worldwide",
    ukContext: "Widely spoken in UK schools, particularly in London, Birmingham, and Manchester",
    pronunciation: [
      { title: '"P" and "B" confusion', example: '"park" → "bark", "people" → "beoble"', tip: "Arabic has no /p/ phoneme. Use hand-on-throat to feel voicing difference. Practise minimal pairs (pat/bat, pin/bin)." },
      { title: "Vowel sounds", example: "Arabic has only 3 vowel phonemes (a, i, u). English distinctions like /ɪ/ vs /iː/ are difficult.", tip: "Use mouth-shape diagrams and FlashAcademy vowel phonics extensively. Exaggerate differences initially." },
      { title: '"Th" sounds', example: 'Some Arabic dialects have /θ/ and /ð/ — check the learner\'s specific dialect', tip: "Classical Arabic has these sounds, but many spoken dialects replace them. Assess individually." },
      { title: "Consonant clusters", example: '"street" → "istreet" (vowel insertion)', tip: "Arabic syllable structure avoids initial clusters. Practise blending with onset-rime activities." },
    ],
    grammar: [
      { title: "Article system differences", incorrect: '"I went to the school" (overuse of "the")', correct: '"I went to school"', intervention: "Arabic has 'al-' (the) but no indefinite article. Learners may overuse 'the' or omit 'a/an'. Teach the full system." },
      { title: "Word order (VSO transfer)", incorrect: '"Went Ahmed to school"', correct: '"Ahmed went to school"', intervention: "Arabic typically uses Verb-Subject-Object order. Reinforce English SVO with structured sentence-building activities." },
      { title: "Verb 'to be' omission", incorrect: '"She happy" or "The book red"', correct: '"She is happy" or "The book is red"', intervention: "Arabic omits the copula in present tense. Teach 'is/am/are' as essential English sentence glue." },
      { title: "Gender agreement transfer", incorrect: '"The sun, she is hot" (sun is feminine in Arabic)', correct: '"The sun is hot" (or "It is hot")', intervention: "Arabic assigns gender to all nouns. Teach that English uses 'it' for all objects and concepts." },
    ],
    vocabulary: [
      'Some English words derive from Arabic — "algebra", "algorithm", "cotton", "magazine". Use these to show Arabic\'s influence on English.',
      "Arabic learners may have strong vocabulary in religious/formal registers but lack everyday colloquial English.",
      "Academic vocabulary can be a strength for learners with strong Modern Standard Arabic literacy.",
    ],
    writing: [
      "Script change is a major barrier. Arabic is right-to-left with connected letters — letter formation needs explicit teaching.",
      "No upper/lower case distinction in Arabic. Capitalisation rules need specific attention.",
      "Arabic writing omits most short vowels. Learners may omit vowels in English spelling.",
      "Paragraph structure and essay conventions differ significantly. Teach English text organisation explicitly.",
    ],
    culturalNotes: [
      "Arabic-speaking learners come from diverse backgrounds — avoid treating 'Arabic speakers' as one group.",
      "Ramadan fasting may affect energy levels and concentration. Be sensitive and flexible during this period.",
      "Gender interactions may be more formal in some families. Be aware of cultural expectations around mixed activities.",
      "Arabic cultures place high value on hospitality and respect for teachers.",
      "Some learners may have experienced conflict or refugee journeys. Approach personal topics with care.",
    ],
    classroomStrategies: [
      "Prioritise handwriting and letter formation if the learner is new to Latin script.",
      "Use bilingual dictionaries and allow Arabic notes alongside English where helpful.",
      "Arabic learners often have excellent oral/aural skills — use speaking activities to build confidence.",
      "The /p/-/b/ distinction needs sustained practice — build it into warm-up routines.",
      "Celebrate Arabic culture, calligraphy, and the Arabic origins of English words.",
      "If the learner is literate in Arabic, leverage their understanding of root-pattern morphology for English word families.",
    ],
    recommendedLessons: [
      { title: "Beginner > Phonics > Letter Sounds", description: "Essential for learners transitioning from Arabic script" },
      { title: "Beginner > Phonics > Vowel Sounds", description: "Expands from Arabic's 3 vowels to English's 12+" },
      { title: "Beginner > Grammar > Verb to Be", description: "Addresses copula omission from Arabic" },
      { title: "Beginner > Grammar > Articles", description: "Teaches full English article system" },
      { title: "Beginner > Vocabulary > School", description: "Builds essential everyday vocabulary" },
      { title: "Intermediate > Writing > Sentence Structure", description: "Reinforces English SVO word order" },
    ],
  },
};

function generateGenericProfile(language: string): LearnerProfile {
  return {
    language,
    languageFamily: "See language reference materials",
    nativeSpeakers: "Refer to Ethnologue or language databases",
    script: "Varies — check learner's L1 script system",
    grammaticalComplexity: "Varies — assess individual learner's L1 features",
    l2Speakers: "Varies",
    ukContext: `${language} speakers are present in many UK schools. Check local community demographics.`,
    pronunciation: [
      { title: "Sounds not in L1", example: `Check which English phonemes do not exist in ${language}`, tip: "Use FlashAcademy phonics modules to identify and practise target sounds." },
      { title: "Vowel distinctions", example: `${language} may have fewer vowel phonemes than English`, tip: "Use minimal pairs and mouth-shape diagrams to build awareness of English vowel contrasts." },
      { title: "Word stress and intonation", example: `${language} stress patterns may differ from English`, tip: "Mark stress on new vocabulary and practise English intonation patterns." },
    ],
    grammar: [
      { title: "Article usage", incorrect: "May omit or misuse a/an/the", correct: "Depends on English article rules", intervention: `Check whether ${language} has articles. If not, this will be a persistent challenge requiring systematic teaching.` },
      { title: "Word order", incorrect: "May transfer L1 word order", correct: "English uses Subject-Verb-Object", intervention: `Compare ${language} word order with English SVO. Use sentence-building activities.` },
      { title: "Verb tense system", incorrect: "May simplify or avoid complex tenses", correct: "English has 12 tense forms", intervention: "Identify which English tenses have no L1 equivalent and teach these explicitly with timelines." },
    ],
    vocabulary: [
      `Identify cognates between ${language} and English to build on existing knowledge.`,
      "Watch for false friends that may cause misunderstandings.",
      "Academic vocabulary may need explicit teaching if not present in L1.",
    ],
    writing: [
      `Check if ${language} uses Latin script. If not, handwriting and letter formation are priorities.`,
      "Spelling patterns will differ. Focus on high-frequency irregular words.",
      "Text organisation and paragraph conventions may need explicit teaching.",
    ],
    culturalNotes: [
      `Research the cultural background of ${language}-speaking families in your school community.`,
      "Be aware of religious holidays and cultural practices that may affect attendance or participation.",
      "Build cultural awareness activities into classroom routines to celebrate diversity.",
    ],
    classroomStrategies: [
      "Assess the learner's L1 literacy level — strong L1 literacy supports L2 acquisition.",
      "Use bilingual resources and allow L1 use for thinking and note-taking.",
      "Create a welcoming environment with visible multilingual displays.",
      "Pair with a same-language peer if available for concept clarification.",
      "Use visual supports, graphic organisers, and scaffolded tasks.",
    ],
    recommendedLessons: [
      { title: "Beginner > Phonics > Core Sounds", description: "Builds foundational English sound awareness" },
      { title: "Beginner > Grammar > Sentence Basics", description: "Teaches English SVO structure" },
      { title: "Beginner > Vocabulary > School", description: "Essential everyday vocabulary" },
      { title: "Beginner > Vocabulary > Home & Family", description: "High-frequency personal vocabulary" },
    ],
  };
}

export function getProfile(language: string): LearnerProfile {
  return PROFILES[language] ?? generateGenericProfile(language);
}
