"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import { stats } from "@/constants/site";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-champagne/[0.08] px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-champagne-deep dark:text-champagne">
            <span>✦</span> Studio Ethos
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mx-auto mt-8 max-w-4xl font-sans text-3xl font-semibold leading-[1.24] tracking-[-0.025em] text-fg sm:text-4xl md:text-[2.75rem]">
            We design websites and digital products that feel{" "}
            <span className="font-serif font-normal italic text-gradient-accent">
              calm, refined,
            </span>{" "}
            and effortlessly convert visitors into{" "}
            <span className="font-serif font-normal italic text-gradient-accent">
              lasting customers.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            No visual noise, no rushed templates. Every detail — typography,
            whitespace, motion cadence, and code speed — is tuned to make your
            brand stand apart naturally.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass card-sheen rounded-3xl p-6"
            >
              <CountUp
                value={stat.value}
                className="block font-sans text-3xl font-bold text-gradient-accent sm:text-4xl"
              />
              <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
