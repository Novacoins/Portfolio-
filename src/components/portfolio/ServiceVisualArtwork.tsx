import type { ServicePattern } from "./service-visuals";

interface ServiceVisualArtworkProps {
  pattern: ServicePattern;
  motif: string;
  accentHex: string;
  variantSeed: number;
}

function PatternOverlay({
  pattern,
  accentHex,
  idSuffix,
}: {
  pattern: ServicePattern;
  accentHex: string;
  idSuffix: string;
}) {
  const pid = `pat-${pattern}-${idSuffix}`;

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] transition-opacity duration-500 group-hover:opacity-[0.24]"
    >
      <defs>
        {pattern === "grid" && (
          <pattern id={pid} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={accentHex} strokeWidth="0.6" />
          </pattern>
        )}
        {pattern === "dots" && (
          <pattern id={pid} width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={accentHex} />
          </pattern>
        )}
        {pattern === "diagonal" && (
          <pattern
            id={pid}
            width="18"
            height="18"
            patternTransform="rotate(35 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <line x1="0" y1="0" x2="0" y2="18" stroke={accentHex} strokeWidth="0.7" />
          </pattern>
        )}
        {pattern === "rings" && (
          <pattern id={pid} width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="18" cy="18" r="13" fill="none" stroke={accentHex} strokeWidth="0.6" />
          </pattern>
        )}
        {pattern === "circuit" && (
          <pattern id={pid} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M0 16 H12 L16 12 H32 M16 12 V0"
              fill="none"
              stroke={accentHex}
              strokeWidth="0.7"
            />
            <circle cx="12" cy="16" r="1.5" fill={accentHex} />
          </pattern>
        )}
        {pattern === "waves" && (
          <pattern id={pid} width="36" height="18" patternUnits="userSpaceOnUse">
            <path d="M0 9 Q9 2 18 9 T36 9" fill="none" stroke={accentHex} strokeWidth="0.65" />
          </pattern>
        )}
        {pattern === "hex" && (
          <pattern id={pid} width="28" height="24" patternUnits="userSpaceOnUse">
            <polygon
              points="14,1 26,7 26,17 14,23 2,17 2,7"
              fill="none"
              stroke={accentHex}
              strokeWidth="0.6"
            />
          </pattern>
        )}
        {pattern === "scanlines" && (
          <pattern id={pid} width="10" height="8" patternUnits="userSpaceOnUse">
            <line x1="0" y1="4" x2="10" y2="4" stroke={accentHex} strokeWidth="0.55" />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
}

function MotifIllustration({
  motif,
  accentHex,
  variantSeed,
}: {
  motif: string;
  accentHex: string;
  variantSeed: number;
}) {
  const rot = ((variantSeed * 17) % 24) - 12;

  const renderShape = () => {
    switch (motif) {
      case "neural-orb":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <circle cx="64" cy="44" r="24" strokeDasharray="3 3" />
            <circle cx="64" cy="44" r="11" strokeOpacity="0.85" />
            <circle cx="64" cy="20" r="2.8" fill={accentHex} />
            <circle cx="43" cy="56" r="2.8" fill={accentHex} />
            <circle cx="85" cy="56" r="2.8" fill={accentHex} />
            <path d="M64 20 L64 33 M43 56 L54 49 M85 56 L74 49" />
          </g>
        );
      case "android-frame":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="44" y="16" width="38" height="62" rx="7" />
            <line x1="56" y1="21" x2="70" y2="21" strokeWidth="1.5" />
            <rect x="49" y="27" width="28" height="16" rx="3" fill={accentHex} fillOpacity="0.16" />
            <rect x="49" y="47" width="13" height="13" rx="2.5" />
            <rect x="64" y="47" width="13" height="13" rx="2.5" />
            <line x1="56" y1="71" x2="70" y2="71" />
          </g>
        );
      case "ios-glass":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="42" y="14" width="42" height="64" rx="10" />
            <rect x="55" y="18" width="16" height="3.5" rx="1.75" fill={accentHex} />
            <circle cx="63" cy="42" r="11" fill={accentHex} fillOpacity="0.14" />
            <path d="M58 42 L62 46 L69 38" strokeWidth="1.5" />
            <rect x="49" y="59" width="28" height="8" rx="4" />
          </g>
        );
      case "browser-hero":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="26" y="20" width="66" height="50" rx="5" />
            <line x1="26" y1="30" x2="92" y2="30" />
            <circle cx="33" cy="25" r="1.4" fill={accentHex} />
            <circle cx="38" cy="25" r="1.4" fill={accentHex} />
            <rect x="33" y="36" width="32" height="12" rx="2" fill={accentHex} fillOpacity="0.15" />
            <rect x="69" y="36" width="16" height="26" rx="2" />
            <line x1="33" y1="54" x2="62" y2="54" />
            <line x1="33" y1="60" x2="52" y2="60" />
          </g>
        );
      case "dashboard-bars":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="28" y="20" width="64" height="50" rx="4" />
            <rect x="34" y="48" width="7" height="16" rx="1" fill={accentHex} fillOpacity="0.22" />
            <rect x="45" y="40" width="7" height="24" rx="1" fill={accentHex} fillOpacity="0.34" />
            <rect x="56" y="33" width="7" height="31" rx="1" fill={accentHex} fillOpacity="0.45" />
            <rect x="67" y="44" width="7" height="20" rx="1" fill={accentHex} fillOpacity="0.25" />
            <rect x="78" y="27" width="7" height="37" rx="1" fill={accentHex} fillOpacity="0.5" />
          </g>
        );
      case "commerce-bag":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path d="M40 34 H84 L80 72 H44 Z" fill={accentHex} fillOpacity="0.12" />
            <path d="M52 34 V26 C52 19 72 19 72 26 V34" />
            <circle cx="62" cy="52" r="8" />
            <path d="M58 52 L61 55 L67 49" />
          </g>
        );
      case "arcade-controller":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path
              d="M32 42 C32 32 42 28 50 32 H74 C82 28 92 32 92 42 L95 58 C95 66 86 70 80 64 L74 56 H50 L44 64 C38 70 29 66 29 58 Z"
              fill={accentHex}
              fillOpacity="0.12"
            />
            <path d="M43 41 V51 M38 46 H48" strokeWidth="1.5" />
            <circle cx="77" cy="43" r="2.2" fill={accentHex} />
            <circle cx="83" cy="48" r="2.2" fill={accentHex} />
          </g>
        );
      case "gold-monogram":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon points="62,16 86,38 62,72 38,38" fill={accentHex} fillOpacity="0.12" />
            <polygon points="62,24 78,38 62,62 46,38" />
            <circle cx="62" cy="40" r="4" fill={accentHex} />
          </g>
        );
      case "brand-palette":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <circle cx="52" cy="46" r="18" fill={accentHex} fillOpacity="0.1" />
            <circle cx="70" cy="46" r="18" />
            <circle cx="61" cy="31" r="14" />
            <rect x="44" y="67" width="36" height="5" rx="2.5" fill={accentHex} fillOpacity="0.3" />
          </g>
        );
      case "cloud-cluster":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path
              d="M38 56 H82 C88 56 92 50 90 44 C88 38 81 36 77 38 C74 28 63 23 53 27 C45 30 42 38 43 42 C36 42 32 48 34 53 C35 55 36 56 38 56 Z"
              fill={accentHex}
              fillOpacity="0.12"
            />
            <path d="M46 65 H78 M54 65 V56 M70 65 V56" />
            <circle cx="46" cy="65" r="2" fill={accentHex} />
            <circle cx="78" cy="65" r="2" fill={accentHex} />
          </g>
        );
      case "shield-vault":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path
              d="M62 16 L86 26 V46 C86 60 75 70 62 76 C49 70 38 60 38 46 V26 Z"
              fill={accentHex}
              fillOpacity="0.12"
            />
            <rect x="55" y="42" width="14" height="12" rx="2" />
            <path d="M58 42 V38 C58 34 66 34 66 38 V42" />
          </g>
        );
      case "saas-layers":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon points="62,18 88,30 62,42 36,30" fill={accentHex} fillOpacity="0.16" />
            <polyline points="36,42 62,54 88,42" />
            <polyline points="36,54 62,66 88,54" />
          </g>
        );
      case "edtech-cap":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon points="62,22 92,35 62,48 32,35" fill={accentHex} fillOpacity="0.14" />
            <path d="M44 41 V57 C44 62 80 62 80 57 V41" />
            <line x1="88" y1="37" x2="88" y2="57" />
          </g>
        );
      case "med-pulse":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.3">
            <circle cx="62" cy="46" r="24" fill={accentHex} fillOpacity="0.08" />
            <polyline points="34,46 48,46 54,32 61,59 68,40 73,46 90,46" />
            <path d="M62 24 V28 M60 26 H64" />
          </g>
        );
      case "hotel-arch":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="38" y="22" width="48" height="50" rx="3" fill={accentHex} fillOpacity="0.1" />
            <rect x="46" y="30" width="9" height="9" rx="1" />
            <rect x="69" y="30" width="9" height="9" rx="1" />
            <rect x="46" y="45" width="9" height="9" rx="1" />
            <rect x="69" y="45" width="9" height="9" rx="1" />
            <path d="M55 72 V58 C55 54 69 54 69 58 V72" />
          </g>
        );
      case "menu-cloche":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path d="M36 56 C36 37 88 37 88 56 Z" fill={accentHex} fillOpacity="0.14" />
            <circle cx="62" cy="33" r="3" />
            <line x1="30" y1="62" x2="94" y2="62" />
            <path d="M48 67 H76" />
          </g>
        );
      case "radar-route":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <circle cx="62" cy="46" r="24" strokeOpacity="0.5" />
            <circle cx="62" cy="46" r="14" strokeDasharray="2 3" />
            <path d="M40 58 Q56 48 64 42 T84 32" strokeWidth="1.5" />
            <circle cx="40" cy="58" r="3" fill={accentHex} />
            <circle cx="84" cy="32" r="3" fill={accentHex} />
          </g>
        );
      case "fintech-card":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="30" y="26" width="64" height="40" rx="6" fill={accentHex} fillOpacity="0.12" />
            <line x1="30" y1="38" x2="94" y2="38" strokeWidth="2.5" strokeOpacity="0.4" />
            <rect x="38" y="47" width="11" height="8" rx="1.5" />
            <line x1="56" y1="53" x2="84" y2="53" />
          </g>
        );
      case "ml-matrix":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.15">
            {[38, 62, 86].map((x) =>
              [26, 46, 66].map((y) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="3.2"
                  fill={accentHex}
                  fillOpacity="0.35"
                />
              )),
            )}
            <path d="M38 26 L62 46 L86 26 M38 46 L62 26 L86 46 M38 66 L62 46 L86 66" />
          </g>
        );
      case "chat-bubbles":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="32" y="22" width="44" height="24" rx="6" fill={accentHex} fillOpacity="0.14" />
            <rect x="48" y="50" width="44" height="22" rx="6" />
            <line x1="40" y1="31" x2="66" y2="31" />
            <line x1="40" y1="37" x2="58" y2="37" />
            <line x1="56" y1="60" x2="82" y2="60" />
          </g>
        );
      case "vision-iris":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path d="M34 26 V20 H40 M84 20 H90 V26 M34 66 V72 H40 M84 72 H90 V66" />
            <circle cx="62" cy="46" r="16" fill={accentHex} fillOpacity="0.12" />
            <circle cx="62" cy="46" r="6" fill={accentHex} fillOpacity="0.55" />
          </g>
        );
      case "video-frame":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="28" y="24" width="68" height="44" rx="5" fill={accentHex} fillOpacity="0.1" />
            <polygon points="56,37 72,46 56,55" fill={accentHex} fillOpacity="0.45" />
            <line x1="34" y1="62" x2="88" y2="62" strokeOpacity="0.5" />
            <circle cx="52" cy="62" r="2.2" fill={accentHex} />
          </g>
        );
      case "audio-wave":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="2" strokeLinecap="round">
            {[
              [36, 38, 54],
              [43, 28, 64],
              [50, 34, 58],
              [57, 20, 72],
              [64, 30, 62],
              [71, 24, 68],
              [78, 36, 56],
              [85, 40, 52],
            ].map(([x, y1, y2], idx) => (
              <line key={idx} x1={x} y1={y1} x2={x} y2={y2} />
            ))}
          </g>
        );
      case "database-cylinder":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <ellipse cx="62" cy="26" rx="24" ry="8" fill={accentHex} fillOpacity="0.16" />
            <path d="M38 26 V64 C38 69 86 69 86 64 V26" />
            <path d="M38 39 C38 44 86 44 86 39" />
            <path d="M38 52 C38 57 86 57 86 52" />
          </g>
        );
      case "api-nodes":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="30" y="24" width="22" height="16" rx="3" fill={accentHex} fillOpacity="0.15" />
            <rect x="72" y="24" width="22" height="16" rx="3" />
            <rect x="51" y="54" width="22" height="16" rx="3" fill={accentHex} fillOpacity="0.15" />
            <path d="M52 32 H72 M41 40 L56 54 M83 40 L68 54" />
          </g>
        );
      case "pipeline-gears":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <circle
              cx="48"
              cy="46"
              r="14"
              strokeDasharray="4 2.5"
              fill={accentHex}
              fillOpacity="0.1"
            />
            <circle cx="48" cy="46" r="5" />
            <circle cx="76" cy="36" r="10" strokeDasharray="3 2" />
            <circle cx="76" cy="36" r="3.5" />
          </g>
        );
      case "biometric-print":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2" strokeLinecap="round">
            <path d="M44 58 C42 40 50 24 62 24 C74 24 82 40 80 58" />
            <path d="M50 62 C49 44 54 31 62 31 C70 31 75 44 74 62" />
            <path d="M56 64 C56 49 58 38 62 38 C66 38 68 49 68 64" />
            <line x1="62" y1="45" x2="62" y2="66" />
          </g>
        );
      case "logistics-truck":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="28" y="30" width="40" height="28" rx="3" fill={accentHex} fillOpacity="0.12" />
            <path d="M68 38 H84 L92 48 V58 H68 Z" />
            <circle cx="42" cy="62" r="5.5" fill={accentHex} fillOpacity="0.3" />
            <circle cx="78" cy="62" r="5.5" fill={accentHex} fillOpacity="0.3" />
          </g>
        );
      case "uiux-bezier":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path d="M32 64 C36 26 88 26 92 64" strokeWidth="1.5" />
            <line x1="32" y1="28" x2="92" y2="28" strokeDasharray="3 3" />
            <rect x="28" y="60" width="8" height="8" fill={accentHex} fillOpacity="0.35" />
            <rect x="88" y="60" width="8" height="8" fill={accentHex} fillOpacity="0.35" />
            <circle cx="62" cy="28" r="3.5" fill={accentHex} />
          </g>
        );
      case "crypto-chain":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon
              points="44,24 58,32 58,48 44,56 30,48 30,32"
              fill={accentHex}
              fillOpacity="0.15"
            />
            <polygon
              points="78,36 92,44 92,60 78,68 64,60 64,44"
              fill={accentHex}
              fillOpacity="0.15"
            />
            <line x1="58" y1="44" x2="64" y2="48" strokeWidth="1.6" />
          </g>
        );
      case "fitness-rings":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="62" cy="46" r="24" strokeOpacity="0.3" />
            <path d="M62 22 A24 24 0 1 1 40 56" />
            <circle cx="62" cy="46" r="15" strokeOpacity="0.25" />
            <path d="M62 31 A15 15 0 1 1 50 55" />
          </g>
        );
      case "puzzle-grid":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="38" y="22" width="22" height="22" rx="3" fill={accentHex} fillOpacity="0.18" />
            <rect x="64" y="22" width="22" height="22" rx="3" />
            <rect x="38" y="48" width="22" height="22" rx="3" />
            <rect x="67" y="51" width="18" height="18" rx="3" fill={accentHex} fillOpacity="0.18" />
          </g>
        );
      case "property-blueprint":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon points="62,18 90,38 90,70 34,70 34,38" fill={accentHex} fillOpacity="0.1" />
            <polyline points="28,42 62,18 96,42" strokeWidth="1.5" />
            <rect x="53" y="46" width="18" height="24" />
          </g>
        );
      case "rocket-launch":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path
              d="M62 18 C72 28 74 44 70 58 H54 C50 44 52 28 62 18 Z"
              fill={accentHex}
              fillOpacity="0.14"
            />
            <circle cx="62" cy="38" r="4" />
            <path d="M54 50 L44 58 L54 58 M70 50 L80 58 L70 58 M58 64 L62 72 L66 64" />
          </g>
        );
      case "calendar-slots":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <rect x="34" y="22" width="56" height="48" rx="5" fill={accentHex} fillOpacity="0.1" />
            <line x1="34" y1="34" x2="90" y2="34" />
            <line x1="48" y1="18" x2="48" y2="25" />
            <line x1="76" y1="18" x2="76" y2="25" />
            <rect
              x="42"
              y="41"
              width="11"
              height="9"
              rx="1.5"
              fill={accentHex}
              fillOpacity="0.35"
            />
            <rect x="57" y="41" width="11" height="9" rx="1.5" />
            <rect x="72" y="41" width="11" height="9" rx="1.5" />
            <rect x="42" y="54" width="11" height="9" rx="1.5" />
            <rect
              x="57"
              y="54"
              width="11"
              height="9"
              rx="1.5"
              fill={accentHex}
              fillOpacity="0.35"
            />
          </g>
        );
      case "trophy-badge":
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <path
              d="M46 22 H78 V38 C78 49 71 56 62 56 C53 56 46 49 46 38 Z"
              fill={accentHex}
              fillOpacity="0.15"
            />
            <path d="M46 26 H36 C36 36 40 40 46 40 M78 26 H88 C88 36 84 40 78 40" />
            <line x1="62" y1="56" x2="62" y2="68" />
            <line x1="48" y1="68" x2="76" y2="68" />
          </g>
        );
      default:
        return (
          <g stroke={accentHex} fill="none" strokeWidth="1.2">
            <polygon
              points="62,18 88,33 88,59 62,74 36,59 36,33"
              fill={accentHex}
              fillOpacity="0.12"
            />
            <circle cx="62" cy="46" r="10" />
            <circle cx="62" cy="46" r="3" fill={accentHex} />
          </g>
        );
    }
  };

  return <g transform={`rotate(${rot * 0.25} 62 46)`}>{renderShape()}</g>;
}

