"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { prefillContact } from "@/lib/contactPrefill";

const demoLinks = [
  { label: "01 SavoryOS", href: "/demos/savory" },
  { label: "02 AuraCare", href: "/demos/auracare" },
  { label: "03 PulseOS", href: "/demos/pulseos" },
];

export default function DemoBar({
  productName,
  pitchMessage,
}: {
  productName: string;
  pitchMessage: string;
}) {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#061210]/95 px-4 py-2.5 text-[#F4F2EB] backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/demos"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#D6E4DF] transition-colors hover:border-[#E8C98E]/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Demos
          </Link>
          <span className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C98E] sm:inline-flex">
            <Sparkles className="h-3 w-3" /> Built by TheA21
          </span>
        </div>

        <nav
          aria-label="Switch live product demo"
          className="order-3 flex w-full items-center justify-between gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 sm:order-none sm:w-auto sm:justify-start"
        >
          {demoLinks.map((d) => {
            const active = pathname === d.href;
            return (
              <Link
                key={d.href}
                href={d.href}
                className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-[#34D399] to-[#E8C98E] font-semibold text-[#061210]"
                    : "text-[#A7BFB8] hover:text-white"
                }`}
              >
                {d.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          onClick={() => prefillContact(pitchMessage)}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-4 py-1.5 text-xs font-semibold text-[#061210] shadow-md transition-transform hover:scale-[1.03]"
        >
          Get {productName} Built
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
