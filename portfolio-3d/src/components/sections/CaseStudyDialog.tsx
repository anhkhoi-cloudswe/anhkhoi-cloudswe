"use client";

import { type KeyboardEvent, type RefObject } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Lang, ProjectItem, UI_COPY } from "@/data/profile";

interface Props {
  lang: Lang;
  project: ProjectItem | null;
  index: number;
  setIndex: (index: number) => void;
  /** Already-loaded card image, shown until the large one arrives. */
  placeholder?: string;
  /** Animated close. */
  onClose: () => void;
  /** The browser has closed the dialog, however that happened. */
  onClosed: () => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
  shotRef: RefObject<HTMLDivElement | null>;
}

export default function CaseStudyDialog({
  lang,
  project,
  index,
  setIndex,
  placeholder,
  onClose,
  onClosed,
  dialogRef,
  shotRef,
}: Props) {
  const t = UI_COPY[lang].projects;
  const images = project?.images ?? [];
  const step = (by: number) => setIndex((index + by + images.length) % images.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (images.length < 2) return;
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-title"
      className="case"
      style={{ backgroundColor: project?.panel.tint }}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClosed}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {project && (
        <div className="bg-inherit p-4 pt-0 sm:p-8">
          <div className="flex items-start justify-between gap-4 bg-inherit max-sm:sticky max-sm:top-0 max-sm:z-10 max-sm:-mx-4 max-sm:px-4 max-sm:py-3">
            <div>
              <h2 id="case-title" className="display text-[clamp(1.5rem,3.6vw,2.5rem)]">
                {project.title}
              </h2>
              <p className="mt-2 text-lg font-semibold">{project.subtitle[lang]}</p>
              <p className="text-body">{project.role[lang]}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-white transition-colors hover:bg-white hover:text-ink"
            >
              <X className="size-5" />
            </button>
          </div>

          {images.length > 0 && (
            <div className="mt-1 sm:mt-6">
              <div
                ref={shotRef}
                className="shot bg-contain bg-center bg-no-repeat"
                style={
                  placeholder && index === (project.cover ?? 0)
                    ? { backgroundImage: `url("${placeholder}")` }
                    : undefined
                }
              >
                <Image
                  key={images[index]}
                  src={images[index]}
                  alt={`${project.title}, ${t.screen} ${index + 1}`}
                  fill
                  sizes="(max-width: 1100px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t.prev}
                    className="grid size-11 shrink-0 place-items-center rounded-xl border border-ink/35 transition-colors hover:border-ink hover:bg-white"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`${t.screen} ${i + 1}`}
                      aria-current={i === index || undefined}
                      className="relative h-11 w-19 overflow-hidden rounded-lg opacity-55 transition-opacity hover:opacity-100 aria-[current]:opacity-100 aria-[current]:outline-3 aria-[current]:outline-ink"
                    >
                      <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t.next}
                    className="grid size-11 shrink-0 place-items-center rounded-xl border border-ink/35 transition-colors hover:border-ink hover:bg-white"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 grid gap-8 md:grid-cols-[1.6fr_1fr] md:gap-12">
            <div>
              <h3 className="text-lg font-bold">{t.highlights}</h3>
              <ul className="mt-3 space-y-3 text-body">
                {project.highlights[lang].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold">{t.stack}</h3>
              <p className="mt-3 text-body">{project.stack.join(", ")}</p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-6 bg-ink text-white hover:bg-white hover:text-ink"
                >
                  {t.liveDemo}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">({UI_COPY[lang].contact.newTab})</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
