import { useEffect, useState, type ReactNode } from "react";
import { Lock, RotateCw, ShieldCheck, Wifi } from "lucide-react";

export type DeviceFrameKind = "android" | "ios" | "browser" | "tablet";

export function useLiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => {
      setNow(new Date());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) {
    return {
      shortTime: "12:00",
      fullTime: "12:00 PM",
      dateLabel: "Live Session",
    };
  }

  return {
    shortTime: now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: false,
    }),
    fullTime: now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    }),
    dateLabel: now.toLocaleDateString([], {
      weekday: "short",
      month: "short",
      day: "numeric",
    }),
  };
}

function SignalBars({ light = true }: { light?: boolean }) {
  const barColor = light ? "bg-white" : "bg-zinc-900";
  return (
    <span className="inline-flex items-end gap-[1.5px]" aria-hidden="true">
      <span className={`h-1 w-[2px] rounded-full ${barColor}`} />
      <span className={`h-1.5 w-[2px] rounded-full ${barColor}`} />
      <span className={`h-2 w-[2px] rounded-full ${barColor}`} />
      <span className={`h-2.5 w-[2px] rounded-full ${barColor}`} />
    </span>
  );
}

function BatteryPill({ level, light = true }: { level: string; light?: boolean }) {
  const borderCol = light ? "border-white/50" : "border-zinc-900/50";
  const fillCol = light ? "bg-emerald-400" : "bg-emerald-600";
  const textCol = light ? "text-white/90" : "text-zinc-900";
  return (
    <span className="inline-flex items-center gap-1">
      <span className={`text-[9px] font-semibold tabular-nums ${textCol}`}>{level}</span>
      <span
        className={`relative flex h-[10px] w-[18px] items-center rounded-[3px] border p-[1.5px] ${borderCol}`}
      >
        <span className={`h-full w-[85%] rounded-[1.5px] ${fillCol}`} />
      </span>
    </span>
  );
}

