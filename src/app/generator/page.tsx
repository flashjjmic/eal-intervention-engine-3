"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { GeneratorSidebarForm, GeneratorInputs } from "@/components/generator-sidebar-form";
import { InterventionResult } from "@/components/intervention-result";
import { buildIntervention, InterventionData } from "@/lib/intervention-data";
import { Sparkles, Library } from "lucide-react";
import Link from "next/link";

function GeneratorContent() {
  const searchParams = useSearchParams();
  const [result, setResult] = useState<InterventionData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationCount, setGenerationCount] = useState(0);

  const initialValues: Partial<GeneratorInputs> = {
    yearGroup: searchParams.get("yearGroup") ?? "",
    proficiency: searchParams.get("proficiency") ?? "",
    subject: searchParams.get("subject") ?? "",
    skillFocus: searchParams.get("skillFocus") ?? "",
    homeLanguage: searchParams.get("homeLanguage") ?? "",
    challenge: searchParams.get("challenge") ?? "",
  };

  const hasInitialParams = !!(
    initialValues.yearGroup || initialValues.proficiency ||
    initialValues.subject || initialValues.skillFocus
  );

  useEffect(() => {
    if (hasInitialParams && generationCount === 0) {
      handleGenerate(initialValues as GeneratorInputs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerate = useCallback(async (data: GeneratorInputs) => {
    setIsGenerating(true);
    setResult(null);

    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    setResult(buildIntervention(data));
    setIsGenerating(false);
    setGenerationCount((c) => c + 1);
  }, []);

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Left sidebar — form */}
      <div data-print-hide className="w-80 shrink-0 overflow-y-auto border-r border-fa-border bg-fa-light-grey/40 p-5">
        <div className="mb-5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-fa-charcoal">
            <Sparkles className="h-4 w-4 text-fa-navy" />
            Intervention Generator
          </h2>
          <p className="mt-1 text-xs text-fa-slate">
            Configure your inputs and generate a tailored EAL intervention.
          </p>
        </div>
        <GeneratorSidebarForm
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
          initialValues={initialValues}
        />
      </div>

      {/* Main content area */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div data-print-hide className="flex items-center justify-between border-b border-fa-border bg-white px-5">
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="flex items-center gap-2 border-b-2 border-transparent px-4 py-3 text-xs font-medium text-fa-slate transition-colors hover:text-fa-charcoal"
            >
              <Library className="h-3.5 w-3.5" />
              Home
            </Link>
            <span className="mx-1 h-5 w-px bg-fa-border" />
            {result ? (
              <span className="border-b-2 border-fa-navy px-4 py-3 text-xs font-medium text-fa-navy">
                {result.title.length > 45 ? result.title.substring(0, 45) + "…" : result.title}
              </span>
            ) : (
              <span className="px-4 py-3 text-xs text-fa-slate">
                No interventions generated yet
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="print-only-content flex-1 overflow-y-auto bg-fa-body">
          {isGenerating ? (
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-fa-navy/20 border-t-fa-navy" />
              <p className="text-sm font-medium text-fa-slate">
                Generating your tailored EAL intervention...
              </p>
              <p className="text-xs text-gray-400">
                Analysing proficiency band, home language transfer patterns, and curriculum alignment
              </p>
            </div>
          ) : result ? (
            <div className="mx-auto max-w-4xl px-6 py-8">
              <InterventionResult result={result} />
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-fa-navy/10">
                <Sparkles className="h-8 w-8 text-fa-navy" />
              </div>
              <h3 className="text-lg font-semibold text-fa-charcoal">
                Ready to generate
              </h3>
              <p className="max-w-md text-sm text-fa-slate">
                Configure the year group, proficiency band, subject and skill focus
                in the left panel, then click &quot;Generate Intervention&quot; to create a
                tailored EAL resource.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function GeneratorPage() {
  return (
    <div className="min-h-screen bg-fa-body">
      <Navbar />
      <Suspense fallback={
        <div className="flex h-[calc(100vh-64px)] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-fa-navy/20 border-t-fa-navy" />
        </div>
      }>
        <GeneratorContent />
      </Suspense>
    </div>
  );
}
