"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/constants/site";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Client Feedback"
          title={
            <>
              Trusted by teams who{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                value craft
              </span>
            </>
          }
          subtitle="Direct feedback from the teams and businesses we've partnered with."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group glass card-sheen flex flex-col gap-6 rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-champagne text-champagne"
                    />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-accent/40 transition-colors group-hover:text-accent-soft" />
              </div>

              <blockquote className="text-[15px] leading-relaxed text-fg/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-auto flex items-center gap-3.5 border-t border-fg/[0.07] pt-5">
                {t.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-11 w-11 rounded-full object-cover ring-1 ring-fg/10"
                  />
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/15 font-display text-sm font-bold text-accent-soft">
                    {initials(t.name)}
                  </span>
                )}
                <span className="flex flex-col">
                  <span className="text-sm font-bold text-fg">{t.name}</span>
                  <span className="font-mono text-[11px] text-muted">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
