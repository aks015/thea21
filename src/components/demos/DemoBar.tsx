"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Sparkles } from "lucide-react";
import { prefillContact } from "@/lib/contactPrefill";

export default function DemoBar({
  productName,
  pitchMessage,
}: {
  productName: string;
  pitchMessage: string;
}) {
  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-[#061210]/95 px-4 py-2.5 text-[#F4F2EB] backdrop-blur-xl sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/demos"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#D6E4DF] transition-colors hover:border-[#E8C98E]/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Demos
          </Link>
          <span className="hidden items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C98E] sm:inline-flex">
            <Sparkles className="h-3 w-3" /> Built by TheA21
          </span>
        </div>

        <Link
          href="/contact"
          onClick={() => prefillContact(pitchMessage)}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-4 py-1.5 text-xs font-semibold text-[#061210] shadow-md transition-transform hover:scale-[1.03]"
        >
          Get {productName} Built
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
