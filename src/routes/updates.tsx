import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Calendar,
  CheckCheck,
  Newspaper,
  Pin,
  Search,
  Settings,
} from "lucide-react";
import { Nav } from "@/components/portfolio/Nav";
import { Footer } from "@/components/portfolio/Footer";
import { FloatingActions } from "@/components/portfolio/FloatingActions";
import { BottomNav } from "@/components/portfolio/BottomNav";
import { SectionLabel } from "@/components/portfolio/About";
import { useNotifications } from "@/components/notifications/NotificationsContext";
import { formatAnnouncementDate } from "@/components/notifications/NotificationCenterPanel";
import { ANNOUNCEMENT_CATEGORIES, type NotificationFilterTab } from "@/lib/announcements-types";

export const Route = createFileRoute("/updates")({
  head: () => ({
    meta: [
      { title: "Nova Studio Updates — Announcements & Product Launches" },
      {
        name: "description",
        content:
          "Official Nova Studio updates feed: new mobile app launches, Google Play releases, web platforms, and agency news.",
      },
    ],
  }),
  component: UpdatesPage,
});

const FILTER_TABS: NotificationFilterTab[] = ["All", "Unread", ...ANNOUNCEMENT_CATEGORIES];

function UpdatesPage() {
  const { announcements, loading, unreadCount, isUnread, openAnnouncement, markAllAsRead } =
    useNotifications();
  const [filter, setFilter] = useState<NotificationFilterTab>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return announcements.filter((item) => {
      if (filter === "Unread" && !isUnread(item.id)) return false;
      if (filter !== "All" && filter !== "Unread" && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [announcements, filter, isUnread, search]);

  return (
    <main className="relative min-h-screen bg-background text-foreground grain pb-28 sm:pb-32">
      <Nav />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-20 h-[560px] w-[880px] -translate-x-1/2 rounded-full bg-gold/5 blur-[140px]" />
      </div>

      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-gold"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>

            <Link
              to="/admin/announcements"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black"
            >
              <Settings className="h-3.5 w-3.5" />
              Manage Announcements
            </Link>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <SectionLabel>Official Newsroom</SectionLabel>
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              NOVA STUDIO <span className="text-gold-gradient italic">UPDATES</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 md:text-lg">
              Stay informed on new Google Play releases, flagship client projects, AI capabilities,
              and official studio milestones.
            </p>

            {/* Search & Mark all read */}
            <div className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search announcements and updates..."
                  className="h-11 w-full rounded-full border border-gold/30 bg-surface/70 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/70 backdrop-blur-xl focus:border-gold focus:outline-none"
                />
              </div>

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-gold hover:text-black"
                >
                  <CheckCheck className="h-4 w-4" />
                  Mark All Read ({unreadCount})
                </button>
              )}
            </div>

            {/* Category filter tabs */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    filter === tab
                      ? "border-gold bg-gold text-black font-semibold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                      : "border-border bg-surface/60 text-muted-foreground hover:border-gold/40 hover:text-white"
                  }`}
                >
                  {tab}
                  {tab === "Unread" && unreadCount > 0 ? ` (${unreadCount})` : ""}
                </button>
              ))}
            </div>
          </div>

          {/* News Feed Cards */}
          <div className="mt-12 space-y-6">
            {loading ? (
              <div className="rounded-3xl border border-white/10 bg-surface/50 p-12 text-center text-sm text-muted-foreground">
                Loading Nova Studio announcements…
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-3xl border border-border bg-surface/50 p-12 text-center">
                <Bell className="mx-auto h-8 w-8 text-gold/70" />
                <p className="mt-3 text-lg font-medium text-white">No matching updates found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try another category filter or check back soon for new announcements.
                </p>
              </div>
            ) : (
              filtered.map((item, idx) => {
                const unread = isUnread(item.id);
                const isInternalAction = item.actionUrl?.startsWith("/");
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                    className={`group overflow-hidden rounded-3xl border transition-all duration-300 ${
                      unread
                        ? "border-gold/50 bg-gradient-to-br from-gold/[0.08] via-surface/85 to-[#09090b] shadow-[0_20px_60px_-20px_rgba(212,175,55,0.28)]"
                        : "border-border/80 bg-surface/65 hover:border-gold/40"
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      {item.imageUrl && (
                        <div className="relative overflow-hidden border-b border-white/10 md:col-span-4 md:border-b-0 md:border-r">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full"
                          />
                        </div>
                      )}

                      <div
                        className={`flex flex-col justify-between p-6 sm:p-8 ${
                          item.imageUrl ? "md:col-span-8" : "md:col-span-12"
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              {unread && (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                                  New
                                </span>
                              )}
                              {item.isPinned && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                                  <Pin className="h-3 w-3" /> Pinned
                                </span>
                              )}
                              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold">
                                {item.category}
                              </span>
                            </div>

                            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Calendar className="h-3.5 w-3.5 text-gold/75" />
                              {formatAnnouncementDate(item.publishedAt || item.createdAt)}
                            </span>
                          </div>

                          <h2 className="mt-3.5 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                            {item.title}
                          </h2>
                          <p className="mt-2 text-sm font-medium leading-relaxed text-gold/90 sm:text-base">
                            {item.description}
                          </p>
                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/75">
                            {item.content}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => openAnnouncement(item)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black"
                            >
                              <Newspaper className="h-3.5 w-3.5" />
                              Read Full Update
                            </button>

                            {item.actionUrl &&
                              item.actionText &&
                              (isInternalAction ? (
                                <Link
                                  to={item.actionUrl}
                                  onClick={() => openAnnouncement(item)}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-black transition hover:brightness-110"
                                >
                                  {item.actionText}
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              ) : (
                                <a
                                  href={item.actionUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-black transition hover:brightness-110"
                                >
                                  {item.actionText}
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              ))}
                          </div>

                          <span className="text-xs text-muted-foreground">
                            {unread ? "Unread" : "Read ✓"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            )}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingActions />
      <BottomNav />
    </main>
  );
}
