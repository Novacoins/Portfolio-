import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  FileText,
  ImagePlus,
  Lock,
  LogOut,
  Pin,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { useNotifications } from "@/components/notifications/NotificationsContext";
import { formatAnnouncementDate } from "@/components/notifications/NotificationCenterPanel";
import {
  ANNOUNCEMENT_CATEGORIES,
  type AdminSessionState,
  type AnnouncementCategory,
  type AnnouncementItem,
  type AnnouncementStatus,
} from "@/lib/announcements-types";

export const Route = createFileRoute("/admin/announcements")({
  head: () => ({
    meta: [
      { title: "Announcement Admin — Nova Studio" },
      {
        name: "description",
        content: "Private administrator dashboard for managing Nova Studio announcements.",
      },
    ],
  }),
  component: AdminAnnouncementsPage,
});

interface FormState {
  id: string | null;
  title: string;
  description: string;
  content: string;
  category: AnnouncementCategory;
  imageUrl: string;
  actionText: string;
  actionUrl: string;
  status: AnnouncementStatus;
  isPinned: boolean;
  publishedAtLocal: string;
}

const EMPTY_FORM: FormState = {
  id: null,
  title: "",
  description: "",
  content: "",
  category: "Announcements",
  imageUrl: "",
  actionText: "",
  actionUrl: "",
  status: "published",
  isPinned: false,
  publishedAtLocal: "",
};

