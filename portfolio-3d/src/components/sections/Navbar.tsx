"use client";

import { Lang, PROFILE, UI_COPY } from "@/data/profile";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const t = UI_COPY[lang].nav;

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[92%] max-w-5xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/70 px-5 py-3 shadow-2xl shadow-sky-500/10 backdrop-blur-xl">
        <a
          href="#hero"
          className="flex items-center gap-2 text-sm font-bold tracking-wider text-white"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
          <span>{PROFILE.handle}</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 sm:flex">
          <a href="#about" className="transition hover:text-sky-400">
            {t.about}
          </a>
          <a href="#projects" className="transition hover:text-sky-400">
            {t.projects}
          </a>
          <a href="#contact" className="transition hover:text-sky-400">
            {t.contact}
          </a>
        </div>

        {/* EN / VI Language Switcher */}
        <div className="flex items-center rounded-xl border border-white/10 bg-slate-900/90 p-1">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              lang === "en"
                ? "bg-sky-500 text-white shadow-md shadow-sky-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("vi")}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              lang === "vi"
                ? "bg-sky-500 text-white shadow-md shadow-sky-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            VI
          </button>
        </div>
      </nav>
    </header>
  );
}
