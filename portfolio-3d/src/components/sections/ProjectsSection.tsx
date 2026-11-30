"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, ExternalLink, Layers } from "lucide-react";
import { Lang, PROJECTS, UI_COPY } from "@/data/profile";

type Filter = "all" | "fullstack" | "ai" | "game";

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Filter>("all");
  const t = UI_COPY[lang].projects;

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: t.all },
    { key: "fullstack", label: t.fullstack },
    { key: "ai", label: t.ai },
    { key: "game", label: t.game },
  ];

  return (
    <section
      id="projects"
      className="relative bg-slate-950 py-24 text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-sky-400 uppercase">
              <Layers className="h-4 w-4" />
              <span>Portfolio</span>
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  filter === tab.key
                    ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                    : "border border-white/10 bg-slate-900/70 text-slate-300 hover:border-sky-400/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: idx * 0.06 }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-slate-900/60 p-6 shadow-xl shadow-black/20 backdrop-blur-2xl transition-colors hover:border-sky-400/40"
            >
              <div>
                <div
                  className="mb-4 h-1.5 w-14 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <h3 className="text-xl font-bold text-white group-hover:text-sky-300">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-400">
                  {project.subtitle[lang]}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  {project.role[lang]}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {project.highlights[lang].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-slate-950/70 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.liveDemo}</span>
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{t.sourceCode}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
