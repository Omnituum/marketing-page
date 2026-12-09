/**
 * Minimal ambient declarations for the Cloudflare Pages Functions runtime,
 * so functions/ type-checks without adding @cloudflare/workers-types as a
 * dependency. The real runtime
 * provides these at deploy; these declarations cover only what
 * functions/api/contact.ts uses.
 */

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

type PagesFunction<Env = unknown> = (context: {
  request: Request;
  env: Env;
}) => Response | Promise<Response>;
