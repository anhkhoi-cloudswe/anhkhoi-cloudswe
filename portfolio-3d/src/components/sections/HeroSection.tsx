"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Sparkles } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-32 w-32 animate-pulse rounded-full bg-sky-500/20 blur-2xl" />
    </div>
  ),
});

export default function HeroSection({ lang }: { lang: Lang }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = PROFILE.roles[lang];
  const t = UI_COPY[lang].hero;

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 pt-24 pb-16"
    >
      {/* 3D Background Canvas */}
      <div className="absolute inset-0 z-0 opacity-90">
        <HeroScene />
      </div>

      {/* Subtle radial gradient overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950" />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        {/* Left: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.university} • AWS Intern Alumnus</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {t.greeting}{" "}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <div className="mt-4 h-9 text-xl font-semibold text-sky-300 sm:text-2xl">
            <motion.span
              key={`${lang}-${roleIndex}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="inline-block"
            >
              {roles[roleIndex]}
            </motion.span>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            &ldquo;{PROFILE.quote[lang]}&rdquo;
          </p>

          {/* Signature Cloud / Backend Terminal Pill */}
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-slate-900/75 px-3.5 py-2 font-mono text-xs text-slate-300 backdrop-blur-xl">
            <span className="text-emerald-400">❯</span>
            <span>
              <span className="text-sky-400">cloud</span>.deploy(
              <span className="text-amber-300">&quot;go-gin&quot;</span>,{" "}
              <span className="text-purple-300">&quot;aws-ecs&quot;</span>,{" "}
              <span className="text-cyan-300">&quot;threejs&quot;</span>)
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-sky-400"
            >
              <span>{t.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition active:scale-[0.98] hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4" />
              <span>{t.ctaContact}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Holographic Avatar Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="group relative">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500 via-purple-500 to-amber-400 opacity-60 blur-xl transition duration-500 group-hover:opacity-90" />
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-900/80 p-3 backdrop-blur-xl">
              <div className="relative h-72 w-72 overflow-hidden rounded-2xl sm:h-80 sm:w-80">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  priority
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-slate-300">
                <span className="font-mono text-sky-400">@{PROFILE.handle}</span>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-medium text-emerald-300">
                  ● Open to Work
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom 3D interaction hint */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-xs font-medium tracking-widest text-slate-400 uppercase">
        {t.scrollHint}
      </div>
    </section>
  );
}
