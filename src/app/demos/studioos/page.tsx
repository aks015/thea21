"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  IndianRupee,
  LayoutDashboard,
  MessageCircle,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import DemoBar from "@/components/demos/DemoBar";
import { getSupabaseClient } from "@/lib/supabase";

type Stage = "proposal" | "design" | "development" | "qa" | "live";

interface StudioDeal {
  id: string;
  deal_code: string;
  client_name: string;
  company_name: string;
  project_title: string;
  amount_inr: number;
  paid_inr: number;
  stage: Stage;
  approved: boolean;
  deliverables: string[];
  due_date: string;
  created_at: string;
}

const STAGES: { id: Stage; label: string }[] = [
  { id: "proposal", label: "Proposal" },
  { id: "design", label: "UI & Design" },
  { id: "development", label: "Dev & Admin" },
  { id: "qa", label: "QA & Speed" },
  { id: "live", label: "Launched" },
];

const FALLBACK_DEALS: StudioDeal[] = [
  {
    id: "fallback-1",
    deal_code: "A21-201",
    client_name: "Vikramaditya Rao",
    company_name: "Veloura Estates",
    project_title: "Property CRM, Lead Routing & Admin Dashboard",
    amount_inr: 85000,
    paid_inr: 42500,
    stage: "development",
    approved: true,
    deliverables: [
      "Custom Role-Based Admin Panel",
      "Broker Lead Allocation Engine",
      "WhatsApp Instant Site-Visit Alerts",
      "PostgreSQL Cloud Hosting + SSL",
    ],
    due_date: "14 Days",
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-2",
    deal_code: "A21-202",
    client_name: "Meera Soni",
    company_name: "Atelier Kesar Jewellery",
    project_title: "Headless Storefront + Live Gold Rate & Order Admin",
    amount_inr: 68000,
    paid_inr: 68000,
    stage: "live",
    approved: true,
    deliverables: [
      "Luxury Product Showcase & Filters",
      "Daily 22K/24K Rate Multiplier Admin",
      "Razorpay + Automated GST Invoice",
      "Inventory & Dispatch Tracking",
    ],
    due_date: "Launched",
    created_at: new Date().toISOString(),
  },
  {
    id: "fallback-3",
    deal_code: "A21-203",
    client_name: "CA Siddharth Nair",
    company_name: "Nair & Associates",
    project_title: "Client Tax Vault, Document Portal & Billing Desk",
    amount_inr: 52000,
    paid_inr: 0,
    stage: "proposal",
    approved: false,
    deliverables: [
      "Encrypted Client Document Vault",
      "GST & ITR Filing Status Tracker",
      "Automated Payment & Fee Reminders",
      "Admin Compliance Calendar",
    ],
    due_date: "18 Days",
    created_at: new Date().toISOString(),
  },
];

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function StudioOSInner() {
  const searchParams = useSearchParams();
  const requestedDeal = searchParams.get("deal");

  const [mode, setMode] = useState<"owner" | "client">(
    requestedDeal ? "client" : "owner"
  );
  const [deals, setDeals] = useState<StudioDeal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCode, setSelectedCode] = useState<string>(
    requestedDeal || "A21-201"
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [invoiceDeal, setInvoiceDeal] = useState<StudioDeal | null>(null);

  // Create deal form state
  const [clientName, setClientName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [amountInput, setAmountInput] = useState("55000");
  const [dueInput, setDueInput] = useState("15 Days");
  const [deliverablesInput, setDeliverablesInput] = useState(
    "Custom UI & Responsive Frontend\nAdmin Panel + PostgreSQL Database\nWhatsApp & Lead Capture Sync\nVercel Global Hosting + SEO Setup"
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const fetchDeals = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setDeals(FALLBACK_DEALS);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("demo_studio_deals")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) {
      setDeals(FALLBACK_DEALS);
    } else {
      const normalized = data.map((row) => ({
        ...row,
        deliverables: Array.isArray(row.deliverables)
          ? (row.deliverables as string[])
          : [],
      })) as StudioDeal[];
      setDeals(normalized);
      if (requestedDeal) {
        const match = normalized.find((d) => d.deal_code === requestedDeal);
        if (match) setSelectedCode(match.deal_code);
      } else if (normalized.length > 0) {
        setSelectedCode((prev) =>
          normalized.some((d) => d.deal_code === prev)
            ? prev
            : normalized[0].deal_code
        );
      }
    }
    setLoading(false);
  }, [requestedDeal]);

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  const activeDeal = useMemo(
    () => deals.find((d) => d.deal_code === selectedCode) || deals[0] || null,
    [deals, selectedCode]
  );

  const kpis = useMemo(() => {
    const pipeline = deals.reduce((s, d) => s + d.amount_inr, 0);
    const collected = deals.reduce((s, d) => s + d.paid_inr, 0);
    const pending = Math.max(0, pipeline - collected);
    const approvedCount = deals.filter((d) => d.approved).length;
    return { pipeline, collected, pending, approvedCount };
  }, [deals]);

  const handleCreateDeal = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amountInput);
    if (
      !clientName.trim() ||
      !companyName.trim() ||
      !projectTitle.trim() ||
      Number.isNaN(parsedAmount) ||
      parsedAmount < 5000
    ) {
      showToast("Enter valid client details and amount (min ₹5,000).");
      return;
    }

    setBusyId("creating");
    const nextCode = `A21-${Math.floor(210 + Math.random() * 780)}`;
    const deliverables = deliverablesInput
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      deal_code: nextCode,
      client_name: clientName.trim(),
      company_name: companyName.trim(),
      project_title: projectTitle.trim(),
      amount_inr: Math.min(5000000, Math.round(parsedAmount)),
      paid_inr: 0,
      stage: "proposal" as Stage,
      approved: false,
      deliverables: deliverables.length ? deliverables : ["Custom Web App + Admin Panel"],
      due_date: dueInput.trim() || "14 Days",
    };

    const supabase = getSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("demo_studio_deals")
        .insert(payload)
        .select()
        .single();

      if (error || !data) {
        showToast("Could not save deal — check inputs.");
        setBusyId(null);
        return;
      }

      const created = {
        ...data,
        deliverables: Array.isArray(data.deliverables) ? data.deliverables : [],
      } as StudioDeal;
      setDeals((prev) => [created, ...prev]);
      setSelectedCode(created.deal_code);
    }

    setClientName("");
    setCompanyName("");
    setProjectTitle("");
    setShowCreate(false);
    setBusyId(null);
    showToast(`Deal ${nextCode} saved to live database.`);
  };

  const updateDeal = async (
    deal: StudioDeal,
    patch: Partial<Pick<StudioDeal, "stage" | "approved" | "paid_inr">>,
    successMsg: string
  ) => {
    setBusyId(deal.id);
    const supabase = getSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("demo_studio_deals")
        .update(patch)
        .eq("id", deal.id);

      if (error) {
        showToast("Update failed — please retry.");
        setBusyId(null);
        return;
      }
    }

    setDeals((prev) =>
      prev.map((d) => (d.id === deal.id ? { ...d, ...patch } : d))
    );
    setBusyId(null);
    showToast(successMsg);
  };

  const handleAdvanceStage = (deal: StudioDeal) => {
    const idx = STAGES.findIndex((s) => s.id === deal.stage);
    const nextStage = STAGES[Math.min(STAGES.length - 1, idx + 1)].id;
    updateDeal(
      deal,
      { stage: nextStage, approved: true },
      `${deal.deal_code} moved to ${STAGES.find((s) => s.id === nextStage)?.label}.`
    );
  };

  const handleRecordHalfPayment = (deal: StudioDeal) => {
    const targetPaid =
      deal.paid_inr === 0 ? Math.round(deal.amount_inr / 2) : deal.amount_inr;
    updateDeal(
      deal,
      { paid_inr: targetPaid, approved: true },
      targetPaid === deal.amount_inr
        ? `${deal.deal_code} marked 100% paid.`
        : `50% advance (${formatINR(targetPaid)}) recorded.`
    );
  };

  const handleApproveProposal = (deal: StudioDeal) => {
    const nextStage: Stage = deal.stage === "proposal" ? "design" : deal.stage;
    updateDeal(
      deal,
      { approved: true, stage: nextStage },
      `Proposal ${deal.deal_code} approved! Kickoff unlocked.`
    );
  };

  const copyShareLink = (dealCode: string) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://www.thea21.in";
    const url = `${origin}/demos/studioos?deal=${dealCode}`;
    navigator.clipboard?.writeText(url);
    showToast(`Copied client portal link: ?deal=${dealCode}`);
  };

  return (
    <div className="min-h-screen bg-[#07090C] text-[#F5F3EE]">
      <DemoBar
        productName="StudioOS"
        pitchMessage="Hi TheA21! I loved StudioOS (Client Proposal, Milestone & GST Invoice Portal) and want a custom Admin + Client Portal built for my business."
      />

      {/* Ambient radial lighting */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-emerald-500/[0.08] blur-[140px]" />
        <div className="absolute top-20 right-1/5 h-[420px] w-[420px] rounded-full bg-[#E8C98E]/[0.07] blur-[140px]" />
      </div>

      {/* Header + Dual Mode Switcher */}
      <header className="relative z-10 border-b border-white/10 bg-[#0A0D12]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8C98E]/30 bg-gradient-to-br from-emerald-500/20 to-[#E8C98E]/15 text-[#E8C98E]">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="font-sans text-xl font-bold tracking-tight text-white">
                  Studio<span className="font-serif italic text-[#E8C98E]">OS</span>
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live Postgres CRM
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                Client Proposal, Milestone &amp; GST Invoice Portal
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="StudioOS Role Switcher"
            className="flex items-center gap-1.5 self-start rounded-full border border-white/12 bg-white/[0.04] p-1.5 lg:self-auto"
          >
            <button
              role="tab"
              aria-selected={mode === "owner"}
              onClick={() => setMode("owner")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                mode === "owner"
                  ? "bg-gradient-to-r from-[#34D399] to-[#E8C98E] text-[#061210] shadow-lg"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Studio Admin Console
            </button>
            <button
              role="tab"
              aria-selected={mode === "client"}
              onClick={() => setMode("client")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                mode === "client"
                  ? "bg-gradient-to-r from-[#34D399] to-[#E8C98E] text-[#061210] shadow-lg"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Client Portal View
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-[#0D1A17] px-4 py-3 text-xs font-medium text-emerald-200 shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}

      <main className="relative z-10 mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {mode === "owner" ? (
          /* ================= VIEW 1: STUDIO OWNER ADMIN CONSOLE ================= */
          <div className="space-y-8">
            {/* Top Bar + Action */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C98E]">
                  Agency Revenue &amp; Deal Pipeline
                </p>
                <h2 className="mt-1 font-sans text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Manage active proposals, milestones &amp; collections
                </h2>
              </div>
              <button
                onClick={() => setShowCreate((v) => !v)}
                className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#061210] shadow-lg transition-transform hover:scale-[1.02] sm:self-auto"
              >
                <Plus className="h-4 w-4" />
                {showCreate ? "Close Proposal Form" : "New Client Proposal"}
              </button>
            </div>

            {/* KPI Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Total Deal Pipeline",
                  value: formatINR(kpis.pipeline),
                  sub: `${deals.length} active client deals`,
                  tone: "text-white",
                },
                {
                  label: "Collected Revenue",
                  value: formatINR(kpis.collected),
                  sub: "Verified client advances",
                  tone: "text-emerald-400",
                },
                {
                  label: "Balance Receivable",
                  value: formatINR(kpis.pending),
                  sub: "Milestone completion dues",
                  tone: "text-[#E8C98E]",
                },
                {
                  label: "Approved Projects",
                  value: `${kpis.approvedCount} / ${deals.length}`,
                  sub: "Signed off in portal",
                  tone: "text-teal-300",
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-3xl border border-white/10 bg-[#10141B]/80 p-5 backdrop-blur-md"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                    {kpi.label}
                  </span>
                  <p className={`mt-2.5 font-sans text-3xl font-bold tracking-tight ${kpi.tone}`}>
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Create New Client Proposal Form */}
            {showCreate && (
              <motion.form
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleCreateDeal}
                className="rounded-3xl border border-emerald-400/30 bg-[#0D1518] p-6 shadow-2xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-sans text-lg font-bold text-white">
                      Create Live Client Proposal Link
                    </h3>
                    <p className="text-xs text-[#94A3B8]">
                      Saves straight to Supabase so you can share the exact deal URL with your client.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Client Name
                    <input
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Rohan Verma"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Company / Brand
                    <input
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Verma Interiors"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Project Scope Title
                    <input
                      required
                      value={projectTitle}
                      onChange={(e) => setProjectTitle(e.target.value)}
                      placeholder="e.g. Portfolio Site + Lead CRM Admin"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Project Value (INR)
                    <input
                      type="number"
                      min={5000}
                      max={5000000}
                      required
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#CBD5E1]">
                    Delivery Timeline
                    <input
                      required
                      value={dueInput}
                      onChange={(e) => setDueInput(e.target.value)}
                      placeholder="e.g. 15 Days"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-sm text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#CBD5E1] sm:col-span-2 lg:col-span-3">
                    Scope Deliverables (one per line)
                    <textarea
                      rows={3}
                      value={deliverablesInput}
                      onChange={(e) => setDeliverablesInput(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3.5 py-2.5 text-xs text-white outline-none focus:border-emerald-400"
                    />
                  </label>
                </div>

                <div className="mt-5 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowCreate(false)}
                    className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={busyId === "creating"}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#061210]"
                  >
                    {busyId === "creating" ? "Saving..." : "Publish Client Proposal"}
                  </button>
                </div>
              </motion.form>
            )}

            {/* Deals Ledger */}
            <div className="space-y-4">
              {loading ? (
                <div className="rounded-3xl border border-white/10 bg-[#10141B] p-10 text-center text-sm text-[#94A3B8]">
                  Loading live studio ledger from Supabase...
                </div>
              ) : (
                deals.map((deal) => {
                  const pctPaid = Math.round((deal.paid_inr / deal.amount_inr) * 100);
                  const stageIdx = STAGES.findIndex((s) => s.id === deal.stage);
                  return (
                    <div
                      key={deal.id}
                      className="rounded-3xl border border-white/10 bg-[#10141B]/85 p-5 transition-colors hover:border-white/20 sm:p-6"
                    >
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#E8C98E]">
                              #{deal.deal_code}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                                deal.approved
                                  ? "border border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                                  : "border border-amber-400/30 bg-amber-500/15 text-amber-300"
                              }`}
                            >
                              {deal.approved ? "Approved" : "Awaiting Sign-off"}
                            </span>
                            <span className="font-mono text-[11px] text-[#94A3B8]">
                              {deal.due_date}
                            </span>
                          </div>
                          <h3 className="font-sans text-lg font-bold text-white sm:text-xl">
                            {deal.company_name}{" "}
                            <span className="font-normal text-[#94A3B8]">
                              — {deal.project_title}
                            </span>
                          </h3>
                          <p className="text-xs text-[#94A3B8]">
                            Point of Contact:{" "}
                            <span className="font-medium text-white">{deal.client_name}</span>
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-6">
                          <div>
                            <span className="block font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                              Paid / Total
                            </span>
                            <p className="font-sans text-lg font-bold text-white">
                              <span className="text-emerald-400">
                                {formatINR(deal.paid_inr)}
                              </span>{" "}
                              <span className="text-sm font-normal text-[#64748B]">
                                / {formatINR(deal.amount_inr)} ({pctPaid}%)
                              </span>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {deal.paid_inr < deal.amount_inr && (
                              <button
                                disabled={busyId === deal.id}
                                onClick={() => handleRecordHalfPayment(deal)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                              >
                                <IndianRupee className="h-3.5 w-3.5" />
                                {deal.paid_inr === 0 ? "Record 50%" : "Mark 100% Paid"}
                              </button>
                            )}
                            {deal.stage !== "live" && (
                              <button
                                disabled={busyId === deal.id}
                                onClick={() => handleAdvanceStage(deal)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C98E]/30 bg-[#E8C98E]/10 px-3.5 py-2 text-xs font-semibold text-[#E8C98E] transition-colors hover:bg-[#E8C98E]/20"
                              >
                                Advance Stage
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => copyShareLink(deal.deal_code)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white hover:border-white/30"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              Copy Link
                            </button>
                            <button
                              onClick={() => {
                                setSelectedCode(deal.deal_code);
                                setMode("client");
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#07090C] transition-transform hover:scale-[1.03]"
                            >
                              Open Client View
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* 5-Stage Progress Strip */}
                      <div className="mt-5 grid grid-cols-5 gap-2 border-t border-white/10 pt-4">
                        {STAGES.map((st, idx) => {
                          const completed = idx <= stageIdx;
                          return (
                            <div key={st.id} className="space-y-1.5">
                              <div
                                className={`h-1.5 rounded-full transition-colors ${
                                  completed
                                    ? "bg-gradient-to-r from-emerald-400 to-[#E8C98E]"
                                    : "bg-white/10"
                                }`}
                              />
                              <span
                                className={`block truncate font-mono text-[9px] uppercase tracking-wider ${
                                  completed ? "text-emerald-300" : "text-[#64748B]"
                                }`}
                              >
                                {st.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ) : (
          /* ================= VIEW 2: CLIENT PROPOSAL & INVOICE PORTAL ================= */
          <div className="space-y-8">
            {/* Switch active client proposal preview */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#10141B]/75 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Previewing Client Portal:
                </span>
                {deals.map((d) => (
                  <button
                    key={d.deal_code}
                    onClick={() => setSelectedCode(d.deal_code)}
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                      activeDeal?.deal_code === d.deal_code
                        ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    #{d.deal_code} · {d.company_name}
                  </button>
                ))}
              </div>
              {activeDeal && (
                <button
                  onClick={() => setInvoiceDeal(activeDeal)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8C98E]/35 bg-[#E8C98E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E8C98E] hover:bg-[#E8C98E]/20"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View GST Invoice
                </button>
              )}
            </div>

            {activeDeal ? (
              <div className="grid gap-7 lg:grid-cols-3">
                {/* Left 2 Cols: Scope + Milestones */}
                <div className="space-y-6 lg:col-span-2">
                  <div className="rounded-[28px] border border-white/12 bg-gradient-to-br from-[#111720] to-[#0B0F15] p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#E8C98E]/30 bg-[#E8C98E]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8C98E]">
                        <Sparkles className="h-3 w-3" /> Proposal #{activeDeal.deal_code}
                      </span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        Prepared for{" "}
                        <strong className="text-white">{activeDeal.client_name}</strong>
                      </span>
                    </div>

                    <h2 className="mt-5 font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {activeDeal.project_title}
                    </h2>
                    <p className="mt-2 text-sm text-[#94A3B8]">
                      Custom architecture, admin console, and live production deployment tailored for{" "}
                      <span className="text-white">{activeDeal.company_name}</span>.
                    </p>

                    {/* 5-Stage Milestone Tracker */}
                    <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-5">
                      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                        Live Delivery Roadmap ({activeDeal.due_date})
                      </p>
                      <div className="grid gap-3 sm:grid-cols-5">
                        {STAGES.map((st, idx) => {
                          const currentIdx = STAGES.findIndex(
                            (s) => s.id === activeDeal.stage
                          );
                          const isDone = idx <= currentIdx;
                          return (
                            <div
                              key={st.id}
                              className={`rounded-xl border p-3 ${
                                isDone
                                  ? "border-emerald-400/35 bg-emerald-500/10"
                                  : "border-white/8 bg-white/[0.02]"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] text-[#94A3B8]">
                                  0{idx + 1}
                                </span>
                                {isDone && (
                                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                                )}
                              </div>
                              <p
                                className={`mt-2 text-xs font-semibold ${
                                  isDone ? "text-emerald-200" : "text-[#64748B]"
                                }`}
                              >
                                {st.label}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Included Deliverables */}
                    <div className="mt-7">
                      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]">
                        Included Deliverables &amp; Systems
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {activeDeal.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-[#E2E8F0]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Col: Commercial Summary + Approve CTA */}
                <div className="space-y-5">
                  <div className="rounded-[28px] border border-[#E8C98E]/25 bg-[#10151C] p-6">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8C98E]">
                      Commercial Investment
                    </span>
                    <div className="mt-3 flex items-baseline justify-between">
                      <p className="font-sans text-4xl font-bold text-white">
                        {formatINR(activeDeal.amount_inr)}
                      </p>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        + 18% GST
                      </span>
                    </div>

                    <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                      <div className="flex justify-between text-[#94A3B8]">
                        <span>Advance Paid</span>
                        <span className="font-semibold text-emerald-400">
                          {formatINR(activeDeal.paid_inr)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#94A3B8]">
                        <span>Balance Due</span>
                        <span className="font-semibold text-white">
                          {formatINR(Math.max(0, activeDeal.amount_inr - activeDeal.paid_inr))}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#94A3B8]">
                        <span>Source Code &amp; Ownership</span>
                        <span className="font-semibold text-[#E8C98E]">
                          100% Client Owned
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      {activeDeal.approved ? (
                        <div className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/15 py-3.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                          <ShieldCheck className="h-4 w-4" />
                          Scope Approved &amp; Active
                        </div>
                      ) : (
                        <button
                          disabled={busyId === activeDeal.id}
                          onClick={() => handleApproveProposal(activeDeal)}
                          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#34D399] to-[#E8C98E] py-3.5 text-xs font-bold uppercase tracking-wider text-[#061210] shadow-xl transition-transform hover:scale-[1.02]"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          {busyId === activeDeal.id
                            ? "Approving..."
                            : "Approve Proposal & Start"}
                        </button>
                      )}

                      <button
                        onClick={() => setInvoiceDeal(activeDeal)}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] py-3 text-xs font-semibold text-white transition-colors hover:border-[#E8C98E]/40"
                      >
                        <FileText className="h-4 w-4 text-[#E8C98E]" />
                        Open Tax / GST Invoice
                      </button>

                      <a
                        href={`https://wa.me/918982491294?text=${encodeURIComponent(
                          `Hi TheA21! Regarding Proposal #${activeDeal.deal_code} (${activeDeal.company_name}) — let's discuss the next milestone.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 py-3 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Chat with Studio Lead
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </main>

      {/* Printable GST Invoice Modal */}
      {invoiceDeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rounded-3xl border border-white/15 bg-[#FAF8F4] p-6 text-[#0F172A] shadow-2xl sm:p-8">
            <button
              onClick={() => setInvoiceDeal(null)}
              aria-label="Close invoice"
              className="absolute right-5 top-5 rounded-full border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start justify-between border-b border-slate-200 pb-5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Tax Invoice · SAC 998314
                </p>
                <h3 className="mt-1 font-sans text-2xl font-bold text-slate-900">
                  TheA21 Technologies
                </h3>
                <p className="text-xs text-slate-500">
                  Custom Websites, Admin Panels &amp; Software Engineering · Indore, IN
                </p>
              </div>
              <div className="pr-8 text-right">
                <span className="font-mono text-xs font-bold text-slate-900">
                  INV-{invoiceDeal.deal_code}
                </span>
                <p className="text-[11px] text-slate-500">GST Included Summary</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Billed To
                </span>
                <p className="mt-1 font-bold text-slate-900">
                  {invoiceDeal.company_name}
                </p>
                <p className="text-slate-600">{invoiceDeal.client_name}</p>
              </div>
              <div className="sm:text-right">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Payment Status
                </span>
                <p className="mt-1 font-bold text-emerald-700">
                  {invoiceDeal.paid_inr >= invoiceDeal.amount_inr
                    ? "PAID IN FULL"
                    : invoiceDeal.paid_inr > 0
                    ? "PARTIAL ADVANCE RECEIVED"
                    : "INVOICE ISSUED"}
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                <span>Service Description</span>
                <span>Amount</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5 text-sm">
                <div>
                  <p className="font-semibold text-slate-900">
                    {invoiceDeal.project_title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {invoiceDeal.deliverables.slice(0, 2).join(" • ")}
                  </p>
                </div>
                <span className="font-mono font-semibold text-slate-900">
                  {formatINR(invoiceDeal.amount_inr)}
                </span>
              </div>
              <div className="space-y-1.5 border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>GST (18%)</span>
                  <span>{formatINR(Math.round(invoiceDeal.amount_inr * 0.18))}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-slate-900">
                  <span>Grand Total (incl. GST)</span>
                  <span>{formatINR(Math.round(invoiceDeal.amount_inr * 1.18))}</span>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Advance Received</span>
                  <span>- {formatINR(invoiceDeal.paid_inr)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500">
                UPI / NEFT accepted · 100% IP transferred upon final settlement.
              </p>
              <button
                onClick={() => window.print()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function StudioOSPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#07090C] font-mono text-xs text-[#94A3B8]">
          Loading StudioOS...
        </div>
      }
    >
      <StudioOSInner />
    </Suspense>
  );
}
