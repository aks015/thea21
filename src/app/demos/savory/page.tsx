"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Clock,
  Flame,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import DemoBar from "@/components/demos/DemoBar";
import DemoLandingOverview from "@/components/demos/DemoLandingOverview";
import { getSupabaseClient } from "@/lib/supabase";

type Dish = {
  id: number;
  name: string;
  cat: "Signature" | "Mains" | "Desserts" | "Drinks";
  price: number;
  prepMins: number;
  veg: boolean;
  desc: string;
  accent: string;
};

type KotItem = { name: string; qty: number; price: number };

type KitchenOrder = {
  id: string;
  kot_code: string;
  table_label: string;
  items_json: KotItem[];
  subtotal: number;
  gst: number;
  total: number;
  status: "new" | "preparing" | "ready" | "served";
  created_at: string;
};

const MENU: Dish[] = [
  {
    id: 1,
    name: "Truffle Wild Mushroom Risotto",
    cat: "Signature",
    price: 540,
    prepMins: 16,
    veg: true,
    desc: "Slow-simmered Carnaroli rice finished with black truffle oil & aged parmesan.",
    accent: "from-amber-500/35 via-orange-900/30 to-[#140D09]",
  },
  {
    id: 2,
    name: "Charcoal Paneer Tikka Flatbread",
    cat: "Signature",
    price: 420,
    prepMins: 12,
    veg: true,
    desc: "Wood-fired 48-hr sourdough topped with smoky paneer & mint emulsion.",
    accent: "from-orange-500/35 via-rose-900/25 to-[#140D09]",
  },
  {
    id: 3,
    name: "Heirloom Burrata & Tomato Tart",
    cat: "Mains",
    price: 480,
    prepMins: 14,
    veg: true,
    desc: "Creamy artisanal burrata on puff pastry with blistered cherry tomatoes & basil.",
    accent: "from-rose-500/35 via-amber-900/25 to-[#140D09]",
  },
  {
    id: 4,
    name: "Herb-Crusted Peri Peri Skewers",
    cat: "Mains",
    price: 520,
    prepMins: 15,
    veg: false,
    desc: "Flame-grilled skewers glazed in smoked paprika butter with garlic aioli.",
    accent: "from-red-500/35 via-amber-900/30 to-[#140D09]",
  },
  {
    id: 5,
    name: "Warm Saffron & Pistachio Tres Leches",
    cat: "Desserts",
    price: 340,
    prepMins: 6,
    veg: true,
    desc: "Sponge soaked in Kashmiri kesar milk topped with whipped mascarpone.",
    accent: "from-yellow-400/30 via-amber-900/25 to-[#140D09]",
  },
  {
    id: 6,
    name: "18-Hr Saffron Cold Brew Tonic",
    cat: "Drinks",
    price: 240,
    prepMins: 4,
    veg: true,
    desc: "Single-origin Arabica cold brew layered over botanical tonic & orange zest.",
    accent: "from-amber-400/30 via-stone-900/40 to-[#140D09]",
  },
];

const CATEGORIES = ["All", "Signature", "Mains", "Desserts", "Drinks"] as const;
const TABLES = ["Table 01", "Table 02", "Table 04", "Table 05", "Table 07"];

