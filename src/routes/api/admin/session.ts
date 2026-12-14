import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/admin/session")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { getAdminAuthStatus, verifyAdminSessionFromRequest } =
          await import("@/lib/announcements.server");
        const [authenticated, status] = await Promise.all([
          verifyAdminSessionFromRequest(request),
          getAdminAuthStatus(),
        ]);
        return Response.json({
          authenticated,
          needsSetup: status.needsSetup,
          adminEmail: status.adminEmail,
        });
      },
      POST: async ({ request }) => {
        const {
          ADMIN_COOKIE_NAME,
          createAdminSessionCookieValue,
          getAdminAuthStatus,
          setupInitialAdminPassphrase,
          verifyAdminCredentials,
        } = await import("@/lib/announcements.server");

        let body: { email?: string; password?: string; mode?: "login" | "setup" };
        try {
          body = (await request.json()) as typeof body;
        } catch {
          return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
        }

        const email = typeof body.email === "string" ? body.email.trim() : "";
        const password = typeof body.password === "string" ? body.password : "";
        const status = await getAdminAuthStatus();

        if (body.mode === "setup" || status.needsSetup) {
          if (!status.needsSetup) {
            return Response.json(
              { error: "Administrator account is already initialized." },
              { status: 400 },
            );
          }
          try {
            await setupInitialAdminPassphrase(email || status.adminEmail, password);
          } catch (err) {
            return Response.json(
              { error: err instanceof Error ? err.message : "Failed to initialize admin" },
              { status: 400 },
            );
          }
        } else {
          const valid = await verifyAdminCredentials(email, password);
          if (!valid) {
            return Response.json(
              { error: "Invalid administrator email or passphrase." },
              { status: 401 },
            );
          }
        }

        const sessionVal = await createAdminSessionCookieValue(email || status.adminEmail);
        const maxAge = 60 * 60 * 24 * 7;
        const isSecure = new URL(request.url).protocol === "https:";
        const cookie = `${ADMIN_COOKIE_NAME}=${encodeURIComponent(sessionVal)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${isSecure ? "; Secure" : ""}`;

        return Response.json(
          {
            authenticated: true,
            needsSetup: false,
            adminEmail: status.adminEmail,
          },
          {
            headers: {
              "Set-Cookie": cookie,
            },
          },
        );
      },
      DELETE: async ({ request }) => {
        const { ADMIN_COOKIE_NAME } = await import("@/lib/announcements.server");
        const isSecure = new URL(request.url).protocol === "https:";
        const cookie = `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isSecure ? "; Secure" : ""}`;
        return Response.json(
          { authenticated: false },
          {
            headers: {
              "Set-Cookie": cookie,
            },
          },
        );
      },
    },
  },
});
