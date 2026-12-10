import { useRef } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { SKILLS } from "./data";
import ThreeScene from "./ThreeScene";

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimation(ref, {
    from: { scale: 0.6, opacity: 0 },
    to: { scale: 1, opacity: 1, duration: 1.1, ease: "back.out(1.4)" },
    stagger: { selector: "[data-3d]", amount: 0.3 },
  });

  return (
    <section
      ref={ref}
      className="relative border-t border-white/5 bg-[#0a0a0a] py-32 md:py-44"
    >
      <div className="mx-auto mb-20 max-w-7xl px-6 md:px-10">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[--lime]">
          ◆ 04 — Process
        </p>
        <h2 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
          A three-act <span className="text-white/40">process.</span>
        </h2>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-32 px-6 md:px-10">
        {SKILLS.map((s, i) => {
          const reverse = i % 2 === 1;
          return (
            <div
              key={s.title}
              className={`grid items-center gap-12 md:grid-cols-2 ${reverse ? "md:[&>:first-child]:order-2" : ""}`}
            >
              <div data-3d className="relative h-[320px] w-full md:h-[420px]">
                <ThreeScene
                  shape={s.shape === "icosa" ? "icosa" : s.shape === "torus" ? "torus" : "octa"}
                  color={i === 0 ? "#7b61ff" : i === 1 ? "#c8ff00" : "#f5f5f5"}
                  parallax={0.4}
                  className="absolute inset-0"
                />
              </div>
              <div>
                <p className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-white/40">
                  0{i + 1}
                </p>
                <h3 className="font-display text-4xl font-semibold md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
                  {s.body}
                </p>
                <motion.div
                  layout
                  className="mt-8 flex flex-wrap gap-2"
                >
                  {s.tags.map((t) => (
                    <motion.span
                      layout
                      key={t}
                      whileHover={{ scale: 1.05 }}
                      className="border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-[--lime] hover:text-[--lime]"
                    >
                      {t}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
