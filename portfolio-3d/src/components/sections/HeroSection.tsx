"use client";

import { useRef, type PointerEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Ping } from "@/components/canvas/HeroScene";

const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), {
  ssr: false,
});

export default function HeroSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const pings = useRef<Ping[]>([]);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const k = reduced ? 0 : 1;
  const left = useTransform(scrollYProgress, [0, 1], ["0%", `${-22 * k}%`]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", `${22 * k}%`]);
  const sink = useTransform(scrollYProgress, [0, 1], ["0%", `${14 * k}%`]);

  const sendRequest = (e: PointerEvent) => {
    if (reduced || (e.target as HTMLElement).closest("a, button")) return;
    pings.current.push({ x: e.clientX, y: e.clientY });
  };

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="hero"
        onPointerDown={sendRequest}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <HeroScene pings={pings} />
        </div>

        <h1 className="hero-title">
          <span className="hero-greeting">{t.greeting} </span>
          <motion.span style={{ x: left }} className="hero-word hero-word-a">
            <span>{t.name[0]} </span>
          </motion.span>
          <motion.span style={{ x: right }} className="hero-word hero-word-b">
            <span>{t.name[1]}</span>
          </motion.span>
        </h1>

        <motion.div style={{ y: sink }} className="hero-portrait">
          <Image
            src={PROFILE.avatar}
            alt={PROFILE.name}
            width={687}
            height={552}
            preload
            draggable={false}
            sizes="(max-width: 1099px) 130vw, 60vw"
          />
        </motion.div>

        <div className="hero-intro">
          <p className="text-xl font-bold sm:text-2xl">{PROFILE.roles[lang][0]}</p>
          <p className="mt-1 font-medium md:hidden">
            <span className="text-yellow">{t.status}</span>, {t.facts[0]}
          </p>
          <p className="max-md:hidden hero-lead mt-2 max-w-[34ch] leading-normal text-white/90">{t.lead}</p>
          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <a href="#projects" className="btn btn-yellow">
              {t.ctaProjects}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-outline">
              {t.ctaContact}
            </a>
          </div>
        </div>

        <div className="hero-facts">
          <ul>
            <li className="text-yellow">{t.status}</li>
            {t.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          {!reduced && (
            <p aria-hidden="true" className="mt-4 text-sm text-white/85">
              {t.hint}
            </p>
          )}
        </div>
      </section>

      <div aria-hidden="true" className="ticker">
        <div>
          {[0, 1, 2, 3].map((copy) => (
            <span key={copy}>
              {t.ticker.map((word) => (
                <b key={word}>{word}</b>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
