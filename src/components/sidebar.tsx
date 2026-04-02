import Image from "next/image";

export function Sidebar() {
  return (
    <div className="flex w-full flex-col gap-5">
      {/* Free Evaluation Tool card */}
      <a
        href="#"
        className="group block overflow-hidden rounded-xl border border-fa-border bg-white shadow-sm transition-shadow hover:shadow-md"
      >
        <Image
          src="/eal-evaluation-tool.svg"
          alt="Free EAL Evaluation Tool"
          width={400}
          height={400}
          className="w-full"
        />
        <div className="px-4 pb-4 pt-3">
          <span className="mb-1.5 inline-block rounded-full bg-fa-bg-green px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-fa-olive">
            Free Tool
          </span>
          <p className="text-sm font-semibold text-fa-charcoal">EAL Evaluation Tool</p>
          <p className="mt-1 text-xs leading-relaxed text-fa-slate">
            Assess the level of your school&apos;s EAL provision and identify areas for improvement.
          </p>
        </div>
      </a>

      {/* Did You Know */}
      <div className="overflow-hidden rounded-xl border border-fa-border bg-white shadow-sm">
        <Image
          src="/did-you-know.svg"
          alt="Did you know?"
          width={400}
          height={400}
          className="w-full"
        />
        <div className="px-4 pb-4 pt-3">
          <p className="text-sm leading-relaxed text-fa-slate">
            FlashAcademy® users demonstrate that <span className="font-bold text-fa-charcoal">45%</span> of EAL pupils progress by one or more proficiency grade over 12 months, compared with only <span className="font-bold text-fa-charcoal">18%</span> nationally.
          </p>
        </div>
      </div>
    </div>
  );
}
