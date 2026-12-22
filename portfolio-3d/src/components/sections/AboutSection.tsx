"use client";

import { useRef, useState, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Lang, PROFILE, UI_COPY } from "@/data/profile";

export default function AboutSection({ lang }: { lang: Lang }) {
  const t = UI_COPY[lang].about;
  const layers = PROFILE.layers;
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const lastStep = useRef(0);
  const { scrollY } = useScroll();

  // Scrolling walks down the stack one layer at a time. State changes only when
  // a new step begins, so hovering or focusing a layer holds until then.
  useMotionValueEvent(scrollY, "change", () => {
    const el = sectionRef.current;
    if (!el) return;
    const { top, height } = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const pinned = height - vh;
    // Short phones do not pin: there, use the section's normal pass up the screen.
    const progress = pinned > vh * 0.5 ? -top / pinned : (vh * 0.35 - top) / (vh * 0.8);
    const step = Math.max(0, Math.min(layers.length - 1, Math.floor(progress * layers.length)));
    if (step === lastStep.current) return;
    lastStep.current = step;
    setActive(step);
  });

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="about-pin">
        <div className="wrap">
          <h2 className="sr-only">{t.title}</h2>
          <p className="about-lead">{PROFILE.about[lang]}</p>

          <div className="about-grid">
            <div className="order-last">
              <h3 className="display text-[clamp(1.5rem,2.4vw,2.125rem)] max-lg:sr-only">
                {t.stackTitle}
              </h3>
              <ul className="border-b border-line lg:mt-5">
                {layers.map((layer, i) => (
                  <li key={layer.id} className="border-t border-line">
                    <button
                      type="button"
                      aria-pressed={active === i}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                      className="group block min-h-11 w-full py-2.5 text-left lg:py-3.5"
                    >
                      <span className="block text-lg leading-snug font-bold transition-colors lg:text-xl group-aria-pressed:text-cobalt">
                        {layer.title[lang]}
                      </span>
                      {/* On phones only the chosen layer is spelled out, so the section fits one screen. */}
                      <span className="mt-0.5 block text-[0.9375rem] leading-snug text-body max-lg:hidden max-lg:group-aria-pressed:block lg:text-base">
                        {layer.desc[lang]}
                      </span>
                      <span className="sr-only">{layer.tech.join(", ")}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="stack-stage" aria-hidden="true">
              <div className="stack-3d">
                {layers.map((layer, i) => (
                  <div
                    key={layer.id}
                    className="slab"
                    data-active={active === i}
                    style={
                      {
                        "--z": layers.length - 1 - i,
                        // Everything above the chosen layer lifts off it.
                        "--lift": i < active ? 0.75 : 0,
                      } as CSSProperties
                    }
                  >
                    {layer.tech.map((name) => (
                      <span key={name}>{name}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
