import type { DeviceFrameKind } from "./DeviceFrames";

export type DemoKind =
  | "website_gym"
  | "website_realestate"
  | "webapp_dashboard"
  | "ecommerce"
  | "mobile_fintech"
  | "mobile_fitness"
  | "mobile_mobility"
  | "mobile_food"
  | "mobile_media"
  | "mobile_education"
  | "ai_vision"
  | "game_studio"
  | "brand_identity"
  | "security_cloud";

export interface ServicePreviewConfig {
  device: DeviceFrameKind;
  demo: DemoKind;
  brandName: string;
  domain: string;
  accentHex: string;
  categoryPill: string;
  tagline: string;
}

const SPECIFIC_CONFIGS: Record<string, ServicePreviewConfig> = {
  "AI Applications": {
    device: "android",
    demo: "ai_vision",
    brandName: "Nova Vision Copilot",
    domain: "https://ai.novastudio.app",
    accentHex: "#a855f7",
    categoryPill: "Multimodal AI · Android",
    tagline: "Real-time vision scanning, OCR & intelligent reasoning",
  },
  "Android Apps": {
    device: "android",
    demo: "mobile_fintech",
    brandName: "Kinetix Pay Android",
    domain: "https://play.google.com/novastudio",
    accentHex: "#10b981",
    categoryPill: "Native Android · Material 3",
    tagline: "Flagship Kotlin/Flutter architecture with 60fps fluidity",
  },
  "iOS Apps": {
    device: "ios",
    demo: "mobile_fitness",
    brandName: "Aether Pulse Pro",
    domain: "https://apps.apple.com/novastudio",
    accentHex: "#38bdf8",
    categoryPill: "iOS Pro · Swift & Flutter",
    tagline: "Precision iPhone experience crafted for Fluid Motion",
  },
  Websites: {
    device: "browser",
    demo: "website_gym",
    brandName: "APEX ATHLETIC CLUB",
    domain: "https://apexathletic.club",
    accentHex: "#d4af37",
    categoryPill: "Luxury Flagship Website",
    tagline: "Editorial web flagship engineered to convert visitors into members",
  },
  "Web Applications": {
    device: "browser",
    demo: "webapp_dashboard",
    brandName: "NovaPulse Workspace",
    domain: "https://app.novapulse.io",
    accentHex: "#6366f1",
    categoryPill: "Real-Time Web Application",
    tagline: "Interactive multi-tenant web platform with live telemetry",
  },
  "E-commerce": {
    device: "browser",
    demo: "ecommerce",
    brandName: "AURUM HOROLOGY",
    domain: "https://aurumhorology.com",
    accentHex: "#f43f5e",
    categoryPill: "Luxury Storefront",
    tagline: "High-converting checkout, inventory & global payment rails",
  },
  "Game Development": {
    device: "tablet",
    demo: "game_studio",
    brandName: "SOLARIS ODYSSEY",
    domain: "https://play.novastudio.games",
    accentHex: "#c084fc",
    categoryPill: "2D / Arcade Game Engine",
    tagline: "Responsive progression loops, leaderboards & particle FX",
  },
  "Luxury Logo Design": {
    device: "browser",
    demo: "brand_identity",
    brandName: "MAISON AURUM ATELIER",
    domain: "https://brand.novastudio.design/aurum",
    accentHex: "#d4af37",
    categoryPill: "Bespoke Emblem & Monogram",
    tagline: "Vector precision marks, gold foil specs & monogram lockups",
  },
  "Brand Identity": {
    device: "tablet",
    demo: "brand_identity",
    brandName: "VERIDIAN & CO.",
    domain: "https://brand.novastudio.design/veridian",
    accentHex: "#f59e0b",
    categoryPill: "Complete Brand System",
    tagline: "Typography hierarchy, palette tokens, stationery & guidelines",
  },
  Dashboards: {
    device: "browser",
    demo: "webapp_dashboard",
    brandName: "Helios Executive BI",
    domain: "https://bi.heliosdata.io",
    accentHex: "#06b6d4",
    categoryPill: "Executive Analytics",
    tagline: "Decision-ready KPI visualization and cohort reporting",
  },
  "Cloud Systems": {
    device: "browser",
    demo: "security_cloud",
    brandName: "Stratus Cloud Control",
    domain: "https://console.stratuscloud.dev",
    accentHex: "#38bdf8",
    categoryPill: "Multi-Region Cloud",
    tagline: "Auto-scaling clusters, edge routing & zero-downtime deploys",
  },
  Cybersecurity: {
    device: "browser",
    demo: "security_cloud",
    brandName: "Aegis Threat Shield",
    domain: "https://soc.aegissecurity.io",
    accentHex: "#ef4444",
    categoryPill: "Hardened Security Ops",
    tagline: "Zero-trust policies, RLS enforcement & live intrusion defense",
  },
  "SaaS Platforms": {
    device: "browser",
    demo: "webapp_dashboard",
    brandName: "VeloCloud SaaS",
    domain: "https://app.velocloud.io",
    accentHex: "#14b8a6",
    categoryPill: "Multi-Tenant SaaS",
    tagline: "Role-based teams, metered billing & real-time workspaces",
  },
  "Educational Apps": {
    device: "tablet",
    demo: "mobile_education",
    brandName: "Lumina Academy",
    domain: "https://learn.lumina.edu",
    accentHex: "#84cc16",
    categoryPill: "Interactive EdTech",
    tagline: "Adaptive lessons, interactive quizzes & mastery tracking",
  },
  "Healthcare Systems": {
    device: "ios",
    demo: "mobile_fitness",
    brandName: "Vitalis Care Portal",
    domain: "https://care.vitalishealth.org",
    accentHex: "#ec4899",
    categoryPill: "Digital Health · iOS",
    tagline: "Telehealth consultations, patient vitals & prescription sync",
  },
  "Hotel Booking Systems": {
    device: "browser",
    demo: "website_realestate",
    brandName: "MONARCH GRAND SUITES",
    domain: "https://monarchsuites.com",
    accentHex: "#d4af37",
    categoryPill: "Luxury Hospitality",
    tagline: "Instant suite availability, concierge upsells & direct booking",
  },
  "Restaurant Ordering": {
    device: "android",
    demo: "mobile_food",
    brandName: "Saffron & Ember",
    domain: "https://order.saffronember.com",
    accentHex: "#f97316",
    categoryPill: "Mobile Ordering · Android",
    tagline: "Curated digital menu, live kitchen sync & express checkout",
  },
  "Taxi Apps": {
    device: "android",
    demo: "mobile_mobility",
    brandName: "VeloRide Executive",
    domain: "https://ride.velomobility.app",
    accentHex: "#eab308",
    categoryPill: "Mobility & Dispatch",
    tagline: "Live GPS matching, transparent fares & cashless rides",
  },
  "FinTech Apps": {
    device: "ios",
    demo: "mobile_fintech",
    brandName: "VaultX Private Banking",
    domain: "https://vaultx.finance",
    accentHex: "#10b981",
    categoryPill: "FinTech · iOS Pro",
    tagline: "Multi-currency wallets, virtual cards & instant settlement",
  },
  "Real Estate Apps": {
    device: "browser",
    demo: "website_realestate",
    brandName: "AURELIA PRIVATE ESTATES",
    domain: "https://aureliaestates.com",
    accentHex: "#d4af37",
    categoryPill: "Luxury Property Platform",
    tagline: "Architectural listings, private tours & mortgage insights",
  },
  "Landing Pages": {
    device: "browser",
    demo: "website_gym",
    brandName: "OBSIDIAN PERFORMANCE",
    domain: "https://obsidianclub.co",
    accentHex: "#f59e0b",
    categoryPill: "High-Converting Launch",
    tagline: "Focused storytelling built to maximize conversion velocity",
  },
  "Shopping Apps": {
    device: "ios",
    demo: "ecommerce",
    brandName: "MAISON NOIR",
    domain: "https://shop.maisonnoir.co",
    accentHex: "#f43f5e",
    categoryPill: "Native Commerce · iOS",
    tagline: "Editorial catalog, one-tap Apple Pay & wishlist sync",
  },
  "Puzzle Games": {
    device: "android",
    demo: "game_studio",
    brandName: "PRISM CHRONICLES",
    domain: "https://prism.novastudio.games",
    accentHex: "#a855f7",
    categoryPill: "Interactive Puzzle · Android",
    tagline: "Tactile tile mechanics, daily streaks & combo multipliers",
  },
};

