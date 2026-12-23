"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Check,
  Dumbbell,
  MessageCircle,
  Plus,
  RefreshCw,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import DemoBar from "@/components/demos/DemoBar";
import DemoLandingOverview from "@/components/demos/DemoLandingOverview";
import { getSupabaseClient } from "@/lib/supabase";

type GymMember = {
  id: string;
  member_name: string;
  phone: string | null;
  plan_name: string;
  plan_amount: number;
  days_left: number;
  status: "active" | "expiring" | "renewed";
  created_at: string;
};

const PLANS = [
  {
    name: "Monthly Flex",
    price: 1499,
    days: 30,
    desc: "Full strength & cardio floor access, lockers & body scan.",
    best: false,
  },
  {
    name: "Quarterly Transform",
    price: 3999,
    days: 90,
    desc: "Includes 4 Personal Training sessions, macro plan & group HIIT.",
    best: true,
  },
  {
    name: "Annual Elite",
    price: 11999,
    days: 365,
    desc: "All-access club membership, steam/sauna & travel freeze pass.",
    best: false,
  },
];

const MONTHLY_TREND = [
  { m: "JUL", val: 46, amt: "₹1.8L" },
  { m: "AUG", val: 58, amt: "₹2.1L" },
  { m: "SEP", val: 54, amt: "₹2.0L" },
  { m: "OCT", val: 74, amt: "₹2.4L" },
  { m: "NOV", val: 88, amt: "₹2.7L" },
  { m: "DEC", val: 100, amt: "₹2.9L" },
];

