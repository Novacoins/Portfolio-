import aiNeuralBg from "@/assets/images/svc_bg_ai_neural_1794730576311.jpg";
import androidMobileBg from "@/assets/images/svc_bg_android_mobile_1794730577190.jpg";
import iosMobileBg from "@/assets/images/svc_bg_ios_mobile_1794730577065.jpg";
import websiteGymBg from "@/assets/images/svc_bg_website_gym_1794730577913.jpg";
import webappDashboardBg from "@/assets/images/svc_bg_webapp_dashboard_1794730578930.jpg";
import ecommerceLuxuryBg from "@/assets/images/svc_bg_ecommerce_luxury_1794730578445.jpg";
import gamingArcadeBg from "@/assets/images/svc_bg_gaming_arcade_1794730579497.jpg";
import brandingGoldBg from "@/assets/images/svc_bg_branding_gold_1794730579556.jpg";
import cyberCloudBg from "@/assets/images/svc_bg_cyber_cloud_1794730579224.jpg";
import realEstateVillaBg from "@/assets/images/svc_bg_realestate_villa_1794730580250.jpg";
import workspaceBg from "@/assets/images/project_perf_workspace_bg_1786918139395.jpg";
import aboutGlobalBg from "@/assets/images/about_global_bg_1786841105556.jpg";
import aboutStackBg from "@/assets/images/about_stack_bg_1786841117717.jpg";
import aboutStatusBg from "@/assets/images/about_status_bg_1786841132975.jpg";
import aboutStudioBg from "@/assets/images/about_studio_bg_1786841093511.jpg";

import healthcareMedBg from "@/assets/images/svc_healthcare_med_1795210295423.jpg";
import restaurantOrderBg from "@/assets/images/svc_restaurant_order_1795210293722.jpg";
import taxiMobilityBg from "@/assets/images/svc_taxi_mobility_1795210295958.jpg";
import fintechBankingBg from "@/assets/images/svc_fintech_banking_1795210295947.jpg";
import audioStudioBg from "@/assets/images/svc_audio_studio_1795210294979.jpg";
import databaseServerBg from "@/assets/images/svc_database_server_1795210295740.jpg";
import uiuxWireframeBg from "@/assets/images/svc_uiux_wireframe_1795210294812.jpg";
import videoTimelineBg from "@/assets/images/svc_video_timeline_1795210295235.jpg";
import edtechCampusBg from "@/assets/images/svc_edtech_campus_1795210295308.jpg";
import fitnessWearableBg from "@/assets/images/svc_fitness_wearable_1795210295397.jpg";
import automationIotBg from "@/assets/images/svc_automation_iot_1795210294867.jpg";
import logisticsSupplyBg from "@/assets/images/svc_logistics_supply_1795210295818.jpg";

export type ServicePattern =
  "grid" | "dots" | "diagonal" | "rings" | "circuit" | "waves" | "hex" | "scanlines";

export interface ServiceVisual {
  bgImage: string;
  bgClassName: string;
  categoryLabel: string;
  titleColor: string;
  iconBg: string;
  glowGradient: string;
  borderHover: string;
  accentHex: string;
  pattern: ServicePattern;
  motif: string;
}

export const SERVICE_MEDIA = {
  aiNeuralBg,
  androidMobileBg,
  iosMobileBg,
  websiteGymBg,
  webappDashboardBg,
  ecommerceLuxuryBg,
  gamingArcadeBg,
  brandingGoldBg,
  cyberCloudBg,
  realEstateVillaBg,
  workspaceBg,
  aboutGlobalBg,
  healthcareMedBg,
  restaurantOrderBg,
  taxiMobilityBg,
  fintechBankingBg,
  audioStudioBg,
  databaseServerBg,
  uiuxWireframeBg,
  videoTimelineBg,
  edtechCampusBg,
  fitnessWearableBg,
  automationIotBg,
  logisticsSupplyBg,
};

interface PaletteStyle {
  titleColor: string;
  iconBg: string;
  glowGradient: string;
  borderHover: string;
  accentHex: string;
}

