import { motion } from "framer-motion";
import { ParticleCanvas } from "./ParticleCanvas";
import { MagneticButton } from "./MagneticButton";
import ThreeScene from "./ThreeScene";

const EASE = [0.16, 1, 0.3, 1] as const;

function AnimatedLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.04 }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[#0a0a0a]">
      <ParticleCanvas count={70} />

      {/* 3D Avatar stand-in (swap for <Spline scene="..." /> or GLB loader) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <ThreeScene
          shape="icosa"
          color="#c8ff00"
          parallax={0.8}
          className="h-[70vmin] w-[70vmin] opacity-60"
        />
      </div>

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0a0a0a_85%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        {/* Top nav */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute left-0 right-0 top-8 mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-10"
        >
          <a href="#" className="font-display text-xl tracking-tight">
            STUDIO<span className="text-[--lime]">.</span>
          </a>
          <div className="hidden gap-10 text-xs uppercase tracking-[0.2em] text-white/60 md:flex">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
          <a href="#contact" className="text-xs uppercase tracking-[0.2em] text-[--lime]">
            Available 2026 →
          </a>
        </motion.nav>

        <div className="pt-28 md:pt-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mb-8 text-xs uppercase tracking-[0.3em] text-white/50"
          >
            ◆ Independent Design & Engineering Studio — Est. 2017
          </motion.p>

          <h1 className="font-display text-[14vw] font-bold leading-[0.95] tracking-tight md:text-[8.5vw]">
            <span className="block">
              <AnimatedLine text="HELIOS STUDIO" />
            </span>
            <span className="block text-white/40">
              <AnimatedLine text="Designs that move." delay={0.4} />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.2 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton variant="primary" onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}>
              View Work →
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Let's Talk
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-white/40"
      >
        <span className="block text-center">Scroll</span>
        <div className="mx-auto mt-3 h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
      </motion.div>
    </section>
  );
}
