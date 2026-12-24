"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, X, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { packages } from "@/constants/site";

interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  growth: string | boolean;
  custom: string | boolean;
}

const comparisonData: ComparisonRow[] = [
  { feature: "Number of Pages", starter: "1 Page", growth: "Up to 6 Pages", custom: "Unlimited" },
  { feature: "Visual Identity & Design", starter: "Clean Custom Layout", growth: "Premium Bespoke UI", custom: "Full Design System" },
  { feature: "Mobile Responsive Layout", starter: true, growth: true, custom: true },
  { feature: "Animations & Motion", starter: "Subtle Transitions", growth: "Custom Interactions", custom: "Rich Motion / GSAP" },
  { feature: "SEO Optimization", starter: "On-page Basic", growth: "Full Metadata & JSON-LD", custom: "Dynamic Technical SEO" },
  { feature: "Analytics & Monitoring", starter: "Google Analytics", growth: "GA4 + Event Tracking", custom: "Custom Events & Funnels" },
  { feature: "CMS / Content Updates", starter: "Code Edit", growth: "Headless CMS", custom: "Custom Admin Dashboard" },
  { feature: "Delivery Timeframe", starter: "5–7 Days", growth: "2–3 Weeks", custom: "4–8 Weeks / Milestone" },
  { feature: "Post-launch Support", starter: "7 Days", growth: "30 Days (Priority)", custom: "Custom SLA Support" },
  { feature: "Ownership of Codebase", starter: true, growth: true, custom: true },
];

export default function Packages() {
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");

  return (
    <section id="pricing" className="relative overflow-x-clip px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Investment"
          title={
            <>
              Transparent plans,{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                zero surprises
              </span>
            </>
          }
          subtitle="Clear fixed quotes upfront so you can invest in your brand with complete peace of mind."
        />

        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-champagne/25 bg-surface/70 p-1 backdrop-blur-md">
            {(["cards", "table"] as const).map((mode) => {
              const active = viewMode === mode;
              return (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`relative rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                    active ? "text-[#061210]" : "text-muted hover:text-fg"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-luxury-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E]"
                    />
                  )}
                  <span className="relative z-10">
                    {mode === "cards" ? "Package Cards" : "Compare Features"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            {viewMode === "cards" ? (
              <motion.div
                key="cards"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid items-stretch gap-6 lg:grid-cols-3"
              >
                {packages.map((pkg) => {
                  const hi = pkg.highlighted;
                  return (
                    <div
                      key={pkg.name}
                      className={`group relative flex flex-col rounded-[2rem] p-8 transition-all duration-300 ${
                        hi
                          ? "border border-champagne/45 bg-gradient-to-b from-[#0E2F27] via-[#0B221D] to-[#081714] text-[#F4F2EB] shadow-[0_32px_70px_-24px_rgba(52,211,153,0.3)] lg:-translate-y-3"
                          : "glass card-sheen hover:-translate-y-1.5 hover:border-champagne/35"
                      }`}
                    >
                      {hi && (
                        <>
                          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-champagne to-transparent" />
                          <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#061210] shadow-lg">
                            <Sparkles className="h-3 w-3" /> Recommended
                          </span>
                        </>
                      )}

                      <div className="flex items-center justify-between">
                        <h3 className="font-sans text-xl font-bold tracking-tight">
                          {pkg.name}
                        </h3>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                            hi ? "text-champagne/80" : "text-muted"
                          }`}
                        >
                          {pkg.priceNote}
                        </span>
                      </div>

                      <p
                        className={`mt-2.5 text-sm leading-relaxed ${
                          hi ? "text-[#B6CBC4]" : "text-muted"
                        }`}
                      >
                        {pkg.tagline}
                      </p>

                      <div
                        className={`mt-7 border-y py-5 ${
                          hi ? "border-white/12" : "border-fg/[0.08]"
                        }`}
                      >
                        <span
                          className={`font-sans text-4xl font-bold tracking-tight tabular-nums ${
                            hi
                              ? "bg-gradient-to-r from-[#6EE7B7] to-[#E8C98E] bg-clip-text text-transparent"
                              : "text-fg"
                          }`}
                        >
                          {pkg.price}
                        </span>
                      </div>

                      <ul className="mt-7 flex flex-col gap-3.5">
                        {pkg.features.map((f) => (
                          <li
                            key={f}
                            className={`flex items-start gap-3 text-sm ${
                              hi ? "text-[#E7EFEA]" : "text-fg/80"
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                hi
                                  ? "bg-emerald-400/20 text-emerald-300"
                                  : "bg-accent/15 text-accent-deep dark:text-accent"
                              }`}
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-9">
                        <Link
                          href="/contact"
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 ${
                            hi
                              ? "bg-gradient-to-r from-[#34D399] to-[#E8C98E] text-[#061210] shadow-lg hover:-translate-y-0.5"
                              : "border border-fg/15 bg-fg/[0.03] text-fg hover:border-champagne/50 hover:bg-champagne/[0.08]"
                          }`}
                        >
                          {pkg.cta}
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass overflow-x-auto rounded-[2rem]"
              >
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-fg/10">
                      <th className="p-5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                        Feature
                      </th>
                      <th className="p-5">
                        <span className="block font-sans text-base font-bold text-fg">
                          Starter
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-accent-deep dark:text-accent">
                          ₹25,000+
                        </span>
                      </th>
                      <th className="border-x border-champagne/20 bg-accent/[0.06] p-5">
                        <span className="flex items-center gap-1.5 font-sans text-base font-bold text-fg">
                          Growth <Sparkles className="h-3.5 w-3.5 text-champagne-deep dark:text-champagne" />
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-accent-deep dark:text-accent">
                          ₹65,000+
                        </span>
                      </th>
                      <th className="p-5">
                        <span className="block font-sans text-base font-bold text-fg">
                          Custom
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-accent-deep dark:text-accent">
                          ₹1,50,000+
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-fg/[0.07]">
                    {comparisonData.map((row) => (
                      <tr key={row.feature} className="hover:bg-fg/[0.02]">
                        <td className="p-4 pl-5 font-medium text-fg/85">
                          {row.feature}
                        </td>
                        <td className="p-4 text-muted">
                          {typeof row.starter === "boolean" ? (
                            row.starter ? (
                              <Check className="h-4 w-4 text-accent-deep dark:text-accent" />
                            ) : (
                              <X className="h-4 w-4 text-fg/25" />
                            )
                          ) : (
                            row.starter
                          )}
                        </td>
                        <td className="border-x border-champagne/15 bg-accent/[0.03] p-4 font-semibold text-fg">
                          {typeof row.growth === "boolean" ? (
                            row.growth ? (
                              <Check className="h-4 w-4 text-accent-deep dark:text-accent" />
                            ) : (
                              <X className="h-4 w-4 text-fg/25" />
                            )
                          ) : (
                            row.growth
                          )}
                        </td>
                        <td className="p-4 text-muted">
                          {typeof row.custom === "boolean" ? (
                            row.custom ? (
                              <Check className="h-4 w-4 text-accent-deep dark:text-accent" />
                            ) : (
                              <X className="h-4 w-4 text-fg/25" />
                            )
                          ) : (
                            row.custom
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-10 text-center font-mono text-[11px] text-muted">
          Indicative 2026 Indian agency rates in INR · Domain, cloud hosting &amp;
          18% GST (where applicable) billed separately.
        </p>
      </div>
    </section>
  );
}