export function IPhoneProFrame({
  children,
  accentHex = "#d4af37",
}: {
  children: ReactNode;
  accentHex?: string;
}) {
  const { fullTime } = useLiveClock();

  return (
    <div className="relative flex shrink-0 items-center justify-center">
      {/* Side hardware buttons */}
      <div className="absolute -left-[3px] top-24 h-7 w-[3px] rounded-l-sm bg-zinc-500/80" />
      <div className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l-sm bg-zinc-500/80" />
      <div className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l-sm bg-zinc-500/80" />
      <div className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r-sm bg-zinc-500/80" />

      {/* Brushed Titanium Outer Frame */}
      <div
        className="relative overflow-hidden rounded-[3rem] border-[3px] border-zinc-400/45 bg-gradient-to-b from-zinc-700 via-zinc-900 to-zinc-800 p-[7px]"
        style={{
          width: "min(352px, 90vw)",
          height: "min(685px, 74vh)",
          boxShadow: `0 32px 95px -20px ${accentHex}4d, 0 0 0 1px rgba(255,255,255,0.08)`,
        }}
      >
        {/* Inner OLED Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[2.55rem] bg-[#070709] ring-1 ring-black">
          {/* Dynamic Island */}
          <div className="pointer-events-none absolute left-1/2 top-2.5 z-30 flex h-[22px] w-[96px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-2.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
            <span className="h-3 w-3 rounded-full bg-zinc-900 ring-1 ring-sky-400/30 flex items-center justify-center">
              <span className="h-1 w-1 rounded-full bg-sky-300/60" />
            </span>
          </div>

          {/* iOS Status Bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-3 text-[10px] font-semibold tracking-tight text-white drop-shadow">
            <span className="tabular-nums">{fullTime.replace(/\s?(AM|PM)/i, "")}</span>
            <span className="flex items-center gap-1.5">
              <SignalBars />
              <Wifi className="h-3 w-3" />
              <BatteryPill level="94%" />
            </span>
          </div>

          {/* App Viewport */}
          <div className="h-full w-full overflow-y-auto overflow-x-hidden pt-10 pb-5">
            {children}
          </div>

          {/* iOS Home Indicator */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1.5 z-30 flex justify-center">
            <span className="h-[4px] w-28 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AndroidPhoneFrame({
  children,
  accentHex = "#10b981",
}: {
  children: ReactNode;
  accentHex?: string;
}) {
  const { shortTime } = useLiveClock();

  return (
    <div className="relative flex shrink-0 items-center justify-center">
      {/* Side power + volume rocker */}
      <div className="absolute -right-[3px] top-28 h-14 w-[3px] rounded-r-sm bg-zinc-600" />
      <div className="absolute -right-[3px] top-46 h-9 w-[3px] rounded-r-sm bg-zinc-600" />

      {/* Flagship Android Obsidian Frame */}
      <div
        className="relative overflow-hidden rounded-[2.2rem] border-[2.5px] border-zinc-600/60 bg-gradient-to-b from-zinc-800 via-zinc-950 to-zinc-900 p-[6px]"
        style={{
          width: "min(352px, 90vw)",
          height: "min(685px, 74vh)",
          boxShadow: `0 32px 95px -20px ${accentHex}4d, 0 0 0 1px rgba(255,255,255,0.06)`,
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.85rem] bg-[#080a0c]">
          {/* Centered Punch-hole Camera */}
          <div className="pointer-events-none absolute left-1/2 top-2.5 z-30 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full bg-black ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400/50" />
          </div>

          {/* Android Status Bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-black/75 to-transparent px-4 pt-2 pb-2 text-[10px] font-medium text-white/95">
            <div className="flex items-center gap-1.5">
              <span className="tabular-nums font-semibold">{shortTime}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[8px] font-bold tracking-wider text-white/80">5G</span>
              <SignalBars />
              <Wifi className="h-3 w-3" />
              <BatteryPill level="88%" />
            </div>
          </div>

          {/* App Viewport */}
          <div className="h-full w-full overflow-y-auto overflow-x-hidden pt-8 pb-4">
            {children}
          </div>

          {/* Android Gesture Navigation Pill */}
          <div className="pointer-events-none absolute inset-x-0 bottom-1.5 z-30 flex justify-center">
            <span className="h-[3.5px] w-24 rounded-full bg-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BrowserFrame({
  children,
  domain,
  tabTitle,
  accentHex = "#d4af37",
}: {
  children: ReactNode;
  domain: string;
  tabTitle: string;
  accentHex?: string;
}) {
  return (
    <div
      className="w-full max-w-[820px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d10]"
      style={{
        boxShadow: `0 32px 100px -22px ${accentHex}45, 0 0 0 1px rgba(255,255,255,0.06)`,
      }}
    >
      {/* Top Browser Tab Strip */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#14161b] px-3 pt-2.5 pb-1.5">
        <div className="flex items-center gap-1.5 pr-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>

        {/* Active Tab */}
        <div className="flex max-w-[200px] items-center gap-2 rounded-t-lg border border-b-0 border-white/10 bg-[#1c1f26] px-3 py-1.5 text-[11px] font-medium text-white">
          <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
          <span className="truncate">{tabTitle}</span>
        </div>

        {/* Secondary Inactive Tab */}
        <div className="hidden items-center gap-1.5 rounded-t-lg px-3 py-1.5 text-[11px] text-white/45 sm:flex">
          <span>Analytics · Live</span>
        </div>
      </div>

      {/* Address Bar */}
      <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#1c1f26] px-3 py-2">
        <div className="hidden items-center gap-1.5 text-white/40 sm:flex">
          <span className="text-xs">←</span>
          <span className="text-xs">→</span>
          <RotateCw className="h-3 w-3" />
        </div>

        <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#0d0e12] px-3 py-1 text-[11px] text-white/85">
          <Lock className="h-3 w-3 shrink-0 text-emerald-400" />
          <span className="truncate font-mono text-[10.5px] tracking-tight">{domain}</span>
        </div>

        <div className="hidden items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-emerald-300 sm:flex">
          <ShieldCheck className="h-3 w-3" />
          <span>SSL</span>
        </div>
      </div>

      {/* Responsive Browser Viewport */}
      <div className="max-h-[62vh] min-h-[380px] w-full overflow-y-auto overflow-x-hidden bg-[#07080b]">
        {children}
      </div>
    </div>
  );
}

export function TabletFrame({
  children,
  title,
  accentHex = "#a855f7",
}: {
  children: ReactNode;
  title: string;
  accentHex?: string;
}) {
  const { fullTime, dateLabel } = useLiveClock();

  return (
    <div
      className="w-full max-w-[740px] shrink-0 overflow-hidden rounded-[2rem] border-[8px] border-zinc-800 bg-[#09090c] ring-1 ring-white/15"
      style={{
        boxShadow: `0 32px 100px -22px ${accentHex}45`,
      }}
    >
      {/* Tablet Top Status Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/85 px-5 py-2 text-[10px] font-medium text-white/85">
        <div className="flex items-center gap-2">
          <span className="tabular-nums font-semibold">{fullTime}</span>
          <span className="text-white/40">·</span>
          <span className="hidden text-white/60 sm:inline">{dateLabel}</span>
          <span className="text-white/40 hidden sm:inline">·</span>
          <span className="truncate text-gold/90">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className="h-3 w-3" />
          <BatteryPill level="92%" />
        </div>
      </div>

      {/* Tablet Viewport */}
      <div className="max-h-[63vh] min-h-[390px] w-full overflow-y-auto overflow-x-hidden bg-[#08080b]">
        {children}
      </div>
    </div>
  );
}
