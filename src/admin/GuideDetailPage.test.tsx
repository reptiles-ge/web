import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { GuideDetailPage } from "./GuideDetailPage";
import { saveAdminGuide } from "./guides";

vi.mock("./guides", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./guides")>()),
  saveAdminGuide: vi.fn().mockResolvedValue({ id: "test", version: 1 }),
}));
vi.mock("./router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./router")>()),
  navigate: vi.fn(),
}));

it("allows multiple audiences, automatic defaults and an explicit opt-out", async () => {
  const user = userEvent.setup();
  render(<GuideDetailPage id="new" onSessionExpired={vi.fn()} />);
  const anglers = screen.getByRole("checkbox", { name: "Anglers" });
  const hikers = screen.getByRole("checkbox", { name: "Hikers" });
  expect(anglers).toBeChecked();
  await user.click(hikers);
  expect(hikers).toBeChecked();
  expect(anglers).toBeChecked();
  await user.click(screen.getByRole("button", { name: "Restore defaults" }));
  expect(hikers).not.toBeChecked();
  await user.click(anglers);
  await user.click(screen.getByRole("button", { name: "Save guide" }));
  await waitFor(() =>
    expect(saveAdminGuide).toHaveBeenCalledWith(
      expect.objectContaining({ audiences: [] }),
      0,
      "draft",
    ),
  );
});
