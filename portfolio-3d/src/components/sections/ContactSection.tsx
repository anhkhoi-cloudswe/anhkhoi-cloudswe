"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

export default function ContactSection({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const t = UI_COPY[lang].contact;

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-slate-950 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{t.title}</h2>
        <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.subtitle}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
          >
            <Mail className="h-4 w-4" />
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-400">{t.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>{t.copyEmail}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {PROFILE.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-sky-400/40 hover:text-white"
            >
              <span>{s.name}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs text-slate-500">
          © 2026 {PROFILE.name} ({PROFILE.handle}). Built
          with Next.js & Three.js.
        </p>
      </div>
    </footer>
  );
}
