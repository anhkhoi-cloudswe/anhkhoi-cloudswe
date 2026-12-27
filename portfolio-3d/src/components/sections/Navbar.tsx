"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const SECTIONS = ["about", "experience", "projects", "contact"] as const;
const LANGS: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "vi", name: "Tiếng Việt" },
];

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const t = UI_COPY[lang].nav;

  // Highlight whichever section crosses the upper-middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target;
          if (entry.isIntersecting) setActive(id);
          else setActive((prev) => (prev === id ? null : prev));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const link = (id: (typeof SECTIONS)[number], className: string) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      aria-current={active === id ? "location" : undefined}
      className={`${className} transition-colors hover:text-yellow aria-[current]:text-yellow`}
    >
      {t[id]}
    </a>
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-3 top-3 z-50 mx-auto max-w-3xl rounded-2xl border border-white/15 bg-ink/70 text-white backdrop-blur-xl backdrop-saturate-150 sm:inset-x-6 sm:top-4"
    >
      <nav className="flex h-14 items-center justify-between gap-1 pr-1.5 pl-3.5 sm:gap-3 sm:pl-5">
        <a href="#hero" className="flex min-h-11 items-center text-[0.9375rem] font-bold whitespace-nowrap sm:text-base">
          {PROFILE.handle}
        </a>

        <div className="hidden items-center text-[0.9375rem] font-medium md:flex">
          {SECTIONS.map((id) => link(id, "flex min-h-11 items-center px-3"))}
        </div>

        <div className="flex items-center sm:gap-1">
          <div role="group" aria-label={t.language} className="flex text-sm font-bold">
            {LANGS.map(({ code, name }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={name}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className="size-11 rounded-xl text-white/80 transition-colors hover:text-white aria-pressed:bg-white aria-pressed:text-ink"
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.close : t.open}
            className="grid size-11 place-items-center rounded-xl md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="px-2 pb-3 md:hidden">
        {SECTIONS.map((id) =>
          link(id, "flex min-h-13 items-center rounded-xl px-3 text-xl font-bold"),
        )}
      </div>
    </header>
  );
}
