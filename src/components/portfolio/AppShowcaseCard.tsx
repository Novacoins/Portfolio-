import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Layers,
  Smartphone,
  ZoomIn,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import type { Project } from "./projects-data";
import { GooglePlayIcon, isPublishedOnGooglePlay } from "./ProjectBadges";

interface AppShowcaseCardProps {
  project: Project;
  onOpenLightbox: (images: string[], index: number, title: string) => void;
  reverseLayout?: boolean;
}

export function AppShowcaseCard({
  project: p,
  onOpenLightbox,
  reverseLayout = false,
}: AppShowcaseCardProps) {
  const [activeShot, setActiveShot] = useState(0);
  const isLive = p.status === "Live";
  const isComingSoon = p.status === "Coming Soon";

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="group relative overflow-hidden rounded-[2.25rem] border border-gold/40 bg-gradient-to-br from-[#0c0b09] via-[#14120c] to-[#0a0a0a] p-6 shadow-[0_30px_120px_-30px_rgba(255,215,0,0.25)] transition-all duration-500 hover:border-gold/60 hover:shadow-[0_40px_140px_-20px_rgba(255,215,0,0.35)] sm:p-8 lg:p-12"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-amber-500/10 blur-[120px]" />

      <div
        className={`relative grid grid-cols-1 items-center gap-8 lg:gap-12 ${
          reverseLayout ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1.15fr_1fr]"
        }`}
      >
        {/* Left Column: Metadata & Core Details */}
        <div className="flex flex-col">
          {/* Top Status & Category Badges */}
          <div className="flex flex-wrap items-center gap-2.5">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_4px_18px_rgba(16,185,129,0.45)] backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-100" />
                </span>
                {isPublishedOnGooglePlay(p) && <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />}
                {isPublishedOnGooglePlay(p) ? "LIVE ON GOOGLE PLAY" : "LIVE"}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)] backdrop-blur">
                <Clock className="h-3 w-3 text-amber-300" />
                COMING SOON
              </span>
            )}

            <span className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold">
              <Layers className="h-3 w-3" />
              {p.cat}
            </span>

            <span className="rounded-full border border-border/80 bg-surface/80 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/75">
              Android {p.version ? `· v${p.version}` : ""}
            </span>
          </div>

          {/* Icon + Application Title */}
          <div className="mt-6 flex items-center gap-4 sm:gap-5">
            {p.icon && (
              <img
                src={p.icon}
                alt={`${p.title} icon`}
                referrerPolicy="no-referrer"
                loading="lazy"
                width={88}
                height={88}
                className="h-16 w-16 aspect-square shrink-0 rounded-2xl border border-gold/40 bg-surface object-cover shadow-[0_8px_30px_rgba(255,215,0,0.3)] transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
              />
            )}
            <div>
              <h3 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                {p.title.includes("AI") ? (
                  <>
                    {p.title.replace(" AI", "")}{" "}
                    <span className="text-gold-gradient italic">AI</span>
                  </>
                ) : p.title.includes("Zone") ? (
                  <>
                    Game <span className="text-gold-gradient italic">Zone</span>
                  </>
                ) : (
                  p.title
                )}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-widest text-gold/80 sm:text-sm">
                Official Nova Studio Mobile Application
              </p>
            </div>
          </div>

          {/* Under Review Notice for Game Zone */}
          {p.reviewNotice && (
            <div className="mt-5 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    Google Play Store Status
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-amber-100/90 font-medium">
                    {p.reviewNotice}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Description */}
          <p className="mt-5 text-base leading-relaxed text-foreground/90 sm:text-lg">{p.short}</p>

          <p className="mt-3 text-sm leading-relaxed text-foreground/75 sm:text-base">
            {p.overview}
          </p>

          {/* Feature highlights grid */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold/90">
              Key Capabilities & Highlights
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {p.features.slice(0, 6).map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 rounded-xl border border-gold/20 bg-surface/60 px-3 py-2 text-xs font-medium text-foreground/90 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-gold" />
                  <span className="truncate">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack Tags */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {p.technologies.map((t) => (
              <span
                key={t}
                className="rounded-full border border-gold/20 bg-gold/5 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-foreground/80"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {/* Primary Action Button */}
            {isLive && p.download ? (
              <a
                href={p.download}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gradient-to-r from-gold via-amber-400 to-gold px-6 py-3 text-sm font-bold text-black shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.6)]"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a2.023 2.023 0 0 1-.61-1.464V3.278c0-.583.228-1.11.609-1.464zm11.236 11.238l2.25 2.25-11.458 6.55 9.208-8.8zm2.25-2.25l-2.25 2.25-9.208-8.8 11.458 6.55zm.842.842l2.848 1.628c.84.48.84 1.264 0 1.744l-2.848 1.628-2.072-2.072 2.072-2.928z" />
                </svg>
                View on Google Play
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : isComingSoon ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-400/15 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.25)] select-none">
                <Clock className="h-4 w-4" />
                COMING SOON
              </div>
            ) : null}

            {/* Explore Project Details Button */}
            <Link
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface/80 px-5 py-3 text-sm font-semibold text-gold backdrop-blur transition-all duration-300 hover:border-gold hover:bg-gold hover:text-black"
            >
              Explore Project Details
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            {/* View Full Gallery in Lightbox Button */}
            <button
              type="button"
              onClick={() => onOpenLightbox(p.screenshots, 0, p.title)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-3 text-sm font-medium text-foreground/80 transition-colors hover:border-gold/40 hover:text-white"
            >
              <ZoomIn className="h-4 w-4 text-gold" />
              Screenshots ({p.screenshots.length})
            </button>
          </div>
        </div>

        {/* Right Column: Visual Media Presentation */}
        <div className="flex flex-col gap-4">
          {/* Feature Graphic Showcase */}
          {p.featureGraphic && (
            <div
              className="group/fg relative overflow-hidden rounded-2xl border border-gold/40 bg-black shadow-[0_15px_50px_rgba(0,0,0,0.8)] cursor-pointer"
              onClick={() => onOpenLightbox(p.screenshots, 0, p.title)}
              title="Click to view screenshots in full size"
            >
              <img
                src={p.featureGraphic}
                alt={`${p.title} Feature Graphic`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[1024/500] w-full object-cover transition-transform duration-700 group-hover/fg:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                <span className="rounded-full bg-black/75 px-3 py-1 font-medium text-gold backdrop-blur-sm border border-gold/30">
                  Google Play Feature Graphic
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-foreground/90 backdrop-blur-sm">
                  <ZoomIn className="h-3 w-3 text-gold" /> Preview
                </span>
              </div>
            </div>
          )}

          {/* Interactive Screenshot Thumbnails Strip */}
          <div className="rounded-2xl border border-gold/20 bg-surface/60 p-3 sm:p-4 backdrop-blur-md">
            <div className="flex items-center justify-between px-1 pb-2 text-xs">
              <span className="font-semibold uppercase tracking-wider text-gold/90 flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-gold" />
                App Screenshots ({p.screenshots.length})
              </span>
              <span className="text-[11px] text-foreground/70">Tap to view full resolution</span>
            </div>

            {/* Horizontal Thumbnails Carousel */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 pt-1 scrollbar-thin">
              {p.screenshots.map((src, idx) => (
                <button
                  key={src + idx}
                  type="button"
                  onClick={() => {
                    setActiveShot(idx);
                    onOpenLightbox(p.screenshots, idx, p.title);
                  }}
                  aria-label={`View ${p.title} screenshot ${idx + 1}`}
                  className="group/thumb relative h-28 w-16 sm:h-36 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-black transition-all duration-300 hover:border-gold hover:scale-105 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] focus:outline-none focus:ring-2 focus:ring-gold/50 cursor-pointer"
                >
                  <img
                    src={src}
                    alt={`${p.title} screenshot ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-110"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity group-hover/thumb:opacity-100" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover/thumb:opacity-100">
                    <ZoomIn className="h-4 w-4 text-gold drop-shadow" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
