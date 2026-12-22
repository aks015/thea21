import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export default function Marquee({ items, reverse, className }: Props) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-3 pr-3",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
          "group-hover:[animation-play-state:paused]"
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-fg/[0.08] bg-surface/70 px-4 py-2 font-mono text-xs font-medium tracking-wide text-fg/75 transition-colors hover:border-accent/40 hover:text-accent-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent/80" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
