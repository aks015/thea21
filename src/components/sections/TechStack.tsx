"use client";

import { tech } from "@/constants/site";

export default function TechStack({ compact = false }: { compact?: boolean }) {
  const items = compact
    ? [
        "Website Design",
        "Landing Pages",
        "E-Commerce",
        "Web Applications",
        "UI/UX Systems",
        "Next.js",
        "React",
        "TypeScript",
        "Performance SEO",
      ]
    : tech;

  const doubled = [...items, ...items];

  return (
    <section
      aria-label="Capabilities and technologies"
      className="relative overflow-hidden border-y border-fg/[0.07] bg-surface/40 py-5"
    >
      <div className="group flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {doubled.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-10 whitespace-nowrap font-serif text-lg italic tracking-wide text-fg/65 sm:text-xl"
            >
              {item}
              <span className="not-italic text-xs text-champagne-deep dark:text-champagne">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
