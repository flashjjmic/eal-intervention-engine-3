"use client";

import { useRouter } from "next/navigation";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Navbar } from "@/components/navbar";
import { GeneratorForm } from "@/components/generator-form";
import { Sidebar } from "@/components/sidebar";
import { ResourceLibrary } from "@/components/resource-library";

export default function HomePage() {
  const router = useRouter();

  const handleGenerate = (data: {
    yearGroup: string;
    proficiency: string;
    subject: string;
    skillFocus: string;
    homeLanguage: string;
    challenge: string;
  }) => {
    const params = new URLSearchParams();
    if (data.yearGroup) params.set("yearGroup", data.yearGroup);
    if (data.proficiency) params.set("proficiency", data.proficiency);
    if (data.subject) params.set("subject", data.subject);
    if (data.skillFocus) params.set("skillFocus", data.skillFocus);
    if (data.homeLanguage) params.set("homeLanguage", data.homeLanguage);
    if (data.challenge) params.set("challenge", data.challenge);
    router.push(`/generator?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-fa-body">
      <AnnouncementBar />
      <Navbar />

      {/* Hero + Generator */}
      <section className="bg-white pb-12 pt-12 lg:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
            {/* Left — heading + form */}
            <div>
              {/* Headline */}
              <h1 className="font-heading mb-4 text-4xl font-extrabold leading-tight tracking-tight text-fa-charcoal lg:text-[2.75rem]">
                Generate personalised{" "}
                <span className="text-fa-navy">
                  EAL interventions in seconds
                </span>
              </h1>

              <p className="mb-8 max-w-xl text-base leading-relaxed text-fa-slate">
                Select your classroom parameters below. Our engine uses pedagogical
                best practices to generate structured intervention plans tailored to
                your students&apos; specific needs.
              </p>

              {/* Generator form */}
              <GeneratorForm onGenerate={handleGenerate} isGenerating={false} />
            </div>

            {/* Right — sidebar */}
            <aside className="hidden lg:block">
              <Sidebar />
            </aside>
          </div>
        </div>
      </section>

      {/* Resource Library */}
      <ResourceLibrary />

      {/* Footer */}
      <footer className="border-t border-fa-border bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <p className="text-xs text-fa-slate">
            &copy; {new Date().getFullYear()} Learning Labs Ltd. FlashAcademy&reg; is an
            award-winning English language learning and digital assessment platform.
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Concept prototype — EAL Intervention Engine 3.0
          </p>
        </div>
      </footer>
    </div>
  );
}
