"use client";

import { useState } from "react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import type { Lang } from "@/data/profile";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-sky-500/30 selection:text-sky-200">
      <Navbar lang={lang} setLang={setLang} />
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <ExperienceSection lang={lang} />
      <ProjectsSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
