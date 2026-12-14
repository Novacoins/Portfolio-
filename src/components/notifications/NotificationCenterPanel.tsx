import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bell, Calendar, CheckCheck, Pin, X } from "lucide-react";
import {
  ANNOUNCEMENT_CATEGORIES,
  type AnnouncementItem,
  type NotificationFilterTab,
} from "@/lib/announcements-types";
import { useNotifications } from "./NotificationsContext";

const FILTER_TABS: NotificationFilterTab[] = ["All", "Unread", ...ANNOUNCEMENT_CATEGORIES];

export function formatAnnouncementDate(iso: string | null | undefined): string {
  if (!iso) return "Recently published";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recently published";
  return d.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function AnnouncementDetailModal({
  item,
  onClose,
}: {
  item: AnnouncementItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  const isInternalAction = item?.actionUrl?.startsWith("/");

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/40 bg-[#0b0b0f] shadow-[0_30px_120px_rgba(0,0,0,0.9)]"
          >
            {item.imageUrl && (
              <div className="relative h-52 w-full overflow-hidden border-b border-white/10 sm:h-64">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-[#0b0b0f]/40 to-transparent" />
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close announcement details"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition hover:border-gold hover:bg-gold hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {item.isPinned && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                    <Pin className="h-3 w-3" />
                    Pinned
                  </span>
                )}
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-gold">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-gold/75" />
                  {formatAnnouncementDate(item.publishedAt || item.createdAt)}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                {item.title}
              </h3>

              <p className="mt-3 text-sm font-medium leading-relaxed text-gold/90 sm:text-base">
                {item.description}
              </p>

              <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-200/90 whitespace-pre-line">
                {item.content}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {item.actionUrl && item.actionText ? (
                  isInternalAction ? (
                    <Link
                      to={item.actionUrl}
                      onClick={onClose}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110"
                    >
                      {item.actionText}
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href={item.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:brightness-110"
                    >
                      {item.actionText}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )
                ) : (
                  <span className="text-xs text-muted-foreground">Nova Studio Official Update</span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-gold/50 hover:text-gold"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NotificationCenterPanel() {
  const {
    announcements,
    loading,
    unreadCount,
    isUnread,
    markAllAsRead,
    isOpen,
    closeCenter,
    selectedAnnouncement,
    openAnnouncement,
    closeAnnouncement,
  } = useNotifications();

  const [filter, setFilter] = useState<NotificationFilterTab>("All");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !selectedAnnouncement) {
        closeCenter();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCenter, selectedAnnouncement]);

  const filtered = useMemo(() => {
    return announcements.filter((item) => {
      if (filter === "All") return true;
      if (filter === "Unread") return isUnread(item.id);
      return item.category === filter;
    });
  }, [announcements, filter, isUnread]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCenter}
            className="fixed inset-0 z-[95] flex justify-end bg-black/75 p-3 backdrop-blur-sm sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-label="Notification Center"
          >
            <motion.aside
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full max-h-[94vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-gold/35 bg-[#0a0a0d]/95 shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            >
              {/* Top Header */}
              <div className="flex items-start justify-between gap-3 border-b border-white/10 bg-black/50 px-5 py-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-xl border border-gold/40 bg-gold/15 text-gold">
                      <Bell className="h-4 w-4" />
                    </span>
                    <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                      Notification Center
                    </h2>
                    {unreadCount > 0 && (
                      <span className="rounded-full border border-gold/50 bg-gold/20 px-2 py-0.5 text-[11px] font-bold tabular-nums text-gold">
                        {unreadCount} unread
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Live studio launches, project drops, and official Nova Studio updates.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeCenter}
                  aria-label="Close Notification Center"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-gold hover:bg-gold hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Filter Tabs + Mark All Read Bar */}
              <div className="border-b border-white/10 bg-black/30 px-4 py-3">
                <div className="flex items-center justify-between gap-2 pb-2.5">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-white/60">
                    Filter Updates
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllAsRead}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold hover:text-black"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark All as Read
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {FILTER_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                        filter === tab
                          ? "border-gold bg-gold text-black font-semibold"
                          : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-gold/40 hover:text-white"
                      }`}
                    >
                      {tab}
                      {tab === "Unread" && unreadCount > 0 ? ` (${unreadCount})` : ""}
                    </button>
                  ))}
                </div>
              </div>

              {/* Feed List */}
              <div className="flex-1 space-y-3 overflow-y-auto p-4 pb-5">
                {loading ? (
                  <div className="py-12 text-center text-sm text-muted-foreground">
                    Loading announcements…
                  </div>
                ) : filtered.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center">
                    <Bell className="mx-auto h-7 w-7 text-gold/60" />
                    <p className="mt-3 text-sm font-medium text-white">
                      {filter === "Unread"
                        ? "You're all caught up!"
                        : `No updates in ${filter} yet.`}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      New Nova Studio launches and updates will appear here automatically.
                    </p>
                  </div>
                ) : (
                  filtered.map((item) => {
                    const unread = isUnread(item.id);
                    return (
                      <article
                        key={item.id}
                        className={`group relative overflow-hidden rounded-2xl border p-4 transition-all ${
                          unread
                            ? "border-gold/45 bg-gradient-to-br from-gold/[0.09] via-[#12110d] to-black shadow-[0_8px_30px_-12px_rgba(212,175,55,0.3)]"
                            : "border-white/10 bg-white/[0.03] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {item.imageUrl && (
                            <img
                              src={item.imageUrl}
                              alt=""
                              width={56}
                              height={56}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="h-14 w-14 shrink-0 rounded-xl border border-white/10 object-cover"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-1.5">
                              <div className="flex items-center gap-1.5">
                                {unread && (
                                  <span
                                    title="Unread announcement"
                                    className="h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.9)]"
                                  />
                                )}
                                <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                                  {item.category}
                                </span>
                                {item.isPinned && (
                                  <span className="inline-flex items-center gap-0.5 rounded bg-gold/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-gold">
                                    <Pin className="h-2.5 w-2.5" /> Pinned
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-muted-foreground">
                                {formatAnnouncementDate(item.publishedAt || item.createdAt)}
                              </span>
                            </div>

                            <h3 className="mt-1 text-sm font-bold leading-snug text-white">
                              {item.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-300/85">
                              {item.description}
                            </p>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => openAnnouncement(item)}
                                className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold hover:text-black"
                              >
                                View Details
                                <ArrowRight className="h-3 w-3" />
                              </button>
                              <span className="text-[10px] text-muted-foreground">
                                {unread ? "Unread" : "Read"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <AnnouncementDetailModal item={selectedAnnouncement} onClose={closeAnnouncement} />
    </>
  );
}