const PALETTES: Record<string, PaletteStyle> = {
  violet: {
    titleColor: "text-violet-200 group-hover:text-white",
    iconBg:
      "from-violet-500/35 via-fuchsia-500/20 to-black/60 text-violet-200 border-violet-400/35",
    glowGradient: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
    borderHover: "hover:border-violet-400/60",
    accentHex: "#c4b5fd",
  },
  emerald: {
    titleColor: "text-emerald-200 group-hover:text-white",
    iconBg:
      "from-emerald-500/35 via-teal-500/20 to-black/60 text-emerald-200 border-emerald-400/35",
    glowGradient: "from-emerald-500/25 via-teal-500/10 to-transparent",
    borderHover: "hover:border-emerald-400/60",
    accentHex: "#6ee7b7",
  },
  silver: {
    titleColor: "text-zinc-100 group-hover:text-white",
    iconBg: "from-zinc-300/25 via-slate-400/15 to-black/60 text-zinc-100 border-zinc-300/35",
    glowGradient: "from-zinc-300/20 via-sky-500/10 to-transparent",
    borderHover: "hover:border-zinc-300/60",
    accentHex: "#e4e4e7",
  },
  sky: {
    titleColor: "text-sky-200 group-hover:text-white",
    iconBg: "from-sky-500/35 via-blue-500/20 to-black/60 text-sky-200 border-sky-400/35",
    glowGradient: "from-sky-500/25 via-blue-500/10 to-transparent",
    borderHover: "hover:border-sky-400/60",
    accentHex: "#7dd3fc",
  },
  indigo: {
    titleColor: "text-indigo-200 group-hover:text-white",
    iconBg: "from-indigo-500/35 via-cyan-500/20 to-black/60 text-indigo-200 border-indigo-400/35",
    glowGradient: "from-indigo-500/25 via-cyan-500/10 to-transparent",
    borderHover: "hover:border-indigo-400/60",
    accentHex: "#a5b4fc",
  },
  rose: {
    titleColor: "text-rose-200 group-hover:text-white",
    iconBg: "from-rose-500/35 via-pink-500/20 to-black/60 text-rose-200 border-rose-400/35",
    glowGradient: "from-rose-500/25 via-pink-500/10 to-transparent",
    borderHover: "hover:border-rose-400/60",
    accentHex: "#fda4af",
  },
  purple: {
    titleColor: "text-purple-200 group-hover:text-white",
    iconBg:
      "from-purple-500/35 via-fuchsia-500/20 to-black/60 text-purple-200 border-purple-400/35",
    glowGradient: "from-purple-500/25 via-fuchsia-500/10 to-transparent",
    borderHover: "hover:border-purple-400/60",
    accentHex: "#d8b4fe",
  },
  gold: {
    titleColor: "text-amber-200 group-hover:text-white",
    iconBg: "from-amber-400/35 via-yellow-600/20 to-black/60 text-amber-200 border-gold/45",
    glowGradient: "from-amber-400/25 via-yellow-500/10 to-transparent",
    borderHover: "hover:border-gold/70",
    accentHex: "#facc15",
  },
  cyan: {
    titleColor: "text-cyan-200 group-hover:text-white",
    iconBg: "from-cyan-500/35 via-sky-500/20 to-black/60 text-cyan-200 border-cyan-400/35",
    glowGradient: "from-cyan-500/25 via-blue-600/10 to-transparent",
    borderHover: "hover:border-cyan-400/60",
    accentHex: "#67e8f9",
  },
  crimson: {
    titleColor: "text-red-200 group-hover:text-white",
    iconBg: "from-red-500/35 via-rose-500/20 to-black/60 text-red-200 border-red-400/35",
    glowGradient: "from-red-500/25 via-rose-600/10 to-transparent",
    borderHover: "hover:border-red-400/60",
    accentHex: "#fca5a5",
  },
  teal: {
    titleColor: "text-teal-200 group-hover:text-white",
    iconBg: "from-teal-500/35 via-emerald-500/20 to-black/60 text-teal-200 border-teal-400/35",
    glowGradient: "from-teal-500/25 via-emerald-500/10 to-transparent",
    borderHover: "hover:border-teal-400/60",
    accentHex: "#5eead4",
  },
  lime: {
    titleColor: "text-lime-200 group-hover:text-white",
    iconBg: "from-lime-500/35 via-green-500/20 to-black/60 text-lime-200 border-lime-400/35",
    glowGradient: "from-lime-500/25 via-green-500/10 to-transparent",
    borderHover: "hover:border-lime-400/60",
    accentHex: "#bef264",
  },
  orange: {
    titleColor: "text-orange-200 group-hover:text-white",
    iconBg: "from-orange-500/35 via-amber-500/20 to-black/60 text-orange-200 border-orange-400/35",
    glowGradient: "from-orange-500/25 via-red-500/10 to-transparent",
    borderHover: "hover:border-orange-400/60",
    accentHex: "#fdba74",
  },
  fuchsia: {
    titleColor: "text-fuchsia-200 group-hover:text-white",
    iconBg:
      "from-fuchsia-500/35 via-purple-500/20 to-black/60 text-fuchsia-200 border-fuchsia-400/35",
    glowGradient: "from-fuchsia-500/25 via-pink-500/10 to-transparent",
    borderHover: "hover:border-fuchsia-400/60",
    accentHex: "#f0abfc",
  },
};

