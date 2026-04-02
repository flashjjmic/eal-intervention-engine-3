import { BandInfo, ProficiencyBand } from "./types";

export const BANDS: Record<ProficiencyBand, BandInfo> = {
  A: {
    band: "A",
    name: "New to English",
    description:
      "Learner is at the very earliest stage of English acquisition. May be silent or use single words. Needs survival vocabulary and basic phonics.",
    cefrRange: "Pre-A1",
    bellFoundation: "New to English",
    color: "#F28166",
    bgColor: "#FFE1BD",
  },
  B: {
    band: "B",
    name: "Early Acquisition",
    description:
      "Learner can use simple phrases and short sentences. Beginning to use present, past and future tenses. Developing basic connectives.",
    cefrRange: "A1",
    bellFoundation: "Early Acquisition",
    color: "#FFB522",
    bgColor: "#FFF4BD",
  },
  C: {
    band: "C",
    name: "Developing Competence",
    description:
      "Learner can communicate in familiar contexts. Developing more complex sentence structures, Tier 2 vocabulary and reading comprehension.",
    cefrRange: "A2",
    bellFoundation: "Developing Competence",
    color: "#A3B159",
    bgColor: "#DBEFDD",
  },
  D: {
    band: "D",
    name: "Competent",
    description:
      "Learner communicates effectively in most contexts. Using relative clauses, passive voice, and developing academic vocabulary. Working on idioms and nuance.",
    cefrRange: "B1",
    bellFoundation: "Competent",
    color: "#8698F2",
    bgColor: "#D7E2FF",
  },
  E: {
    band: "E",
    name: "Fluent",
    description:
      "Learner operates near or at native-like proficiency. Focus is on higher-level academic vocabulary, advanced grammar, and curriculum-specific literacy.",
    cefrRange: "B2+",
    bellFoundation: "Fluent",
    color: "#5E6788",
    bgColor: "#F4F4F4",
  },
};

export const BAND_LESSON_MAP: Record<
  ProficiencyBand,
  { category: string; skills: string[]; grammarFocus: string[] }[]
> = {
  A: [
    {
      category: "A Few Basics",
      skills: ["Vocabulary"],
      grammarFocus: ["Personal pronouns"],
    },
    {
      category: "Food & Drink",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: ["Articles (the, an, a)", "Common adjectives"],
    },
    {
      category: "Family, Friends & Pets",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: ["Infinitives", "Plural nouns"],
    },
    {
      category: "Home, Time & Leisure",
      skills: ["Vocabulary"],
      grammarFocus: [],
    },
    {
      category: "Phonics",
      skills: ["Phonics"],
      grammarFocus: ["Phoneme/grapheme correspondence"],
    },
    {
      category: "School Essentials",
      skills: ["Vocabulary"],
      grammarFocus: ["Capital letters", "Full stops"],
    },
  ],
  B: [
    {
      category: "Food & Drink",
      skills: ["Vocabulary", "Grammar", "Fluency"],
      grammarFocus: ["Common nouns", "Verbs", "Countable/uncountable nouns"],
    },
    {
      category: "Home, Time & Leisure",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: [
        "Present tense",
        "Adverbs",
        "Prepositions",
        "Using can",
      ],
    },
    {
      category: "Holiday & Travel",
      skills: ["Vocabulary", "Grammar", "Fluency"],
      grammarFocus: ["Past tense", "Prepositions of place/time"],
    },
    {
      category: "Shopping, Colours & Numbers",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: [
        "Present continuous",
        "Sentence building blocks",
        "Connectives",
      ],
    },
    {
      category: "English Language",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: [
        "Suffixes",
        "Prefixes",
        "Simple sentences",
        "Compound sentences",
        "Subject-verb agreement",
      ],
    },
    {
      category: "Punctuation",
      skills: ["Grammar"],
      grammarFocus: [
        "Commas",
        "Exclamation marks",
        "Apostrophes (contraction & possession)",
      ],
    },
  ],
  C: [
    {
      category: "Food & Drink",
      skills: ["Vocabulary", "Grammar", "Wow Words"],
      grammarFocus: ["Present simple vs continuous"],
    },
    {
      category: "Everyday Life",
      skills: ["Vocabulary", "Grammar", "Fluency"],
      grammarFocus: ["Past simple 2", "Gerunds"],
    },
    {
      category: "Travelling",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: [
        "Be going to (future)",
        "Future tense 2",
        "Present continuous for future",
      ],
    },
    {
      category: "English Language",
      skills: ["Reading", "Grammar"],
      grammarFocus: [
        "Synonyms & antonyms",
        "Sentence types",
        "Clauses",
        "Complex sentences",
      ],
    },
    {
      category: "KS3 & KS4 Curriculum",
      skills: ["Vocabulary"],
      grammarFocus: [
        "Subject-specific vocabulary across English, Maths, Science, Geography, History, Arts, ICT, D&T, Citizenship",
      ],
    },
  ],
  D: [
    {
      category: "Relative Clauses & Passive Voice",
      skills: ["Grammar"],
      grammarFocus: ["Relative clauses", "Passive voice", "Noun phrases"],
    },
    {
      category: "Career & Studies",
      skills: ["Vocabulary", "Grammar", "Fluency"],
      grammarFocus: [
        "Modals of obligation",
        "Present perfect 1-3",
        "Present perfect vs past simple",
      ],
    },
    {
      category: "Environment & Social Issues",
      skills: ["Vocabulary", "Grammar"],
      grammarFocus: ["Used to", "Passive voice 2", "Future continuous"],
    },
    {
      category: "Idioms",
      skills: ["Fluency"],
      grammarFocus: ["Figurative and literal meaning of common idioms"],
    },
    {
      category: "Punctuation",
      skills: ["Grammar"],
      grammarFocus: ["Semi-colons", "Colons", "Brackets", "Inverted commas"],
    },
  ],
  E: [
    {
      category: "Advanced Vocabulary",
      skills: ["Vocabulary"],
      grammarFocus: [
        "Economics, Business & Education",
        "Politics & Religion",
        "Global Issues",
        "New Technologies & Media",
      ],
    },
    {
      category: "Curriculum Wow Words",
      skills: ["Vocabulary"],
      grammarFocus: [
        "Higher-level curriculum vocabulary across all KS3 & KS4 subjects",
      ],
    },
    {
      category: "Advanced Idioms",
      skills: ["Fluency"],
      grammarFocus: ["Advanced idioms across all topic areas"],
    },
    {
      category: "Advanced Punctuation",
      skills: ["Grammar"],
      grammarFocus: ["Ellipsis", "Hyphens and dashes"],
    },
    {
      category: "Fluency Boost",
      skills: ["Fluency"],
      grammarFocus: [
        "Strong vs Heavy collocations",
        "Win/earn/gain/get",
        "Articles with geography",
        "For vs Since",
      ],
    },
  ],
};

export const CURRICULUM_SUBJECTS = [
  { value: "english-language", label: "English Language", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "maths", label: "Maths", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "science", label: "Science", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "geography", label: "Geography", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "history", label: "History", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "the-arts", label: "The Arts", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "design-technology", label: "Design & Technology", keyStages: ["KS3", "KS4"] },
  { value: "citizenship", label: "Citizenship", keyStages: ["KS3", "KS4"] },
  { value: "ict", label: "ICT", keyStages: ["KS3", "KS4"] },
  { value: "pe", label: "PE", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
  { value: "general", label: "General English", keyStages: ["KS1", "KS2", "KS3", "KS4"] },
] as const;
