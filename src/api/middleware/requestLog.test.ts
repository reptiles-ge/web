import { afterEach, describe, expect, it, vi } from "vitest";

import type { ApiDatabase } from "../db/database";

import { app } from "../app";
import { createTestDatabase } from "../testing/sqliteDatabase";

const brokenDatabase = {
  prepare: () => ({
    all: () => Promise.reject(new Error("D1 down")),
  }),
} as unknown as ApiDatabase;

afterEach(() => {
  vi.restoreAllMocks();
});

describe("requestLog", () => {
  it.each(["/health", "/v1/health"])(
    "logs nothing for a healthy %s",
    async (path) => {
      const log = vi.spyOn(console, "log").mockImplementation(() => {});
      const error = vi.spyOn(console, "error").mockImplementation(() => {});
      const { db } = createTestDatabase();
      const response = await app.request(path, {}, { DB: db });
      expect(response.status).toBe(200);
      expect(log).not.toHaveBeenCalled();
      expect(error).not.toHaveBeenCalled();
    },
  );

  it("logs a failed health check as an error", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await app.request("/health", {}, { DB: brokenDatabase });
    expect(response.status).toBe(503);
    expect(error).toHaveBeenCalledWith(
      "request",
      expect.objectContaining({ method: "GET", path: "/health", status: 503 }),
    );
  });

  it("logs every other request", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const { db } = createTestDatabase();
    const response = await app.request("/v1/missing", {}, { DB: db });
    expect(response.status).toBe(404);
    expect(log).toHaveBeenCalledWith(
      "request",
      expect.objectContaining({
        method: "GET",
        path: "/v1/missing",
        status: 404,
      }),
    );
  });
});
