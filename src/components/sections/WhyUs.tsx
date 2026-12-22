"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyUs } from "@/constants/site";

export default function WhyUs() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              The difference is in the{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                quiet details
              </span>
            </>
          }
          subtitle="We don't just ship pages — we build durable performance and design advantages into every launch."
        />

        {/* Architectural hairline grid — visually distinct from glass card sections */}
        <div className="mt-14 grid overflow-hidden rounded-3xl border border-fg/10 bg-surface/50 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => {
            const Icon = (Icons[item.icon as keyof typeof Icons] ||
              Icons.Check) as React.ComponentType<{ className?: string }>;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: (i % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative border-b border-fg/[0.08] p-7 transition-colors duration-300 hover:bg-accent/[0.04] sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-last-child(-n+3)]:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 [&:last-child]:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 text-accent-soft transition-all duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[11px] text-fg/20 transition-colors group-hover:text-accent-soft/60">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-fg">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
