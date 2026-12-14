import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/upload-image")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { saveUploadedImage, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const authed = await verifyAdminSessionFromRequest(request);
        if (!authed) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        const contentType = request.headers.get("content-type") || "";
        try {
          if (contentType.includes("multipart/form-data")) {
            const formData = await request.formData();
            const file = formData.get("file");
            if (!(file instanceof File)) {
              return Response.json({ error: "Image file is required" }, { status: 400 });
            }
            const arrayBuf = await file.arrayBuffer();
            const result = await saveUploadedImage(Buffer.from(arrayBuf), file.type);
            return Response.json(result, { status: 201 });
          }

          const body = (await request.json()) as { dataUrl?: string };
          const match = /^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/.exec(body.dataUrl || "");
          if (!match) {
            return Response.json({ error: "Invalid image data" }, { status: 400 });
          }
          const mimeType = match[1];
          const buffer = Buffer.from(match[2], "base64");
          const result = await saveUploadedImage(buffer, mimeType);
          return Response.json(result, { status: 201 });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Upload failed" },
            { status: 400 },
          );
        }
      },
    },
  },
});
