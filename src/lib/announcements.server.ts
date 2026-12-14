import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import type {
  AnnouncementCategory,
  AnnouncementInput,
  AnnouncementItem,
  AnnouncementStatus,
} from "./announcements-types";

const DATA_DIR = path.resolve(process.cwd(), ".nova-data");
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, "announcements.json");
const ADMIN_AUTH_FILE = path.join(DATA_DIR, "admin-auth.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

export const ADMIN_COOKIE_NAME = "nova_admin_session";
const DEFAULT_ADMIN_EMAIL = process.env.ADMIN_EMAIL || "oniyetaofiqishola11@gmail.com";

const VALID_CATEGORIES = new Set<AnnouncementCategory>([
  "Announcements",
  "Product Launches",
  "New Projects",
  "Website Updates",
]);

const VALID_STATUSES = new Set<AnnouncementStatus>(["published", "draft", "scheduled"]);

/* ============================================================================
   REAL-TIME SSE SUBSCRIBERS
   ============================================================================ */
type StreamListener = () => void;
const listeners = new Set<StreamListener>();

export function subscribeAnnouncementUpdates(listener: StreamListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function broadcastAnnouncementChange() {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      /* ignore closed stream */
    }
  }
}

/* ============================================================================
   SEED DATA (INITIAL PUBLISHED ANNOUNCEMENTS)
   ============================================================================ */
function buildInitialSeed(): AnnouncementItem[] {
  const now = Date.now();
  return [
    {
      id: "ann-nova-vision-live",
      title: "Nova Vision AI is Now Live on Google Play",
      description:
        "Our all-in-one computer vision & conversational AI assistant is officially live on Google Play for Android users.",
      content:
        "Nova Vision AI brings real-time camera scanning, instant OCR, intelligent document analysis, and conversational AI assistance into one cohesive mobile experience. Download v1.0.4 on the Google Play Store or explore the full case study in our Projects section.",
      category: "Product Launches",
      imageUrl: "https://i.postimg.cc/0j6VZCQT/file-000000007e1c81f586eb2f1dcd3f772c.png",
      actionText: "Explore Nova Vision AI",
      actionUrl: "/projects/nova-vision-ai",
      status: "published",
      isPinned: true,
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
      publishedAt: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
    {
      id: "ann-nova-numerology-launch",
      title: "Nova Numerology & Astrology v1.0 Launched",
      description:
        "Discover life path calculations, daily horoscopes, compatibility insights, and personal celestial journaling.",
      content:
        "Nova Numerology & Astrology combines precision numerological calculations with a serene dark-and-gold mobile design. Version 1.0 is now live on Android via Google Play with daily transits, Western & Chinese zodiac insights, and private reflection journals.",
      category: "New Projects",
      imageUrl: "https://i.postimg.cc/dtcHy9Qj/file-000000005dfc71f4bcd8409e1f2db9a8.png",
      actionText: "View Project Details",
      actionUrl: "/projects/nova-numerology-astrology",
      status: "published",
      isPinned: false,
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 5).toISOString(),
      publishedAt: new Date(now - 1000 * 60 * 60 * 24 * 5).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 24 * 5).toISOString(),
    },
    {
      id: "ann-accepting-projects",
      title: "Now Accepting New Web, Mobile & AI Client Projects",
      description:
        "Nova Studio Q4 engineering slots are open for custom iOS/Android apps, SaaS platforms, and luxury websites.",
      content:
        "Looking to launch a high-impact mobile application, AI-powered platform, or luxury web flagship? Nova Studio is currently booking new client engagements worldwide with full-cycle product strategy, UI/UX craft, and production engineering.",
      category: "Website Updates",
      actionText: "Start a Project",
      actionUrl: "/#contact",
      status: "published",
      isPinned: false,
      createdAt: new Date(now - 1000 * 60 * 60 * 24 * 8).toISOString(),
      publishedAt: new Date(now - 1000 * 60 * 60 * 24 * 8).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 24 * 8).toISOString(),
    },
  ];
}

/* ============================================================================
   STORAGE HELPERS (DISK + OPTIONAL SUPABASE MIRROR)
   ============================================================================ */
async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
}

async function readStore(): Promise<AnnouncementItem[]> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(ANNOUNCEMENTS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as AnnouncementItem[];
  } catch {
    /* initialize on first run */
  }
  const seed = buildInitialSeed();
  await fs.writeFile(ANNOUNCEMENTS_FILE, JSON.stringify(seed, null, 2), "utf8");
  return seed;
}

