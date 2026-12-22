"use client";

import { useEffect } from "react";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";
import { UI_COPY } from "@/data/profile";
import { setLang, useLang } from "@/lib/lang";

export default function Home() {
  const lang = useLang();

  // Screen readers pick their voice from <html lang>.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <a href="#main" className="skip-link">
        {UI_COPY[lang].skip}
      </a>
      <Navbar lang={lang} setLang={setLang} />
      <main id="main">
        <HeroSection lang={lang} />
        <AboutSection lang={lang} />
        <ExperienceSection lang={lang} />
        <ProjectsSection lang={lang} />
      </main>
      <ContactSection lang={lang} />
    </>
  );
}
