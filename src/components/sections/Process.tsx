"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { process } from "@/constants/site";

export default function Process() {
  return (
    <section id="process" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our Process"
          center={false}
          title={
            <>
              Idea to launch in{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                five calm steps
              </span>
            </>
          }
          subtitle="Structured, transparent, and fast. You always know what's next and when it ships."
        />

        {/* Hairline 5-column architectural grid */}
        <div className="mt-14 grid border-t border-fg/12 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between border-b border-fg/12 py-8 transition-colors duration-300 hover:bg-accent/[0.04] sm:px-5 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0"
            >
              <div>
                <span className="font-mono text-3xl font-bold text-accent/85 transition-transform duration-300 group-hover:translate-x-1 inline-block">
                  {p.step}
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-fg">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {p.desc}
                </p>
              </div>
              <div className="mt-8 h-[2px] w-8 bg-fg/15 transition-all duration-300 group-hover:w-full group-hover:bg-accent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