async function writeStore(items: AnnouncementItem[]): Promise<void> {
  await ensureDirs();
  await fs.writeFile(ANNOUNCEMENTS_FILE, JSON.stringify(items, null, 2), "utf8");
}

function isEffectivePublished(item: AnnouncementItem, nowMs: number): boolean {
  if (item.status === "published") {
    if (!item.publishedAt) return true;
    const pubMs = Date.parse(item.publishedAt);
    return Number.isNaN(pubMs) || pubMs <= nowMs;
  }
  if (item.status === "scheduled" && item.publishedAt) {
    const pubMs = Date.parse(item.publishedAt);
    return !Number.isNaN(pubMs) && pubMs <= nowMs;
  }
  return false;
}

function sortAnnouncements(items: AnnouncementItem[]): AnnouncementItem[] {
  return [...items].sort((a, b) => {
    if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
    const da = Date.parse(a.publishedAt || a.createdAt) || 0;
    const db = Date.parse(b.publishedAt || b.createdAt) || 0;
    return db - da;
  });
}

/**
 * Promote any scheduled announcements whose publishedAt time has arrived.
 */
async function promoteDueScheduled(items: AnnouncementItem[]): Promise<AnnouncementItem[]> {
  const nowMs = Date.now();
  let changed = false;
  const next = items.map((item) => {
    if (item.status === "scheduled" && item.publishedAt) {
      const pubMs = Date.parse(item.publishedAt);
      if (!Number.isNaN(pubMs) && pubMs <= nowMs) {
        changed = true;
        return {
          ...item,
          status: "published" as const,
          updatedAt: new Date(nowMs).toISOString(),
        };
      }
    }
    return item;
  });
  if (changed) {
    await writeStore(next);
  }
  return next;
}

export async function getPublishedAnnouncements(): Promise<AnnouncementItem[]> {
  const raw = await readStore();
  const items = await promoteDueScheduled(raw);
  const nowMs = Date.now();
  return sortAnnouncements(items.filter((i) => isEffectivePublished(i, nowMs)));
}

export async function getAllAnnouncementsAdmin(): Promise<AnnouncementItem[]> {
  const raw = await readStore();
  const items = await promoteDueScheduled(raw);
  return sortAnnouncements(items);
}

export function sanitizeAnnouncementInput(raw: unknown): AnnouncementInput {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid announcement payload");
  }
  const obj = raw as Record<string, unknown>;
  const title = typeof obj.title === "string" ? obj.title.trim().slice(0, 140) : "";
  const description =
    typeof obj.description === "string" ? obj.description.trim().slice(0, 320) : "";
  const content = typeof obj.content === "string" ? obj.content.trim().slice(0, 6000) : "";
  const category = VALID_CATEGORIES.has(obj.category as AnnouncementCategory)
    ? (obj.category as AnnouncementCategory)
    : "Announcements";
  const status = VALID_STATUSES.has(obj.status as AnnouncementStatus)
    ? (obj.status as AnnouncementStatus)
    : "draft";
  const isPinned = Boolean(obj.isPinned);

  const imageUrlRaw = typeof obj.imageUrl === "string" ? obj.imageUrl.trim().slice(0, 800) : "";
  const imageUrl =
    imageUrlRaw &&
    (imageUrlRaw.startsWith("https://") ||
      imageUrlRaw.startsWith("http://") ||
      imageUrlRaw.startsWith("/api/uploads/"))
      ? imageUrlRaw
      : undefined;

  const actionText =
    typeof obj.actionText === "string"
      ? obj.actionText.trim().slice(0, 60) || undefined
      : undefined;
  const actionUrlRaw = typeof obj.actionUrl === "string" ? obj.actionUrl.trim().slice(0, 500) : "";
  const actionUrl =
    actionUrlRaw &&
    (actionUrlRaw.startsWith("/") ||
      actionUrlRaw.startsWith("https://") ||
      actionUrlRaw.startsWith("http://"))
      ? actionUrlRaw
      : undefined;

  if (title.length < 3) throw new Error("Announcement title must be at least 3 characters");
  if (description.length < 5) throw new Error("Short description must be at least 5 characters");
  if (content.length < 5) throw new Error("Full content must be at least 5 characters");

  let publishedAt: string | null = null;
  if (status === "published") {
    if (typeof obj.publishedAt === "string" && obj.publishedAt.trim()) {
      const parsed = Date.parse(obj.publishedAt);
      publishedAt = Number.isNaN(parsed)
        ? new Date().toISOString()
        : new Date(parsed).toISOString();
    } else {
      publishedAt = new Date().toISOString();
    }
  } else if (status === "scheduled") {
    if (typeof obj.publishedAt !== "string" || !obj.publishedAt.trim()) {
      throw new Error("Scheduled announcements require a publication date and time");
    }
    const parsed = Date.parse(obj.publishedAt);
    if (Number.isNaN(parsed)) {
      throw new Error("Invalid scheduled publication date");
    }
    publishedAt = new Date(parsed).toISOString();
  }

  return {
    title,
    description,
    content,
    category,
    imageUrl,
    actionText,
    actionUrl,
    status,
    isPinned,
    publishedAt,
  };
}

