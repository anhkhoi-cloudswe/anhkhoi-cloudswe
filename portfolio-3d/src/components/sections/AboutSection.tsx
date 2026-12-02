"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, Cpu, Layers } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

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

          <div className="mt-8 flex flex-wrap gap-2.5">
            {PROFILE.techStack.map((tech) => (
              <span
                key={tech.name}
                className="rounded-xl border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-600 hover:text-blue-700"
              >
                {tech.name}
              </span>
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
