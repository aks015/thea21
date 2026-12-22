"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { brand, nav } from "@/constants/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/ui/BrandLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3.5 sm:px-6 sm:pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 sm:px-5",
          scrolled
            ? "border border-champagne/20 bg-bg/90 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border border-fg/[0.06] bg-surface/35 backdrop-blur-md"
        )}
      >
        <Link href="/" aria-label={brand.name} className="group shrink-0 pl-0.5">
          <BrandLogo size="md" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  className={cn(
                    "relative z-10 block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                    isActive
                      ? "text-accent-deep dark:text-accent"
                      : "text-fg/65 hover:text-fg"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-emerald-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-accent/25 bg-accent/10"
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-5 py-2.5 text-[13px] font-semibold text-[#061210] shadow-[0_8px_24px_-8px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(232,201,142,0.5)]"
          >
            Start Project
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile / Tablet */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/12 bg-fg/5 text-fg transition-colors hover:border-champagne/50 focus:outline-none"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-4 top-[4.6rem] z-50 sm:inset-x-6 lg:hidden"
          >
            <div className="flex flex-col gap-1 rounded-3xl border border-champagne/20 bg-bg/95 p-3.5 shadow-2xl backdrop-blur-2xl">
              {nav.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors",
                      isActive
                        ? "bg-accent/12 text-accent-deep dark:text-accent"
                        : "text-fg/80 hover:bg-fg/5 hover:text-fg"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                    )}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#34D399] to-[#E8C98E] px-5 py-3 text-[15px] font-semibold text-[#061210]"
              >
                Start Project <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