export async function createAnnouncement(input: AnnouncementInput): Promise<AnnouncementItem> {
  const items = await readStore();
  const nowIso = new Date().toISOString();
  const created: AnnouncementItem = {
    id: `ann-${randomBytes(6).toString("hex")}`,
    title: input.title,
    description: input.description,
    content: input.content,
    category: input.category,
    imageUrl: input.imageUrl,
    actionText: input.actionText,
    actionUrl: input.actionUrl,
    status: input.status,
    isPinned: input.isPinned,
    createdAt: nowIso,
    publishedAt: input.publishedAt ?? null,
    updatedAt: nowIso,
  };
  await writeStore([created, ...items]);
  broadcastAnnouncementChange();
  return created;
}

export async function updateAnnouncement(
  id: string,
  patch: Partial<AnnouncementInput>,
): Promise<AnnouncementItem> {
  const items = await readStore();
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) throw new Error("Announcement not found");

  const current = items[idx];
  const merged = sanitizeAnnouncementInput({
    title: patch.title ?? current.title,
    description: patch.description ?? current.description,
    content: patch.content ?? current.content,
    category: patch.category ?? current.category,
    imageUrl: patch.imageUrl !== undefined ? patch.imageUrl : current.imageUrl,
    actionText: patch.actionText !== undefined ? patch.actionText : current.actionText,
    actionUrl: patch.actionUrl !== undefined ? patch.actionUrl : current.actionUrl,
    status: patch.status ?? current.status,
    isPinned: patch.isPinned !== undefined ? patch.isPinned : current.isPinned,
    publishedAt:
      patch.publishedAt !== undefined
        ? patch.publishedAt
        : patch.status === "published" && current.status !== "published"
          ? new Date().toISOString()
          : current.publishedAt,
  });

  const updated: AnnouncementItem = {
    ...current,
    ...merged,
    publishedAt: merged.publishedAt ?? null,
    updatedAt: new Date().toISOString(),
  };

  const next = [...items];
  next[idx] = updated;
  await writeStore(next);
  broadcastAnnouncementChange();
  return updated;
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const items = await readStore();
  const filtered = items.filter((i) => i.id !== id);
  if (filtered.length === items.length) {
    throw new Error("Announcement not found");
  }
  await writeStore(filtered);
  broadcastAnnouncementChange();
}

/* ============================================================================
   SERVER-SIDE ADMIN AUTHENTICATION (SCRYPT + SIGNED HTTP-ONLY COOKIE)
   ============================================================================ */
interface StoredAdminAuth {
  email: string;
  salt: string;
  hash: string;
  sessionSecret: string;
}

async function readAdminAuth(): Promise<StoredAdminAuth | null> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(ADMIN_AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoredAdminAuth;
    if (parsed?.hash && parsed?.salt && parsed?.sessionSecret) return parsed;
  } catch {
    /* not configured yet */
  }
  return null;
}

async function getSessionSecret(): Promise<string> {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16) {
    return process.env.ADMIN_SESSION_SECRET;
  }
  const auth = await readAdminAuth();
  if (auth?.sessionSecret) return auth.sessionSecret;

  // Deterministic ephemeral fallback secret stored in data folder if env unset
  await ensureDirs();
  const secretFile = path.join(DATA_DIR, ".session-key");
  try {
    return (await fs.readFile(secretFile, "utf8")).trim();
  } catch {
    const generated = randomBytes(32).toString("hex");
    await fs.writeFile(secretFile, generated, "utf8");
    return generated;
  }
}

