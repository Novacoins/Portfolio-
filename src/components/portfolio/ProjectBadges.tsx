import { Clock, Layers } from "lucide-react";
import type { Project } from "./projects-data";

export function isPublishedOnGooglePlay(project: Project): boolean {
  return (
    project.platform.toLowerCase() === "android" &&
    project.status === "Live" &&
    Boolean(project.download && project.download.includes("play.google.com"))
  );
}

export function GooglePlayIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#32BBFF"
        d="M3.609 1.814L13.792 12 3.61 22.186a2.023 2.023 0 0 1-.61-1.464V3.278c0-.583.228-1.11.609-1.464z"
      />
      <path
        fill="#FFCE00"
        d="M17.092 8.7l-3.3 3.3 3.3 3.3 3.74-2.138c.955-.546.955-1.778 0-2.324L17.092 8.7z"
      />
      <path
        fill="#F14336"
        d="M17.092 15.3l-3.3-3.3L3.61 22.186c.42.342.99.45 1.564.122L17.092 15.3z"
      />
      <path
        fill="#00F076"
        d="M17.092 8.7L5.174 1.692C4.6 1.364 4.03 1.472 3.609 1.814L13.792 12l3.3-3.3z"
      />
    </svg>
  );
}

export function ProjectCardBadgeBar({ project }: { project: Project }) {
  const onGooglePlay = isPublishedOnGooglePlay(project);
  const isLive = project.status === "Live";
  const isComingSoon = project.status === "Coming Soon";
  const isGameZone = project.slug === "game-zone" && onGooglePlay && Boolean(project.download);

  const tagLabel =
    project.tag || (isComingSoon ? "Under Review" : isLive ? "Launched" : project.status);

  const leftBadgeContent = (
    <>
      {onGooglePlay ? (
        <GooglePlayIcon className="h-3 w-3 shrink-0" />
      ) : isComingSoon ? (
        <Clock className="h-3 w-3 shrink-0 text-amber-300" />
      ) : (
        <Layers className="h-3 w-3 shrink-0 text-gold" />
      )}
      <span className="truncate">{tagLabel}</span>
    </>
  );

  const leftBadgeClass = `inline-flex max-w-[58%] items-center gap-1.5 truncate rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md backdrop-blur-md ${
    onGooglePlay
      ? "border-gold/55 bg-black/90 text-gold"
      : isComingSoon
        ? "border-amber-400/60 bg-amber-950/90 text-amber-200"
        : "border-white/25 bg-black/90 text-zinc-200"
  }`;

  const liveBadgeContent = (
    <>
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-100" />
      </span>
      {onGooglePlay && <GooglePlayIcon className="h-2.5 w-2.5 shrink-0" />}
      <span>{isGameZone ? "LIVE ON GOOGLE PLAY" : "LIVE"}</span>
    </>
  );

  const liveBadgeClass =
    "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-[0_4px_18px_rgba(16,185,129,0.5)]";

  return (
    <div className="relative z-30 flex w-full items-center justify-between gap-2 px-3.5 pt-3.5 pb-1">
      {/* Left Tag Badge */}
      {isGameZone ? (
        <a
          href={project.download}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Game Zone on Google Play Store"
          className={`${leftBadgeClass} transition-transform hover:scale-105 hover:border-gold`}
        >
          {leftBadgeContent}
        </a>
      ) : (
        <span className={leftBadgeClass}>{leftBadgeContent}</span>
      )}

      {/* Right Status Badge — High Contrast Foreground */}
      {isLive ? (
        isGameZone ? (
          <a
            href={project.download}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Game Zone is live on Google Play Store"
            className={`${liveBadgeClass} transition-transform hover:scale-105 hover:bg-emerald-500`}
          >
            {liveBadgeContent}
          </a>
        ) : (
          <span className={liveBadgeClass}>{liveBadgeContent}</span>
        )
      ) : isComingSoon ? (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/75 bg-amber-950/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200 shadow-[0_4px_16px_rgba(245,158,11,0.3)]">
          <Clock className="h-3 w-3 text-amber-300" />
          <span>COMING SOON</span>
        </span>
      ) : (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sky-400/60 bg-sky-900/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sky-100 shadow-md">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          <span>{project.status.toUpperCase()}</span>
        </span>
      )}
    </div>
  );
}
