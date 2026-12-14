import usersBg from "@/assets/images/stat_users_bg_1786912827425.jpg";
import downloadsBg from "@/assets/images/stat_downloads_bg_1786912840719.jpg";
import ratingBg from "@/assets/images/stat_rating_bg_1786912851296.jpg";
import spinsBg from "@/assets/images/stat_spins_bg_1786912863257.jpg";
import levelsBg from "@/assets/images/stat_levels_bg_1786912872806.jpg";
import gamesBg from "@/assets/images/stat_games_bg_1786912882792.jpg";

import perfDownloadsBg from "@/assets/images/perf_downloads_bg_1786915291768.jpg";
import perfRatingBg from "@/assets/images/perf_rating_bg_1786915302093.jpg";
import perfStabilityBg from "@/assets/images/perf_stability_bg_1786915312208.jpg";
import perfMaintainedBg from "@/assets/images/perf_maintained_bg_1786915322310.jpg";

export type ProjectStatus = "Live" | "Beta" | "Completed" | "Coming Soon";

export type ProjectStat = {
  label: string;
  value: string;
  backgroundImage?: string;
};
export type ProcessStep = { title: string; body: string };

export type Project = {
  slug: string;
  title: string;
  cat: string;
  tag: string;
  short: string;
  overview: string;
  status: ProjectStatus;
  platform: string;
  category: string;
  version: string;
  image: string;
  icon?: string;
  featureGraphic?: string;
  reviewNotice?: string;
  screenshots: string[];
  features: string[];
  technologies: string[];
  stats: ProjectStat[];
  process: ProcessStep[];
  challenges: { title: string; body: string }[];
  liveDemo?: string;
  website?: string;
  download?: string;
};

const defaultProcess: ProcessStep[] = [
  {
    title: "Ideation",
    body: "Discovery, market research, and product framing to lock the core value proposition.",
  },
  {
    title: "Design",
    body: "Wireframes, UX flows, and a premium UI system with motion, color, and brand alignment.",
  },
  {
    title: "Development",
    body: "Clean, modular code with reusable components, performant rendering, and scalable architecture.",
  },
  {
    title: "Testing",
    body: "Manual QA, device testing, and automated checks across screen sizes and OS versions.",
  },
  {
    title: "Deployment",
    body: "Play Store release, monitoring, crash reporting, and analytics wiring from day one.",
  },
  {
    title: "Iteration",
    body: "Data-driven updates, A/B tested features, and continuous polish based on user behavior.",
  },
];

