"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export default function Navbar({ lang, setLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { href: "#about", label: t.about },
    { href: "#projects", label: t.projects },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[92%] max-w-5xl -translate-x-1/2">
      <nav className="flex items-center justify-between gap-2 rounded-2xl border border-blue-200/80 bg-white/90 px-3 py-2.5 shadow-lg shadow-blue-900/5 backdrop-blur-xl sm:px-5 sm:py-3">
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-extrabold tracking-wide text-blue-700 sm:gap-2 sm:text-sm sm:tracking-wider"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-blue-600 sm:h-2.5 sm:w-2.5" />
          <span>{PROFILE.handle}</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold text-slate-700 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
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

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={
              lang === "vi"
                ? mobileOpen
                  ? "Đóng menu"
                  : "Mở menu"
                : mobileOpen
                  ? "Close menu"
                  : "Open menu"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-blue-50/70 text-blue-700 transition hover:bg-blue-100 sm:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div
        id="mobile-menu"
        className={`${mobileOpen ? "flex" : "hidden"} mt-2 flex-col gap-1 rounded-2xl border border-blue-200/80 bg-white/95 p-3 shadow-xl shadow-blue-900/10 backdrop-blur-xl sm:hidden`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
