"use client";

import { useState, useCallback, useRef } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Navbar } from "@/components/navbar";
import { WelcomePackForm } from "@/components/welcome-pack-form";
import { ArrowLeft, Backpack, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface WelcomePackInputs {
  studentName: string;
  yearGroup: string;
  homeLanguage: string;
  teacherName: string;
  schoolName: string;
}

export default function WelcomePackPage() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [studentName, setStudentName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const prevUrlRef = useRef<string | null>(null);

  const handleGenerate = useCallback(async (inputs: WelcomePackInputs) => {
    setIsGenerating(true);
    setError(null);
    setStudentName(inputs.studentName);

    if (prevUrlRef.current) {
      URL.revokeObjectURL(prevUrlRef.current);
    }

    try {
      const res = await fetch("http://localhost:8000/stamp-pack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_name: inputs.studentName,
          year_group: inputs.yearGroup,
          home_language: inputs.homeLanguage,
          teacher_name: inputs.teacherName,
        }),
      });

      if (!res.ok) throw new Error(`Generation failed: ${res.status}`);

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      prevUrlRef.current = url;
      setPdfUrl(url);
    } catch {
      setError(
        "Could not generate the welcome pack. Make sure the backend is running:\n  cd eal-engine && uvicorn api.main:app --reload --port 8000"
      );
    } finally {
      setIsGenerating(false);
    }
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
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-fa-bg-green px-4 py-1.5 text-sm font-semibold text-fa-olive">
            <Backpack className="h-4 w-4" />
            Personalised Resource
          </div>
          <h1 className="font-heading text-3xl font-bold text-fa-charcoal">
            EAL Welcome Pack
          </h1>
          <p className="mt-2 max-w-2xl text-base text-fa-slate">
            Enter the student&apos;s details and we&apos;ll generate a
            personalised 30-page EAL Welcome Pack ready to print and hand out.
          </p>
        </div>

        {pdfUrl && (
          <div className="mb-3 flex justify-end">
            <button
              onClick={() => {
                const a = document.createElement("a");
                a.href = pdfUrl;
                a.download = `EAL_Welcome_Pack_${studentName.replace(/\s+/g, "_")}.pdf`;
                a.click();
              }}
              className="inline-flex items-center gap-2 rounded-full bg-fa-olive px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-fa-olive/90"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* Left: form */}
          <div className="self-start rounded-xl border border-fa-border bg-white p-6">
            <WelcomePackForm
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right: PDF preview */}
          <div>
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-fa-border bg-white py-32">
                <div className="h-10 w-10 animate-spin rounded-full border-3 border-fa-olive/20 border-t-fa-olive" />
                <p className="text-sm font-medium text-fa-charcoal">
                  Generating personalised welcome pack...
                </p>
                <p className="text-xs text-fa-slate">
                  This may take a few seconds
                </p>
              </div>
            ) : error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
                <p className="whitespace-pre-line text-sm text-red-700">
                  {error}
                </p>
              </div>
            ) : pdfUrl ? (
              <div className="overflow-hidden rounded-xl border border-fa-border bg-white shadow-sm">
                <iframe
                  src={`${pdfUrl}#navpanes=0`}
                  className="h-[850px] w-full"
                  title="EAL Welcome Pack"
                />
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-fa-border bg-white">
                <div className="p-8">
                  <Image
                    src="/welcome-pack-preview.svg"
                    alt="EAL Welcome Pack Preview"
                    width={800}
                    height={600}
                    className="w-full"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <p className="text-sm text-fa-slate">
                    Fill in the student&apos;s details to generate a personalised
                    welcome pack.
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
