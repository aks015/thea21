"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { promises } from "@/constants/site";

export default function Promise() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent/[0.08] blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          {/* Sticky left editorial header */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Our Guarantee"
              center={false}
              title={
                <>
                  Why brands{" "}
                  <span className="font-serif font-normal italic text-gradient-accent">
                    trust TheA21
                  </span>
                </>
              }
              subtitle="No fine print, no hidden retainers. Every single project ships with these six commitments."
            />
          </div>

          {/* Clean hairline list on right */}
          <div className="border-t border-fg/10">
            {promises.map((p, i) => {
              const Icon = (Icons[p.icon as keyof typeof Icons] ||
                Icons.Check) as React.ComponentType<{ className?: string }>;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-start gap-5 border-b border-fg/10 py-6 transition-colors hover:border-accent/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 pt-0.5">
                    <h3 className="font-display text-lg font-bold tracking-tight text-fg">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
