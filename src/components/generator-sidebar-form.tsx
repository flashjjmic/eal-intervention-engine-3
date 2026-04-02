"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Sparkles } from "lucide-react";

const YEAR_GROUPS = [
  "Year 1", "Year 2", "Year 3", "Year 4", "Year 5", "Year 6",
  "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13",
];

const PROFICIENCY_LEVELS = [
  { value: "A", label: "A — New to English" },
  { value: "B", label: "B — Early Acquisition" },
  { value: "C", label: "C — Developing Competence" },
  { value: "D", label: "D — Competent" },
  { value: "E", label: "E — Fluent" },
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

export interface GeneratorInputs {
  yearGroup: string;
  proficiency: string;
  subject: string;
  skillFocus: string;
  homeLanguage: string;
  challenge: string;
}

interface GeneratorSidebarFormProps {
  onGenerate: (data: GeneratorInputs) => void;
  isGenerating: boolean;
  initialValues?: Partial<GeneratorInputs>;
}

export function GeneratorSidebarForm({ onGenerate, isGenerating, initialValues }: GeneratorSidebarFormProps) {
  const [yearGroup, setYearGroup] = useState(initialValues?.yearGroup ?? "");
  const [proficiency, setProficiency] = useState(initialValues?.proficiency ?? "");
  const [subject, setSubject] = useState(initialValues?.subject ?? "");
  const [skillFocus, setSkillFocus] = useState(initialValues?.skillFocus ?? "");
  const [homeLanguage, setHomeLanguage] = useState(initialValues?.homeLanguage ?? "");
  const [challenge, setChallenge] = useState(initialValues?.challenge ?? "");

  useEffect(() => {
    if (initialValues) {
      if (initialValues.yearGroup) setYearGroup(initialValues.yearGroup);
      if (initialValues.proficiency) setProficiency(initialValues.proficiency);
      if (initialValues.subject) setSubject(initialValues.subject);
      if (initialValues.skillFocus) setSkillFocus(initialValues.skillFocus);
      if (initialValues.homeLanguage) setHomeLanguage(initialValues.homeLanguage);
      if (initialValues.challenge) setChallenge(initialValues.challenge);
    }
  }, [initialValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ yearGroup, proficiency, subject, skillFocus, homeLanguage, challenge });
  };

  const selectClass =
    "w-full appearance-none rounded-lg border border-fa-border bg-white px-3 py-2.5 pr-9 text-sm text-fa-charcoal outline-none transition-all focus:border-fa-amber focus:ring-2 focus:ring-fa-amber/20";

  const labelClass = "mb-1 block text-xs font-semibold uppercase tracking-wider text-fa-slate";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClass}>Year Group</label>
        <div className="relative">
          <select value={yearGroup} onChange={(e) => setYearGroup(e.target.value)} className={selectClass}>
            <option value="">Select...</option>
            {YEAR_GROUPS.map((yg) => (
              <option key={yg} value={yg}>{yg}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className={labelClass}>English Proficiency Band</label>
        <div className="relative">
          <select value={proficiency} onChange={(e) => setProficiency(e.target.value)} className={selectClass}>
            <option value="">Select...</option>
            {PROFICIENCY_LEVELS.map((pl) => (
              <option key={pl.value} value={pl.value}>{pl.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className={labelClass}>Curriculum Subject</label>
        <div className="relative">
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={selectClass}>
            <option value="">Select...</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className={labelClass}>Skill Focus</label>
        <div className="flex flex-wrap gap-1.5">
          {SKILL_OPTIONS.map((sk) => (
            <button
              key={sk}
              type="button"
              onClick={() => setSkillFocus(sk)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                skillFocus === sk
                  ? "border-fa-amber bg-fa-amber-bg text-fa-amber"
                  : "border-fa-border bg-white text-fa-charcoal hover:border-fa-amber/50"
              }`}
            >
              {sk}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Home Language</label>
        <div className="relative">
          <select value={homeLanguage} onChange={(e) => setHomeLanguage(e.target.value)} className={selectClass}>
            <option value="">Select...</option>
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className={labelClass}>Classroom Challenge</label>
        <textarea
          value={challenge}
          onChange={(e) => setChallenge(e.target.value)}
          placeholder="Describe the challenge you're facing with this learner or group..."
          rows={3}
          className="w-full rounded-lg border border-fa-border bg-white px-3 py-2.5 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-amber focus:ring-2 focus:ring-fa-amber/20"
        />
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {CHALLENGE_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setChallenge(suggestion)}
              className="rounded-full border border-fa-border bg-fa-body px-2.5 py-1 text-[11px] text-fa-slate transition-colors hover:border-fa-amber hover:text-fa-charcoal"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isGenerating}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-fa-navy px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-fa-navy/80 disabled:opacity-60"
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Intervention
          </>
        )}
      </button>
    </form>
  );
}
