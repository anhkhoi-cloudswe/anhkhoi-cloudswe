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
    <section className="bg-grid-paper relative border-y border-blue-100 py-16 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <p className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-blue-700 uppercase">
            <Briefcase className="h-4 w-4" />
            <span>{subtitle}</span>
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-blue-700 sm:text-4xl">
            {title}
          </h2>
          <div className="mt-3 h-0.5 w-24 bg-blue-700" />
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
              className="rounded-3xl border-2 border-blue-100 bg-slate-50/70 p-6 shadow-sm transition hover:border-blue-600/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-slate-900">
                  {exp.company}
                </h3>
                <span className="rounded-full bg-blue-100 px-3 py-0.5 text-xs font-bold text-blue-700">
                  {exp.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-bold text-blue-600">
                {exp.role[lang]}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {exp.highlights[lang].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-600">✦</span>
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
