import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Database,
  Dumbbell,
  Layers,
  LayoutDashboard,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

export const metadata: Metadata = {
  title: "Live Product Demos — SavoryOS, AuraCare, PulseOS & StudioOS",
  description:
    "Test-drive TheA21's full-stack admin panel products, landing pages & customer portals backed by live Supabase Postgres: SavoryOS, AuraCare, PulseOS & StudioOS.",
};

const FLAGSHIP_DEMOS = [
  {
    number: "01",
    name: "SavoryOS",
    industry: "Hospitality & Dining",
    href: "/demos/savory",
    landingHref: "/demos/savory?view=landing",
    accent: "from-amber-400/25 via-orange-500/10 to-transparent",
    badgeClass: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    dotColor: "bg-amber-400",
    tagline:
      "Brand Landing Page + Table QR Menu synced live with an interactive Kitchen Display Admin (KOT).",
    views: ["Product Landing", "Guest Table QR", "Kitchen Admin (KOT)"],
    highlights: [
      "Curated menu with GST invoice tray & instant table selection",
      "Real-time Supabase KOT queue (Pending → Preparing → Ready)",
      "Full Restaurant Landing Page explaining ROI & workflow clearly",
    ],
    buildRange: "₹45,000 – ₹75,000",
    timeline: "2–3 Weeks",
    icon: UtensilsCrossed,
    previewBg: "bg-[#120D0A] border-amber-500/25 text-[#FFF8F0]",
    previewChip: "Table 04 • ₹1,420 GST Ready",
    previewMetric: "KOT Sync < 400ms",
  },
  {
    number: "02",
    name: "AuraCare",
    industry: "Clinics & OPD",
    href: "/demos/auracare",
    landingHref: "/demos/auracare?view=landing",
    accent: "from-teal-400/25 via-cyan-500/10 to-transparent",
    badgeClass: "border-teal-400/30 bg-teal-400/10 text-teal-300",
    dotColor: "bg-teal-400",
    tagline:
      "Clinic Landing Page + Patient OPD Token Booking paired with a live Doctor & Reception Queue Admin.",
    views: ["Product Landing", "Patient Booking", "Doctor Admin Queue"],
    highlights: [
      "Specialist selection with slot locking & instant Digital OPD Pass",
      "One-tap 'Call Next Patient →' live clinic queue progression",
      "WhatsApp confirmation share + clear Clinic overview landing view",
    ],
    buildRange: "₹55,000 – ₹90,000",
    timeline: "3 Weeks",
    icon: Stethoscope,
    previewBg: "bg-[#091E24] border-teal-400/25 text-[#F0FDFA]",
    previewChip: "Token #A-104 • Dr. Mehta",
    previewMetric: "Zero Waiting Chaos",
  },
  {
    number: "03",
    name: "PulseOS",
    industry: "Fitness & Clubs",
    href: "/demos/pulseos",
    landingHref: "/demos/pulseos?view=landing",
    accent: "from-emerald-400/25 via-teal-500/10 to-transparent",
    badgeClass: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    dotColor: "bg-emerald-400",
    tagline:
      "Fitness Studio Landing + Public Join Portal synced to an Executive Owner Revenue Admin CRM.",
    views: ["Product Landing", "Owner Admin CRM", "Public Join Portal"],
    highlights: [
      "Live MRR revenue chart, active members & expiry alert dashboard",
      "1-click +30d membership renewal & pre-filled WhatsApp nudges",
      "Public transformation plan cards writing new members to Postgres",
    ],
    buildRange: "₹50,000 – ₹85,000",
    timeline: "2–3 Weeks",
    icon: Dumbbell,
    previewBg: "bg-[#081512] border-emerald-400/25 text-[#ECFDF5]",
    previewChip: "MRR Telemetry • Active CRM",
    previewMetric: "+34% Renewal Rate",
  },
  {
    number: "04",
    name: "StudioOS",
    industry: "Agencies & B2B Portals",
    href: "/demos/studioos",
    landingHref: null,
    accent: "from-[#E8C98E]/25 via-emerald-500/10 to-transparent",
    badgeClass: "border-champagne/35 bg-champagne/10 text-champagne",
    dotColor: "bg-[#E8C98E]",
    tagline:
      "Used by TheA21 daily: Client Proposal, Live Milestone Tracker & Printable GST Invoice Portal.",
    views: ["Studio Admin Console", "Client Proposal Room", "GST Tax Invoice"],
    highlights: [
      "Publish shareable client proposal links (?deal=A21-201) in 10s",
      "1-click Online Proposal Approval & 5-stage project roadmap sync",
      "Instant printable SAC 998314 GST Tax Invoice & payment tracking",
    ],
    buildRange: "₹45,000 – ₹80,000",
    timeline: "2 Weeks",
    icon: Briefcase,
    previewBg: "bg-[#0A0D12] border-[#E8C98E]/30 text-[#F5F3EE]",
    previewChip: "Deal #A21-201 • Scope Approved",
    previewMetric: "In-House Daily OS",
  },
] as const;

