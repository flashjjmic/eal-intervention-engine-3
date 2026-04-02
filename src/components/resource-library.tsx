import Link from "next/link";
import Image from "next/image";
import { ArrowRight, LayoutGrid } from "lucide-react";

interface ResourceCard {
  id: string;
  title: string;
  description: string;
  tags: { label: string; color: "amber" | "blue" | "green" | "purple" | "pink" | "teal" }[];
  href: string;
  image: string;
}

const TAG_STYLES: Record<string, string> = {
  amber: "bg-fa-amber-bg text-fa-amber",
  blue: "bg-fa-blue-chip text-fa-blue-chip-text",
  green: "bg-fa-bg-green text-fa-olive",
  purple: "bg-purple-100 text-purple-700",
  pink: "bg-pink-100 text-pink-700",
  teal: "bg-teal-100 text-teal-700",
};

const RESOURCES: ResourceCard[] = [
  {
    id: "welcome-pack",
    title: "EAL Welcome Pack",
    description:
      "A 30-page personalised welcome pack for new EAL arrivals, covering key vocabulary, classroom language, and essential school phrases.",
    tags: [
      { label: "Secondary", color: "amber" },
      { label: "New Arrivals", color: "green" },
    ],
    href: "/welcome-pack",
    image: "/resources/welcome-pack-thumb.svg",
  },
  {
    id: "gcse-lit",
    title: "GCSE English Literature Revision",
    description:
      "Bilingual revision guides for set texts including key quotations, character analysis, and theme breakdowns with home language glossaries.",
    tags: [
      { label: "GCSE", color: "purple" },
      { label: "English", color: "blue" },
      { label: "Bilingual", color: "green" },
    ],
    href: "#",
    image: "/resources/gcse-lit-thumb.svg",
  },
  {
    id: "learner-profiles",
    title: "EAL Learner Profiles",
    description:
      "Comprehensive learner profiles capturing proficiency bands, home language background, prior schooling, and personalised targets aligned to the Bell Foundation framework.",
    tags: [
      { label: "All Stages", color: "blue" },
      { label: "Assessment", color: "pink" },
    ],
    href: "/learner-profile",
    image: "/resources/learner-profile-thumb.svg",
  },
  {
    id: "phonics-bridge",
    title: "Phonics Bridge: Phase 5 Support Pack",
    description:
      "EAL-adapted phonics activities targeting grapheme-phoneme correspondences that are particularly challenging for speakers of other languages.",
    tags: [
      { label: "KS1/KS2", color: "amber" },
      { label: "Phonics", color: "blue" },
    ],
    href: "#",
    image: "/resources/phonics-thumb.svg",
  },
  {
    id: "maths-vocab",
    title: "Maths Key Vocabulary Cards",
    description:
      "Visual vocabulary cards for essential maths terminology with definitions, worked examples, and translations in the student's home language.",
    tags: [
      { label: "KS3/KS4", color: "blue" },
      { label: "Maths", color: "amber" },
      { label: "Bilingual", color: "green" },
    ],
    href: "#",
    image: "/resources/maths-vocab-thumb.svg",
  },
  {
    id: "science-safety",
    title: "Science Lab Safety — Bilingual",
    description:
      "Bilingual lab safety instructions and key vocabulary for practical science lessons, ensuring EAL students can participate safely from day one.",
    tags: [
      { label: "KS3/KS4", color: "teal" },
      { label: "Science", color: "blue" },
    ],
    href: "#",
    image: "/resources/science-safety-thumb.svg",
  },
  {
    id: "new-arrival-assessment",
    title: "New Arrival Assessment Pack",
    description:
      "Initial assessment activities for listening, speaking, reading, and writing — mapped to Bell Foundation proficiency bands for accurate baseline setting.",
    tags: [
      { label: "All Years", color: "pink" },
      { label: "Assessment", color: "blue" },
    ],
    href: "#",
    image: "/resources/new-arrival-thumb.svg",
  },
  {
    id: "visual-timetable",
    title: "Visual Timetable & Routine Cards",
    description:
      "Illustrated daily routine and subject cards to help new EAL students navigate the school day independently with visual support.",
    tags: [
      { label: "KS1–KS3", color: "amber" },
      { label: "Visual Support", color: "green" },
    ],
    href: "#",
    image: "/resources/visual-timetable-thumb.svg",
  },
  {
    id: "transition-report",
    title: "EAL Progress & Transition Report",
    description:
      "Structured reports tracking EAL proficiency progress over time with band movement charts, suitable for transition between year groups or schools.",
    tags: [
      { label: "Transition", color: "green" },
      { label: "EAL Coordinator", color: "blue" },
    ],
    href: "#",
    image: "/resources/transition-report-thumb.svg",
  },
];

export function ResourceLibrary() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 border-t border-fa-border" />
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold text-fa-charcoal">
            Dynamic Resource Library
          </h2>
          <Link
            href="#"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fa-charcoal transition-colors hover:text-fa-amber"
          >
            Explore all resources
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((resource) => (
            <Link
              key={resource.id}
              href={resource.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-fa-border bg-white transition-all hover:border-gray-300 hover:shadow-lg"
            >
              <div className="overflow-hidden bg-gray-50">
                <Image
                  src={resource.image}
                  alt={resource.title}
                  width={400}
                  height={240}
                  unoptimized
                  className="w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {resource.tags.map((tag, i) => (
                    <span
                      key={i}
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${TAG_STYLES[tag.color]}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>

                <h3 className="mb-2 text-sm font-bold text-fa-charcoal">
                  {resource.title}
                </h3>
                <p className="mb-4 line-clamp-3 text-xs leading-relaxed text-fa-slate">
                  {resource.description}
                </p>

                <div className="mt-auto">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fa-border px-3 py-2 text-xs font-medium text-fa-charcoal transition-colors group-hover:border-fa-amber group-hover:text-fa-amber">
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Personalise Resource
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