function DishPlatingArt({ accent, veg }: { accent: string; veg: boolean }) {
  return (
    <div
      className={`relative flex h-32 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${accent} border border-[#E6A145]/15`}
    >
      <svg viewBox="0 0 120 80" className="h-20 w-28 opacity-90" aria-hidden>
        <circle cx="60" cy="40" r="30" fill="none" stroke="#E6A145" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="60" cy="40" r="22" fill="#E6A145" fillOpacity="0.14" />
        <circle cx="53" cy="36" r="7" fill="#F4C37D" fillOpacity="0.6" />
        <circle cx="68" cy="43" r="5" fill="#E6A145" fillOpacity="0.85" />
        <path d="M44 48 Q60 56 76 44" stroke="#F7EFE4" strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
      <span
        className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider backdrop-blur-md ${
          veg
            ? "border border-emerald-400/35 bg-emerald-950/70 text-emerald-300"
            : "border border-rose-400/35 bg-rose-950/70 text-rose-300"
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${veg ? "bg-emerald-400" : "bg-rose-400"}`} />
        {veg ? "Veg" : "Chef Grill"}
      </span>
    </div>
  );
}

export default function SavoryDemoPage() {
  const [view, setView] = useState<"landing" | "customer" | "kitchen">("customer");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("view") === "landing"
    ) {
      setView("landing");
    }
  }, []);
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [table, setTable] = useState("Table 04");
  const [cart, setCart] = useState<Record<number, number>>({ 1: 1, 6: 1 });
  const [orders, setOrders] = useState<KitchenOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [orderNotice, setOrderNotice] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setLoadingOrders(false);
      return;
    }
    setLoadingOrders(true);
    const { data } = await supabase
      .from("demo_kitchen_orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(12);
    if (data) setOrders(data as KitchenOrder[]);
    setLoadingOrders(false);
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const filteredDishes = useMemo(
    () => (activeCat === "All" ? MENU : MENU.filter((d) => d.cat === activeCat)),
    [activeCat]
  );

  const cartList = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const dish = MENU.find((d) => d.id === Number(id));
        return dish && qty > 0 ? { dish, qty } : null;
      })
      .filter(Boolean) as { dish: Dish; qty: number }[];
  }, [cart]);

  const subtotal = cartList.reduce((acc, c) => acc + c.dish.price * c.qty, 0);
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const totalItems = cartList.reduce((acc, c) => acc + c.qty, 0);

  const kitchenRevenue = orders.reduce((acc, o) => acc + o.total, 0);

  const adjustCart = (id: number, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      const copy = { ...prev };
      if (next <= 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  };

  const sendToKitchen = async () => {
    if (!cartList.length || submitting) return;
    setSubmitting(true);
    setOrderNotice(null);

    const kotCode = `#KOT-${Math.floor(210 + Math.random() * 780)}`;
    const itemsPayload: KotItem[] = cartList.map((c) => ({
      name: c.dish.name,
      qty: c.qty,
      price: c.dish.price,
    }));

    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.from("demo_kitchen_orders").insert({
        kot_code: kotCode,
        table_label: table,
        items_json: itemsPayload,
        subtotal,
        gst,
        total,
        status: "new",
      });
      await loadOrders();
    }

    setCart({});
    setSubmitting(false);
    setOrderNotice(`${kotCode} sent live to Kitchen Display!`);
    setTimeout(() => setOrderNotice(null), 5000);
  };

  const advanceOrderStatus = async (order: KitchenOrder) => {
    const flow: Record<KitchenOrder["status"], KitchenOrder["status"]> = {
      new: "preparing",
      preparing: "ready",
      ready: "served",
      served: "served",
    };
    const nextStatus = flow[order.status];
    if (nextStatus === order.status) return;

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: nextStatus } : o))
    );

    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase
        .from("demo_kitchen_orders")
        .update({ status: nextStatus })
        .eq("id", order.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0907] text-[#F7EFE4]">
      <DemoBar
        productName="SavoryOS"
        pitchMessage="Hi TheA21! I loved the SavoryOS Restaurant QR Menu + Live Kitchen Display demo and want something similar for my restaurant/cafe."
      />

      {/* Ambient warm saffron halo */}
      <div className="pointer-events-none fixed right-0 top-16 h-[30rem] w-[30rem] rounded-full bg-[#E6A145]/[0.1] blur-[150px]" />

      {/* App Header */}
      <header className="relative z-10 border-b border-[#E6A145]/15 bg-[#120C09]/80 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6A145]/35 bg-[#E6A145]/15 text-[#E6A145]">
              <UtensilsCrossed className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-serif text-2xl font-normal italic tracking-wide text-[#F7EFE4]">
                Savory <span className="not-italic font-sans font-bold text-[#E6A145]">Atelier</span>
              </h1>
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8B8A6]">
                Fine-Dining QR Ordering &amp; Kitchen OS
              </span>
            </div>
          </div>

          {/* 3-Mode Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap rounded-full border border-[#E6A145]/25 bg-black/40 p-1">
              <button
                onClick={() => setView("landing")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  view === "landing"
                    ? "bg-[#E6A145] text-[#0D0907]"
                    : "text-[#C8B8A6] hover:text-white"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Product Landing
              </button>
              <button
                onClick={() => setView("customer")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  view === "customer"
                    ? "bg-[#E6A145] text-[#0D0907]"
                    : "text-[#C8B8A6] hover:text-white"
                }`}
              >
                Customer Table QR
              </button>
              <button
                onClick={() => setView("kitchen")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  view === "kitchen"
                    ? "bg-[#E6A145] text-[#0D0907]"
                    : "text-[#C8B8A6] hover:text-white"
                }`}
              >
                <ChefHat className="h-3.5 w-3.5" />
                Kitchen Admin (KOT)
                <span className="rounded-full bg-black/25 px-1.5 py-0.5 font-mono text-[10px]">
                  {orders.filter((o) => o.status !== "served").length}
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-8">
        {view === "landing" ? (
          <DemoLandingOverview
            theme="savory"
            eyebrow="SavoryOS · Restaurant QR + Kitchen Admin"
            headline="Turn every dining table into a"
            highlight="self-ordering revenue desk."
            subtitle="Contactless QR dining menu paired with a live Kitchen Display Admin Panel. Guests order in 3 taps without installing any app while your kitchen tracks every KOT ticket in real time."
            customerLabel="Open Table QR Menu"
            adminLabel="Open Kitchen Admin (KOT)"
            onOpenCustomer={() => setView("customer")}
            onOpenAdmin={() => setView("kitchen")}
            metrics={[
              { label: "Active KOT Queue", value: `${orders.filter((o) => o.status !== "served").length} Tickets` },
              { label: "Avg Order Turnaround", value: "< 14 Mins" },
              { label: "Zero App Friction", value: "100% Web QR" },
              { label: "Custom Build", value: "₹45k – ₹75k" },
            ]}
            customerHeading="Seamless Table QR Experience"
            customerPoints={[
              "Instant mobile-first menu by table number (no Play Store app required)",
              "Veg/Non-veg categories, signature dish showcase & live GST tray",
              "Real-time ticket code confirmation sent directly to kitchen",
            ]}
            adminHeading="Live Kitchen & Manager KOT Panel"
            adminPoints={[
              "Real-time order queue persisted on PostgreSQL (survives page reloads)",
              "1-tap ticket workflow: Pending → Preparing → Ready → Served",
              "Multi-table tracking so zero orders ever slip during rush hours",
            ]}
            outcomeHeading="Tailored For Your Brand"
            outcomePoints={[
              "Custom restaurant branding, menu photography & UPI/Razorpay checkout",
              "Works on any existing kitchen tablet, phone, or billing desktop",
              "Deployed on your domain in 2–3 weeks with full source ownership",
            ]}
          />
        ) : view === "customer" ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_370px]">
            {/* Menu Column */}
            <div>
              {/* Editorial Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-[#E6A145]/25 bg-gradient-to-br from-[#23160E] via-[#170F0A] to-[#0D0907] p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6A145]/30 bg-[#E6A145]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F4C37D]">
                      <Sparkles className="h-3 w-3" /> Chef&apos;s Evening Menu
                    </span>
                    <h2 className="mt-4 font-sans text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                      Wood-fired flavours,{" "}
                      <span className="font-serif font-normal italic text-[#E6A145]">
                        served fresh.
                      </span>
                    </h2>
                  </div>

                  <div className="flex items-center gap-3">
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#C8B8A6]">
                      Select Table
                      <select
                        value={table}
                        onChange={(e) => setTable(e.target.value)}
                        className="mt-1.5 block min-w-[136px] whitespace-nowrap rounded-xl border border-[#E6A145]/35 bg-[#0D0907] px-3.5 py-2 font-mono text-xs font-semibold text-[#F4C37D] outline-none transition-colors focus:border-[#E6A145]"
                      >
                        {TABLES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = activeCat === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCat(cat)}
                      className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "text-[#0D0907]"
                          : "border border-white/10 bg-white/[0.03] text-[#C8B8A6] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="savory-cat-pill"
                          className="absolute inset-0 rounded-full bg-[#E6A145]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dishes Grid */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredDishes.map((dish) => {
                  const qty = cart[dish.id] || 0;
                  return (
                    <div
                      key={dish.id}
                      className="group flex flex-col rounded-2xl border border-white/10 bg-[#140E0B] p-4 transition-all hover:border-[#E6A145]/45"
                    >
                      <DishPlatingArt accent={dish.accent} veg={dish.veg} />
                      <div className="mt-4 flex items-center justify-between text-[11px] text-[#C8B8A6]">
                        <span className="font-mono uppercase tracking-wider text-[#E6A145]">
                          {dish.cat}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {dish.prepMins}m
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#F7EFE4]">
                        {dish.name}
                      </h3>
                      <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#C8B8A6]/80">
                        {dish.desc}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                        <span className="font-mono text-base font-bold text-[#F4C37D]">
                          ₹{dish.price}
                        </span>
                        {qty === 0 ? (
                          <button
                            onClick={() => adjustCart(dish.id, 1)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#E6A145] px-4 py-1.5 text-xs font-bold text-[#0D0907] transition-transform hover:scale-105"
                          >
                            <Plus className="h-3.5 w-3.5" /> Add
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6A145]/40 bg-[#E6A145]/10 px-2 py-1">
                            <button
                              onClick={() => adjustCart(dish.id, -1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E6A145] text-[#0D0907]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[16px] text-center font-mono text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              onClick={() => adjustCart(dish.id, 1)}
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E6A145] text-[#0D0907]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Order Tray */}
            <aside className="h-fit rounded-3xl border border-[#E6A145]/25 bg-[#150F0B] p-6 lg:sticky lg:top-20">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-[#E6A145]" />
                  <h3 className="text-lg font-bold">{table} Order</h3>
                </div>
                <span className="rounded-full bg-[#E6A145]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#F4C37D]">
                  {totalItems} items
                </span>
              </div>

              <div className="my-4 max-h-64 space-y-3 overflow-y-auto pr-1">
                {cartList.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#C8B8A6]">
                    Your tray is empty. Add dishes from the menu!
                  </p>
                ) : (
                  cartList.map(({ dish, qty }) => (
                    <div
                      key={dish.id}
                      className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3 text-sm"
                    >
                      <div>
                        <span className="block font-medium text-[#F7EFE4]">
                          {dish.name}
                        </span>
                        <span className="font-mono text-xs text-[#E6A145]">
                          ₹{dish.price * qty}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => adjustCart(dish.id, -1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E6A145]/35 text-[#E6A145]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-5 text-center font-mono text-xs">
                          {qty}
                        </span>
                        <button
                          onClick={() => adjustCart(dish.id, 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E6A145]/35 text-[#E6A145]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
                <div className="flex justify-between text-[#C8B8A6]">
                  <span>Subtotal</span>
                  <span className="font-mono">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-[#C8B8A6]">
                  <span>GST (5%)</span>
                  <span className="font-mono">₹{gst}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-bold">
                  <span>Grand Total</span>
                  <span className="font-mono text-[#E6A145]">₹{total}</span>
                </div>
              </div>

              <button
                onClick={sendToKitchen}
                disabled={cartList.length === 0 || submitting}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E6A145] px-6 py-3.5 text-sm font-bold text-[#0D0907] transition-all hover:bg-[#f1b462] disabled:opacity-50"
              >
                {submitting ? "Sending to Kitchen..." : "Send Order to Kitchen"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {orderNotice && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex flex-col items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3 text-center text-xs text-emerald-300"
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-4 w-4" /> {orderNotice}
                    </div>
                    <button
                      onClick={() => setView("kitchen")}
                      className="font-mono text-[11px] underline underline-offset-4 hover:text-white"
                    >
                      Open Live Kitchen Screen →
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </aside>
          </div>
        ) : (
          /* Live Kitchen Display (KOT) */
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-2 text-2xl font-bold">
                  <Flame className="h-6 w-6 text-[#E6A145]" />
                  Live Kitchen Display (KOT)
                </h2>
                <p className="mt-1 text-sm text-[#C8B8A6]">
                  Synced live with Supabase Postgres — orders placed from Table QR appear here immediately.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-[#E6A145]/25 bg-[#150F0B] px-4 py-2 text-sm">
                  <span className="text-[#C8B8A6]">Live Revenue: </span>
                  <strong className="font-mono text-[#E6A145]">
                    ₹{kitchenRevenue.toLocaleString("en-IN")}
                  </strong>
                </div>
                <button
                  onClick={loadOrders}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold hover:border-[#E6A145]/50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {orders.map((order) => {
                const badgeMap: Record<KitchenOrder["status"], string> = {
                  new: "border-rose-400/35 bg-rose-500/15 text-rose-300",
                  preparing: "border-amber-400/35 bg-amber-500/15 text-amber-300",
                  ready: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
                  served: "border-white/15 bg-white/5 text-white/50",
                };
                const nextBtnLabel: Record<KitchenOrder["status"], string> = {
                  new: "Start Preparing →",
                  preparing: "Mark Ready →",
                  ready: "Mark Served ✓",
                  served: "Completed",
                };
                return (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E6A145]/20 bg-[#150F0B] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <span className="font-mono text-sm font-bold text-[#E6A145]">
                          {order.kot_code} · {order.table_label}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${badgeMap[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <ul className="my-4 space-y-2 text-sm">
                        {(order.items_json || []).map((item, i) => (
                          <li key={i} className="flex justify-between text-[#F7EFE4]/90">
                            <span>
                              <strong className="text-[#E6A145]">{item.qty}×</strong>{" "}
                              {item.name}
                            </span>
                            <span className="font-mono text-xs text-[#C8B8A6]">
                              ₹{item.price * item.qty}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="font-mono text-base font-bold text-white">
                        ₹{order.total}
                      </span>
                      <button
                        onClick={() => advanceOrderStatus(order)}
                        disabled={order.status === "served"}
                        className="rounded-full bg-[#E6A145] px-4 py-2 text-xs font-bold text-[#0D0907] transition-all hover:bg-[#f1b462] disabled:opacity-40"
                      >
                        {nextBtnLabel[order.status]}
                      </button>
                    </div>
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
