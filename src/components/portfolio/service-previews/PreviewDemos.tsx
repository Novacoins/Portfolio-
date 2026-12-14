import { useState } from "react";
import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  Crown,
  Dumbbell,
  Flame,
  Gamepad2,
  Globe,
  Heart,
  Layers,
  Lock,
  MapPin,
  MessageSquare,
  Navigation,
  Palette,
  Pause,
  Play,
  Plus,
  Scan,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Terminal,
  TrendingUp,
  UserCheck,
  Utensils,
  Zap,
} from "lucide-react";
import { SERVICE_MEDIA } from "../service-visuals";
import { useLiveClock } from "./DeviceFrames";
import type { ServicePreviewConfig } from "./preview-catalog";

interface DemoProps {
  serviceTitle: string;
  config: ServicePreviewConfig;
}

/* ============================================================================
   1. LUXURY GYM / PERFORMANCE WEBSITE DEMO ("Websites", "Landing Pages", etc.)
   ============================================================================ */
function WebsiteGymDemo({ config, serviceTitle }: DemoProps) {
  const [selectedTier, setSelectedTier] = useState<"founding" | "black">("black");
  const [booked, setBooked] = useState(false);

  return (
    <div className="bg-[#070709] text-white">
      {/* Website Nav */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/75 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-gold to-amber-600 text-black">
            <Dumbbell className="h-3.5 w-3.5" />
          </span>
          <span className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
            {config.brandName}
          </span>
        </div>
        <nav className="hidden items-center gap-5 text-[11px] font-medium text-white/75 md:flex">
          <span className="text-gold">Spaces</span>
          <span>Coaching</span>
          <span>Recovery Lab</span>
          <span>Memberships</span>
        </nav>
        <button
          type="button"
          onClick={() => setBooked((b) => !b)}
          className="rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-semibold text-black transition hover:brightness-110"
        >
          {booked ? "Pass Reserved ✓" : "Book Private Tour"}
        </button>
      </header>

      {/* Hero Banner with Real Gym Photo */}
      <div className="relative overflow-hidden">
        <img
          src={SERVICE_MEDIA.websiteGymBg}
          alt={`${config.brandName} training facility`}
          referrerPolicy="no-referrer"
          className="h-52 w-full object-cover object-center sm:h-64"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/60 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-7">
          <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/40 bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold backdrop-blur-md">
            <Award className="h-2.5 w-2.5" />
            {serviceTitle} Showcase
          </span>
          <h4 className="max-w-lg font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
            Train Without Compromise. Recover Like an Olympian.
          </h4>
          <p className="mt-1.5 max-w-md text-xs text-zinc-200/85">
            Biomechanics coaching, cryogenic contrast suites, and 24/7 private studio access in one
            seamless web experience.
          </p>
        </div>
      </div>

      {/* Interactive Membership Tiers + Class Schedule */}
      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-12 sm:p-6">
        <div className="space-y-2.5 sm:col-span-7">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-gold">
            Membership Tiers (Click to Select)
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSelectedTier("founding")}
              className={`rounded-xl border p-3.5 text-left transition ${
                selectedTier === "founding"
                  ? "border-gold bg-gold/10"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Founding Club</span>
                <span className="text-xs font-bold text-gold">$149/mo</span>
              </div>
              <p className="mt-1 text-[10.5px] text-white/65">
                All strength floors, sauna suite & digital coaching app.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSelectedTier("black")}
              className={`rounded-xl border p-3.5 text-left transition ${
                selectedTier === "black"
                  ? "border-gold bg-gold/10 shadow-[0_0_24px_rgba(212,175,55,0.18)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs font-semibold text-white">
                  <Crown className="h-3 w-3 text-gold" /> Black Tier
                </span>
                <span className="text-xs font-bold text-gold">$289/mo</span>
              </div>
              <p className="mt-1 text-[10.5px] text-white/65">
                Unlimited 1:1 PT, cryotherapy, bloodwork & valet parking.
              </p>
            </button>
          </div>
        </div>

        {/* Live Session Schedule */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:col-span-5">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-white/60">
            <span>Today&apos;s Sessions</span>
            <span className="text-emerald-400">Open</span>
          </div>
          <div className="mt-2.5 space-y-2 text-[11px]">
            {[
              { name: "Metabolic Torque", coach: "Coach Tariq", time: "5:30 PM", spots: "3 left" },
              {
                name: "Contrast Recovery",
                coach: "Dr. Elena V.",
                time: "7:00 PM",
                spots: "5 left",
              },
            ].map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-lg bg-black/40 px-2.5 py-2"
              >
                <div>
                  <div className="font-semibold text-white">{c.name}</div>
                  <div className="text-[10px] text-white/55">
                    {c.coach} · {c.time}
                  </div>
                </div>
                <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[9.5px] font-semibold text-gold">
                  {c.spots}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. REAL ESTATE / LUXURY HOSPITALITY WEBSITE DEMO
   ============================================================================ */
function WebsiteRealEstateDemo({ config }: DemoProps) {
  const [savedIds, setSavedIds] = useState<string[]>(["villa-1"]);
  const toggleSave = (id: string) =>
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const listings = [
    {
      id: "villa-1",
      title: "The Obsidian Cliff Villa",
      loc: "Ikoyi Waterfront · 6 Beds · 8,400 sq ft",
      price: "$4,850,000",
      badge: "Exclusive",
    },
    {
      id: "villa-2",
      title: "Aurelia Penthouse Suite",
      loc: "Victoria Island · Panoramic Terrace",
      price: "$2,400 / night",
      badge: "Instant Book",
    },
  ];

  return (
    <div className="bg-[#07080b] text-white">
      <header className="flex items-center justify-between border-b border-white/10 bg-black/80 px-4 py-3 sm:px-6">
        <span className="font-display text-sm font-bold tracking-widest text-gold sm:text-base">
          {config.brandName}
        </span>
        <div className="flex items-center gap-3 text-[11px] text-white/75">
          <span className="hidden sm:inline">Private Portfolio</span>
          <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-semibold text-gold">
            Saved ({savedIds.length})
          </span>
        </div>
      </header>

      <div className="relative">
        <img
          src={SERVICE_MEDIA.realEstateVillaBg}
          alt={config.brandName}
          referrerPolicy="no-referrer"
          className="h-52 w-full object-cover object-center sm:h-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="rounded-full bg-gold px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-black">
                Featured Architectural Listing
              </span>
              <h4 className="mt-2 font-display text-2xl font-bold text-white">
                Curated Residences &amp; Private Retreats
              </h4>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/75 px-3 py-2 text-xs backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              <span>Global Concierge Desk</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-6">
        {listings.map((item) => {
          const isSaved = savedIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[9.5px] font-semibold uppercase tracking-widest text-gold">
                    {item.badge}
                  </span>
                  <h5 className="mt-0.5 font-display text-base font-semibold text-white">
                    {item.title}
                  </h5>
                  <p className="mt-0.5 text-[11px] text-white/60">{item.loc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSave(item.id)}
                  aria-label="Toggle save listing"
                  className={`rounded-full p-1.5 transition ${
                    isSaved ? "bg-rose-500/20 text-rose-400" : "bg-white/5 text-white/50"
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-rose-400" : ""}`} />
                </button>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                <span className="text-sm font-bold text-white tabular-nums">{item.price}</span>
                <span className="text-[11px] font-semibold text-gold">Request Viewing →</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   3. WEB APPLICATION / SAAS / ANALYTICS DASHBOARD DEMO
   ============================================================================ */
function WebAppDashboardDemo({ config, serviceTitle }: DemoProps) {
  const [range, setRange] = useState<"7D" | "30D" | "90D">("30D");

  const seriesMap = {
    "7D": [48, 62, 55, 78, 84, 72, 95],
    "30D": [38, 52, 49, 68, 74, 88, 96],
    "90D": [28, 42, 58, 61, 79, 86, 100],
  };
  const mrrMap = { "7D": "$38,420", "30D": "$142,840", "90D": "$418,900" };

  return (
    <div className="grid min-h-[380px] grid-cols-1 bg-[#08090d] text-white sm:grid-cols-12">
      {/* Sidebar */}
      <aside className="hidden border-r border-white/10 bg-[#0c0e14] p-4 sm:col-span-3 sm:flex sm:flex-col sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30">
              <BarChart3 className="h-3.5 w-3.5" />
            </span>
            <span className="truncate text-xs font-bold tracking-tight text-white">
              {config.brandName}
            </span>
          </div>
          <div className="mt-5 space-y-1 text-[11px]">
            {[
              { label: "Executive Overview", active: true },
              { label: "Live Telemetry", active: false },
              { label: "Customer Accounts", active: false },
              { label: "Billing & Invoices", active: false },
              { label: "API Webhooks", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-lg px-2.5 py-2 font-medium ${
                  item.active
                    ? "bg-gold/15 text-gold ring-1 ring-gold/30"
                    : "text-white/55 hover:bg-white/5"
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[10px]">
          <div className="font-semibold text-white">Production Cluster</div>
          <div className="mt-0.5 flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            99.98% Uptime · Healthy
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="p-4 sm:col-span-9 sm:p-5">
        {/* Topbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-gold">
              {serviceTitle}
            </div>
            <div className="text-sm font-bold text-white">Revenue &amp; Operations Pulse</div>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/50 p-1">
            {(["7D", "30D", "90D"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition ${
                  range === r ? "bg-gold text-black" : "text-white/65 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: "Net Volume", val: mrrMap[range], delta: "+18.4%" },
            { label: "Active Users", val: "24,910", delta: "+9.2%" },
            { label: "Conversion", val: "4.92%", delta: "+1.1%" },
            { label: "Avg Latency", val: "22 ms", delta: "-14%" },
          ].map((k) => (
            <div key={k.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
              <div className="text-[10px] text-white/55">{k.label}</div>
              <div className="mt-1 text-sm font-bold tabular-nums text-white">{k.val}</div>
              <div className="mt-0.5 text-[10px] font-semibold text-emerald-400">{k.delta}</div>
            </div>
          ))}
        </div>

        {/* Chart + Recent Activity */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5 md:col-span-7">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white">Growth Trajectory ({range})</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <TrendingUp className="h-3 w-3" /> Real-time
              </span>
            </div>
            <div className="mt-4 flex h-28 items-end gap-2">
              {seriesMap[range].map((val, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-indigo-600/80 via-indigo-400 to-gold transition-all duration-500"
                      style={{ height: `${val}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-white/45">W{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5 md:col-span-5">
            <div className="text-[11px] font-semibold text-white">Enterprise Accounts</div>
            <div className="mt-2.5 space-y-2 text-[10.5px]">
              {[
                { name: "Meridian Capital", plan: "Enterprise", amt: "$4,200" },
                { name: "Helios Logistics", plan: "Scale Pro", amt: "$1,890" },
                { name: "Kora Retail Ltd", plan: "Business", amt: "$960" },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between rounded-lg bg-black/40 px-2.5 py-1.5"
                >
                  <div>
                    <div className="font-semibold text-white">{row.name}</div>
                    <div className="text-[9.5px] text-white/50">{row.plan}</div>
                  </div>
                  <span className="font-bold tabular-nums text-gold">{row.amt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. E-COMMERCE / LUXURY SHOPPING DEMO
   ============================================================================ */
function EcommerceDemo({ config }: DemoProps) {
  const [bagCount, setBagCount] = useState(1);
  const [activeCat, setActiveCat] = useState("All");

  const products = [
    { name: "Chronos Noir Tourbillon", cat: "Watches", price: "$1,450", rating: "4.9" },
    { name: "Sovereign Leather Folio", cat: "Goods", price: "$380", rating: "4.8" },
    { name: "Aurum Cufflinks 18K", cat: "Atelier", price: "$620", rating: "5.0" },
  ];

  const visible = activeCat === "All" ? products : products.filter((p) => p.cat === activeCat);

  return (
    <div className="bg-[#09080a] text-white">
      <div className="flex items-center justify-between border-b border-white/10 bg-black/80 px-4 py-3">
        <div>
          <div className="font-display text-sm font-bold tracking-widest text-gold">
            {config.brandName}
          </div>
          <div className="text-[9.5px] text-white/50">Worldwide Express Shipping</div>
        </div>
        <button
          type="button"
          onClick={() => setBagCount((c) => c + 1)}
          className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-3 py-1.5 text-[11px] font-semibold text-gold"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Bag ({bagCount})</span>
        </button>
      </div>

      {/* Product Hero */}
      <div className="relative overflow-hidden">
        <img
          src={SERVICE_MEDIA.ecommerceLuxuryBg}
          alt="Luxury product collection"
          referrerPolicy="no-referrer"
          className="h-44 w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09080a] via-black/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-gold">
              Signature Capsule
            </span>
            <h4 className="font-display text-xl font-bold text-white">
              Obsidian &amp; Gold Edition
            </h4>
          </div>
          <div className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] text-white/80 sm:flex">
            <Search className="h-3 w-3 text-gold" />
            <span>Search catalog…</span>
          </div>
        </div>
      </div>

      {/* Filter Pills + Grid */}
      <div className="p-4">
        <div className="flex gap-1.5 overflow-x-auto pb-2">
          {["All", "Watches", "Goods", "Atelier"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActiveCat(c)}
              className={`rounded-full px-3 py-1 text-[10.5px] font-semibold transition ${
                activeCat === c
                  ? "bg-gold text-black"
                  : "border border-white/10 bg-white/5 text-white/70"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] text-white/55">
                  <span>{item.cat}</span>
                  <span className="flex items-center gap-0.5 text-amber-300">
                    <Star className="h-2.5 w-2.5 fill-amber-300" /> {item.rating}
                  </span>
                </div>
                <div className="mt-1 font-display text-sm font-semibold text-white">
                  {item.name}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-bold tabular-nums text-gold">{item.price}</span>
                <button
                  type="button"
                  onClick={() => setBagCount((c) => c + 1)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-gold hover:text-black"
                >
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. MOBILE FINTECH / ANDROID & iOS BANKING WALLET DEMO
   ============================================================================ */
function MobileFintechDemo({ config }: DemoProps) {
  const [hiddenBalance, setHiddenBalance] = useState(false);
  const [currency, setCurrency] = useState<"USD" | "NGN">("USD");
  const { fullTime } = useLiveClock();

  const balanceStr = hiddenBalance ? "••••••••" : currency === "USD" ? "$28,450.80" : "₦44,952,260";

  return (
    <div className="space-y-3.5 px-3.5 py-2 text-white">
      {/* App Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-emerald-400">
            {config.brandName}
          </div>
          <div className="text-sm font-bold text-white">Welcome back, Daniel</div>
        </div>
        <button
          type="button"
          onClick={() => setCurrency((c) => (c === "USD" ? "NGN" : "USD"))}
          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-gold"
        >
          {currency} ⇄
        </button>
      </div>

      {/* Virtual Titanium Card */}
      <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-gradient-to-br from-zinc-900 via-[#1b160b] to-black p-4 shadow-xl">
        <div className="flex items-center justify-between text-[10px] text-white/65">
          <span>Available Balance</span>
          <button
            type="button"
            onClick={() => setHiddenBalance((h) => !h)}
            className="text-[10px] font-semibold text-gold"
          >
            {hiddenBalance ? "Show" : "Hide"}
          </button>
        </div>
        <div className="mt-1 font-display text-2xl font-bold tabular-nums tracking-tight text-white">
          {balanceStr}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px]">
          <span className="font-mono text-white/70">•••• 8842 · Virtual Metal</span>
          <span className="flex items-center gap-1 text-emerald-400">
            <ShieldCheck className="h-3 w-3" /> Biometric Active
          </span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
        {[
          { label: "Send", icon: Send },
          { label: "Receive", icon: ArrowDownLeft },
          { label: "Cards", icon: CreditCard },
          { label: "Yield", icon: TrendingUp },
        ].map((act) => (
          <div
            key={act.label}
            className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] py-2.5"
          >
            <act.icon className="h-3.5 w-3.5 text-gold" />
            <span className="text-white/85">{act.label}</span>
          </div>
        ))}
      </div>

      {/* Transactions */}
      <div>
        <div className="flex items-center justify-between text-[10.5px] font-semibold text-white/60">
          <span>Recent Activity</span>
          <span className="tabular-nums text-[9.5px]">Synced {fullTime}</span>
        </div>
        <div className="mt-2 space-y-2">
          {[
            { name: "Apple Cloud Services", time: "Today", amt: "-$19.99", pos: false },
            { name: "Stripe Client Payout", time: "Today", amt: "+$3,250.00", pos: true },
            { name: "Airbnb Atelier", time: "Yesterday", amt: "-$420.00", pos: false },
          ].map((tx) => (
            <div
              key={tx.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-lg ${
                    tx.pos ? "bg-emerald-500/15 text-emerald-300" : "bg-white/10 text-white/75"
                  }`}
                >
                  {tx.pos ? (
                    <ArrowDownLeft className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  )}
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-white">{tx.name}</div>
                  <div className="text-[9.5px] text-white/50">{tx.time}</div>
                </div>
              </div>
              <span
                className={`text-[11px] font-bold tabular-nums ${
                  tx.pos ? "text-emerald-400" : "text-white"
                }`}
              >
                {tx.amt}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. MOBILE FITNESS / iOS PRO / HEALTHCARE / LIFESTYLE DEMO
   ============================================================================ */
function MobileFitnessDemo({ config }: DemoProps) {
  const [workoutActive, setWorkoutActive] = useState(true);

  return (
    <div className="space-y-3.5 px-3.5 py-2 text-white">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">
            {config.brandName}
          </div>
          <div className="text-base font-bold text-white">Daily Readiness</div>
        </div>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/5">
          <Bell className="h-3.5 w-3.5 text-gold" />
        </span>
      </div>

      {/* Ring Summary Card */}
      <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-gradient-to-br from-sky-500/15 via-zinc-900 to-black p-3.5">
        <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-sky-400/80 bg-black/50">
          <span className="font-display text-lg font-bold tabular-nums text-white">92</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold text-white">Peak Performance Window</div>
          <p className="mt-0.5 text-[10.5px] text-white/65">
            540 kcal burned · 62 bpm resting · 98% recovery score
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: "Active", val: "540 kcal", icon: Flame, col: "text-orange-400" },
          { label: "Heart", val: "142 bpm", icon: Activity, col: "text-rose-400" },
          { label: "Focus", val: "48 min", icon: Clock, col: "text-emerald-400" },
        ].map((m) => (
          <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5">
            <m.icon className={`h-3.5 w-3.5 ${m.col}`} />
            <div className="mt-1.5 text-xs font-bold tabular-nums text-white">{m.val}</div>
            <div className="text-[9.5px] text-white/50">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Action Card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-white">Guided Mobility &amp; Strength</div>
            <div className="text-[10px] text-white/55">Coach Elena · 25 min session</div>
          </div>
          <button
            type="button"
            onClick={() => setWorkoutActive((w) => !w)}
            className="rounded-full bg-sky-400 px-3 py-1 text-[10.5px] font-bold text-black"
          >
            {workoutActive ? "Live ●" : "Resume"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   7. MOBILE MOBILITY / TAXI / GPS / LOGISTICS DEMO
   ============================================================================ */
function MobileMobilityDemo({ config }: DemoProps) {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="space-y-3 px-3.5 py-2 text-white">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-white">{config.brandName}</span>
        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[9.5px] font-semibold text-emerald-300">
          GPS Locked
        </span>
      </div>

      {/* Stylized Dark Map Canvas with Route SVG */}
      <div className="relative h-56 overflow-hidden rounded-2xl border border-white/15 bg-[#0b1016]">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <svg viewBox="0 0 280 180" className="relative z-10 h-full w-full">
          <path
            d="M 42 135 Q 110 110 140 78 T 232 40"
            fill="none"
            stroke="#d4af37"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <circle cx="42" cy="135" r="7" fill="#10b981" />
          <circle cx="232" cy="40" r="7" fill="#d4af37" />
        </svg>
        <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-lg bg-black/80 px-2.5 py-1 text-[10px] text-white backdrop-blur-md">
          <Navigation className="h-3 w-3 text-gold" />
          <span>ETA: 4 mins · 1.8 km</span>
        </div>
      </div>

      {/* Driver / Fleet Card */}
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-white">Mercedes-Benz EQE</div>
            <div className="text-[10px] text-white/60">Marcus K. · 4.98 ★ · Plate NVS-409</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold tabular-nums text-gold">$18.50</div>
            <div className="text-[9.5px] text-white/50">Executive</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setConfirmed((c) => !c)}
          className="mt-3 w-full rounded-xl bg-gold py-2 text-xs font-bold text-black transition hover:brightness-110"
        >
          {confirmed ? "Driver En Route ✓" : "Confirm Dispatch"}
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   8. MOBILE FOOD / RESTAURANT ORDERING DEMO
   ============================================================================ */
function MobileFoodDemo({ config }: DemoProps) {
  const [items, setItems] = useState(2);

  return (
    <div className="space-y-3.5 px-3.5 py-2 text-white">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-amber-400">
            {config.brandName}
          </div>
          <div className="text-sm font-bold text-white">Chef&apos;s Tasting Menu</div>
        </div>
        <Utensils className="h-4 w-4 text-gold" />
      </div>

      <div className="space-y-2.5">
        {[
          { name: "Truffle Wagyu Burger", prep: "15 min", price: "$24", tag: "Bestseller" },
          { name: "Saffron Glazed Salmon", prep: "20 min", price: "$32", tag: "Chef Pick" },
          { name: "Smoked Citrus Elixir", prep: "5 min", price: "$11", tag: "Fresh" },
        ].map((dish) => (
          <div
            key={dish.name}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-3"
          >
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-wider text-gold">
                {dish.tag} · {dish.prep}
              </span>
              <div className="text-xs font-semibold text-white">{dish.name}</div>
              <div className="mt-0.5 text-xs font-bold tabular-nums text-emerald-400">
                {dish.price}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setItems((i) => i + 1)}
              className="grid h-8 w-8 place-items-center rounded-lg bg-gold text-black"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl bg-gradient-to-r from-gold to-amber-500 px-4 py-2.5 text-xs font-bold text-black">
        <span>View Kitchen Order ({items} items)</span>
        <span>${items * 24}.00 →</span>
      </div>
    </div>
  );
}

/* ============================================================================
   9. MEDIA / MUSIC / PODCAST / STREAMING DEMO
   ============================================================================ */
function MobileMediaDemo({ config }: DemoProps) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className="space-y-3.5 px-4 py-2 text-white">
      <div className="flex items-center justify-between text-xs font-semibold text-white/75">
        <span>{config.brandName}</span>
        <span className="text-gold">Spatial Audio</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
        <img
          src={SERVICE_MEDIA.gamingArcadeBg}
          alt="Media artwork"
          referrerPolicy="no-referrer"
          className="h-44 w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <div className="font-display text-lg font-bold text-white">Midnight Horizons</div>
          <div className="text-xs text-white/60">Nova Philharmonic · Ep. 42</div>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="grid h-11 w-11 place-items-center rounded-full bg-gold text-black shadow-lg"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 pl-0.5" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-gold to-amber-300" />
        </div>
        <div className="mt-1 flex justify-between text-[10px] tabular-nums text-white/50">
          <span>24:18</span>
          <span>36:40</span>
        </div>
      </div>

      <div className="space-y-1.5">
        {["01 · Design Architecture at Scale", "02 · Acoustic Precision Master"].map((t) => (
          <div
            key={t}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px]"
          >
            <span>{t}</span>
            <ChevronRight className="h-3.5 w-3.5 text-gold" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   10. EDUCATION / LMS TABLET DEMO
   ============================================================================ */
function MobileEducationDemo({ config }: DemoProps) {
  const [selectedAns, setSelectedAns] = useState(1);

  return (
    <div className="space-y-4 p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-lime-400" />
          <span className="font-display text-base font-bold">{config.brandName}</span>
        </div>
        <span className="rounded-full bg-lime-500/15 px-3 py-1 text-[10.5px] font-semibold text-lime-300">
          Module 4 · 78% Complete
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-7">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-gold">
            Interactive Checkpoint
          </div>
          <h4 className="mt-1 text-sm font-bold text-white">
            Which architectural pattern minimizes mobile cold-start latency?
          </h4>
          <div className="mt-3 space-y-2">
            {[
              "Synchronous blocking bundle load",
              "Code-split lazy routes with edge prefetching",
              "Uncompressed inline assets on boot",
            ].map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedAns(idx)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-[11px] transition ${
                  selectedAns === idx
                    ? "border-emerald-400 bg-emerald-500/15 text-emerald-200"
                    : "border-white/10 bg-black/40 text-white/75"
                }`}
              >
                <span>{opt}</span>
                {selectedAns === idx && <Check className="h-3.5 w-3.5 text-emerald-400" />}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-5">
          <div>
            <div className="text-xs font-semibold text-white">Cohort Leaderboard</div>
            <div className="mt-2.5 space-y-2 text-[11px]">
              {[
                { name: "Amara O.", pts: "2,480 XP" },
                { name: "Liam K.", pts: "2,310 XP" },
                { name: "Sofia R.", pts: "2,190 XP" },
              ].map((u) => (
                <div key={u.name} className="flex justify-between text-white/80">
                  <span>{u.name}</span>
                  <span className="font-semibold text-gold">{u.pts}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[10.5px] text-lime-300">
            <Award className="h-3.5 w-3.5" /> Verified Certificate Track
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   11. AI APPLICATIONS / VISION SCANNER DEMO
   ============================================================================ */
function AiVisionChatDemo({ config, serviceTitle }: DemoProps) {
  const [activePrompt, setActivePrompt] = useState(0);
  const { fullTime } = useLiveClock();

  const prompts = [
    {
      q: "Scan receipt & extract tax line items",
      a: "Detected 4 line items ($412.80 total · $31.40 VAT). Synced to Q4 Ledger with 99.4% OCR confidence.",
    },
    {
      q: "Summarize engineering risk report",
      a: "Zero critical CVEs found. Recommended upgrading webhook retry backoff from 2s to exponential jitter.",
    },
  ];

  return (
    <div className="space-y-3 px-3.5 py-2 text-white">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-violet-300">
            {serviceTitle}
          </div>
          <div className="text-sm font-bold text-white">{config.brandName}</div>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[9.5px] font-semibold text-violet-200">
          <Layers className="h-3 w-3" /> Neural Live
        </span>
      </div>

      {/* Vision Scanner Box */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-400/35 bg-black">
        <img
          src={SERVICE_MEDIA.aiNeuralBg}
          alt="AI Vision Scanner"
          referrerPolicy="no-referrer"
          className="h-36 w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
        <div className="absolute inset-3 rounded-xl border border-dashed border-gold/60" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px]">
          <span className="flex items-center gap-1 font-semibold text-gold">
            <Scan className="h-3 w-3" /> Object &amp; OCR Lock
          </span>
          <span className="rounded bg-emerald-500/25 px-1.5 py-0.5 font-mono text-emerald-300">
            99.4% CONF
          </span>
        </div>
      </div>

      {/* Interactive Prompt Switcher */}
      <div className="flex flex-wrap gap-1.5">
        {prompts.map((p, idx) => (
          <button
            key={p.q}
            type="button"
            onClick={() => setActivePrompt(idx)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition ${
              activePrompt === idx
                ? "bg-violet-500 text-white"
                : "border border-white/15 bg-white/5 text-white/70"
            }`}
          >
            {p.q}
          </button>
        ))}
      </div>

      {/* AI Conversation Output */}
      <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-center justify-between text-[9.5px] text-white/45">
          <span className="flex items-center gap-1 text-violet-300">
            <MessageSquare className="h-3 w-3" /> Nova AI Response
          </span>
          <span className="tabular-nums">{fullTime}</span>
        </div>
        <p className="text-[11.5px] leading-relaxed text-zinc-100">{prompts[activePrompt].a}</p>
      </div>
    </div>
  );
}

/* ============================================================================
   12. INTERACTIVE GAME STUDIO DEMO
   ============================================================================ */
function GameStudioDemo({ config }: DemoProps) {
  const [score, setScore] = useState(14820);
  const [combo, setCombo] = useState(4);
  const [activeTile, setActiveTile] = useState(4);

  const tiles = ["⚡", "💎", "🔥", "🛡️", "👑", "🌟", "💎", "⚡", "🔥"];

  const handleTileTap = (idx: number) => {
    setScore((s) => s + (idx === activeTile ? 250 : 100));
    setCombo((c) => (idx === activeTile ? c + 1 : 1));
    setActiveTile((idx + 3) % tiles.length);
  };

  return (
    <div className="relative min-h-[390px] overflow-hidden bg-[#08060d] p-4 text-white sm:p-5">
      <img
        src={SERVICE_MEDIA.gamingArcadeBg}
        alt="Game environment"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-[#08060d]" />

      <div className="relative z-10 space-y-4">
        {/* Game HUD */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-purple-400/30 bg-black/75 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4 text-purple-300" />
            <span className="font-display text-sm font-bold tracking-wide">{config.brandName}</span>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <span className="font-bold text-gold">SCORE: {score.toLocaleString()}</span>
            <span className="rounded-full bg-purple-500/25 px-2.5 py-0.5 text-[10px] font-bold text-purple-200">
              {combo}x COMBO
            </span>
          </div>
        </div>

        {/* Interactive Playable Grid */}
        <div className="mx-auto max-w-[300px] rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-white/65">
            <span>Stage 14 · Obsidian Citadel</span>
            <span className="text-gold">Tap Highlighted</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {tiles.map((sym, idx) => {
              const isTarget = idx === activeTile;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTileTap(idx)}
                  className={`grid h-16 place-items-center rounded-xl border text-xl transition-all active:scale-95 ${
                    isTarget
                      ? "border-gold bg-gradient-to-br from-gold/35 to-purple-600/35 shadow-[0_0_24px_rgba(212,175,55,0.45)]"
                      : "border-white/10 bg-white/[0.04] hover:border-white/30"
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   13. LUXURY LOGO & BRAND IDENTITY STUDIO DEMO
   ============================================================================ */
function BrandIdentityDemo({ config, serviceTitle }: DemoProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const palette = [
    { name: "Obsidian Ink", hex: "#09090B" },
    { name: "24K Atelier Gold", hex: "#D4AF37" },
    { name: "Warm Ivory", hex: "#F5EFE6" },
    { name: "Smoked Bronze", hex: "#6B5628" },
  ];

  const handleSelectSwatch = (hex: string) => {
    setCopiedHex(hex);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
  };

  return (
    <div className="bg-[#090807] p-4 text-white sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-widest text-gold">
            {serviceTitle} Guidelines
          </div>
          <h4 className="font-display text-xl font-bold text-white">{config.brandName}</h4>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[10px] font-semibold text-gold">
          <Palette className="h-3 w-3" /> Vector System v2.4
        </span>
      </div>

      {/* Top Row: Monogram Concept + Real Stationery Photo */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/30 bg-gradient-to-br from-[#16130b] to-black p-6 sm:col-span-5">
          {/* Crisp Bespoke Monogram SVG */}
          <svg viewBox="0 0 120 120" className="h-24 w-24">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
            <polygon points="60,18 98,86 22,86" fill="none" stroke="#F5EFE6" strokeWidth="2.2" />
            <circle cx="60" cy="62" r="10" fill="#D4AF37" />
          </svg>
          <div className="mt-3 font-display text-lg font-bold tracking-[0.22em] text-gold">
            AURUM
          </div>
          <div className="text-[9.5px] uppercase tracking-[0.35em] text-white/55">
            Primary Crest Lockup
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 sm:col-span-7">
          <img
            src={SERVICE_MEDIA.brandingGoldBg}
            alt="Luxury stationery and packaging presentation"
            referrerPolicy="no-referrer"
            className="h-48 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10.5px]">
            <span className="font-semibold text-white">Gold Foil Stationery &amp; Packaging</span>
            <span className="rounded bg-black/70 px-2 py-0.5 text-gold">300 DPI Print + SVG</span>
          </div>
        </div>
      </div>

      {/* Palette + Typography */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:col-span-7">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-white/60">
            <span>Color Tokens (Tap to Copy)</span>
            {copiedHex && <span className="text-emerald-400">Copied {copiedHex}</span>}
          </div>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {palette.map((c) => (
              <button
                key={c.hex}
                type="button"
                onClick={() => handleSelectSwatch(c.hex)}
                className="rounded-lg border border-white/10 bg-black/50 p-1.5 text-left transition hover:border-gold/50"
              >
                <div className="h-8 w-full rounded" style={{ backgroundColor: c.hex }} />
                <div className="mt-1 truncate text-[9.5px] font-semibold text-white">{c.name}</div>
                <div className="font-mono text-[8.5px] text-white/55">{c.hex}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:col-span-5">
          <div className="text-[10px] font-semibold uppercase tracking-widest text-white/60">
            Typography Scale
          </div>
          <div className="mt-2 font-display text-2xl font-semibold text-white">Cormorant Aa</div>
          <div className="mt-0.5 text-xs text-white/70">Inter UI · 14px / 1.6 Editorial</div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   14. CYBERSECURITY / CLOUD / DEVOPS CONSOLE DEMO
   ============================================================================ */
function SecurityCloudDemo({ config, serviceTitle }: DemoProps) {
  const [tab, setTab] = useState<"shield" | "nodes" | "deploy">("shield");
  const { fullTime } = useLiveClock();

  return (
    <div className="bg-[#07090e] p-4 text-white sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-cyan-400" />
          <span className="font-display text-base font-bold text-white">{config.brandName}</span>
        </div>
        <div className="flex gap-1 rounded-lg border border-white/10 bg-black/60 p-1 text-[10.5px]">
          {(
            [
              { id: "shield", label: "Threat Shield" },
              { id: "nodes", label: "Cloud Nodes" },
              { id: "deploy", label: "CI/CD" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded px-2.5 py-1 font-semibold transition ${
                tab === t.id ? "bg-cyan-400 text-black" : "text-white/65 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top Hero Strip */}
      <div className="relative mt-4 overflow-hidden rounded-2xl border border-cyan-500/25">
        <img
          src={SERVICE_MEDIA.cyberCloudBg}
          alt={serviceTitle}
          referrerPolicy="no-referrer"
          className="h-28 w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090e] via-[#07090e]/85 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-5">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Zero-Trust Policy Enforced
            </div>
            <div className="mt-1 font-display text-lg font-bold text-white">
              AES-256-GCM &amp; TLS 1.3 Active
            </div>
          </div>
          <div className="hidden text-right sm:block">
            <div className="text-xl font-bold tabular-nums text-cyan-300">99.99%</div>
            <div className="text-[10px] text-white/60">Global SLA</div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tab === "shield" &&
          [
            { k: "Blocked Threats (24h)", v: "14,280", s: "WAF + Rate Limit" },
            { k: "RLS Policies Verified", v: "100%", s: "Zero Open Tables" },
            { k: "Last Security Audit", v: fullTime, s: "Automated Scan" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[10px] text-white/55">{c.k}</div>
              <div className="mt-1 text-base font-bold tabular-nums text-white">{c.v}</div>
              <div className="mt-0.5 text-[10px] text-emerald-400">{c.s}</div>
            </div>
          ))}

        {tab === "nodes" &&
          [
            { k: "us-east-1 (Primary)", v: "14 ms", s: "12 Pods Healthy" },
            { k: "eu-west-2 (London)", v: "19 ms", s: "8 Pods Healthy" },
            { k: "af-south-1 (Edge)", v: "23 ms", s: "6 Pods Healthy" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-1 text-[10px] text-white/65">
                <Globe className="h-3 w-3 text-cyan-400" /> {c.k}
              </div>
              <div className="mt-1 text-base font-bold tabular-nums text-white">{c.v}</div>
              <div className="mt-0.5 text-[10px] text-emerald-400">{c.s}</div>
            </div>
          ))}

        {tab === "deploy" &&
          [
            { k: "Build #412 · main", v: "Passed", s: "Typecheck + Lint + E2E" },
            { k: "Edge Rollout", v: "42 sec", s: "Zero-Downtime Blue/Green" },
            { k: "Bundle Budget", v: "98 / 100", s: "Lighthouse Score" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center gap-1 text-[10px] text-white/65">
                <Terminal className="h-3 w-3 text-gold" /> {c.k}
              </div>
              <div className="mt-1 text-base font-bold text-white">{c.v}</div>
              <div className="mt-0.5 text-[10px] text-emerald-400">{c.s}</div>
            </div>
          ))}
      </div>

      {/* Live Audit Stream */}
      <div className="mt-3 rounded-xl border border-white/10 bg-black/70 p-3 font-mono text-[10px] text-zinc-300">
        <div className="flex items-center justify-between text-emerald-400">
          <span>[OK {fullTime}] Verified SSL certificate chain &amp; HSTS headers</span>
          <Lock className="h-3 w-3" />
        </div>
        <div className="mt-1 text-zinc-400">
          [SYNC] Distributed edge cache invalidated across 34 POPs in 180ms
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   PUBLIC DISPATCHER
   ============================================================================ */
export function PreviewDemoContent({
  serviceTitle,
  config,
}: {
  serviceTitle: string;
  config: ServicePreviewConfig;
}) {
  switch (config.demo) {
    case "website_gym":
      return <WebsiteGymDemo serviceTitle={serviceTitle} config={config} />;
    case "website_realestate":
      return <WebsiteRealEstateDemo serviceTitle={serviceTitle} config={config} />;
    case "webapp_dashboard":
      return <WebAppDashboardDemo serviceTitle={serviceTitle} config={config} />;
    case "ecommerce":
      return <EcommerceDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_fintech":
      return <MobileFintechDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_fitness":
      return <MobileFitnessDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_mobility":
      return <MobileMobilityDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_food":
      return <MobileFoodDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_media":
      return <MobileMediaDemo serviceTitle={serviceTitle} config={config} />;
    case "mobile_education":
      return <MobileEducationDemo serviceTitle={serviceTitle} config={config} />;
    case "ai_vision":
      return <AiVisionChatDemo serviceTitle={serviceTitle} config={config} />;
    case "game_studio":
      return <GameStudioDemo serviceTitle={serviceTitle} config={config} />;
    case "brand_identity":
      return <BrandIdentityDemo serviceTitle={serviceTitle} config={config} />;
    case "security_cloud":
      return <SecurityCloudDemo serviceTitle={serviceTitle} config={config} />;
    default:
      return <WebAppDashboardDemo serviceTitle={serviceTitle} config={config} />;
  }
}
