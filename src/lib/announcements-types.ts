export type AnnouncementCategory =
  "Announcements" | "Product Launches" | "New Projects" | "Website Updates";

export type AnnouncementStatus = "published" | "draft" | "scheduled";

export const ANNOUNCEMENT_CATEGORIES: AnnouncementCategory[] = [
  "Announcements",
  "Product Launches",
  "New Projects",
  "Website Updates",
];

export type NotificationFilterTab = "All" | "Unread" | AnnouncementCategory;

export interface AnnouncementItem {
  id: string;
  title: string;
  description: string;
  content: string;
  category: AnnouncementCategory;
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  status: AnnouncementStatus;
  isPinned: boolean;
  createdAt: string;
  publishedAt: string | null;
  updatedAt: string;
}

export interface AnnouncementInput {
  title: string;
  description: string;
  content: string;
  category: AnnouncementCategory;
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  status: AnnouncementStatus;
  isPinned: boolean;
  publishedAt?: string | null;
}

export interface AdminSessionState {
  authenticated: boolean;
  needsSetup: boolean;
  adminEmail: string;
}
