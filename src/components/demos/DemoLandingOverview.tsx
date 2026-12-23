"use client";

import { ArrowRight, CheckCircle2, LayoutDashboard, Sparkles, Users } from "lucide-react";

export interface LandingOverviewProps {
  theme: "savory" | "auracare" | "pulseos";
  eyebrow: string;
  headline: string;
  highlight: string;
  subtitle: string;
  customerLabel: string;
  adminLabel: string;
  onOpenCustomer: () => void;
  onOpenAdmin: () => void;
  metrics: { label: string; value: string }[];
  customerHeading: string;
  customerPoints: string[];
  adminHeading: string;
  adminPoints: string[];
  outcomeHeading: string;
  outcomePoints: string[];
}

const THEMES = {
  savory: {
    heroCard:
      "border-[#E6A145]/25 bg-gradient-to-br from-[#1C140F] via-[#130D0A] to-[#0D0907] text-[#FFF8F0]",
    badge: "border-[#E6A145]/30 bg-[#E6A145]/10 text-[#F4C37D]",
    highlight: "text-[#F4C37D]",
    muted: "text-[#C8B8A6]",
    primaryBtn: "bg-[#E6A145] text-[#0D0907] hover:bg-[#f0b159]",
    secondaryBtn:
      "border border-[#E6A145]/35 bg-[#E6A145]/10 text-[#F4C37D] hover:bg-[#E6A145]/20",
    subCard: "border-[#E6A145]/15 bg-[#150F0B]",
    iconAccent: "text-[#E6A145]",
    checkColor: "text-[#E6A145]",
  },
  auracare: {
    heroCard:
      "border-[#0B4F54]/15 bg-gradient-to-br from-white via-[#F4FAF9] to-[#E8F4F2] text-[#0B2B2E]",
    badge: "border-[#0B4F54]/20 bg-[#D7F2EE] text-[#0B4F54]",
    highlight: "text-[#0B7C83]",
    muted: "text-[#4D7175]",
    primaryBtn: "bg-[#0B4F54] text-white hover:bg-[#093e42]",
    secondaryBtn:
      "border border-[#0B4F54]/25 bg-white text-[#0B4F54] hover:bg-[#E9F3F2]",
    subCard: "border-[#0B4F54]/12 bg-white shadow-sm",
    iconAccent: "text-[#0B7C83]",
    checkColor: "text-emerald-600",
  },
  pulseos: {
    heroCard:
      "border-[#22C55E]/25 bg-gradient-to-br from-[#0F1B14] via-[#0B120E] to-[#080C0A] text-[#F1F5F9]",
    badge: "border-[#22C55E]/30 bg-[#22C55E]/10 text-[#4ADE80]",
    highlight: "text-[#4ADE80]",
    muted: "text-slate-400",
    primaryBtn: "bg-[#22C55E] text-[#05120A] hover:bg-[#34d56e]",
    secondaryBtn:
      "border border-[#22C55E]/35 bg-[#22C55E]/10 text-[#4ADE80] hover:bg-[#22C55E]/20",
    subCard: "border-white/10 bg-white/[0.03]",
    iconAccent: "text-[#4ADE80]",
    checkColor: "text-[#4ADE80]",
  },
} as const;

export default function DemoLandingOverview({
  theme,
  eyebrow,
  headline,
  highlight,
  subtitle,
  customerLabel,
  adminLabel,
  onOpenCustomer,
  onOpenAdmin,
  metrics,
  customerHeading,
  customerPoints,
  adminHeading,
  adminPoints,
  outcomeHeading,
  outcomePoints,
}: LandingOverviewProps) {
  const t = THEMES[theme];

  return (
    <div className="space-y-8">
      {/* Editorial Product Landing Hero */}
      <section className={`rounded-[32px] border p-7 sm:p-11 ${t.heroCard}`}>
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${t.badge}`}
        >
          <Sparkles className="h-3 w-3" /> {eyebrow}
        </span>

        <h2 className="mt-5 max-w-3xl font-sans text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
          {headline}{" "}
          <span className={`font-serif italic font-normal ${t.highlight}`}>
            {highlight}
          </span>
        </h2>

        <p className={`mt-4 max-w-2xl text-sm leading-relaxed sm:text-base ${t.muted}`}>
          {subtitle}
        </p>

        {/* Direct Interactive View Launchers */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenCustomer}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] ${t.primaryBtn}`}
          >
            <Users className="h-4 w-4" />
            {customerLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            onClick={onOpenAdmin}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-transform hover:scale-[1.02] ${t.secondaryBtn}`}
          >
            <LayoutDashboard className="h-4 w-4" />
            {adminLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Live Telemetry Strip */}
        <div className="mt-9 grid grid-cols-2 gap-3 border-t border-current/10 pt-6 sm:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label}>
              <span className={`block font-mono text-[10px] uppercase tracking-wider ${t.muted}`}>
                {m.label}
              </span>
              <span className={`mt-1 block font-sans text-xl font-bold sm:text-2xl ${t.highlight}`}>
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Column Clear Architecture Explanation */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className={`rounded-3xl border p-6 ${t.subCard}`}>
          <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${t.iconAccent}`}>
            01 / Customer Side
          </span>
          <h3 className="mt-2 font-sans text-lg font-bold">{customerHeading}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {customerPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.checkColor}`} />
                <span className={t.muted}>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-3xl border p-6 ${t.subCard}`}>
          <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${t.iconAccent}`}>
            02 / Live Admin Panel
          </span>
          <h3 className="mt-2 font-sans text-lg font-bold">{adminHeading}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {adminPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.checkColor}`} />
                <span className={t.muted}>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-3xl border p-6 ${t.subCard}`}>
          <span className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${t.iconAccent}`}>
            03 / Ready For Your Business
          </span>
          <h3 className="mt-2 font-sans text-lg font-bold">{outcomeHeading}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {outcomePoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${t.checkColor}`} />
                <span className={t.muted}>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
