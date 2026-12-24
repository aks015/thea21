"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Check,
  CreditCard,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  Lock,
  MessageCircle,
  Rocket,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { prefillContact } from "@/lib/contactPrefill";
import { brand } from "@/constants/site";

type ProjectKind = {
  id: string;
  title: string;
  shortDesc: string;
  basePrice: number;
  baseDays: number;
  includedPages: number;
  icon: React.ComponentType<{ className?: string }>;
};

const PROJECT_KINDS: ProjectKind[] = [
  {
    id: "landing",
    title: "High-Converting Landing Page",
    shortDesc: "Single-page funnel built to convert ads & outreach",
    basePrice: 25000,
    baseDays: 5,
    includedPages: 1,
    icon: Rocket,
  },
  {
    id: "website",
    title: "Multi-Page Business Website",
    shortDesc: "Bespoke editorial brand presence + SEO + analytics",
    basePrice: 65000,
    baseDays: 12,
    includedPages: 6,
    icon: Globe,
  },
  {
    id: "vertical-os",
    title: "Restaurant / Clinic / Gym OS",
    shortDesc: "Customer QR/Booking + Live Admin Console",
    basePrice: 55000,
    baseDays: 14,
    includedPages: 4,
    icon: Layers,
  },
  {
    id: "ecommerce",
    title: "Ecommerce Storefront",
    shortDesc: "Catalog, cart, online checkout & order tracking",
    basePrice: 95000,
    baseDays: 18,
    includedPages: 8,
    icon: ShoppingBag,
  },
  {
    id: "webapp",
    title: "Custom Web App + Admin Panel",
    shortDesc: "Full-stack SaaS, CRM, dashboard & database",
    basePrice: 145000,
    baseDays: 25,
    includedPages: 10,
    icon: LayoutDashboard,
  },
  {
    id: "portal",
    title: "Client Proposal & Invoice Portal",
    shortDesc: "Agency deal pipeline, milestones & GST billing",
    basePrice: 75000,
    baseDays: 14,
    includedPages: 5,
    icon: Briefcase,
  },
];

const CRAFT_TIERS = [
  {
    id: "editorial",
    label: "Clean Editorial",
    desc: "Fast, crisp UI & subtle hovers",
    addPrice: 0,
    addDays: 0,
  },
  {
    id: "signature",
    label: "Signature Motion",
    desc: "Framer transitions & luxury polish",
    addPrice: 15000,
    addDays: 3,
  },
  {
    id: "flagship",
    label: "Flagship Bespoke",
    desc: "Custom SVG art, micro-FX & storytelling",
    addPrice: 32000,
    addDays: 6,
  },
] as const;

const ADDONS = [
  {
    id: "admin-db",
    title: "Custom Admin Panel + PostgreSQL DB",
    price: 25000,
    days: 5,
    icon: Database,
  },
  {
    id: "payments",
    title: "Razorpay / UPI + Automated GST Invoice",
    price: 15000,
    days: 3,
    icon: CreditCard,
  },
  {
    id: "whatsapp",
    title: "WhatsApp Lead / Order Notifications",
    price: 10000,
    days: 2,
    icon: MessageCircle,
  },
  {
    id: "auth",
    title: "Role-Based Login & User Accounts",
    price: 12000,
    days: 3,
    icon: Lock,
  },
  {
    id: "seo",
    title: "Technical SEO + Core Web Vitals Audit",
    price: 10000,
    days: 2,
    icon: Search,
  },
  {
    id: "marketing",
    title: "Meta / Google Ad Funnel & Pixel Tracking",
    price: 15000,
    days: 4,
    icon: TrendingUp,
  },
] as const;

const QUICK_PRESETS = [
  {
    label: "Restaurant QR + KOT",
    kindId: "vertical-os",
    pages: 4,
    craftId: "signature",
    addonIds: ["admin-db", "whatsapp"],
  },
  {
    label: "Growth Brand Site",
    kindId: "website",
    pages: 6,
    craftId: "signature",
    addonIds: ["seo", "whatsapp"],
  },
  {
    label: "SaaS + Admin Platform",
    kindId: "webapp",
    pages: 12,
    craftId: "flagship",
    addonIds: ["admin-db", "payments", "auth"],
  },
] as const;

