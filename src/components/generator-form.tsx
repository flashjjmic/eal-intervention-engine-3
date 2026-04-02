"use client";

import { useState } from "react";
import { ChevronDown, Lightbulb, Sparkles } from "lucide-react";

const YEAR_GROUPS = [
  "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6",
  "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13",
];

const PROFICIENCY_LEVELS = [
  { value: "A", label: "Band A — New to English" },
  { value: "B", label: "Band B — Early Acquisition" },
  { value: "C", label: "Band C — Developing Competence" },
  { value: "D", label: "Band D — Competent" },
  { value: "E", label: "Band E — Fluent" },
];

const SUBJECTS = [
  "English Language", "Maths", "Science", "Geography", "History",
  "The Arts", "Design & Technology", "Citizenship", "ICT", "PE", "General English",
];

const SKILL_OPTIONS = [
  "Vocabulary", "Speaking", "Writing", "Reading", "Grammar", "Fluency",
];

const LANGUAGES = [
  "Polish", "Romanian", "Arabic", "Spanish", "French", "Urdu", "Panjabi",
  "Bengali", "Somali", "Portuguese", "Mandarin", "Tamil", "Gujarati",
  "Turkish", "Pashto", "Lithuanian",
];

const CHALLENGE_SUGGESTIONS = [
  "Pupil struggles to write more than one sentence independently",
  "Pupil cannot access curriculum texts independently",
  "Pupil is reluctant to speak in class",
  "Pupil confuses tenses when writing",
  "Pupil struggles with subject-specific vocabulary in Science",
  "Pupil finds it hard to follow multi-step instructions",
];

interface GeneratorFormProps {
  onGenerate: (data: {
    yearGroup: string;
    proficiency: string;
    subject: string;
    skillFocus: string;
    homeLanguage: string;
    challenge: string;
  }) => void;
  isGenerating: boolean;
}

export function GeneratorForm({ onGenerate, isGenerating }: GeneratorFormProps) {
  const [yearGroup, setYearGroup] = useState("");
  const [proficiency, setProficiency] = useState("");
  const [subject, setSubject] = useState("");
  const [skillFocus, setSkillFocus] = useState("");
  const [homeLanguage, setHomeLanguage] = useState("");
  const [challenge, setChallenge] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ yearGroup, proficiency, subject, skillFocus, homeLanguage, challenge });
  };

  const selectClass =
    "w-full appearance-none rounded-lg border border-fa-border bg-white px-4 py-3 pr-10 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-amber focus:ring-2 focus:ring-fa-amber/20";

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-fa-border bg-white p-6 shadow-lg shadow-gray-200/60">
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
              Year Group
            </label>
            <div className="relative">
              <select value={yearGroup} onChange={(e) => setYearGroup(e.target.value)} className={selectClass}>
                <option value="">Select Year Group</option>
                {YEAR_GROUPS.map((yg) => (
                  <option key={yg} value={yg}>{yg}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
              English Proficiency
            </label>
            <div className="relative">
              <select value={proficiency} onChange={(e) => setProficiency(e.target.value)} className={selectClass}>
                <option value="">Proficiency Level</option>
                {PROFICIENCY_LEVELS.map((pl) => (
                  <option key={pl.value} value={pl.value}>{pl.label}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
              Subject Area
            </label>
            <div className="relative">
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className={selectClass}>
                <option value="">Select Subject</option>
                {SUBJECTS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
              Skill Focus
            </label>
            <div className="relative">
              <select value={skillFocus} onChange={(e) => setSkillFocus(e.target.value)} className={selectClass}>
                <option value="">Select Focus</option>
                {SKILL_OPTIONS.map((sk) => (
                  <option key={sk} value={sk}>{sk}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
            Home Language
          </label>
          <div className="relative">
            <select value={homeLanguage} onChange={(e) => setHomeLanguage(e.target.value)} className={selectClass}>
              <option value="">Select Language</option>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-fa-charcoal">
            Classroom Challenge
          </label>
          <textarea
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            placeholder="Describe the challenge you're facing with this learner or group..."
            rows={3}
            className="w-full rounded-lg border border-fa-border bg-white px-4 py-3 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-amber focus:ring-2 focus:ring-fa-amber/20"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {CHALLENGE_SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setChallenge(suggestion)}
                className="rounded-full border border-fa-border bg-fa-body px-3 py-1.5 text-xs text-fa-slate transition-colors hover:border-fa-amber hover:text-fa-charcoal"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-fa-slate">
            <Lightbulb className="h-4 w-4 text-fa-amber-light" />
            Detailed inputs generate better resources
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="inline-flex items-center gap-2 rounded-full bg-fa-navy px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-fa-navy/80 disabled:opacity-60"
          >
            {isGenerating ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-white" />
                Generate Intervention
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
