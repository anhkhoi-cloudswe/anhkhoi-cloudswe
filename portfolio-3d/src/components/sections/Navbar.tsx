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
      <nav className="flex items-center justify-between rounded-2xl border border-blue-200/80 bg-white/85 px-5 py-3 shadow-lg shadow-blue-900/5 backdrop-blur-xl">
        <a
          href="#hero"
          className="flex items-center gap-2 text-sm font-extrabold tracking-wider text-blue-700"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
          <span>{PROFILE.handle}</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold text-slate-700 sm:flex">
          <a href="#about" className="transition hover:text-blue-600">
            {t.about}
          </a>
          <a href="#projects" className="transition hover:text-blue-600">
            {t.projects}
          </a>
          <a href="#contact" className="transition hover:text-blue-600">
            {t.contact}
          </a>
        </div>

        {/* EN / VI Language Switcher */}
        <div className="flex items-center rounded-xl border border-blue-200 bg-blue-50/70 p-1">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              lang === "en"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-blue-700"
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang("vi")}
            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
              lang === "vi"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:text-blue-700"
            }`}
          >
            VI
          </button>
        </div>
      </nav>
    </header>
  );
}
