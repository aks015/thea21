"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight, Check, Lock, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/constants/site";

/** Handcrafted miniature visual artwork inside each service bento card */
function ServiceVisual({ slug }: { slug: string }) {
  if (slug === "website-design") {
    return (
      <div className="relative flex h-28 items-center justify-between overflow-hidden rounded-2xl border border-fg/[0.08] bg-bg/50 px-5">
        <div className="flex flex-col gap-2">
          <div className="h-2.5 w-24 rounded-full bg-fg/20" />
          <div className="h-2 w-16 rounded-full bg-fg/10" />
          <div className="mt-1 flex gap-1.5">
            <span className="h-5 w-5 rounded-full bg-[#0D2822] ring-1 ring-fg/15" />
            <span className="h-5 w-5 rounded-full bg-[#34D399]" />
            <span className="h-5 w-5 rounded-full bg-[#E8C98E]" />
            <span className="h-5 w-5 rounded-full bg-[#F4F2EB] ring-1 ring-fg/15" />
          </div>
        </div>
        <div className="flex h-16 w-24 flex-col gap-1.5 rounded-xl border border-champagne/25 bg-surface/80 p-2 shadow-sm">
          <div className="h-1.5 w-10 rounded-full bg-accent/70" />
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            <div className="rounded-md bg-accent/15" />
            <div className="rounded-md bg-champagne/20" />
          </div>
        </div>
      </div>
    );
  }

  if (slug === "landing-pages") {
    const bars = [28, 42, 38, 58, 66, 84, 100];
    return (
      <div className="relative flex h-28 items-end justify-between gap-4 overflow-hidden rounded-2xl border border-fg/[0.08] bg-bg/50 p-4">
        <div className="mb-1 flex flex-col gap-1">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-3 w-3" /> +142%
          </span>
          <span className="font-mono text-[10px] text-muted">
            Conversion Lift
          </span>
        </div>
        <div className="flex h-16 flex-1 items-end justify-end gap-1.5">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`w-3.5 rounded-t-md transition-all duration-500 group-hover:opacity-100 ${
                i === bars.length - 1
                  ? "bg-gradient-to-t from-accent to-champagne"
                  : "bg-accent/25 group-hover:bg-accent/45"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (slug === "ecommerce-development") {
    return (
      <div className="relative flex h-28 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-fg/[0.08] bg-bg/50 px-5">
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-fg/[0.08] bg-surface/80 p-3 shadow-sm">
          <div className="h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br from-emerald-400/35 to-champagne/35" />
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-20 rounded-full bg-fg/20" />
            <div className="h-2 w-12 rounded-full bg-accent/55" />
          </div>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[#061210]">
            <Check className="h-3.5 w-3.5" />
          </span>
        </div>
        <span className="hidden items-center gap-1 rounded-full border border-champagne/30 bg-champagne/10 px-2.5 py-1 font-mono text-[10px] text-champagne-deep dark:text-champagne sm:inline-flex">
          <Lock className="h-3 w-3" /> Fast Pay
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-28 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-fg/[0.08] bg-bg/50 p-4">
      <div className="grid w-full grid-cols-3 gap-2.5">
        {[
          { label: "Uptime", val: "99.9%" },
          { label: "Latency", val: "42ms" },
          { label: "Active", val: "12.4k" },
        ].map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-fg/[0.08] bg-surface/80 p-2.5"
          >
            <span className="block font-mono text-[9px] uppercase tracking-wider text-muted">
              {m.label}
            </span>
            <span className="mt-1 block font-sans text-base font-bold text-gradient-accent">
              {m.val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = (Icons[service.icon as keyof typeof Icons] ||
    Icons.Sparkles) as React.ComponentType<{ className?: string }>;

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <Link href={`/services/${service.slug}`} className="block h-full">
        <div
          ref={ref}
          onMouseMove={handleMove}
          className="group glass card-sheen relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-champagne/40 hover:shadow-[0_28px_64px_-24px_rgba(52,211,153,0.24)] sm:p-7"
        >
          {/* Soft aurora spotlight following cursor */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(52,211,153,0.12), rgba(232,201,142,0.06) 45%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-1 flex-col">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-champagne/25 bg-gradient-to-br from-accent/15 to-champagne/10 text-accent-deep dark:text-accent transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs text-muted">0{index + 1}</span>
            </div>

            {/* Miniature handcrafted UI graphic */}
            <ServiceVisual slug={service.slug} />

            <h3 className="mt-6 font-sans text-2xl font-bold tracking-tight text-fg transition-colors group-hover:text-accent-deep dark:group-hover:text-accent">
              {service.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              {service.desc}
            </p>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between border-t border-fg/[0.08] pt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg/65 transition-colors group-hover:text-champagne-deep dark:group-hover:text-champagne">
                  Learn more
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-fg/12 bg-fg/[0.03] text-fg/70 transition-all duration-300 group-hover:border-champagne/50 group-hover:bg-gradient-to-tr group-hover:from-accent group-hover:to-champagne group-hover:text-[#061210]">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Every Type of Digital System"
          title={
            <>
              Websites,{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                admin panels
              </span>{" "}
              &amp; custom software
            </>
          }
          subtitle="High-converting landing pages, multi-role admin dashboards, POS/KOT tools, CRMs, booking engines, ecommerce & full-stack SaaS tailored to your workflow."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
