import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { PreviewService } from "./ServicePreviewModal";
import { getServiceVisual } from "./service-visuals";
import { ServiceVisualArtwork } from "./ServiceVisualArtwork";

interface ServiceCardProps {
  service: PreviewService;
  index: number;
  onSelect: (service: PreviewService) => void;
  headingAs?: "h2" | "h3";
  animateOnMount?: boolean;
}

export function ServiceCard({
  service,
  index,
  onSelect,
  headingAs = "h3",
  animateOnMount = false,
}: ServiceCardProps) {
  const visual = getServiceVisual(service.title);
  const Icon = service.icon;
  const Heading = headingAs;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(service)}
      initial={{ opacity: 0, y: 14 }}
      {...(animateOnMount
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" } })}
      transition={{ duration: 0.35, delay: Math.min((index % 8) * 0.03, 0.25) }}
      whileHover={{ y: -5 }}
      className={`group relative flex min-h-[242px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0e] p-6 text-left shadow-lg transition-all duration-300 ${visual.borderHover} hover:shadow-[0_22px_55px_-18px_rgba(212,175,55,0.38)]`}
    >
      {/* Unique service-matched photography + bespoke pattern + focal SVG subject */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!imgFailed && (
          <img
            src={visual.bgImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover opacity-35 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-50 ${visual.bgClassName}`}
          />
        )}
        {/* Multi-stop dark scrim & tailored domain glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#09090d]/82 to-[#09090d]/42" />
        <div className={`absolute inset-0 bg-gradient-to-br ${visual.glowGradient} opacity-85`} />
        <ServiceVisualArtwork
          pattern={visual.pattern}
          motif={visual.motif}
          accentHex={visual.accentHex}
          variantSeed={index + 1}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.16),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Top row: Icon + Niche Category pill */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br shadow-md backdrop-blur-md transition-transform duration-300 group-hover:scale-105 ${visual.iconBg}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/80 backdrop-blur-md">
          {visual.categoryLabel}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-6">
        <div className="flex items-center gap-2">
          <span className="text-lg drop-shadow" aria-hidden="true">
            {service.emoji}
          </span>
          <Heading
            className={`font-display text-xl font-semibold leading-tight tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] transition-colors ${visual.titleColor}`}
          >
            {service.title}
          </Heading>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-200/85 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          {service.desc}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-semibold uppercase tracking-wider text-gold/90 transition-colors group-hover:text-gold">
          <span>Interactive Preview</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.button>
  );
}
