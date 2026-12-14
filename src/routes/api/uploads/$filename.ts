import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/uploads/$filename")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { readUploadedImage } = await import("@/lib/announcements.server");
        const result = await readUploadedImage(params.filename);
        if (!result) {
          return new Response("Not found", { status: 404 });
        }
        return new Response(new Uint8Array(result.buffer), {
          status: 200,
          headers: {
            "Content-Type": result.contentType,
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      },
    },
  },
});
