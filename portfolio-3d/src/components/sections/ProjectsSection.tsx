"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Lang, PROJECTS, ProjectItem, UI_COPY } from "@/data/profile";
import { useReducedMotion } from "@/lib/useReducedMotion";
import CaseStudyDialog from "./CaseStudyDialog";

type Filter = "all" | ProjectItem["category"];
const FILTERS: Filter[] = ["all", "fullstack", "ai", "game"];

function ProjectPanel({
  project,
  lang,
  index,
  total,
  progress,
  onOpen,
}: {
  project: ProjectItem;
  lang: Lang;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (project: ProjectItem, shot: HTMLElement | null) => void;
}) {
  const t = UI_COPY[lang].projects;
  const reduced = useReducedMotion();
  const shotRef = useRef<HTMLButtonElement>(null);
  const cover = project.images?.[project.cover ?? 0];
  // Panels further down the pile settle back a little more.
  const rest = reduced ? 1 : 1 - (total - 1 - index) * 0.022;
  const scale = useTransform(progress, [index / total, 1], [1, rest]);

  return (
    <li className="panel-slot" style={{ "--i": index } as CSSProperties}>
      <motion.article
        className="panel"
        data-ink={project.panel.ink}
        style={{ backgroundColor: project.panel.bg, scale }}
      >
        <div className="flex flex-col px-1 pb-2 max-lg:order-last lg:p-0">
          {/* Phones show the name and actions only; the case study carries the rest. */}
          <p className="font-semibold max-md:hidden">{t[project.category]}</p>
          <h3 className="display panel-title">{project.title}</h3>
          <p className="mt-7 text-lg leading-snug font-semibold max-md:hidden">{project.subtitle[lang]}</p>
          <p className="mt-1 max-md:hidden">{project.role[lang]}</p>
          <p className="mt-5 max-w-[46ch] max-md:hidden">{project.highlights[lang][0]}</p>
          <p className="mt-5 text-[0.9375rem] max-md:hidden lg:mt-auto lg:pt-4">{project.stack.join(", ")}</p>
          <div className="mt-6 flex flex-wrap gap-3 max-md:mt-3 max-md:gap-2 max-md:*:flex-1">
            <button
              type="button"
              onClick={() => onOpen(project, shotRef.current)}
              className="btn bg-white text-ink hover:bg-ink hover:text-white"
            >
              <span className="max-md:hidden">{t.caseStudy}</span>
              <span className="md:hidden">{t.caseShort}</span>
            </button>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                {t.liveDemo}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">
                  {project.title} ({UI_COPY[lang].contact.newTab})
                </span>
              </a>
            )}
          </div>
        </div>

        {cover && (
          // Mouse and touch shortcut; keyboard users have the button beside it.
          <button
            ref={shotRef}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => onOpen(project, shotRef.current)}
            className="shot self-center"
          >
            <Image
              src={cover}
              alt=""
              fill
              sizes="(max-width: 1023px) 92vw, 720px"
              className="object-cover"
              style={{ objectPosition: project.coverEdge }}
            />
          </button>
        )}
      </motion.article>
    </li>
  );
}

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].projects;
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [index, setIndex] = useState(0);
  const [placeholder, setPlaceholder] = useState<string>();
  const listRef = useRef<HTMLOListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogShot = useRef<HTMLDivElement>(null);
  const cardShot = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  const shown = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  // The page takes a pale version of whichever panel is on top at mid-screen.
  // Pinned panels stay under that line, so the last one crossing it wins.
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const slots = Array.from(listRef.current?.children ?? []);
    const crossing = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = slots.indexOf(entry.target);
          if (entry.isIntersecting) crossing.add(i);
          else crossing.delete(i);
        }
        if (crossing.size) setCurrent(Math.max(...crossing));
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    slots.forEach((slot) => io.observe(slot));
    return () => io.disconnect();
  }, [filter]);
  const tint = shown[Math.min(current, shown.length - 1)].panel.tint;

  /** Morph the screenshot between card and dialog where the browser can. */
  const morph = (from: HTMLElement | null, update: () => HTMLElement | null) => {
    if (reduced || !from || !document.startViewTransition) {
      update();
      return;
    }
    let to: HTMLElement | null = null;
    from.style.viewTransitionName = "shot";
    const transition = document.startViewTransition(() => {
      from.style.viewTransitionName = "";
      to = update();
      if (to) to.style.viewTransitionName = "shot";
    });
    // Closing mid-morph skips the running transition, which rejects `ready`.
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (to) to.style.viewTransitionName = "";
    });
  };

  const open = (next: ProjectItem, shot: HTMLElement | null) => {
    cardShot.current = shot;
    morph(shot, () => {
      flushSync(() => {
        setProject(next);
        setIndex(next.cover ?? 0);
        setPlaceholder(shot?.querySelector("img")?.currentSrc);
      });
      dialogRef.current?.showModal();
      return dialogShot.current;
    });
  };

  const close = () => {
    morph(dialogShot.current, () => {
      dialogRef.current?.close();
      return cardShot.current;
    });
  };

  return (
    <section id="projects" className="section projects" style={{ backgroundColor: tint }}>
      <div className="wrap">
        <div className="flex flex-col gap-4 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="reveal">
            <h2 className="display h2">{t.title}</h2>
            <p className="mt-4 text-lg text-body max-md:hidden">{t.subtitle}</p>
          </div>
          <div role="group" aria-label={t.filter} className="flex gap-1 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:[scrollbar-width:none] md:flex-wrap">
            {FILTERS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => {
                  setFilter(key);
                  setCurrent(0);
                }}
                className="min-h-11 shrink-0 rounded-xl px-4 font-semibold max-md:px-3 max-md:text-[0.9375rem] text-body transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white"
              >
                {t[key]}
              </button>
            ))}
          </div>
        </div>

        <ol ref={listRef} className="panel-list">
          {shown.map((p, i) => (
            <ProjectPanel
              key={p.id}
              project={p}
              lang={lang}
              index={i}
              total={shown.length}
              progress={scrollYProgress}
              onOpen={open}
            />
          ))}
        </ol>
      </div>

      <CaseStudyDialog
        lang={lang}
        project={project}
        index={index}
        setIndex={setIndex}
        placeholder={placeholder}
        onClose={close}
        onClosed={() => setProject(null)}
        dialogRef={dialogRef}
        shotRef={dialogShot}
      />
    </section>
  );
}