const SYSTEM_CAPABILITIES = [
  "Role-Based Admin Panels",
  "Client Proposal & Billing Portals",
  "Restaurant POS & Kitchen KOT",
  "Clinic OPD & Appointment Queues",
  "SaaS Subscription Dashboards",
  "High-Converting Landing Pages",
  "Headless Ecommerce & Inventory",
  "WhatsApp & Razorpay Automations",
];

export default function DemosHubPage() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <ScrollToTop />
      <WhatsAppFab />
      <Navbar />

      <main className="relative overflow-hidden pt-28 pb-24 sm:pt-36">
        {/* Ambient Velvet Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(52,211,153,0.14),rgba(232,201,142,0.06)_45%,transparent_72%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Full-Stack Admin Panels & Interactive Products"
            title={
              <>
                Test-drive our{" "}
                <span className="font-serif italic font-normal text-gradient">
                  live software
                </span>{" "}
                before you commission yours.
              </>
            }
            subtitle="TheA21 builds websites of every kind — from conversion landing pages to complete admin panels, CRMs, booking queues, and client portals backed by live PostgreSQL."
          />

          {/* Live Architecture Strip */}
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
            {[
              {
                icon: Layers,
                title: "Landing + Customer + Admin",
                desc: "Every flagship system includes Brand Landing, Customer UI & Admin Console",
              },
              {
                icon: Database,
                title: "Live Supabase Sync",
                desc: "Orders, OPD tokens, gym renewals & client deals persist across reloads",
              },
              {
                icon: LayoutDashboard,
                title: "Every Custom Workflow",
                desc: "Built cleanly with auth, analytics, Razorpay UPI, WhatsApp & PDF invoices",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-fg/10 bg-surface/60 p-4 backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent-soft">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-fg">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 4 Flagship Product Showcases in 2x2 Bento Grid */}
          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {FLAGSHIP_DEMOS.map((demo) => {
              const Icon = demo.icon;
              return (
                <article
                  key={demo.number}
                  className="group relative flex flex-col overflow-hidden rounded-[28px] border border-fg/10 bg-surface/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-champagne/40 hover:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.6)]"
                >
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${demo.accent} opacity-70`}
                  />

                  {/* Top Meta */}
                  <div className="relative flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${demo.badgeClass}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${demo.dotColor}`} />
                      {demo.number} / {demo.industry}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-fg/10 bg-bg/60 text-fg/80">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Mini Interactive Look Card */}
                  <Link
                    href={demo.href}
                    className={`relative mt-5 block overflow-hidden rounded-2xl border p-4 transition-transform duration-300 group-hover:scale-[1.01] ${demo.previewBg}`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider opacity-70">
                      <span>Interactive Sandbox</span>
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        Live DB
                      </span>
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-serif text-3xl italic tracking-tight">
                          {demo.name}
                        </p>
                        <p className="mt-1 font-mono text-[11px] opacity-75">
                          {demo.previewChip}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all group-hover:bg-gradient-to-r group-hover:from-[#34D399] group-hover:to-[#E8C98E] group-hover:text-[#061210]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-[11px] font-mono opacity-80">
                      <span>{demo.previewMetric}</span>
                      <span className="shrink-0 whitespace-nowrap">Launch →</span>
                    </div>
                  </Link>

                  {/* Copy & Views */}
                  <div className="relative mt-5 flex flex-1 flex-col">
                    <p className="text-sm leading-relaxed text-muted">
                      {demo.tagline}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {demo.views.map((view) => (
                        <span
                          key={view}
                          className="rounded-lg border border-fg/10 bg-fg/[0.04] px-2.5 py-1 font-mono text-[10px] font-medium text-fg/80"
                        >
                          {view}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-fg/10 pt-4 text-xs text-fg/80">
                      {demo.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-soft" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Pricing & CTA */}
                    <div className="mt-auto pt-6">
                      <div className="mb-4 flex items-center justify-between rounded-xl border border-champagne/20 bg-champagne/[0.06] px-3.5 py-2.5 text-xs">
                        <div>
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-muted">
                            Custom Build Range
                          </span>
                          <span className="font-semibold text-fg">
                            {demo.buildRange}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-muted">
                            Delivery
                          </span>
                          <span className="font-medium text-champagne">
                            {demo.timeline}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          href={demo.href}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] via-[#5EEAD4] to-[#E8C98E] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#061210] shadow-lg transition-all hover:brightness-105"
                        >
                          App &amp; Admin
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        {demo.landingHref && (
                          <Link
                            href={demo.landingHref}
                            className="inline-flex items-center justify-center gap-1 rounded-full border border-champagne/30 bg-champagne/10 px-4 py-3 text-xs font-semibold text-champagne-deep dark:text-champagne transition-colors hover:bg-champagne/20"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            Landing View
                          </Link>
                        )}
                        <Link
                          href="/contact"
                          className="inline-flex items-center justify-center rounded-full border border-fg/15 bg-fg/[0.04] px-4 py-3 text-xs font-semibold text-fg transition-colors hover:border-champagne/40 hover:bg-champagne/10"
                        >
                          Book Build
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* What Else We Build Strip */}
          <div className="mt-12 rounded-[28px] border border-fg/10 bg-surface/65 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-deep dark:text-champagne">
                  Any Industry · Any Complexity
                </p>
                <h2 className="mt-1 font-sans text-xl font-bold tracking-tight text-fg sm:text-2xl">
                  We engineer admin panels &amp; custom web systems for every workflow
                </h2>
              </div>
              <MagneticButton href="/contact" variant="primary">
                Discuss Your Custom System
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {SYSTEM_CAPABILITIES.map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-1.5 rounded-full border border-fg/10 bg-bg/60 px-3.5 py-1.5 font-mono text-[11px] font-medium text-fg/80"
                >
                  <CheckCircle2 className="h-3 w-3 text-accent-soft" />
                  {cap}
                </span>
              ))}
            </div>
          </div>

          {/* Deployed SaaS Products Strip */}
          <div className="mt-8 rounded-[28px] border border-fg/10 bg-surface/65 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  Production SaaS Deployed Live
                </p>
                <h2 className="mt-2 font-sans text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  Also explore our public SaaS builds
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted">
                  Beyond vertical demos, TheA21 also builds and maintains full-scale SaaS platforms currently serving live users on custom architectures.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton href="/work/topnotes" variant="ghost">
                  TopNotes Study SaaS
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/work/prepmeet" variant="ghost">
                  PrepMeet AI Coach
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </SmoothScroll>
  );
}
