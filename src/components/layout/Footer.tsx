"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { getSupabaseClient } from "@/lib/supabase";
import { brand, nav, services } from "@/constants/site";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || submitting) return;

    setSubmitting(true);
    setStatusMsg(null);

    const supabase = getSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .insert({ email: cleaned, source: "footer" });

      if (error) {
        if (error.code === "23505") {
          setStatusMsg({
            type: "success",
            text: "✓ You're already subscribed!",
          });
          setEmail("");
        } else {
          setStatusMsg({
            type: "error",
            text: "Couldn't subscribe right now. Please try again.",
          });
        }
      } else {
        setStatusMsg({
          type: "success",
          text: "✓ Subscribed! Welcome to TheA21.",
        });
        setEmail("");
      }
    } else {
      setStatusMsg({
        type: "success",
        text: "✓ Thanks for subscribing!",
      });
      setEmail("");
    }

    setSubmitting(false);
    setTimeout(() => setStatusMsg(null), 4500);
  };

  const socialLinks = [
    { icon: Linkedin, href: brand.socials.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: brand.socials.instagram, label: "Instagram" },
    { icon: Twitter, href: brand.socials.twitter, label: "Twitter" },
    { icon: Facebook, href: brand.socials.facebook, label: "Facebook" },
  ].filter((s) => s.href);

  return (
    <footer className="relative z-10 overflow-hidden border-t border-champagne/15 bg-surface/45 px-6 pb-24 pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent" />
      <div className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[44rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 border-b border-fg/[0.08] pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-champagne-deep dark:text-champagne">
              ✦ Build · Launch · Scale
            </p>
            <h3 className="mt-2.5 font-sans text-3xl font-bold tracking-tight text-fg sm:text-4xl">
              Have something{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                remarkable
              </span>{" "}
              in mind?
            </h3>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-6 py-3.5 text-sm font-semibold text-[#061210] shadow-[0_12px_28px_-10px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5"
          >
            Start a Conversation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.4fr]">
          <div className="flex flex-col gap-5">
            <Link href="/" className="group w-fit">
              <BrandLogo size="lg" showSub />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              {brand.tagline} We craft serene, high-converting websites and
              custom web applications from Indore for brands worldwide.
            </p>
            {socialLinks.length > 0 && (
              <div className="flex gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    aria-label={label}
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-fg/12 bg-fg/[0.03] text-fg/65 transition-all duration-200 hover:-translate-y-0.5 hover:border-champagne/50 hover:text-accent-deep dark:hover:text-champagne"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-fg/50">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent-deep dark:hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-fg/50">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-muted transition-colors hover:text-accent-deep dark:hover:text-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h4 className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-fg/50">
                Contact
              </h4>
              <ul className="flex flex-col gap-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep dark:text-champagne" />
                  <a
                    href={`mailto:${brand.email}`}
                    className="break-all transition-colors hover:text-fg"
                  >
                    {brand.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep dark:text-champagne" />
                  <a
                    href={`tel:${brand.phoneRaw}`}
                    className="transition-colors hover:text-fg"
                  >
                    {brand.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne-deep dark:text-champagne" />
                  <span>{brand.address}</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-medium text-fg/65">
                Occasional notes on design &amp; web craft
              </p>
              {statusMsg ? (
                <p
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                    statusMsg.type === "error"
                      ? "border-rose-400/35 bg-rose-500/10 text-rose-400"
                      : "border-accent/35 bg-accent/10 text-accent-deep dark:text-accent"
                  }`}
                >
                  {statusMsg.text}
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="relative flex items-center"
                >
                  <input
                    type="email"
                    required
                    disabled={submitting}
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-fg/12 bg-bg/65 py-2.5 pl-3.5 pr-11 text-sm text-fg placeholder:text-fg/35 outline-none transition-colors focus:border-champagne/60 disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    aria-label="Subscribe"
                    className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#34D399] to-[#E8C98E] text-[#061210] transition-transform hover:scale-105 disabled:opacity-60"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-fg/[0.08] pt-7 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-fg">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-fg">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
