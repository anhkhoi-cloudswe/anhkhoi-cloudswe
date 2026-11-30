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
      <div className="h-32 w-32 animate-pulse rounded-full bg-blue-400/20 blur-2xl" />
    </div>
  ),
});

function TickerRibbon({
  bgClass,
  textClass,
}: {
  bgClass: string;
  textClass: string;
}) {
  const items = Array.from({ length: 12 }, () => "ANHKHOI+ ✦ CLOUD • 3D • SWE");
  return (
    <div className={`w-full overflow-hidden py-2 ${bgClass}`}>
      <div className={`animate-marquee gap-8 text-xs font-extrabold tracking-widest uppercase ${textClass}`}>
        {items.map((text, idx) => (
          <span key={idx} className="whitespace-nowrap">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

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
      className="bg-grid-paper relative flex min-h-screen flex-col justify-between overflow-hidden pt-20"
    >
      {/* Top Cobalt Blue Ticker */}
      <TickerRibbon bgClass="bg-blue-700" textClass="text-white" />

      {/* 3D Background Canvas */}
      <div className="pointer-events-auto absolute inset-0 z-0 opacity-95">
        <HeroScene />
      </div>

      <div className="relative z-20 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-12 lg:grid-cols-12">
        {/* Left: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-blue-200/80 bg-white/80 p-8 shadow-xl shadow-blue-900/5 backdrop-blur-xl lg:col-span-7"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{PROFILE.university} • AWS Intern Alumnus</span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl">
            {t.greeting}{" "}
            <span className="text-blue-700">{PROFILE.name}</span>
          </h1>

          <div className="mt-4 h-9 text-xl font-bold text-blue-600 sm:text-2xl">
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

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
            &ldquo;{PROFILE.quote[lang]}&rdquo;
          </p>

          {/* Signature Cloud / Backend Terminal Pill */}
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-xl border border-blue-200 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-100 shadow-sm">
            <span className="text-yellow-400">❯</span>
            <span>
              <span className="text-sky-400">cloud</span>.deploy(
              <span className="text-amber-300">&quot;go-gin&quot;</span>,{" "}
              <span className="text-pink-300">&quot;aws-ecs&quot;</span>,{" "}
              <span className="text-cyan-300">&quot;threejs&quot;</span>)
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/25 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-blue-600"
            >
              <span>{t.ctaProjects}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-blue-700 bg-white px-6 py-3 text-sm font-bold text-blue-700 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <Mail className="h-4 w-4" />
              <span>{t.ctaContact}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Crisp Studio Avatar Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="group relative">
            <div className="absolute -inset-2 rounded-3xl bg-yellow-400 opacity-70 blur-md transition duration-500 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-3xl border-2 border-blue-700 bg-white p-3 shadow-2xl">
              <div className="relative h-72 w-72 overflow-hidden rounded-2xl bg-blue-50 sm:h-80 sm:w-80">
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  priority
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs">
                <span className="font-mono font-bold text-blue-700">
                  @{PROFILE.handle}
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-700">
                  ● Open to Work
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Sunshine Yellow Ticker */}
      <TickerRibbon bgClass="bg-yellow-400" textClass="text-slate-900" />
    </section>
  );
}
