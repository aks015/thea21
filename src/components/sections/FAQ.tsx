"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/constants/site";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          {/* Left sticky anchor */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="FAQ"
              center={false}
              title={
                <>
                  Questions?{" "}
                  <span className="font-serif font-normal italic text-gradient-accent">
                    Answered.
                  </span>
                </>
              }
              subtitle="Everything teams usually ask before kicking off a website or web app with us."
            />

            <Reveal delay={0.12}>
              <div className="mt-8 rounded-2xl border border-fg/10 bg-surface/60 p-5">
                <p className="text-sm font-semibold text-fg">
                  Have a specific question?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Reach out directly — we usually reply within a few hours.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-soft transition-colors hover:text-fg"
                >
                  Ask the team <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right hairline accordion */}
          <div className="border-t border-fg/10">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={faq.q} delay={i * 0.04}>
                  <div className="border-b border-fg/10 transition-colors">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left group"
                    >
                      <span
                        className={`font-display text-base font-semibold tracking-tight transition-colors sm:text-lg ${
                          isOpen
                            ? "text-accent-soft"
                            : "text-fg group-hover:text-accent-soft"
                        }`}
                      >
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.22 }}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-accent/40 bg-accent/15 text-accent-soft"
                            : "border-fg/10 bg-fg/[0.03] text-fg/60 group-hover:border-accent/30"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
