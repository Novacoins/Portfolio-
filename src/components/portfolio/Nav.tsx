import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  Home,
  User,
  Layers,
  Briefcase,
  Star,
  Award,
  Phone,
  CreditCard,
  Bell,
} from "lucide-react";
import logoUrl from "@/assets/nova-studio-logo.png";
import { useNotifications } from "@/components/notifications/NotificationsContext";

type NavLinkItem = {
  to: string;
  hash?: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const navItems: NavLinkItem[] = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/services", label: "Our Services", Icon: Layers },
  { to: "/projects", label: "Projects", Icon: Briefcase },
  { to: "/", hash: "about", label: "About", Icon: User },
  { to: "/", hash: "testimonials", label: "Reviews", Icon: Star },
  { to: "/", hash: "certifications", label: "Certifications", Icon: Award },
  { to: "/", hash: "payments", label: "Payments", Icon: CreditCard },
  { to: "/", hash: "contact", label: "Contact", Icon: Phone },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useRouterState({ select: (s) => s.location });
  const pathname = location.pathname;
  const locationHash = (location.hash || "").replace(/^#/, "");
  const [selectedHash, setSelectedHash] = useState<string>(locationHash);
  const { unreadCount, isOpen: isCenterOpen, openCenter, toggleCenter } = useNotifications();

  useEffect(() => {
    setSelectedHash(locationHash);
  }, [locationHash, pathname]);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedHash(window.location.hash.replace(/^#/, ""));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Determine the single currently active menu item
  const activeKey: string =
    isCenterOpen || pathname.startsWith("/updates")
      ? "notifications"
      : pathname.startsWith("/services")
        ? "services"
        : pathname.startsWith("/projects")
          ? "projects"
          : pathname === "/"
            ? selectedHash &&
              ["about", "testimonials", "certifications", "payments", "contact"].includes(
                selectedHash,
              )
              ? selectedHash
              : "home"
            : "";

  const getItemKey = (item: NavLinkItem) => {
    if (item.to === "/services") return "services";
    if (item.to === "/projects") return "projects";
    if (item.hash) return item.hash;
    return "home";
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-3 sm:px-6">
        <div
          className={`flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2.5 sm:px-6 sm:py-3 transition-all ${
            scrolled ? "glass-panel" : ""
          }`}
        >
          {/* Left Identity Group: [Logo] Nova Studio → [Blue Verification Badge] → [Notification Bell Icon] */}
          <div className="flex min-w-0 items-center">
            <Link
              to="/"
              onClick={() => setSelectedHash("")}
              className="flex min-w-0 items-center gap-2 sm:gap-2.5"
            >
              <img
                src={logoUrl}
                alt="Nova Studio"
                width={96}
                height={96}
                className="h-11 w-11 shrink-0 rounded-xl object-contain drop-shadow-[0_4px_18px_rgba(212,175,55,0.35)] sm:h-16 sm:w-16 md:h-20 md:w-20"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <span className="truncate font-display text-lg font-semibold tracking-tight text-foreground sm:text-2xl md:text-[1.85rem]">
                Nova<span className="text-gold-gradient italic"> Studio</span>
              </span>
            </Link>

            {/* Blue Verification Badge immediately after Nova Studio text */}
            <span
              aria-label="Verified"
              title="Verified Nova Studio"
              className="group/badge relative ml-2 inline-flex h-5 w-5 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-110 sm:ml-2.5 sm:h-5 sm:w-5 md:h-6 md:w-6"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-full w-full drop-shadow-[0_0_6px_rgba(29,155,240,0.55)] transition-[filter] duration-300 group-hover/badge:drop-shadow-[0_0_12px_rgba(29,155,240,0.9)]"
                aria-hidden="true"
              >
                <path
                  fill="#1D9BF0"
                  d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.27 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34z"
                />
                <path
                  fill="#fff"
                  d="m10.54 15.6-2.63-2.63 1.42-1.42 1.21 1.21 3.79-3.79 1.41 1.42z"
                />
              </svg>
            </span>

            {/* Notification Bell Icon after the Blue Verification Badge */}
            <button
              type="button"
              onClick={toggleCenter}
              aria-label={
                unreadCount > 0
                  ? `Notifications (${unreadCount} unread announcements)`
                  : "Open Notification Center"
              }
              title="Notifications & Updates"
              className="group/bell relative ml-2.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-black/50 text-gold transition-all duration-200 hover:scale-105 hover:border-gold hover:bg-gold/15 active:scale-95 sm:ml-3 sm:h-9 sm:w-9"
            >
              <Bell className="h-4 w-4 transition-transform duration-300 group-hover/bell:-rotate-12" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full border border-black bg-gold px-1 text-[9px] font-extrabold leading-none text-black shadow-[0_0_10px_rgba(212,175,55,0.9)]">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>
          </div>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isCurrentRoute = activeKey === getItemKey(item);
              return (
                <Link
                  key={item.label + item.to + (item.hash || "")}
                  to={item.to}
                  hash={item.hash}
                  onClick={() => {
                    if (item.to === "/") {
                      setSelectedHash(item.hash || "");
                    }
                  }}
                  className={`group relative text-sm font-medium transition-colors ${
                    isCurrentRoute
                      ? "text-gold font-semibold"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all ${
                      isCurrentRoute ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <Link
            to="/"
            hash="contact"
            onClick={() => setSelectedHash("contact")}
            className="hidden rounded-full border border-gold/40 bg-gold/10 px-5 py-2 text-sm font-medium text-gold transition-all hover:bg-gold hover:text-primary-foreground lg:inline-flex"
          >
            Hire Us
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`shrink-0 lg:hidden transition-all duration-300 ${
              open
                ? "text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.7)] hover:drop-shadow-[0_0_18px_rgba(239,68,68,1)]"
                : "text-foreground"
            }`}
            aria-label="Menu"
          >
            {open ? (
              <X className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.5} />
            ) : (
              <Menu className="h-7 w-7" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-4 sm:mx-6 mt-3 rounded-3xl glass-panel p-5 sm:p-6 shadow-2xl backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const { to, hash, label, Icon } = item;
              const isCurrent = activeKey === getItemKey(item);
              return (
                <Link
                  key={label + to + (hash || "")}
                  to={to}
                  hash={hash}
                  onClick={() => {
                    if (to === "/") {
                      setSelectedHash(hash || "");
                    }
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition-colors ${
                    isCurrent
                      ? "bg-gold/15 text-gold border border-gold/30"
                      : "text-foreground/90 hover:bg-gold/10 hover:text-gold"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-5 w-5 ${
                        isCurrent
                          ? "text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                          : "text-gold/80"
                      }`}
                    />
                    <span>{label}</span>
                  </div>
                  {to === "/services" && (
                    <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                      80+ Services
                    </span>
                  )}
                  {to === "/projects" && (
                    <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                      Live Apps
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Notifications & Updates Menu Item — unselected styling unless Notification Center or /updates is active */}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openCenter();
              }}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-base font-medium transition-colors ${
                activeKey === "notifications"
                  ? "bg-gold/15 text-gold border border-gold/30"
                  : "text-foreground/90 hover:bg-gold/10 hover:text-gold"
              }`}
            >
              <div className="flex items-center gap-3">
                <Bell
                  className={`h-5 w-5 ${
                    activeKey === "notifications"
                      ? "text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                      : "text-gold/80"
                  }`}
                />
                <span>Notifications &amp; Updates</span>
              </div>
              {unreadCount > 0 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  {unreadCount} New
                </span>
              ) : (
                <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground/70">
                  Feed
                </span>
              )}
            </button>

            <Link
              to="/"
              hash="contact"
              onClick={() => {
                setSelectedHash("contact");
                setOpen(false);
              }}
              className="mt-3 rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Hire Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
