import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AnnouncementItem } from "@/lib/announcements-types";

const VISITOR_ID_KEY = "nova_studio_visitor_id_v1";
const READ_STORAGE_PREFIX = "nova_studio_read_announcements_v1:";

function getVisitorReadStorageKey(): string {
  if (typeof window === "undefined") return `${READ_STORAGE_PREFIX}ssr`;
  let visitorId = window.localStorage.getItem(VISITOR_ID_KEY);
  if (!visitorId) {
    visitorId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
  }
  return `${READ_STORAGE_PREFIX}${visitorId}`;
}

function loadReadIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const key = getVisitorReadStorageKey();
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function persistReadIds(ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    const key = getVisitorReadStorageKey();
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* ignore storage quota errors */
  }
}

interface NotificationsContextValue {
  announcements: AnnouncementItem[];
  loading: boolean;
  readIds: Set<string>;
  unreadCount: number;
  isUnread: (id: string) => boolean;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  isOpen: boolean;
  openCenter: () => void;
  closeCenter: () => void;
  toggleCenter: () => void;
  selectedAnnouncement: AnnouncementItem | null;
  openAnnouncement: (item: AnnouncementItem) => void;
  closeAnnouncement: () => void;
  refreshAnnouncements: () => Promise<void>;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [readList, setReadList] = useState<string[]>([]);
  const [hydratedRead, setHydratedRead] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<AnnouncementItem | null>(null);

  useEffect(() => {
    setReadList(loadReadIds());
    setHydratedRead(true);
  }, []);

  const refreshAnnouncements = useCallback(async () => {
    try {
      const res = await fetch("/api/announcements", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { announcements?: AnnouncementItem[] };
      if (Array.isArray(data.announcements)) {
        setAnnouncements(data.announcements);
      }
    } catch {
      /* keep existing state on transient network error */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAnnouncements();

    let es: EventSource | null = null;
    if (typeof window !== "undefined" && "EventSource" in window) {
      es = new EventSource("/api/announcements/stream");
      es.addEventListener("announcements", (event) => {
        try {
          const parsed = JSON.parse((event as MessageEvent).data) as {
            announcements?: AnnouncementItem[];
          };
          if (Array.isArray(parsed.announcements)) {
            setAnnouncements(parsed.announcements);
            setLoading(false);
          }
        } catch {
          /* ignore malformed event */
        }
      });
    }

    let bc: BroadcastChannel | null = null;
    if (typeof window !== "undefined" && "BroadcastChannel" in window) {
      bc = new BroadcastChannel("nova_announcements_channel");
      bc.onmessage = () => {
        void refreshAnnouncements();
      };
    }

    return () => {
      es?.close();
      bc?.close();
    };
  }, [refreshAnnouncements]);

  const readIds = useMemo(() => new Set(readList), [readList]);

  const unreadCount = useMemo(() => {
    if (!hydratedRead) return 0;
    return announcements.reduce((acc, item) => (readIds.has(item.id) ? acc : acc + 1), 0);
  }, [announcements, readIds, hydratedRead]);

  const isUnread = useCallback(
    (id: string) => {
      if (!hydratedRead) return false;
      return !readIds.has(id);
    },
    [readIds, hydratedRead],
  );

  const markAsRead = useCallback((id: string) => {
    setReadList((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      persistReadIds(next);
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setReadList((prev) => {
      const merged = Array.from(new Set([...prev, ...announcements.map((a) => a.id)]));
      persistReadIds(merged);
      return merged;
    });
  }, [announcements]);

  const openCenter = useCallback(() => setIsOpen(true), []);
  const closeCenter = useCallback(() => setIsOpen(false), []);
  const toggleCenter = useCallback(() => setIsOpen((v) => !v), []);

  const openAnnouncement = useCallback(
    (item: AnnouncementItem) => {
      setSelectedAnnouncement(item);
      markAsRead(item.id);
    },
    [markAsRead],
  );

  const closeAnnouncement = useCallback(() => setSelectedAnnouncement(null), []);

  const value = useMemo<NotificationsContextValue>(
    () => ({
      announcements,
      loading,
      readIds,
      unreadCount,
      isUnread,
      markAsRead,
      markAllAsRead,
      isOpen,
      openCenter,
      closeCenter,
      toggleCenter,
      selectedAnnouncement,
      openAnnouncement,
      closeAnnouncement,
      refreshAnnouncements,
    }),
    [
      announcements,
      loading,
      readIds,
      unreadCount,
      isUnread,
      markAsRead,
      markAllAsRead,
      isOpen,
      openCenter,
      closeCenter,
      toggleCenter,
      selectedAnnouncement,
      openAnnouncement,
      closeAnnouncement,
      refreshAnnouncements,
    ],
  );

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within NotificationsProvider");
  }
  return ctx;
}
