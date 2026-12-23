"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Dumbbell, LayoutDashboard, Sparkles, Stethoscope, UtensilsCrossed, Briefcase } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import DemoCoverArt, { type DemoCoverId } from "@/components/demos/DemoCoverArt";
import { hero, liveProjects, stats } from "@/constants/site";

const HERO_ADMIN_DEMOS: {
  id: DemoCoverId;
  num: string;
  name: string;
  role: string;
  href: string;
  landingHref: string;
  dot: string;
  pill: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "savory",
    num: "03",
    name: "SavoryOS",
    role: "Restaurant QR + Kitchen KOT Admin",
    href: "/demos/savory",
    landingHref: "/demos/savory?view=landing",
    dot: "bg-amber-400",
    pill: "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300",
    icon: UtensilsCrossed,
  },
  {
    id: "auracare",
    num: "04",
    name: "AuraCare",
    role: "Clinic OPD + Doctor Queue Admin",
    href: "/demos/auracare",
    landingHref: "/demos/auracare?view=landing",
    dot: "bg-teal-400",
    pill: "border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-300",
    icon: Stethoscope,
  },
  {
    id: "pulseos",
    num: "05",
    name: "PulseOS",
    role: "Gym CRM + Owner Revenue Admin",
    href: "/demos/pulseos",
    landingHref: "/demos/pulseos?view=landing",
    dot: "bg-emerald-400",
    pill: "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    icon: Dumbbell,
  },
  {
    id: "studioos",
    num: "06",
    name: "StudioOS",
    role: "Client Proposals + GST Invoice Admin",
    href: "/demos/studioos",
    landingHref: "/demos/studioos",
    dot: "bg-[#E8C98E]",
    pill: "border-champagne/40 bg-champagne/10 text-champagne-deep dark:text-champagne",
    icon: Briefcase,
  },
];

export default function Hero() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
  };
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-32 md:pb-28 md:pt-40">
      {/* Serene drifting emerald + champagne aurora mesh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora absolute -top-24 left-[12%] h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.16] blur-[130px] dark:bg-emerald-400/[0.14]" />
        <div className="animate-aurora absolute right-[8%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-[#E8C98E]/[0.18] blur-[140px] dark:bg-[#E8C98E]/[0.11] [animation-delay:3s]" />
        <div className="absolute inset-x-0 bottom-0 h-[24rem] bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      </div>

      {/* Subtle architectural lattice fading softly */}
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_25%,transparent_100%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Delicate champagne eyebrow pill */}
          <motion.div
            variants={item}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-champagne/35 bg-surface/65 px-4 py-1.5 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(232,201,142,0.35)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-champagne-deep dark:text-champagne" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg/80">
              Digital Design &amp; Engineering Studio · Indore &amp; Global
            </span>
          </motion.div>

          {/* Poetic Sans + Italic Instrument Serif Headline */}
          <motion.h1
            variants={item}
            className="max-w-4xl font-sans text-[2.85rem] font-bold leading-[1.03] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[5rem]"
          >
            Crafting digital{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-gradient-accent pr-1">
              experiences
            </span>
            <br className="hidden sm:block" /> that feel effortless.
          </motion.h1>

          {/* Calm readable subtitle */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[18px]"
          >
            {hero.subtitle}
          </motion.p>

          {/* Dual luxurious pill CTAs */}
          <motion.div
            variants={item}
            className="mt-10 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            <MagneticButton
              href="/contact"
              variant="primary"
              className="w-full sm:w-auto px-7"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
            <MagneticButton
              href="/demos"
              variant="ghost"
              className="w-full sm:w-auto px-7"
            >
              <LayoutDashboard className="h-4 w-4" />
              Try Live Admin &amp; App Demos
            </MagneticButton>
          </motion.div>

          {/* Multi-domain capability strip */}
          <motion.p
            variants={item}
            className="mt-5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted/90"
          >
            Websites · Full Admin Panels · Client Portals · Landing Pages · CRMs · SaaS &amp; Ecommerce
          </motion.p>

          {/* Sculptural Beveled Glass Showcase Stage */}
          <motion.div
            variants={item}
            className="glass-strong card-sheen relative mt-16 w-full rounded-[2rem] p-4 sm:p-6"
          >
            {/* Top ambient inner gleam */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-accent/15 blur-[90px]" />

            <div className="relative z-10 grid gap-4 md:grid-cols-2 md:gap-5">
              {liveProjects.map((project, idx) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-fg/10 bg-bg/55 p-2.5 text-left transition-all duration-500 hover:-translate-y-1 hover:border-champagne/45 hover:shadow-[0_24px_60px_-24px_rgba(52,211,153,0.28)]"
                >
                  {/* Browser frame top bar */}
                  <div className="mb-2 flex items-center justify-between px-2 py-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-medium text-champagne-deep dark:text-champagne">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-fg">
                        {project.title}
                      </span>
                      <span className="hidden font-mono text-[10px] text-muted sm:inline">
                        · {project.category}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Live
                    </span>
                  </div>

                  {/* Uncropped live screenshot viewport */}
                  <div className="relative aspect-[1918/872] overflow-hidden rounded-xl border border-fg/[0.08] bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.cover}
                      alt={`${project.title} built by TheA21`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#061210]/85 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="text-xs font-medium text-[#F4F2EB]">
                        {project.oneLiner}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-accent to-champagne text-[#061210]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Interactive Admin-Panel & Landing Product Sandboxes */}
            <div className="relative z-10 mt-5 rounded-2xl border border-fg/10 bg-bg/55 p-4 text-left sm:p-5">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-fg/85">
                    Interactive Admin Panel + Brand Landing Sandboxes (Live DB)
                  </span>
                </div>
                <Link
                  href="/demos"
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-deep hover:underline dark:text-accent"
                >
                  Open All 4 Products <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {HERO_ADMIN_DEMOS.map((demo) => {
                  const Icon = demo.icon;
                  return (
                    <div
                      key={demo.num}
                      className="group flex flex-col justify-between rounded-xl border border-fg/10 bg-surface/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne/40 hover:shadow-lg"
                    >
                      <div>
                        <div className="mb-2.5 flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${demo.pill}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${demo.dot}`} />
                            {demo.num} Live
                          </span>
                          <Icon className="h-3.5 w-3.5 text-muted" />
                        </div>

                        <Link href={demo.href} className="block overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.02]">
                          <DemoCoverArt id={demo.id} />
                        </Link>

                        <p className="mt-3 font-sans text-base font-bold text-fg">
                          {demo.name}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-muted">
                          {demo.role}
                        </p>
                      </div>

                      <div className="mt-3.5 flex items-center gap-1.5 border-t border-fg/[0.07] pt-2.5">
                        <Link
                          href={demo.href}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#061210] transition-transform hover:scale-[1.02]"
                        >
                          App + Admin <ArrowUpRight className="h-3 w-3" />
                        </Link>
                        {demo.landingHref !== demo.href && (
                          <Link
                            href={demo.landingHref}
                            className="inline-flex items-center justify-center rounded-full border border-fg/15 bg-fg/[0.04] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-fg/80 transition-colors hover:border-champagne/40 hover:text-fg"
                          >
                            Landing
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Integrated serene studio stats strip */}
            <div className="relative z-10 mt-5 grid grid-cols-2 gap-4 rounded-2xl border border-fg/[0.07] bg-bg/45 px-5 py-4 sm:grid-cols-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center ${
                    idx > 0 ? "sm:border-l sm:border-fg/[0.08]" : ""
                  }`}
                >
                  <span className="font-sans text-2xl font-bold tracking-tight text-gradient-accent">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
