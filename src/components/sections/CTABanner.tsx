"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { brand } from "@/constants/site";

export default function CTABanner() {
  const waHref = `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${brand.shortName}! I'd like to discuss a new project.`
  )}`;

  return (
    <section className="relative px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-champagne/25 bg-gradient-to-br from-[#0D2B24] via-[#091D18] to-[#061310] px-7 py-16 text-center shadow-[0_36px_90px_-30px_rgba(52,211,153,0.28)] sm:px-14 sm:py-20">
            {/* Soft drifting aurora orbs */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/25 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#E8C98E]/20 blur-[130px]" />
            <div className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-white/[0.06] px-4 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-champagne">
                ✦ Begin Your Next Chapter
              </span>
              <h3 className="mt-6 font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F4F2EB] sm:text-5xl">
                Let&apos;s build something{" "}
                <span className="font-serif text-[1.08em] font-normal italic bg-gradient-to-r from-[#6EE7B7] to-[#E8C98E] bg-clip-text text-transparent">
                  timeless.
                </span>
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-[#B7CBC5] sm:text-base">
                Tell us about your vision. We&apos;ll respond within 24 hours
                with calm clarity, creative direction, and a transparent quote.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <MagneticButton
                  href="#contact"
                  variant="primary"
                  className="w-full sm:w-auto px-7"
                >
                  Start Your Project <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-[#F4F2EB] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-champagne/50 hover:bg-white/10 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-accent" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
