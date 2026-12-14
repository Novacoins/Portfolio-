import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/announcements/")({
  server: {
    handlers: {
      GET: async () => {
        const { getPublishedAnnouncements } = await import("@/lib/announcements.server");
        const items = await getPublishedAnnouncements();
        return Response.json(
          { announcements: items },
          {
            headers: {
              "Cache-Control": "no-store, max-age=0",
            },
          },
        );
      },
    },
  },
});
