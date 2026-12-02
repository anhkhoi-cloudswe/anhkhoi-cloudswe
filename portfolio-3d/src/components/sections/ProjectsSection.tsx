"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { Lang, PROJECTS, ProjectItem, UI_COPY } from "@/data/profile";

type Filter = "all" | "fullstack" | "ai" | "game";

interface StoryModalState {
  project: ProjectItem;
  index: number;
}

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedScreens, setSelectedScreens] = useState<
    Record<string, number>
  >({});
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [storyModal, setStoryModal] = useState<StoryModalState | null>(null);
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

  useEffect(() => {
    if (!storyModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setStoryModal(null);
      const imgs = storyModal.project.images ?? [];
      if (imgs.length < 2) return;
      if (e.key === "ArrowRight") {
        setStoryModal((g) =>
          g ? { ...g, index: (g.index + 1) % imgs.length } : null
        );
      } else if (e.key === "ArrowLeft") {
        setStoryModal((g) =>
          g ? { ...g, index: (g.index - 1 + imgs.length) % imgs.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [storyModal]);

  const cycleScreen = (projectId: string, total: number) => {
    setSelectedScreens((prev) => ({
      ...prev,
      [projectId]: ((prev[projectId] ?? 0) + 1) % total,
    }));
  };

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

        <div className="mt-12 space-y-10">
          {filtered.map((project, idx) => {
            const images = project.images ?? [];
            const activeIndex = selectedScreens[project.id] ?? 0;
            const isHovered = hoveredProjectId === project.id;
            const displayIndex =
              isHovered && images.length > 1
                ? (activeIndex + 1) % images.length
                : activeIndex;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 24,
                  delay: idx * 0.05,
                }}
                className="group relative grid grid-cols-1 items-center gap-6 rounded-3xl border-2 border-blue-100 bg-white p-6 shadow-xl shadow-blue-900/5 transition-colors duration-300 hover:border-blue-600 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:p-8"
              >
                {/* Left Column: Project Story Summary */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-400">
                        0{idx + 1}
                      </span>
                      <div
                        className="h-1.5 w-12 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-blue-700 uppercase">
                        {t[project.category]}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-bold text-blue-600">
                      {project.subtitle[lang]}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {project.role[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600">
                      {project.highlights[lang].map((item, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-0.5 text-blue-600">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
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

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-blue-100 pt-5">
                    <button
                      type="button"
                      onClick={() =>
                        setStoryModal({ project, index: activeIndex })
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-600"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>
                        {lang === "vi" ? "Xem câu chuyện dự án" : "Read Case Study"}
                      </span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{t.liveDemo}</span>
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>{t.sourceCode}</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Large Interactive Preview */}
                {images.length > 0 && (
                  <figure
                    onMouseEnter={() => setHoveredProjectId(project.id)}
                    onMouseLeave={() => setHoveredProjectId(null)}
                    className="relative order-first aspect-[16/10] w-full overflow-hidden rounded-2xl border border-blue-100 bg-slate-100 shadow-inner lg:order-last"
                  >
                    {images.map((src, imgIdx) => {
                      const isVisible = imgIdx === displayIndex;
                      return (
                        <div
                          key={src}
                          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                            isVisible ? "z-10 opacity-100" : "z-0 opacity-0"
                          }`}
                        >
                          <Image
                            src={src}
                            alt={`${project.title} preview ${imgIdx + 1}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 600px"
                            className="object-cover"
                          />
                        </div>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() =>
                        setStoryModal({ project, index: activeIndex })
                      }
                      aria-label={`Open ${project.title} case study`}
                      className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-slate-950/75 via-transparent to-transparent p-4 text-left transition-colors duration-300 hover:from-slate-950/85"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-white/95 uppercase">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-300" />
                          {lang === "vi"
                            ? "Rê chuột đổi ảnh · Nhấn xem chi tiết"
                            : "Hover to preview · Click for case study"}
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-lg border border-white/25 bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                          0{images.length}{" "}
                          {lang === "vi" ? "ẢNH" : "SCREENS"}
                        </span>
                      </div>
                    </button>

                    {images.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          cycleScreen(project.id, images.length);
                        }}
                        aria-label="Switch preview screenshot"
                        className="absolute top-3 right-3 z-30 rounded-lg border border-white/25 bg-black/50 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm transition hover:bg-black/75"
                      >
                        0{activeIndex + 1} / 0{images.length} →
                      </button>
                    )}
                  </figure>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Storytelling Case Study & Gallery Modal */}
      <AnimatePresence>
        {storyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStoryModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-slate-900 p-5 text-white shadow-2xl sm:p-7"
            >
              {/* Modal Header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: storyModal.project.accentColor,
                      }}
                    />
                    <span className="text-xs font-bold tracking-wider text-blue-300 uppercase">
                      {storyModal.project.role[lang]}
                    </span>
                  </div>
                  <h3 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                    {storyModal.project.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-300">
                    {storyModal.project.subtitle[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStoryModal(null)}
                  aria-label="Close case study"
                  className="rounded-xl border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Interactive Gallery */}
              {storyModal.project.images &&
                storyModal.project.images.length > 0 && (
                  <div className="mb-6">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
                      <Image
                        src={storyModal.project.images[storyModal.index]}
                        alt={`${storyModal.project.title} screen ${storyModal.index + 1}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 896px"
                        className="object-contain"
                      />

                      {storyModal.project.images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setStoryModal((g) =>
                                g
                                  ? {
                                      ...g,
                                      index:
                                        (g.index -
                                          1 +
                                          (g.project.images?.length ?? 1)) %
                                        (g.project.images?.length ?? 1),
                                    }
                                  : null
                              )
                            }
                            aria-label="Previous image"
                            className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-black/85"
                          >
                            <ChevronLeft className="h-5 w-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setStoryModal((g) =>
                                g
                                  ? {
                                      ...g,
                                      index:
                                        (g.index + 1) %
                                        (g.project.images?.length ?? 1),
                                    }
                                  : null
                              )
                            }
                            aria-label="Next image"
                            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-black/85"
                          >
                            <ChevronRight className="h-5 w-5" />
                          </button>
                        </>
                      )}
                    </div>

                    {storyModal.project.images.length > 1 && (
                      <div className="mt-3 flex justify-center gap-2.5">
                        {storyModal.project.images.map((src, i) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() =>
                              setStoryModal((g) =>
                                g ? { ...g, index: i } : null
                              )
                            }
                            className={`relative h-14 w-24 overflow-hidden rounded-xl border-2 transition ${
                              i === storyModal.index
                                ? "border-blue-400"
                                : "border-transparent opacity-55 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={src}
                              alt={`Thumbnail ${i + 1}`}
                              fill
                              sizes="96px"
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              {/* Storytelling Breakdown */}
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-extrabold tracking-widest text-blue-300 uppercase">
                    {lang === "vi"
                      ? "01. Câu chuyện & Điểm nhấn"
                      : "01. Story & Key Highlights"}
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-200">
                    {storyModal.project.highlights[lang].map((item, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="text-blue-400">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-extrabold tracking-widest text-blue-300 uppercase">
                    {lang === "vi"
                      ? "02. Công nghệ sử dụng"
                      : "02. Tech Stack"}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {storyModal.project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {storyModal.project.liveUrl && (
                      <a
                        href={storyModal.project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-500"
                      >
                        <span>{t.liveDemo}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={storyModal.project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>{t.sourceCode}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
