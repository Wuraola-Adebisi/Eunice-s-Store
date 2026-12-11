// Cloudflare entry point. It serves the site exactly as before and also runs
// the abandoned cart job on a schedule (see "triggers" in wrangler.jsonc).
// @ts-expect-error This file is created by `opennextjs-cloudflare build`.
import openNext from "./.open-next/worker.js";

type Env = { NEXT_PUBLIC_SITE_URL: string; CRON_SECRET?: string } & Record<string, unknown>;
type Ctx = { waitUntil(promise: Promise<unknown>): void };

const worker = {
  fetch: (request: Request, env: Env, ctx: Ctx) => openNext.fetch(request, env, ctx),

  async scheduled(_event: unknown, env: Env, ctx: Ctx) {
    if (!env.CRON_SECRET) return;
    const request = new Request(`${env.NEXT_PUBLIC_SITE_URL}/api/cron/abandoned-carts`, { method: "POST", headers: { "x-cron-secret": env.CRON_SECRET } });
    ctx.waitUntil(openNext.fetch(request, env, ctx));
  },
};

export default worker;
