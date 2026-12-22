"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className,
  type = "button",
  disabled = false,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * 0.16, y: y * 0.16 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 overflow-hidden cursor-pointer";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#34D399] via-[#5EEAD4] to-[#E8C98E] text-[#061210] shadow-[0_12px_32px_-10px_rgba(52,211,153,0.5)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(232,201,142,0.55)]"
      : "border border-fg/15 bg-surface/65 text-fg backdrop-blur-md hover:-translate-y-0.5 hover:border-champagne/50 hover:bg-champagne/[0.08]";

  const inner = (
    <motion.span
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.3 }}
      className="relative z-10 inline-flex items-center gap-2"
    >
      {children}
    </motion.span>
  );

  const common = cn(base, styles, className);

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        animate={{ x: pos.x * 0.25, y: pos.y * 0.25 }}
        transition={{ type: "spring", stiffness: 170, damping: 18, mass: 0.3 }}
        className={common}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: pos.x * 0.25, y: pos.y * 0.25 }}
      transition={{ type: "spring", stiffness: 170, damping: 18, mass: 0.3 }}
      className={cn(common, disabled && "pointer-events-none opacity-60")}
    >
      {inner}
    </motion.button>
  );
}
