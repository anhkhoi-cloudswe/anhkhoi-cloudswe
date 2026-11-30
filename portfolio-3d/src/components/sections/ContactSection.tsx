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
      className="border-t-4 border-blue-700 bg-white py-20 text-slate-900"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-3xl font-black tracking-tight text-blue-700 sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">{t.subtitle}</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-600"
          >
            <Mail className="h-4 w-4" />
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-blue-700 bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-600">{t.copied}</span>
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
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/60 px-4 py-2 text-xs font-bold text-blue-800 transition hover:border-blue-600 hover:bg-blue-100"
            >
              <span>{s.name}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>

        <p className="mt-12 text-xs font-medium text-slate-500">
          © 2026 {PROFILE.name} ({PROFILE.handle}). Built with Next.js & Three.js.
        </p>
      </div>
    </footer>
  );
}
