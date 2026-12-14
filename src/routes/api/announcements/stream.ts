import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/announcements/stream")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { getPublishedAnnouncements, subscribeAnnouncementUpdates } =
          await import("@/lib/announcements.server");

        const encoder = new TextEncoder();
        let cleanup: (() => void) | undefined;

        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            const sendSnapshot = async () => {
              try {
                const items = await getPublishedAnnouncements();
                const payload = `event: announcements\ndata: ${JSON.stringify({ announcements: items })}\n\n`;
                controller.enqueue(encoder.encode(payload));
              } catch {
                /* ignore closed stream */
              }
            };

            await sendSnapshot();

            const unsubscribe = subscribeAnnouncementUpdates(() => {
              void sendSnapshot();
            });

            // Heartbeat + scheduled release check every 20 seconds
            const heartbeat = setInterval(() => {
              try {
                controller.enqueue(encoder.encode(`: keepalive\n\n`));
                void sendSnapshot();
              } catch {
                /* stream closed */
              }
            }, 20000);

            cleanup = () => {
              clearInterval(heartbeat);
              unsubscribe();
            };

            request.signal.addEventListener("abort", () => {
              cleanup?.();
              try {
                controller.close();
              } catch {
                /* already closed */
              }
            });
          },
          cancel() {
            cleanup?.();
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            Connection: "keep-alive",
          },
        });
      },
    },
  },
});
