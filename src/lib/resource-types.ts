import { SkillFocus, Subject } from "./types";

export type ResourceCategory =
  | "teaching-resources"
  | "graphic-organisers"
  | "assessment";

export interface ResourceType {
  id: string;
  title: string;
  description: string;
  category: ResourceCategory;
  icon: string;
  iconBg: string;
  iconColor: string;
  featured?: boolean;
  defaultSkill: SkillFocus;
  defaultSubject?: Subject;
  tags: string[];
}

export const RESOURCE_CATEGORIES: {
  id: ResourceCategory;
  label: string;
  description: string;
}[] = [
  {
    id: "teaching-resources",
    label: "Teaching Resources",
    description: "Select a resource and start creating.",
  },
  {
    id: "graphic-organisers",
    label: "Graphic Organisers",
    description: "Choose an organiser and start creating.",
  },
  {
    id: "assessment",
    label: "Assessment Tools",
    description: "Pick an assessment tool and start creating.",
  },
];

export const RESOURCE_TYPES: ResourceType[] = [
  // ── Learner Profile (special) ───────────────────
  {
    id: "learner-profile",
    title: "Learner Profile",
    description:
      "Generate a comprehensive linguistic profile with pronunciation, grammar, and vocabulary challenges based on a learner's first language.",
    category: "teaching-resources",
    icon: "👤",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    featured: true,
    defaultSkill: "vocabulary",
    tags: ["L1 transfer", "pronunciation", "grammar", "cultural notes"],
  },
  {
    id: "welcome-pack",
    title: "New Arrivals Welcome Pack",
    description:
      "Generate a personalised bilingual welcome pack with essential school vocabulary, phrases, and survival language in the learner's home language and English.",
    category: "teaching-resources",
    icon: "🎒",
    iconBg: "bg-fa-bg-green",
    iconColor: "text-fa-olive",
    featured: true,
    defaultSkill: "vocabulary",
    tags: ["new arrivals", "welcome", "bilingual", "survival language"],
  },
  // ── Teaching Resources ──────────────────────────
  {
    id: "vocabulary-builder",
    title: "Vocabulary Builder",
    description:
      "Generate a vocabulary activity with tiered word lists, definitions, example sentences and practice exercises aligned to proficiency band.",
    category: "teaching-resources",
    icon: "📚",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    featured: true,
    defaultSkill: "vocabulary",
    tags: ["Tier 2", "Tier 3", "word lists"],
  },
  {
    id: "sentence-scaffolds",
    title: "Sentence Scaffolds",
    description:
      "Create differentiated sentence starters, frames and model paragraphs to support EAL learners in structuring their writing.",
    category: "teaching-resources",
    icon: "✍️",
    iconBg: "bg-fa-bg-peach",
    iconColor: "text-fa-coral",
    featured: true,
    defaultSkill: "writing",
    tags: ["sentence frames", "writing support"],
  },
  {
    id: "speaking-activity",
    title: "Speaking & Listening",
    description:
      "Generate structured speaking activities including talk partners, discussion prompts and oral rehearsal tasks for EAL learners.",
    category: "teaching-resources",
    icon: "🗣️",
    iconBg: "bg-fa-bg-green",
    iconColor: "text-fa-olive",
    defaultSkill: "speaking",
    tags: ["oracy", "discussion", "talk partners"],
  },
  {
    id: "reading-comprehension",
    title: "Reading Comprehension",
    description:
      "Create a guided reading activity with pre-teaching vocabulary, comprehension questions and text-level scaffolds.",
    category: "teaching-resources",
    icon: "📖",
    iconBg: "bg-fa-bg-yellow",
    iconColor: "text-fa-amber",
    defaultSkill: "reading",
    tags: ["guided reading", "comprehension"],
  },
  {
    id: "grammar-focus",
    title: "Grammar Focus",
    description:
      "Generate targeted grammar activities covering tenses, sentence structures, and conventions matched to the learner's proficiency stage.",
    category: "teaching-resources",
    icon: "🔤",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    defaultSkill: "grammar",
    tags: ["tenses", "sentence structure"],
  },
  {
    id: "fluency-booster",
    title: "Fluency Booster",
    description:
      "Create fluency-building tasks including collocations, idioms, and natural phrasing exercises for more advanced EAL learners.",
    category: "teaching-resources",
    icon: "⚡",
    iconBg: "bg-fa-bg-yellow",
    iconColor: "text-fa-amber",
    defaultSkill: "fluency",
    tags: ["collocations", "idioms", "natural English"],
  },
  {
    id: "gcse-exam-prep",
    title: "GCSE Exam Prep",
    description:
      "Generate exam-style activities aligned to GCSE English Language and Literature, with vocabulary support and writing frames.",
    category: "teaching-resources",
    icon: "🎓",
    iconBg: "bg-fa-bg-green",
    iconColor: "text-fa-olive",
    featured: true,
    defaultSkill: "writing",
    defaultSubject: "english-language",
    tags: ["GCSE", "KS4", "exam skills"],
  },
  {
    id: "cross-curricular",
    title: "Cross-Curricular Vocab",
    description:
      "Build subject-specific vocabulary resources for Science, Geography, History and other curriculum areas to support EAL access.",
    category: "teaching-resources",
    icon: "🌐",
    iconBg: "bg-fa-bg-peach",
    iconColor: "text-fa-coral",
    defaultSkill: "vocabulary",
    defaultSubject: "science",
    tags: ["subject vocabulary", "curriculum access"],
  },

  // ── Graphic Organisers ──────────────────────────
  {
    id: "kwl-chart",
    title: "KWL Chart",
    description:
      "Generate an EAL-adapted KWL chart to help learners organise what they Know, Want to know, and have Learned with language scaffolds.",
    category: "graphic-organisers",
    icon: "📋",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    featured: true,
    defaultSkill: "reading",
    tags: ["prior knowledge", "metacognition"],
  },
  {
    id: "frayer-model",
    title: "Frayer Model",
    description:
      "Create a Frayer Model organiser to deepen vocabulary understanding through definitions, characteristics, examples and non-examples.",
    category: "graphic-organisers",
    icon: "🔲",
    iconBg: "bg-fa-bg-yellow",
    iconColor: "text-fa-amber",
    defaultSkill: "vocabulary",
    tags: ["word meaning", "definitions"],
  },
  {
    id: "concept-map",
    title: "Concept Map",
    description:
      "Generate a concept map that helps EAL learners visually organise and connect ideas with bilingual labelling options.",
    category: "graphic-organisers",
    icon: "🗺️",
    iconBg: "bg-fa-bg-green",
    iconColor: "text-fa-olive",
    defaultSkill: "vocabulary",
    tags: ["visual learning", "connections"],
  },
  {
    id: "t-chart",
    title: "T-Chart",
    description:
      "Create a T-Chart for comparing and contrasting two ideas, with sentence stems and vocabulary support for EAL learners.",
    category: "graphic-organisers",
    icon: "📊",
    iconBg: "bg-fa-bg-peach",
    iconColor: "text-fa-coral",
    defaultSkill: "writing",
    tags: ["compare", "contrast"],
  },
  {
    id: "word-wall",
    title: "Word Wall",
    description:
      "Generate a structured word wall with categorised vocabulary, visual cues and pronunciation guides for classroom display.",
    category: "graphic-organisers",
    icon: "🧱",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    defaultSkill: "vocabulary",
    tags: ["display", "visual vocab"],
  },
  {
    id: "sequence-of-events",
    title: "Sequence of Events",
    description:
      "Create a sequencing organiser that helps EAL learners arrange events with temporal connectives and transition vocabulary.",
    category: "graphic-organisers",
    icon: "🔢",
    iconBg: "bg-fa-bg-yellow",
    iconColor: "text-fa-amber",
    defaultSkill: "writing",
    tags: ["chronological", "connectives"],
  },

  // ── Assessment Tools ────────────────────────────
  {
    id: "exit-ticket",
    title: "Exit Ticket",
    description:
      "Generate a quick formative assessment with scaffolded questions to check EAL learner understanding at the end of a lesson.",
    category: "assessment",
    icon: "🎫",
    iconBg: "bg-fa-bg-green",
    iconColor: "text-fa-olive",
    featured: true,
    defaultSkill: "reading",
    tags: ["formative", "quick check"],
  },
  {
    id: "self-assessment",
    title: "Self-Assessment",
    description:
      "Create a learner-friendly self-assessment with can-do statements aligned to proficiency bands and skill areas.",
    category: "assessment",
    icon: "✅",
    iconBg: "bg-fa-bg-blue",
    iconColor: "text-fa-periwinkle",
    defaultSkill: "fluency",
    tags: ["reflection", "can-do statements"],
  },
  {
    id: "proficiency-check",
    title: "Proficiency Check",
    description:
      "Generate a short diagnostic activity to help identify a learner's current proficiency band across reading, writing, speaking and listening.",
    category: "assessment",
    icon: "📈",
    iconBg: "bg-fa-bg-peach",
    iconColor: "text-fa-coral",
    defaultSkill: "reading",
    tags: ["diagnostic", "placement"],
  },
  {
    id: "vocabulary-quiz",
    title: "Vocabulary Quiz",
    description:
      "Create a vocabulary assessment with multiple-choice, matching and sentence completion tasks tailored to the learner's band.",
    category: "assessment",
    icon: "❓",
    iconBg: "bg-fa-bg-yellow",
    iconColor: "text-fa-amber",
    defaultSkill: "vocabulary",
    tags: ["quiz", "word knowledge"],
  },
];

export const SUBJECT_ESSENTIALS: {
  label: string;
  icon: string;
  subject: Subject;
}[] = [
  { label: "English", icon: "📝", subject: "english-language" },
  { label: "Science", icon: "🔬", subject: "science" },
  { label: "Maths", icon: "🔢", subject: "maths" },
  { label: "Geography", icon: "🌍", subject: "geography" },
  { label: "History", icon: "📜", subject: "history" },
  { label: "The Arts", icon: "🎨", subject: "the-arts" },
  { label: "D&T", icon: "⚙️", subject: "design-technology" },
  { label: "Citizenship", icon: "🏛️", subject: "citizenship" },
];
