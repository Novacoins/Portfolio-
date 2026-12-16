import { motion } from "motion/react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionLabel } from "./About";
import { projects } from "./projects-data";
import { ImageLightbox } from "./ImageLightbox";
import { GooglePlayIcon, ProjectCardBadgeBar } from "./ProjectBadges";
import { ResilientImage } from "./ResilientImage";

const categories = ["All", "AI & Mobile Apps", "Games", "Educational Apps", "Mobile Apps"];

export function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: "",
  });

  const openLightbox = (images: string[], index: number, title: string) => {
    setLightboxState({
      isOpen: true,
      images,
      currentIndex: index,
      title,
    });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) => {
          if (filter === "Games") {
            return p.cat === "Games" || p.category === "Game" || p.category === "Games";
          }
          if (filter === "AI & Mobile Apps") {
            return p.cat === "AI & Mobile Apps" || p.category === "AI & Mobile Apps";
          }
          if (filter === "Educational Apps") {
            return p.cat === "Educational Apps" || p.category === "Educational Apps";
          }
          if (filter === "Mobile Apps") {
            return (
              p.cat === "Mobile Apps" || p.category === "Mobile Apps" || p.platform === "Android"
            );
          }
          return p.cat === filter;
        });

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading & Link */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionLabel>Selected Work & Applications</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[70px]">
              Flagship applications that <span className="text-gold-gradient italic">inspire</span>{" "}
              and perform.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
              Explore our production-ready mobile applications and intelligent digital platforms
              engineered with high-precision architecture, intuitive UX, and uncompromising visual
              polish.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-black"
          >
            Explore All Projects ({projects.length})
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* =========================================================================
            ALL NOVA STUDIO PROJECTS DIRECTORY & CATEGORY FILTERING
           ========================================================================= */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Complete Project Directory
              </h3>
              <p className="mt-1 text-sm text-foreground/75">
                Browse our full portfolio of launched apps, games, and educational platforms.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                    filter === c
                      ? "border-gold bg-gold text-black shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                      : "border-border bg-surface/60 text-muted-foreground hover:border-gold/40 hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => {
              const isGameZone = p.slug === "game-zone" && Boolean(p.download);
              const mediaIcon = (
                <div className="relative z-10 flex flex-1 items-center justify-center px-3.5 pb-3.5 pt-1 overflow-hidden">
                  <ResilientImage
                    src={p.icon || p.image}
                    alt={`${p.title} application icon`}
                    width={512}
                    height={512}
                    loading="lazy"
                    fallbackLabel="App icon"
                    containerClassName="relative h-full w-auto max-w-full aspect-square overflow-hidden rounded-[1.45rem] border border-gold/40 bg-black/50 shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_32px_rgba(255,215,0,0.2)] transition-all duration-500 group-hover:scale-[1.04] group-hover:border-gold/75 group-hover:shadow-[0_24px_55px_rgba(0,0,0,0.92),0_0_45px_rgba(255,215,0,0.34)]"
                    className="h-full w-full object-contain"
                  />
                </div>
              );

              return (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/60 transition-all duration-500 hover:border-gold/60 hover:shadow-[0_20px_50px_-15px_rgba(255,215,0,0.25)]"
                >
                  {isGameZone ? (
                    <div className="relative flex aspect-[5/4] flex-col overflow-hidden bg-[#0b0a08]">
                      {/* Luxury ambient gold backdrop gradient */}
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.22)_0%,rgba(90,65,12,0.12)_48%,rgba(10,9,7,0.95)_100%)] transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />

                      {/* Foreground Badges Bar — Guaranteed in front of media without overlapping icon */}
                      <ProjectCardBadgeBar project={p} />

                      {/* Main Application Icon clickable directly to Google Play */}
                      <a
                        href={p.download}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${p.title} on Google Play Store`}
                        className="relative z-10 flex flex-1 flex-col overflow-hidden"
                      >
                        {mediaIcon}
                      </a>
                    </div>
                  ) : (
                    <Link
                      to="/projects/$slug"
                      params={{ slug: p.slug }}
                      className="relative flex aspect-[5/4] flex-col overflow-hidden bg-[#0b0a08]"
                    >
                      {/* Luxury ambient gold backdrop gradient (avoids duplicate image request) */}
                      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.22)_0%,rgba(90,65,12,0.12)_48%,rgba(10,9,7,0.95)_100%)] transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />

                      {/* Foreground Badges Bar — Guaranteed in front of media without overlapping icon */}
                      <ProjectCardBadgeBar project={p} />

                      {/* Main Application Icon filling remaining media container cleanly */}
                      {mediaIcon}
                    </Link>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    {/* Category and platform info */}
                    <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
                      <span className="font-medium text-gold/90">{p.cat}</span>
                      <span className="text-foreground/60">
                        {p.platform.toUpperCase()} {p.version ? `· V${p.version}` : ""}
                      </span>
                    </div>

                    {/* Title */}
                    {isGameZone ? (
                      <a
                        href={p.download}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 flex items-start justify-between gap-3"
                      >
                        <h4 className="font-display text-2xl font-semibold text-white group-hover:text-gold transition-colors">
                          {p.title}
                        </h4>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : (
                      <div className="mt-2.5 flex items-start justify-between gap-3">
                        <h4 className="font-display text-2xl font-semibold text-white group-hover:text-gold transition-colors">
                          {p.title}
                        </h4>
                        <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    )}

                    {/* Short summary */}
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-foreground/75 line-clamp-3">
                      {p.short}
                    </p>

                    {/* Download count indicator (when available) */}
                    {(() => {
                      const dlStat = p.stats.find((s) =>
                        s.label.toLowerCase().includes("download"),
                      );
                      if (!dlStat) return null;
                      return (
                        <div className="mt-3.5 flex items-center justify-between rounded-xl border border-gold/20 bg-black/45 px-3 py-1.5 text-xs">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                            {dlStat.label}
                          </span>
                          <span className="font-semibold text-gold">{dlStat.value} Downloads</span>
                        </div>
                      );
                    })()}

                    {/* Tech stack badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-gold/20 bg-gold/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-foreground/85"
                        >
                          {t}
                        </span>
                      ))}
                      {p.technologies.length > 4 && (
                        <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-[10px] text-foreground/60">
                          +{p.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-6 flex items-center justify-between gap-2 pt-2 border-t border-border/60">
                      {isGameZone ? (
                        <a
                          href={p.download}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
                        >
                          <GooglePlayIcon className="h-3.5 w-3.5 shrink-0" />
                          View on Google Play
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          to="/projects/$slug"
                          params={{ slug: p.slug }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold hover:underline"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}

                      <div className="flex items-center gap-3">
                        {p.featureGraphic && (
                          <button
                            type="button"
                            onClick={() =>
                              openLightbox([p.featureGraphic!], 0, `${p.title} · Feature Graphic`)
                            }
                            className="text-xs font-medium text-gold/80 hover:text-gold transition-colors"
                          >
                            Feature Graphic
                          </button>
                        )}
                        {p.screenshots.length > 0 && (
                          <button
                            type="button"
                            onClick={() => openLightbox(p.screenshots, 0, p.title)}
                            className="text-xs font-medium text-foreground/70 hover:text-white transition-colors"
                          >
                            Gallery ({p.screenshots.length})
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Global Lightbox for Screenshots */}
      <ImageLightbox
        isOpen={lightboxState.isOpen}
        onClose={closeLightbox}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        onIndexChange={(idx) => setLightboxState((prev) => ({ ...prev, currentIndex: idx }))}
        title={lightboxState.title}
      />
    </section>
  );
}
