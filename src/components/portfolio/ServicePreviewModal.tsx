import { AnimatePresence, motion } from "motion/react";
import { useEffect, type ComponentType } from "react";
import { ArrowUpRight, MessageCircle, Monitor, Smartphone, Tablet, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  AndroidPhoneFrame,
  BrowserFrame,
  IPhoneProFrame,
  TabletFrame,
  type DeviceFrameKind,
} from "./service-previews/DeviceFrames";
import { getServicePreviewConfig } from "./service-previews/preview-catalog";
import { PreviewDemoContent } from "./service-previews/PreviewDemos";

export interface PreviewService {
  title: string;
  desc: string;
  accent: string;
  emoji: string;
  icon: ComponentType<{ className?: string }>;
}

const DEVICE_BADGE: Record<
  DeviceFrameKind,
  { label: string; Icon: ComponentType<{ className?: string }> }
> = {
  ios: { label: "iPhone 16 Pro · iOS", Icon: Smartphone },
  android: { label: "Android Flagship", Icon: Smartphone },
  browser: { label: "Desktop Browser", Icon: Monitor },
  tablet: { label: "Studio Tablet", Icon: Tablet },
};

export function ServicePreviewModal({
  service,
  onClose,
}: {
  service: PreviewService | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [service, onClose]);

  const config = service ? getServicePreviewConfig(service.title) : null;
  const deviceMeta = config ? DEVICE_BADGE[config.device] : null;
  const ServiceIcon = service?.icon;

  return (
    <AnimatePresence>
      {service && config && deviceMeta && ServiceIcon && (
        <motion.div
          key={service.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-lg sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${service.title} interactive preview`}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-gold/30 bg-[#0b0b0f]/95 shadow-[0_30px_110px_rgba(0,0,0,0.9)]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-black/50 px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-start gap-3.5">
                <div className="mt-0.5 hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold/10 text-gold sm:inline-flex">
                  <ServiceIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/35 bg-gold/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold">
                      {config.categoryPill}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-white/75">
                      <deviceMeta.Icon className="h-3 w-3 text-gold" />
                      {deviceMeta.label}
                    </span>
                  </div>
                  <h3 className="mt-1.5 flex items-center gap-2 font-display text-xl font-bold text-white sm:text-2xl">
                    <span aria-hidden="true">{service.emoji}</span>
                    <span className="truncate">{service.title}</span>
                  </h3>
                  <p className="mt-0.5 text-xs text-zinc-300/80 sm:text-sm">{service.desc}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-gold/50 hover:bg-gold hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Device Showcase Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-y-auto overflow-x-hidden bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12)_0%,transparent_65%)] p-4 sm:p-7">
              {config.device === "ios" && (
                <IPhoneProFrame accentHex={config.accentHex}>
                  <PreviewDemoContent serviceTitle={service.title} config={config} />
                </IPhoneProFrame>
              )}

              {config.device === "android" && (
                <AndroidPhoneFrame accentHex={config.accentHex}>
                  <PreviewDemoContent serviceTitle={service.title} config={config} />
                </AndroidPhoneFrame>
              )}

              {config.device === "browser" && (
                <BrowserFrame
                  domain={config.domain}
                  tabTitle={config.brandName}
                  accentHex={config.accentHex}
                >
                  <PreviewDemoContent serviceTitle={service.title} config={config} />
                </BrowserFrame>
              )}

              {config.device === "tablet" && (
                <TabletFrame title={config.brandName} accentHex={config.accentHex}>
                  <PreviewDemoContent serviceTitle={service.title} config={config} />
                </TabletFrame>
              )}
            </div>

            {/* Modal Footer CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/70 px-5 py-3.5 sm:px-7">
              <div className="text-xs text-zinc-400">
                <span className="font-semibold text-gold">{config.brandName}</span>
                <span className="hidden sm:inline"> — {config.tagline}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/2349045403005?text=${encodeURIComponent(
                    `Hello Nova Studio, I'd like to discuss a ${service.title} project.`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>

                <Link
                  to="/"
                  hash="contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-black transition hover:brightness-110"
                >
                  Discuss This Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