function toLocalDatetimeValue(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function broadcastChange() {
  if (typeof window !== "undefined" && "BroadcastChannel" in window) {
    const ch = new BroadcastChannel("nova_announcements_channel");
    ch.postMessage({ type: "updated" });
    ch.close();
  }
}

function AdminAnnouncementsPage() {
  const { refreshAnnouncements } = useNotifications();

  const [session, setSession] = useState<AdminSessionState | null>(null);
  const [authEmail, setAuthEmail] = useState("oniyetaofiqishola11@gmail.com");
  const [authPassword, setAuthPassword] = useState("");
  const [authConfirmPassword, setAuthConfirmPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [statusFilter, setStatusFilter] = useState<"all" | AnnouncementStatus | "pinned">("all");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  const loadSession = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/session", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as AdminSessionState;
      setSession(data);
      if (data.adminEmail) setAuthEmail(data.adminEmail);
    } catch {
      /* ignore */
    }
  }, []);

  const loadAdminAnnouncements = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/admin/announcements", { cache: "no-store" });
      if (res.status === 401) {
        setSession((s) => (s ? { ...s, authenticated: false } : null));
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { announcements?: AnnouncementItem[] };
      if (Array.isArray(data.announcements)) {
        setItems(data.announcements);
      }
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    void loadSession();
  }, [loadSession]);

  useEffect(() => {
    if (session?.authenticated) {
      void loadAdminAnnouncements();
    }
  }, [session?.authenticated, loadAdminAnnouncements]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    if (session?.needsSetup && authPassword !== authConfirmPassword) {
      setAuthError("Passphrases do not match.");
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: authEmail,
          password: authPassword,
          mode: session?.needsSetup ? "setup" : "login",
        }),
      });
      const data = (await res.json()) as AdminSessionState & { error?: string };
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
        return;
      }
      setSession(data);
      setAuthPassword("");
      setAuthConfirmPassword("");
    } catch {
      setAuthError("Unable to reach authentication service.");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setSession((s) => (s ? { ...s, authenticated: false } : null));
    setItems([]);
  };

  const handleImageUpload = async (file: File | null) => {
    if (!file) return;
    setUploadingImage(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setFeedback({ type: "err", msg: data.error || "Image upload failed" });
        return;
      }
      setForm((prev) => ({ ...prev, imageUrl: data.url || "" }));
      setFeedback({ type: "ok", msg: "Cover image uploaded cleanly." });
    } catch {
      setFeedback({ type: "err", msg: "Image upload failed." });
    } finally {
      setUploadingImage(false);
    }
  };

  const submitAnnouncement = async (overrideStatus?: AnnouncementStatus) => {
    setFeedback(null);
    const targetStatus = overrideStatus ?? form.status;

    let publishedAt: string | null = null;
    if (targetStatus === "published") {
      publishedAt = form.publishedAtLocal
        ? new Date(form.publishedAtLocal).toISOString()
        : new Date().toISOString();
    } else if (targetStatus === "scheduled") {
      if (!form.publishedAtLocal) {
        setFeedback({
          type: "err",
          msg: "Please pick a future date and time to schedule publication.",
        });
        return;
      }
      publishedAt = new Date(form.publishedAtLocal).toISOString();
    }

    setSaving(true);
    try {
      const payload = {
        ...(form.id ? { id: form.id } : {}),
        title: form.title,
        description: form.description,
        content: form.content,
        category: form.category,
        imageUrl: form.imageUrl || undefined,
        actionText: form.actionText || undefined,
        actionUrl: form.actionUrl || undefined,
        status: targetStatus,
        isPinned: form.isPinned,
        publishedAt,
      };

      const res = await fetch("/api/admin/announcements", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setFeedback({ type: "err", msg: data.error || "Failed to save announcement." });
        return;
      }

      setFeedback({
        type: "ok",
        msg:
          targetStatus === "published"
            ? form.id
              ? "Announcement updated & published live!"
              : "Announcement published live to visitors!"
            : targetStatus === "scheduled"
              ? "Announcement scheduled cleanly."
              : "Saved privately as draft.",
      });
      setForm(EMPTY_FORM);
      await loadAdminAnnouncements();
      await refreshAnnouncements();
      broadcastChange();
    } catch {
      setFeedback({ type: "err", msg: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item: AnnouncementItem) => {
    setForm({
      id: item.id,
      title: item.title,
      description: item.description,
      content: item.content,
      category: item.category,
      imageUrl: item.imageUrl || "",
      actionText: item.actionText || "",
      actionUrl: item.actionUrl || "",
      status: item.status,
      isPinned: item.isPinned,
      publishedAtLocal: toLocalDatetimeValue(item.publishedAt),
    });
    setShowPreview(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickTogglePin = async (item: AnnouncementItem) => {
    const res = await fetch("/api/admin/announcements", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, isPinned: !item.isPinned }),
    });
    if (res.ok) {
      await loadAdminAnnouncements();
      await refreshAnnouncements();
      broadcastChange();
    }
  };

  const quickPublish = async (item: AnnouncementItem) => {
    const nextStatus: AnnouncementStatus = item.status === "published" ? "draft" : "published";
    const res = await fetch("/api/admin/announcements", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: item.id,
        status: nextStatus,
        publishedAt: nextStatus === "published" ? new Date().toISOString() : null,
      }),
    });
    if (res.ok) {
      await loadAdminAnnouncements();
      await refreshAnnouncements();
      broadcastChange();
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/announcements?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (form.id === id) setForm(EMPTY_FORM);
      await loadAdminAnnouncements();
      await refreshAnnouncements();
      broadcastChange();
    }
  };

  const filteredList = useMemo(() => {
    return items.filter((i) => {
      if (statusFilter === "all") return true;
      if (statusFilter === "pinned") return i.isPinned;
      return i.status === statusFilter;
    });
  }, [items, statusFilter]);

  return (
    <main className="relative min-h-screen bg-background text-foreground grain pb-24">
      <Nav />

      <section className="mx-auto max-w-6xl px-5 pt-32 pb-20 sm:px-6 md:pt-40">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/updates"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" /> View Public Updates Feed
          </Link>

          {session?.authenticated && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-red-400/50 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          )}
        </div>

        {/* Auth Gate */}
        {!session?.authenticated ? (
          <div className="mx-auto mt-10 max-w-md overflow-hidden rounded-3xl border border-gold/35 bg-surface/80 p-7 shadow-2xl backdrop-blur-xl sm:p-9">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-gold/40 bg-gold/15 text-gold">
                <Lock className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-white">
                  {session?.needsSetup ? "Initialize Admin Access" : "Studio Admin Sign In"}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {session?.needsSetup
                    ? "Create a secure studio passphrase to manage announcements."
                    : "Authorized Nova Studio administrator access only."}
                </p>
              </div>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Administrator Email
                </label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  {session?.needsSetup ? "Create Passphrase (min 8 chars)" : "Admin Passphrase"}
                </label>
                <input
                  type="password"
                  required
                  minLength={session?.needsSetup ? 8 : 4}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Enter secure passphrase"
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                />
              </div>

              {session?.needsSetup && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    Confirm Passphrase
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={authConfirmPassword}
                    onChange={(e) => setAuthConfirmPassword(e.target.value)}
                    placeholder="Repeat passphrase"
                    className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                  />
                </div>
              )}

              {authError && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-300">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full rounded-full bg-gold py-3 text-sm font-bold text-black transition hover:brightness-110 disabled:opacity-60"
              >
                {authSubmitting
                  ? "Verifying…"
                  : session?.needsSetup
                    ? "Save Passphrase & Open Dashboard"
                    : "Sign In to Announcement Studio"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Header */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> Authenticated · {session.adminEmail}
                </div>
                <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
                  Announcement <span className="text-gold-gradient italic">Control Center</span>
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Create, edit, schedule, pin, and publish announcements directly to your live site.
                </p>
              </div>

              {form.id && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Create New Instead
                </button>
              )}
            </div>

            {/* Editor + Live Preview Grid */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="rounded-3xl border border-gold/30 bg-surface/75 p-6 shadow-xl backdrop-blur-xl lg:col-span-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold text-white">
                    {form.id ? "Edit Announcement" : "Create Announcement"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gold transition hover:border-gold/50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {showPreview ? "Hide Preview" : "Preview Card"}
                  </button>
                </div>

                <div className="mt-6 space-y-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Announcement Title *
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                      placeholder="e.g., Nova Memory v9.4 Now Available"
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Category *
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            category: e.target.value as AnnouncementCategory,
                          }))
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/80 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                      >
                        {ANNOUNCEMENT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Publication Schedule
                      </label>
                      <input
                        type="datetime-local"
                        value={form.publishedAtLocal}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, publishedAtLocal: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Short Description *
                    </label>
                    <input
                      type="text"
                      value={form.description}
                      onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                      placeholder="Concise summary displayed in the Notification Center"
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Full Announcement Content *
                    </label>
                    <textarea
                      rows={5}
                      value={form.content}
                      onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                      placeholder="Detailed announcement story, release notes, or client update..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 p-3.5 text-sm text-white focus:border-gold focus:outline-none"
                    />
                  </div>

                  {/* Cover Image URL + Upload */}
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Cover Image (Upload or URL)
                    </label>
                    <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={form.imageUrl}
                        onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                        placeholder="https://... or upload an image file"
                        className="h-11 flex-1 rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                      />
                      <label className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-gold/40 bg-gold/10 px-4 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black">
                        {uploadingImage ? (
                          <span>Uploading…</span>
                        ) : (
                          <>
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload Image</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          className="hidden"
                          onChange={(e) => void handleImageUpload(e.target.files?.[0] || null)}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Optional Action Button */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Action Button Text (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.actionText}
                        onChange={(e) => setForm((f) => ({ ...f, actionText: e.target.value }))}
                        placeholder="e.g., View Project"
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Action Button URL (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.actionUrl}
                        onChange={(e) => setForm((f) => ({ ...f, actionUrl: e.target.value }))}
                        placeholder="e.g., /projects/nova-vision-ai or https://..."
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 text-sm text-white focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Pin Toggle */}
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/10 bg-black/40 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <Pin className="h-4 w-4 text-gold" />
                      <div>
                        <div className="text-xs font-semibold text-white">Pin Announcement</div>
                        <div className="text-[11px] text-muted-foreground">
                          Keep at the top of Notification Center &amp; Updates feed
                        </div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={form.isPinned}
                      onChange={(e) => setForm((f) => ({ ...f, isPinned: e.target.checked }))}
                      className="h-4 w-4 accent-amber-400"
                    />
                  </label>

                  {feedback && (
                    <div
                      className={`rounded-xl border px-4 py-2.5 text-xs font-medium ${
                        feedback.type === "ok"
                          ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                          : "border-red-400/40 bg-red-500/10 text-red-300"
                      }`}
                    >
                      {feedback.msg}
                    </div>
                  )}

                  {/* Publishing Buttons */}
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void submitAnnouncement("published")}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110 disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Publish Now
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void submitAnnouncement("scheduled")}
                      className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2.5 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20 disabled:opacity-50"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Schedule
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void submitAnnouncement("draft")}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-gold/40 disabled:opacity-50"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Save as Draft
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Preview + Existing Announcements Summary */}
              <div className="space-y-6 lg:col-span-5">
                {showPreview || form.title || form.description ? (
                  <div className="rounded-3xl border border-gold/40 bg-[#0b0b0f] p-6 shadow-xl">
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-gold">
                      <span>Live Card Preview</span>
                      <span>{form.category}</span>
                    </div>
                    {form.imageUrl ? (
                      <img
                        src={form.imageUrl}
                        alt="Cover preview"
                        referrerPolicy="no-referrer"
                        className="mt-3 h-40 w-full rounded-2xl border border-white/10 object-cover"
                      />
                    ) : (
                      <div className="mt-3 flex h-24 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] text-xs text-muted-foreground">
                        <ImagePlus className="mr-2 h-4 w-4 text-gold/70" /> Optional cover image
                      </div>
                    )}
                    <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
                      {form.isPinned && (
                        <span className="rounded bg-gold/15 px-1.5 py-0.5 text-[10px] font-semibold text-gold">
                          Pinned
                        </span>
                      )}
                      <span>
                        {formatAnnouncementDate(
                          form.publishedAtLocal
                            ? new Date(form.publishedAtLocal).toISOString()
                            : new Date().toISOString(),
                        )}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                      {form.title || "Your Announcement Title"}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {form.description || "Short summary preview will appear here for visitors."}
                    </p>
                    {form.actionText && (
                      <div className="mt-3 inline-flex rounded-full bg-gold px-3.5 py-1.5 text-[11px] font-bold text-black">
                        {form.actionText} →
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Manage Existing Announcements */}
                <div className="rounded-3xl border border-white/15 bg-surface/70 p-6 backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-white">
                      Manage Announcements ({items.length})
                    </h2>
                    <div className="flex flex-wrap gap-1">
                      {(["all", "published", "scheduled", "draft", "pinned"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider transition ${
                            statusFilter === st
                              ? "bg-gold text-black"
                              : "bg-white/5 text-zinc-300 hover:bg-white/10"
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 max-h-[520px] space-y-3 overflow-y-auto pr-1">
                    {loadingList ? (
                      <p className="py-6 text-center text-xs text-muted-foreground">Loading…</p>
                    ) : filteredList.length === 0 ? (
                      <p className="py-6 text-center text-xs text-muted-foreground">
                        No announcements in this filter.
                      </p>
                    ) : (
                      filteredList.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-white/10 bg-black/45 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase ${
                                  item.status === "published"
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : item.status === "scheduled"
                                      ? "bg-sky-500/20 text-sky-300"
                                      : "bg-zinc-700/60 text-zinc-300"
                                }`}
                              >
                                {item.status === "published" ? (
                                  <CheckCircle2 className="h-2.5 w-2.5" />
                                ) : item.status === "scheduled" ? (
                                  <Clock className="h-2.5 w-2.5" />
                                ) : (
                                  <FileText className="h-2.5 w-2.5" />
                                )}
                                {item.status}
                              </span>
                              <span className="text-[10px] text-gold">{item.category}</span>
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              {formatAnnouncementDate(item.publishedAt || item.createdAt)}
                            </span>
                          </div>

                          <div className="mt-1.5 text-sm font-semibold text-white">
                            {item.title}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => startEdit(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10.5px] font-medium text-white transition hover:border-gold hover:text-gold"
                            >
                              <Edit3 className="h-3 w-3" /> Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => void quickTogglePin(item)}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[10.5px] font-medium transition ${
                                item.isPinned
                                  ? "border-gold/50 bg-gold/15 text-gold"
                                  : "border-white/15 bg-white/5 text-zinc-300 hover:border-gold/40"
                              }`}
                            >
                              <Pin className="h-3 w-3" /> {item.isPinned ? "Unpin" : "Pin"}
                            </button>

                            <button
                              type="button"
                              onClick={() => void quickPublish(item)}
                              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10.5px] font-medium text-emerald-300 transition hover:border-emerald-400/50"
                            >
                              {item.status === "published" ? "Unpublish" : "Publish Now"}
                            </button>

                            <button
                              type="button"
                              onClick={() => void handleDelete(item.id)}
                              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-red-500/25 bg-red-500/10 px-2.5 py-1 text-[10.5px] font-medium text-red-300 transition hover:bg-red-500/20"
                            >
                              <Trash2 className="h-3 w-3" /> Delete
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
