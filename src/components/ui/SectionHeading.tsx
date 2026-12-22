import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        center ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-champagne/[0.08] px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-champagne-deep dark:text-champagne">
          <span className="text-[9px]">✦</span>
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl md:text-[3.35rem]">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              "max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]",
              center && "mx-auto"
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
