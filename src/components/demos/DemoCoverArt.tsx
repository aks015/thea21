"use client";

export type DemoCoverId = "savory" | "auracare" | "pulseos" | "studioos";

export default function DemoCoverArt({ id }: { id: DemoCoverId }) {
  if (id === "savory") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E6A145]/25 bg-gradient-to-br from-[#1B120C] via-[#120C08] to-[#080504] p-3 text-[#FFF8F0]">
        <div className="flex items-center justify-between">
          <span className="font-serif text-[11px] italic text-[#E6A145]">
            Savory Atelier
          </span>
          <span className="rounded-full border border-[#E6A145]/35 bg-[#E6A145]/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#F4C37D]">
            TABLE 04 · KOT
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2.5">
          <div className="space-y-1.5">
            <p className="font-serif text-sm leading-none text-white">
              Truffle <span className="italic text-[#E6A145]">Risotto</span>
            </p>
            <span className="inline-block rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[8px] text-[#C8B8A6]">
              ₹540 · 16m prep
            </span>
          </div>
          {/* Plated Dish SVG Bowl */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6A145]/35 bg-gradient-to-br from-[#E6A145]/35 via-[#9A4E1C]/40 to-[#140D08] shadow-[0_6px_18px_rgba(230,161,69,0.28)]">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#F4C37D]/40 bg-[#23150C]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E6A145]" />
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-black/45 px-2 py-1 font-mono text-[8px]">
          <span className="text-emerald-300">● KOT-418 PREPARING</span>
          <span className="text-[#F4C37D]">GST READY →</span>
        </div>
      </div>
    );
  }

  if (id === "auracare") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#0B4F54]/20 bg-gradient-to-br from-[#F4FAF9] via-[#EBF6F5] to-[#DCF0EE] p-3 text-[#0B2B2E]">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[11px] font-bold tracking-tight text-[#0B4F54]">
            AuraCare<span className="text-teal-500">·OPD</span>
          </span>
          <span className="rounded-full bg-[#0B4F54] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-white">
            SERVING #T-102
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-[#0B4F54]/15 bg-white p-2 shadow-sm">
            <span className="block font-mono text-[7px] uppercase text-[#4D7175]">
              Digital Pass
            </span>
            <span className="block font-sans text-xs font-extrabold text-[#0B4F54]">
              #T-104
            </span>
            <span className="block truncate text-[8px] text-[#4D7175]">
              Dr. Aarav Mehta
            </span>
          </div>
          <div className="space-y-1 rounded-lg border border-[#0B4F54]/10 bg-white/80 p-2">
            <span className="block font-mono text-[7px] uppercase text-emerald-700">
              Live Queue
            </span>
            <div className="h-1.5 w-full rounded-full bg-teal-500/20">
              <div className="h-1.5 w-3/4 rounded-full bg-[#0B7C83]" />
            </div>
            <span className="block font-mono text-[7px] text-[#4D7175]">
              Slot 11:15 AM
            </span>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-lg bg-[#0B4F54] px-2 py-1 font-mono text-[8px] text-white">
          <span>Call Next Patient →</span>
          <span className="text-teal-300">SYNCED</span>
        </div>
      </div>
    );
  }

  if (id === "pulseos") {
    const bars = [42, 56, 52, 74, 86, 100];
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#22C55E]/25 bg-gradient-to-br from-[#0A140F] via-[#070D0A] to-[#050806] p-3 text-[#F1F5F9]">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[11px] font-extrabold tracking-tight text-white">
            PULSE<span className="text-[#4ADE80]">OS</span>
          </span>
          <span className="rounded-full border border-[#22C55E]/35 bg-[#22C55E]/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#4ADE80]">
            MRR +18.4%
          </span>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <div>
            <span className="block font-mono text-[7px] uppercase text-slate-400">
              Monthly Club Rev
            </span>
            <span className="font-sans text-base font-extrabold text-[#4ADE80]">
              ₹2,84,496
            </span>
          </div>
          <div className="flex h-10 items-end gap-1">
            {bars.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`w-2 rounded-t-sm ${
                  i === bars.length - 1
                    ? "bg-gradient-to-t from-[#22C55E] to-[#A7F3D0]"
                    : "bg-[#22C55E]/30"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[8px]">
          <span className="text-slate-300">186 Active Members</span>
          <span className="text-[#4ADE80]">+30d Renew ↗</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E8C98E]/25 bg-gradient-to-br from-[#0E1218] via-[#090C11] to-[#06080B] p-3 text-[#F5F3EE]">
      <div className="flex items-center justify-between">
        <span className="font-sans text-[11px] font-bold text-white">
          Studio<span className="font-serif italic text-[#E8C98E]">OS</span>
        </span>
        <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-300">
          #A21-201 APPROVED
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] p-2">
        <div>
          <span className="block font-sans text-[10px] font-bold text-white">
            Veloura Estates CRM
          </span>
          <span className="block font-mono text-[8px] text-slate-400">
            ₹85,000 · 50% Advance Paid
          </span>
        </div>
        <span className="rounded-md border border-[#E8C98E]/40 bg-[#E8C98E]/15 px-1.5 py-1 font-mono text-[7px] font-bold text-[#E8C98E]">
          GST INV
        </span>
      </div>

      <div className="mt-2 grid grid-cols-4 gap-1">
        {["Prop", "Design", "Dev", "Live"].map((st, idx) => (
          <div key={st} className="space-y-0.5">
            <div
              className={`h-1 rounded-full ${
                idx < 3
                  ? "bg-gradient-to-r from-[#34D399] to-[#E8C98E]"
                  : "bg-white/15"
              }`}
            />
            <span className="block font-mono text-[7px] text-slate-400">{st}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
