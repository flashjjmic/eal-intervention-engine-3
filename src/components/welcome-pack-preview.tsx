"use client";

import { Stamp, Check } from "lucide-react";
import Image from "next/image";
import type { WelcomePackInputs } from "@/app/welcome-pack/page";

interface WelcomePackPreviewProps {
  inputs: WelcomePackInputs;
  onStampPdf: () => void;
  isStamping: boolean;
}

export function WelcomePackPreview({ inputs, onStampPdf, isStamping }: WelcomePackPreviewProps) {
  return (
    <div className="fade-in space-y-5">
      {/* Preview card */}
      <div className="overflow-hidden rounded-xl border border-fa-border bg-white">
        <Image
          src="/welcome-pack-preview.svg"
          alt="EAL Welcome Pack"
          width={800}
          height={600}
          className="w-full"
        />
      </div>

      {/* Stamping details */}
      <div className="rounded-xl border border-fa-border bg-white p-5">
        <h3 className="mb-4 text-sm font-semibold text-fa-charcoal">
          The following details will be stamped onto the PDF:
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Detail label="Student Name" value={inputs.studentName} />
          <Detail label="Year Group" value={inputs.yearGroup} />
          <Detail label="Home Language" value={inputs.homeLanguage} />
          <Detail label="Teacher / Tutor" value={inputs.teacherName || "—"} />
          {inputs.schoolName && <Detail label="School" value={inputs.schoolName} />}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            onClick={onStampPdf}
            disabled={isStamping}
            className="inline-flex items-center gap-2 rounded-full bg-fa-olive px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-fa-olive/90 disabled:opacity-60"
          >
            {isStamping ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Stamping PDF...
              </>
            ) : (
              <>
                <Stamp className="h-4 w-4" />
                Download Stamped PDF
              </>
            )}
          </button>
          <p className="text-xs text-fa-slate">
            All 30 pages preserved — only the cover page is personalised
          </p>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-fa-olive" />
      <div>
        <p className="text-xs text-fa-slate">{label}</p>
        <p className="text-sm font-semibold text-fa-charcoal">{value}</p>
      </div>
    </div>
  );
}
