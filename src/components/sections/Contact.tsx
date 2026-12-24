"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  User,
  Building2,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { onContactPrefill } from "@/lib/contactPrefill";
import { getSupabaseClient } from "@/lib/supabase";
import { brand, budgets, projectTypes } from "@/constants/site";

const inputClass =
  "w-full rounded-xl border border-fg/10 bg-bg/50 px-4 py-3 text-sm text-fg placeholder:text-fg/35 outline-none transition-all focus:border-accent/60 focus:bg-surface focus:ring-2 focus:ring-accent/15";
const iconInputClass =
  "w-full rounded-xl border border-fg/10 bg-bg/50 py-3 pl-10 pr-4 text-sm text-fg placeholder:text-fg/35 outline-none transition-all focus:border-accent/60 focus:bg-surface focus:ring-2 focus:ring-accent/15";
const iconClass =
  "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg/35";

const pillClass = (active: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
    active
      ? "border-accent/50 bg-gradient-to-r from-[#34D399] to-[#E8C98E] text-[#061210] font-semibold"
      : "border-fg/10 bg-fg/[0.02] text-fg/65 hover:border-champagne/40 hover:text-fg"
  }`;

const emptyForm = {
  name: "",
  business: "",
  email: "",
  phone: "",
  message: "",
};

export default function Contact() {
  const [budget, setBudget] = useState(budgets[1]);
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [form, setForm] = useState(emptyForm);
  const [honey, setHoney] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToDb, setSavedToDb] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const est = params.get("estimate");
      const typeParam = params.get("type");
      const budgetParam = params.get("budget");
      if (typeParam && projectTypes.includes(typeParam)) setProjectType(typeParam);
      if (budgetParam && budgets.includes(budgetParam)) setBudget(budgetParam);
      if (est) {
        setSubmitted(false);
        setForm((f) => ({ ...f, message: est }));
      }
    }
    return onContactPrefill((message, opts) => {
      setSubmitted(false);
      if (opts?.projectType && projectTypes.includes(opts.projectType)) {
        setProjectType(opts.projectType);
      }
      if (opts?.budget && budgets.includes(opts.budget)) {
        setBudget(opts.budget);
      }
      setForm((f) => ({ ...f, message }));
    });
  }, []);

  const update =
    (key: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    if (honey) {
      setSubmitted(true);
      return;
    }

    setSending(true);

    const number = brand.whatsapp.replace(/\D/g, "");
    const text =
      `*New Project Enquiry — ${brand.name}*\n\n` +
      `*Name:* ${form.name}\n` +
      `*Business:* ${form.business || "—"}\n` +
      `*Project:* ${projectType}\n` +
      `*Email:* ${form.email}\n` +
      `*Phone:* ${form.phone || "—"}\n` +
      `*Budget:* ${budget}\n\n` +
      `*Message:*\n${form.message}`;
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    // Save lead directly to Supabase (write-only RLS — do NOT chain .select()).
    let didSave = false;
    const supabase = getSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("enquiries").insert({
        name: form.name.trim(),
        business: form.business.trim() || null,
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim() || null,
        project_type: projectType,
        budget,
        message: form.message.trim(),
        source: "website_contact",
      });
      if (!error) {
        didSave = true;
      }
    }

    const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (web3formsKey) {
      try {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `New Project Enquiry — ${form.name || "Website"}`,
            from_name: brand.name,
            name: form.name,
            business: form.business || "—",
            project_type: projectType,
            email: form.email,
            phone: form.phone || "—",
            budget,
            message: form.message,
            botcheck: honey,
          }),
        });
      } catch {
        /* non-blocking */
      }
    }

    setSavedToDb(didSave);
    setSending(false);
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setBudget(budgets[1]);
    setProjectType(projectTypes[0]);
    setHoney("");
    setSavedToDb(false);
    setSubmitted(false);
  };

  const channels = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat directly with our studio team",
      href: `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}`,
      external: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: brand.email,
      href: `mailto:${brand.email}`,
      external: false,
    },
    {
      icon: Phone,
      label: "Phone",
      value: brand.phone,
      href: `tel:${brand.phoneRaw}`,
      external: false,
    },
    {
      icon: MapPin,
      label: "Studio",
      value: brand.location,
      href: null,
      external: false,
    },
  ];

  return (
    <section id="contact" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-accent/[0.1] blur-[160px]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left — pitch + direct channel cards */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.08] px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Let&apos;s Talk
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient-accent">unforgettable.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              Share a quick overview of your idea. We&apos;ll get back within 24
              hours with thoughts, timeline, and a clear fixed quote.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map(({ icon: Icon, label, value, href, external }) => {
                const body = (
                  <div className="group flex items-center justify-between gap-3 rounded-2xl border border-fg/10 bg-surface/55 p-4 transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.05]">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-soft transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-fg/45">
                          {label}
                        </span>
                        <span className="block text-sm font-medium text-fg">
                          {value}
                        </span>
                      </div>
                    </div>
                    {href && (
                      <ArrowUpRight className="h-4 w-4 text-fg/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft" />
                    )}
                  </div>
                );

                if (!href) return <div key={label}>{body}</div>;
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {body}
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Right — form */}
        <Reveal delay={0.1}>
          <div className="glass-strong card-sheen rounded-3xl p-6 sm:p-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-16 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h3 className="font-display text-2xl font-bold text-fg">
                  {savedToDb ? "Enquiry saved!" : "Almost there!"}
                </h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted">
                  {savedToDb
                    ? "Your details are safely saved with our team, and we've also opened WhatsApp — hit Send for an even faster reply."
                    : (
                      <>
                        We&apos;ve opened WhatsApp with your brief pre-filled — just
                        hit <span className="font-semibold text-fg">Send</span> and
                        we&apos;ll reply within 24 hours.
                      </>
                    )}
                </p>
                <button
                  onClick={resetForm}
                  className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent-soft underline underline-offset-4 hover:text-fg"
                >
                  Send another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  className="hidden"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                    >
                      Name *
                    </label>
                    <div className="relative">
                      <User className={iconClass} />
                      <input
                        id="contact-name"
                        required
                        value={form.name}
                        onChange={update("name")}
                        placeholder="Rahul Sharma"
                        className={iconInputClass}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-business"
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                    >
                      Company / Brand
                    </label>
                    <div className="relative">
                      <Building2 className={iconClass} />
                      <input
                        id="contact-business"
                        value={form.business}
                        onChange={update("business")}
                        placeholder="Acme Pvt Ltd"
                        className={iconInputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                    >
                      Email *
                    </label>
                    <div className="relative">
                      <Mail className={iconClass} />
                      <input
                        id="contact-email"
                        required
                        type="email"
                        value={form.email}
                        onChange={update("email")}
                        placeholder="you@company.com"
                        className={iconInputClass}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                    >
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className={iconClass} />
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={update("phone")}
                        placeholder="+91 98765 43210"
                        className={iconInputClass}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span
                    id="ptype-label"
                    className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                  >
                    What are we building?
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-labelledby="ptype-label"
                  >
                    {projectTypes.map((p) => (
                      <button
                        type="button"
                        key={p}
                        aria-pressed={projectType === p}
                        onClick={() => setProjectType(p)}
                        className={pillClass(projectType === p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span
                    id="budget-label"
                    className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                  >
                    Estimated Budget
                  </span>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-labelledby="budget-label"
                  >
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        aria-pressed={budget === b}
                        onClick={() => setBudget(b)}
                        className={pillClass(budget === b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg/55"
                  >
                    Project Brief *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us your goals, timeline, or any reference sites you love..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="pt-1">
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    className="w-full"
                    disabled={sending}
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send Enquiry via WhatsApp <Send className="h-4 w-4" />
                      </>
                    )}
                  </MagneticButton>
                </div>

                <p className="text-center text-xs text-muted">
                  Opens WhatsApp with your details ready. By submitting you agree
                  to our{" "}
                  <Link
                    href="/privacy"
                    className="text-accent-soft underline underline-offset-2 hover:text-fg"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