function formatINR(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

export default function ProjectEstimator() {
  const router = useRouter();
  const [selectedKindId, setSelectedKindId] = useState<string>("website");
  const [pages, setPages] = useState<number>(6);
  const [craftId, setCraftId] = useState<string>("signature");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "admin-db",
    "whatsapp",
  ]);

  const kind = useMemo(
    () => PROJECT_KINDS.find((k) => k.id === selectedKindId) || PROJECT_KINDS[1],
    [selectedKindId]
  );

  const craft = useMemo(
    () => CRAFT_TIERS.find((c) => c.id === craftId) || CRAFT_TIERS[1],
    [craftId]
  );

  const handleSelectKind = (nextKind: ProjectKind) => {
    setSelectedKindId(nextKind.id);
    setPages(nextKind.includedPages);
  };

  const applyPreset = (preset: (typeof QUICK_PRESETS)[number]) => {
    setSelectedKindId(preset.kindId);
    setPages(preset.pages);
    setCraftId(preset.craftId);
    setSelectedAddons([...preset.addonIds]);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAll = () => {
    setSelectedKindId("website");
    setPages(6);
    setCraftId("signature");
    setSelectedAddons([]);
  };

  const calculation = useMemo(() => {
    const extraPagesCount = Math.max(0, pages - kind.includedPages);
    const extraPagesCost = extraPagesCount * 3500;
    const extraPagesDays = Math.ceil(extraPagesCount * 0.8);

    const activeAddons = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsCost = activeAddons.reduce((sum, a) => sum + a.price, 0);
    const addonsDays = activeAddons.reduce((sum, a) => sum + a.days, 0);

    const totalBase =
      kind.basePrice + extraPagesCost + craft.addPrice + addonsCost;
    const lowRange = Math.round(totalBase / 1000) * 1000;
    const highRange = Math.round((totalBase * 1.15) / 1000) * 1000;

    const minDays = kind.baseDays + extraPagesDays + craft.addDays + addonsDays;
    const maxDays = Math.ceil(minDays * 1.25);

    const tierLabel =
      lowRange < 45000 ? "Starter Tier" : lowRange < 115000 ? "Growth Tier" : "Custom Flagship";

    return {
      extraPagesCount,
      extraPagesCost,
      activeAddons,
      lowRange,
      highRange,
      minDays,
      maxDays,
      tierLabel,
      kickoffAmt: Math.round((lowRange * 0.4) / 500) * 500,
    };
  }, [kind, pages, craft, selectedAddons]);

  const buildSummaryMessage = () => {
    const addonText =
      calculation.activeAddons.length > 0
        ? calculation.activeAddons.map((a) => a.title).join(", ")
        : "None selected";
    return (
      `Hi TheA21! I configured a custom project estimate:\n` +
      `• Project Type: ${kind.title}\n` +
      `• Screens / Modules: ${pages}\n` +
      `• Design Craft: ${craft.label}\n` +
      `• Add-ons: ${addonText}\n` +
      `• Estimated Budget: ${formatINR(calculation.lowRange)} – ${formatINR(
        calculation.highRange
      )}\n` +
      `• Estimated Timeline: ${calculation.minDays}–${calculation.maxDays} days\n\n` +
      `Let's refine the scope and kick this off.`
    );
  };

  const handleLockEstimate = () => {
    const msg = buildSummaryMessage();
    const mappedType =
      kind.id === "landing"
        ? "Landing Page"
        : kind.id === "ecommerce"
        ? "Ecommerce"
        : kind.id === "website"
        ? "Website"
        : "Web App";
    const mappedBudget =
      calculation.lowRange < 50000
        ? "₹25k – ₹50k"
        : calculation.lowRange < 100000
        ? "₹50k – ₹1L"
        : calculation.lowRange < 250000
        ? "₹1L – ₹2.5L"
        : "₹2.5L+";

    const hasLocalContact =
      typeof document !== "undefined" && Boolean(document.getElementById("contact"));

    if (hasLocalContact) {
      prefillContact(msg, { projectType: mappedType, budget: mappedBudget });
      return;
    }

    router.push(
      `/contact?estimate=${encodeURIComponent(msg)}&type=${encodeURIComponent(
        mappedType
      )}&budget=${encodeURIComponent(mappedBudget)}`
    );
  };

  const handleWhatsAppEstimate = () => {
    const number = brand.whatsapp.replace(/\D/g, "");
    const msg = buildSummaryMessage();
    window.open(
      `https://wa.me/${number}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="estimator" className="relative overflow-x-clip px-6 py-24 md:py-28">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.1),rgba(232,201,142,0.06)_50%,transparent_75%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="3-Click Project Estimator"
          title={
            <>
              Configure your build &amp; get an{" "}
              <span className="font-serif font-normal italic text-gradient-accent">
                instant quote
              </span>
            </>
          }
          subtitle="Pick your system type, slide the screen count, toggle features like Admin Panels or Razorpay — watch your timeline and INR range update live."
        />

        {/* Quick Presets Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            <Calculator className="h-3.5 w-3.5 text-accent-deep dark:text-accent" />
            Quick Presets:
          </span>
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded-full border border-champagne/30 bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Main 2-Col Interactive Configurator */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.25fr_0.85fr]">
          {/* LEFT: 3-Step Controls */}
          <div className="space-y-8 rounded-[2rem] border border-fg/10 bg-surface/65 p-6 backdrop-blur-xl sm:p-8">
            {/* Step 1: Project Type */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-deep dark:text-champagne">
                  01 · What Are We Building?
                </span>
                <span className="font-mono text-[11px] text-muted">
                  Base: {formatINR(kind.basePrice)}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {PROJECT_KINDS.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === selectedKindId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectKind(item)}
                      className={`group relative flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        active
                          ? "border-accent/60 bg-gradient-to-br from-accent/15 via-surface to-champagne/10 shadow-[0_12px_32px_-16px_rgba(52,211,153,0.45)]"
                          : "border-fg/10 bg-bg/45 hover:border-champagne/40 hover:bg-surface"
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          active
                            ? "border-accent/40 bg-gradient-to-br from-[#34D399] to-[#E8C98E] text-[#061210]"
                            : "border-fg/10 bg-surface text-fg/75 group-hover:text-fg"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold leading-snug text-fg">
                            {item.title}
                          </p>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {item.shortDesc}
                        </p>
                        <span className="mt-2 inline-block font-mono text-[10px] font-semibold text-accent-deep dark:text-accent">
                          From {formatINR(item.basePrice)} · {item.baseDays}d
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pages Slider & Craft Level */}
            <div className="border-t border-fg/[0.08] pt-7">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-deep dark:text-champagne">
                02 · Scope &amp; Design Craft
              </span>

              {/* Interactive Range Slider */}
              <div className="mt-4 rounded-2xl border border-fg/10 bg-bg/50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-fg">
                      Number of Pages / Screens
                    </p>
                    <p className="text-xs text-muted">
                      {kind.includedPages} included in base ·{" "}
                      {calculation.extraPagesCount > 0
                        ? `+${calculation.extraPagesCount} extra (+${formatINR(
                            calculation.extraPagesCost
                          )})`
                        : "Within base scope"}
                    </p>
                  </div>
                  <span className="rounded-xl border border-accent/35 bg-accent/15 px-3.5 py-1.5 font-mono text-sm font-bold text-accent-deep dark:text-accent">
                    {pages} {pages === 1 ? "Screen" : "Screens"}
                  </span>
                </div>

                <input
                  type="range"
                  min={1}
                  max={16}
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  aria-label="Number of pages or screens"
                  className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-fg/15 accent-[#34D399]"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] text-muted">
                  <span>1 Page</span>
                  <span>6 Pages</span>
                  <span>12 Screens</span>
                  <span>16+ Enterprise</span>
                </div>
              </div>

              {/* Design Craft Pills */}
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {CRAFT_TIERS.map((tier) => {
                  const active = tier.id === craftId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setCraftId(tier.id)}
                      className={`relative flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-champagne/60 bg-gradient-to-br from-champagne/15 to-accent/10"
                          : "border-fg/10 bg-bg/45 hover:border-champagne/35"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-fg">
                            {tier.label}
                          </span>
                          {active && (
                            <Check className="h-3.5 w-3.5 text-accent-deep dark:text-accent" />
                          )}
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-muted">
                          {tier.desc}
                        </p>
                      </div>
                      <span className="mt-2.5 block font-mono text-[10px] font-semibold text-champagne-deep dark:text-champagne">
                        {tier.addPrice === 0
                          ? "Included"
                          : `+${formatINR(tier.addPrice)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Power Add-ons */}
            <div className="border-t border-fg/[0.08] pt-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-deep dark:text-champagne">
                  03 · Power Features &amp; Integrations
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {selectedAddons.length} selected
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const Icon = addon.icon;
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all ${
                        active
                          ? "border-accent/55 bg-accent/[0.11]"
                          : "border-fg/10 bg-bg/40 hover:border-champagne/35"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? "border-accent/40 bg-accent text-[#061210]"
                              : "border-fg/10 bg-surface text-muted"
                          }`}
                        >
                          {active ? (
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          ) : (
                            <Icon className="h-3.5 w-3.5" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-fg">
                            {addon.title}
                          </p>
                          <p className="font-mono text-[10px] text-muted">
                            +{formatINR(addon.price)} · +{addon.days}d
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Velvet Quote Receipt */}
          <aside className="lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-[2rem] border border-champagne/40 bg-gradient-to-b from-[#0D2B24] via-[#091E19] to-[#061210] p-6 text-[#F4F2EB] shadow-[0_32px_70px_-24px_rgba(16,185,129,0.35)] sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-400/15 blur-3xl" />

              {/* Header */}
              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-champagne/35 bg-champagne/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne">
                  <Sparkles className="h-3 w-3" /> {calculation.tierLabel}
                </span>
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#9EB5AE] transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              </div>

              {/* Dynamic Total Range */}
              <div className="relative mt-6 border-b border-white/12 pb-6">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EB5AE]">
                  Estimated Investment (INR)
                </span>
                <motion.div
                  key={`${calculation.lowRange}-${calculation.highRange}`}
                  initial={{ opacity: 0.5, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-2 font-sans text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl"
                >
                  <span className="bg-gradient-to-r from-[#6EE7B7] to-[#E8C98E] bg-clip-text text-transparent">
                    {formatINR(calculation.lowRange)}
                  </span>{" "}
                  <span className="text-xl font-medium text-[#9EB5AE]">
                    – {formatINR(calculation.highRange)}
                  </span>
                </motion.div>

                <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#CBE0DA]">
                  <span className="rounded-lg bg-white/[0.06] px-2.5 py-1">
                    Delivery: {calculation.minDays}–{calculation.maxDays} days
                  </span>
                  <span className="rounded-lg bg-white/[0.06] px-2.5 py-1">
                    Kickoff (40%): {formatINR(calculation.kickoffAmt)}
                  </span>
                </div>
              </div>

              {/* Live Itemized Receipt */}
              <div className="relative mt-5 space-y-2.5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EB5AE]">
                  Configured Scope
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 text-[#E8EFEA]">
                    <span>
                      {kind.title} ({pages} {pages === 1 ? "screen" : "screens"})
                    </span>
                    <span className="font-mono font-semibold text-[#6EE7B7]">
                      {formatINR(kind.basePrice + calculation.extraPagesCost)}
                    </span>
                  </div>
                  {craft.addPrice > 0 && (
                    <div className="flex items-center justify-between gap-2 text-[#CBE0DA]">
                      <span>{craft.label} UI Craft</span>
                      <span className="font-mono">+{formatINR(craft.addPrice)}</span>
                    </div>
                  )}
                  <AnimatePresence initial={false}>
                    {calculation.activeAddons.map((a) => (
                      <motion.div
                        key={a.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center justify-between gap-2 text-[#CBE0DA]"
                      >
                        <span className="truncate">{a.title}</span>
                        <span className="shrink-0 font-mono">
                          +{formatINR(a.price)}
                        </span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Payment Split Strip */}
              <div className="relative mt-6 rounded-2xl border border-white/10 bg-black/25 p-3.5">
                <div className="flex justify-between font-mono text-[9px] uppercase tracking-wider text-[#9EB5AE]">
                  <span>40% Kickoff</span>
                  <span>40% Staging</span>
                  <span>20% Launch</span>
                </div>
                <div className="mt-2 flex h-1.5 gap-1 overflow-hidden rounded-full">
                  <span className="w-[40%] rounded-full bg-[#34D399]" />
                  <span className="w-[40%] rounded-full bg-[#5EEAD4]/80" />
                  <span className="w-[20%] rounded-full bg-[#E8C98E]" />
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="relative mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleLockEstimate}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] via-[#5EEAD4] to-[#E8C98E] py-3.5 text-xs font-bold uppercase tracking-wider text-[#061210] shadow-lg transition-transform hover:scale-[1.02]"
                >
                  Lock This Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppEstimate}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 py-3 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Estimate on WhatsApp
                </button>
              </div>

              <p className="relative mt-4 flex items-center justify-center gap-1.5 text-center font-mono text-[10px] text-[#9EB5AE]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#34D399]" />
                100% source code &amp; database ownership · GST extra if applicable
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
