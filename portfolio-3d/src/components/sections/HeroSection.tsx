"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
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
  direction = "left",
  lang = "en",
}: {
  bgClass: string;
  textClass: string;
  direction?: "left" | "right";
  lang?: Lang;
}) {
  const label =
    lang === "vi"
      ? "ANH KHOI ✦ KỸ SƯ PHẦN MỀM ✦ AWS CLOUD"
      : "ANH KHOI ✦ SOFTWARE ENGINEER ✦ AWS CLOUD";
  const items = Array.from({ length: 8 }, () => label);
  const animClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className={`w-full overflow-hidden py-2 ${bgClass}`}>
      <div className={animClass}>
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className={`flex shrink-0 items-center gap-8 pr-8 text-xs font-extrabold tracking-widest uppercase ${textClass}`}
          >
            {items.map((text, idx) => (
              <span key={`${dup}-${idx}`} className="whitespace-nowrap">
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection({ lang }: { lang: Lang }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const framerReducedMotion = useReducedMotion();
  const [shouldReduceMotion, setShouldReduceMotion] = useState(
    Boolean(framerReducedMotion),
  );
  const roles = PROFILE.roles[lang];
  const t = UI_COPY[lang].hero;

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) =>
      setShouldReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length, shouldReduceMotion]);

  const parallaxOffset = scrollY * 0.5;

  return (
    <section
      id="hero"
      className="bg-grid-paper relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-20"
    >
      {/* Top Cobalt Blue Ticker */}
      <TickerRibbon bgClass="bg-blue-700" textClass="text-white" lang={lang} />

      {/* 3D Background Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-50 sm:opacity-90"
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <HeroScene />
      </div>

      <div className="relative z-20 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-4 py-6 sm:gap-12 sm:px-6 sm:py-12 lg:grid-cols-12">
        {/* Left: Intro & CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
          className="rounded-3xl border border-blue-200/80 bg-white/92 p-5 shadow-xl shadow-blue-900/5 backdrop-blur-xl sm:p-8 lg:col-span-7"
        >
          {/* Mobile-only compact profile header so avatar + status are visible above the fold */}
          <div className="mb-4 flex items-center gap-4 lg:hidden">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-blue-700 bg-blue-50 shadow-md sm:h-24 sm:w-24">
              <Image
                src={PROFILE.avatar}
                alt={PROFILE.name}
                fill
                unoptimized
                priority
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-extrabold text-blue-700 sm:text-base">
                @{PROFILE.handle}
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-700">
                ● {lang === "vi" ? "Sẵn sàng nhận việc" : "Open to Work"}
              </span>
            </div>
          </div>

          <div className="mb-3 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold text-blue-700 sm:mb-4 sm:px-4 sm:py-1.5">
            <span>
              {PROFILE.university} •{" "}
              {lang === "vi" ? "Cựu Thực tập sinh AWS" : "Former AWS Intern"}
            </span>
          </div>

          <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-6xl">
            {t.greeting}{" "}
            <span className="text-blue-700">
              {lang === "vi" ? "Anh Khôi" : "Anh Khoi"}
            </span>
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

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-700 px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-700/25 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-700/30 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>{t.ctaProjects}</span>
              <ArrowDownRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-blue-700 bg-white px-3 py-2.5 text-xs font-bold text-blue-700 transition active:scale-[0.98] hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-md sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:scale-110 sm:h-4 sm:w-4" />
              <span>{t.ctaContact}</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Crisp Studio Avatar Card (Desktop) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.15,
          }}
          className="hidden justify-center lg:col-span-5 lg:flex"
        >
          <div className="group relative">
            <div className="absolute -inset-2 rounded-3xl bg-yellow-400 opacity-70 blur-md transition duration-500 group-hover:opacity-100" />
            <div className="relative overflow-hidden rounded-3xl border-2 border-blue-700 bg-white p-3 shadow-2xl">
              <div
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                className="relative h-64 w-64 select-none overflow-hidden rounded-2xl bg-blue-50 sm:h-80 sm:w-80"
              >
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fill
                  unoptimized
                  priority
                  draggable={false}
                  className="pointer-events-none select-none object-cover transition duration-500 group-hover:scale-105"
                />
                {/* Protective transparent overlay to block drag/save */}
                <div className="absolute inset-0 z-10" />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs">
                <span className="font-mono font-bold text-blue-700">
                  @{PROFILE.handle}
                </span>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-emerald-700">
                  ● {lang === "vi" ? "Sẵn sàng nhận việc" : "Open to Work"}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollY > 100 ? 0 : 1 }}
        className="relative z-20 mx-auto pb-6 text-center"
      >
        <div className="inline-flex flex-col items-center gap-2">
          <span className="text-xs font-bold text-blue-700">
            {t.scrollHint}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-blue-700 p-1"
          >
            <motion.div
              className="h-1.5 w-1.5 rounded-full bg-blue-700"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Sunshine Yellow Ticker (scrolls Left -> Right) */}
      <TickerRibbon
        bgClass="bg-yellow-400"
        textClass="text-slate-900"
        direction="right"
        lang={lang}
      />
    </section>
  );
}
