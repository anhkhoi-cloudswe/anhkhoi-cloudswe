"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

const month = (ym: string) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

const START = Math.min(...PROFILE.experience.map((e) => month(e.start)));
const END = Math.max(...PROFILE.experience.map((e) => month(e.end))) + 1;
const pct = (m: number) => ((m - START) / (END - START)) * 100;

// Every January inside the range.
const YEARS = Array.from(
  { length: Math.floor(END / 12) - Math.ceil(START / 12) + 1 },
  (_, i) => Math.ceil(START / 12) + i,
);

/** Always open from tablet up; a tap opens it on phones. */
function Highlights({ items, lang }: { items: string[]; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const t = UI_COPY[lang].experience;
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="mt-1 flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4 md:hidden"
      >
        {open ? t.less : t.more}
        <ChevronDown
          aria-hidden="true"
          className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <ul
        id={id}
        className={`mt-5 max-w-[58ch] space-y-2.5 max-md:mt-2 ${open ? "" : "max-md:hidden"}`}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default function ExperienceSection({ lang }: { lang: Lang }) {
  return (
    <section id="experience" className="section bg-yellow">
      <div className="wrap">
        <h2 className="display h2 reveal">{UI_COPY[lang].experience.title}</h2>

        {/* The two entries drawn to scale; the dates are repeated as text below. */}
        <div aria-hidden="true" className="relative mt-8 pb-9 md:mt-14">
          {YEARS.map((year) => (
            <div
              key={year}
              className="absolute inset-y-0 border-l border-ink/25"
              style={{ left: `${pct(year * 12)}%` }}
            >
              <span className="absolute bottom-0 left-2 text-sm font-semibold tabular-nums">
                {year}
              </span>
            </div>
          ))}
          {PROFILE.experience.map((exp, i) => (
            <div key={exp.company} className="relative py-1.5">
              <div
                className={`grow h-9 rounded-lg sm:h-11 ${i === 0 ? "bg-cobalt" : "bg-ink"}`}
                style={{
                  marginLeft: `${pct(month(exp.start))}%`,
                  width: `${pct(month(exp.end) + 1) - pct(month(exp.start))}%`,
                }}
              />
            </div>
          ))}
        </div>

        <ol className="mt-7 grid gap-6 md:mt-12 md:gap-12 lg:grid-cols-2 lg:gap-16">
          {PROFILE.experience.map((exp, i) => (
            <li key={exp.company} className="reveal">
              <p className="flex items-center gap-2.5 font-semibold tabular-nums">
                <span
                  aria-hidden="true"
                  className={`size-3.5 rounded-[4px] ${i === 0 ? "bg-cobalt" : "bg-ink"}`}
                />
                {exp.period}
              </p>
              <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-bold tracking-[-0.02em]">
                {exp.company}
              </h3>
              <p className="mt-1 text-lg font-semibold">{exp.role[lang]}</p>
              <Highlights items={exp.highlights[lang]} lang={lang} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