export function getServicePreviewConfig(title: string): ServicePreviewConfig {
  if (SPECIFIC_CONFIGS[title]) {
    return SPECIFIC_CONFIGS[title];
  }

  const t = title.toLowerCase();
  const slug = t.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  if (
    t.includes("ai ") ||
    t.includes("chatbot") ||
    t.includes("machine learning") ||
    t.includes("image recognition") ||
    t.includes("voice")
  ) {
    return {
      device: t.includes("machine") ? "browser" : "android",
      demo: "ai_vision",
      brandName: `${title} Studio`,
      domain: `https://${slug}.novastudio.ai`,
      accentHex: "#a855f7",
      categoryPill: "Applied AI Platform",
      tagline: "Context-aware inference, visual parsing & low-latency streaming",
    };
  }

  if (
    t.includes("banking") ||
    t.includes("payment") ||
    t.includes("billing") ||
    t.includes("web3") ||
    t.includes("crypto") ||
    t.includes("rewards") ||
    t.includes("invoice")
  ) {
    return {
      device: t.includes("billing") || t.includes("invoice") ? "browser" : "ios",
      demo: t.includes("billing") || t.includes("invoice") ? "webapp_dashboard" : "mobile_fintech",
      brandName: `${title} Suite`,
      domain: `https://${slug}.novapay.io`,
      accentHex: "#10b981",
      categoryPill: "Financial Engineering",
      tagline: "Ledger integrity, instant settlement & compliant payment flows",
    };
  }

  if (t.includes("taxi") || t.includes("gps") || t.includes("logistics")) {
    return {
      device: "android",
      demo: "mobile_mobility",
      brandName: `${title} Live`,
      domain: `https://${slug}.novafleet.app`,
      accentHex: "#f59e0b",
      categoryPill: "Realtime Telemetry · Android",
      tagline: "Sub-second coordinate streaming, geofencing & ETA routing",
    };
  }

  if (t.includes("marketplace") || t.includes("pos")) {
    return {
      device: t.includes("pos") ? "tablet" : "ios",
      demo: "ecommerce",
      brandName: `${title} Hub`,
      domain: `https://${slug}.novacommerce.co`,
      accentHex: "#fb7185",
      categoryPill: "Unified Commerce",
      tagline: "Real-time SKU sync, vendor payouts & seamless checkout",
    };
  }

  if (
    t.includes("music") ||
    t.includes("podcast") ||
    t.includes("video") ||
    t.includes("streaming") ||
    t.includes("photo")
  ) {
    return {
      device: t.includes("video") || t.includes("streaming") ? "tablet" : "ios",
      demo: "mobile_media",
      brandName: `${title} Wave`,
      domain: `https://${slug}.novamedia.tv`,
      accentHex: "#ec4899",
      categoryPill: "Rich Media Experience",
      tagline: "Lossless playback, adaptive bitrates & curated collections",
    };
  }

  if (
    t.includes("fitness") ||
    t.includes("social") ||
    t.includes("messaging") ||
    t.includes("push") ||
    t.includes("news")
  ) {
    return {
      device: "ios",
      demo: "mobile_fitness",
      brandName: `${title} Pro`,
      domain: `https://${slug}.novastudio.app`,
      accentHex: "#38bdf8",
      categoryPill: "Mobile Native · iOS",
      tagline: "Engaging mobile UX engineered for retention and daily habit",
    };
  }

  if (t.includes("e-learning") || t.includes("school") || t.includes("multi-language")) {
    return {
      device: "tablet",
      demo: "mobile_education",
      brandName: `${title} Campus`,
      domain: `https://${slug}.novalearn.org`,
      accentHex: "#84cc16",
      categoryPill: "Learning Platform",
      tagline: "Structured curriculum, progress analytics & interactive drills",
    };
  }

  if (t.includes("booking")) {
    return {
      device: "browser",
      demo: "website_realestate",
      brandName: `${title} Concierge`,
      domain: `https://${slug}.novareserve.com`,
      accentHex: "#d4af37",
      categoryPill: "Scheduling & Hospitality",
      tagline: "Calendar orchestration, automated reminders & instant deposits",
    };
  }

  if (t.includes("ar / vr")) {
    return {
      device: "tablet",
      demo: "game_studio",
      brandName: `${title} Spatial`,
      domain: `https://${slug}.novaspatial.io`,
      accentHex: "#a855f7",
      categoryPill: "Interactive Spatial UI",
      tagline: "High-framerate interactive experiences across tablet and mobile",
    };
  }

  if (t.includes("ui / ux") || t.includes("design system") || t.includes("content management")) {
    return {
      device: "browser",
      demo: "brand_identity",
      brandName: `${title} Atelier`,
      domain: `https://${slug}.novastudio.design`,
      accentHex: "#d4af37",
      categoryPill: "Design Architecture",
      tagline: "Scalable tokens, editorial typography & production components",
    };
  }

  if (
    t.includes("security") ||
    t.includes("encryption") ||
    t.includes("auth") ||
    t.includes("biometric") ||
    t.includes("devops") ||
    t.includes("api") ||
    t.includes("database") ||
    t.includes("qa") ||
    t.includes("maintenance") ||
    t.includes("migration") ||
    t.includes("automation") ||
    t.includes("performance")
  ) {
    return {
      device: t.includes("biometric") ? "ios" : "browser",
      demo: "security_cloud",
      brandName: `${title} Console`,
      domain: `https://${slug}.novacloud.dev`,
      accentHex: "#06b6d4",
      categoryPill: "Infrastructure & Security",
      tagline: "Observable pipelines, cryptographic protection & sub-20ms APIs",
    };
  }

  if (t.includes("seo") || t.includes("digital transformation")) {
    return {
      device: "browser",
      demo: "website_gym",
      brandName: `${title} Flagship`,
      domain: `https://${slug}.novastudio.co`,
      accentHex: "#38bdf8",
      categoryPill: "Web Performance",
      tagline: "Core Web Vitals 100/100, structured schema & organic reach",
    };
  }

  return {
    device: "browser",
    demo: "webapp_dashboard",
    brandName: `${title} OS`,
    domain: `https://${slug}.novastudio.io`,
    accentHex: "#6366f1",
    categoryPill: "Enterprise Web Platform",
    tagline: "Modular operational workflows, live analytics & team controls",
  };
}
