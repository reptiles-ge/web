import {
  WorkflowEntrypoint,
  type WorkflowEvent,
  type WorkflowStep,
} from "cloudflare:workers";

import type { ApiBindings } from "./env";

import { app } from "./app";
import { runBackup } from "./lib/backups";
import { runScheduledTask } from "./lib/scheduledTasks";

export class BackupWorkflow extends WorkflowEntrypoint<ApiBindings> {
  async run(event: Readonly<WorkflowEvent<unknown>>, step: WorkflowStep) {
    return runBackup(this.env, step, event.timestamp);
  }
}

const worker = {
  fetch: app.fetch,
  async scheduled(
    controller: { cron: string; scheduledTime: number },
    env: ApiBindings,
  ) {
    console.log("scheduled", { cron: controller.cron });
    await runScheduledTask(env, controller.cron, controller.scheduledTime);
  },
};

export default worker;
