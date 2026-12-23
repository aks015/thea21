"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  QrCode,
  RefreshCw,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";
import DemoBar from "@/components/demos/DemoBar";
import DemoLandingOverview from "@/components/demos/DemoLandingOverview";
import { getSupabaseClient } from "@/lib/supabase";

type Doctor = {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  exp: string;
  fee: number;
  grad: string;
};

type ClinicToken = {
  id: string;
  token_code: string;
  patient_name: string;
  patient_phone: string | null;
  doctor_name: string;
  specialty: string;
  fee: number;
  slot_time: string;
  status: "waiting" | "in_cabin" | "completed";
  created_at: string;
};

const DOCTORS: Doctor[] = [
  {
    id: "mehta",
    name: "Dr. Aarav Mehta",
    initials: "AM",
    specialty: "Senior Cardiologist",
    exp: "14 yrs exp · MD Cardiology",
    fee: 700,
    grad: "from-[#0B4F54] to-[#14B8A6]",
  },
  {
    id: "kapoor",
    name: "Dr. Rhea Kapoor",
    initials: "RK",
    specialty: "Cosmetic Dermatologist",
    exp: "9 yrs exp · MD Skin & Laser",
    fee: 600,
    grad: "from-[#0F766E] to-[#34D399]",
  },
  {
    id: "sethi",
    name: "Dr. Kabir Sethi",
    initials: "KS",
    specialty: "Implant & Smile Specialist",
    exp: "11 yrs exp · MDS Dental",
    fee: 500,
    grad: "from-[#115E59] to-[#2DD4BF]",
  },
];

const SLOTS = ["10:00 AM", "10:30 AM", "11:15 AM", "12:00 PM", "04:30 PM", "05:15 PM", "06:00 PM", "06:45 PM"];

