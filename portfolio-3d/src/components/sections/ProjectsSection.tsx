"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { Lang, PROJECTS, ProjectItem, UI_COPY } from "@/data/profile";

type Filter = "all" | "fullstack" | "ai" | "game";

interface GalleryState {
  project: ProjectItem;
  index: number;
}

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedScreens, setSelectedScreens] = useState<
    Record<string, number>
  >({});
  const [gallery, setGallery] = useState<GalleryState | null>(null);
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
    if (!gallery) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGallery(null);
      const imgs = gallery.project.images ?? [];
      if (imgs.length < 2) return;
      if (e.key === "ArrowRight") {
        setGallery((g) =>
          g ? { ...g, index: (g.index + 1) % imgs.length } : null
        );
      } else if (e.key === "ArrowLeft") {
        setGallery((g) =>
          g ? { ...g, index: (g.index - 1 + imgs.length) % imgs.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gallery]);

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

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const images = project.images ?? [];
            const activeIndex = selectedScreens[project.id] ?? 0;

            return (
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
                className="group relative flex flex-col justify-between rounded-3xl border-2 border-blue-100 bg-white p-5 shadow-lg shadow-blue-900/5 transition-colors duration-300 hover:border-blue-600"
              >
                <div>
                  {images.length > 0 && (
                    <figure className="project-preview relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-blue-100 bg-slate-100">
                      {images.map((src, imgIdx) => {
                        const isSelected = imgIdx === activeIndex;
                        return (
                          <div
                            key={src}
                            className={`project-preview-image project-preview-image--${imgIdx} ${
                              isSelected ? "is-selected" : ""
                            }`}
                          >
                            <Image
                              src={src}
                              alt={`${project.title} preview ${imgIdx + 1}`}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover"
                            />
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() =>
                          setGallery({ project, index: activeIndex })
                        }
                        aria-label={`Open ${project.title} image gallery`}
                        className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/75 via-transparent to-transparent p-3 text-left transition-colors duration-300 hover:from-slate-950/85"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-[10px] font-bold tracking-wider text-white/90 uppercase">
                            {lang === "vi"
                              ? "Rê chuột xem trước · Nhấn phóng to"
                              : "Hover to preview · Click to view"}
                          </span>
                          <span className="rounded-md border border-white/25 bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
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
                          className="absolute top-2.5 right-2.5 z-10 rounded-lg border border-white/25 bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition hover:bg-black/70"
                        >
                          0{activeIndex + 1} / 0{images.length} →
                        </button>
                      )}
                    </figure>
                  )}

                  <div
                    className="mb-3 h-1.5 w-14 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <h3 className="text-xl font-extrabold text-slate-900 transition-colors group-hover:text-blue-700">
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
            );
          })}
        </div>
      </div>

      {/* Lightbox Image Gallery Modal */}
      <AnimatePresence>
        {gallery && gallery.project.images && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGallery(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-slate-900 p-4 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <div>
                  <h4 className="text-sm font-bold text-white">
                    {gallery.project.title}
                  </h4>
                  <p className="text-xs text-slate-400">
                    {gallery.index + 1} / {gallery.project.images.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGallery(null)}
                  aria-label="Close gallery"
                  className="rounded-xl border border-white/15 bg-white/10 p-2 text-white transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-950">
                <Image
                  src={gallery.project.images[gallery.index]}
                  alt={`${gallery.project.title} screen ${gallery.index + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />

                {gallery.project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGallery((g) =>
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
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/80"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGallery((g) =>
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
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-2 text-white backdrop-blur-sm transition hover:bg-black/80"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {gallery.project.images.length > 1 && (
                <div className="mt-3 flex justify-center gap-2">
                  {gallery.project.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() =>
                        setGallery((g) => (g ? { ...g, index: i } : null))
                      }
                      className={`relative h-12 w-20 overflow-hidden rounded-lg border-2 transition ${
                        i === gallery.index
                          ? "border-blue-500"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`Thumbnail ${i + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
