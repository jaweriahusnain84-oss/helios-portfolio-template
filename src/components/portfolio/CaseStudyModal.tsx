import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { CaseStudy } from "./data";

type Props = {
  project: CaseStudy | null;
  onClose: () => void;
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function CaseStudyModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] overflow-y-auto bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.article
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative mx-auto my-10 max-w-5xl bg-[#0f0f0f] text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center border border-white/20 text-white/80 transition-colors hover:border-[--lime] hover:text-[--lime]"
            >
              ✕
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.hero}
                alt={project.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xs uppercase tracking-[0.3em] text-[--lime]">
                  {project.category} · {project.year}
                </p>
                <h3 className="mt-3 font-display text-5xl font-bold md:text-7xl">
                  {project.name}
                </h3>
              </div>
            </div>

            <div className="grid gap-10 p-8 md:grid-cols-3 md:p-12">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">
                  Role
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 md:space-y-8">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/40">
                    Challenge
                  </p>
                  <p className="text-lg leading-relaxed text-white/80">
                    {project.challenge}
                  </p>
                </div>
                <div className="mt-6 md:mt-0">
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/40">
                    Solution
                  </p>
                  <p className="text-lg leading-relaxed text-white/80">
                    {project.solution}
                  </p>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-3 border-b border-[--lime] pb-1 text-sm uppercase tracking-[0.2em] text-[--lime]"
                >
                  Visit live site →
                </a>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
