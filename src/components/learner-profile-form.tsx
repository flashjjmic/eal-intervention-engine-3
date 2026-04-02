"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import {
  LearnerProfileInputs,
  AVAILABLE_LANGUAGES,
  PROFICIENCY_LEVELS,
  SCHOOL_CONTEXTS,
} from "@/lib/learner-profiles";

const YEAR_GROUPS = [
  "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13",
];

interface LearnerProfileFormProps {
  onGenerate: (inputs: LearnerProfileInputs) => void;
  isGenerating: boolean;
}

export function LearnerProfileForm({ onGenerate, isGenerating }: LearnerProfileFormProps) {
  const [language, setLanguage] = useState("");
  const [proficiencyLevel, setProficiencyLevel] = useState("New to English");
  const [yearGroup, setYearGroup] = useState("Year 7");
  const [schoolContext, setSchoolContext] = useState("UK Secondary School");
  const [writingSample, setWritingSample] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!language) return;
    onGenerate({ language, proficiencyLevel, yearGroup, schoolContext, writingSample });
  };

  const selectClass =
    "w-full appearance-none rounded-lg border border-fa-border bg-white px-3 py-2.5 pr-10 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-navy focus:ring-2 focus:ring-fa-navy/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Home Language *
        </label>
        <div className="relative">
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className={selectClass} required>
            <option value="">Select language...</option>
            {AVAILABLE_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Proficiency Level
        </label>
        <div className="relative">
          <select value={proficiencyLevel} onChange={(e) => setProficiencyLevel(e.target.value)} className={selectClass}>
            {PROFICIENCY_LEVELS.map((level) => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Year Group
        </label>
        <div className="relative">
          <select value={yearGroup} onChange={(e) => setYearGroup(e.target.value)} className={selectClass}>
            {YEAR_GROUPS.map((yg) => (
              <option key={yg} value={yg}>{yg}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          School Context
        </label>
        <div className="relative">
          <select value={schoolContext} onChange={(e) => setSchoolContext(e.target.value)} className={selectClass}>
            {SCHOOL_CONTEXTS.map((ctx) => (
              <option key={ctx} value={ctx}>{ctx}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Writing Sample <span className="font-normal normal-case text-fa-slate/60">(optional)</span>
        </label>
        <textarea
          value={writingSample}
          onChange={(e) => setWritingSample(e.target.value)}
          placeholder="Paste a short writing sample to help identify specific error patterns..."
          rows={3}
          className="w-full rounded-lg border border-fa-border bg-white px-3 py-2.5 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-navy focus:ring-2 focus:ring-fa-navy/20"
        />
      </div>

      <button
        type="submit"
        disabled={isGenerating || !language}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-fa-navy px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fa-navy/25 transition-all hover:bg-fa-navy/90 hover:shadow-xl disabled:opacity-60"
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Learner Profile
          </>
        )}
      </button>
    </form>
  );
}
