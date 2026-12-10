import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  children: ReactNode;
};

export function MagneticButton({
  variant = "primary",
  children,
  className = "",
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate3d(${x * 0.25}px, ${y * 0.35}px, 0)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0,0,0)";
  };

  const base =
    "inline-flex items-center justify-center px-7 py-4 text-sm uppercase tracking-[0.18em] font-medium transition-colors duration-300 will-change-transform";
  const variants =
    variant === "primary"
      ? "border border-[--lime] text-[--lime] hover:bg-[--lime] hover:text-black"
      : "border border-white/20 text-white hover:border-white";

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${base} ${variants} ${className}`}
      style={{ transition: "transform 0.4s var(--ease-out-cinematic), background 0.3s, color 0.3s, border-color 0.3s" }}
      {...rest}
    >
      {children}
    </button>
  );
}