function makeVisual(
  bgImage: string,
  categoryLabel: string,
  palette: keyof typeof PALETTES,
  pattern: ServicePattern,
  motif: string,
  bgClassName: string,
): ServiceVisual {
  const p = PALETTES[palette] ?? PALETTES.gold;
  return {
    bgImage,
    bgClassName,
    categoryLabel,
    pattern,
    motif,
    ...p,
  };
}

/**
 * 1-to-1 bespoke visual configuration for every one of the 80 Nova Studio services.
 * Adjacent items vary image backdrop, focal crop, hue wash, architectural pattern, and SVG motif.
 */
export const SERVICE_VISUAL_CATALOG: Record<string, ServiceVisual> = {
  // Row 1
  "AI Applications": makeVisual(
    aiNeuralBg,
    "Neural Intelligence",
    "violet",
    "circuit",
    "neural-orb",
    "object-center scale-105",
  ),
  "Android Apps": makeVisual(
    androidMobileBg,
    "Native Kotlin & Flutter",
    "emerald",
    "grid",
    "android-frame",
    "object-[center_30%] scale-100",
  ),
  "iOS Apps": makeVisual(
    iosMobileBg,
    "Swift & Apple Silicon",
    "silver",
    "rings",
    "ios-glass",
    "object-[center_35%] scale-105",
  ),
  Websites: makeVisual(
    websiteGymBg,
    "Editorial Web Presence",
    "sky",
    "diagonal",
    "browser-hero",
    "object-center scale-100",
  ),

  // Row 2
  "Web Applications": makeVisual(
    webappDashboardBg,
    "Full-Stack Platforms",
    "indigo",
    "hex",
    "dashboard-bars",
    "object-[20%_center] scale-105",
  ),
  "E-commerce": makeVisual(
    ecommerceLuxuryBg,
    "Luxury Storefronts",
    "rose",
    "dots",
    "commerce-bag",
    "object-center scale-100",
  ),
  "Game Development": makeVisual(
    gamingArcadeBg,
    "2D & Arcade Engines",
    "purple",
    "scanlines",
    "arcade-controller",
    "object-[center_40%] scale-105",
  ),
  "Luxury Logo Design": makeVisual(
    brandingGoldBg,
    "Monogram Atelier",
    "gold",
    "rings",
    "gold-monogram",
    "object-center scale-100",
  ),

  // Row 3
  "Brand Identity": makeVisual(
    uiuxWireframeBg,
    "Visual Design Language",
    "gold",
    "diagonal",
    "brand-palette",
    "object-[30%_25%] scale-105 hue-rotate-15",
  ),
  Dashboards: makeVisual(
    aboutStatusBg,
    "Executive KPIs",
    "cyan",
    "grid",
    "dashboard-bars",
    "object-[center_20%] scale-105",
  ),
  "Cloud Systems": makeVisual(
    cyberCloudBg,
    "Serverless Clusters",
    "sky",
    "hex",
    "cloud-cluster",
    "object-[25%_center] scale-105",
  ),
  Cybersecurity: makeVisual(
    databaseServerBg,
    "Zero-Trust Defense",
    "crimson",
    "scanlines",
    "shield-vault",
    "object-[75%_30%] scale-105 hue-rotate-[290deg]",
  ),

  // Row 4
  "SaaS Platforms": makeVisual(
    aboutStudioBg,
    "Multi-Tenant SaaS",
    "teal",
    "circuit",
    "saas-layers",
    "object-center scale-105",
  ),
  "Educational Apps": makeVisual(
    edtechCampusBg,
    "Interactive Learning",
    "lime",
    "dots",
    "edtech-cap",
    "object-[center_30%] scale-100",
  ),
  "Healthcare Systems": makeVisual(
    healthcareMedBg,
    "Clinical Telemedicine",
    "rose",
    "waves",
    "med-pulse",
    "object-center scale-105",
  ),
  "Hotel Booking Systems": makeVisual(
    realEstateVillaBg,
    "Hospitality Suite",
    "gold",
    "grid",
    "hotel-arch",
    "object-[center_35%] scale-100",
  ),

  // Row 5
  "Restaurant Ordering": makeVisual(
    restaurantOrderBg,
    "Culinary & Kitchen POS",
    "orange",
    "diagonal",
    "menu-cloche",
    "object-center scale-105",
  ),
  "Taxi Apps": makeVisual(
    taxiMobilityBg,
    "Dispatch & Ride-Hail",
    "gold",
    "rings",
    "radar-route",
    "object-center scale-100",
  ),
  "FinTech Apps": makeVisual(
    fintechBankingBg,
    "Digital Wallets",
    "emerald",
    "circuit",
    "fintech-card",
    "object-[25%_center] scale-105",
  ),
  "Machine Learning": makeVisual(
    automationIotBg,
    "Custom ML Training",
    "fuchsia",
    "hex",
    "ml-matrix",
    "object-[center_25%] scale-105 hue-rotate-60",
  ),

  // Row 6
  "AI Chatbots": makeVisual(
    aiNeuralBg,
    "Conversational Agents",
    "violet",
    "waves",
    "chat-bubbles",
    "object-[80%_20%] scale-110 -hue-rotate-15",
  ),
  "GPS Tracking": makeVisual(
    logisticsSupplyBg,
    "Geofencing & Fleet",
    "orange",
    "rings",
    "radar-route",
    "object-[75%_40%] scale-105",
  ),
  "Business Software": makeVisual(
    workspaceBg,
    "Enterprise Operations",
    "silver",
    "grid",
    "saas-layers",
    "object-[25%_center] scale-105",
  ),
  "POS Systems": makeVisual(
    ecommerceLuxuryBg,
    "Retail Checkout",
    "gold",
    "scanlines",
    "fintech-card",
    "object-[80%_30%] scale-110 hue-rotate-30",
  ),

  // Row 7
  "School Management": makeVisual(
    edtechCampusBg,
    "Campus & Academic ERP",
    "sky",
    "grid",
    "edtech-cap",
    "object-[75%_65%] scale-110 -hue-rotate-30",
  ),
  "Banking Apps": makeVisual(
    fintechBankingBg,
    "Core Mobile Banking",
    "teal",
    "hex",
    "shield-vault",
    "object-[75%_45%] scale-110",
  ),
  "CRM Systems": makeVisual(
    webappDashboardBg,
    "Sales & Pipeline Ops",
    "cyan",
    "dots",
    "dashboard-bars",
    "object-[80%_25%] scale-110",
  ),
  "ERP Systems": makeVisual(
    aboutStackBg,
    "Resource Planning",
    "indigo",
    "circuit",
    "api-nodes",
    "object-[center_35%] scale-105",
  ),

  // Row 8
  "Image Recognition AI": makeVisual(
    videoTimelineBg,
    "Computer Vision OCR",
    "purple",
    "scanlines",
    "vision-iris",
    "object-[20%_40%] scale-110 hue-rotate-60",
  ),
  "Video Platforms": makeVisual(
    videoTimelineBg,
    "Broadcast & VOD",
    "crimson",
    "diagonal",
    "video-frame",
    "object-[80%_60%] scale-105",
  ),
  "Music Apps": makeVisual(
    audioStudioBg,
    "Hi-Res Audio Stream",
    "rose",
    "waves",
    "audio-wave",
    "object-[25%_30%] scale-105",
  ),
  "E-learning Platforms": makeVisual(
    aboutGlobalBg,
    "Cohort Academies",
    "emerald",
    "rings",
    "edtech-cap",
    "object-[30%_25%] scale-105",
  ),

  // Row 9
  "Booking Systems": makeVisual(
    realEstateVillaBg,
    "Scheduling & Reservations",
    "cyan",
    "dots",
    "calendar-slots",
    "object-[75%_25%] scale-110 hue-rotate-180",
  ),
  "Inventory Systems": makeVisual(
    logisticsSupplyBg,
    "Warehouse & SKU Control",
    "gold",
    "grid",
    "logistics-truck",
    "object-[20%_70%] scale-105",
  ),
  "Invoice Systems": makeVisual(
    fintechBankingBg,
    "Automated Billing",
    "teal",
    "diagonal",
    "fintech-card",
    "object-[50%_75%] scale-110 hue-rotate-15",
  ),
  "API Development": makeVisual(
    databaseServerBg,
    "REST & GraphQL Edge",
    "sky",
    "circuit",
    "api-nodes",
    "object-[25%_65%] scale-105",
  ),

  // Row 10
  "Automation Systems": makeVisual(
    automationIotBg,
    "Smart Workflows",
    "silver",
    "hex",
    "pipeline-gears",
    "object-[20%_30%] scale-105",
  ),
  "Digital Transformation": makeVisual(
    aboutStudioBg,
    "Legacy Modernization",
    "orange",
    "rings",
    "rocket-launch",
    "object-[80%_25%] scale-110",
  ),
  "QA & Testing": makeVisual(
    workspaceBg,
    "Automated Test Suites",
    "lime",
    "scanlines",
    "shield-vault",
    "object-[75%_70%] scale-110 hue-rotate-60",
  ),
  "SEO Optimization": makeVisual(
    websiteGymBg,
    "Organic Growth Search",
    "emerald",
    "waves",
    "browser-hero",
    "object-[80%_25%] scale-110 hue-rotate-30",
  ),

  // Row 11
  "App Maintenance": makeVisual(
    androidMobileBg,
    "SLA & Reliability",
    "orange",
    "dots",
    "pipeline-gears",
    "object-[80%_70%] scale-110 hue-rotate-90",
  ),
  "DevOps & CI/CD": makeVisual(
    databaseServerBg,
    "Infra Pipelines",
    "indigo",
    "grid",
    "cloud-cluster",
    "object-[50%_20%] scale-110",
  ),
  "Database Design": makeVisual(
    aboutStackBg,
    "Schema & Indexing",
    "cyan",
    "hex",
    "database-cylinder",
    "object-[75%_65%] scale-110",
  ),
  "Data Encryption": makeVisual(
    cyberCloudBg,
    "End-to-End Crypto",
    "crimson",
    "circuit",
    "shield-vault",
    "object-[80%_70%] scale-110 hue-rotate-180",
  ),

  // Row 12
  "Auth & Access Control": makeVisual(
    cyberCloudBg,
    "SSO, OAuth & RBAC",
    "gold",
    "diagonal",
    "biometric-print",
    "object-[20%_70%] scale-110 hue-rotate-90",
  ),
  "Biometric Auth": makeVisual(
    iosMobileBg,
    "Face ID & Passkeys",
    "cyan",
    "rings",
    "biometric-print",
    "object-[75%_75%] scale-110 hue-rotate-180",
  ),
  "IoT Applications": makeVisual(
    automationIotBg,
    "Telemetry & Edge",
    "violet",
    "waves",
    "neural-orb",
    "object-[80%_70%] scale-110",
  ),
  "Data Analytics": makeVisual(
    webappDashboardBg,
    "Predictive Telemetry",
    "sky",
    "dots",
    "dashboard-bars",
    "object-[50%_75%] scale-105",
  ),

  // Row 13
  "UI / UX Design": makeVisual(
    uiuxWireframeBg,
    "Interface Craft",
    "fuchsia",
    "grid",
    "uiux-bezier",
    "object-[75%_30%] scale-105",
  ),
  "Design Systems": makeVisual(
    brandingGoldBg,
    "Tokenized Libraries",
    "purple",
    "hex",
    "brand-palette",
    "object-[80%_75%] scale-110 hue-rotate-180",
  ),
  "Landing Pages": makeVisual(
    websiteGymBg,
    "Conversion Funnels",
    "orange",
    "diagonal",
    "browser-hero",
    "object-[20%_70%] scale-110 hue-rotate-[280deg]",
  ),
  "Photo Apps": makeVisual(
    videoTimelineBg,
    "Optics & Filters",
    "rose",
    "rings",
    "vision-iris",
    "object-[25%_75%] scale-110 hue-rotate-[240deg]",
  ),

  // Row 14
  "Voice Apps": makeVisual(
    audioStudioBg,
    "Speech & Synthesis",
    "emerald",
    "waves",
    "audio-wave",
    "object-[80%_70%] scale-110 hue-rotate-90",
  ),
  "Podcast Platforms": makeVisual(
    audioStudioBg,
    "Creator Distribution",
    "indigo",
    "dots",
    "audio-wave",
    "object-[20%_75%] scale-105 -hue-rotate-45",
  ),
  "Push Notification Systems": makeVisual(
    aboutStatusBg,
    "Segmented Messaging",
    "gold",
    "rings",
    "chat-bubbles",
    "object-[75%_70%] scale-110",
  ),
  "Email Systems": makeVisual(
    workspaceBg,
    "Transactional Delivery",
    "sky",
    "diagonal",
    "chat-bubbles",
    "object-[50%_20%] scale-110 -hue-rotate-30",
  ),

  // Row 15
  "Messaging Apps": makeVisual(
    iosMobileBg,
    "Realtime Chat E2EE",
    "teal",
    "circuit",
    "chat-bubbles",
    "object-[25%_20%] scale-105 hue-rotate-90",
  ),
  "Migration Services": makeVisual(
    databaseServerBg,
    "Zero-Downtime Sync",
    "violet",
    "hex",
    "database-cylinder",
    "object-[20%_25%] scale-110 hue-rotate-45",
  ),
  "Multi-language Support": makeVisual(
    aboutGlobalBg,
    "Global i18n & RTL",
    "cyan",
    "dots",
    "browser-hero",
    "object-[75%_65%] scale-110",
  ),
  "Performance Optimization": makeVisual(
    fitnessWearableBg,
    "Sub-100ms Tuning",
    "gold",
    "scanlines",
    "rocket-launch",
    "object-[20%_25%] scale-110 hue-rotate-45",
  ),

  // Row 16
  "Social Networks": makeVisual(
    gamingArcadeBg,
    "Community Feeds",
    "rose",
    "rings",
    "chat-bubbles",
    "object-[80%_75%] scale-110 hue-rotate-45",
  ),
  "Marketplace Apps": makeVisual(
    ecommerceLuxuryBg,
    "Multi-Vendor Hubs",
    "orange",
    "grid",
    "commerce-bag",
    "object-[20%_75%] scale-105 -hue-rotate-15",
  ),
  "Logistics Apps": makeVisual(
    logisticsSupplyBg,
    "Supply Chain Ops",
    "sky",
    "diagonal",
    "logistics-truck",
    "object-center scale-100",
  ),
  "Shopping Apps": makeVisual(
    androidMobileBg,
    "Native Retail M-Commerce",
    "rose",
    "dots",
    "commerce-bag",
    "object-[25%_75%] scale-110 hue-rotate-[220deg]",
  ),

  // Row 17
  "Payment Integration": makeVisual(
    fintechBankingBg,
    "Stripe & Multi-Rail Pay",
    "indigo",
    "circuit",
    "fintech-card",
    "object-[20%_20%] scale-105 -hue-rotate-30",
  ),
  "Subscription Billing": makeVisual(
    aboutGlobalBg,
    "Recurring SaaS Revenue",
    "emerald",
    "hex",
    "saas-layers",
    "object-[25%_75%] scale-110 hue-rotate-30",
  ),
  "Growth Engineering": makeVisual(
    aboutStatusBg,
    "Funnel Experiments",
    "lime",
    "waves",
    "rocket-launch",
    "object-[25%_30%] scale-105 hue-rotate-45",
  ),
  "BI & Reporting": makeVisual(
    webappDashboardBg,
    "Executive Intelligence",
    "fuchsia",
    "grid",
    "dashboard-bars",
    "object-[75%_75%] scale-110 hue-rotate-90",
  ),

  // Row 18
  "Web3 & Crypto": makeVisual(
    cyberCloudBg,
    "On-Chain Wallets",
    "gold",
    "hex",
    "crypto-chain",
    "object-[75%_20%] scale-110 hue-rotate-30",
  ),
  "AR / VR Experiences": makeVisual(
    aiNeuralBg,
    "Spatial Computing",
    "violet",
    "rings",
    "vision-iris",
    "object-[20%_75%] scale-110 hue-rotate-30",
  ),
  "Streaming Platforms": makeVisual(
    videoTimelineBg,
    "Adaptive OTT Video",
    "crimson",
    "scanlines",
    "video-frame",
    "object-center scale-100",
  ),
  "Fitness Apps": makeVisual(
    fitnessWearableBg,
    "Biometrics & Workouts",
    "orange",
    "waves",
    "fitness-rings",
    "object-center scale-100",
  ),

  // Row 19
  "Puzzle Games": makeVisual(
    gamingArcadeBg,
    "Casual Logic Loops",
    "purple",
    "dots",
    "puzzle-grid",
    "object-[20%_25%] scale-110 -hue-rotate-30",
  ),
  "Rewards & Loyalty": makeVisual(
    brandingGoldBg,
    "Tiered Retention",
    "rose",
    "rings",
    "trophy-badge",
    "object-[25%_25%] scale-110 -hue-rotate-30",
  ),
  "Content Management": makeVisual(
    uiuxWireframeBg,
    "Headless Editorial",
    "teal",
    "grid",
    "browser-hero",
    "object-[20%_75%] scale-110 hue-rotate-90",
  ),
  "News & Media Apps": makeVisual(
    aboutStudioBg,
    "Digital Publishing",
    "silver",
    "diagonal",
    "video-frame",
    "object-[25%_70%] scale-105",
  ),

  // Row 20
  "Real Estate Apps": makeVisual(
    realEstateVillaBg,
    "Proptech & Tours",
    "gold",
    "grid",
    "property-blueprint",
    "object-[20%_65%] scale-105",
  ),
  "HR & Recruitment": makeVisual(
    aboutStackBg,
    "Talent & Onboarding",
    "sky",
    "dots",
    "calendar-slots",
    "object-[20%_25%] scale-105",
  ),
  "Ad Tech Platforms": makeVisual(
    automationIotBg,
    "Programmatic Bidding",
    "crimson",
    "circuit",
    "radar-route",
    "object-[75%_25%] scale-110 -hue-rotate-45",
  ),
  "Marketing Automation": makeVisual(
    ecommerceLuxuryBg,
    "Lifecycle Campaigns",
    "fuchsia",
    "waves",
    "rocket-launch",
    "object-[75%_20%] scale-110 hue-rotate-[260deg]",
  ),
};

export function getServiceVisual(title: string): ServiceVisual {
  const exact = SERVICE_VISUAL_CATALOG[title];
  if (exact) return exact;

  // Deterministic keyword fallback for any dynamic future title
  const t = title.toLowerCase();
  if (t.includes("ai") || t.includes("machine")) return SERVICE_VISUAL_CATALOG["AI Applications"];
  if (t.includes("android")) return SERVICE_VISUAL_CATALOG["Android Apps"];
  if (t.includes("ios")) return SERVICE_VISUAL_CATALOG["iOS Apps"];
  if (t.includes("cloud") || t.includes("security")) return SERVICE_VISUAL_CATALOG["Cloud Systems"];
  if (t.includes("game")) return SERVICE_VISUAL_CATALOG["Game Development"];
  return SERVICE_VISUAL_CATALOG["Business Software"];
}