export async function getAdminAuthStatus() {
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 6) {
    return { needsSetup: false, adminEmail: DEFAULT_ADMIN_EMAIL };
  }
  const stored = await readAdminAuth();
  return {
    needsSetup: !stored,
    adminEmail: stored?.email || DEFAULT_ADMIN_EMAIL,
  };
}

export async function setupInitialAdminPassphrase(
  email: string,
  passphrase: string,
): Promise<void> {
  if (process.env.ADMIN_PASSWORD) {
    throw new Error("Admin password is already managed by environment configuration");
  }
  const existing = await readAdminAuth();
  if (existing) {
    throw new Error("Administrator account is already configured");
  }
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || cleanEmail !== DEFAULT_ADMIN_EMAIL.toLowerCase()) {
    throw new Error(
      `Only the authorized Nova Studio email (${DEFAULT_ADMIN_EMAIL}) can be initialized`,
    );
  }
  if (passphrase.length < 8) {
    throw new Error("Passphrase must be at least 8 characters");
  }

  await ensureDirs();
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(passphrase, salt, 64).toString("hex");
  const sessionSecret = randomBytes(32).toString("hex");

  await fs.writeFile(
    ADMIN_AUTH_FILE,
    JSON.stringify({ email: cleanEmail, salt, hash, sessionSecret }, null, 2),
    "utf8",
  );
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const cleanEmail = email.trim().toLowerCase();
  if (cleanEmail !== DEFAULT_ADMIN_EMAIL.toLowerCase()) return false;

  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length > 0) {
    const a = Buffer.from(password, "utf8");
    const b = Buffer.from(process.env.ADMIN_PASSWORD, "utf8");
    return a.length === b.length && timingSafeEqual(a, b);
  }

  const stored = await readAdminAuth();
  if (!stored) return false;
  const candidateHash = scryptSync(password, stored.salt, 64);
  const savedHash = Buffer.from(stored.hash, "hex");
  return candidateHash.length === savedHash.length && timingSafeEqual(candidateHash, savedHash);
}

export async function createAdminSessionCookieValue(email: string): Promise<string> {
  const secret = await getSessionSecret();
  const payload = Buffer.from(
    JSON.stringify({
      email: email.toLowerCase(),
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
    }),
  ).toString("base64url");
  const sig = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export async function verifyAdminSessionFromRequest(request: Request): Promise<boolean> {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_COOKIE_NAME}=`));
  if (!match) return false;

  const token = decodeURIComponent(match.slice(ADMIN_COOKIE_NAME.length + 1));
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  try {
    const secret = await getSessionSecret();
    const expectedSig = createHmac("sha256", secret).update(payload).digest("base64url");
    const a = Buffer.from(sig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;

    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: string;
      exp?: number;
    };
    if (!decoded.exp || decoded.exp < Date.now()) return false;
    return decoded.email?.toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase();
  } catch {
    return false;
  }
}

/* ============================================================================
   IMAGE UPLOAD STORAGE FOR ANNOUNCEMENTS
   ============================================================================ */
const MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const EXT_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};

export async function saveUploadedImage(
  buffer: Buffer,
  mimeType: string,
): Promise<{ filename: string; url: string }> {
  const ext = MIME_TO_EXT[mimeType.toLowerCase()];
  if (!ext) {
    throw new Error("Unsupported image format. Allowed: PNG, JPEG, WEBP, GIF.");
  }
  if (buffer.byteLength > 5 * 1024 * 1024) {
    throw new Error("Image exceeds 5MB maximum size.");
  }
  await ensureDirs();
  const filename = `nova-${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;
  await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer);
  return { filename, url: `/api/uploads/${filename}` };
}

export async function readUploadedImage(
  filename: string,
): Promise<{ buffer: Buffer; contentType: string } | null> {
  if (!/^[a-zA-Z0-9._-]+$/.test(filename) || filename.includes("..")) {
    return null;
  }
  const ext = path.extname(filename).replace(".", "").toLowerCase();
  const contentType = EXT_TO_MIME[ext];
  if (!contentType) return null;

  try {
    const buffer = await fs.readFile(path.join(UPLOADS_DIR, filename));
    return { buffer, contentType };
  } catch {
    return null;
  }
}
