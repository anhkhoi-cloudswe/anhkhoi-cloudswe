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
      className="bg-grid-paper relative py-24 text-slate-900"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-blue-700 uppercase">
              <Layers className="h-4 w-4" />
              <span>Portfolio</span>
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-blue-700 sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  filter === tab.key
                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/20"
                    : "border border-blue-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700"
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
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
                delay: idx * 0.06,
              }}
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.99 }}
              className="group relative flex flex-col justify-between rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-lg shadow-blue-900/5 transition-colors hover:border-blue-600"
            >
              <div>
                <div
                  className="mb-4 h-1.5 w-14 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-700">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-bold text-blue-600">
                  {project.subtitle[lang]}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {project.role[lang]}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {project.highlights[lang].map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-blue-600">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-blue-100 bg-blue-50/70 px-2.5 py-1 text-[11px] font-bold text-blue-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-blue-100 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.liveDemo}</span>
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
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
