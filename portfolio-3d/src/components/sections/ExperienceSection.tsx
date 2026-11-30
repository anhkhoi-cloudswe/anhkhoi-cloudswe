"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Lang, PROFILE } from "@/data/profile";

export default function ExperienceSection({ lang }: { lang: Lang }) {
  const title =
    lang === "en" ? "Experience & Education" : "Kinh nghiệm & Học vấn";
  const subtitle =
    lang === "en"
      ? "Cloud Engineering & Academic Foundation"
      : "Kinh nghiệm Cloud & Nền tảng Học thuật";

  return (
    <section className="relative bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
            <Briefcase className="h-4 w-4" />
            <span>{subtitle}</span>
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFILE.experience.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
                delay: idx * 0.1,
              }}
              className="rounded-3xl border border-white/[0.08] bg-slate-900/60 p-6 backdrop-blur-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-0.5 text-xs font-semibold text-sky-300">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-sky-400">
                {exp.role[lang]}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {exp.highlights[lang].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
