"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

const TechOrbit = dynamic(() => import("@/components/canvas/TechOrbit"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-blue-200 bg-blue-50/50">
      <div className="h-24 w-24 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
    </div>
  ),
});

export default function AboutSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].about;

  return (
    <section
      id="about"
      className="bg-grid-paper relative py-24 text-slate-900"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-extrabold tracking-widest text-blue-700 uppercase">
            ✦ {t.subtitle}
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-blue-700 sm:text-4xl">
            {t.title}
          </h2>
          <div className="mt-3 h-0.5 w-24 bg-blue-700" />
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {PROFILE.about[lang]}
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {PROFILE.techStack.map((tech) => (
              <span
                key={tech.name}
                className="rounded-xl border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-600 hover:text-blue-700"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="rounded-3xl border-2 border-blue-200 bg-white/90 p-4 shadow-xl shadow-blue-900/5 backdrop-blur-md">
            <div className="mb-2 flex items-center gap-2 px-2 text-xs font-bold text-blue-700">
              <Cpu className="h-4 w-4" />
              <span>{t.stackTitle}</span>
            </div>
            <TechOrbit />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
