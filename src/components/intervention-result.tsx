"use client";

import {
  BookOpen,
  GraduationCap,
  Lightbulb,
  Download,
  Check,
  Globe,
  Clock,
  Users,
  Target,
  AlertTriangle,
  ClipboardList,
  PenLine,
  MessageCircle,
  CheckSquare,
} from "lucide-react";
import type { InterventionData } from "@/lib/intervention-data";

interface InterventionResultProps {
  result: InterventionData;
}

export function InterventionResult({ result }: InterventionResultProps) {
  return (
    <div className="fade-in space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-fa-bg-green px-3 py-1 text-xs font-semibold text-fa-olive">
            <Check className="h-3 w-3" />
            Generated
          </div>
          <h2 className="font-heading text-2xl font-bold text-fa-charcoal">
            {result.title}
          </h2>
          <p className="mt-1 text-sm text-fa-slate">{result.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-fa-slate">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {result.estimatedDuration}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {result.groupSize}</span>
          </div>
        </div>
        <button
          onClick={() => window.print()}
          data-print-hide
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-fa-navy px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-fa-navy/80"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </button>
      </div>

      {/* Overview */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-2 text-base font-semibold text-fa-charcoal">Overview</h3>
        <p className="leading-relaxed text-fa-slate">{result.overview}</p>
      </div>

      {/* Band context */}
      <div className="rounded-xl border-l-4 border-fa-amber bg-fa-amber-bg/50 p-5">
        <p className="text-sm font-medium text-fa-amber">{result.bandContext}</p>
      </div>

      {/* Learning objectives */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <Target className="h-5 w-5 text-fa-navy" />
          Learning Objectives
        </h3>
        <ul className="space-y-2">
          {result.learningObjectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-fa-slate">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-fa-olive" />
              {obj}
            </li>
          ))}
        </ul>
      </div>

      {/* Home Language Transfer Insights */}
      <div className="rounded-xl border border-fa-periwinkle/30 bg-fa-bg-blue/30 p-6">
        <h3 className="mb-1 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <Globe className="h-5 w-5 text-fa-periwinkle" />
          {result.homeLanguageInsights.language} Speaker — Home Language Insights
        </h3>
        <p className="mb-5 text-sm leading-relaxed text-fa-slate">{result.homeLanguageInsights.summary}</p>

        {/* Grammar transfers */}
        <h4 className="mb-3 text-sm font-semibold text-fa-charcoal">Common Grammar Transfer Errors</h4>
        <div className="space-y-4">
          {result.homeLanguageInsights.grammarTransfers.map((g, i) => (
            <div key={i} className="rounded-xl border border-fa-border bg-white p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fa-periwinkle/15 text-xs font-bold text-fa-periwinkle">{i + 1}</span>
                <span className="text-sm font-semibold text-fa-charcoal">{g.title}</span>
              </div>
              <div className="mb-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg bg-red-50 px-3 py-2">
                  <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-red-500">Incorrect</span>
                  <p className="text-sm text-red-700">{g.incorrect}</p>
                </div>
                <div className="rounded-lg bg-green-50 px-3 py-2">
                  <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wider text-green-600">Correct</span>
                  <p className="text-sm text-green-800">{g.correct}</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-fa-slate"><strong className="text-fa-charcoal">Intervention:</strong> {g.explanation}</p>
            </div>
          ))}
        </div>

        {/* Pronunciation */}
        {result.homeLanguageInsights.pronunciationNotes.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-3 text-sm font-semibold text-fa-charcoal">Pronunciation Notes</h4>
            <div className="space-y-2">
              {result.homeLanguageInsights.pronunciationNotes.map((p, i) => (
                <div key={i} className="rounded-lg bg-white p-3 text-sm">
                  <span className="font-semibold text-fa-charcoal">{p.sound}:</span>{" "}
                  <span className="text-fa-slate">{p.example}</span>
                  <p className="mt-1 text-xs text-fa-olive"><Lightbulb className="mr-1 inline h-3 w-3" />{p.tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Classroom strategies */}
        <div className="mt-5">
          <h4 className="mb-3 text-sm font-semibold text-fa-charcoal">Classroom Strategies for {result.homeLanguageInsights.language} Speakers</h4>
          <ul className="space-y-2">
            {result.homeLanguageInsights.classroomStrategies.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-fa-slate">
                <span className="mt-0.5 text-fa-periwinkle">•</span> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Cultural notes */}
        {result.homeLanguageInsights.culturalNotes.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-3 text-sm font-semibold text-fa-charcoal">Cultural Awareness</h4>
            <ul className="space-y-2">
              {result.homeLanguageInsights.culturalNotes.map((n, i) => (
                <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-fa-slate">
                  <span className="mt-0.5 text-fa-amber">•</span> {n}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Teacher Instructions */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <ClipboardList className="h-5 w-5 text-fa-navy" />
          Teacher Instructions
        </h3>

        <h4 className="mb-2 text-sm font-semibold text-fa-charcoal">Preparation</h4>
        <ul className="mb-5 space-y-1.5">
          {result.teacherInstructions.preparation.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-fa-slate">
              <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fa-slate/50" /> {p}
            </li>
          ))}
        </ul>

        <h4 className="mb-2 text-sm font-semibold text-fa-charcoal">Materials Needed</h4>
        <ul className="mb-5 space-y-1">
          {result.teacherInstructions.materialsNeeded.map((m, i) => (
            <li key={i} className="text-sm text-fa-slate">• {m}</li>
          ))}
        </ul>

        <h4 className="mb-3 text-sm font-semibold text-fa-charcoal">Session Structure</h4>
        <div className="space-y-3">
          {result.teacherInstructions.sessionStructure.map((s, i) => (
            <div key={i} className="rounded-lg border border-fa-border p-4">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm font-semibold text-fa-charcoal">{s.phase}</span>
                <span className="rounded-full bg-fa-light-grey px-2.5 py-0.5 text-[11px] font-medium text-fa-slate">{s.duration}</span>
              </div>
              <p className="text-xs leading-relaxed text-fa-slate">{s.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Vocabulary */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <BookOpen className="h-5 w-5 text-fa-amber" />
          Key Vocabulary
        </h3>
        <div className="overflow-hidden rounded-lg border border-fa-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-fa-light-grey">
                <th className="px-4 py-2.5 text-left font-semibold text-fa-charcoal">Word</th>
                <th className="px-4 py-2.5 text-left font-semibold text-fa-charcoal">Definition</th>
                <th className="hidden px-4 py-2.5 text-left font-semibold text-fa-charcoal md:table-cell">Example</th>
                {result.vocabulary[0]?.polishTranslation && (
                  <th className="hidden px-4 py-2.5 text-left font-semibold text-fa-charcoal lg:table-cell">Home Language</th>
                )}
              </tr>
            </thead>
            <tbody>
              {result.vocabulary.map((v, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                  <td className="px-4 py-2.5 font-semibold text-fa-charcoal">{v.word}</td>
                  <td className="px-4 py-2.5 text-fa-slate">{v.definition}</td>
                  <td className="hidden px-4 py-2.5 italic text-fa-slate md:table-cell">{v.example}</td>
                  {v.polishTranslation && (
                    <td className="hidden px-4 py-2.5 text-fa-periwinkle lg:table-cell">{v.polishTranslation}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sentence Scaffolds */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-4 text-base font-semibold text-fa-charcoal">Sentence Scaffolds</h3>
        <div className="space-y-2">
          {result.sentenceScaffolds.map((s, i) => (
            <div key={i} className="flex items-start gap-3 rounded-lg bg-fa-amber-bg/50 px-4 py-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fa-amber/20 text-xs font-bold text-fa-amber">{i + 1}</span>
              <p className="text-sm font-medium text-fa-charcoal">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Student Activities */}
      {result.studentActivities.map((activity, actIdx) => (
        <div key={actIdx} className="rounded-xl border-2 border-fa-navy/20 bg-white p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <h3 className="flex items-center gap-2 text-base font-semibold text-fa-charcoal">
              <PenLine className="h-5 w-5 text-fa-navy" />
              {activity.title}
            </h3>
            <span className="shrink-0 rounded-full bg-fa-light-grey px-2.5 py-0.5 text-[11px] font-medium text-fa-slate">{activity.duration}</span>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-fa-slate">{activity.instructions}</p>

          {activity.steps.length > 0 && (
            <div className="mb-4 space-y-1.5">
              {activity.steps.map((step, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-fa-charcoal">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-fa-navy/10 text-[10px] font-bold text-fa-navy">{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
          )}

          {activity.worksheet && (
            <div className="rounded-lg border border-dashed border-fa-border bg-fa-body p-5">
              <h4 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fa-navy">
                <ClipboardList className="h-3.5 w-3.5" />
                Student Worksheet
              </h4>
              <div className="space-y-1">
                {activity.worksheet.map((line, i) => (
                  <p key={i} className={`text-sm ${line === "" ? "h-2" : line.startsWith("ANSWER KEY") || line.startsWith("SECTION") || line.startsWith("SELF-CHECK") || line.startsWith("MY WEEK") ? "mt-3 font-bold text-fa-charcoal" : line.startsWith("☐") ? "text-fa-charcoal" : "text-fa-slate"}`}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Differentiation */}
      <div className="rounded-xl border border-fa-olive/30 bg-fa-bg-green/50 p-6">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <GraduationCap className="h-5 w-5 text-fa-olive" />
          Differentiation
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-fa-olive">Support (lower band)</h4>
            <ul className="space-y-2">
              {result.differentiation.support.map((s, i) => (
                <li key={i} className="text-xs leading-relaxed text-fa-slate">• {s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-fa-navy">Stretch (higher band)</h4>
            <ul className="space-y-2">
              {result.differentiation.stretch.map((s, i) => (
                <li key={i} className="text-xs leading-relaxed text-fa-slate">• {s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Teacher Tips */}
      <div className="rounded-xl border border-fa-amber/30 bg-fa-amber-bg/30 p-6">
        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <MessageCircle className="h-5 w-5 text-fa-amber" />
          Teacher Tips
        </h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {result.teacherTips.map((tip, i) => {
            const colonIdx = tip.indexOf(": ");
            const hasLabel = colonIdx > 0 && colonIdx < 40;
            const label = hasLabel ? tip.slice(0, colonIdx) : null;
            const body = hasLabel ? tip.slice(colonIdx + 2) : tip;
            return (
              <div key={i} className="rounded-xl border border-fa-amber/15 bg-white p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 shrink-0 text-fa-amber" />
                  {label && <span className="text-xs font-bold uppercase tracking-wider text-fa-amber">{label}</span>}
                </div>
                <p className="text-xs leading-relaxed text-fa-slate">{body}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assessment Guidance */}
      <div className="rounded-xl border border-fa-border bg-white p-6">
        <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-fa-charcoal">
          <AlertTriangle className="h-5 w-5 text-fa-periwinkle" />
          Assessment Guidance
        </h3>
        <div className="space-y-3">
          {result.assessmentGuidance.map((a, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fa-periwinkle/10 text-xs font-bold text-fa-periwinkle">{i + 1}</span>
                {i < result.assessmentGuidance.length - 1 && (
                  <div className="mt-1 h-full w-px bg-fa-border" />
                )}
              </div>
              <p className="pb-3 text-sm leading-relaxed text-fa-slate">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