export const projects: Project[] = [
  {
    slug: "nova-vision-ai",
    title: "Nova Vision AI",
    cat: "AI & Mobile Apps",
    tag: "Live on Google Play",
    status: "Live",
    short:
      "All-in-one AI vision assistant powered by advanced visual recognition, smart document scanning, real-time object detection, and conversational intelligence.",
    overview:
      "Nova Vision AI is an all-in-one intelligent assistant officially published and live on the Google Play Store. It is engineered to transform daily productivity, learning, and creative problem solving by fusing state-of-the-art computer vision models with conversational artificial intelligence. From analyzing complex documents, scanning objects in real time, translating visuals, and answering nuanced questions, Nova Vision AI delivers lightning-fast, high-precision results packaged in an intuitive, premium mobile interface.",
    image: "https://i.postimg.cc/LX8CgSMj/play-store-512.png",
    icon: "https://i.postimg.cc/LX8CgSMj/play-store-512.png",
    featureGraphic: "https://i.postimg.cc/0j6VZCQT/file-000000007e1c81f586eb2f1dcd3f772c.png",
    screenshots: [
      "https://i.postimg.cc/QCBfSqCj/01-1000666745-google-phone.png",
      "https://i.postimg.cc/d375n93K/02-1000666746-google-phone.png",
      "https://i.postimg.cc/x8k6gP8j/file-00000000db7081f4b0469738eb2c3530.png",
      "https://i.postimg.cc/6q7Mzhq2/06-1000666751-google-phone.png",
      "https://i.postimg.cc/NFWpnr2r/08-1000668260-google-phone.png",
      "https://i.postimg.cc/PJB278vM/07-1000666754-apple-iphone-69-1290x2796.png",
      "https://i.postimg.cc/kGkfHtRv/09-1000668262-apple-iphone-69-1290x2796-split-1.png",
      "https://i.postimg.cc/hvHpY7Qr/09-1000668262-apple-iphone-69-1290x2796-split-2.png",
    ],
    features: [
      "Smart Camera Scanner & Instant OCR",
      "Real-Time Object & Scene Recognition",
      "Conversational AI Chat Assistant",
      "Document, Receipt & Invoice Analysis",
      "High-Resolution Visual Query Engine",
      "Personalized User Intelligence Profiles",
      "Lightning-Fast On-Device & Cloud AI",
      "Sleek Dark Theme with Luxury Gold Styling",
    ],
    technologies: [
      "Flutter",
      "Dart",
      "Computer Vision",
      "Google Gemini AI",
      "Firebase",
      "Google Play Services",
    ],
    platform: "Android",
    category: "AI & Mobile Apps",
    version: "1.0.4",
    stats: [
      { label: "Google Play Status", value: "Live", backgroundImage: perfMaintainedBg },
      { label: "App Rating", value: "5.0 ★", backgroundImage: perfRatingBg },
      { label: "Crash-Free Users", value: "99.9%", backgroundImage: perfStabilityBg },
      { label: "Global Reach", value: "Available", backgroundImage: perfDownloadsBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Sub-second camera OCR and vision latency",
        body: "Engineered on-device image preprocessing pipelines that compress and optimize camera frames before passing to vision neural networks, delivering sub-second visual answers.",
      },
      {
        title: "Intuitive multimodal UX",
        body: "Constructed a unified interface allowing users to seamlessly transition between live camera view, text chat, document gallery, and saved knowledge history.",
      },
    ],
    download: "https://play.google.com/store/apps/details?id=novavision.ai",
  },
  {
    slug: "game-zone",
    title: "Game Zone",
    cat: "Games",
    tag: "Coming Soon",
    status: "Coming Soon",
    short:
      "An all-in-one gaming and entertainment hub featuring instant-play arcade games, puzzles, reward systems, and social leaderboards.",
    overview:
      "Game Zone is an upcoming mobile gaming destination currently under official review on the Google Play Store. Designed to bring instant entertainment to players of all ages, Game Zone curates a rich universe of arcade challenges, brain-teasing puzzles, interactive reward systems, and community leaderboards. Players enjoy lightning-fast game loading, synchronized progress, achievements, and rewarding daily quests.",
    image: "https://i.postimg.cc/kgS2QRyQ/file-0000000071c881f4bb5e632ea842a529.png",
    icon: "https://i.postimg.cc/kgS2QRyQ/file-0000000071c881f4bb5e632ea842a529.png",
    featureGraphic: "https://i.postimg.cc/HkMrw8tQ/file-00000000c590824680af0f3b2ad54f51.png",
    reviewNotice:
      "Game Zone is currently under review on Google Play. Stay tuned for its official release.",
    screenshots: [
      "https://i.postimg.cc/2SW1QLxB/file-00000000a6e481f4a0c3961080071a99.png",
      "https://i.postimg.cc/NjXK62x7/file-00000000a0108210aed2b24f725efc75.png",
      "https://i.postimg.cc/RZtW7JTg/file-00000000f1d081f48ad69411dec40354.png",
      "https://i.postimg.cc/CKHdtytW/file-000000008f6881f4b28672e8a24d7189.png",
      "https://i.postimg.cc/ZqF0gkgG/file-0000000003e881f4a1b3d62d7953734c.png",
      "https://i.postimg.cc/mrNhqxqq/file-0000000034948212b3470604f9998d6a.png",
      "https://i.postimg.cc/Dzgy6r43/file-00000000b76481f48c015a052007f5cc.png",
    ],
    features: [
      "Multi-Game Instant Launcher",
      "Arcade, Puzzle & Skill Mini-Games",
      "Player Progression & Tiered Rewards",
      "Community Leaderboards & Badges",
      "Daily Check-In Bonuses & Quests",
      "Low Latency 60fps Mobile Rendering",
      "Cloud-Synced Achievements & Inventory",
      "Dark Aesthetic with Luxury Gold Accents",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Game Services", "AdMob"],
    platform: "Android",
    category: "Games",
    version: "1.0.0 (Review)",
    stats: [
      { label: "Release Status", value: "Coming Soon", backgroundImage: perfDownloadsBg },
      { label: "Google Play Review", value: "In Progress", backgroundImage: perfMaintainedBg },
      { label: "Game Library", value: "Multi-Game", backgroundImage: gamesBg },
      { label: "Target Platform", value: "Google Play", backgroundImage: perfStabilityBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Dynamic asset isolation",
        body: "Engineered an on-demand asset loading architecture that isolates each mini-game's assets, keeping the initial APK download size tiny while expanding seamlessly.",
      },
      {
        title: "Cross-game leaderboard synchronization",
        body: "Designed unified player profiles with tamper-resistant local cache and real-time cloud sync for high scores and level progression.",
      },
    ],
  },
  {
    slug: "nova-numerology-astrology",
    title: "Nova Numerology & Astrology",
    cat: "Mobile Apps",
    tag: "Just Launched",
    status: "Live",
    short:
      "Discover the hidden meaning behind your numbers and stars, and begin your journey toward greater self-discovery, guidance, and destiny.",
    overview:
      "Nova Numerology & Astrology combines ancient wisdom and modern mobile engineering to help users uncover the hidden meanings behind their numbers and cosmic signs. Through personalized life path calculations, daily horoscopes, Western and Chinese zodiac wisdom, compatibility analysis, and private journaling tools, the application offers an empowering daily guide for self-discovery, personal growth, and destiny alignment.",
    image: "https://i.postimg.cc/dtcHy9Qj/file-000000005dfc71f4bcd8409e1f2db9a8.png",
    icon: "https://i.postimg.cc/dtcHy9Qj/file-000000005dfc71f4bcd8409e1f2db9a8.png",
    featureGraphic: "https://i.postimg.cc/m2RM2Msd/file-00000000f774821095a999f925b33fec.png",
    screenshots: [
      "https://i.postimg.cc/T1JT6mkF/file-0000000078e48210b3782d7c26a11a85.png",
      "https://i.postimg.cc/x829hgPR/file-000000003b08820a8d3c315dfa777550.png",
      "https://i.postimg.cc/0j09smtp/file-00000000507c81f4877a610eaedfdadf.png",
      "https://i.postimg.cc/wMQ9pJW5/file-00000000290c81f4a87513c648dc2833.png",
      "https://i.postimg.cc/brhqWLRH/file-0000000059188210bd1baeb3047bd827.png",
      "https://i.postimg.cc/tJN9jPrL/file-000000007a288246a252eb56c51292d4.png",
    ],
    features: [
      "Life Path Number & Core Numerology Insights",
      "Daily Horoscope & Celestial Transits",
      "Western Zodiac & Chinese Zodiac Profiles",
      "Personalized Astrological Readings",
      "Relationship & Compatibility Insights",
      "Lucky Days, Numbers & Cosmic Timing",
      "Personal Journal with Mood & Reflection Tracking",
      "Reading History & Saved Favorites",
      "Personal Goals & Self-Discovery Milestones",
      "Comprehensive Astrology & Numerology Guidance",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Google Play Services", "Clean Architecture"],
    platform: "Android",
    category: "Mobile Apps",
    version: "1.0",
    stats: [
      { label: "Downloads", value: "50+", backgroundImage: perfDownloadsBg },
      { label: "App Rating", value: "5.0 ★", backgroundImage: perfRatingBg },
      { label: "Crash-Free Users", value: "99.9%", backgroundImage: perfStabilityBg },
      { label: "Status", value: "Live & Maintained", backgroundImage: perfMaintainedBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Deterministic celestial & numerological engine",
        body: "Engineered high-accuracy astrological and numerological calculation algorithms that compute charts and daily readings on-device with optimal speed.",
      },
      {
        title: "Serene celestial user experience",
        body: "Designed an ethereal, cosmic dark interface with gold celestial accents, intuitive reading flows, and secure local storage for personal reflections and journals.",
      },
    ],
    download: "https://play.google.com/store/apps/details?id=com.novastudio.astrology",
  },
  {
    slug: "nova-memory",
    title: "Nova Memory",
    cat: "Educational Apps",
    tag: "Launched",
    status: "Live",
    short:
      "Brain training & memory challenge with emoji matching, quizzes, and hundreds of levels.",
    overview:
      "Nova Memory is a fun and educational memory training application featuring emoji matching, quizzes, and hundreds of levels designed to improve focus, memory, and cognitive skills. Built for daily engagement with a polished, premium interface, smooth progression curves, and reward loops that keep users coming back.",
    image: "https://i.postimg.cc/wv8CLyhM/file-00000000c12471f4bff06cbcb19655b0.png",
    screenshots: [
      "https://i.postimg.cc/vZw9DKmh/IMG-20260121-222203.png",
      "https://i.postimg.cc/wj5NNkyx/file-00000000f48071f5803abf3161aef07d.png",
      "https://i.postimg.cc/Z5PNNLBx/file-0000000073507246aa9b8b1eb3762d95.png",
      "https://i.postimg.cc/vZ7nnvgx/IMG-20260121-235259.png",
      "https://i.postimg.cc/7Z1zzNGL/IMG-20260121-234817.png",
      "https://i.postimg.cc/Dz2XPbLG/file-000000006c3871f497fcb1e5c3ee0824.png",
    ],
    features: [
      "Hundreds of progressive memory levels",
      "Emoji matching mini-games",
      "Quiz mode with timed challenges",
      "Daily streaks & cognitive scoring",
      "Cloud-synced progress",
      "Beautiful, distraction-free UI",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Google Play Services", "AdMob"],
    platform: "Android",
    category: "Game",
    version: "9.3",
    stats: [
      { label: "Total Users", value: "50+", backgroundImage: usersBg },
      { label: "Downloads", value: "50+", backgroundImage: downloadsBg },
      { label: "App Rating", value: "2.2★", backgroundImage: ratingBg },
      { label: "Levels", value: "60+", backgroundImage: levelsBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Smooth performance at scale",
        body: "Designed an asset-streaming pipeline so hundreds of levels load instantly on low-end Android devices.",
      },
      {
        title: "Daily retention",
        body: "Engineered streaks, daily challenges, and reward loops that lifted Day-7 retention significantly.",
      },
    ],
    download: "https://play.google.com/store/apps/details?id=nova.memory",
  },
  {
    slug: "nova-spin",
    title: "Nova Spin",
    cat: "Mobile Apps",
    tag: "Live",
    status: "Live",
    short:
      "Interactive rewards & spin experience with achievements, in-app rewards, and social sharing.",
    overview:
      "Nova Spin is an engaging spin-based mobile application where users enjoy interactive gameplay, unlock achievements, earn in-app rewards, and share their progress with friends. The product blends premium visual polish with addictive gameplay loops and a frictionless reward system.",
    image: "https://i.postimg.cc/SskZmW6v/file-00000000a0cc71f480aa0e9ce2357b9f.png",
    featureGraphic: "https://i.postimg.cc/90XWsc6t/file-00000000696871f490027edc3d3a6164.jpg",
    screenshots: [
      "https://i.postimg.cc/9fLX4GCh/file-000000001d70724696a7a2585147a3bc.png",
      "https://i.postimg.cc/Vvqkk2Nr/Screenshot-20261119-222844.jpg",
      "https://i.postimg.cc/HL6WJQdk/file-00000000cca071f4afdeb2b411f78fa0.png",
      "https://i.postimg.cc/MTX61vp2/file-00000000f0e0720a91bbf218204ba514.png",
      "https://i.postimg.cc/qRgJ2zvH/file-00000000135471f4bc4605eea200f48b.png",
      "https://i.postimg.cc/HxjYbVkT/file-00000000a58871f4ae2c7e0c33cd89c2.png",
      "https://i.postimg.cc/V65fXdk8/file-00000000d8fc71f4a61e2cca145eacea.png",
    ],
    features: [
      "Animated spin wheel with prize mechanics",
      "Achievements & unlockable badges",
      "In-app rewards & coin economy",
      "Daily missions and bonuses",
      "Friend invites & social sharing",
      "Optimized for buttery-smooth animation",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Cloud Functions", "AdMob"],
    platform: "Android",
    category: "Game",
    version: "5.2",
    stats: [
      { label: "Total Users", value: "50+", backgroundImage: usersBg },
      { label: "Downloads", value: "50+", backgroundImage: downloadsBg },
      { label: "App Rating", value: "2.2★", backgroundImage: ratingBg },
      { label: "Daily Spins", value: "100+", backgroundImage: spinsBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Provably-fair spin engine",
        body: "Implemented a server-validated randomness layer to keep rewards fair while preserving the thrill of the spin.",
      },
      {
        title: "Animation performance",
        body: "Hand-tuned the spin physics and easing to hit 60fps across mid-tier Android hardware.",
      },
    ],
    download: "https://play.google.com/store/apps/details?id=novaspin.aplicajn",
  },
  {
    slug: "nova-play",
    title: "Nova Play",
    cat: "Mobile Apps",
    tag: "Flagship",
    status: "Live",
    short: "All-in-one entertainment platform with mini games, puzzles, and challenges.",
    overview:
      "Nova Play is a feature-rich mobile gaming app offering a collection of fun mini-games, puzzles, and challenges designed to deliver engaging entertainment and a smooth user experience. A modular launcher architecture makes it easy to ship new games without compromising the core experience.",
    image: "https://i.postimg.cc/fy2PZXFn/file-00000000de1471f4869d977f909653a6.png",
    featureGraphic: "https://i.postimg.cc/mZ1VF7KL/file-00000000557072468a965c406562f3a9.png",
    screenshots: [
      "https://i.postimg.cc/bwsf6Khj/file-00000000715c71f480408ec4c21112b1.png",
      "https://i.postimg.cc/W1hc9QP9/file-00000000e0c471f48946f8bf698183de.png",
      "https://i.postimg.cc/VkdP738P/file-00000000eb8071f4beaa164b9085285e.png",
      "https://i.postimg.cc/htfRCHqw/file-00000000795c720a907292c0818d3850-(1).png",
      "https://i.postimg.cc/FH7XP2QW/file-0000000051fc7246811c96a4eb30158b.png",
      "https://i.postimg.cc/t4wQ82X8/file-000000009ca07246b6b7cd0b416352cc.png",
      "https://i.postimg.cc/QdHZ6R3D/IMG-20251117-095725.png",
      "https://i.postimg.cc/dVpPg4sK/file-000000007c5c71f4a3042da61af41f82.png",
    ],
    features: [
      "Curated library of mini-games",
      "Puzzles, arcade and challenge modes",
      "Cross-game leaderboards",
      "Unified profile & achievements",
      "Offline-capable gameplay",
      "Premium dark UI with gold accents",
    ],
    technologies: ["Flutter", "Dart", "Firebase", "Game Services", "AdMob"],
    platform: "Android",
    category: "Game",
    version: "9.3",
    stats: [
      { label: "Total Users", value: "50+", backgroundImage: usersBg },
      { label: "Downloads", value: "100+", backgroundImage: downloadsBg },
      { label: "App Rating", value: "2.4★", backgroundImage: ratingBg },
      { label: "Mini Games", value: "25+", backgroundImage: gamesBg },
    ],
    process: defaultProcess,
    challenges: [
      {
        title: "Modular game architecture",
        body: "Built a plug-in style architecture so new mini-games can be shipped as isolated modules without app-wide regressions.",
      },
      {
        title: "Install size optimization",
        body: "Used dynamic asset delivery to keep the base install lean while supporting a large catalog of games.",
      },
    ],
    download: "https://play.google.com/store/apps/details?id=novaplay.aplicwoo",
  },
];

export const globalProjectPerformance: ProjectStat[] = [
  { label: "TOTAL DOWNLOADS", value: "1K+", backgroundImage: perfDownloadsBg },
  { label: "AVERAGE RATING", value: "4.8 ★", backgroundImage: perfRatingBg },
  { label: "CRASH-FREE USERS", value: "99.9%", backgroundImage: perfStabilityBg },
  { label: "LIVE & MAINTAINED", value: "92%", backgroundImage: perfMaintainedBg },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
