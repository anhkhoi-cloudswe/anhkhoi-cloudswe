"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, Cpu, Layers } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

function TechLogo({ name }: { name: string }) {
  const cls = "h-4 w-4 shrink-0";
  switch (name) {
    case "Go":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#00ADD8" aria-hidden="true">
          <path d="M1.8 11.4c-.3 0-.4-.2-.3-.4l.8-1.1c.2-.2.5-.4.8-.4h6.8c.3 0 .4.2.3.5l-.4 1c-.1.2-.4.4-.7.4H1.8zm-1.5 2.5c-.3 0-.4-.2-.3-.4l.8-1.1c.2-.2.5-.4.8-.4h8.6c.3 0 .4.2.4.5l-.2 1c0 .2-.3.4-.6.4H.3zm3.6 2.5c-.3 0-.4-.2-.2-.5l.6-.9c.2-.2.5-.4.8-.4h4.5c.3 0 .4.2.4.5l-.1.9c0 .2-.3.4-.6.4H3.9zm13.4-8.2c-2.6 0-4.7 1.8-4.7 4.4 0 2.5 1.9 4.3 4.5 4.3 2.7 0 4.8-1.8 4.8-4.4 0-2.5-2-4.3-4.6-4.3zm-.1 6.7c-1.3 0-2.2-1-2.2-2.3 0-1.4.9-2.4 2.2-2.4 1.3 0 2.2 1 2.2 2.4 0 1.3-.9 2.3-2.2 2.3z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M13.5 11.5h2.2v7h-1.8v-7h-2.1V10h5.8v1.5h-2.1zm4.6 5.2c.4.3.9.5 1.5.5.7 0 1.1-.3 1.1-.7 0-.4-.3-.6-1.1-.9-1.2-.4-1.9-1-1.9-2.1 0-1.2 1-2 2.5-2 .8 0 1.4.2 1.9.5l-.5 1.4c-.4-.2-.8-.4-1.4-.4-.6 0-.9.2-.9.6 0 .4.3.6 1.2.9 1.2.4 1.8 1 1.8 2.1 0 1.3-1 2.1-2.6 2.1-.9 0-1.7-.2-2.2-.6l.6-1.4z" fill="#fff" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#0F172A" />
          <path d="M8.5 16.5V7.8l8.8 11.2M15.5 7.8v5.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="#087EA4" strokeWidth="1.4" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#087EA4" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" aria-hidden="true">
          <path
            d="M6.5 14.5h10.8a3.2 3.2 0 0 0 .4-6.37A4.5 4.5 0 0 0 9 7.2a3.8 3.8 0 0 0-2.5 7.3Z"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M5.5 17.8c4.2 2.2 8.8 2.2 13 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.5 16.5l2.3.7-.7 2.2" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#2496ED" aria-hidden="true">
          <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm0 3h2v2h-2v-2zm-3 0h2v2H7v-2zm6 0h2v2h-2v-2zm3 0h2v2h-2v-2zm4.8 1.4c-.5-.3-1.6-.4-2.3-.2-.2-.9-.9-1.6-1.6-2l-.4-.2-.2.4c-.3.6-.4 1.5-.1 2.2-.4.2-1 .3-1.4.3H2.6l-.1.5c-.2 1.7.3 3.4 1.3 4.6 1.2 1.4 3 2.1 5.3 2.1 4.8 0 8.5-2.2 10.2-6.2.7 0 2.1 0 2.8-1.3l.1-.2-.4-.4z" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#336791" aria-hidden="true">
          <path d="M12 3C7.5 3 4 6.2 4 10.3c0 2.4 1.2 4.5 3 5.8v3.4c0 .8.7 1.5 1.5 1.5h1c.8 0 1.5-.7 1.5-1.5v-1.8h2v1.8c0 .8.7 1.5 1.5 1.5h1c.8 0 1.5-.7 1.5-1.5v-3.4c1.8-1.3 3-3.4 3-5.8C20 6.2 16.5 3 12 3z" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="#06B6D4" aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.6-2zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9 1 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-.9-1-2-2-4.6-2z" />
        </svg>
      );
    default:
      return (
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-blue-100 text-[9px] font-black text-blue-700" aria-hidden="true">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

const CAPABILITIES = {
  en: [
    {
      icon: Cloud,
      title: "Cloud-Native & DevOps",
      desc: "AWS, Docker, Kubernetes, CI/CD pipelines & resilient microservices.",
    },
    {
      icon: Code2,
      title: "Full-Stack Engineering",
      desc: "Next.js, TypeScript, React, Node.js, Python & clean REST/GraphQL APIs.",
    },
    {
      icon: Cpu,
      title: "AI & Automation",
      desc: "LLM workflows, n8n/agent orchestration & intelligent developer tools.",
    },
    {
      icon: Layers,
      title: "Interactive 3D & UI/UX",
      desc: "Three.js, WebGL, Framer Motion & high-craft responsive interfaces.",
    },
  ],
  vi: [
    {
      icon: Cloud,
      title: "Cloud-Native & DevOps",
      desc: "AWS, Docker, Kubernetes, CI/CD pipelines & kiến trúc microservices.",
    },
    {
      icon: Code2,
      title: "Kỹ thuật Full-Stack",
      desc: "Next.js, TypeScript, React, Node.js, Python & thiết kế API tối ưu.",
    },
    {
      icon: Cpu,
      title: "AI & Tự động hóa",
      desc: "Quy trình LLM, tích hợp AI agent & công cụ tự động hóa thông minh.",
    },
    {
      icon: Layers,
      title: "3D Tương tác & UI/UX",
      desc: "Three.js, WebGL, Framer Motion & giao diện web mượt mà, tinh tế.",
    },
  ],
} as const;

export default function AboutSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].about;

  return (
    <section
      id="about"
      className="bg-grid-paper relative py-24 text-slate-900"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-extrabold tracking-widest text-blue-700 uppercase">
            ✦ {t.subtitle}
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-blue-700 sm:text-4xl">
            {t.title}
          </h2>
          <div className="mt-3 h-0.5 w-24 bg-blue-700" />
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {PROFILE.about[lang]}
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
              <h3 className="font-bold text-slate-900">
                {lang === "vi" ? "🎯 Chuyên môn chính" : "🎯 Core Expertise"}
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                {lang === "vi"
                  ? "Phát triển Backend scalable, CI/CD pipeline, AWS infrastructure, real-time systems, và integration API."
                  : "Building scalable backends, designing cloud architectures, optimizing performance, and crafting efficient APIs."}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
              <h3 className="font-bold text-slate-900">
                {lang === "vi" ? "💡 Yêu thích" : "💡 Passion"}
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                {lang === "vi"
                  ? "Tạo ra những công cụ AI thông minh, trải nghiệm 3D tương tác, và giải quyết những thách thức phức tạp."
                  : "Creating intelligent AI-powered tools, crafting interactive 3D experiences, and solving complex technical challenges."}
              </p>
            </div>
          </div>

          <div className="tech-stack mt-8 flex flex-wrap gap-2.5" role="list" aria-label="Technology stack">
            {PROFILE.techStack.map((tech) => (
              <motion.span
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.08, y: -2 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="skill inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
                role="listitem"
              >
                <TechLogo name={tech.name} />
                <span>{tech.name}</span>
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CAPABILITIES[lang].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-blue-100 bg-white/90 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
