"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

export default function ContactSection({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const t = UI_COPY[lang].contact;

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2600);
  };

  const [user, host] = PROFILE.email.split("@");

  return (
    <footer id="contact" className="contact">
      <div className="wrap contact-inner">
        <h2 className="display reveal contact-title">{t.title}</h2>
        <p className="contact-line mt-[2.5svh] text-lg sm:text-xl">{t.subtitle}</p>

        <div className="mt-[3.5svh] flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="py-1.5 text-[clamp(1.25rem,3.6vw,2.5rem)] font-bold tracking-[-0.02em] text-yellow underline decoration-2 underline-offset-8 transition-colors hover:text-white"
          >
            {user}
            <wbr />@{host}
          </a>
          <button type="button" onClick={copy} className="btn btn-outline">
            {status === "copied" ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {status === "copied" ? t.copied : t.copyEmail}
          </button>
          <p role="status" className={status === "failed" ? "" : "sr-only"}>
            {status === "copied" ? t.copied : status === "failed" ? t.copyFailed : ""}
          </p>
        </div>

        <ul className="mt-[3.5svh] flex flex-wrap gap-x-5 sm:gap-x-7">
          {PROFILE.socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold whitespace-nowrap sm:text-lg transition-colors hover:text-yellow"
              >
                {s.name}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 transition-transform max-sm:hidden group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
                <span className="sr-only">({t.newTab})</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-[4svh]">
          <blockquote className="contact-line font-medium sm:text-lg">{PROFILE.quote[lang]}</blockquote>
          <div className="mt-[2svh] flex flex-wrap items-center justify-between gap-x-4 border-t border-white/35 pt-2 text-sm sm:text-[0.9375rem]">
            <p>
              © 2026 {PROFILE.name}
              <span className="max-sm:hidden">. {PROFILE.location}</span>
            </p>
            <a href="#hero" className="flex min-h-11 items-center gap-2 font-semibold hover:text-yellow">
              {t.top}
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