export default function PulseOSDemoPage() {
  const [view, setView] = useState<"landing" | "owner" | "join">("owner");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("view") === "landing"
    ) {
      setView("landing");
    }
  }, []);
  const [filter, setFilter] = useState<"all" | "expiring" | "active">("all");
  const [members, setMembers] = useState<GymMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newPlanIdx, setNewPlanIdx] = useState(1);
  const [joinNotice, setJoinNotice] = useState<string | null>(null);

  const loadMembers = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from("demo_gym_members")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25);
    if (data) setMembers(data as GymMember[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  const liveSum = members.reduce((acc, m) => acc + m.plan_amount, 0);
  const displayRevenue = 263000 + liveSum;
  const expiringCount = members.filter((m) => m.status === "expiring").length;

  const filteredMembers = members.filter((m) => {
    if (filter === "all") return true;
    if (filter === "expiring") return m.status === "expiring";
    return m.status === "active" || m.status === "renewed";
  });

  const addMember = async (planIndex: number, nameVal: string, phoneVal: string, switchToOwner = false) => {
    const plan = PLANS[planIndex];
    if (!nameVal.trim()) return;

    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.from("demo_gym_members").insert({
        member_name: nameVal.trim(),
        phone: phoneVal.trim() || null,
        plan_name: plan.name,
        plan_amount: plan.price,
        days_left: plan.days,
        status: "active",
      });
      await loadMembers();
    }

    if (switchToOwner) {
      setJoinNotice(`Activated "${plan.name}" (₹${plan.price.toLocaleString("en-IN")}) — live MRR updated!`);
      setTimeout(() => setJoinNotice(null), 5000);
    } else {
      setNewName("");
      setNewPhone("");
      setShowAdd(false);
    }
  };

  const renewMember = async (m: GymMember) => {
    setMembers((prev) =>
      prev.map((x) =>
        x.id === m.id ? { ...x, status: "renewed", days_left: x.days_left + 30 } : x
      )
    );
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase
        .from("demo_gym_members")
        .update({ status: "renewed", days_left: m.days_left + 30 })
        .eq("id", m.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#070B12] text-[#F1F5F9]">
      <DemoBar
        productName="PulseOS"
        pitchMessage="Hi TheA21! I loved the PulseOS Gym & Membership CRM dashboard demo and want something similar for my fitness studio / subscription business."
      />

      <div className="pointer-events-none fixed left-0 top-20 h-[28rem] w-[28rem] rounded-full bg-[#22C55E]/[0.1] blur-[150px]" />

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#0A101B]/85 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#22C55E]/35 bg-[#22C55E]/15 text-[#4ADE80]">
              <Dumbbell className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                PULSE<span className="text-[#22C55E]">OS</span>
              </h1>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                Fitness Club CRM &amp; Renewal Engine
              </span>
            </div>
          </div>

          <div className="inline-flex flex-wrap rounded-full border border-white/10 bg-white/[0.04] p-1">
            <button
              onClick={() => setView("landing")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                view === "landing"
                  ? "bg-[#22C55E] text-[#05120A]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Product Landing
            </button>
            <button
              onClick={() => setView("owner")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                view === "owner"
                  ? "bg-[#22C55E] text-[#05120A]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Owner Admin CRM
            </button>
            <button
              onClick={() => setView("join")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                view === "join"
                  ? "bg-[#22C55E] text-[#05120A]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Public Join Portal
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-9">
        {view === "landing" ? (
          <DemoLandingOverview
            theme="pulseos"
            eyebrow="PulseOS · Gym CRM & Membership Engine"
            headline="Automate memberships, renewals & MRR inside one"
            highlight="executive gym console."
            subtitle="Replace messy Excel sheets with a conversion-ready Public Join Portal synced straight into an Executive Owner Admin CRM with 1-click renewals and WhatsApp nudges."
            customerLabel="Open Public Join Portal"
            adminLabel="Open Owner Admin CRM"
            onOpenCustomer={() => setView("join")}
            onOpenAdmin={() => setView("owner")}
            metrics={[
              { label: "Live Club Revenue", value: `₹${(284496 + members.reduce((a, m) => a + m.plan_amount, 0)).toLocaleString("en-IN")}` },
              { label: "Active Members", value: `${182 + members.length}` },
              { label: "Renewal Automation", value: "1-Click +30d" },
              { label: "Custom Build", value: "₹50k – ₹85k" },
            ]}
            customerHeading="High-Converting Member Join Portal"
            customerPoints={[
              "Sleek monthly, quarterly & annual transformation plan cards",
              "Instant member signup written straight into club database",
              "Ready for Razorpay / UPI auto-debit & welcome WhatsApp passes",
            ]}
            adminHeading="Executive Owner CRM & Revenue Panel"
            adminPoints={[
              "Real-time Monthly Revenue (MRR), Active & Expiring Soon KPIs",
              "6-month recurring growth chart + filterable member roster",
              "1-click '+30d Renew' & pre-filled 'WhatsApp Remind' retention tools",
            ]}
            outcomeHeading="Built For Modern Fitness Brands"
            outcomePoints={[
              "Ideal for Gyms, CrossFit Boxes, Yoga, Martial Arts & Pilates Studios",
              "Add trainer attendance, diet plans & biometric check-in logs",
              "White-labeled & launched on your club domain in 2–3 weeks",
            ]}
          />
        ) : view === "owner" ? (
          <div>
            {/* KPI Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Monthly Revenue
                </span>
                <div className="mt-2 font-sans text-3xl font-extrabold tabular-nums text-[#4ADE80]">
                  ₹{displayRevenue.toLocaleString("en-IN")}
                </div>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#4ADE80]">
                  <TrendingUp className="h-3.5 w-3.5" /> +18.4% vs last month
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Active Members
                </span>
                <div className="mt-2 font-sans text-3xl font-extrabold tabular-nums">
                  {182 + members.length}
                </div>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                  <Users className="h-3.5 w-3.5 text-[#4ADE80]" /> 94% daily check-in
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Expiring Soon
                </span>
                <div className="mt-2 font-sans text-3xl font-extrabold tabular-nums text-amber-400">
                  {expiringCount}
                </div>
                <span className="mt-1 block text-xs text-amber-300/80">
                  1-click WhatsApp nudge ready
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Renewal Rate
                </span>
                <div className="mt-2 font-sans text-3xl font-extrabold tabular-nums">
                  96.2%
                </div>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                  <Activity className="h-3.5 w-3.5 text-[#4ADE80]" /> Automated reminders
                </span>
              </div>
            </div>

            {/* Main Grid */}
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              {/* Members List */}
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    {(["all", "expiring", "active"] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase transition-colors ${
                          filter === f
                            ? "bg-[#22C55E] text-[#05120A]"
                            : "bg-white/[0.04] text-slate-400 hover:text-white"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={loadMembers}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 hover:border-white/30"
                    >
                      <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
                      Sync
                    </button>
                    <button
                      onClick={() => setShowAdd((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-4 py-1.5 text-xs font-bold text-[#05120A]"
                    >
                      <UserPlus className="h-3.5 w-3.5" /> Add Member
                    </button>
                  </div>
                </div>

                {/* Inline Add Form */}
                {showAdd && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addMember(newPlanIdx, newName, newPhone, false);
                    }}
                    className="mt-4 grid gap-3 rounded-2xl border border-[#22C55E]/30 bg-[#0B141D] p-4 sm:grid-cols-4"
                  >
                    <input
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Member Name"
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white outline-none focus:border-[#22C55E]"
                    />
                    <input
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="WhatsApp (+91...)"
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white outline-none focus:border-[#22C55E]"
                    />
                    <select
                      value={newPlanIdx}
                      onChange={(e) => setNewPlanIdx(Number(e.target.value))}
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white outline-none"
                    >
                      {PLANS.map((p, i) => (
                        <option key={p.name} value={i}>
                          {p.name} (₹{p.price})
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#22C55E] px-4 py-2 text-xs font-bold text-[#05120A]"
                    >
                      <Plus className="h-3.5 w-3.5" /> Save to DB
                    </button>
                  </form>
                )}

                <div className="mt-4 divide-y divide-white/[0.06]">
                  {filteredMembers.map((m) => {
                    const waText = encodeURIComponent(
                      `Hi ${m.member_name}! Reminder from Pulse Club: your "${m.plan_name}" membership (₹${m.plan_amount}) is due soon. Reply or pay via UPI to renew seamlessly!`
                    );
                    const waHref = `https://wa.me/${(m.phone || "918269006693").replace(/\D/g, "")}?text=${waText}`;
                    return (
                      <div
                        key={m.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <strong className="text-sm text-white">
                              {m.member_name}
                            </strong>
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${
                                m.status === "expiring"
                                  ? "bg-amber-400/15 text-amber-300"
                                  : "bg-emerald-400/15 text-emerald-300"
                              }`}
                            >
                              {m.status === "expiring"
                                ? `${m.days_left}d left`
                                : `${m.days_left}d active`}
                            </span>
                          </div>
                          <span className="mt-0.5 block text-xs text-slate-400">
                            {m.plan_name} · ₹{m.plan_amount.toLocaleString("en-IN")}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {m.status === "expiring" && (
                            <button
                              onClick={() => renewMember(m)}
                              className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500 hover:text-[#05120A]"
                            >
                              <Check className="h-3 w-3" /> Renew +30d
                            </button>
                          )}
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full bg-[#22C55E]/15 px-3 py-1.5 text-[11px] font-semibold text-[#4ADE80] hover:bg-[#22C55E] hover:text-[#05120A]"
                          >
                            <MessageCircle className="h-3 w-3" />
                            WhatsApp Remind
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Revenue Trend Chart */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    6-Month Cashflow
                  </span>
                  <h3 className="mt-1 text-lg font-bold">Recurring Growth</h3>
                </div>

                <div className="my-8 flex h-44 items-end gap-3">
                  {MONTHLY_TREND.map((item, i) => (
                    <div
                      key={item.m}
                      className="group flex flex-1 flex-col items-center gap-2 h-full justify-end"
                    >
                      <span className="font-mono text-[9px] text-slate-400 opacity-0 transition-opacity group-hover:opacity-100">
                        {item.amt}
                      </span>
                      <div
                        style={{ height: `${item.val}%` }}
                        className={`w-full rounded-t-lg transition-all ${
                          i === MONTHLY_TREND.length - 1
                            ? "bg-gradient-to-t from-[#16A34A] to-[#4ADE80]"
                            : "bg-[#22C55E]/30 group-hover:bg-[#22C55E]/60"
                        }`}
                      />
                      <span className="font-mono text-[10px] text-slate-500">
                        {item.m}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 text-xs text-slate-300">
                  Every renewal &amp; join updates Supabase and KPIs in real time.
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Public Member Join Portal */
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4ADE80]">
                Instant Membership Activation
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Choose Your Plan &amp; Start Today
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
                Activate a plan below — watch it appear immediately inside the Owner Command Center &amp; update live MRR.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-xl mx-auto">
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Your Full Name (e.g. Rahul Verma)"
                className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-[#22C55E]"
              />
              <input
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="WhatsApp (+91 98260...)"
                className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-[#22C55E]"
              />
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PLANS.map((p, idx) => (
                <div
                  key={p.name}
                  className={`flex flex-col rounded-3xl p-7 ${
                    p.best
                      ? "border border-[#22C55E] bg-gradient-to-b from-[#22C55E]/15 to-white/[0.03] shadow-[0_24px_60px_-24px_rgba(34,197,94,0.35)]"
                      : "border border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#4ADE80]">
                    {p.best ? "Most Popular" : `${p.days} Days`}
                  </span>
                  <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
                  <div className="my-5 font-mono text-4xl font-extrabold">
                    ₹{p.price.toLocaleString("en-IN")}
                  </div>
                  <p className="flex-1 text-sm text-slate-400">{p.desc}</p>
                  <button
                    onClick={() =>
                      addMember(idx, newName || "New Studio Member", newPhone, true)
                    }
                    className={`mt-7 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider transition-transform hover:scale-[1.02] ${
                      p.best
                        ? "bg-[#22C55E] text-[#05120A]"
                        : "border border-white/20 text-white hover:border-[#22C55E]"
                    }`}
                  >
                    Activate {p.name} →
                  </button>
                </div>
              ))}
            </div>

            {joinNotice && (
              <div className="mt-6 rounded-2xl border border-[#22C55E]/40 bg-[#22C55E]/15 p-4 text-center text-sm font-semibold text-[#4ADE80]">
                ✓ {joinNotice}{" "}
                <button
                  onClick={() => setView("owner")}
                  className="ml-2 underline underline-offset-4 hover:text-white"
                >
                  View in Owner Command Center →
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