export default function AuraCareDemoPage() {
  const [view, setView] = useState<"landing" | "patient" | "doctor">("patient");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("view") === "landing"
    ) {
      setView("landing");
    }
  }, []);
  const [doctor, setDoctor] = useState<Doctor>(DOCTORS[0]);
  const [slot, setSlot] = useState("11:15 AM");
  const [patientName, setPatientName] = useState("Ananya Verma");
  const [patientPhone, setPatientPhone] = useState("+91 98260 11223");
  const [tokens, setTokens] = useState<ClinicToken[]>([]);
  const [latestPass, setLatestPass] = useState<ClinicToken | null>(null);
  const [booking, setBooking] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadTokens = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from("demo_clinic_tokens")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(20);
    if (data) {
      const list = data as ClinicToken[];
      setTokens(list);
      if (!latestPass && list.length > 0) {
        const latestWaiting = [...list].reverse().find((t) => t.status !== "completed");
        setLatestPass(latestWaiting || list[list.length - 1]);
      }
    }
    setLoading(false);
  }, [latestPass]);

  useEffect(() => {
    loadTokens();
  }, [loadTokens]);

  const inCabin = tokens.find((t) => t.status === "in_cabin");
  const waitingQueue = tokens.filter((t) => t.status === "waiting");
  const bookedSlotsForDoctor = new Set(
    tokens
      .filter((t) => t.doctor_name === doctor.name && t.status !== "completed")
      .map((t) => t.slot_time)
  );

  const handleBookToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || booking) return;
    setBooking(true);

    const tokenNum = 105 + tokens.length + Math.floor(Math.random() * 9);
    const tokenCode = `#T-${tokenNum}`;

    const newRecord: ClinicToken = {
      id: `local-${Date.now()}`,
      token_code: tokenCode,
      patient_name: patientName.trim(),
      patient_phone: patientPhone.trim() || null,
      doctor_name: doctor.name,
      specialty: doctor.specialty,
      fee: doctor.fee,
      slot_time: slot,
      status: "waiting",
      created_at: new Date().toISOString(),
    };

    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.from("demo_clinic_tokens").insert({
        token_code: tokenCode,
        patient_name: newRecord.patient_name,
        patient_phone: newRecord.patient_phone,
        doctor_name: newRecord.doctor_name,
        specialty: newRecord.specialty,
        fee: newRecord.fee,
        slot_time: newRecord.slot_time,
        status: "waiting",
      });
      await loadTokens();
    } else {
      setTokens((prev) => [...prev, newRecord]);
    }

    setLatestPass(newRecord);
    setBooking(false);
  };

  const callNextPatient = async () => {
    const supabase = getSupabaseClient();
    if (inCabin) {
      if (supabase) {
        await supabase
          .from("demo_clinic_tokens")
          .update({ status: "completed" })
          .eq("id", inCabin.id);
      }
    }
    const nextWaiting = waitingQueue[0];
    if (nextWaiting && supabase) {
      await supabase
        .from("demo_clinic_tokens")
        .update({ status: "in_cabin" })
        .eq("id", nextWaiting.id);
    }
    await loadTokens();
  };

  const whatsappPassHref = latestPass
    ? `https://wa.me/${(latestPass.patient_phone || "918269006693").replace(/\D/g, "")}?text=${encodeURIComponent(
        `AuraCare Polyclinic — Booking Confirmed!\nToken: ${latestPass.token_code}\nPatient: ${latestPass.patient_name}\nDoctor: ${latestPass.doctor_name}\nSlot: ${latestPass.slot_time}`
      )}`
    : "#";

  return (
    <div className="min-h-screen bg-[#F4FAF8] text-[#0D2D30]">
      <DemoBar
        productName="AuraCare"
        pitchMessage="Hi TheA21! I loved the AuraCare Clinic OPD Booking + Live Queue Token demo and want a portal like this for my clinic/hospital."
      />

      {/* Clinical Header */}
      <header className="border-b border-[#0B4F54]/10 bg-white/80 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F54] text-white shadow-md shadow-[#0B4F54]/20">
              <Stethoscope className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#0B4F54]">
                AuraCare <span className="font-normal text-[#4A7C80]">Polyclinic</span>
              </h1>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A7C80]">
                OPD Booking &amp; Live Queue Intelligence
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#D7F2EE] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0B4F54]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              NOW SERVING: {inCabin ? inCabin.token_code : "READY"}
            </span>

            <div className="inline-flex flex-wrap rounded-full border border-[#0B4F54]/15 bg-[#E9F3F2] p-1">
              <button
                onClick={() => setView("landing")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  view === "landing"
                    ? "bg-[#0B4F54] text-white shadow-sm"
                    : "text-[#366468] hover:text-[#0B4F54]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Product Landing
              </button>
              <button
                onClick={() => setView("patient")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  view === "patient"
                    ? "bg-[#0B4F54] text-white shadow-sm"
                    : "text-[#366468] hover:text-[#0B4F54]"
                }`}
              >
                Patient Booking
              </button>
              <button
                onClick={() => setView("doctor")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  view === "doctor"
                    ? "bg-[#0B4F54] text-white shadow-sm"
                    : "text-[#366468] hover:text-[#0B4F54]"
                }`}
              >
                <Users className="h-3.5 w-3.5" />
                Doctor Admin Queue ({waitingQueue.length})
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-9">
        {view === "landing" ? (
          <DemoLandingOverview
            theme="auracare"
            eyebrow="AuraCare · Clinic OPD & Doctor Queue OS"
            headline="Eliminate crowded clinic lobbies with"
            highlight="live OPD tokens."
            subtitle="Give patients a smooth online specialist booking & digital OPD pass while doctors and receptionists run a synchronized live queue admin console."
            customerLabel="Open Patient Booking"
            adminLabel="Open Doctor Admin Queue"
            onOpenCustomer={() => setView("patient")}
            onOpenAdmin={() => setView("doctor")}
            metrics={[
              { label: "Currently Serving", value: inCabin ? inCabin.token_code : "READY" },
              { label: "Waiting Patients", value: `${waitingQueue.length} in Queue` },
              { label: "Booking Time", value: "< 20 Sec" },
              { label: "Custom Build", value: "₹55k – ₹90k" },
            ]}
            customerHeading="Frictionless Patient Booking"
            customerPoints={[
              "Specialist doctor selection with consultation fee & time slots",
              "Instant Digital OPD Pass with WhatsApp confirmation sharing",
              "Live currently-serving token visibility before arriving at clinic",
            ]}
            adminHeading="Reception & Doctor Queue Admin"
            adminPoints={[
              "One-click 'Call Next Patient →' advancing live queue status",
              "Real-time Supabase token sync across reception & doctor cabins",
              "Complete visibility of waiting, in-cabin & completed visits",
            ]}
            outcomeHeading="Ready For Multi-Doctor Clinics"
            outcomePoints={[
              "Customizable for Dental, Eye, Ortho, Diagnostic & Polyclinics",
              "Add prescription PDFs, lab reports & Razorpay advance fees",
              "Full deployment on your clinic domain in 3 weeks",
            ]}
          />
        ) : view === "patient" ? (
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Booking Form */}
            <form onSubmit={handleBookToken} className="space-y-6">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                  Step 01 · Choose Specialist
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0D2D30] sm:text-4xl">
                  Skip the waiting room.{" "}
                  <span className="font-serif font-normal italic text-[#0F766E]">
                    Book in 20 seconds.
                  </span>
                </h2>
              </div>

              <div className="grid gap-3">
                {DOCTORS.map((d) => {
                  const active = doctor.id === d.id;
                  return (
                    <button
                      type="button"
                      key={d.id}
                      onClick={() => setDoctor(d)}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                        active
                          ? "border-[#0B4F54] bg-white shadow-[0_14px_34px_-14px_rgba(11,79,84,0.28)]"
                          : "border-[#0B4F54]/10 bg-white/60 hover:border-[#0B4F54]/30 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${d.grad} font-bold text-white`}
                      >
                        {d.initials}
                      </span>
                      <div className="flex-1">
                        <span className="block text-base font-bold text-[#0D2D30]">
                          {d.name}
                        </span>
                        <span className="block text-xs text-[#4A7C80]">
                          {d.specialty} · {d.exp}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#0B4F54]">
                        ₹{d.fee}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
                    Step 02 · Today&apos;s Live Slots
                  </span>
                  <span className="font-mono text-[10px] text-[#4A7C80]">
                    Double-booking protected
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SLOTS.map((s) => {
                    const active = slot === s;
                    const taken = bookedSlotsForDoctor.has(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        disabled={taken}
                        onClick={() => setSlot(s)}
                        className={`rounded-xl border px-3 py-2.5 font-mono text-xs font-semibold transition-all ${
                          taken
                            ? "cursor-not-allowed border-[#0B4F54]/10 bg-[#E9F3F2]/60 text-[#4A7C80]/50 line-through"
                            : active
                            ? "border-[#0B4F54] bg-[#0B4F54] text-white shadow-md"
                            : "border-[#0B4F54]/15 bg-white text-[#0D2D30] hover:border-[#0B4F54]"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4A7C80]">
                    Patient Name
                  </label>
                  <input
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-[#0B4F54]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B4F54]"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4A7C80]">
                    WhatsApp Number
                  </label>
                  <input
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+91 98260 00000"
                    className="w-full rounded-xl border border-[#0B4F54]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#0B4F54]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={booking}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B4F54] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-[#0B4F54]/25 transition-all hover:bg-[#083B3F] disabled:opacity-60"
              >
                <CalendarCheck className="h-4 w-4" />
                {booking ? "Generating OPD Token..." : "Confirm & Generate Digital OPD Token"}
              </button>
            </form>

            {/* Right Digital OPD Token Pass */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <motion.div
                key={latestPass?.token_code || "default"}
                initial={{ opacity: 0.85, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B4F54] via-[#093D41] to-[#062B2E] p-7 text-white shadow-[0_30px_70px_-24px_rgba(11,79,84,0.55)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6EE7B7]">
                    Digital OPD Pass
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-mono text-[10px]">
                    <CheckCircle2 className="h-3 w-3 text-[#6EE7B7]" />
                    {latestPass?.status === "in_cabin" ? "IN CABIN" : "CONFIRMED"}
                  </span>
                </div>

                <div className="my-7 flex items-center justify-between">
                  <div>
                    <span className="block text-xs text-[#9CC4C2]">Token Number</span>
                    <span className="mt-1 block font-mono text-5xl font-bold tracking-tight text-[#6EE7B7]">
                      {latestPass?.token_code || "#T-104"}
                    </span>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                    <QrCode className="h-10 w-10 text-[#A7F3D0]" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-dashed border-white/20 pt-5 text-sm">
                  <div>
                    <span className="block text-[11px] text-[#9CC4C2]">Patient</span>
                    <strong>{latestPass?.patient_name || patientName}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#9CC4C2]">Slot Time</span>
                    <strong className="font-mono">{latestPass?.slot_time || slot}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#9CC4C2]">Consultant</span>
                    <strong>{latestPass?.doctor_name || doctor.name}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#9CC4C2]">Consultation Fee</span>
                    <strong className="font-mono">₹{latestPass?.fee || doctor.fee}</strong>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-3.5 text-xs leading-relaxed text-[#A7F3D0]">
                  <div className="flex items-center gap-2 font-semibold">
                    <Clock className="h-4 w-4 shrink-0" />
                    Est. Wait: ~{Math.max(5, waitingQueue.length * 10)} mins ({waitingQueue.length} ahead)
                  </div>
                </div>

                <a
                  href={whatsappPassHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#34D399] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#062B2E] transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Token Pass on WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        ) : (
          /* Doctor / Reception Console */
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#0D2D30]">
                  Live Reception &amp; Doctor Queue Console
                </h2>
                <p className="mt-1 text-sm text-[#4A7C80]">
                  Live synced with Supabase — call the next patient to update the queue in real time.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={loadTokens}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0B4F54]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0B4F54]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
                <button
                  onClick={callNextPatient}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B4F54] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#0B4F54]/20 hover:bg-[#083B3F]"
                >
                  <UserCheck className="h-4 w-4" />
                  Call Next Patient →
                </button>
              </div>
            </div>

            <div className="grid gap-3">
              {tokens.map((t) => {
                const badge =
                  t.status === "in_cabin"
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                    : t.status === "waiting"
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : "bg-slate-100 text-slate-500 border-slate-200";
                return (
                  <div
                    key={t.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#0B4F54]/12 bg-white px-5 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-lg font-bold text-[#0B4F54]">
                        {t.token_code}
                      </span>
                      <div>
                        <strong className="block text-sm text-[#0D2D30]">
                          {t.patient_name}
                        </strong>
                        <span className="text-xs text-[#4A7C80]">
                          {t.doctor_name} · {t.slot_time} · ₹{t.fee}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase ${badge}`}
                    >
                      {t.status.replace("_", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
