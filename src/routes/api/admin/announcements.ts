import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/announcements")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { getAllAnnouncementsAdmin, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const authed = await verifyAdminSessionFromRequest(request);
        if (!authed) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }
        const announcements = await getAllAnnouncementsAdmin();
        return Response.json({ announcements });
      },
      POST: async ({ request }) => {
        const { createAnnouncement, sanitizeAnnouncementInput, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const authed = await verifyAdminSessionFromRequest(request);
        if (!authed) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
        }

        try {
          const input = sanitizeAnnouncementInput(body);
          const created = await createAnnouncement(input);
          return Response.json({ announcement: created }, { status: 201 });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Validation error" },
            { status: 400 },
          );
        }
      },
      PATCH: async ({ request }) => {
        const { updateAnnouncement, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const authed = await verifyAdminSessionFromRequest(request);
        if (!authed) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        let body: { id?: string; [key: string]: unknown };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
        }

        if (!body.id || typeof body.id !== "string") {
          return Response.json({ error: "Announcement ID is required" }, { status: 400 });
        }

        try {
          const updated = await updateAnnouncement(body.id, body);
          return Response.json({ announcement: updated });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Update failed" },
            { status: 400 },
          );
        }
      },
      DELETE: async ({ request }) => {
        const { deleteAnnouncement, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const authed = await verifyAdminSessionFromRequest(request);
        if (!authed) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const url = new URL(request.url);
        let id = url.searchParams.get("id") || "";
        if (!id) {
          try {
            const body = (await request.json()) as { id?: string };
            id = body.id || "";
          } catch {
            /* ignore */
          }
        }

        if (!id) {
          return Response.json({ error: "Announcement ID is required" }, { status: 400 });
        }

        try {
          await deleteAnnouncement(id);
          return Response.json({ deleted: true, id });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Delete failed" },
            { status: 404 },
          );
        }
      },
    },
  },
});
