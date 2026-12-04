import { factory } from "../factory";

const QUIET_PATHS = new Set(["/health", "/v1/health"]);

export const requestLog = factory.createMiddleware(async (c, next) => {
  const startedAt = performance.now();
  await next();
  const { status } = c.res;
  if (status < 400 && QUIET_PATHS.has(c.req.path)) return;
  const entry = {
    durationMs: Math.round(performance.now() - startedAt),
    method: c.req.method,
    path: c.req.path,
    status,
  };
  if (status >= 500) console.error("request", entry);
  else console.log("request", entry);
});
