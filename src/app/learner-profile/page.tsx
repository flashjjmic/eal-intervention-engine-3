"use client";

import { useState, useCallback, useRef } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Navbar } from "@/components/navbar";
import { LearnerProfileForm } from "@/components/learner-profile-form";
import { ArrowLeft, Download, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getProfile } from "@/lib/learner-profiles";
import type { LearnerProfileInputs } from "@/lib/learner-profiles";
import { generateLearnerProfilePdf } from "@/lib/learner-profile-pdf";

export default function LearnerProfilePage() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [language, setLanguage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const prevUrlRef = useRef<string | null>(null);

  const handleGenerate = useCallback(async (inputs: LearnerProfileInputs) => {
    setIsGenerating(true);
    setLanguage(inputs.language);

    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
    }

    await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

    const profile = getProfile(inputs.language);
    const url = generateLearnerProfilePdf(profile, inputs);
    prevUrlRef.current = url;
    setPdfUrl(url);
    setIsGenerating(false);
  }, []);

  return (
    <div className="min-h-screen bg-fa-body">
      <AnnouncementBar />
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-fa-slate transition-colors hover:text-fa-charcoal"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Intervention Engine
        </Link>

        <div className="mb-8">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-fa-blue-chip px-4 py-1.5 text-sm font-semibold text-fa-blue-chip-text">
            <Users className="h-4 w-4" />
            Personalised Resource
          </div>
          <h1 className="font-heading text-3xl font-bold text-fa-charcoal">
            EAL Learner Profile
          </h1>
          <p className="mt-2 max-w-2xl text-base text-fa-slate">
            Generate a comprehensive language background profile with
            pronunciation guides, grammar transfer insights, and tailored
            classroom strategies.
          </p>
        </div>

        {pdfUrl && (
          <div className="mb-3 flex justify-end">
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = pdfUrl;
                a.download = `Learner_Profile_${language}.pdf`;
                a.click();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-fa-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-fa-navy/90"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* Left: form */}
          <div className="self-start rounded-xl border border-fa-border bg-white p-6">
            <LearnerProfileForm
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right: PDF preview */}
          <div>
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-fa-border bg-white py-32">
                <div className="h-10 w-10 animate-spin rounded-full border-3 border-fa-navy/20 border-t-fa-navy" />
                <p className="text-sm font-medium text-fa-charcoal">
                  Generating learner profile...
                </p>
                <p className="text-xs text-fa-slate">
                  Analysing language transfer patterns and strategies
                </p>
              </div>
            ) : pdfUrl ? (
              <div className="overflow-hidden rounded-xl border border-fa-border bg-white shadow-sm">
                <iframe
                  src={`${pdfUrl}#navpanes=0`}
                  className="h-[850px] w-full"
                  title="Learner Profile"
                />
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-fa-border bg-white">
                <div className="p-8">
                  <Image
                    src="/resources/learner-profile-thumb.svg"
                    alt="Learner Profile Preview"
                    width={400}
                    height={240}
                    unoptimized
                    className="mx-auto w-full max-w-md"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <p className="text-sm text-fa-slate">
                    Select a home language to generate a comprehensive
                    learner profile with teaching strategies.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
