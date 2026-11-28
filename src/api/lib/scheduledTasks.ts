import type { ApiBindings } from "../env";

import { runDailyCleanup } from "./dailyCleanup";
import { runDueCacheClear } from "./scheduledCacheClear";

export const DAILY_CLEANUP_CRON = "5 0 * * *";

export async function runScheduledTask(
  env: ApiBindings,
  cron: string,
  scheduledTime: number,
) {
  if (cron === DAILY_CLEANUP_CRON) {
    await runDailyCleanup(env.DB, new Date(scheduledTime));
    return;
  }
  if ((await runDueCacheClear(env, scheduledTime)) === "failed") {
    console.error("The scheduled cache clear failed");
  }
}
