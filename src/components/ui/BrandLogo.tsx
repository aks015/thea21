import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Luxury Velvet Emerald & Champagne monogram for TheA21.
 */
export function BrandLogo({
  size = "md",
  showSub = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  showSub?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const iconDim = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const textClass =
    size === "lg"
      ? "text-2xl tracking-[-0.03em]"
      : size === "sm"
      ? "text-base tracking-[-0.02em]"
      : "text-[1.2rem] tracking-[-0.025em]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-champagne/30 bg-[#0A201B] shadow-[0_8px_20px_-8px_rgba(52,211,153,0.35)] transition-transform duration-300 group-hover:scale-105",
          iconDim
        )}
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[88%] w-[88%]"
          aria-hidden
        >
          <defs>
            <linearGradient
              id={`g-${uid}`}
              x1="174"
              y1="322"
              x2="382"
              y2="214"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#E8C98E" />
              <stop offset="100%" stopColor="#F5E2B8" />
            </linearGradient>
          </defs>
          <path
            d="M244 102L102 392H170L244 228L280 304L322 286L244 102Z"
            fill="#F6F4EE"
          />
          <path
            d="M302 344L326 392H394L354 306L302 344Z"
            fill="#F6F4EE"
          />
          <path
            d="M174 322L368 214L382 246L188 354L174 322Z"
            fill={`url(#g-${uid})`}
          />
          <path
            d="M404 334L416 364L446 376L416 388L404 418L392 388L362 376L392 364L404 334Z"
            fill="#E8C98E"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className={cn("font-display font-bold text-fg", textClass)}>
          TheA21
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-gradient-to-tr from-accent to-champagne align-baseline" />
        </span>
        {showSub && (
          <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-champagne-deep dark:text-champagne/80">
            Digital Studio
          </span>
        )}
      </span>
    </span>
  );
}
