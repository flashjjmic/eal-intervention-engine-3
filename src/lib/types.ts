export type ProficiencyBand = "A" | "B" | "C" | "D" | "E";

export interface BandInfo {
  band: ProficiencyBand;
  name: string;
  description: string;
  cefrRange: string;
  bellFoundation: string;
  color: string;
  bgColor: string;
}

export type SkillFocus =
  | "vocabulary"
  | "speaking"
  | "writing"
  | "reading"
  | "grammar"
  | "fluency";

export type YearGroup =
  | "year-1"
  | "year-2"
  | "year-3"
  | "year-4"
  | "year-5"
  | "year-6"
  | "year-7"
  | "year-8"
  | "year-9"
  | "year-10"
  | "year-11";

export type Subject =
  | "english-language"
  | "maths"
  | "science"
  | "geography"
  | "history"
  | "the-arts"
  | "design-technology"
  | "citizenship"
  | "ict"
  | "pe"
  | "general";

export interface GeneratorInputs {
  yearGroup: YearGroup;
  proficiencyBand: ProficiencyBand;
  subject: Subject;
  skillFocus: SkillFocus;
  challenge: string;
}

export interface InterventionOutput {
  title: string;
  overview: string;
  bandContext: string;
  vocabularyList: VocabularyItem[];
  sentenceScaffolds: string[];
  activitySteps: string[];
  differentiationNotes: string;
  teacherGuidance: string;
  flashAcademyLinks: FlashAcademyLink[];
  estimatedDuration: string;
  groupSize: string;
}

export interface VocabularyItem {
  word: string;
  definition: string;
  exampleSentence: string;
}

export interface FlashAcademyLink {
  type: "module" | "assessment" | "resource";
  label: string;
  description: string;
}

export interface MockStudent {
  id: string;
  name: string;
  homeLanguage: string;
  yearGroup: YearGroup;
  proficiencyBand: ProficiencyBand;
  readingBand: ProficiencyBand;
  writingBand: ProficiencyBand;
  speakingBand: ProficiencyBand;
  listeningBand: ProficiencyBand;
  vocabCoverage: number;
  grammarStage: string;
  modulesCompleted: number;
  totalModules: number;
  recentFocus: string;
  keyGaps: string[];
}

export const YEAR_GROUP_LABELS: Record<YearGroup, string> = {
  "year-1": "Year 1",
  "year-2": "Year 2",
  "year-3": "Year 3",
  "year-4": "Year 4",
  "year-5": "Year 5",
  "year-6": "Year 6",
  "year-7": "Year 7",
  "year-8": "Year 8",
  "year-9": "Year 9",
  "year-10": "Year 10",
  "year-11": "Year 11",
};

export const SUBJECT_LABELS: Record<Subject, string> = {
  "english-language": "English Language",
  maths: "Maths",
  science: "Science",
  geography: "Geography",
  history: "History",
  "the-arts": "The Arts",
  "design-technology": "Design & Technology",
  citizenship: "Citizenship",
  ict: "ICT",
  pe: "PE",
  general: "General English",
};

export const SKILL_LABELS: Record<SkillFocus, string> = {
  vocabulary: "Vocabulary",
  speaking: "Speaking",
  writing: "Writing",
  reading: "Reading",
  grammar: "Grammar",
  fluency: "Fluency",
};
