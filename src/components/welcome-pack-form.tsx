"use client";

import { useState } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import type { WelcomePackInputs } from "@/app/welcome-pack/page";

const LANGUAGES = [
  "Polish", "Romanian", "Arabic", "Spanish", "French", "Urdu", "Panjabi",
  "Bengali", "Somali", "Portuguese", "Mandarin", "Tamil", "Gujarati",
  "Turkish", "Pashto", "Lithuanian",
];

const YEAR_GROUPS = [
  "Year 7", "Year 8", "Year 9", "Year 10", "Year 11", "Year 12", "Year 13",
];

interface WelcomePackFormProps {
  onGenerate: (inputs: WelcomePackInputs) => void;
  isGenerating: boolean;
}

export function WelcomePackForm({ onGenerate, isGenerating }: WelcomePackFormProps) {
  const [studentName, setStudentName] = useState("");
  const [yearGroup, setYearGroup] = useState("");
  const [homeLanguage, setHomeLanguage] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [schoolName, setSchoolName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !homeLanguage || !yearGroup) return;
    onGenerate({ studentName, yearGroup, homeLanguage, teacherName, schoolName });
  };

  const inputClass =
    "w-full rounded-lg border border-fa-border bg-white px-3 py-2.5 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-olive focus:ring-2 focus:ring-fa-olive/20";

  const selectClass =
    "w-full appearance-none rounded-lg border border-fa-border bg-white px-3 py-2.5 pr-10 text-sm text-fa-charcoal outline-none transition-all placeholder:text-gray-400 focus:border-fa-olive focus:ring-2 focus:ring-fa-olive/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Student Name *
        </label>
        <input
          type="text"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          placeholder="e.g. Amara Diallo"
          className={inputClass}
          required
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Year Group *
        </label>
        <div className="relative">
          <select value={yearGroup} onChange={(e) => setYearGroup(e.target.value)} className={selectClass} required>
            <option value="">Select year group...</option>
            {YEAR_GROUPS.map((yg) => (
              <option key={yg} value={yg}>{yg}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Home Language *
        </label>
        <div className="relative">
          <select value={homeLanguage} onChange={(e) => setHomeLanguage(e.target.value)} className={selectClass} required>
            <option value="">Select language...</option>
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fa-slate" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          Teacher Name
        </label>
        <input
          type="text"
          value={teacherName}
          onChange={(e) => setTeacherName(e.target.value)}
          placeholder="e.g. Ms. Patel"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-fa-slate">
          School Name
        </label>
        <input
          type="text"
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
          placeholder="e.g. Oakfield Academy"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={isGenerating || !studentName || !homeLanguage || !yearGroup}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-fa-olive px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-fa-olive/25 transition-all hover:bg-fa-olive/90 hover:shadow-xl disabled:opacity-60"
      >
        {isGenerating ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Generate Welcome Pack
          </>
        )}
      </button>
    </form>
  );
}
