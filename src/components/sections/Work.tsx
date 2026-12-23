"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectMockup from "@/components/sections/ProjectMockup";
import { projects, liveProjects } from "@/constants/site";

const LIVE_DEMO_ROUTES: Record<string, string> = {
  savory: "/demos/savory",
  medicare: "/demos/auracare",
  pulsefit: "/demos/pulseos",
  nimbus: "/demos/studioos",
  atelier: "/demos/studioos",
};

const tabs = ["All", "Web Apps", "Landing Pages", "E-commerce", "Websites"] as const;
type TabType = (typeof tabs)[number];

function getProjectCategories(slug: string): TabType[] {
  const cats: TabType[] = [];
  if (slug === "topnotes" || slug === "prepmeet" || slug === "nimbus") {
    cats.push("Web Apps");
  }
  if (slug === "pulsefit") {
    cats.push("Landing Pages");
  }
  if (slug === "wanderly" || slug === "savory") {
    cats.push("E-commerce");
  }
  if (
    slug === "topnotes" ||
    slug === "prepmeet" ||
    slug === "savory" ||
    slug === "medicare" ||
    slug === "atelier"
  ) {
    cats.push("Websites");
  }
  return cats;
}

export default function Work({ limit }: { limit?: number }) {
  const [activeTab, setActiveTab] = useState<TabType>("All");

  const combinedProjects = [
    ...liveProjects.map((p) => ({ ...p, isLive: true })),
    ...projects.map((p) => ({ ...p, isLive: false })),
  ];

  const filteredProjects = combinedProjects.filter((project) => {
    if (activeTab === "All") return true;
    return getProjectCategories(project.slug).includes(activeTab);
  });

  const displayedProjects = limit
    ? filteredProjects.slice(0, limit)
    : filteredProjects;

  return (
    <section id="work" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            center={false}
            className="items-center text-center lg:items-start lg:text-left"
            title={
              <>
                Selected work that{" "}
                <span className="font-serif font-normal italic text-gradient-accent">
                  speaks softly
                </span>
              </>
            }
            subtitle="Live products in production alongside bespoke industry concepts engineered for speed and conversion."
          />

          {/* Segmented filter bar with sliding active pill — single line on desktop */}
          <div className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-fg/10 bg-surface/60 p-1.5 backdrop-blur-md sm:flex-nowrap shrink-0">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                    isActive ? "text-[#061210]" : "text-fg/60 hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => {
              const coverImg =
                "cover" in project && project.cover ? project.cover : null;
              const hasUrl = "url" in project && project.url;
              const liveDemoHref = LIVE_DEMO_ROUTES[project.slug];

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  key={project.slug}
                  className="group glass card-sheen relative flex flex-col overflow-hidden rounded-3xl p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/55 sm:p-4"
                >
                  {/* Browser Mockup Frame */}
                  <Link
                    href={liveDemoHref ?? `/work/${project.slug}`}
                    className="relative block overflow-hidden rounded-2xl border border-fg/10 bg-surface"
                    aria-label={
                      liveDemoHref
                        ? `Launch ${project.title} live interactive demo`
                        : `View ${project.title} case study`
                    }
                  >
                    {/* Browser Top Bar — LIVE badge lives cleanly here, never blocking logos */}
                    <div className="flex items-center justify-between border-b border-fg/[0.07] bg-fg/[0.03] px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                      </div>
                      <span className="mx-3 flex h-5 max-w-[60%] flex-1 items-center justify-center truncate rounded-md bg-fg/[0.04] px-2.5 font-mono text-[10px] text-fg/45">
                        {project.isLive && hasUrl
                          ? project.url
                              .replace(/^https?:\/\//, "")
                              .replace(/\/$/, "")
                          : liveDemoHref
                          ? `thea21.in${liveDemoHref}`
                          : `thea21.in/work/${project.slug}`}
                      </span>
                      {project.isLive || liveDemoHref ? (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          </span>
                          {liveDemoHref ? "Sandbox" : "Live"}
                        </span>
                      ) : (
                        <span className="w-8 shrink-0" aria-hidden />
                      )}
                    </div>

                    {/* Thumbnail Viewport */}
                    <div
                      className={`relative aspect-[16/9] overflow-hidden ${
                        project.isLive && coverImg ? "bg-[#fafafe]" : "bg-fg/[0.03]"
                      }`}
                    >
                      {project.isLive && coverImg ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={coverImg}
                          alt={`${project.title} screenshot built by TheA21`}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
                          <ProjectMockup
                            variant={
                              "variant" in project
                                ? project.variant
                                : "restaurant"
                            }
                          />
                        </div>
                      )}

                      {/* Hover Overlay (now properly clickable inside Link with valid z-20) */}
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/70 opacity-0 backdrop-blur-[3px] transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061210] shadow-xl transition-transform duration-300 group-hover:scale-105">
                          {liveDemoHref ? "Launch Live Demo" : "View Case Study"}{" "}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>

                  {/* Meta Content */}
                  <div className="flex flex-1 flex-col px-2.5 pb-2 pt-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold tracking-tight text-fg transition-colors group-hover:text-accent-soft">
                          <Link href={`/work/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                          {project.category}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider ${
                          project.isLive
                            ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                            : "border border-accent/25 bg-accent/10 text-accent-soft"
                        }`}
                      >
                        {project.isLive ? "Production" : "Concept"}
                      </span>
                    </div>

                    {/* Impact metric line */}
                    <p className="mt-3.5 rounded-xl border border-accent/15 bg-accent/[0.06] px-3.5 py-2 text-[13px] font-medium text-accent-soft">
                      {project.oneLiner}
                    </p>

                    {/* Blurb */}
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                      {project.blurb}
                    </p>

                    {/* Footer: Stack + Link */}
                    <div className="mt-auto pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-fg/[0.07] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-fg/[0.05] px-2 py-0.5 font-mono text-[10px] font-medium text-fg/60"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3">
                          {liveDemoHref && (
                            <Link
                              href={liveDemoHref}
                              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#061210] shadow-sm transition-transform hover:scale-105"
                            >
                              Live Demo
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          )}
                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-fg/75 transition-colors hover:text-accent-soft"
                          >
                            Case study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Home Page CTA */}
        {limit && filteredProjects.length > limit && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">
            <Link
              href="/demos"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] via-[#5EEAD4] to-[#E8C98E] px-7 py-3.5 text-sm font-bold text-[#061210] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              Try Interactive Live Demos
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-surface/60 px-7 py-3.5 text-sm font-semibold text-fg transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-[#34D399] hover:to-[#E8C98E] hover:text-[#061210]"
            >
              View All {combinedProjects.length} Projects
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