export function ServiceVisualArtwork({
  pattern,
  motif,
  accentHex,
  variantSeed,
}: ServiceVisualArtworkProps) {
  const idSuffix = `${motif}-${variantSeed}`;
  const shiftX = (variantSeed % 5) * 2 - 4;
  const shiftY = ((variantSeed * 3) % 5) * 2 - 4;
  const microAngle = ((variantSeed * 19) % 30) - 15;

  return (
    <>
      <PatternOverlay pattern={pattern} accentHex={accentHex} idSuffix={idSuffix} />

      {/* Bespoke crisp architectural vector focal graphic (top-right backdrop) */}
      <svg
        viewBox="0 0 116 90"
        aria-hidden="true"
        style={{
          transform: `translate(${shiftX}px, ${shiftY}px) rotate(${microAngle * 0.25}deg)`,
        }}
        className="pointer-events-none absolute -right-2 top-8 h-32 w-40 opacity-[0.28] transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-[0.48]"
      >
        <defs>
          <radialGradient id={`glow-${idSuffix}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accentHex} stopOpacity="0.32" />
            <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="62" cy="46" r="38" fill={`url(#glow-${idSuffix})`} />
        <MotifIllustration motif={motif} accentHex={accentHex} variantSeed={variantSeed} />
      </svg>
    </>
  );
}
