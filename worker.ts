// Cloudflare entry point. It serves the site exactly as before and also runs
// the abandoned cart job on a schedule (see "triggers" in wrangler.jsonc).
// @ts-expect-error This file is created by `opennextjs-cloudflare build`.
import openNext from "./.open-next/worker.js";

type Fetcher = { fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> };
type MediaBucket = { get(key: string): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string } } | null> };
type Env = { NEXT_PUBLIC_SITE_URL: string; CRON_SECRET?: string; ASSETS?: Fetcher; MEDIA?: MediaBucket } & Record<string, unknown>;
type Ctx = { waitUntil(promise: Promise<unknown>): void };

/**
 * The image optimiser behind next/image reads site-relative images from the static assets only.
 * Admin uploads live in R2 under /media/, so this lets it read those from the bucket too.
 */
function withMediaAssets(env: Env): Env {
  const { ASSETS: assets, MEDIA: media } = env;
  if (!assets || !media) return env;
  const fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const { pathname } = new URL(input instanceof Request ? input.url : input.toString());
    if (!pathname.startsWith("/media/")) return assets.fetch(input, init);
    const object = await media.get(decodeURIComponent(pathname.slice("/media/".length)));
    if (!object) return new Response("Not found", { status: 404 });
    return new Response(object.body, { headers: { "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream" } });
  };
  return { ...env, ASSETS: { fetch } };
}

const worker = {
  fetch: (request: Request, env: Env, ctx: Ctx) => openNext.fetch(request, withMediaAssets(env), ctx),

  async scheduled(_event: unknown, env: Env, ctx: Ctx) {
    if (!env.CRON_SECRET) return;
    const request = new Request(`${env.NEXT_PUBLIC_SITE_URL}/api/cron/abandoned-carts`, { method: "POST", headers: { "x-cron-secret": env.CRON_SECRET } });
    ctx.waitUntil(openNext.fetch(request, withMediaAssets(env), ctx));
  },
};

export default worker;
